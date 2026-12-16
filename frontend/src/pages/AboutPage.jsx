import AuthenticatedLayout from "../components/AuthenticatedLayout";

const KEY_FEATURES = [
  {
    tag: "AUTH",
    title: "Secure Session Cookies",
    description:
      "JWT tokens are stored exclusively in HttpOnly cookies with SameSite protection and bcrypt password hashing.",
  },
  {
    tag: "UI/UX",
    title: "Modern Glassmorphic Design",
    description:
      "A cohesive dark navy and purple gradient interface crafted for clarity, contrast, and smooth interactions.",
  },
  {
    tag: "DATA",
    title: "MongoDB Atlas Cloud",
    description:
      "User accounts and metadata persist reliably in MongoDB Atlas using Mongoose ODM validation.",
  },
  {
    tag: "RWD",
    title: "Responsive Across Devices",
    description:
      "Tailored layouts and touch-friendly controls from 320px mobile screens up to 1920px+ large desktops.",
  },
];

export default function AboutPage({ user, onLogout }) {
  return (
    <AuthenticatedLayout user={user} onLogout={onLogout}>
      <section className="hero-banner">
        <div className="hero-content">
          <span className="status-chip">
            <span className="status-dot" aria-hidden="true" />
            Platform Overview
          </span>
          <h1>About FutureApp</h1>
          <p className="hero-subtitle">
            FutureApp combines a fast React 19 + Vite single-page experience with a hardened
            Node.js, Express, and MongoDB Atlas backend to deliver dependable authentication and
            clean workspace navigation.
          </p>
        </div>
      </section>

      <section className="dashboard-panels" aria-label="Mission and Vision">
        <article className="panel-card">
          <div className="panel-badge-row">
            <span className="roadmap-tag">MISSION</span>
          </div>
          <h2>Our Mission</h2>
          <p className="panel-body-text">
            To provide a clean, secure, and developer-friendly foundation for modern web
            applications where user privacy, responsive accessibility, and maintainable architecture
            come standard out of the box.
          </p>
        </article>

        <article className="panel-card">
          <div className="panel-badge-row">
            <span className="roadmap-tag">VISION</span>
          </div>
          <h2>Our Vision</h2>
          <p className="panel-body-text">
            To empower teams and creators to ship production-ready full-stack products faster
            without compromising on visual polish, security best practices, or cross-device
            usability.
          </p>
        </article>
      </section>

      <section aria-labelledby="features-heading">
        <div className="section-header">
          <h2 id="features-heading">Key Features</h2>
          <p>Core capabilities built into the FutureApp platform.</p>
        </div>

        <div className="features-grid">
          {KEY_FEATURES.map((feature) => (
            <article key={feature.title} className="panel-card feature-card">
              <span className="roadmap-tag">{feature.tag}</span>
              <h3>{feature.title}</h3>
              <p className="panel-body-text">{feature.description}</p>
            </article>
          ))}
        </div>
      </section>
    </AuthenticatedLayout>
  );
}
