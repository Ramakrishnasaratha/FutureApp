import Navbar from "./Navbar";

export default function AuthenticatedLayout({ user, onLogout, children }) {
  return (
    <div className="dashboard-page">
      <div className="bg-orb bg-orb-1" aria-hidden="true" />
      <div className="bg-orb bg-orb-2" aria-hidden="true" />
      <Navbar user={user} onLogout={onLogout} />
      <main className="dashboard-main">{children}</main>
    </div>
  );
}
