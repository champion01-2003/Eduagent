
import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  ChevronDown,
  GraduationCap,
  Menu,
  Moon,
  Sparkles,
  Sun,
  X,
} from "lucide-react";

import { useThemeContext } from "../../../app/providers/ThemeProvider";
import "./GeneralNavbar.css";

const navigationLinks = [
  { label: "Explore", to: "/courses", icon: BookOpen },
  { label: "Roadmaps", to: "/roadmaps" },
  { label: "Resources", to: "/resources" },
  { label: "About", to: "/about" },
];

export default function GeneralNavbar() {
  const { theme, toggleTheme } = useThemeContext();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  const isDark = theme === "dark";

  // Close the mobile menu after navigation.
  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname, location.search]);

  // Add a subtle shadow after scrolling.
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 12);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close the menu with Escape and prevent background scrolling.
  useEffect(() => {
    if (!menuOpen) return undefined;

    const previousOverflow = document.body.style.overflow;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  const linkClassName = ({ isActive }) =>
    `ea-nav-link${isActive ? " is-active" : ""}`;

  return (
    <header
      className={`ea-navbar-wrap${scrolled ? " is-scrolled" : ""}`}
    >
      <nav className="ea-navbar" aria-label="Main navigation">
        {/* Brand */}
        <Link
          to="/"
          className="ea-brand"
          aria-label="EduAgent home"
          onClick={closeMenu}
        >
          <span className="ea-brand-mark">
            <GraduationCap size={25} strokeWidth={1.8} />
            <span className="ea-brand-sparkle">
              <Sparkles size={11} />
            </span>
          </span>

          <span className="ea-brand-copy">
            <span className="ea-brand-name">
              eduagent<span className="ea-brand-dot">.</span>
            </span>
            <span className="ea-brand-tagline">
              LEARN WITH DIRECTION
            </span>
          </span>
        </Link>

        {/* Desktop navigation */}
        <div className="ea-desktop-links">
          {navigationLinks.map(({ label, to }) => (
            <NavLink
              key={to}
              to={to}
              end={to === "/courses"}
              className={linkClassName}
            >
              {({ isActive }) => (
                <>
                  <span>{label}</span>
                  {isActive && (
                    <motion.span
                      layoutId="ea-active-nav"
                      className="ea-active-indicator"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 30,
                      }}
                    />
                  )}
                </>
              )}
            </NavLink>
          ))}
        </div>

        {/* Actions */}
        <div className="ea-nav-actions">
          <button
            type="button"
            className="ea-theme-toggle"
            onClick={toggleTheme}
            aria-label={`Switch to ${isDark ? "light" : "dark"} mode`}
            title={`Switch to ${isDark ? "light" : "dark"} mode`}
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={theme}
                className="ea-theme-icon"
                initial={{ opacity: 0, rotate: -35, scale: 0.65 }}
                animate={{ opacity: 1, rotate: 0, scale: 1 }}
                exit={{ opacity: 0, rotate: 35, scale: 0.65 }}
                transition={{ duration: 0.18 }}
              >
                {isDark ? <Sun size={19} /> : <Moon size={19} />}
              </motion.span>
            </AnimatePresence>
          </button>

          <Link className="ea-login-link" to="/login">
            Log in
          </Link>

          <Link className="ea-nav-cta" to="/register">
            <span>Get started</span>
            <ArrowUpRight size={17} />
          </Link>
        </div>

        {/* Mobile menu toggle */}
        <button
          type="button"
          className="ea-mobile-toggle"
          onClick={() => setMenuOpen((current) => !current)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          aria-controls="ea-mobile-navigation"
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={menuOpen ? "close" : "open"}
              initial={{ opacity: 0, rotate: -45, scale: 0.7 }}
              animate={{ opacity: 1, rotate: 0, scale: 1 }}
              exit={{ opacity: 0, rotate: 45, scale: 0.7 }}
              transition={{ duration: 0.15 }}
            >
              {menuOpen ? <X size={23} /> : <Menu size={23} />}
            </motion.span>
          </AnimatePresence>
        </button>
      </nav>

      {/* Animated mobile navigation */}
      <AnimatePresence>
        {menuOpen && (
          <>
            <motion.button
              type="button"
              className="ea-mobile-backdrop"
              aria-label="Close navigation menu"
              onClick={closeMenu}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            />

            <motion.div
              id="ea-mobile-navigation"
              className="ea-mobile-panel"
              initial={{ opacity: 0, y: -10, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.98 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
            >
              <div className="ea-mobile-heading">
                <div>
                  <span className="ea-mobile-eyebrow">
                    YOUR LEARNING SPACE
                  </span>
                  <h2>Where to next?</h2>
                </div>
                <Sparkles size={22} />
              </div>

              <div className="ea-mobile-links">
                {navigationLinks.map(({ label, to, icon: Icon }) => (
                  <NavLink
                    key={to}
                    to={to}
                    end={to === "/courses"}
                    className={linkClassName}
                    onClick={closeMenu}
                  >
                    <span className="ea-mobile-link-icon">
                      <Icon size={19} />
                    </span>
                    <span>{label}</span>
                    <ArrowRight
                      className="ea-mobile-link-arrow"
                      size={17}
                    />
                  </NavLink>
                ))}
              </div>

              <div className="ea-mobile-actions">
                <button
                  type="button"
                  className="ea-mobile-theme"
                  onClick={toggleTheme}
                >
                  {isDark ? <Sun size={19} /> : <Moon size={19} />}
                  <span>{isDark ? "Light mode" : "Dark mode"}</span>
                  <span className="ea-mobile-theme-status">
                    {isDark ? "On" : "Off"}
                  </span>
                </button>

                <Link
                  to="/login"
                  className="ea-mobile-login"
                  onClick={closeMenu}
                >
                  Log in
                </Link>

                <Link
                  to="/register"
                  className="ea-nav-cta ea-mobile-cta"
                  onClick={closeMenu}
                >
                  Create your account
                  <ArrowUpRight size={18} />
                </Link>
              </div>

              <p className="ea-mobile-note">
                Learn at your pace. Grow with purpose.
                <ChevronDown size={14} />
              </p>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
