import { Link } from "react-router-dom";
import AuthenticatedLayout from "../components/AuthenticatedLayout";

const QUICK_LINKS = [
  {
    to: "/home",
    title: "Home",
    badge: "Workspace",
    description: "Your central FutureApp hub with quick access to every section.",
    action: "You are here",
  },
  {
    to: "/about",
    title: "About",
    badge: "Platform",
    description: "Explore our mission, vision, and the full-stack architecture powering FutureApp.",
    action: "Explore About",
  },
  {
    to: "/gallery",
    title: "Gallery",
    badge: "Showcase",
    description: "Browse visual highlights and design concepts in an interactive lightbox.",
    action: "Open Gallery",
  },
];

export default function HomePage({ user, onLogout }) {
  const username = user?.username || "User";

  return (
    <AuthenticatedLayout user={user} onLogout={onLogout}>
      <section className="hero-banner">
        <div className="hero-content">
          <span className="status-chip">
            <span className="status-dot" aria-hidden="true" />
            Welcome back, {username}
          </span>
          <h1>Welcome to FutureApp</h1>
          <p className="hero-subtitle">
            FutureApp is a modern, security-first full-stack web platform built with React 19,
            Express.js, and MongoDB Atlas. Navigate smoothly across your workspace below.
          </p>
          <div className="hero-actions">
            <Link to="/about" className="btn btn-primary hero-btn">
              <span>Learn More</span>
            </Link>
            <Link to="/gallery" className="btn btn-outline hero-btn-secondary">
              <span>View Gallery</span>
            </Link>
            <Link to="/dashboard" className="btn btn-outline hero-btn-secondary">
              <span>Account Dashboard</span>
            </Link>
          </div>
        </div>
      </section>

      <section aria-labelledby="quick-nav-heading">
        <div className="section-header">
          <h2 id="quick-nav-heading">Quick Navigation</h2>
          <p>Jump directly to any section of FutureApp without reloading.</p>
        </div>

        <div className="quick-grid">
          {QUICK_LINKS.map((card) => (
            <Link key={card.to} to={card.to} className="quick-card">
              <div className="quick-card-top">
                <span className="roadmap-tag">{card.badge}</span>
              </div>
              <h3>{card.title}</h3>
              <p>{card.description}</p>
              <span className="quick-card-cta">
                {card.action}
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <line x1="5" y1="12" x2="19" y2="12" />
                  <polyline points="12 5 19 12 12 19" />
                </svg>
              </span>
            </Link>
          ))}
        </div>
      </section>
    </AuthenticatedLayout>
  );
}
