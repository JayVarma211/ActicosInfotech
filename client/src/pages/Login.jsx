import { useState } from "react";
import { Link } from "react-router-dom";
import Icon from "../components/Icon.jsx";
import usePageMeta from "./usePageMeta.js";

export default function Login() {
  usePageMeta("Log in — Acticos Infotech LLP", "Log in to the Acticos platform.");

  const [values, setValues] = useState({ email: "", password: "" });
  const [status, setStatus] = useState("");

  const update = (field) => (event) => {
    setValues((current) => ({ ...current, [field]: event.target.value }));
    setStatus("");
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setStatus("Authentication is not connected in this preview. Contact the Acticos team for platform access.");
  };

  return (
    <section className="login-page">
      <div className="wrap login-grid">
        <div className="login-copy">
          <p className="eyebrow on-dark"><span className="dot" />Client portal</p>
          <h1>One inbox for every <em>conversation</em>.</h1>
          <p>Sign in to manage workflows, templates, agents and analytics across WhatsApp, SMS, RCS, voice and email.</p>
          <ul className="check-list check-list--dark">
            <li><Icon name="check" /> Unified inbox and handover</li>
            <li><Icon name="check" /> Live delivery and retry logs</li>
            <li><Icon name="check" /> Templates, webhooks and audit trail</li>
          </ul>
          <Link className="login-back" to="/">← Back to home</Link>
        </div>

        <form className="login-card" onSubmit={handleSubmit}>
          <h2>Welcome back</h2>
          <p>Use your work email to continue.</p>

          <div className="field">
            <label htmlFor="login-email">Work email</label>
            <input
              id="login-email"
              name="email"
              type="email"
              autoComplete="email"
              placeholder="you@company.com"
              value={values.email}
              onChange={update("email")}
              required
            />
          </div>

          <div className="field">
            <label htmlFor="login-password">Password</label>
            <input
              id="login-password"
              name="password"
              type="password"
              autoComplete="current-password"
              placeholder="••••••••"
              value={values.password}
              onChange={update("password")}
              required
            />
          </div>

          <button className="btn" type="submit">
            Log in <span className="btn-ico"><Icon name="arrow" /></span>
          </button>
          <p className="form-status" role="status" aria-live="polite">{status}</p>
          <p className="form-note">No account yet? <Link to="/contact-us">Request access</Link> · <Link to="/contact-us">Forgot password?</Link></p>
        </form>
      </div>
    </section>
  );
}
