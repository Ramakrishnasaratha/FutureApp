import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import BrandHeader from "../components/BrandHeader";
import AlertBanner from "../components/AlertBanner";
import PasswordInput from "../components/PasswordInput";
import { authApi } from "../services/api";

export default function SignUpPage() {
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [alert, setAlert] = useState({ type: "", message: "" });
  const [loading, setLoading] = useState(false);

  const clearAlert = () => {
    if (alert.message) setAlert({ type: "", message: "" });
  };

  async function handleSubmit(event) {
    event.preventDefault();
    clearAlert();

    const trimmedUsername = username.trim();

    if (!trimmedUsername || !password || !confirmPassword) {
      setAlert({ type: "error", message: "All fields are required." });
      return;
    }

    if (trimmedUsername.length < 3) {
      setAlert({ type: "error", message: "Username must be at least 3 characters long." });
      return;
    }

    if (password.length < 6) {
      setAlert({ type: "error", message: "Password must be at least 6 characters long." });
      return;
    }

    if (password !== confirmPassword) {
      setAlert({ type: "error", message: "Passwords do not match." });
      return;
    }

    setLoading(true);
    try {
      const data = await authApi.signup({
        username: trimmedUsername,
        password,
        confirmPassword,
      });

      setAlert({
        type: "success",
        message: data.message || "Account created successfully! Redirecting to login...",
      });
      setUsername("");
      setPassword("");
      setConfirmPassword("");

      setTimeout(() => {
        navigate("/login");
      }, 1200);
    } catch (error) {
      setAlert({
        type: "error",
        message: error.message || "Unable to create account. Please try again.",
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
        <section className="auth-card" aria-labelledby="signup-heading">
          <header>
            <BrandHeader badgeText="Full-Stack" />
          </header>

          <div className="card-intro">
            <h1 id="signup-heading">Create your account</h1>
            <p>Join FutureApp and start building on a secure foundation.</p>
          </div>

          <AlertBanner type={alert.type} message={alert.message} />

          <form className="auth-form" onSubmit={handleSubmit} noValidate>
            <div className="form-group">
              <label htmlFor="signup-username">Username</label>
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
                  id="signup-username"
                  name="username"
                  value={username}
                  onChange={(e) => {
                    setUsername(e.target.value);
                    clearAlert();
                  }}
                  placeholder="Choose a unique username"
                  autoComplete="username"
                  disabled={loading}
                  required
                />
              </div>
            </div>

            <PasswordInput
              id="signup-password"
              name="password"
              label="Password"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                clearAlert();
              }}
              placeholder="Create a password"
              autoComplete="new-password"
              disabled={loading}
            />

            <PasswordInput
              id="signup-confirm-password"
              name="confirmPassword"
              label="Confirm Password"
              value={confirmPassword}
              onChange={(e) => {
                setConfirmPassword(e.target.value);
                clearAlert();
              }}
              placeholder="Re-enter your password"
              autoComplete="new-password"
              iconType="shield"
              disabled={loading}
            />

            <button type="submit" className="btn btn-primary" disabled={loading}>
              <span>{loading ? "Creating account..." : "Create Account"}</span>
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
                  <path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                  <circle cx="8.5" cy="7" r="4" />
                  <line x1="20" y1="8" x2="20" y2="14" />
                  <line x1="23" y1="11" x2="17" y2="11" />
                </svg>
              )}
            </button>
          </form>

          <footer className="auth-footer">
            <p>
              Already have an account? <Link to="/login">Sign in</Link>
            </p>
          </footer>
        </section>

        <p className="prototype-note">
          Passwords are hashed with bcrypt before storage in MongoDB Atlas.
        </p>
      </main>
    </div>
  );
}
