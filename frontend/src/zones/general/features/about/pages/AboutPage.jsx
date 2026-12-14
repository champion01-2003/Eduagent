
import { motion } from "framer-motion";
import {
  ArrowRight,
  BrainCircuit,
  CheckCircle2,
  Code2,
  Compass,
  GraduationCap,
  Layers3,
  Network,
  Rocket,
  ShieldCheck,
  Sparkles,
  Target,
  Workflow,
  Zap,
} from "lucide-react";
import { Link } from "react-router-dom";
import "./AboutPage.css";

const principles = [
  {
    icon: Target,
    number: "01",
    title: "Learning with direction",
    description:
      "Help learners understand what to learn next through structured paths, clear milestones, and practical goals.",
  },
  {
    icon: BrainCircuit,
    number: "02",
    title: "AI that supports thinking",
    description:
      "Make complex concepts easier to explore with an AI learning companion that guides practice and understanding.",
  },
  {
    icon: Rocket,
    number: "03",
    title: "Practice over passive learning",
    description:
      "Connect concepts to quizzes, coding exercises, projects, and measurable learning outcomes.",
  },
];

const capabilities = [
  {
    icon: Compass,
    title: "Personalized roadmaps",
    description:
      "Break a career goal into manageable skills, prerequisites, and learning milestones.",
    tag: "PLAN",
  },
  {
    icon: BrainCircuit,
    title: "AI learning companion",
    description:
      "Ask questions, request explanations, and explore difficult topics through guided conversations.",
    tag: "UNDERSTAND",
  },
  {
    icon: Workflow,
    title: "Agentic task coordination",
    description:
      "Coordinate specialized AI tasks such as planning, tutoring, resource discovery, and assessment through a defined workflow.",
    tag: "COORDINATE",
  },
  {
    icon: Code2,
    title: "Hands-on practice",
    description:
      "Strengthen understanding with coding tasks, quizzes, and project-based learning activities.",
    tag: "PRACTICE",
  },
  {
    icon: Layers3,
    title: "Progress insights",
    description:
      "Organize completed lessons, assessment results, and learning milestones in one place.",
    tag: "IMPROVE",
  },
  {
    icon: ShieldCheck,
    title: "Responsible AI assistance",
    description:
      "Keep learners in control, encourage verification, and make AI-generated guidance a starting point for critical thinking.",
    tag: "LEARN RESPONSIBLY",
  },
];

const workflow = [
  {
    number: "01",
    title: "Set a learning goal",
    text: "Choose a skill, topic, or career direction you want to work toward.",
    icon: Target,
  },
  {
    number: "02",
    title: "Build a learning plan",
    text: "Organize the goal into prerequisite skills, topics, and achievable milestones.",
    icon: Compass,
  },
  {
    number: "03",
    title: "Learn and practice",
    text: "Explore explanations, learning resources, quizzes, and practical exercises.",
    icon: BrainCircuit,
  },
  {
    number: "04",
    title: "Review and improve",
    text: "Use feedback and progress information to identify what to practice next.",
    icon: Zap,
  },
];

const technologies = [
  { name: "React", category: "Frontend", detail: "Component-based interface" },
  { name: "Vite", category: "Frontend", detail: "Fast development tooling" },
  { name: "Tailwind CSS", category: "UI", detail: "Utility-first styling" },
  { name: "Framer Motion", category: "UI", detail: "Interface animations" },
  { name: "Node.js", category: "Backend", detail: "Application services" },
  { name: "FastAPI", category: "AI services", detail: "Python API integration" },
  { name: "MongoDB", category: "Database", detail: "Flexible document storage" },
  { name: "REST APIs", category: "Integration", detail: "Frontend and backend communication" },
];

const sectionReveal = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: "easeOut" },
  },
};

function SectionHeading({ eyebrow, title, description, centered = false }) {
  return (
    <motion.div
      className={`about-section-heading ${centered ? "is-centered" : ""}`}
      variants={sectionReveal}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
    >
      <span className="about-eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </motion.div>
  );
}

export default function AboutPage() {
  return (
    <main className="edu-about-page">
      <section className="about-hero">
        <div className="about-orbit about-orbit-one" />
        <div className="about-orbit about-orbit-two" />

        <div className="about-hero-inner">
          <motion.div
            className="about-hero-copy"
            initial={{ opacity: 0, x: -24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="about-hero-badge">
              <Sparkles size={15} /> GET TO KNOW EDUAGENT
            </span>

            <h1>
              A smarter way
              <br />
              to <span>learn and grow.</span>
            </h1>

            <p>
              EduAgent is designed to bring structured learning, AI-assisted
              guidance, hands-on practice, and progress insights together in
              one learning experience.
            </p>

            <div className="about-hero-actions">
              <Link to="/courses" className="about-primary-button">
                Explore the platform <ArrowRight size={17} />
              </Link>
              <Link to="/roadmaps" className="about-secondary-link">
                Discover roadmaps
              </Link>
            </div>

            <div className="about-hero-note">
              <CheckCircle2 size={17} />
              <span>Designed around goals, practice, and continuous improvement.</span>
            </div>
          </motion.div>

          <motion.div
            className="about-hero-visual"
            initial={{ opacity: 0, scale: 0.92, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.12 }}
          >
            <div className="about-visual-ring about-ring-outer" />
            <div className="about-visual-ring about-ring-inner" />

            <motion.div
              className="about-ai-orb"
              animate={{ y: [0, -9, 0], rotate: [0, 3, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            >
              <div className="about-ai-orb-core">
                <BrainCircuit size={55} strokeWidth={1.35} />
                <span>EDUAGENT AI</span>
              </div>
            </motion.div>

            <motion.div
              className="about-float-card about-float-plan"
              animate={{ y: [0, -5, 0] }}
              transition={{ duration: 3.4, repeat: Infinity }}
            >
              <div className="about-float-icon"><Compass size={18} /></div>
              <div><strong>Learning plan</strong><span>Goal → milestones</span></div>
            </motion.div>

            <motion.div
              className="about-float-card about-float-practice"
              animate={{ y: [0, 6, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
            >
              <div className="about-float-icon"><Code2 size={18} /></div>
              <div><strong>Active practice</strong><span>Learn by building</span></div>
            </motion.div>

            <div className="about-orbit-node about-node-one"><Sparkles size={17} /></div>
            <div className="about-orbit-node about-node-two"><GraduationCap size={17} /></div>
            <div className="about-orbit-node about-node-three"><Network size={17} /></div>
          </motion.div>
        </div>
      </section>

      <section className="about-intro section-pad">
        <div className="about-intro-mark">
          <span>EA</span>
          <div className="about-mark-line" />
          <span>01 / OUR PURPOSE</span>
        </div>

        <div className="about-intro-content">
          <SectionHeading
            eyebrow="WHY EDUAGENT"
            title="Learning should feel like a journey, not a guessing game."
            description="Finding the right next step can be difficult when tutorials, tools, and practice are scattered across different platforms."
          />

          <p className="about-intro-detail">
            EduAgent aims to create a more connected learning experience.
            Instead of treating planning, understanding, practice, and progress
            as separate activities, the platform brings them into a common
            workflow. Learners can explore topics, follow a structured path,
            seek AI-assisted explanations, and review their progress as they
            develop new skills.
          </p>
        </div>
      </section>

      <section className="about-principles section-pad">
        <SectionHeading
          eyebrow="OUR APPROACH"
          title="Three principles. One learning experience."
          description="The platform is designed around practical learning needs rather than features alone."
          centered
        />

        <div className="about-principles-grid">
          {principles.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.article
                key={item.number}
                className="about-principle-card"
                variants={sectionReveal}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -6 }}
              >
                <div className="about-card-number">{item.number}</div>
                <div className="about-principle-icon"><Icon size={25} /></div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
                <div className="about-principle-line" />
              </motion.article>
            );
          })}
        </div>
      </section>

      <section className="about-capabilities section-pad">
        <SectionHeading
          eyebrow="BUILT FOR THE LEARNING LOOP"
          title="More than a collection of lessons."
          description="Connect the key stages of learning through a unified platform experience."
        />

        <div className="about-capabilities-grid">
          {capabilities.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.article
                key={item.title}
                className="about-capability-card"
                variants={sectionReveal}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.15 }}
                transition={{ delay: (index % 3) * 0.08 }}
                whileHover={{ y: -4 }}
              >
                <div className="about-capability-top">
                  <div className="about-capability-icon"><Icon size={22} /></div>
                  <span>{item.tag}</span>
                </div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
                <div className="about-capability-bottom">
                  <span>EDUAGENT PLATFORM</span>
                  <ArrowRight size={16} />
                </div>
              </motion.article>
            );
          })}
        </div>
      </section>

      <section className="about-workflow-section section-pad">
        <div className="about-workflow-layout">
          <div className="about-workflow-copy">
            <SectionHeading
              eyebrow="THE LEARNING WORKFLOW"
              title="From a learning goal to real progress."
              description="A simple, repeatable cycle helps learners understand where to begin, what to practice, and how to move forward."
            />
            <Link to="/roadmaps" className="about-text-link">
              Find a learning path <ArrowRight size={17} />
            </Link>
          </div>

          <div className="about-workflow-list">
            {workflow.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.article
                  key={item.number}
                  className="about-workflow-step"
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.45, delay: index * 0.1 }}
                >
                  <div className="about-workflow-step-icon"><Icon size={20} /></div>
                  <div className="about-workflow-step-copy">
                    <span>STEP {item.number}</span>
                    <h3>{item.title}</h3>
                    <p>{item.text}</p>
                  </div>
                  {index < workflow.length - 1 && (
                    <div className="about-workflow-connector" />
                  )}
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="about-agentic-section section-pad">
        <div className="about-agentic-panel">
          <div className="about-agentic-copy">
            <span className="about-eyebrow">THE AGENTIC AI IDEA</span>
            <h2>Specialized AI tasks. A coordinated learning journey.</h2>
            <p>
              Agentic AI systems can coordinate multiple steps toward a goal.
              In EduAgent, this architecture can support workflows such as
              interpreting a learning goal, proposing a roadmap, finding
              relevant material, and preparing practice activities—with
              learner review and clear boundaries.
            </p>
            <div className="about-agentic-note">
              <ShieldCheck size={19} />
              <span>
                AI suggestions should be reviewed, and important learning
                decisions remain with the learner.
              </span>
            </div>
          </div>

          <div className="about-agentic-diagram">
            <div className="about-diagram-center">
              <BrainCircuit size={30} />
              <strong>Learning Goal</strong>
              <span>Input</span>
            </div>
            <div className="about-diagram-branches">
              <div><Compass size={19} /><span>Planner</span></div>
              <div><BookOpenIcon /><span>Resource Agent</span></div>
              <div><GraduationCap size={19} /><span>Tutor Agent</span></div>
              <div><CheckCircle2 size={19} /><span>Assessment</span></div>
            </div>
            <div className="about-diagram-output">
              <ArrowRight size={18} />
              <div><strong>Learning outcome</strong><span>Plan · Practice · Feedback</span></div>
            </div>
            <span className="about-diagram-caption">
              Illustrative architecture — actual agent capabilities depend on backend implementation.
            </span>
          </div>
        </div>
      </section>

      <section className="about-tech-section section-pad">
        <SectionHeading
          eyebrow="TECHNOLOGY OVERVIEW"
          title="A modern foundation for learning."
          description="A sample technology map for the EduAgent project. Keep only the technologies that match your final implementation."
          centered
        />

        <div className="about-tech-grid">
          {technologies.map((technology, index) => (
            <motion.article
              key={technology.name}
              className="about-tech-card"
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.35, delay: (index % 4) * 0.06 }}
              whileHover={{ y: -4 }}
            >
              <div className="about-tech-mark">
                <Code2 size={20} />
              </div>
              <div>
                <span>{technology.category}</span>
                <h3>{technology.name}</h3>
                <p>{technology.detail}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      <section className="about-final-cta">
        <div className="about-cta-glow" />
        <div className="about-cta-content">
          <span className="about-eyebrow">YOUR NEXT CHAPTER STARTS HERE</span>
          <h2>Turn curiosity into capability.</h2>
          <p>
            Choose a topic, explore a roadmap, and take the next step in your
            learning journey with EduAgent.
          </p>
          <div className="about-hero-actions">
            <Link to="/courses" className="about-primary-button">
              Explore courses <ArrowRight size={17} />
            </Link>
            <Link to="/contact" className="about-cta-secondary">
              Contact our team
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}

function BookOpenIcon() {
  return <Layers3 size={19} />;
}
