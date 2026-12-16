import { useEffect, useState } from "react";
import AuthenticatedLayout from "../components/AuthenticatedLayout";

/**
 * Easy-to-replace gallery items.
 * To use your own photos, place them in `frontend/public/images/gallery/`
 * and update the `src` paths below.
 */
const GALLERY_ITEMS = [
  {
    id: "nebula-ui",
    title: "Nebula Interface",
    category: "UI Design",
    description: "Dark navy and purple glassmorphic workspace surfaces.",
    src: "/images/gallery/nebula-ui.svg",
  },
  {
    id: "auth-shield",
    title: "Zero-Trust Auth",
    category: "Security",
    description: "HttpOnly JWT cookies paired with 12-round bcrypt hashing.",
    src: "/images/gallery/auth-shield.svg",
  },
  {
    id: "atlas-cluster",
    title: "Atlas Cloud Mesh",
    category: "Database",
    description: "Distributed MongoDB Atlas persistence via Mongoose ODM.",
    src: "/images/gallery/atlas-cluster.svg",
  },
  {
    id: "responsive-grid",
    title: "Fluid Breakpoints",
    category: "Responsive",
    description: "Adaptive layouts tested from 320px mobile to 1920px desktop.",
    src: "/images/gallery/responsive-grid.svg",
  },
  {
    id: "api-gateway",
    title: "Express REST Core",
    category: "Backend",
    description: "Rate-limited endpoints with Helmet headers and strict CORS.",
    src: "/images/gallery/api-gateway.svg",
  },
  {
    id: "react-router",
    title: "Instant SPA Routing",
    category: "Frontend",
    description: "Smooth client-side transitions powered by React Router.",
    src: "/images/gallery/react-router.svg",
  },
];

export default function GalleryPage({ user, onLogout }) {
  const [selectedIndex, setSelectedIndex] = useState(null);

  const selectedItem = selectedIndex !== null ? GALLERY_ITEMS[selectedIndex] : null;

  useEffect(() => {
    if (selectedIndex === null) return undefined;

    function handleKeyDown(event) {
      if (event.key === "Escape") {
        setSelectedIndex(null);
      } else if (event.key === "ArrowRight") {
        setSelectedIndex((prev) => (prev + 1) % GALLERY_ITEMS.length);
      } else if (event.key === "ArrowLeft") {
        setSelectedIndex((prev) => (prev - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length);
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedIndex]);

  return (
    <AuthenticatedLayout user={user} onLogout={onLogout}>
      <section className="hero-banner">
        <div className="hero-content">
          <span className="status-chip">
            <span className="status-dot" aria-hidden="true" />
            Visual Showcase
          </span>
          <h1>FutureApp Gallery</h1>
          <p className="hero-subtitle">
            Explore FutureApp architecture and design highlights. Click any card to inspect it in
            the full-size lightbox.
          </p>
        </div>
      </section>

      <section aria-label="Gallery images">
        <div className="gallery-grid">
          {GALLERY_ITEMS.map((item, index) => (
            <button
              key={item.id}
              type="button"
              className="gallery-card"
              onClick={() => setSelectedIndex(index)}
              aria-label={`View ${item.title} in larger modal`}
            >
              <div className="gallery-thumb">
                <img src={item.src} alt={item.title} loading="lazy" />
              </div>
              <div className="gallery-caption">
                <span className="roadmap-tag">{item.category}</span>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            </button>
          ))}
        </div>
      </section>

      {selectedItem && (
        <div
          className="lightbox-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="lightbox-title"
          onClick={() => setSelectedIndex(null)}
        >
          <div className="lightbox-modal" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="lightbox-close"
              onClick={() => setSelectedIndex(null)}
              aria-label="Close image preview"
              autoFocus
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
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>

            <div className="lightbox-media">
              <img src={selectedItem.src} alt={selectedItem.title} />
            </div>

            <div className="lightbox-footer">
              <div className="lightbox-info">
                <span className="roadmap-tag">{selectedItem.category}</span>
                <h2 id="lightbox-title">{selectedItem.title}</h2>
                <p>{selectedItem.description}</p>
              </div>

              <div className="lightbox-controls">
                <button
                  type="button"
                  className="btn btn-outline"
                  onClick={() =>
                    setSelectedIndex(
                      (prev) => (prev - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length
                    )
                  }
                  aria-label="Previous image"
                >
                  Prev
                </button>
                <button
                  type="button"
                  className="btn btn-outline"
                  onClick={() => setSelectedIndex((prev) => (prev + 1) % GALLERY_ITEMS.length)}
                  aria-label="Next image"
                >
                  Next
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </AuthenticatedLayout>
  );
}
