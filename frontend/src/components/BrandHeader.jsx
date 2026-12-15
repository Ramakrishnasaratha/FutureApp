export default function BrandHeader({ inline = false, badgeText = "MongoDB" }) {
  return (
    <div className={`brand-header${inline ? " brand-header--inline" : ""}`}>
      <div className="brand-logo" aria-hidden="true">
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M12 2L2 7l10 5 10-5-10-5z" />
          <path d="M2 17l10 5 10-5" />
          <path d="M2 12l10 5 10-5" />
        </svg>
      </div>
      <span className="brand-name">FutureApp</span>
      {badgeText && <span className="prototype-badge">{badgeText}</span>}
    </div>
  );
}
