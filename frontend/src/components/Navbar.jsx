import { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import BrandHeader from "./BrandHeader";
import { authApi } from "../services/api";

const NAV_LINKS = [
  { to: "/home", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/gallery", label: "Gallery" },
];

export default function Navbar({ user, onLogout }) {
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);

  const username = user?.username || "User";
  const initial = username.charAt(0).toUpperCase() || "U";

  async function handleLogout() {
    setLoggingOut(true);
    try {
      await authApi.logout();
    } catch {
      // Clear client state even if network request fails
    } finally {
      setMenuOpen(false);
      onLogout();
      navigate("/login", { replace: true });
    }
  }

  return (
    <header className="topbar">
      <div className="topbar-inner">
        <NavLink to="/home" className="brand-link" onClick={() => setMenuOpen(false)}>
          <BrandHeader inline badgeText="MongoDB Atlas" />
        </NavLink>

        <nav className="desktop-nav" aria-label="Primary navigation">
          {NAV_LINKS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) => `nav-link${isActive ? " nav-link--active" : ""}`}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="topbar-actions">
          <NavLink
            to="/dashboard"
            className={({ isActive }) => `user-pill${isActive ? " user-pill--active" : ""}`}
            title="View account dashboard"
            aria-label={`Signed in as ${username}. Open dashboard`}
          >
            <span className="user-avatar" aria-hidden="true">
              {initial}
            </span>
            <span className="user-name">{username}</span>
          </NavLink>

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
          aria-label="Mobile navigation"
        >
          <NavLink
            to="/dashboard"
            className="mobile-drawer-user"
            onClick={() => setMenuOpen(false)}
          >
            <span className="user-avatar" aria-hidden="true">
              {initial}
            </span>
            <div className="mobile-drawer-meta">
              <span className="user-name">{username}</span>
              <span className="mobile-drawer-sub">View Dashboard</span>
            </div>
          </NavLink>

          <div className="mobile-nav-links">
            {NAV_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                onClick={() => setMenuOpen(false)}
                className={({ isActive }) =>
                  `mobile-nav-link${isActive ? " mobile-nav-link--active" : ""}`
                }
              >
                {item.label}
              </NavLink>
            ))}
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
  );
}
