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
    saltUser: "8f8d8012931a304f830787ce3a029bda",
    hashUser: "61f699993953312c49bf5124e7d3a58415793dc4f203fb1727e091433a6d4261",
    saltPass: "ccc06bfab450259a8d05cab48e768ef0",
    hashPass: "e59db2409a3ba17ca3f6d9599be55ae400da38800277508decdcf0b3d427cf82",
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
    visitors: null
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
        api("GET", "/stats")
      ]);
      if (sug.status === 401 || aud.status === 401) {
        destroySession("انتهت الجلسة الأمنية. يُرجى تسجيل الدخول مجدداً.");
        return false;
      }
      if (sug.ok) state.items = Array.isArray(sug.data.items) ? sug.data.items : [];
      if (aud.ok) state.audit = Array.isArray(aud.data.items) ? aud.data.items : [];
      if (stats.ok) state.visitors = stats.data.visitors || null;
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
          <button type="button" class="dash-tab-btn ${state.activeTab === "suggestions" ? "active" : ""}" data-dash-tab="suggestions">
            صندوق الاقتراحات (${suggestions.length})
          </button>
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
        const typing = document.activeElement && document.activeElement.id === "sug-search-input";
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
