import { Navigate } from "react-router-dom";

export default function ProtectedRoute({ user, checkingAuth, children }) {
  if (checkingAuth) {
    return (
      <div className="loading-screen">
        <div className="bg-orb bg-orb-1" aria-hidden="true" />
        <div className="bg-orb bg-orb-2" aria-hidden="true" />
        <div className="spinner" aria-hidden="true" />
        <p>Verifying secure session...</p>
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return children;
}
