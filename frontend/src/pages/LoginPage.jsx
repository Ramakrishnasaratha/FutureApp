import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import BrandHeader from "../components/BrandHeader";
import AlertBanner from "../components/AlertBanner";
import PasswordInput from "../components/PasswordInput";
import { authApi } from "../services/api";

export default function LoginPage({ onLoginSuccess }) {
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);
  const [alert, setAlert] = useState({ type: "", message: "" });
  const [loading, setLoading] = useState(false);

  const clearAlert = () => {
    if (alert.message) setAlert({ type: "", message: "" });
  };

  async function handleSubmit(event) {
    event.preventDefault();
    clearAlert();

    const trimmedUsername = username.trim();
    if (!trimmedUsername || !password) {
      setAlert({ type: "error", message: "Please enter both username and password." });
      return;
    }

    setLoading(true);
    try {
      const data = await authApi.login({
        username: trimmedUsername,
        password,
        rememberMe,
      });

      onLoginSuccess({
        ...data.user,
        rememberMe: Boolean(data.rememberMe),
      });
      navigate("/dashboard", { replace: true });
    } catch (error) {
      setAlert({
        type: "error",
        message: error.message || "Invalid username or password.",
      });
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="auth-page">
      <div className="bg-orb bg-orb-1" aria-hidden="true" />
      <div className="bg-orb bg-orb-2" aria-hidden="true" />

      <main className="auth-container">
        <section className="auth-card" aria-labelledby="login-heading">
          <header>
            <BrandHeader badgeText="Full-Stack" />
          </header>

          <div className="card-intro">
            <h1 id="login-heading">Welcome back</h1>
            <p>Sign in to access your FutureApp workspace.</p>
          </div>

          <AlertBanner type={alert.type} message={alert.message} />

          <form className="auth-form" onSubmit={handleSubmit} noValidate>
            <div className="form-group">
              <label htmlFor="login-username">Username</label>
              <div className="input-wrapper">
                <span className="input-icon" aria-hidden="true">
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
                </span>
                <input
                  type="text"
                  id="login-username"
                  name="username"
                  value={username}
                  onChange={(e) => {
                    setUsername(e.target.value);
                    clearAlert();
                  }}
                  placeholder="Enter your username"
                  autoComplete="username"
                  disabled={loading}
                  required
                />
              </div>
            </div>

            <PasswordInput
              id="login-password"
              name="password"
              label="Password"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                clearAlert();
              }}
              placeholder="Enter your password"
              autoComplete="current-password"
              disabled={loading}
            />

            <div className="form-options">
              <label className="checkbox-label" htmlFor="remember-me">
                <input
                  type="checkbox"
                  id="remember-me"
                  name="rememberMe"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  disabled={loading}
                />
                <span className="checkbox-custom" aria-hidden="true" />
                <span>Remember me</span>
              </label>
            </div>

            <button type="submit" className="btn btn-primary" disabled={loading}>
              <span>{loading ? "Signing in..." : "Login"}</span>
              {!loading && (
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
              )}
            </button>
          </form>

          <footer className="auth-footer">
            <p>
              Don&apos;t have an account? <Link to="/signup">Create one</Link>
            </p>
          </footer>
        </section>

        <p className="prototype-note">
          Secured with bcrypt hashing, HttpOnly session cookies, and MongoDB Atlas.
        </p>
      </main>
    </div>
  );
}
