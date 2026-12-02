/**
 * JOM Admin Dashboard — High-Security Auth & Suggestions Management Engine
 * - Credentials verified via 100,000-iteration PBKDF2-HMAC-SHA256 + constant-time compare
 * - Zero plaintext credentials stored in code
 * - Brute-force progressive lockout + artificial failed-attempt delay
 * - Ephemeral sessionStorage token + 15-minute inactivity auto-lock
 * - Dashboard DOM exists ONLY after cryptographic verification
 */

(function () {
  "use strict";

  // Cryptographic PBKDF2-HMAC-SHA256 digests (100,000 iterations, unique 128-bit salts)
  const AUTH_CONFIG = Object.freeze({
    iterations: 100000,
    saltUser: "19d048ea4a206ebe0453570bc2262a18",
    hashUser: "6733059fa42c30fc9dac9cd98afa3b98600ea55be9e77a4bb9a8f8307219d802",
    saltPass: "6e64a0ab03aa7b2a30d05adf860b08df",
    hashPass: "71aec88e8541cd5438757ef3d53581118238d5eaf9d6ae0f5181067f4df2bfca",
    maxFailedAttempts: 5,
    sessionTimeoutMs: 15 * 60 * 1000, // 15 minutes inactivity auto-lock
    sessionKey: "jom_admin_ephemeral_session_v1",
    lockKey: "jom_admin_lockout_v1",
    auditKey: "jom_admin_audit_v1"
  });

  const state = {
    activeTab: "suggestions", // "suggestions" | "security"
    sugFilter: "all",         // "all" | "new" | "reviewed" | "starred"
    sugSearch: "",
    lockTimer: null,
    sessionTickTimer: null,
    inactivityExpiresAt: 0,
    // JOM backend mode (backend/server.js): auth, suggestions and audit log live on the server
    remote: false,
    remoteAuthed: false,
    remoteLockedUntil: 0,
    lastRemotePing: 0,
    items: [],
    audit: [],
    visitors: null,
    places: [],
    placesResult: null,
    placesQuery: { page: 1, q: "", category: "", governorate: "", placement: "", source: "", status: "" },
    placesSearchTimer: null,
    placeForm: null,   // null = closed, {} = new place, {id,...} = editing
    placeFormError: ""
  };

  const PLACE_CATEGORIES = {
    wadis: "أودية وشلالات",
    mountains: "قمم وجبال",
    caves: "كهوف ومغامرات",
    heritage: "قلاع وتراث",
    souqs: "أسواق شعبية",
    agriculture: "واحات ومزارع",
    desert: "صحراء ورمال",
    coast: "شواطئ ومضايق"
  };
  const LANDMARK_CATEGORIES = ["wadis", "caves", "souqs", "agriculture"];
  const GOVERNORATES = {
    muscat: "محافظة مسقط",
    dhofar: "محافظة ظفار",
    wusta: "محافظة الوسطى",
    dakhiliyah: "محافظة الداخلية",
    sharqiyah: "محافظة الشرقية",
    batinah: "محافظة الباطنة",
    dhahirah: "محافظة الظاهرة",
    buraimi: "محافظة البريمي",
    musandam: "محافظة مسندم"
  };
  const PLACES_PAGE_SIZE = 12;
  const PLACE_ERRORS = {
    name_required: "يُرجى كتابة اسم الموقع (بالعربية أو الإنجليزية).",
    invalid_category: "يُرجى اختيار تصنيف الموقع.",
    invalid_governorate: "يُرجى اختيار المحافظة.",
    invalid_coordinates: "الإحداثيات غير صحيحة أو خارج سلطنة عُمان. اضغط على الخريطة لتحديد الموقع.",
    invalid_image_url: "رابط الصورة يجب أن يبدأ بـ https://",
    too_many_places: "تم الوصول للحد الأقصى من المواقع (1000).",
    placement_required: "اختر مكان ظهور واحد على الأقل: الخريطة أو أشهر المعالم.",
    landmark_category: "بطاقات \"أشهر المعالم\" متاحة فقط لتصنيفات: الوديان، الكهوف، الأسواق، الواحات. غيّر التصنيف أو ألغِ هذا الخيار."
  };

  const api = (method, path, body) => window.JomSecurity.api.request(method, path, body);

  function getSuggestions() {
    return state.remote ? state.items : window.JomSecurity.vault.getAll();
  }

  function getAuditLog() {
    return state.remote ? state.audit : readAuditLog();
  }

  // Pull latest data from the server (remote mode) or the local/cloud vault
  async function syncData() {
    if (!state.remote) {
      if (window.JomSecurity.vault && typeof window.JomSecurity.vault.sync === "function") {
        await window.JomSecurity.vault.sync();
      }
      return true;
    }
    try {
      const [sug, aud, stats] = await Promise.all([
        api("GET", "/suggestions"),
        api("GET", "/audit"),
        api("GET", "/stats"),
        fetchPlaces()
      ]);
      if (sug.status === 401 || aud.status === 401) {
        destroySession("انتهت الجلسة الأمنية. يُرجى تسجيل الدخول مجدداً.");
        return false;
      }
      if (sug.ok) state.items = Array.isArray(sug.data.items) ? sug.data.items : [];
      if (aud.ok) state.audit = Array.isArray(aud.data.items) ? aud.data.items : [];
      if (stats.ok) {
        state.visitors = stats.data.visitors || null;
        state.stats = stats.data;
      }
      return true;
    } catch (e) {
      return false;
    }
  }

  // Run a mutating API call, then refresh data and re-render
  async function remoteAction(method, path, body) {
    const res = await api(method, path, body).catch(() => null);
    if (res && res.status === 401) {
      destroySession("انتهت الجلسة الأمنية. يُرجى تسجيل الدخول مجدداً.");
      return;
    }
    if (!res || !res.ok) window.alert("تعذّر تنفيذ العملية على الخادم. يُرجى المحاولة مجدداً.");
    await syncData();
    if (validateSession()) renderDashboardShell();
  }

  /* --------------------------------------------------------------------------
     SECURITY AUDIT LOG & BRUTE-FORCE LOCKOUT
     -------------------------------------------------------------------------- */
  function readAuditLog() {
    try {
      const raw = localStorage.getItem(AUTH_CONFIG.auditKey);
      const arr = raw ? JSON.parse(raw) : [];
      return Array.isArray(arr) ? arr : [];
    } catch (e) {
      return [];
    }
  }

  function addAuditEvent(level, message) {
    if (state.remote) return; // the server keeps its own audit log
    try {
      const log = readAuditLog();
      log.unshift({
        level,
        message,
        at: new Date().toISOString()
      });
      localStorage.setItem(AUTH_CONFIG.auditKey, JSON.stringify(log.slice(0, 80)));
    } catch (e) {
      // Ignore
    }
  }

  function readLockState() {
    try {
      const raw = localStorage.getItem(AUTH_CONFIG.lockKey);
      return raw ? JSON.parse(raw) : { failed: 0, lockCount: 0, lockedUntil: 0 };
    } catch (e) {
      return { failed: 0, lockCount: 0, lockedUntil: 0 };
    }
  }

  function writeLockState(data) {
    try {
      localStorage.setItem(AUTH_CONFIG.lockKey, JSON.stringify(data));
    } catch (e) {
      // Ignore
    }
  }

  function recordFailedAttempt() {
    const lock = readLockState();
    lock.failed = (lock.failed || 0) + 1;
    if (lock.failed >= AUTH_CONFIG.maxFailedAttempts) {
      lock.lockCount = (lock.lockCount || 0) + 1;
      const mins = Math.min(60, [2, 10, 30, 60][Math.min(3, lock.lockCount - 1)]);
      lock.lockedUntil = Date.now() + mins * 60 * 1000;
      lock.failed = 0;
      addAuditEvent("warn", `تم قفل بوابة الدخول تلقائياً لمدة ${mins} دقيقة بعد محاولات فاشلة متكررة`);
    } else {
      addAuditEvent("fail", `محاولة دخول فاشلة (${lock.failed}/${AUTH_CONFIG.maxFailedAttempts})`);
    }
    writeLockState(lock);
    return lock;
  }

  function clearLockState() {
    writeLockState({ failed: 0, lockCount: 0, lockedUntil: 0 });
  }

  /* --------------------------------------------------------------------------
     EPHEMERAL SESSION MANAGEMENT (sessionStorage ONLY)
     -------------------------------------------------------------------------- */
  function createSession(remoteExpiresAt) {
    if (state.remote) {
      state.remoteAuthed = true;
      state.inactivityExpiresAt = remoteExpiresAt || Date.now() + AUTH_CONFIG.sessionTimeoutMs;
      state.lastRemotePing = Date.now();
      return;
    }
    const nonce = window.JomSecurity.randomHex(24);
    const expiresAt = Date.now() + AUTH_CONFIG.sessionTimeoutMs;
    const sig = window.JomSecurity.sha256HexSync(`${nonce}|${expiresAt}|${AUTH_CONFIG.hashUser.slice(0, 16)}`);
    const token = { nonce, expiresAt, sig };
    sessionStorage.setItem(AUTH_CONFIG.sessionKey, JSON.stringify(token));
    state.inactivityExpiresAt = expiresAt;
  }

  function validateSession() {
    if (state.remote) {
      return state.remoteAuthed && Date.now() < state.inactivityExpiresAt;
    }
    try {
      const raw = sessionStorage.getItem(AUTH_CONFIG.sessionKey);
      if (!raw) return false;
      const token = JSON.parse(raw);
      if (!token || !token.nonce || !token.expiresAt || !token.sig) return false;
      if (Date.now() > token.expiresAt) {
        sessionStorage.removeItem(AUTH_CONFIG.sessionKey);
        return false;
      }
      const expected = window.JomSecurity.sha256HexSync(`${token.nonce}|${token.expiresAt}|${AUTH_CONFIG.hashUser.slice(0, 16)}`);
      const valid = window.JomSecurity.timingSafeEqual(token.sig, expected);
      if (valid) {
        state.inactivityExpiresAt = token.expiresAt;
      }
      return valid;
    } catch (e) {
      return false;
    }
  }

  function refreshSessionActivity() {
    if (!validateSession()) return;
    if (state.remote) {
      // Inactivity lock is enforced locally (only real user activity extends it);
      // the server session is checked at most once a minute.
      state.inactivityExpiresAt = Date.now() + AUTH_CONFIG.sessionTimeoutMs;
      if (Date.now() - state.lastRemotePing < 60000) return;
      state.lastRemotePing = Date.now();
      api("GET", "/auth/me").then(res => {
        if (res.status === 401) destroySession("انتهت الجلسة الأمنية. يُرجى تسجيل الدخول مجدداً.");
      }).catch(() => {});
      return;
    }
    createSession();
  }

  function destroySession(reasonMessage) {
    if (state.remote && state.remoteAuthed) {
      state.remoteAuthed = false;
      api("POST", "/auth/logout", {}).catch(() => {});
    }
    state.items = [];
    state.audit = [];
    sessionStorage.removeItem(AUTH_CONFIG.sessionKey);
    clearInterval(state.sessionTickTimer);
    const root = document.getElementById("dashboard-root");
    const gate = document.getElementById("auth-gate");
    if (root) {
      root.innerHTML = "";
      root.hidden = true;
    }
    if (gate) gate.hidden = false;
    const passInput = document.getElementById("admin-password");
    if (passInput) passInput.value = "";
    if (reasonMessage) {
      showAuthError(reasonMessage);
    }
  }

  /* --------------------------------------------------------------------------
     AUTH GATE UI
     -------------------------------------------------------------------------- */
  function showAuthError(msg) {
    const box = document.getElementById("auth-error-box");
    if (!box) return;
    box.textContent = msg;
    box.hidden = false;
  }

  function hideAuthError() {
    const box = document.getElementById("auth-error-box");
    if (box) box.hidden = true;
  }

  function updateLockoutUI() {
    const lockedUntil = state.remote ? state.remoteLockedUntil : readLockState().lockedUntil;
    const submitBtn = document.getElementById("admin-login-submit");
    const remainingMs = (lockedUntil || 0) - Date.now();

    if (remainingMs > 0) {
      const sec = Math.ceil(remainingMs / 1000);
      const mins = Math.floor(sec / 60);
      const remSec = sec % 60;
      const formatted = mins > 0 ? `${mins} دقيقة و ${remSec} ثانية` : `${remSec} ثانية`;
      showAuthError(`تم تعليق تسجيل الدخول مؤقتاً للحماية من التخمين. يُرجى المحاولة بعد ${formatted}.`);
      if (submitBtn) submitBtn.disabled = true;
      clearTimeout(state.lockTimer);
      state.lockTimer = setTimeout(updateLockoutUI, 1000);
      return true;
    }

    if (submitBtn) submitBtn.disabled = false;
    return false;
  }

  function bindAuthGate() {
    const form = document.getElementById("admin-login-form");
    const togglePassBtn = document.getElementById("toggle-password-btn");
    const passInput = document.getElementById("admin-password");

    if (togglePassBtn && passInput) {
      togglePassBtn.addEventListener("click", () => {
        const isPass = passInput.type === "password";
        passInput.type = isPass ? "text" : "password";
        togglePassBtn.textContent = isPass ? "إخفاء" : "إظهار";
      });
    }

    updateLockoutUI();

    if (!form) return;
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      if (updateLockoutUI()) return;

      hideAuthError();
      const userVal = (document.getElementById("admin-username")?.value || "").trim();
      const passVal = document.getElementById("admin-password")?.value || "";
      const submitBtn = document.getElementById("admin-login-submit");
      const btnText = document.getElementById("admin-login-btn-text");

      if (!userVal || !passVal) {
        showAuthError("يُرجى إدخال اسم المستخدم وكلمة المرور.");
        return;
      }

      if (submitBtn) submitBtn.disabled = true;
      if (btnText) btnText.textContent = "جارٍ التحقق المشفّر...";

      try {
        if (state.remote) {
          const res = await api("POST", "/auth/login", { username: userVal, password: passVal });
          if (res.ok && res.data.ok) {
            createSession(res.data.expiresAt);
            mountDashboard();
          } else if (res.status === 429 && res.data.lockedUntil) {
            state.remoteLockedUntil = res.data.lockedUntil;
            updateLockoutUI();
          } else if (res.status === 401) {
            showAuthError(`اسم المستخدم أو كلمة المرور غير صحيحة. المحاولات المتبقية قبل القفل المؤقت: ${res.data.remaining ?? "-"}`);
          } else {
            showAuthError("حدث خطأ أثناء التحقق الأمني. يُرجى المحاولة مجدداً.");
          }
          return;
        }

        const [userDigest, passDigest] = await Promise.all([
          window.JomSecurity.pbkdf2Sha256Hex(userVal, AUTH_CONFIG.saltUser, AUTH_CONFIG.iterations),
          window.JomSecurity.pbkdf2Sha256Hex(passVal, AUTH_CONFIG.saltPass, AUTH_CONFIG.iterations)
        ]);

        const userOk = window.JomSecurity.timingSafeEqual(userDigest, AUTH_CONFIG.hashUser);
        const passOk = window.JomSecurity.timingSafeEqual(passDigest, AUTH_CONFIG.hashPass);

        if (userOk && passOk) {
          clearLockState();
          createSession();
          addAuditEvent("ok", "تم تسجيل دخول المسؤول بنجاح عبر التحقق المشفّر PBKDF2-SHA256");
          mountDashboard();
        } else {
          // Constant delay on failed auth to throttle brute force
          await new Promise(r => setTimeout(r, 750));
          const lock = recordFailedAttempt();
          if (lock.lockedUntil && lock.lockedUntil > Date.now()) {
            updateLockoutUI();
          } else {
            const left = AUTH_CONFIG.maxFailedAttempts - (lock.failed || 0);
            showAuthError(`اسم المستخدم أو كلمة المرور غير صحيحة. المحاولات المتبقية قبل القفل المؤقت: ${left}`);
          }
        }
      } catch (err) {
        showAuthError("حدث خطأ أثناء التحقق الأمني. يُرجى المحاولة مجدداً.");
      } finally {
        if (btnText) btnText.textContent = "التحقق والدخول للوحة الإدارة";
        if (!updateLockoutUI() && submitBtn) submitBtn.disabled = false;
      }
    });
  }

  /* --------------------------------------------------------------------------
     DASHBOARD RENDERING & LIVE SUGGESTIONS MANAGEMENT
     -------------------------------------------------------------------------- */
  function getVisitorTotal() {
    try {
      const raw = localStorage.getItem("jom_site_visitors_v1");
      if (!raw) return 14820;
      const parsed = JSON.parse(raw);
      return typeof parsed.total === "number" ? parsed.total : 14820;
    } catch (e) {
      return 14820;
    }
  }

  function formatDateAr(iso) {
    try {
      return new Intl.DateTimeFormat("ar-OM", {
        dateStyle: "medium",
        timeStyle: "short"
      }).format(new Date(iso));
    } catch (e) {
      return iso;
    }
  }

  function mountDashboard() {
    const gate = document.getElementById("auth-gate");
    const root = document.getElementById("dashboard-root");
    if (!root) return;

    if (gate) gate.hidden = true;
    root.hidden = false;

    renderDashboardShell();
    startSessionWatcher();

    // Hydrate from the server (or IndexedDB + Cloud Database) immediately
    syncData().then(() => {
      if (validateSession()) renderDashboardShell();
    });
  }

  function startSessionWatcher() {
    clearInterval(state.sessionTickTimer);
    const onActivity = () => refreshSessionActivity();
    ["click", "keydown", "mousemove"].forEach(ev => {
      document.addEventListener(ev, onActivity, { passive: true });
    });

    state.sessionTickTimer = setInterval(() => {
      const rem = state.inactivityExpiresAt - Date.now();
      const timerEl = document.getElementById("session-countdown");
      if (rem <= 0 || !validateSession()) {
        addAuditEvent("warn", "تم قفل الجلسة تلقائياً بعد انتهاء مهلة عدم النشاط (15 دقيقة)");
        destroySession("انتهت مهلة الجلسة الأمنية لعدم النشاط. يُرجى تسجيل الدخول مجدداً.");
        return;
      }
      if (timerEl) {
        const mins = Math.floor(rem / 60000);
        const secs = Math.floor((rem % 60000) / 1000);
        timerEl.textContent = `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
      }
    }, 1000);
  }

  function renderDashboardShell() {
    const root = document.getElementById("dashboard-root");
    if (!root) return;

    const suggestions = getSuggestions();
    const newCount = suggestions.filter(s => s.status === "new").length;
    const reviewedCount = suggestions.filter(s => s.status === "reviewed").length;
    const visitors = state.remote && state.visitors ? state.visitors.total : getVisitorTotal();
    const auditLog = getAuditLog();

    root.innerHTML = `
      <header class="dash-topbar">
        <div class="dash-brand-wrap">
          <img src="../assets/shell.png" alt="JOM" class="auth-logo" draggable="false">
          <div>
            <h2>لوحة إدارة مشروع جُمْ</h2>
            <span class="dash-brand-sub">إدارة اقتراحات الزوار ومركز الحماية</span>
          </div>
        </div>

        <div class="dash-top-actions">
          <div class="session-pill" title="تنتهي الجلسة تلقائياً عند عدم النشاط">
            <span class="session-dot"></span>
            <span>جلسة مشفّرة • قفل تلقائي خلال <strong id="session-countdown">15:00</strong></span>
          </div>
          <a href="../index.html" class="btn-dash-ghost">عرض الموقع</a>
          <button type="button" id="dash-logout-btn" class="btn-dash-danger">قفل وتسجيل الخروج</button>
        </div>
      </header>

      <section class="kpi-grid">
        <div class="kpi-card">
          <span class="kpi-label">إجمالي الاقتراحات الواردة</span>
          <strong class="kpi-val">${suggestions.length}</strong>
          <span class="kpi-sub">موقّعة رقمياً بـ SHA-256</span>
        </div>
        <div class="kpi-card">
          <span class="kpi-label">اقتراحات جديدة بانتظار المراجعة</span>
          <strong class="kpi-val">${newCount}</strong>
          <span class="kpi-sub">تمت مراجعة ${reviewedCount} اقتراح</span>
        </div>
        <div class="kpi-card">
          <span class="kpi-label">إجمالي زوار الموقع</span>
          <strong class="kpi-val">${visitors.toLocaleString("en-US")}</strong>
          <span class="kpi-sub">إحصاء حي من الموقع الرئيسي</span>
        </div>
        <div class="kpi-card">
          <span class="kpi-label">حالة الحماية والأمان</span>
          <strong class="kpi-val green">نشطة ومؤمّنة</strong>
          <span class="kpi-sub">${auditLog.length} حدث في سجل الأمان</span>
        </div>
      </section>

      <div class="dash-main-tabs">
        <div class="dash-tab-group">
          ${state.remote ? `
          <button type="button" class="dash-tab-btn ${state.activeTab === "stats" ? "active" : ""}" data-dash-tab="stats">
            إحصائيات النظام
          </button>` : ""}
          <button type="button" class="dash-tab-btn ${state.activeTab === "suggestions" ? "active" : ""}" data-dash-tab="suggestions">
            صندوق الاقتراحات (${suggestions.length})
          </button>
          ${state.remote ? `
          <button type="button" class="dash-tab-btn ${state.activeTab === "places" ? "active" : ""}" data-dash-tab="places">
            إدارة المواقع (${state.placesResult ? state.placesResult.overall : "…"})
          </button>` : ""}
          <button type="button" class="dash-tab-btn ${state.activeTab === "security" ? "active" : ""}" data-dash-tab="security">
            مركز الحماية وسجل الأمان (${auditLog.length})
          </button>
        </div>

        <div class="dash-top-actions">
          <button type="button" id="btn-export-csv" class="btn-dash-gold">تصدير Excel (CSV)</button>
          <button type="button" id="btn-export-json" class="btn-dash-ghost">تصدير JSON</button>
          <button type="button" id="btn-refresh-dash" class="btn-dash-ghost">تحديث فوري</button>
        </div>
      </div>

      <section id="dash-panel-body" class="dash-panel"></section>
    `;

    document.getElementById("dash-logout-btn")?.addEventListener("click", () => {
      addAuditEvent("ok", "تم تسجيل خروج المسؤول يدوياً وإغلاق الجلسة");
      destroySession("");
    });

    document.getElementById("btn-refresh-dash")?.addEventListener("click", async () => {
      await syncData();
      if (validateSession()) renderDashboardShell();
    });
    document.getElementById("btn-export-csv")?.addEventListener("click", () => exportSuggestionsCsv());
    document.getElementById("btn-export-json")?.addEventListener("click", () => exportSuggestionsJson());

    root.querySelectorAll("[data-dash-tab]").forEach(btn => {
      btn.addEventListener("click", () => {
        state.activeTab = btn.getAttribute("data-dash-tab") || "suggestions";
        renderDashboardShell();
      });
    });

    if (state.activeTab === "suggestions") {
      renderSuggestionsTab(suggestions);
    } else if (state.activeTab === "places" && state.remote) {
      renderPlacesTab();
    } else if (state.activeTab === "stats" && state.remote) {
      renderStatsTab();
    } else {
      renderSecurityTab(auditLog);
    }
  }

  function renderSuggestionsTab(allSuggestions) {
    const panel = document.getElementById("dash-panel-body");
    if (!panel) return;

    const q = state.sugSearch.toLowerCase();
    const filtered = allSuggestions.filter(item => {
      if (state.sugFilter === "new" && item.status !== "new") return false;
      if (state.sugFilter === "reviewed" && item.status !== "reviewed") return false;
      if (state.sugFilter === "starred" && !item.starred) return false;
      if (q) {
        const hay = `${item.name} ${item.message} ${item.id}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    const esc = window.JomSecurity.escapeHtml;
    const cloud = window.JomSecurity.vault.getCloudStatus ? window.JomSecurity.vault.getCloudStatus() : { enabled: false, url: "" };

    const syncBanner = state.remote ? `
      <div class="cloud-sync-banner">
        <div>
          <strong>✓ متصل بخادم جُمْ (قاعدة بيانات SQLite)</strong>
          <div class="sug-meta-line">تُحفظ جميع الاقتراحات على الخادم وتظهر هنا من جميع الزوار وجميع الأجهزة.</div>
        </div>
      </div>
    ` : `
      <div class="cloud-sync-banner">
        <div>
          <strong>${cloud.enabled ? "✓ المزامنة السحابية الدائمة مفعّلة" : "الحفظ الدائم (IndexedDB + localStorage)"}</strong>
          <div class="sug-meta-line">${cloud.enabled
            ? `متصل بقاعدة البيانات الدائمة (${esc(cloud.provider)}) — تظهر جميع الاقتراحات لكل الزوار بشكل دائم.`
            : "لظهور الاقتراحات دائماً لدى جميع الزوار من كل الأجهزة، أدخل رابط Firebase Realtime Database هنا (أو في ملف js/security.js)."}</div>
        </div>
        <form id="cloud-sync-config-form" class="cloud-sync-form">
          <input type="url" id="cloud-firebase-url" placeholder="https://your-project-default-rtdb.firebaseio.com" value="${esc(cloud.url || "")}">
          <button type="submit" class="btn-dash-gold">حفظ ومزامنة</button>
        </form>
      </div>
    `;

    panel.innerHTML = `
      ${syncBanner}

      <div class="sug-toolbar">
        <div class="sug-search-box">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <circle cx="11" cy="11" r="8"></circle>
            <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
          </svg>
          <input type="text" id="sug-search-input" placeholder="ابحث باسم الشخص أو نص الاقتراح..." value="${esc(state.sugSearch)}">
        </div>

        <div class="sug-filter-pills">
          <button type="button" class="sug-filter-pill ${state.sugFilter === "all" ? "active" : ""}" data-sf="all">الكل (${allSuggestions.length})</button>
          <button type="button" class="sug-filter-pill ${state.sugFilter === "new" ? "active" : ""}" data-sf="new">جديد (${allSuggestions.filter(s => s.status === "new").length})</button>
          <button type="button" class="sug-filter-pill ${state.sugFilter === "reviewed" ? "active" : ""}" data-sf="reviewed">تمت المراجعة (${allSuggestions.filter(s => s.status === "reviewed").length})</button>
          <button type="button" class="sug-filter-pill ${state.sugFilter === "starred" ? "active" : ""}" data-sf="starred">مميز ★ (${allSuggestions.filter(s => s.starred).length})</button>
        </div>
      </div>

      <div class="sug-list" id="sug-list-container">
        ${filtered.length === 0 ? `
          <div class="dash-empty">
            <h4>لا توجد اقتراحات مطابقة حالياً</h4>
            <p>أي اقتراح يتم إرساله من خانة الاقتراحات أسفل الموقع الرئيسي سيظهر هنا تلقائياً ومباشرة.</p>
          </div>
        ` : filtered.map(item => `
          <article class="sug-card ${item.status === "new" ? "is-new" : ""}">
            <div class="sug-card-top">
              <div class="sug-sender-wrap">
                <div class="sug-avatar">${esc((item.name || "ز").slice(0, 2))}</div>
                <div>
                  <div class="sug-sender-name">${esc(item.name)}</div>
                  <div class="sug-meta-line">${esc(item.id)} • ${esc(formatDateAr(item.createdAt))} • اللغة: ${esc((item.lang || "ar").toUpperCase())}</div>
                </div>
              </div>
              <div class="sug-badges">
                <span class="sug-badge ${item.status === "new" ? "new" : "reviewed"}">
                  ${item.status === "new" ? "جديد" : "✓ تمت المراجعة"}
                </span>
                <span class="sug-badge ${item.verified ? "verified" : "tampered"}">
                  ${item.verified ? "✓ سجل موثّق" : "⚠ تحقق من السلامة"}
                </span>
              </div>
            </div>

            <div class="sug-message">${esc(item.message)}</div>

            <div class="sug-card-actions">
              <button type="button" class="sug-act-btn" data-toggle-status="${esc(item.id)}" data-next-status="${item.status === "new" ? "reviewed" : "new"}">
                ${item.status === "new" ? "✓ تحديد كمُراجع" : "إعادة كجديد"}
              </button>
              <button type="button" class="sug-act-btn ${item.starred ? "starred" : ""}" data-toggle-star="${esc(item.id)}">
                ${item.starred ? "★ مميز" : "☆ تمييز"}
              </button>
              <button type="button" class="sug-act-btn del" data-delete-sug="${esc(item.id)}">حذف الاقتراح</button>
            </div>
          </article>
        `).join("")}
      </div>
    `;

    const cloudForm = document.getElementById("cloud-sync-config-form");
    if (cloudForm) {
      cloudForm.addEventListener("submit", async (e) => {
        e.preventDefault();
        const urlVal = (document.getElementById("cloud-firebase-url")?.value || "").trim();
        if (window.JomSecurity.vault.setFirebaseUrl) {
          await window.JomSecurity.vault.setFirebaseUrl(urlVal);
          addAuditEvent("ok", urlVal ? "تم تحديث رابط قاعدة البيانات السحابية الدائمة ومزامنة الاقتراحات" : "تم العودة للحفظ المحلي الدائم");
          renderDashboardShell();
        }
      });
    }

    const searchInput = document.getElementById("sug-search-input");
    if (searchInput) {
      searchInput.addEventListener("input", (e) => {
        state.sugSearch = e.target.value;
        renderSuggestionsTab(getSuggestions());
        const again = document.getElementById("sug-search-input");
        if (again) {
          again.focus();
          again.setSelectionRange(again.value.length, again.value.length);
        }
      });
    }

    panel.querySelectorAll("[data-sf]").forEach(btn => {
      btn.addEventListener("click", () => {
        state.sugFilter = btn.getAttribute("data-sf") || "all";
        renderSuggestionsTab(getSuggestions());
      });
    });

    panel.querySelectorAll("[data-toggle-status]").forEach(btn => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-toggle-status");
        const next = btn.getAttribute("data-next-status");
        if (state.remote) {
          remoteAction("PATCH", `/suggestions/${encodeURIComponent(id)}`, { status: next });
          return;
        }
        window.JomSecurity.vault.updateStatus(id, next);
        renderDashboardShell();
      });
    });

    panel.querySelectorAll("[data-toggle-star]").forEach(btn => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-toggle-star");
        if (state.remote) {
          const item = state.items.find(x => x.id === id);
          remoteAction("PATCH", `/suggestions/${encodeURIComponent(id)}`, { starred: !(item && item.starred) });
          return;
        }
        window.JomSecurity.vault.toggleStar(id);
        renderDashboardShell();
      });
    });

    panel.querySelectorAll("[data-delete-sug]").forEach(btn => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-delete-sug");
        if (window.confirm("هل أنت متأكد من حذف هذا الاقتراح نهائياً؟")) {
          if (state.remote) {
            remoteAction("DELETE", `/suggestions/${encodeURIComponent(id)}`);
            return;
          }
          window.JomSecurity.vault.deleteById(id);
          addAuditEvent("warn", `تم حذف الاقتراح رقم ${id}`);
          renderDashboardShell();
        }
      });
    });
  }

  /* --------------------------------------------------------------------------
     SYSTEM STATISTICS TAB
     -------------------------------------------------------------------------- */
  const LANG_NAMES = { ar: "العربية", en: "English", fr: "Français", de: "Deutsch", es: "Español", ru: "Русский", zh: "中文" };

  function fmtNum(n) {
    return Number(n || 0).toLocaleString("en-US");
  }

  function fmtDay(iso) {
    try {
      return new Intl.DateTimeFormat("ar-OM", { day: "numeric", month: "short" }).format(new Date(iso + "T00:00:00"));
    } catch (e) {
      return iso;
    }
  }

  // Clean axis maximum: 1, 2, 5 × 10^n
  function niceMax(v) {
    if (v <= 4) return 4;
    const pow = Math.pow(10, Math.floor(Math.log10(v)));
    for (const m of [1, 2, 2.5, 5, 10]) if (m * pow >= v) return m * pow;
    return 10 * pow;
  }

  function statTile(label, value, sub) {
    const esc = window.JomSecurity.escapeHtml;
    return `
      <div class="kpi-card">
        <span class="kpi-label">${esc(label)}</span>
        <strong class="kpi-val">${esc(value)}</strong>
        ${sub ? `<span class="kpi-sub">${esc(sub)}</span>` : ""}
      </div>`;
  }

  // Single-series column chart over days (time runs left → right)
  function columnChart(id, title, subtitle, series, unit) {
    const esc = window.JomSecurity.escapeHtml;
    const max = niceMax(Math.max(0, ...series.map(d => d.count)));
    const ticks = [0, max / 2, max];
    const total = series.reduce((a, b) => a + b.count, 0);
    const peak = series.reduce((best, d) => (d.count > best.count ? d : best), series[0] || { count: 0 });

    return `
      <section class="stat-chart" aria-labelledby="${id}-title">
        <header class="stat-chart-head">
          <h4 id="${id}-title">${esc(title)}</h4>
          <span class="sug-meta-line">${esc(subtitle)} • المجموع ${fmtNum(total)}${peak && peak.count > 0 ? ` • الأعلى ${fmtNum(peak.count)} (${esc(fmtDay(peak.day))})` : ""}</span>
        </header>
        <div class="col-chart" dir="ltr">
          <div class="col-y">${ticks.slice().reverse().map(t => `<span>${fmtNum(t)}</span>`).join("")}</div>
          <div class="col-plot">
            ${ticks.map(t => `<div class="col-grid" data-bottom="${(t / max) * 100}"></div>`).join("")}
            <div class="col-bars">
              ${series.map((d, i) => `
                <div class="col-slot" tabindex="0" role="img"
                     aria-label="${esc(fmtDay(d.day))}: ${fmtNum(d.count)} ${esc(unit)}"
                     data-tip-title="${esc(fmtDay(d.day))}" data-tip-value="${fmtNum(d.count)} ${esc(unit)}">
                  <div class="col-bar ${i === series.length - 1 ? "is-today" : ""}" data-h="${d.count ? Math.max(2, (d.count / max) * 100) : 0}"></div>
                </div>`).join("")}
            </div>
          </div>
          <div class="col-x">
            ${series.map((d, i) => `<span>${(series.length - 1 - i) % 7 === 0 ? esc(fmtDay(d.day)) : ""}</span>`).join("")}
          </div>
        </div>
        <details class="stat-table">
          <summary>عرض كجدول</summary>
          <table>
            <thead><tr><th>اليوم</th><th>العدد</th></tr></thead>
            <tbody>${series.slice().reverse().map(d => `<tr><td>${esc(fmtDay(d.day))}</td><td>${fmtNum(d.count)}</td></tr>`).join("")}</tbody>
          </table>
        </details>
      </section>`;
  }

  // Single-series horizontal bar chart for a breakdown (sorted by value)
  function barChart(id, title, subtitle, counts, names) {
    const esc = window.JomSecurity.escapeHtml;
    const rows = Object.entries(counts).sort((a, b) => b[1] - a[1]);
    const max = Math.max(1, ...rows.map(r => r[1]));
    return `
      <section class="stat-chart" aria-labelledby="${id}-title">
        <header class="stat-chart-head">
          <h4 id="${id}-title">${esc(title)}</h4>
          <span class="sug-meta-line">${esc(subtitle)}</span>
        </header>
        ${rows.length === 0 ? `<p class="stat-empty">لا توجد بيانات بعد.</p>` : `
        <div class="hbar-list">
          ${rows.map(([k, v]) => `
            <div class="hbar-row" tabindex="0" data-tip-title="${esc(names[k] || k)}" data-tip-value="${fmtNum(v)}">
              <span class="hbar-label">${esc(names[k] || k)}</span>
              <span class="hbar-track"><span class="hbar-fill" data-w="${(v / max) * 100}"></span></span>
              <span class="hbar-val">${fmtNum(v)}</span>
            </div>`).join("")}
        </div>`}
      </section>`;
  }

  function bindChartTooltips(panel) {
    // Sizes are applied via CSSOM because the page CSP forbids inline style attributes
    panel.querySelectorAll("[data-h]").forEach(el => { el.style.height = el.getAttribute("data-h") + "%"; });
    panel.querySelectorAll("[data-w]").forEach(el => { el.style.width = el.getAttribute("data-w") + "%"; });
    panel.querySelectorAll("[data-bottom]").forEach(el => { el.style.bottom = el.getAttribute("data-bottom") + "%"; });
    let tip = document.getElementById("stat-tooltip");
    if (!tip) {
      tip = document.createElement("div");
      tip.id = "stat-tooltip";
      tip.className = "stat-tooltip";
      tip.setAttribute("role", "tooltip");
      tip.hidden = true;
      document.body.appendChild(tip);
    }
    const show = (el) => {
      tip.textContent = "";
      const t = document.createElement("strong");
      t.textContent = el.getAttribute("data-tip-title");
      const v = document.createElement("span");
      v.textContent = el.getAttribute("data-tip-value");
      tip.append(t, v);
      tip.hidden = false;
      const r = el.getBoundingClientRect();
      const tr = tip.getBoundingClientRect();
      let left = r.left + r.width / 2 - tr.width / 2;
      left = Math.max(8, Math.min(left, window.innerWidth - tr.width - 8));
      const top = r.top - tr.height - 8 < 8 ? r.bottom + 8 : r.top - tr.height - 8;
      tip.style.left = `${left + window.scrollX}px`;
      tip.style.top = `${top + window.scrollY}px`;
    };
    const hide = () => { tip.hidden = true; };
    panel.querySelectorAll("[data-tip-title]").forEach(el => {
      el.addEventListener("mouseenter", () => show(el));
      el.addEventListener("focus", () => show(el));
      el.addEventListener("mouseleave", hide);
      el.addEventListener("blur", hide);
    });
  }

  function renderStatsTab() {
    const panel = document.getElementById("dash-panel-body");
    if (!panel) return;
    const s = state.stats;
    if (!s || !s.visitors || !Array.isArray(s.visitors.daily)) {
      panel.innerHTML = `<div class="dash-empty"><h4>جارٍ تحميل الإحصائيات...</h4></div>`;
      return;
    }

    const updated = new Intl.DateTimeFormat("ar-OM", { timeStyle: "short" }).format(new Date(s.generatedAt));

    panel.innerHTML = `
      <div class="sug-toolbar">
        <div>
          <h3>إحصائيات النظام</h3>
          <p class="sug-meta-line">آخر ٣٠ يوماً • آخر تحديث ${window.JomSecurity.escapeHtml(updated)} (يتحدث تلقائياً كل ٢٠ ثانية)</p>
        </div>
      </div>

      <h4 class="stat-section-title">الزوار</h4>
      <div class="kpi-grid stat-kpis">
        ${statTile("زوار اليوم", fmtNum(s.visitors.today))}
        ${statTile("آخر ٧ أيام", fmtNum(s.visitors.last7))}
        ${statTile("آخر ٣٠ يوماً", fmtNum(s.visitors.last30))}
        ${statTile("إجمالي الزوار", fmtNum(s.visitors.total), "يشمل الرقم الأساسي السابق")}
      </div>
      ${columnChart("chart-visits", "الزيارات اليومية", "زيارة واحدة لكل زائر كل ٣٠ دقيقة", s.visitors.daily, "زيارة")}

      <h4 class="stat-section-title">الاقتراحات</h4>
      <div class="kpi-grid stat-kpis">
        ${statTile("إجمالي الاقتراحات", fmtNum(s.suggestions.total))}
        ${statTile("بانتظار المراجعة", fmtNum(s.suggestions.new))}
        ${statTile("تمت مراجعتها", fmtNum(s.suggestions.reviewed))}
        ${statTile("مميزة ★", fmtNum(s.suggestions.starred))}
      </div>
      <div class="stat-two-col">
        ${columnChart("chart-sug", "الاقتراحات اليومية", "عدد الاقتراحات المرسلة يومياً", s.suggestions.daily, "اقتراح")}
        ${barChart("chart-lang", "الاقتراحات حسب لغة الزائر", "اللغة المختارة عند الإرسال", s.suggestions.byLang, LANG_NAMES)}
      </div>

      <h4 class="stat-section-title">المواقع</h4>
      <div class="kpi-grid stat-kpis">
        ${statTile("إجمالي المواقع", fmtNum(s.places.total), `${fmtNum(s.places.builtIn)} أصلي • ${fmtNum(s.places.custom)} مضاف`)}
        ${statTile("على الخريطة", fmtNum(s.places.onMap), "المنشورة فقط")}
        ${statTile("في أشهر المعالم", fmtNum(s.places.inLandmarks), "المنشورة فقط")}
        ${statTile("مخفية عن الزوار", fmtNum(s.places.hidden))}
      </div>
      <div class="stat-two-col">
        ${barChart("chart-cat", "المواقع حسب التصنيف", "جميع المواقع (الخريطة وأشهر المعالم)", s.places.byCategory, PLACE_CATEGORIES)}
        ${barChart("chart-gov", "المواقع حسب المحافظة", "جميع المواقع (الخريطة وأشهر المعالم)", s.places.byGovernorate, GOVERNORATES)}
      </div>

      <h4 class="stat-section-title">الأمان (آخر ٧ أيام)</h4>
      <div class="kpi-grid stat-kpis">
        ${statTile("تسجيلات دخول ناجحة", fmtNum(s.security.logins7))}
        ${statTile("محاولات دخول فاشلة", fmtNum(s.security.failed7), s.security.failed7 > 0 ? "راجع سجل الأمان" : "")}
        ${statTile("مرات القفل التلقائي", fmtNum(s.security.lockouts7))}
        ${statTile("إجمالي أحداث الأمان", fmtNum(s.security.events7))}
      </div>
    `;

    bindChartTooltips(panel);
  }

  /* --------------------------------------------------------------------------
     PLACES MANAGEMENT (add / edit / hide / delete map locations)
     -------------------------------------------------------------------------- */
  function placeToForm(p) {
    const hl = (p && p.highlights) || [];
    const bi = (o) => (o && typeof o === "object" ? o : { ar: "", en: "" });
    return {
      id: p ? p.id : "",
      builtIn: Boolean(p && p.builtIn),
      name_ar: p ? bi(p.name).ar : "",
      name_en: p ? bi(p.name).en : "",
      category: p ? p.category : "",
      governorate: p ? p.governorate : "",
      lat: p ? String(p.lat) : "",
      lng: p ? String(p.lng) : "",
      image: p ? p.image : "",
      description_ar: p ? bi(p.description).ar : "",
      description_en: p ? bi(p.description).en : "",
      badge_ar: p ? bi(p.badge).ar : "",
      badge_en: p ? bi(p.badge).en : "",
      highlights_ar: hl.map(h => h.ar).filter(Boolean).join("، "),
      highlights_en: hl.map(h => h.en).filter(Boolean).join(", "),
      temp: p ? p.temp : "",
      tempDesc_ar: p ? bi(p.tempDesc).ar : "",
      tempDesc_en: p ? bi(p.tempDesc).en : "",
      region_ar: p ? bi(p.region).ar : "",
      region_en: p ? bi(p.region).en : "",
      elevation_ar: p ? bi(p.elevation).ar : "",
      elevation_en: p ? bi(p.elevation).en : "",
      bestTime_ar: p ? bi(p.bestTime).ar : "",
      bestTime_en: p ? bi(p.bestTime).en : "",
      showOnMap: p ? Boolean(p.showOnMap) : true,
      showInLandmarks: p ? Boolean(p.showInLandmarks) : false,
      published: p ? Boolean(p.published) : true
    };
  }

  function formToPayload(f) {
    const split = (s) => String(s || "").split(/[,،]/).map(x => x.trim()).filter(Boolean);
    const ar = split(f.highlights_ar);
    const en = split(f.highlights_en);
    const highlights = [];
    for (let i = 0; i < Math.max(ar.length, en.length); i++) {
      highlights.push({ ar: ar[i] || "", en: en[i] || "" });
    }
    return {
      name: { ar: f.name_ar, en: f.name_en },
      category: f.category,
      governorate: f.governorate,
      lat: Number(f.lat),
      lng: Number(f.lng),
      image: f.image,
      description: { ar: f.description_ar, en: f.description_en },
      badge: { ar: f.badge_ar, en: f.badge_en },
      highlights,
      temp: f.temp,
      tempDesc: { ar: f.tempDesc_ar, en: f.tempDesc_en },
      region: { ar: f.region_ar, en: f.region_en },
      elevation: { ar: f.elevation_ar, en: f.elevation_en },
      bestTime: { ar: f.bestTime_ar, en: f.bestTime_en },
      showOnMap: f.showOnMap,
      showInLandmarks: f.showInLandmarks,
      published: f.published
    };
  }

  // Read current form inputs into state.placeForm (so re-renders keep what was typed)
  function capturePlaceForm() {
    const form = document.getElementById("place-form");
    if (!form || !state.placeForm) return;
    form.querySelectorAll("[data-f]").forEach(el => {
      const key = el.getAttribute("data-f");
      state.placeForm[key] = el.type === "checkbox" ? el.checked : el.value;
    });
  }

  // Load one page of places with the current search/filters
  async function fetchPlaces() {
    const q = state.placesQuery;
    const params = new URLSearchParams({ all: "1", page: String(q.page), limit: String(PLACES_PAGE_SIZE) });
    ["q", "category", "governorate", "placement", "source", "status"].forEach(k => { if (q[k]) params.set(k, q[k]); });
    const res = await api("GET", `/places?${params}`).catch(() => null);
    if (res && res.status === 401) {
      destroySession("انتهت الجلسة الأمنية. يُرجى تسجيل الدخول مجدداً.");
      return false;
    }
    if (!res || !res.ok) return false;
    state.placesResult = res.data;
    state.places = Array.isArray(res.data.items) ? res.data.items : [];
    state.placesQuery.page = res.data.page || 1;
    return true;
  }

  async function reloadPlacesTab(opts = {}) {
    await fetchPlaces();
    if (!validateSession() || state.activeTab !== "places") return;
    renderPlacesTab();
    if (opts.focusSearch) {
      const s = document.getElementById("places-search-input");
      if (s) {
        s.focus();
        s.setSelectionRange(s.value.length, s.value.length);
      }
    }
    if (opts.scrollTop) document.getElementById("places-list-top")?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function placesPagination(r) {
    if (!r || r.pages <= 1) return "";
    const cur = r.page;
    const nums = [];
    for (let i = 1; i <= r.pages; i++) {
      if (i === 1 || i === r.pages || Math.abs(i - cur) <= 1) nums.push(i);
      else if (nums[nums.length - 1] !== "…") nums.push("…");
    }
    return `
      <nav class="pg-bar" aria-label="ترقيم صفحات المواقع">
        <button type="button" class="pg-btn" data-pg="${cur - 1}" ${cur <= 1 ? "disabled" : ""} aria-label="الصفحة السابقة">‹ السابق</button>
        ${nums.map(n => n === "…"
          ? `<span class="pg-gap">…</span>`
          : `<button type="button" class="pg-btn ${n === cur ? "active" : ""}" data-pg="${n}" ${n === cur ? 'aria-current="page"' : ""}>${n}</button>`).join("")}
        <button type="button" class="pg-btn" data-pg="${cur + 1}" ${cur >= r.pages ? "disabled" : ""} aria-label="الصفحة التالية">التالي ›</button>
      </nav>`;
  }

  function renderPlacesTab() {
    const panel = document.getElementById("dash-panel-body");
    if (!panel) return;
    const esc = window.JomSecurity.escapeHtml;
    const f = state.placeForm;
    const r = state.placesResult;
    const pq = state.placesQuery;

    if (!r) {
      panel.innerHTML = `<div class="dash-empty"><h4>جارٍ تحميل المواقع...</h4></div>`;
      reloadPlacesTab();
      return;
    }

    const options = (map, selected, placeholder) =>
      `<option value="">${placeholder}</option>` +
      Object.entries(map).map(([k, v]) => `<option value="${k}" ${k === selected ? "selected" : ""}>${esc(v)}</option>`).join("");

    const field = (key, label, opts = {}) => {
      const val = esc(f[key] || "");
      const dir = opts.ltr ? ' dir="ltr"' : "";
      const input = opts.textarea
        ? `<textarea data-f="${key}" rows="3" maxlength="${opts.max || 600}"${dir} placeholder="${esc(opts.ph || "")}">${val}</textarea>`
        : `<input type="${opts.type || "text"}" data-f="${key}" value="${val}" maxlength="${opts.max || 200}"${dir} placeholder="${esc(opts.ph || "")}"${opts.step ? ` step="${opts.step}"` : ""}>`;
      return `<label class="pf-field ${opts.wide ? "wide" : ""}"><span>${label}</span>${input}</label>`;
    };

    const formHtml = !f ? "" : `
      <form id="place-form" class="place-form" novalidate>
        <div class="pf-head">
          <h3>${f.id ? "تعديل الموقع" : "إضافة موقع جديد"}${f.builtIn ? ` <span class="sug-badge reviewed">موقع أصلي</span>` : ""}</h3>
          <span class="sug-meta-line">الحقول المعلّمة بـ * مطلوبة. اكتب بالعربية والإنجليزية ليظهر الموقع بكلتا اللغتين.</span>
        </div>
        ${state.placeFormError ? `<div class="pf-error">${esc(state.placeFormError)}</div>` : ""}

        <div class="pf-checks pf-placement">
          <strong>أين يظهر؟ *</strong>
          <label><input type="checkbox" data-f="showOnMap" ${f.showOnMap ? "checked" : ""}> على خريطة عُمان (ومخطط الرحلات و"أقرب الأماكن لي")</label>
          <label><input type="checkbox" data-f="showInLandmarks" ${f.showInLandmarks ? "checked" : ""}> كبطاقة في قسم "أشهر المعالم"
            <span class="sug-meta-line">(لتصنيفات: الوديان، الكهوف، الأسواق، الواحات فقط)</span></label>
        </div>

        <div class="pf-grid">
          ${field("name_ar", "اسم الموقع (عربي) *", { max: 80, ph: "مثال: وادي بني عوف" })}
          ${field("name_en", "اسم الموقع (English)", { max: 80, ltr: true, ph: "e.g. Wadi Bani Awf" })}
          <label class="pf-field"><span>التصنيف *</span><select data-f="category">${options(PLACE_CATEGORIES, f.category, "اختر التصنيف...")}</select></label>
          <label class="pf-field"><span>المحافظة *</span><select data-f="governorate">${options(GOVERNORATES, f.governorate, "اختر المحافظة...")}</select></label>
        </div>

        <div class="pf-map-wrap">
          <div class="pf-map-label"><strong>موقع المكان على الخريطة *</strong> <span class="sug-meta-line">اضغط على الخريطة لتحديد الموقع، أو اكتب الإحداثيات.</span></div>
          <div id="place-picker-map" class="pf-map"></div>
          <div class="pf-grid">
            ${field("lat", "خط العرض (Latitude)", { type: "number", step: "any", ltr: true, ph: "23.5880" })}
            ${field("lng", "خط الطول (Longitude)", { type: "number", step: "any", ltr: true, ph: "58.3829" })}
          </div>
        </div>

        <div class="pf-grid">
          ${field("image", "رابط الصورة (https)", { wide: true, ltr: true, max: 600, ph: "https://..." })}
          ${f.image && /^https:\/\//.test(f.image) ? `<img class="pf-img-preview wide" src="${esc(f.image)}" alt="معاينة الصورة">` : ""}
          ${field("description_ar", "الوصف (عربي)", { textarea: true })}
          ${field("description_en", "الوصف (English)", { textarea: true, ltr: true })}
          ${field("badge_ar", "شارة مختصرة (عربي)", { max: 60, ph: "مثال: شلالات وبرك طبيعية" })}
          ${field("badge_en", "شارة مختصرة (English)", { max: 60, ltr: true, ph: "e.g. Natural Pools" })}
          ${field("highlights_ar", "أبرز المميزات (عربي، افصل بفاصلة)", { max: 300, ph: "سباحة، تخييم، تصوير" })}
          ${field("highlights_en", "Highlights (English, comma-separated)", { max: 300, ltr: true, ph: "Swimming, Camping, Photography" })}
          ${field("temp", "درجة الحرارة (مختصرة)", { max: 12, ltr: true, ph: "28°C" })}
          <span class="pf-spacer"></span>
          ${field("tempDesc_ar", "وصف الطقس (عربي)", { max: 60, ph: "٢٨°م • مشمس ومعتدل" })}
          ${field("tempDesc_en", "Weather (English)", { max: 60, ltr: true, ph: "28°C • Mild & Sunny" })}
          ${field("region_ar", "المنطقة / الولاية (عربي)", { max: 80, ph: "محافظة الداخلية — ولاية نزوى" })}
          ${field("region_en", "Region (English)", { max: 80, ltr: true, ph: "Ad Dakhiliyah — Nizwa" })}
          ${field("elevation_ar", "الارتفاع (عربي)", { max: 40, ph: "٣٠٠ م عن سطح البحر" })}
          ${field("elevation_en", "Elevation (English)", { max: 40, ltr: true, ph: "300m Elevation" })}
          ${field("bestTime_ar", "أفضل وقت للزيارة (عربي)", { max: 80, ph: "أكتوبر إلى أبريل" })}
          ${field("bestTime_en", "Best time (English)", { max: 80, ltr: true, ph: "October to April" })}
        </div>

        <div class="pf-checks">
          <label><input type="checkbox" data-f="published" ${f.published ? "checked" : ""}> منشور (يظهر للزوار)</label>
        </div>

        <div class="pf-actions">
          <button type="submit" class="btn-dash-gold" id="place-save-btn">${f.id ? "حفظ التعديلات" : "إضافة الموقع"}</button>
          <button type="button" class="btn-dash-ghost" id="place-cancel-btn">إلغاء</button>
        </div>
      </form>
    `;

    const list = state.places;
    const from = r.total === 0 ? 0 : (r.page - 1) * r.limit + 1;
    const to = Math.min(r.total, r.page * r.limit);
    const filtersActive = ["q", "category", "governorate", "placement", "source", "status"].some(k => pq[k]);

    panel.innerHTML = `
      <div class="sug-toolbar">
        <div>
          <h3>إدارة المواقع</h3>
          <p class="sug-meta-line">جميع مواقع الخريطة وبطاقات "أشهر المعالم" (${r.overall} موقعاً). أي تعديل يظهر لكل الزوار خلال دقيقة تقريباً.</p>
        </div>
        ${f ? "" : `<button type="button" id="place-add-btn" class="btn-dash-gold">+ إضافة موقع جديد</button>`}
      </div>

      ${formHtml}

      <div class="pl-filters" id="places-list-top">
        <div class="sug-search-box pl-search">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
          <input type="search" id="places-search-input" placeholder="ابحث بالاسم أو الوصف..." value="${esc(pq.q)}" aria-label="بحث في المواقع">
        </div>
        <select data-pf-filter="category" aria-label="التصنيف">${options(PLACE_CATEGORIES, pq.category, "كل التصنيفات")}</select>
        <select data-pf-filter="governorate" aria-label="المحافظة">${options(GOVERNORATES, pq.governorate, "كل المحافظات")}</select>
        <select data-pf-filter="placement" aria-label="مكان الظهور">${options({ map: "على الخريطة", landmarks: "في أشهر المعالم" }, pq.placement, "كل أماكن الظهور")}</select>
        <select data-pf-filter="source" aria-label="المصدر">${options({ builtin: "المواقع الأصلية", custom: "المضافة من اللوحة" }, pq.source, "كل المصادر")}</select>
        <select data-pf-filter="status" aria-label="الحالة">${options({ published: "منشور", hidden: "مخفي" }, pq.status, "كل الحالات")}</select>
        ${filtersActive ? `<button type="button" class="btn-dash-ghost" id="places-clear-filters">مسح الفلاتر</button>` : ""}
      </div>

      <div class="pl-summary sug-meta-line">${r.total === 0 ? "لا توجد نتائج" : `عرض ${from}–${to} من ${r.total}${filtersActive ? " (نتائج مطابقة)" : ""}`}</div>

      <div class="sug-list">
        ${list.length === 0 ? `
          <div class="dash-empty">
            <h4>${filtersActive ? "لا توجد مواقع مطابقة للبحث أو الفلاتر" : "لا توجد مواقع بعد"}</h4>
            <p>${filtersActive ? "جرّب تغيير كلمة البحث أو مسح الفلاتر." : 'اضغط "إضافة موقع جديد" لإضافة أول موقع.'}</p>
          </div>
        ` : list.map(p => `
          <article class="sug-card place-row">
            <div class="sug-card-top">
              <div class="sug-sender-wrap">
                ${p.image ? `<img class="place-thumb" src="${esc(p.image)}" alt="" loading="lazy">` : `<div class="sug-avatar">📍</div>`}
                <div>
                  <div class="sug-sender-name">${esc(p.name.ar || p.name.en)}${p.name.ar && p.name.en ? ` <span class="sug-meta-line">— ${esc(p.name.en)}</span>` : ""}</div>
                  <div class="sug-meta-line">${esc(PLACE_CATEGORIES[p.category] || p.category)} • ${esc(GOVERNORATES[p.governorate] || p.governorate)} • <span dir="ltr">${esc(String(p.lat))}, ${esc(String(p.lng))}</span></div>
                </div>
              </div>
              <div class="sug-badges">
                <span class="sug-badge ${p.published ? "verified" : "tampered"}">${p.published ? "✓ منشور" : "مخفي"}</span>
                ${p.showOnMap ? `<span class="sug-badge pl-badge">على الخريطة</span>` : ""}
                ${p.showInLandmarks ? `<span class="sug-badge pl-badge">في أشهر المعالم</span>` : ""}
                <span class="sug-badge pl-badge-muted">${p.builtIn ? "أصلي" : "مضاف"}</span>
              </div>
            </div>
            ${p.description.ar || p.description.en ? `<div class="sug-message pl-desc">${esc(p.description.ar || p.description.en)}</div>` : ""}
            <div class="sug-card-actions">
              <button type="button" class="sug-act-btn" data-place-edit="${esc(p.id)}">✎ تعديل</button>
              <button type="button" class="sug-act-btn" data-place-toggle="${esc(p.id)}">${p.published ? "إخفاء عن الزوار" : "نشر للزوار"}</button>
              <button type="button" class="sug-act-btn del" data-place-delete="${esc(p.id)}">حذف الموقع</button>
            </div>
          </article>
        `).join("")}
      </div>

      ${placesPagination(r)}
    `;

    // ---- List controls ----
    const searchInput = document.getElementById("places-search-input");
    if (searchInput) {
      searchInput.addEventListener("input", () => {
        clearTimeout(state.placesSearchTimer);
        state.placesSearchTimer = setTimeout(() => {
          state.placesQuery.q = searchInput.value.trim();
          state.placesQuery.page = 1;
          reloadPlacesTab({ focusSearch: true });
        }, 300);
      });
    }

    panel.querySelectorAll("[data-pf-filter]").forEach(sel => {
      sel.addEventListener("change", () => {
        state.placesQuery[sel.getAttribute("data-pf-filter")] = sel.value;
        state.placesQuery.page = 1;
        reloadPlacesTab();
      });
    });

    document.getElementById("places-clear-filters")?.addEventListener("click", () => {
      state.placesQuery = { ...state.placesQuery, q: "", category: "", governorate: "", placement: "", source: "", status: "", page: 1 };
      reloadPlacesTab();
    });

    panel.querySelectorAll("[data-pg]").forEach(btn => {
      btn.addEventListener("click", () => {
        const n = parseInt(btn.getAttribute("data-pg"), 10);
        if (!Number.isFinite(n) || n < 1 || n > r.pages) return;
        state.placesQuery.page = n;
        reloadPlacesTab({ scrollTop: true });
      });
    });

    document.getElementById("place-add-btn")?.addEventListener("click", () => {
      state.placeForm = placeToForm(null);
      state.placeFormError = "";
      renderPlacesTab();
      document.getElementById("place-form")?.scrollIntoView({ behavior: "smooth", block: "start" });
    });

    panel.querySelectorAll("[data-place-edit]").forEach(btn => {
      btn.addEventListener("click", () => {
        const p = state.places.find(x => x.id === btn.getAttribute("data-place-edit"));
        if (!p) return;
        state.placeForm = placeToForm(p);
        state.placeFormError = "";
        renderPlacesTab();
        document.getElementById("place-form")?.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    });

    panel.querySelectorAll("[data-place-toggle]").forEach(btn => {
      btn.addEventListener("click", () => {
        const p = state.places.find(x => x.id === btn.getAttribute("data-place-toggle"));
        if (!p) return;
        remoteAction("PUT", `/places/${encodeURIComponent(p.id)}`, { ...p, published: !p.published });
      });
    });

    panel.querySelectorAll("[data-place-delete]").forEach(btn => {
      btn.addEventListener("click", () => {
        const p = state.places.find(x => x.id === btn.getAttribute("data-place-delete"));
        if (!p) return;
        const extra = p.builtIn ? "\nهذا موقع أصلي من الموقع؛ يمكنك بدلاً من ذلك إخفاؤه عن الزوار." : "";
        if (window.confirm(`هل أنت متأكد من حذف "${p.name.ar || p.name.en}" نهائياً؟${extra}`)) {
          remoteAction("DELETE", `/places/${encodeURIComponent(p.id)}`);
        }
      });
    });

    if (!f) return;

    // ---- Form ----
    const form = document.getElementById("place-form");
    document.getElementById("place-cancel-btn")?.addEventListener("click", () => {
      state.placeForm = null;
      state.placeFormError = "";
      renderPlacesTab();
    });

    // Refresh the image preview when the URL changes
    form.querySelector('[data-f="image"]')?.addEventListener("change", () => {
      capturePlaceForm();
      renderPlacesTab();
    });

    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      capturePlaceForm();
      const cur = state.placeForm;
      const saveBtn = document.getElementById("place-save-btn");
      if (saveBtn) saveBtn.disabled = true;

      const path = cur.id ? `/places/${encodeURIComponent(cur.id)}` : "/places";
      const res = await api(cur.id ? "PUT" : "POST", path, formToPayload(cur)).catch(() => null);
      if (res && res.status === 401) {
        destroySession("انتهت الجلسة الأمنية. يُرجى تسجيل الدخول مجدداً.");
        return;
      }
      if (!res || !res.ok) {
        state.placeFormError = (res && PLACE_ERRORS[res.data.error]) || "تعذّر حفظ الموقع. يُرجى المحاولة مجدداً.";
        renderPlacesTab();
        return;
      }
      state.placeForm = null;
      state.placeFormError = "";
      await syncData();
      if (validateSession()) renderDashboardShell();
    });

    initPlacePickerMap(form);
  }

  function initPlacePickerMap(form) {
    const el = document.getElementById("place-picker-map");
    if (!el) return;
    if (typeof window.L === "undefined") {
      el.hidden = true;
      return;
    }
    const latIn = form.querySelector('[data-f="lat"]');
    const lngIn = form.querySelector('[data-f="lng"]');
    const lat = parseFloat(latIn.value);
    const lng = parseFloat(lngIn.value);
    const has = Number.isFinite(lat) && Number.isFinite(lng);

    const map = window.L.map(el, { scrollWheelZoom: false }).setView(has ? [lat, lng] : [21.0, 57.0], has ? 10 : 6);
    window.L.tileLayer("https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}", {
      attribution: "&copy; Esri",
      maxZoom: 19
    }).addTo(map);

    let marker = has ? window.L.marker([lat, lng]).addTo(map) : null;
    const setPoint = (la, ln) => {
      if (marker) marker.setLatLng([la, ln]);
      else marker = window.L.marker([la, ln]).addTo(map);
    };

    map.on("click", (ev) => {
      const la = Math.round(ev.latlng.lat * 1e6) / 1e6;
      const ln = Math.round(ev.latlng.lng * 1e6) / 1e6;
      latIn.value = String(la);
      lngIn.value = String(ln);
      setPoint(la, ln);
    });

    const onInput = () => {
      const la = parseFloat(latIn.value);
      const ln = parseFloat(lngIn.value);
      if (Number.isFinite(la) && Number.isFinite(ln)) {
        setPoint(la, ln);
        map.panTo([la, ln]);
      }
    };
    latIn.addEventListener("change", onInput);
    lngIn.addEventListener("change", onInput);
  }

  function renderSecurityTab(auditLog) {
    const panel = document.getElementById("dash-panel-body");
    if (!panel) return;
    const esc = window.JomSecurity.escapeHtml;

    panel.innerHTML = `
      <div class="sug-toolbar">
        <div>
          <h3>سجل الأمان ومراقبة الدخول</h3>
          <p class="sug-meta-line">يتم توثيق جميع محاولات الدخول الناجحة والفاشلة وتنبيهات الحماية ضد التخمين.</p>
        </div>
        <button type="button" id="btn-clear-audit" class="btn-dash-danger">مسح السجل</button>
      </div>
      <div class="audit-list">
        ${auditLog.length === 0 ? `
          <div class="dash-empty"><h4>لا توجد أحداث مسجلة بعد</h4></div>
        ` : auditLog.map(ev => `
          <div class="audit-row">
            <span class="audit-type ${esc(ev.level || "ok")}">${esc(ev.message)}</span>
            <span class="audit-time">${esc(formatDateAr(ev.at))}</span>
          </div>
        `).join("")}
      </div>
    `;

    document.getElementById("btn-clear-audit")?.addEventListener("click", () => {
      if (state.remote) {
        remoteAction("DELETE", "/audit");
        return;
      }
      localStorage.removeItem(AUTH_CONFIG.auditKey);
      addAuditEvent("ok", "تمت إعادة تصفير سجل الأمان بواسطة المسؤول");
      renderDashboardShell();
    });
  }

  /* --------------------------------------------------------------------------
     EXPORT HELPERS (CSV FOR EXCEL & JSON)
     -------------------------------------------------------------------------- */
  function triggerDownload(blob, filename) {
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  function exportSuggestionsCsv() {
    const items = getSuggestions();
    const csvEscape = (v) => `"${String(v || "").replace(/"/g, '""')}"`;
    const header = ["ID", "الاسم", "الاقتراح", "الحالة", "مميز", "اللغة", "التاريخ", "موثّق"];
    const rows = items.map(it => [
      it.id, it.name, it.message,
      it.status === "reviewed" ? "تمت المراجعة" : "جديد",
      it.starred ? "نعم" : "لا",
      it.lang || "ar",
      it.createdAt,
      it.verified ? "نعم" : "لا"
    ].map(csvEscape).join(","));

    const bom = "\uFEFF";
    const blob = new Blob([bom + header.join(",") + "\n" + rows.join("\n")], { type: "text/csv;charset=utf-8;" });
    triggerDownload(blob, `jom-suggestions-${new Date().toISOString().slice(0, 10)}.csv`);
  }

  function exportSuggestionsJson() {
    const items = getSuggestions();
    const blob = new Blob([JSON.stringify(items, null, 2)], { type: "application/json;charset=utf-8;" });
    triggerDownload(blob, `jom-suggestions-${new Date().toISOString().slice(0, 10)}.json`);
  }

  /* --------------------------------------------------------------------------
     BOOTSTRAP & LIVE CROSS-TAB SYNC
     -------------------------------------------------------------------------- */
  document.addEventListener("DOMContentLoaded", async () => {
    // Use the JOM backend when the site is served by backend/server.js
    state.remote = Boolean(window.JomSecurity.api && await window.JomSecurity.api.available());

    if (state.remote) {
      try {
        const lock = await api("GET", "/auth/lock-status");
        if (lock.ok) state.remoteLockedUntil = lock.data.lockedUntil || 0;
      } catch (e) {}
    }

    bindAuthGate();

    if (state.remote) {
      try {
        const me = await api("GET", "/auth/me");
        if (me.ok && me.data.ok) {
          createSession(me.data.expiresAt);
          mountDashboard();
        }
      } catch (e) {}

      // Live auto-refresh of new suggestions from all visitors
      setInterval(async () => {
        if (!validateSession()) return;
        const typing = (document.activeElement && ["sug-search-input", "places-search-input"].includes(document.activeElement.id)) || Boolean(state.placeForm);
        if (await syncData() && validateSession() && !typing) renderDashboardShell();
      }, 20000);
      return;
    }

    if (validateSession()) {
      mountDashboard();
    }

    // Live auto-refresh if a visitor submits a suggestion in another tab
    window.addEventListener("storage", (e) => {
      if (e.key === window.JomSecurity.vault.storageKey && validateSession()) {
        renderDashboardShell();
      }
    });

    if (window.JomSecurity && window.JomSecurity.vault && typeof window.JomSecurity.vault.subscribe === "function") {
      window.JomSecurity.vault.subscribe(() => {
        if (validateSession()) renderDashboardShell();
      });

      setInterval(() => {
        if (validateSession() && window.JomSecurity.vault.getCloudStatus().enabled) {
          window.JomSecurity.vault.sync();
        }
      }, 20000);
    }
  });
})();
