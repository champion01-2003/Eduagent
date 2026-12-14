
import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  BrainCircuit,
  Mail,
  ShieldCheck,
  KeyRound,
  CheckCircle2,
  Sparkles,
  LockKeyhole,
} from "lucide-react";
import "./ForgotPasswordPage.css";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event) => {
    event.preventDefault();

    const normalizedEmail = email.trim();

    if (!normalizedEmail) {
      setError("Please enter your email address.");
      setSubmitted(false);
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail)) {
      setError("Please enter a valid email address.");
      setSubmitted(false);
      return;
    }

    setError("");
    setSubmitted(true);

    // UI-only stage: no reset email is sent until the backend is connected.
  };

  const handleEmailChange = (event) => {
    setEmail(event.target.value);
    setError("");
    setSubmitted(false);
  };

  return (
    <main className="edu-forgot">
      <section className="edu-forgot__visual" aria-label="EduAgent account security">
        <div className="edu-forgot__glow edu-forgot__glow--one" />
        <div className="edu-forgot__glow edu-forgot__glow--two" />

        <Link to="/" className="edu-forgot__brand" aria-label="EduAgent home">
          <span className="edu-forgot__brand-mark">
            <BrainCircuit size={25} strokeWidth={1.8} />
          </span>
          <span>
            <strong>EduAgent</strong>
            <small>INTELLIGENT LEARNING</small>
          </span>
        </Link>

        <motion.div
          className="edu-forgot__visual-content"
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <span className="edu-forgot__eyebrow">
            <Sparkles size={15} />
            YOUR LEARNING JOURNEY MATTERS
          </span>

          <div className="edu-forgot__security-art" aria-hidden="true">
            <div className="edu-forgot__orbit edu-forgot__orbit--outer" />
            <div className="edu-forgot__orbit edu-forgot__orbit--inner" />
            <div className="edu-forgot__security-icon">
              <LockKeyhole size={43} strokeWidth={1.4} />
            </div>
            <span className="edu-forgot__orbit-dot edu-forgot__orbit-dot--one">
              <KeyRound size={17} />
            </span>
            <span className="edu-forgot__orbit-dot edu-forgot__orbit-dot--two">
              <ShieldCheck size={17} />
            </span>
            <span className="edu-forgot__orbit-dot edu-forgot__orbit-dot--three">
              <Mail size={17} />
            </span>
          </div>

          <h1>
            A small reset.
            <br />
            <span>A fresh start.</span>
          </h1>

          <p className="edu-forgot__visual-description">
            Your learning progress is worth protecting. Recover access to your
            account and get back to building the skills that move you forward.
          </p>

          <div className="edu-forgot__trust-list">
            <div>
              <ShieldCheck size={18} />
              <span>
                <strong>Account protection</strong>
                <small>Keep your learning space yours.</small>
              </span>
            </div>
            <div>
              <KeyRound size={18} />
              <span>
                <strong>Simple recovery</strong>
                <small>Get back on track, one step at a time.</small>
              </span>
            </div>
          </div>
        </motion.div>

        <div className="edu-forgot__visual-footer">
          <span>YOUR GOALS ARE STILL WAITING</span>
          <span className="edu-forgot__footer-dot" />
          <span>LET'S GET YOU BACK</span>
        </div>
      </section>

      <section className="edu-forgot__panel">
        <div className="edu-forgot__top">
          <Link to="/" className="edu-forgot__mobile-brand">
            <span className="edu-forgot__brand-mark">
              <BrainCircuit size={22} />
            </span>
            <strong>EduAgent</strong>
          </Link>

          <span className="edu-forgot__secure-label">
            <ShieldCheck size={15} />
            SECURE ACCOUNT RECOVERY
          </span>
        </div>

        <motion.div
          className="edu-forgot__form-wrap"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.08 }}
        >
          {!submitted ? (
            <>
              <Link to="/login" className="edu-forgot__back-link">
                <ArrowLeft size={16} />
                Back to sign in
              </Link>

              <div className="edu-forgot__heading">
                <span className="edu-forgot__heading-icon">
                  <KeyRound size={22} />
                </span>
                <span className="edu-forgot__kicker">PASSWORD RECOVERY</span>
                <h2>Forgot your password?</h2>
                <p>
                  It happens. Enter the email address linked to your account
                  and we'll help you get back in.
                </p>
              </div>

              <form
                className="edu-forgot__form"
                onSubmit={handleSubmit}
                noValidate
              >
                <div className="edu-forgot__field">
                  <label htmlFor="forgot-email">Email address</label>
                  <div
                    className={`edu-forgot__input-wrap ${
                      error ? "is-invalid" : ""
                    }`}
                  >
                    <Mail size={18} aria-hidden="true" />
                    <input
                      id="forgot-email"
                      name="email"
                      type="email"
                      placeholder="you@example.com"
                      autoComplete="email"
                      autoFocus
                      value={email}
                      onChange={handleEmailChange}
                      aria-invalid={Boolean(error)}
                      aria-describedby={error ? "forgot-email-error" : undefined}
                    />
                  </div>
                  {error && (
                    <p className="edu-forgot__error" id="forgot-email-error">
                      {error}
                    </p>
                  )}
                </div>

                <button type="submit" className="edu-forgot__submit">
                  <span>Continue with email</span>
                  <ArrowRight size={18} />
                </button>

                <p className="edu-forgot__security-note">
                  <ShieldCheck size={15} />
                  Your account security is important to us.
                </p>
              </form>

              <div className="edu-forgot__help">
                <span className="edu-forgot__help-icon">
                  <Mail size={17} />
                </span>
                <p>
                  <strong>Not sure which email you used?</strong>
                  <span>Try the address you used when creating your account.</span>
                </p>
              </div>
            </>
          ) : (
            <motion.div
              className="edu-forgot__success"
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.35 }}
              role="status"
            >
              <span className="edu-forgot__success-icon">
                <CheckCircle2 size={31} />
              </span>
              <span className="edu-forgot__kicker">EMAIL VALIDATED</span>
              <h2>You're one step closer.</h2>
              <p>
                The email address format is valid. Once password recovery is
                connected to the backend, this is where you'll receive
                confirmation of the reset request.
              </p>

              <div className="edu-forgot__email-preview">
                <Mail size={18} />
                <span>{email.trim()}</span>
              </div>

              <button
                type="button"
                className="edu-forgot__submit"
                onClick={() => {
                  setSubmitted(false);
                  setError("");
                }}
              >
                <span>Try another email</span>
                <ArrowRight size={18} />
              </button>

              <Link to="/login" className="edu-forgot__success-back">
                <ArrowLeft size={15} />
                Return to sign in
              </Link>
            </motion.div>
          )}
        </motion.div>

        <footer className="edu-forgot__panel-footer">
          <span>© {new Date().getFullYear()} EduAgent</span>
          <span>Learn at your own pace.</span>
        </footer>
      </section>
    </main>
  );
}
