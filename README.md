# jom-company-
jom company website source code

## Structure

- `سياحه/` — the website (static HTML/CSS/JS) and the admin dashboard (`سياحه/jomcompanyadmindashboard/`)
- `backend/` — Node.js backend that serves the website and stores data in SQLite

## Running with the backend

Requires **Node.js 22.13 or newer** (no `npm install` needed — the backend has zero dependencies).

```bash
cd backend
cp .env.example .env   # optional: change port, admin credentials, etc.
npm start
```

Then open:

- Website: http://localhost:3000
- Admin dashboard: http://localhost:3000/jomcompanyadmindashboard/

The SQLite database is created at `backend/data/jom.db` (git-ignored). Back this file up to keep the suggestions.

### What the backend does

| Feature | Before (browser only) | With the backend |
|---|---|---|
| Visitor suggestions | Saved only in the visitor's own browser — the admin never saw them | Saved in the server database; the admin sees suggestions from every visitor |
| Admin login | Password check in client JavaScript | Checked on the server (PBKDF2), per-IP lockout, HttpOnly session cookie |
| Security audit log | Per-browser | Stored on the server, records the IP of each event |
| Visitor counter | Per-browser estimate | Real shared count (one visit per IP per 30 min, plus `VISITOR_BASELINE`) |

The existing admin username/password continue to work. To change them, set `ADMIN_USERNAME` and `ADMIN_PASSWORD` in `backend/.env`.

If the site is opened without the backend (e.g. GitHub Pages or opening `index.html` directly), it automatically falls back to the old browser-only behaviour.

### API

| Method | Path | Auth | Purpose |
|---|---|---|---|
| GET | `/api/health` | – | Health check |
| POST | `/api/suggestions` | – | Submit a suggestion `{name, message, lang}` (rate-limited) |
| POST | `/api/visits` | – | Count a visit `{newSession}` → `{total, today}` |
| POST | `/api/auth/login` | – | `{username, password}` → session cookie |
| POST | `/api/auth/logout` | admin | End session |
| GET | `/api/auth/me` | admin | Session check |
| GET | `/api/suggestions` | admin | List suggestions |
| PATCH | `/api/suggestions/:id` | admin | `{status: "new"\|"reviewed", starred: bool}` |
| DELETE | `/api/suggestions/:id` | admin | Delete a suggestion |
| GET / DELETE | `/api/audit` | admin | Read / clear the audit log |
| GET | `/api/stats` | admin | Visitor stats |

### Deploying

Run `npm start` in `backend/` on any Node host (VPS, Render, Railway, Fly.io…) with a persistent disk for `backend/data/`.
Behind a reverse proxy with HTTPS, set `TRUST_PROXY=1` and `COOKIE_SECURE=1`.
