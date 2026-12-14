import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Eye,
  EyeOff,
  UserRound,
  Mail,
  LockKeyhole,
  BrainCircuit,
  Sparkles,
  BookOpen,
  Target,
  CheckCircle2,
  ShieldCheck,
  GraduationCap,
  AlertCircle,
  Loader2,
} from "lucide-react";
import useAuth from "../../../../../shared/hooks/useAuth";
import "./RegisterPage.css";
import { apiRequest } from "../../../../../shared/api";

const initialValues = {
  name: "",
  email: "",
  password: "",
  confirmPassword: "",
  acceptTerms: false,
};

function validateRegistration(values) {
  const errors = {};

  if (!values.name.trim()) {
    errors.name = "Please enter your full name.";
  } else if (values.name.trim().length < 2) {
    errors.name = "Your name must contain at least 2 characters.";
  } else if (values.name.trim().length > 80) {
    errors.name = "Your name must be 80 characters or fewer.";
  }

  if (!values.email.trim()) {
    errors.email = "Please enter your email address.";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
    errors.email = "Enter a valid email address.";
  }

  if (!values.password) {
    errors.password = "Please create a password.";
  } else if (values.password.length < 8) {
    errors.password = "Use at least 8 characters.";
  } else if (!/[a-zA-Z]/.test(values.password) || !/[0-9]/.test(values.password)) {
    errors.password = "Include at least one letter and one number.";
  }

  if (!values.confirmPassword) {
    errors.confirmPassword = "Please confirm your password.";
  } else if (values.confirmPassword !== values.password) {
    errors.confirmPassword = "Your passwords do not match.";
  }

  if (!values.acceptTerms) {
    errors.acceptTerms = "Please accept the Terms and Privacy Policy.";
  }

  return errors;
}

const benefits = [
  {
    icon: BrainCircuit,
    title: "Personalized with AI",
    description: "Discover learning paths aligned with your goals.",
  },
  {
    icon: Target,
    title: "Clear, step-by-step milestones",
    description: "Follow customized roadmaps from start to finish.",
  },
  {
    icon: BookOpen,
    title: "Everything in one place",
    description: "Courses, roadmaps, practice and progress tracking.",
  },
];

export default function RegisterPage() {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [registered, setRegistered] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (event) => {
    const { name, value, checked, type } = event.target;

    setValues((current) => ({
      ...current,
      [name]: type === "checkbox" ? checked : value,
    }));

    setErrors((current) => ({
      ...current,
      [name]: "",
      form: "",
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    const validationErrors = validateRegistration(values);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    setIsSubmitting(true);
    try {
      await apiRequest("/auth/register", {
        method: "POST",
        body: {
          name: values.name.trim(),
          email: values.email.trim(),
          password: values.password,
        },
      });
      setRegistered(true);
    } catch (error) {
      setErrors((current) => ({ ...current, form: error.message }));
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="edu-register">
      <section className="edu-register__visual" aria-label="Join EduAgent">
        <div className="edu-register__glow edu-register__glow--one" />
        <div className="edu-register__glow edu-register__glow--two" />

        <Link to="/" className="edu-register__brand" aria-label="EduAgent home">
          <span className="edu-register__brand-mark">
            <BrainCircuit size={25} strokeWidth={1.8} />
          </span>
          <span>
            <strong>EduAgent</strong>
            <small>INTELLIGENT LEARNING</small>
          </span>
        </Link>

        <motion.div
          className="edu-register__visual-content"
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: "easeOut" }}
        >
          <span className="edu-register__eyebrow">
            <Sparkles size={15} />
            YOUR LEARNING JOURNEY BEGINS
          </span>

          <h1>
            Your ambition.
            <br />
            <span>Your next achievement.</span>
          </h1>

          <p className="edu-register__description">
            Create your free account and turn your curiosity into skills.
            EduAgent brings intelligent guidance, structured roadmaps and
            meaningful practice together in one learning space.
          </p>

          <div className="edu-register__benefits">
            {benefits.map(({ icon: Icon, title, description }, index) => (
              <motion.div
                key={title}
                className="edu-register__benefit"
                initial={{ opacity: 0, x: -14 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 + index * 0.12, duration: 0.45 }}
              >
                <span className="edu-register__benefit-icon">
                  <Icon size={19} />
                </span>
                <span>
                  <strong>{title}</strong>
                  <small>{description}</small>
                </span>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <div className="edu-register__visual-footer">
          <GraduationCap size={17} />
          <span>START SMALL. LEARN CONSISTENTLY. GO FURTHER.</span>
        </div>

        <div className="edu-register__floating-card" aria-hidden="true">
          <span className="edu-register__floating-icon">
            <Sparkles size={17} />
          </span>
          <span>
            <strong>A new skill starts here.</strong>
            <small>Your future self will thank you.</small>
          </span>
          <ArrowRight size={18} />
        </div>
      </section>

      <section className="edu-register__panel">
        <div className="edu-register__top">
          <Link to="/" className="edu-register__mobile-brand">
            <span className="edu-register__brand-mark">
              <BrainCircuit size={22} />
            </span>
            <strong>EduAgent</strong>
          </Link>

          <p>
            Already a member?{" "}
            <Link to="/login" className="edu-register__login-link">
              Sign in <ArrowRight size={15} />
            </Link>
          </p>
        </div>

        <motion.div
          className="edu-register__form-wrap"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.08 }}
        >
          <div className="edu-register__heading">
            <span className="edu-register__heading-icon">
              <UserRound size={21} />
            </span>
            <span className="edu-register__kicker">CREATE YOUR ACCOUNT</span>
            <h2>Make room to grow.</h2>
            <p>A few details are all it takes to get started.</p>
          </div>

          <form
            className="edu-register__form"
            onSubmit={handleSubmit}
            noValidate
          >
            {errors.form && (
              <div
                className="edu-register__notice"
                style={{
                  background: "rgba(239, 68, 68, 0.1)",
                  borderColor: "rgba(239, 68, 68, 0.3)",
                  color: "#ef4444",
                }}
                role="alert"
              >
                <AlertCircle size={18} />
                <span>
                  <strong>Account creation failed</strong>
                  <small>{errors.form}</small>
                </span>
              </div>
            )}

            <div className="edu-register__field">
              <label htmlFor="register-name">Full name</label>
              <div
                className={`edu-register__input-wrap ${
                  errors.name ? "is-invalid" : ""
                }`}
              >
                <UserRound size={18} aria-hidden="true" />
                <input
                  id="register-name"
                  name="name"
                  type="text"
                  placeholder="Enter your full name"
                  autoComplete="name"
                  maxLength={80}
                  value={values.name}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? "register-name-error" : undefined}
                  disabled={isSubmitting}
                />
              </div>
              {errors.name && (
                <p className="edu-register__error" id="register-name-error">
                  {errors.name}
                </p>
              )}
            </div>

            <div className="edu-register__field">
              <label htmlFor="register-email">Email address</label>
              <div
                className={`edu-register__input-wrap ${
                  errors.email ? "is-invalid" : ""
                }`}
              >
                <Mail size={18} aria-hidden="true" />
                <input
                  id="register-email"
                  name="email"
                  type="email"
                  placeholder="you@example.com"
                  autoComplete="email"
                  value={values.email}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? "register-email-error" : undefined}
                  disabled={isSubmitting}
                />
              </div>
              {errors.email && (
                <p className="edu-register__error" id="register-email-error">
                  {errors.email}
                </p>
              )}
            </div>

            <div className="edu-register__field">
              <label htmlFor="register-password">Create password</label>
              <div
                className={`edu-register__input-wrap ${
                  errors.password ? "is-invalid" : ""
                }`}
              >
                <LockKeyhole size={18} aria-hidden="true" />
                <input
                  id="register-password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="At least 8 characters"
                  autoComplete="new-password"
                  value={values.password}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.password)}
                  aria-describedby={
                    errors.password ? "register-password-error" : undefined
                  }
                  disabled={isSubmitting}
                />
                <button
                  type="button"
                  className="edu-register__password-toggle"
                  onClick={() => setShowPassword((current) => !current)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  aria-pressed={showPassword}
                  tabIndex={-1}
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
              {errors.password && (
                <p className="edu-register__error" id="register-password-error">
                  {errors.password}
                </p>
              )}
              <p className="edu-register__field-hint">
                Use at least 8 characters, including a letter and a number.
              </p>
            </div>

            <div className="edu-register__field">
              <label htmlFor="register-confirm-password">Confirm password</label>
              <div
                className={`edu-register__input-wrap ${
                  errors.confirmPassword ? "is-invalid" : ""
                }`}
              >
                <LockKeyhole size={18} aria-hidden="true" />
                <input
                  id="register-confirm-password"
                  name="confirmPassword"
                  type={showConfirmPassword ? "text" : "password"}
                  placeholder="Enter your password again"
                  autoComplete="new-password"
                  value={values.confirmPassword}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.confirmPassword)}
                  aria-describedby={
                    errors.confirmPassword
                      ? "register-confirm-password-error"
                      : undefined
                  }
                  disabled={isSubmitting}
                />
                <button
                  type="button"
                  className="edu-register__password-toggle"
                  onClick={() =>
                    setShowConfirmPassword((current) => !current)
                  }
                  aria-label={
                    showConfirmPassword
                      ? "Hide confirmation password"
                      : "Show confirmation password"
                  }
                  aria-pressed={showConfirmPassword}
                  tabIndex={-1}
                >
                  {showConfirmPassword ? (
                    <EyeOff size={18} />
                  ) : (
                    <Eye size={18} />
                  )}
                </button>
              </div>
              {errors.confirmPassword && (
                <p
                  className="edu-register__error"
                  id="register-confirm-password-error"
                >
                  {errors.confirmPassword}
                </p>
              )}
            </div>

            <div className="edu-register__terms-field">
              <label className="edu-register__terms">
                <input
                  type="checkbox"
                  name="acceptTerms"
                  checked={values.acceptTerms}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.acceptTerms)}
                  disabled={isSubmitting}
                />
                <span className="edu-register__checkbox">
                  <CheckCircle2 size={13} />
                </span>
                <span>
                  I agree to the{" "}
                  <Link to="/terms" onClick={(event) => event.stopPropagation()}>
                    Terms of Service
                  </Link>{" "}
                  and{" "}
                  <Link
                    to="/privacy"
                    onClick={(event) => event.stopPropagation()}
                  >
                    Privacy Policy
                  </Link>
                  .
                </span>
              </label>
              {errors.acceptTerms && (
                <p className="edu-register__error">
                  {errors.acceptTerms}
                </p>
              )}
            </div>

            {errors.form && (
              <p className="edu-register__error" role="alert">
                {errors.form}
              </p>
            )}

            {registered && (
              <div className="edu-register__notice" role="status">
                <CheckCircle2 size={18} />
                <span>
                  <strong>Account created.</strong>
                  <small>
                    Sign in with your new account to open the AI tutor.
                  </small>
                </span>
              </div>
            )}

            <button
              type="submit"
              className="edu-register__submit"
              disabled={isSubmitting || registered}
            >
              <span>
                {isSubmitting
                  ? "Creating account..."
                  : registered
                    ? "Account created"
                    : "Create my account"}
              </span>
              <ArrowRight size={18} />
            </button>

            <p className="edu-register__security">
              <ShieldCheck size={15} />
              Your information deserves to be treated with care.
            </p>
          </form>

          <div className="edu-register__divider">
            <span />
            <small>A BETTER WAY TO LEARN STARTS HERE</small>
            <span />
          </div>

          <p className="edu-register__bottom-note">
            Already have an account? <Link to="/login">Sign in instead</Link>
          </p>
        </motion.div>

        <footer className="edu-register__footer">
          <span>© {new Date().getFullYear()} EduAgent</span>
          <span>Built for curious minds.</span>
        </footer>
      </section>
    </main>
  );
}
