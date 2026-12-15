export default function AlertBanner({ type, message }) {
  if (!message) return null;

  return (
    <div className={`alert alert--${type}`} role="alert" aria-live="polite">
      {message}
    </div>
  );
}
