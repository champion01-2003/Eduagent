
import { motion, useReducedMotion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  BrainCircuit,
  CheckCircle2,
  Code2,
  Compass,
  GraduationCap,
  LineChart,
  MessageCircle,
  Network,
  Play,
  Route,
  Sparkles,
  Target,
  Trophy,
  Workflow,
  Zap,
} from "lucide-react";
import "./HomeSections.css";

const features = [
  {
    icon: Route,
    number: "01",
    title: "Personalized roadmaps",
    description:
      "Turn a big career goal into a clear sequence of skills, milestones, and practical next steps.",
    tag: "Learn with direction",
    className: "feature-roadmap",
  },
  {
    icon: BrainCircuit,
    number: "02",
    title: "Your AI learning mentor",
    description:
      "Ask questions, revisit difficult concepts, and get explanations tailored to the topic you're studying.",
    tag: "Guidance when you need it",
    className: "feature-mentor",
  },
  {
    icon: Code2,
    number: "03",
    title: "Practice by building",
    description:
      "Strengthen your problem-solving skills through coding exercises and hands-on practice.",
    tag: "Learn by doing",
    className: "feature-code",
  },
  {
    icon: Target,
    number: "04",
    title: "Smart quizzes",
    description:
      "Check your understanding, identify weak areas, and use practice sessions to reinforce learning.",
    tag: "Make knowledge stick",
    className: "feature-quiz",
  },
  {
    icon: LineChart,
    number: "05",
    title: "Progress insights",
    description:
      "Keep track of completed lessons, learning goals, and the skills you're working to improve.",
    tag: "See your growth",
    className: "feature-progress",
  },
  {
    icon: Workflow,
    number: "06",
    title: "Connected learning journey",
    description:
      "Bring lessons, practice, guidance, and revision together in one organized learning experience.",
    tag: "One connected platform",
    className: "feature-connected",
  },
];

const roadmaps = [
  {
    category: "WEB DEVELOPMENT",
    title: "Frontend Developer",
    description: "Build responsive interfaces and interactive web experiences.",
    icon: Code2,
    duration: "Beginner friendly",
    skills: ["HTML & CSS", "JavaScript", "React"],
    className: "roadmap-web",
    to: "/roadmaps",
  },
  {
    category: "PROBLEM SOLVING",
    title: "Java DSA Mastery",
    description: "Build strong programming foundations and algorithmic thinking.",
    icon: Network,
    duration: "Structured practice",
    skills: ["Java", "Data structures", "Algorithms"],
    className: "roadmap-dsa",
    to: "/roadmaps",
  },
  {
    category: "ARTIFICIAL INTELLIGENCE",
    title: "AI & Machine Learning",
    description: "Explore intelligent systems, data, and machine learning concepts.",
    icon: BrainCircuit,
    duration: "Build step by step",
    skills: ["Python", "ML basics", "AI projects"],
    className: "roadmap-ai",
    to: "/roadmaps",
  },
];

const steps = [
  {
    number: "01",
    title: "Choose your destination",
    description:
      "Start with the skill, subject, or career goal you want to work toward.",
    icon: Compass,
  },
  {
    number: "02",
    title: "Follow your roadmap",
    description:
      "Move through organized topics and turn a large goal into manageable tasks.",
    icon: Route,
  },
  {
    number: "03",
    title: "Learn, ask, and practice",
    description:
      "Use lessons, AI guidance, quizzes, and coding exercises to reinforce concepts.",
    icon: BrainCircuit,
  },
  {
    number: "04",
    title: "Review your progress",
    description:
      "See what's completed, identify what needs revision, and decide your next step.",
    icon: Trophy,
  },
];

function SectionHeading({ eyebrow, title, description, centered = true }) {
  return (
    <motion.div
      className={`home-section-heading ${centered ? "is-centered" : ""}`}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.25 }}
      variants={{
        hidden: { opacity: 0, y: 20 },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.6 },
        },
      }}
    >
      <span className="section-eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      <p>{description}</p>
    </motion.div>
  );
}

export function FeaturesSection() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="home-section features-section" id="features">
      <div className="home-container">
        <SectionHeading
          eyebrow="MORE THAN A COURSE LIBRARY"
          title="Everything you need to move forward."
          description="A connected learning space designed to help you understand concepts, practice with purpose, and keep progressing."
        />

        <div className="feature-grid">
          {features.map((feature, index) => {
            const Icon = feature.icon;

            return (
              <motion.article
                className={`feature-card ${feature.className}`}
                key={feature.number}
                initial={reduceMotion ? false : { opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.18 }}
                transition={{
                  duration: 0.48,
                  delay: reduceMotion ? 0 : index * 0.07,
                }}
                whileHover={reduceMotion ? undefined : { y: -7 }}
              >
                <div className="feature-card-top">
                  <span className="feature-icon">
                    <Icon size={23} strokeWidth={1.8} />
                  </span>
                  <span className="feature-number">{feature.number}</span>
                </div>

                <h3>{feature.title}</h3>
                <p>{feature.description}</p>

                <div className="feature-card-bottom">
                  <span>{feature.tag}</span>
                  <ArrowUpRight size={17} />
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function RoadmapsSection() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="home-section roadmaps-section" id="roadmaps">
      <div className="home-container">
        <div className="roadmaps-heading-row">
          <div>
            <SectionHeading
              eyebrow="YOUR NEXT CHAPTER"
              title="Pick a path. Build a skill."
              description="Explore example learning paths and start with the direction that fits your goals."
              centered={false}
            />
          </div>

          <Link className="home-text-link roadmap-all-link" to="/roadmaps">
            Explore all roadmaps <ArrowRight size={17} />
          </Link>
        </div>

        <div className="roadmap-grid">
          {roadmaps.map((roadmap, index) => {
            const Icon = roadmap.icon;

            return (
              <motion.article
                key={roadmap.title}
                className={`roadmap-card ${roadmap.className}`}
                initial={reduceMotion ? false : { opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.5,
                  delay: reduceMotion ? 0 : index * 0.1,
                }}
                whileHover={reduceMotion ? undefined : { y: -6 }}
              >
                <div className="roadmap-card-art">
                  <span className="roadmap-card-icon">
                    <Icon size={29} />
                  </span>
                  <span className="roadmap-art-orbit orbit-a" />
                  <span className="roadmap-art-orbit orbit-b" />
                  <span className="roadmap-art-number">0{index + 1}</span>
                </div>

                <div className="roadmap-card-body">
                  <span className="roadmap-category">{roadmap.category}</span>
                  <h3>{roadmap.title}</h3>
                  <p>{roadmap.description}</p>

                  <div className="roadmap-skill-list">
                    {roadmap.skills.map((skill) => (
                      <span key={skill}>{skill}</span>
                    ))}
                  </div>

                  <div className="roadmap-card-footer">
                    <span>
                      <BookOpen size={15} />
                      {roadmap.duration}
                    </span>
                    <Link
                      to={roadmap.to}
                      aria-label={`Explore ${roadmap.title} roadmap`}
                    >
                      <ArrowUpRight size={19} />
                    </Link>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function LearningJourneySection() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="home-section journey-section" id="learning-journey">
      <div className="home-container">
        <SectionHeading
          eyebrow="A CLEARER WAY FORWARD"
          title="From curious to confident."
          description="A simple workflow helps you turn learning intentions into consistent action."
        />

        <div className="journey-grid">
          {steps.map((step, index) => {
            const Icon = step.icon;

            return (
              <motion.article
                className="journey-step"
                key={step.number}
                initial={reduceMotion ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{
                  duration: 0.45,
                  delay: reduceMotion ? 0 : index * 0.09,
                }}
              >
                <div className="journey-step-top">
                  <span className="journey-step-icon">
                    <Icon size={23} />
                  </span>
                  <span className="journey-step-number">{step.number}</span>
                </div>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
                {index < steps.length - 1 && (
                  <ArrowRight className="journey-connector" size={20} />
                )}
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function AiMentorSection() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="home-section mentor-section" id="ai-mentor">
      <div className="home-container mentor-layout">
        <motion.div
          className="mentor-copy"
          initial={reduceMotion ? false : { opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-eyebrow">MEET YOUR AI MENTOR</span>
          <h2>Stuck on a concept? You're not learning alone.</h2>
          <p>
            Get a little more clarity when a topic feels difficult. EduAgent's
            AI mentor experience is designed to support explanations, follow-up
            questions, and guided practice as you learn.
          </p>

          <ul className="mentor-benefits">
            <li>
              <CheckCircle2 size={18} />
              Ask questions in your own words
            </li>
            <li>
              <CheckCircle2 size={18} />
              Break difficult topics into smaller steps
            </li>
            <li>
              <CheckCircle2 size={18} />
              Get help reviewing concepts and examples
            </li>
          </ul>

          <Link to="/tutor" className="home-primary-button">
            Explore AI learning <ArrowRight size={17} />
          </Link>
        </motion.div>

        <motion.div
          className="mentor-preview-wrap"
          initial={reduceMotion ? false : { opacity: 0, x: 24, scale: 0.97 }}
          whileInView={{ opacity: 1, x: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65 }}
        >
          <div className="mentor-preview">
            <div className="mentor-preview-header">
              <span className="mentor-bot-icon">
                <BrainCircuit size={22} />
              </span>
              <span className="mentor-header-copy">
                <strong>EduAgent AI Mentor</strong>
                <small>
                  <span /> Learning companion
                </small>
              </span>
              <Sparkles size={19} className="mentor-header-sparkle" />
            </div>

            <div className="mentor-chat-body">
              <span className="mentor-chat-label">YOU</span>
              <div className="mentor-user-message">
                Can you explain React components simply?
              </div>

              <span className="mentor-chat-label mentor-ai-label">
                <BrainCircuit size={14} /> YOUR AI MENTOR
              </span>

              <div className="mentor-ai-message">
                <p>
                  Think of a component as a reusable building block for your
                  interface.
                </p>
                <div className="mentor-example">
                  <span>Example</span>
                  <code>
                    function Welcome() {"{"}
                    <br />
                    &nbsp;&nbsp;return &lt;h1&gt;Hello!&lt;/h1&gt;;
                    <br />
                    {"}"}
                  </code>
                </div>
                <p>
                  You can reuse that component anywhere you need a welcome
                  heading.
                </p>
              </div>

              <div className="mentor-suggestion">
                <Sparkles size={15} />
                Want to explore props and state next?
                <ArrowRight size={15} />
              </div>
            </div>

            <div className="mentor-input-demo">
              <span>Ask a follow-up question...</span>
              <span className="mentor-send-icon">
                <ArrowUpRight size={17} />
              </span>
            </div>
          </div>

          <motion.div
            className="mentor-floating-note"
            animate={reduceMotion ? undefined : { y: [0, -7, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          >
            <span>
              <MessageCircle size={18} />
            </span>
            <div>
              <strong>Curiosity encouraged</strong>
              <small>Keep asking why.</small>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

export function InsightsSection() {
  const metrics = [
    { value: "Your pace", label: "Learning schedule", icon: Zap },
    { value: "Your goals", label: "Personal milestones", icon: Target },
    { value: "Your progress", label: "Learning insights", icon: LineChart },
    { value: "Your wins", label: "Skills you develop", icon: Trophy },
  ];

  return (
    <section className="home-insights" id="learning-highlights">
      <div className="home-container">
        <div className="insights-heading">
          <span className="section-eyebrow">PROGRESS WITH PURPOSE</span>
          <h2>Your learning journey, made visible.</h2>
          <p>
            Focus on the goals that matter to you, and use your own learning
            activity to understand how far you've come.
          </p>
        </div>

        <div className="insights-grid">
          {metrics.map((metric) => {
            const Icon = metric.icon;

            return (
              <div className="insight-item" key={metric.label}>
                <span className="insight-icon">
                  <Icon size={21} />
                </span>
                <strong>{metric.value}</strong>
                <span>{metric.label}</span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function FinalCtaSection() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="home-final-cta">
      <div className="home-container">
        <motion.div
          className="final-cta-card"
          initial={reduceMotion ? false : { opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55 }}
        >
          <div className="final-cta-glow" />
          <span className="final-cta-icon">
            <GraduationCap size={28} />
          </span>
          <span className="final-cta-eyebrow">
            <Sparkles size={14} /> YOUR NEXT CHAPTER STARTS HERE
          </span>
          <h2>Make your next learning goal a real one.</h2>
          <p>
            Choose a direction, build a routine, and take your first step
            toward a skill you're excited to master.
          </p>
          <div className="final-cta-actions">
            <Link to="/register" className="final-cta-primary">
              Create your free account <ArrowRight size={18} />
            </Link>
            <Link to="/roadmaps" className="final-cta-secondary">
              Browse roadmaps <ArrowUpRight size={17} />
            </Link>
          </div>
          <span className="final-cta-footnote">
            <CheckCircle2 size={14} /> Start with your goals. Grow at your pace.
          </span>
        </motion.div>
      </div>
    </section>
  );
}

export function HomeFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="home-footer">
      <div className="home-container">
        <div className="home-footer-main">
          <div className="home-footer-brand">
            <Link to="/" className="home-footer-logo">
              <span><GraduationCap size={22} /></span>
              <strong>eduagent<span>.</span></strong>
            </Link>
            <p>
              Learn with direction. Grow with confidence. Make every learning
              step count.
            </p>
          </div>

          <div className="home-footer-column">
            <strong>Explore</strong>
            <Link to="/courses">Courses</Link>
            <Link to="/roadmaps">Roadmaps</Link>
            <Link to="/resources">Resources</Link>
          </div>

          <div className="home-footer-column">
            <strong>Learn</strong>
            <Link to="/tutor">AI Mentor</Link>
            <Link to="/quiz">Practice quizzes</Link>
            <Link to="/progress">Progress tracking</Link>
          </div>

          <div className="home-footer-column">
            <strong>EduAgent</strong>
            <Link to="/about">About us</Link>
            <Link to="/contact">Contact</Link>
            <Link to="/login">Log in</Link>
          </div>
        </div>

        <div className="home-footer-bottom">
          <span>© {year} EduAgent. Built for curious minds.</span>
          <a href="#top" className="home-back-to-top">
            Back to top <ArrowUpRight size={15} />
          </a>
        </div>
      </div>
    </footer>
  );
}
