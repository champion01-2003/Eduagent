
import { useState } from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  BrainCircuit,
  Check,
  Code2,
  Flame,
  GraduationCap,
  LockKeyhole,
  Play,
  Sparkles,
  Target,
  Trophy,
  Zap,
} from "lucide-react";
import "./HeroSection.css";

const reveal = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
  },
};

const learningSteps = [
  { title: "Programming fundamentals", status: "complete" },
  { title: "Data structures & algorithms", status: "active" },
  { title: "Problem solving practice", status: "locked" },
];

function HeroDashboard() {
  const [showDetails, setShowDetails] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      className="hero-visual"
      initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.94, x: 28 }}
      animate={{ opacity: 1, scale: 1, x: 0 }}
      transition={{ duration: 0.85, delay: 0.2, ease: "easeOut" }}
    >
      <div className="hero-orbit hero-orbit-one" />
      <div className="hero-orbit hero-orbit-two" />

      <motion.div
        className="hero-float-card hero-streak-card"
        animate={shouldReduceMotion ? undefined : { y: [0, -9, 0] }}
        transition={{ duration: 4.2, repeat: Infinity, ease: "easeInOut" }}
      >
        <span className="hero-float-icon streak-icon">
          <Flame size={18} />
        </span>
        <span>
          <strong>7-day streak</strong>
          <small>You're on fire!</small>
        </span>
      </motion.div>

      <motion.div
        className="hero-float-card hero-achievement-card"
        animate={shouldReduceMotion ? undefined : { y: [0, 8, 0] }}
        transition={{ duration: 4.8, repeat: Infinity, ease: "easeInOut" }}
      >
        <span className="hero-float-icon trophy-icon">
          <Trophy size={18} />
        </span>
        <span>
          <strong>Level up!</strong>
          <small>New milestone unlocked</small>
        </span>
      </motion.div>

      <div className="hero-dashboard">
        <div className="hero-dashboard-top">
          <div className="hero-dashboard-brand">
            <span className="hero-mini-logo">
              <GraduationCap size={18} />
            </span>
            <span>
              <strong>My learning space</strong>
              <small>Your personal growth hub</small>
            </span>
          </div>

          <span className="hero-live-status">
            <span />
            Learning
          </span>
        </div>

        <div className="hero-welcome">
          <div>
            <span className="hero-dashboard-label">YOUR PROGRESS</span>
            <h3>Small steps. Big growth.</h3>
            <p>Your next breakthrough is closer than you think.</p>
          </div>

          <div className="hero-progress-ring">
            <svg viewBox="0 0 84 84" aria-label="Learning progress 72%">
              <circle className="ring-track" cx="42" cy="42" r="34" />
              <motion.circle
                className="ring-progress"
                cx="42"
                cy="42"
                r="34"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 0.72 }}
                transition={{ duration: 1.5, delay: 0.6, ease: "easeOut" }}
                strokeDasharray="1"
                pathLength="1"
              />
            </svg>
            <span>72%</span>
          </div>
        </div>

        <div className="hero-stats-row">
          <div className="hero-stat-box">
            <span className="hero-stat-icon">
              <BookOpen size={17} />
            </span>
            <span>
              <strong>12</strong>
              <small>Lessons done</small>
            </span>
          </div>

          <div className="hero-stat-box">
            <span className="hero-stat-icon">
              <Target size={17} />
            </span>
            <span>
              <strong>4.8 hrs</strong>
              <small>This week</small>
            </span>
          </div>
        </div>

        <div className="hero-roadmap-head">
          <div>
            <span className="hero-dashboard-label">YOUR ROADMAP</span>
            <h4>Full-stack developer</h4>
          </div>
          <span className="hero-roadmap-count">2 of 5</span>
        </div>

        <div className="hero-roadmap-list">
          {learningSteps.map((step, index) => (
            <div
              className={`hero-roadmap-item is-${step.status}`}
              key={step.title}
            >
              <span className="hero-step-icon">
                {step.status === "complete" ? (
                  <Check size={14} />
                ) : step.status === "active" ? (
                  <Code2 size={15} />
                ) : (
                  <LockKeyhole size={13} />
                )}
              </span>
              <span className="hero-step-title">{step.title}</span>
              {step.status === "active" && (
                <span className="hero-step-now">IN PROGRESS</span>
              )}
            </div>
          ))}
        </div>

        <button
          className="hero-ai-card"
          type="button"
          onClick={() => setShowDetails((current) => !current)}
          aria-expanded={showDetails}
        >
          <span className="hero-ai-icon">
            <BrainCircuit size={21} />
          </span>
          <span className="hero-ai-copy">
            <strong>Your AI mentor is ready</strong>
            <small>
              {showDetails
                ? "Ask questions, revise concepts, or get hints."
                : "Need help? Learn with a little guidance."}
            </small>
          </span>
          <ArrowUpRight size={18} className="hero-ai-arrow" />
        </button>
      </div>

      <div className="hero-visual-caption">
        <Sparkles size={14} />
        <span>One platform. A smarter way to learn.</span>
      </div>
    </motion.div>
  );
}

export default function HeroSection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="hero-section">
      <div className="hero-background-glow" />
      <div className="hero-grid-pattern" />

      <div className="hero-container">
        <motion.div
          className="hero-copy"
          initial={shouldReduceMotion ? false : "hidden"}
          animate="visible"
          variants={{
            hidden: {},
            visible: {
              transition: { staggerChildren: 0.13, delayChildren: 0.08 },
            },
          }}
        >
          <motion.div className="hero-badge" variants={reveal}>
            <span className="hero-badge-icon">
              <Sparkles size={15} />
            </span>
            <span>THE FUTURE OF PERSONALIZED LEARNING</span>
            <span className="hero-badge-dot" />
          </motion.div>

          <motion.h1 variants={reveal}>
            Your goals.
            <br />
            Your journey.
            <br />
            <span className="hero-heading-accent">
              Your AI advantage.
            </span>
          </motion.h1>

          <motion.p className="hero-description" variants={reveal}>
            Turn big ambitions into achievable milestones. Learn with
            personalized roadmaps, AI-powered guidance, and progress that
            keeps you moving forward.
          </motion.p>

          <motion.div className="hero-actions" variants={reveal}>
            <Link to="/register" className="hero-primary-button">
              Start learning free
              <ArrowRight size={18} />
            </Link>

            <Link to="/roadmaps" className="hero-secondary-button">
              <span className="hero-play-icon">
                <Play size={15} fill="currentColor" />
              </span>
              Explore roadmaps
            </Link>
          </motion.div>

          <motion.div className="hero-social-proof" variants={reveal}>
            <div className="hero-avatar-stack" aria-hidden="true">
              <span>S</span>
              <span>A</span>
              <span>R</span>
              <span>K</span>
            </div>
            <div className="hero-proof-copy">
              <div className="hero-proof-stars" aria-label="Made for learners">
                <Sparkles size={14} fill="currentColor" />
                <Sparkles size={14} fill="currentColor" />
                <Sparkles size={14} fill="currentColor" />
                <Sparkles size={14} fill="currentColor" />
                <Sparkles size={14} fill="currentColor" />
              </div>
              <span>Built around the way you learn</span>
            </div>
          </motion.div>

          <motion.div className="hero-feature-pills" variants={reveal}>
            <span><BrainCircuit size={15} /> AI-guided learning</span>
            <span><Target size={15} /> Personal roadmaps</span>
            <span><Zap size={15} /> Learn at your pace</span>
          </motion.div>
        </motion.div>

        <HeroDashboard />
      </div>

      <motion.a
        href="#learning-highlights"
        className="hero-scroll-cue"
        initial={shouldReduceMotion ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
      >
        <span>DISCOVER YOUR POTENTIAL</span>
        <ArrowDownRight size={15} />
      </motion.a>
    </section>
  );
}
