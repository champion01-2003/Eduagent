import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Eye,
  EyeOff,
  LockKeyhole,
  Mail,
  Sparkles,
  BrainCircuit,
  BookOpen,
  Target,
  ShieldCheck,
  CheckCircle2,
  AlertCircle,
  Loader2,
} from "lucide-react";
import useAuth from "../../../../../shared/hooks/useAuth";
import "./LoginPage.css";
import { apiRequest } from "../../../../../shared/api";

const initialValues = {
  email: "",
  password: "",
  rememberMe: true,
};

function validateForm(values) {
  const errors = {};

  const email = values.email.trim();

  if (!email) {
    errors.email = "Please enter your email address.";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = "Enter a valid email address.";
  }

  if (!values.password) {
    errors.password = "Please enter your password.";
  } else if (values.password.length < 6) {
    errors.password = "Your password must contain at least 6 characters.";
  }

  return errors;
}

const benefits = [
  {
    icon: BrainCircuit,
    title: "AI-powered learning",
    description: "Get a learning experience shaped around your goals.",
  },
  {
    icon: Target,
    title: "A roadmap that fits you",
    description: "Turn your ambitions into clear, actionable milestones.",
  },
  {
    icon: BookOpen,
    title: "Learn. Practice. Improve.",
    description: "Bring your lessons, quizzes and progress together.",
  },
];

export default function LoginPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const { login } = useAuth();

  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);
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

    const validationErrors = validateForm(values);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await apiRequest("/auth/login", {
        method: "POST",
        body: {
          email: values.email.trim(),
          password: values.password,
        },
      });

      login(
        {
          id: response.userId,
          name: response.name,
          email: response.email,
          role: response.role,
        },
        response.token
      );
      navigate(location.state?.from?.pathname || "/student/tutor", {
        replace: true,
      });
    } catch (error) {
      setErrors((current) => ({ ...current, form: error.message }));
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="edu-login">
      <section className="edu-login__visual" aria-label="Welcome to EduAgent">
        <div className="edu-login__visual-glow edu-login__visual-glow--one" />
        <div className="edu-login__visual-glow edu-login__visual-glow--two" />

        <Link to="/" className="edu-login__brand" aria-label="EduAgent home">
          <span className="edu-login__brand-mark">
            <BrainCircuit size={25} strokeWidth={1.8} />
          </span>
          <span>
            <strong>EduAgent</strong>
            <small>INTELLIGENT LEARNING</small>
          </span>
        </Link>

        <motion.div
          className="edu-login__visual-content"
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: "easeOut" }}
        >
          <span className="edu-login__eyebrow">
            <Sparkles size={15} />
            YOUR NEXT CHAPTER STARTS HERE
          </span>

          <h1>
            Learn with purpose.
            <br />
            <span>Grow without limits.</span>
          </h1>

          <p className="edu-login__visual-description">
            Your personal AI-powered learning space to explore new skills,
            follow your roadmap and make meaningful progress every day.
          </p>

          <div className="edu-login__benefits">
            {benefits.map(({ icon: Icon, title, description }, index) => (
              <motion.div
                className="edu-login__benefit"
                key={title}
                initial={{ opacity: 0, x: -14 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 + index * 0.12, duration: 0.45 }}
              >
                <span className="edu-login__benefit-icon">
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

        <div className="edu-login__visual-footer">
          <span>BUILT FOR CURIOUS MINDS</span>
          <span className="edu-login__footer-dot" />
          <span>POWERED BY POSSIBILITY</span>
        </div>

        <div className="edu-login__decor-card" aria-hidden="true">
          <span className="edu-login__decor-icon">
            <Sparkles size={17} />
          </span>
          <span>
            <strong>Your potential, unlocked.</strong>
            <small>One focused step at a time.</small>
          </span>
          <ArrowRight size={18} />
        </div>
      </section>

      <section className="edu-login__panel">
        <div className="edu-login__panel-top">
          <Link to="/" className="edu-login__mobile-brand">
            <span className="edu-login__brand-mark">
              <BrainCircuit size={23} />
            </span>
            <strong>EduAgent</strong>
          </Link>

          <p>
            New to EduAgent?{" "}
            <Link to="/register" className="edu-login__register-link">
              Create account <ArrowRight size={15} />
            </Link>
          </p>
        </div>

        <motion.div
          className="edu-login__form-wrap"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.08 }}
        >
          <div className="edu-login__form-heading">
            <span className="edu-login__form-icon">
              <LockKeyhole size={21} />
            </span>
            <span className="edu-login__form-kicker">WELCOME BACK</span>
            <h2>Sign in to your space.</h2>
            <p>Pick up where your learning journey left off.</p>
          </div>

          <form className="edu-login__form" onSubmit={handleSubmit} noValidate>
            {errors.form && (
              <div
                className="edu-login__notice"
                style={{
                  background: "rgba(239, 68, 68, 0.1)",
                  borderColor: "rgba(239, 68, 68, 0.3)",
                  color: "#ef4444",
                }}
                role="alert"
              >
                <AlertCircle size={18} />
                <span>
                  <strong>Sign-in failed</strong>
                  <small>{errors.form}</small>
                </span>
              </div>
            )}

            <div className="edu-login__field">
              <label htmlFor="login-email">Email address</label>
              <div
                className={`edu-login__input-wrap ${
                  errors.email ? "is-invalid" : ""
                }`}
              >
                <Mail size={18} aria-hidden="true" />
                <input
                  id="login-email"
                  name="email"
                  type="email"
                  placeholder="you@example.com"
                  autoComplete="email"
                  value={values.email}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? "login-email-error" : undefined}
                  disabled={isSubmitting}
                />
              </div>
              {errors.email && (
                <p className="edu-login__error" id="login-email-error">
                  {errors.email}
                </p>
              )}
            </div>

            <div className="edu-login__field">
              <div className="edu-login__label-row">
                <label htmlFor="login-password">Password</label>
                <Link
                  to="/forgot-password"
                  className="edu-login__forgot-link"
                >
                  Forgot password?
                </Link>
              </div>

              <div
                className={`edu-login__input-wrap ${
                  errors.password ? "is-invalid" : ""
                }`}
              >
                <LockKeyhole size={18} aria-hidden="true" />
                <input
                  id="login-password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  autoComplete="current-password"
                  value={values.password}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.password)}
                  aria-describedby={
                    errors.password ? "login-password-error" : undefined
                  }
                  disabled={isSubmitting}
                />
                <button
                  type="button"
                  className="edu-login__password-toggle"
                  onClick={() => setShowPassword((current) => !current)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  aria-pressed={showPassword}
                  tabIndex={-1}
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>

              {errors.password && (
                <p className="edu-login__error" id="login-password-error">
                  {errors.password}
                </p>
              )}
            </div>

            <label className="edu-login__remember">
              <input
                type="checkbox"
                name="rememberMe"
                checked={values.rememberMe}
                onChange={handleChange}
                disabled={isSubmitting}
              />
              <span className="edu-login__custom-checkbox">
                <CheckCircle2 size={13} />
              </span>
              <span>Keep me signed in</span>
            </label>

            {errors.form && (
              <p className="edu-login__error" role="alert">
                {errors.form}
              </p>
            )}
            <button
              type="submit"
              className="edu-login__submit"
              disabled={isSubmitting}
            >
              <span>{isSubmitting ? "Signing in..." : "Sign in to EduAgent"}</span>
              <ArrowRight size={18} />
            </button>

            <p className="edu-login__security-note">
              <ShieldCheck size={15} />
              Your learning journey, thoughtfully protected.
            </p>
          </form>

          <div className="edu-login__divider">
            <span />
            <small>YOUR FUTURE IS IN PROGRESS</small>
            <span />
          </div>

          <p className="edu-login__bottom-note">
            Don't have an account yet?{" "}
            <Link to="/register">Start learning with us</Link>
          </p>
        </motion.div>

        <footer className="edu-login__panel-footer">
          <span>© {new Date().getFullYear()} EduAgent</span>
          <span>Learn at your own pace.</span>
        </footer>
      </section>
    </main>
  );
}
