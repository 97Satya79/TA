import { useState } from "react";
import { useAuth } from "../context/AuthContext";

const AuthScreen = ({ onClose, initialMode = "login", title, description }) => {
  const { login, register, authError, setAuthError } = useAuth();
  const [mode, setMode] = useState(initialMode);
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: ""
  });
  const [submitting, setSubmitting] = useState(false);
  const [localError, setLocalError] = useState("");

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setLocalError("");
    setAuthError("");

    if (mode === "register" && !form.name.trim()) {
      setLocalError("Name is required for registration.");
      return;
    }

    try {
      setSubmitting(true);

      if (mode === "login") {
        await login(form.email, form.password);
      } else {
        await register(form.name, form.email, form.password);
      }

      if (onClose) {
        onClose();
      }
    } catch (error) {
      setLocalError(error.message || "Authentication failed.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className={onClose ? "modal-backdrop auth-backdrop" : "auth-shell"}>
      {!onClose ? <div className="background-orb orb-one" /> : null}
      {!onClose ? <div className="background-orb orb-two" /> : null}

      <section className="auth-card">
        <div className="auth-copy">
          <p className="eyebrow">MovieScope Access</p>
          {onClose ? (
            <button className="modal-close auth-close" onClick={onClose}>
              Close
            </button>
          ) : null}
          <h1>{title || "Sign in to save favourites and track watched movies."}</h1>
          <p className="hero-text">
            {description ||
              "Your account keeps your movie activity stored in MySQL, so the data stays available across sessions."}
          </p>
        </div>

        <form className="auth-form" onSubmit={handleSubmit}>
          <div className="auth-toggle">
            <button
              type="button"
              className={mode === "login" ? "nav-button active" : "nav-button"}
              onClick={() => setMode("login")}
            >
              Login
            </button>
            <button
              type="button"
              className={mode === "register" ? "nav-button active" : "nav-button"}
              onClick={() => setMode("register")}
            >
              Register
            </button>
          </div>

          {mode === "register" ? (
            <div className="field-group">
              <label htmlFor="name">Name</label>
              <input
                id="name"
                name="name"
                type="text"
                value={form.name}
                onChange={handleChange}
                placeholder="Enter your full name"
              />
            </div>
          ) : null}

          <div className="field-group">
            <label htmlFor="email">Email</label>
            <input
              id="email"
              name="email"
              type="email"
              value={form.email}
              onChange={handleChange}
              placeholder="Enter your email"
            />
          </div>

          <div className="field-group">
            <label htmlFor="password">Password</label>
            <input
              id="password"
              name="password"
              type="password"
              value={form.password}
              onChange={handleChange}
              placeholder="Enter your password"
            />
          </div>

          {localError || authError ? (
            <p className="status-card error-card auth-error">{localError || authError}</p>
          ) : null}

          <button type="submit" className="accent-button auth-submit" disabled={submitting}>
            {submitting
              ? "Please wait..."
              : mode === "login"
                ? "Login to MovieScope"
                : "Create Account"}
          </button>
        </form>
      </section>
    </div>
  );
};

export default AuthScreen;
