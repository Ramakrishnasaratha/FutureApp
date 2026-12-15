import { useState } from "react";
import { useNavigate } from "react-router-dom";
import BrandHeader from "../components/BrandHeader";
import { authApi } from "../services/api";

export default function DashboardPage({ user, onLogout }) {
  const navigate = useNavigate();
  const [loggingOut, setLoggingOut] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const username = user?.username || "User";
  const initial = username.charAt(0).toUpperCase() || "U";
  const createdDate = user?.createdAt
    ? new Date(user.createdAt).toLocaleDateString(undefined, {
        dateStyle: "medium",
      })
    : "—";
  const persistenceLabel = user?.rememberMe ? "Remembered (7d)" : "Session Cookie";

  async function handleLogout() {
    setLoggingOut(true);
    try {
      await authApi.logout();
    } catch {
      // Proceed with client state clear even if network call fails
    } finally {
      onLogout();
      navigate("/login", { replace: true });
    }
  }

  return (
    <div className="dashboard-page">
      <div className="bg-orb bg-orb-1" aria-hidden="true" />
      <div className="bg-orb bg-orb-2" aria-hidden="true" />

      <header className="topbar">
        <div className="topbar-inner">
          <BrandHeader inline badgeText="MongoDB Atlas" />

          <div className="topbar-actions">
            <div className="user-pill" aria-label="Signed in user">
              <span className="user-avatar" aria-hidden="true">
                {initial}
              </span>
              <span className="user-name">{username}</span>
            </div>

            <button
              type="button"
              className="btn btn-outline desktop-logout"
              onClick={handleLogout}
              disabled={loggingOut}
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
                <polyline points="16 17 21 12 16 7" />
                <line x1="21" y1="12" x2="9" y2="12" />
              </svg>
              <span>{loggingOut ? "Signing out..." : "Logout"}</span>
            </button>

            <button
              type="button"
              className="hamburger-btn"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            >
              {menuOpen ? (
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              ) : (
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <line x1="3" y1="6" x2="21" y2="6" />
                  <line x1="3" y1="12" x2="21" y2="12" />
                  <line x1="3" y1="18" x2="21" y2="18" />
                </svg>
              )}
            </button>
          </div>
        </div>

        {menuOpen && (
          <nav
            id="mobile-nav-drawer"
            className="mobile-drawer"
            aria-label="Mobile account navigation"
          >
            <div className="mobile-drawer-user">
              <span className="user-avatar" aria-hidden="true">
                {initial}
              </span>
              <div className="mobile-drawer-meta">
                <span className="user-name">{username}</span>
                <span className="mobile-drawer-sub">{persistenceLabel}</span>
              </div>
            </div>
            <button
              type="button"
              className="btn btn-outline mobile-logout-btn"
              onClick={handleLogout}
              disabled={loggingOut}
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
                <polyline points="16 17 21 12 16 7" />
                <line x1="21" y1="12" x2="9" y2="12" />
              </svg>
              <span>{loggingOut ? "Signing out..." : "Logout"}</span>
            </button>
          </nav>
        )}
      </header>

      <main className="dashboard-main">
        <section className="hero-banner">
          <div className="hero-content">
            <span className="status-chip">
              <span className="status-dot" aria-hidden="true" />
              Authenticated Session
            </span>
            <h1>Welcome to FutureApp</h1>
            <p className="hero-subtitle">
              Signed in as <strong>{username}</strong>. Your workspace is active and protected.
            </p>
          </div>
        </section>

        <section className="stats-grid" aria-label="Account overview">
          <article className="stat-card">
            <div className="stat-icon stat-icon--purple" aria-hidden="true">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                <circle cx="12" cy="7" r="4" />
              </svg>
            </div>
            <div className="stat-body">
              <span className="stat-label">Active Account</span>
              <strong className="stat-value">{username}</strong>
            </div>
          </article>

          <article className="stat-card">
            <div className="stat-icon stat-icon--indigo" aria-hidden="true">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <circle cx="12" cy="12" r="10" />
                <polyline points="12 6 12 12 16 14" />
              </svg>
            </div>
            <div className="stat-body">
              <span className="stat-label">Session Persistence</span>
              <strong className="stat-value">{persistenceLabel}</strong>
            </div>
          </article>

          <article className="stat-card">
            <div className="stat-icon stat-icon--emerald" aria-hidden="true">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
              </svg>
            </div>
            <div className="stat-body">
              <span className="stat-label">Auth Layer</span>
              <strong className="stat-value">HttpOnly JWT + bcrypt</strong>
            </div>
          </article>
        </section>

        <section className="dashboard-panels">
          <article className="panel-card">
            <h2>Session Details</h2>
            <p className="panel-desc">
              Verified via <code>GET /api/auth/me</code> using HttpOnly cookies.
            </p>
            <dl className="detail-list">
              <div className="detail-row">
                <dt>Username</dt>
                <dd>{username}</dd>
              </div>
              <div className="detail-row">
                <dt>Member Since</dt>
                <dd>{createdDate}</dd>
              </div>
              <div className="detail-row">
                <dt>Database</dt>
                <dd>MongoDB Atlas (futureapp.users)</dd>
              </div>
            </dl>
          </article>

          <article className="panel-card">
            <h2>Security Architecture</h2>
            <p className="panel-desc">Production-ready full-stack authentication stack.</p>
            <ul className="roadmap-list">
              <li>
                <span className="roadmap-tag">API</span> Node.js &amp; Express.js with rate limiting
              </li>
              <li>
                <span className="roadmap-tag">DB</span> MongoDB Atlas &amp; Mongoose ODM
              </li>
              <li>
                <span className="roadmap-tag">HASH</span> Salted bcrypt password hashing
              </li>
              <li>
                <span className="roadmap-tag">AUTH</span> Signed JWT in HttpOnly cookies
              </li>
            </ul>
          </article>
        </section>
      </main>
    </div>
  );
}
