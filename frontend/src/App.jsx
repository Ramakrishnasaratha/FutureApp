import { useEffect, useState } from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import ProtectedRoute from "./components/ProtectedRoute";
import LoginPage from "./pages/LoginPage";
import SignUpPage from "./pages/SignUpPage";
import HomePage from "./pages/HomePage";
import AboutPage from "./pages/AboutPage";
import GalleryPage from "./pages/GalleryPage";
import DashboardPage from "./pages/DashboardPage";
import { authApi } from "./services/api";

export default function App() {
  const [user, setUser] = useState(null);
  const [checkingAuth, setCheckingAuth] = useState(true);

  useEffect(() => {
    let active = true;

    async function verifySession() {
      try {
        const data = await authApi.getMe();
        if (active && data?.user) {
          setUser({
            ...data.user,
            rememberMe: Boolean(data.rememberMe),
          });
        }
      } catch {
        if (active) setUser(null);
      } finally {
        if (active) setCheckingAuth(false);
      }
    }

    verifySession();
    return () => {
      active = false;
    };
  }, []);

  const handleLogout = () => setUser(null);

  return (
    <Routes>
      <Route
        path="/"
        element={
          checkingAuth ? (
            <div className="loading-screen">
              <div className="bg-orb bg-orb-1" aria-hidden="true" />
              <div className="bg-orb bg-orb-2" aria-hidden="true" />
              <div className="spinner" aria-hidden="true" />
              <p>Loading FutureApp...</p>
            </div>
          ) : user ? (
            <Navigate to="/home" replace />
          ) : (
            <Navigate to="/login" replace />
          )
        }
      />

      <Route
        path="/login"
        element={
          user && !checkingAuth ? (
            <Navigate to="/home" replace />
          ) : (
            <LoginPage onLoginSuccess={(loggedInUser) => setUser(loggedInUser)} />
          )
        }
      />

      <Route
        path="/signup"
        element={
          user && !checkingAuth ? <Navigate to="/home" replace /> : <SignUpPage />
        }
      />

      <Route
        path="/home"
        element={
          <ProtectedRoute user={user} checkingAuth={checkingAuth}>
            <HomePage user={user} onLogout={handleLogout} />
          </ProtectedRoute>
        }
      />

      <Route
        path="/about"
        element={
          <ProtectedRoute user={user} checkingAuth={checkingAuth}>
            <AboutPage user={user} onLogout={handleLogout} />
          </ProtectedRoute>
        }
      />

      <Route
        path="/gallery"
        element={
          <ProtectedRoute user={user} checkingAuth={checkingAuth}>
            <GalleryPage user={user} onLogout={handleLogout} />
          </ProtectedRoute>
        }
      />

      <Route
        path="/dashboard"
        element={
          <ProtectedRoute user={user} checkingAuth={checkingAuth}>
            <DashboardPage user={user} onLogout={handleLogout} />
          </ProtectedRoute>
        }
      />

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
