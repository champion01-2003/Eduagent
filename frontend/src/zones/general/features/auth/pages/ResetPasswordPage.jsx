import { useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Eye,
  EyeOff,
  KeyRound,
  LockKeyhole,
  ShieldCheck,
  Sparkles,
  CheckCircle2,
  Circle,
} from "lucide-react";
import "./ResetPasswordPage.css";

const getPasswordStrength = (password) => {
  if (!password) return { score: 0, label: "Not entered" };

  let score = 0;
  if (password.length >= 8) score++;
  if (/[A-Z]/.test(password)) score++;
  if (/[a-z]/.test(password)) score++;
  if (/\d/.test(password)) score++;
  if (/[^A-Za-z0-9]/.test(password)) score++;

  const labels = ["Very weak", "Weak", "Fair", "Good", "Strong", "Strong"];
  return { score, label: labels[score] };
};

export default function ResetPasswordPage() {
  const navigate = useNavigate();
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  const strength = useMemo(
    () => getPasswordStrength(password),
    [password]
  );

  const requirements = [
    { label: "At least 8 characters", valid: password.length >= 8 },
    { label: "One uppercase letter", valid: /[A-Z]/.test(password) },
    { label: "One lowercase letter", valid: /[a-z]/.test(password) },
    { label: "One number", valid: /\d/.test(password) },
    {
      label: "One special character",
      valid: /[^A-Za-z0-9]/.test(password),
    },
  ];

  const handleSubmit = (event) => {
    event.preventDefault();
    setError("");

    if (strength.score < 4) {
      setError("Please choose a stronger password using at least four of the listed criteria.");
      return;
    }

    if (password !== confirmPassword) {
      setError("Your passwords do not match. Please try again.");
      return;
    }

    // UI-only demonstration. A real reset requires a valid token and backend API.
    setSuccess(true);
  };

  return (
    <main className="edu-reset">
      <div className="edu-reset__glow edu-reset__glow--one" />
      <div className="edu-reset__glow edu-reset__glow--two" />

      <div className="edu-reset__topbar">
        <Link to="/" className="edu-reset__brand" aria-label="EduAgent home">
          <span className="edu-reset__brand-icon">
            <Sparkles size={20} />
          </span>
          <span>
            EduAgent
            <small>YOUR AI LEARNING COMPANION</small>
          </span>
        </Link>

        <Link to="/login" className="edu-reset__back-link">
          <ArrowLeft size={16} />
          Back to login
        </Link>
      </div>

      <section className="edu-reset__layout">
        <motion.div
          className="edu-reset__story"
          initial={{ opacity: 0, x: -22 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.55 }}
        >
          <span className="edu-reset__eyebrow">
            <ShieldCheck size={15} />
            ACCOUNT SECURITY
          </span>

          <h1>
            A fresh start
            <br />
            begins with a <em>secure password.</em>
          </h1>

          <p className="edu-reset__story-copy">
            Choose a strong password to help keep your learning journey,
            progress, and personal information protected.
          </p>

          <div className="edu-reset__security-card">
            <div className="edu-reset__security-icon">
              <LockKeyhole size={22} />
            </div>
            <div>
              <strong>Your account, protected</strong>
              <p>Use a unique password that you do not use elsewhere.</p>
            </div>
            <ShieldCheck className="edu-reset__security-check" size={21} />
          </div>

          <div className="edu-reset__decorative-note">
            <span />
            Learn smarter. Grow every day.
          </div>
        </motion.div>

        <motion.div
          className="edu-reset__panel"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          {!success ? (
            <>
              <div className="edu-reset__panel-icon">
                <KeyRound size={23} />
              </div>

              <span className="edu-reset__step">PASSWORD RECOVERY</span>
              <h2>Create a new password</h2>
              <p className="edu-reset__subtitle">
                Enter your new password below and confirm it to continue.
              </p>

              <form onSubmit={handleSubmit} className="edu-reset__form">
                <label htmlFor="new-password">New password</label>
                <div className="edu-reset__input-wrap">
                  <LockKeyhole size={18} />
                  <input
                    id="new-password"
                    type={showPassword ? "text" : "password"}
                    placeholder="Create a strong password"
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                    autoComplete="new-password"
                    required
                  />
                  <button
                    type="button"
                    className="edu-reset__eye"
                    onClick={() => setShowPassword((value) => !value)}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>

                <div className="edu-reset__strength">
                  <div className="edu-reset__strength-heading">
                    <span>Password strength</span>
                    <strong className={`is-strength-${strength.score}`}>
                      {strength.label}
                    </strong>
                  </div>
                  <div className="edu-reset__strength-track">
                    {[1, 2, 3, 4, 5].map((level) => (
                      <span
                        key={level}
                        className={
                          level <= strength.score ? "is-filled" : ""
                        }
                      />
                    ))}
                  </div>
                </div>

                <div className="edu-reset__requirements">
                  {requirements.map((requirement) => (
                    <div
                      key={requirement.label}
                      className={requirement.valid ? "is-valid" : ""}
                    >
                      {requirement.valid ? (
                        <CheckCircle2 size={15} />
                      ) : (
                        <Circle size={15} />
                      )}
                      <span>{requirement.label}</span>
                    </div>
                  ))}
                </div>

                <label htmlFor="confirm-password">Confirm new password</label>
                <div className="edu-reset__input-wrap">
                  <LockKeyhole size={18} />
                  <input
                    id="confirm-password"
                    type={showConfirmPassword ? "text" : "password"}
                    placeholder="Enter your password again"
                    value={confirmPassword}
                    onChange={(event) => setConfirmPassword(event.target.value)}
                    autoComplete="new-password"
                    required
                  />
                  <button
                    type="button"
                    className="edu-reset__eye"
                    onClick={() =>
                      setShowConfirmPassword((value) => !value)
                    }
                    aria-label={
                      showConfirmPassword
                        ? "Hide confirmation password"
                        : "Show confirmation password"
                    }
                  >
                    {showConfirmPassword ? (
                      <EyeOff size={18} />
                    ) : (
                      <Eye size={18} />
                    )}
                  </button>
                </div>

                {confirmPassword && (
                  <p
                    className={`edu-reset__match ${
                      password === confirmPassword ? "is-valid" : "is-invalid"
                    }`}
                  >
                    {password === confirmPassword
                      ? "Passwords match"
                      : "Passwords do not match"}
                  </p>
                )}

                {error && (
                  <div className="edu-reset__error" role="alert">
                    {error}
                  </div>
                )}

                <button type="submit" className="edu-reset__submit">
                  Reset password
                  <ArrowRight size={18} />
                </button>
              </form>

              <p className="edu-reset__footer">
                Remembered your password? <Link to="/login">Sign in</Link>
              </p>
            </>
          ) : (
            <motion.div
              className="edu-reset__success"
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3 }}
            >
              <div className="edu-reset__success-icon">
                <CheckCircle2 size={34} />
              </div>
              <span className="edu-reset__step">DEMO COMPLETE</span>
              <h2>Password validated!</h2>
              <p>
                Your new password passed the frontend checks. This demo has
                not changed a real account password yet.
              </p>
              <button
                type="button"
                className="edu-reset__submit"
                onClick={() => navigate("/login")}
              >
                Return to login
                <ArrowRight size={18} />
              </button>
            </motion.div>
          )}
        </motion.div>
      </section>

      <footer className="edu-reset__bottom">
        <span>© {new Date().getFullYear()} EduAgent</span>
        <span>Built for curious minds <Sparkles size={13} /></span>
      </footer>
    </main>
  );
}
