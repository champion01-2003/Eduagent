import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  BrainCircuit,
  Check,
  ChevronDown,
  Clock3,
  Code2,
  Database,
  Filter,
  Layers3,
  Search,
  Sparkles,
  Target,
  TrendingUp,
  X,
} from "lucide-react";

import "./PublicRoadmapsPage.css";

const roadmaps = [
  {
    id: "frontend",
    title: "Frontend Developer",
    category: "Development",
    level: "Beginner",
    duration: "12–16 weeks",
    hours: "8–10 hrs/week",
    description:
      "Build beautiful, responsive websites and turn your UI ideas into polished web experiences.",
    skills: ["HTML", "CSS", "JavaScript", "React", "Git"],
    milestones: [
      {
        title: "Web foundations",
        duration: "1–2 weeks",
        skills: ["HTML", "CSS", "Responsive design"],
      },
      {
        title: "JavaScript essentials",
        duration: "3 weeks",
        skills: ["ES6+", "DOM", "Async JavaScript"],
      },
      {
        title: "React development",
        duration: "3–4 weeks",
        skills: ["Components", "Hooks", "Routing"],
      },
      {
        title: "Projects and deployment",
        duration: "3–4 weeks",
        skills: ["API integration", "Git", "Deployment"],
      },
    ],
    icon: Code2,
    accent: "violet",
    featured: true,
  },
  {
    id: "fullstack",
    title: "Full-Stack Developer",
    category: "Development",
    level: "Intermediate",
    duration: "20–24 weeks",
    hours: "10–12 hrs/week",
    description:
      "Learn to build complete web applications, from interactive interfaces to secure APIs and databases.",
    skills: ["React", "Node.js", "Express", "MongoDB", "REST APIs"],
    milestones: [
      {
        title: "Frontend foundations",
        duration: "4 weeks",
        skills: ["HTML", "CSS", "JavaScript"],
      },
      {
        title: "Modern React",
        duration: "4 weeks",
        skills: ["Components", "State", "Routing"],
      },
      {
        title: "Backend and APIs",
        duration: "5 weeks",
        skills: ["Node.js", "Express", "Authentication"],
      },
      {
        title: "Database and deployment",
        duration: "5–7 weeks",
        skills: ["MongoDB", "Testing", "Deployment"],
      },
    ],
    icon: Layers3,
    accent: "blue",
    featured: true,
  },
  {
    id: "ai",
    title: "AI & Machine Learning",
    category: "Artificial Intelligence",
    level: "Beginner",
    duration: "16–20 weeks",
    hours: "8–10 hrs/week",
    description:
      "Move from Python fundamentals to data preparation, machine learning models, and practical AI projects.",
    skills: ["Python", "NumPy", "Pandas", "ML", "Model evaluation"],
    milestones: [
      {
        title: "Python foundations",
        duration: "3 weeks",
        skills: ["Python", "Functions", "Data structures"],
      },
      {
        title: "Math and data",
        duration: "4 weeks",
        skills: ["Statistics", "NumPy", "Pandas"],
      },
      {
        title: "Machine learning",
        duration: "5–6 weeks",
        skills: ["Supervised learning", "Evaluation"],
      },
      {
        title: "Applied AI projects",
        duration: "4–5 weeks",
        skills: ["Feature engineering", "Model deployment"],
      },
    ],
    icon: BrainCircuit,
    accent: "gold",
    featured: true,
  },
  {
    id: "data",
    title: "Data Analyst",
    category: "Data & Analytics",
    level: "Beginner",
    duration: "10–14 weeks",
    hours: "7–9 hrs/week",
    description:
      "Transform raw data into useful insights using SQL, spreadsheets, Python, and visualization tools.",
    skills: ["Excel", "SQL", "Python", "Power BI", "Statistics"],
    milestones: [
      {
        title: "Data fundamentals",
        duration: "2 weeks",
        skills: ["Data types", "Spreadsheets", "Cleaning"],
      },
      {
        title: "SQL and databases",
        duration: "3 weeks",
        skills: ["Queries", "Joins", "Aggregations"],
      },
      {
        title: "Python analytics",
        duration: "3–4 weeks",
        skills: ["Pandas", "Exploratory analysis"],
      },
      {
        title: "Dashboards and portfolio",
        duration: "2–5 weeks",
        skills: ["Visualization", "Storytelling", "Projects"],
      },
    ],
    icon: TrendingUp,
    accent: "green",
    featured: false,
  },
  {
    id: "backend",
    title: "Backend Developer",
    category: "Development",
    level: "Intermediate",
    duration: "14–18 weeks",
    hours: "8–10 hrs/week",
    description:
      "Design APIs, manage data, implement authentication, and build reliable server-side applications.",
    skills: ["Java", "Spring Boot", "SQL", "REST APIs", "Testing"],
    milestones: [
      {
        title: "Programming foundations",
        duration: "3 weeks",
        skills: ["Java", "OOP", "Collections"],
      },
      {
        title: "Web and API concepts",
        duration: "3 weeks",
        skills: ["HTTP", "REST", "JSON"],
      },
      {
        title: "Backend framework",
        duration: "4–5 weeks",
        skills: ["Spring Boot", "Validation", "Security"],
      },
      {
        title: "Database and testing",
        duration: "4–7 weeks",
        skills: ["SQL", "Testing", "Deployment"],
      },
    ],
    icon: Database,
    accent: "blue",
    featured: false,
  },
  {
    id: "dsa",
    title: "Data Structures & Algorithms",
    category: "Programming",
    level: "Beginner",
    duration: "12–16 weeks",
    hours: "6–8 hrs/week",
    description:
      "Strengthen problem-solving skills with core data structures, algorithm patterns, and coding practice.",
    skills: ["Arrays", "Trees", "Graphs", "Recursion", "Dynamic programming"],
    milestones: [
      {
        title: "Programming and complexity",
        duration: "2 weeks",
        skills: ["Language basics", "Big O"],
      },
      {
        title: "Core data structures",
        duration: "4 weeks",
        skills: ["Arrays", "Stacks", "Queues", "Linked lists"],
      },
      {
        title: "Trees and graphs",
        duration: "3–4 weeks",
        skills: ["Trees", "BFS", "DFS", "Heaps"],
      },
      {
        title: "Problem-solving patterns",
        duration: "3–6 weeks",
        skills: ["Greedy", "Backtracking", "DP"],
      },
    ],
    icon: Target,
    accent: "violet",
    featured: false,
  },
  {
    id: "genai",
    title: "Generative AI & LLMs",
    category: "Artificial Intelligence",
    level: "Intermediate",
    duration: "10–14 weeks",
    hours: "8–10 hrs/week",
    description:
      "Explore large language models, prompt design, embeddings, retrieval, and AI application development.",
    skills: ["Python", "LLMs", "Embeddings", "RAG", "Evaluation"],
    milestones: [
      {
        title: "Python and AI basics",
        duration: "2 weeks",
        skills: ["Python", "APIs", "Model concepts"],
      },
      {
        title: "LLMs and prompting",
        duration: "3 weeks",
        skills: ["Tokens", "Context", "Prompt design"],
      },
      {
        title: "Retrieval and tools",
        duration: "3–4 weeks",
        skills: ["Embeddings", "Vector search", "RAG"],
      },
      {
        title: "Build an AI application",
        duration: "2–5 weeks",
        skills: ["Evaluation", "Guardrails", "Deployment"],
      },
    ],
    icon: Sparkles,
    accent: "gold",
    featured: true,
  },
  {
    id: "database",
    title: "Database & SQL Engineer",
    category: "Data & Analytics",
    level: "Beginner",
    duration: "8–12 weeks",
    hours: "6–8 hrs/week",
    description:
      "Learn relational database design, advanced SQL, indexing, transactions, and query optimization.",
    skills: ["SQL", "Schema design", "Joins", "Indexes", "Transactions"],
    milestones: [
      {
        title: "SQL essentials",
        duration: "2 weeks",
        skills: ["SELECT", "Filtering", "Aggregations"],
      },
      {
        title: "Relational modeling",
        duration: "2–3 weeks",
        skills: ["Relationships", "Normalization"],
      },
      {
        title: "Advanced SQL",
        duration: "2–3 weeks",
        skills: ["CTEs", "Window functions", "Subqueries"],
      },
      {
        title: "Performance and projects",
        duration: "2–4 weeks",
        skills: ["Indexes", "Transactions", "Optimization"],
      },
    ],
    icon: Database,
    accent: "green",
    featured: false,
  },
];

const categories = [
  "All paths",
  "Development",
  "Artificial Intelligence",
  "Data & Analytics",
  "Programming",
];

const levels = ["All levels", "Beginner", "Intermediate"];

const roadmapStats = [
  { value: "08", label: "Career paths", icon: Layers3 },
  { value: "04", label: "Learning stages per path", icon: Target },
  { value: "01", label: "Step at a time", icon: TrendingUp },
];

function PublicRoadmapsPage() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All paths");
  const [level, setLevel] = useState("All levels");
  const [sortBy, setSortBy] = useState("featured");
  const [selectedRoadmap, setSelectedRoadmap] = useState(null);
  const [showFilters, setShowFilters] = useState(false);

  const filteredRoadmaps = useMemo(() => {
    const query = search.trim().toLowerCase();

    const result = roadmaps.filter((roadmap) => {
      const searchableText = [
        roadmap.title,
        roadmap.category,
        roadmap.description,
        roadmap.level,
        ...roadmap.skills,
      ]
        .join(" ")
        .toLowerCase();

      return (
        (!query || searchableText.includes(query)) &&
        (category === "All paths" || roadmap.category === category) &&
        (level === "All levels" || roadmap.level === level)
      );
    });

    if (sortBy === "name") {
      result.sort((a, b) => a.title.localeCompare(b.title));
    } else if (sortBy === "duration") {
      result.sort((a, b) =>
        parseInt(a.duration, 10) - parseInt(b.duration, 10)
      );
    } else if (sortBy === "beginner") {
      result.sort((a, b) => a.level.localeCompare(b.level));
    } else {
      result.sort((a, b) => Number(b.featured) - Number(a.featured));
    }

    return result;
  }, [search, category, level, sortBy]);

  const clearFilters = () => {
    setSearch("");
    setCategory("All paths");
    setLevel("All levels");
    setSortBy("featured");
  };

  const openDetails = (roadmap) => {
    setSelectedRoadmap(roadmap);
  };

  return (
    <main className="public-roadmaps-page">
      {/* Hero */}
      <section className="roadmaps-hero">
        <div className="roadmaps-hero-grid" aria-hidden="true" />

        <motion.div
          className="roadmaps-hero-content"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65 }}
        >
          <div className="roadmaps-eyebrow">
            <Sparkles size={15} />
            <span>YOUR FUTURE, ONE MILESTONE AT A TIME</span>
          </div>

          <h1>
            Don't just learn.
            <br />
            <span>Know where you're going.</span>
          </h1>

          <p>
            Explore structured learning paths, understand what to learn next,
            and turn your career goals into a practical step-by-step plan.
          </p>

          <div className="roadmaps-hero-actions">
            <a href="#roadmap-explorer" className="roadmaps-primary-btn">
              Explore roadmaps <ArrowRight size={17} />
            </a>
            <Link to="/courses" className="roadmaps-secondary-btn">
              Browse courses <ArrowUpRight size={17} />
            </Link>
          </div>

          <div className="roadmaps-hero-footnote">
            <span className="roadmaps-footnote-dot" />
            <span>Choose a path. Build skills. Create real projects.</span>
          </div>
        </motion.div>

        <motion.div
          className="roadmaps-hero-visual"
          initial={{ opacity: 0, scale: 0.93 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.75, delay: 0.1 }}
        >
          <div className="roadmaps-visual-orbit orbit-one" />
          <div className="roadmaps-visual-orbit orbit-two" />

          <div className="roadmaps-visual-card">
            <div className="roadmaps-visual-card-top">
              <div className="roadmaps-visual-icon">
                <Target size={23} />
              </div>
              <span className="roadmaps-visual-pill">
                <span /> YOUR NEXT CHAPTER
              </span>
            </div>

            <span className="roadmaps-visual-overline">SAMPLE LEARNING PATH</span>
            <h3>From curious to capable.</h3>
            <p>A clear direction makes the next step easier.</p>

            <div className="roadmaps-mini-track">
              {[
                { title: "Foundations", number: "01", done: true },
                { title: "Core skills", number: "02", done: true },
                { title: "Build projects", number: "03", done: false },
                { title: "Show your work", number: "04", done: false },
              ].map((item) => (
                <div className="roadmaps-mini-step" key={item.number}>
                  <span
                    className={`roadmaps-mini-node ${item.done ? "is-done" : ""}`}
                  >
                    {item.done ? <Check size={13} /> : item.number}
                  </span>
                  <span>{item.title}</span>
                </div>
              ))}
            </div>

            <div className="roadmaps-visual-footer">
              <span><BookOpen size={15} /> Learn with direction</span>
              <ArrowUpRight size={17} />
            </div>
          </div>

          <motion.div
            className="roadmaps-float-badge roadmaps-float-badge-top"
            animate={{ y: [0, -7, 0] }}
            transition={{ duration: 3.6, repeat: Infinity }}
          >
            <span className="roadmaps-float-badge-icon"><BrainCircuit size={18} /></span>
            <span><strong>Personal growth</strong><small>Built step by step</small></span>
          </motion.div>

          <motion.div
            className="roadmaps-float-badge roadmaps-float-badge-bottom"
            animate={{ y: [0, 7, 0] }}
            transition={{ duration: 4.1, repeat: Infinity }}
          >
            <TrendingUp size={19} />
            <span><strong>Keep progressing</strong><small>Every skill counts</small></span>
          </motion.div>
        </motion.div>
      </section>

      {/* Stats */}
      <section className="roadmaps-stats">
        {roadmapStats.map((stat, index) => {
          const Icon = stat.icon;

          return (
            <motion.div
              className="roadmaps-stat"
              key={stat.label}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.08 }}
            >
              <span className="roadmaps-stat-icon"><Icon size={20} /></span>
              <div>
                <strong>{stat.value}</strong>
                <span>{stat.label}</span>
              </div>
            </motion.div>
          );
        })}
      </section>

      {/* Roadmap explorer */}
      <section className="roadmaps-explorer" id="roadmap-explorer">
        <div className="roadmaps-explorer-heading">
          <div>
            <span className="roadmaps-section-kicker">FIND YOUR DIRECTION</span>
            <h2>Explore your next move.</h2>
            <p>
              Find a path that matches your interests, experience, and career goals.
            </p>
          </div>

          <div className="roadmaps-results-count">
            <Layers3 size={16} />
            <span>{filteredRoadmaps.length} learning paths</span>
          </div>
        </div>

        <div className="roadmaps-toolbar">
          <div className="roadmaps-search">
            <Search size={19} />
            <input
              type="search"
              placeholder="Search roles, skills, or technologies..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              aria-label="Search learning roadmaps"
            />
            {search && (
              <button
                type="button"
                onClick={() => setSearch("")}
                aria-label="Clear search"
              >
                <X size={16} />
              </button>
            )}
          </div>

          <button
            type="button"
            className={`roadmaps-filter-toggle ${showFilters ? "is-active" : ""}`}
            onClick={() => setShowFilters((current) => !current)}
            aria-expanded={showFilters}
          >
            <Filter size={17} />
            Filters
            <ChevronDown size={15} />
          </button>

          <label className="roadmaps-sort">
            <span>Sort by</span>
            <select
              value={sortBy}
              onChange={(event) => setSortBy(event.target.value)}
              aria-label="Sort roadmaps"
            >
              <option value="featured">Featured</option>
              <option value="name">Name: A–Z</option>
              <option value="duration">Shortest first</option>
              <option value="beginner">By level</option>
            </select>
            <ChevronDown size={15} />
          </label>
        </div>

        <div className="roadmaps-category-list" aria-label="Filter by category">
          {categories.map((item) => (
            <button
              type="button"
              className={`roadmaps-category-chip ${category === item ? "is-active" : ""}`}
              key={item}
              onClick={() => setCategory(item)}
            >
              {item}
            </button>
          ))}
        </div>

        <AnimatePresence initial={false}>
          {showFilters && (
            <motion.div
              className="roadmaps-advanced-filters"
              initial={{ opacity: 0, height: 0, y: -6 }}
              animate={{ opacity: 1, height: "auto", y: 0 }}
              exit={{ opacity: 0, height: 0, y: -6 }}
            >
              <label>
                Experience level
                <select
                  value={level}
                  onChange={(event) => setLevel(event.target.value)}
                >
                  {levels.map((item) => (
                    <option key={item} value={item}>{item}</option>
                  ))}
                </select>
              </label>

              <button type="button" onClick={clearFilters}>
                <X size={15} /> Reset all filters
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        <motion.div layout className="roadmaps-card-grid">
          <AnimatePresence mode="popLayout">
            {filteredRoadmaps.map((roadmap, index) => {
              const Icon = roadmap.icon;

              return (
                <motion.article
                  className={`roadmap-card accent-${roadmap.accent}`}
                  key={roadmap.id}
                  layout
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.3, delay: index * 0.025 }}
                >
                  <div className="roadmap-card-top">
                    <div className="roadmap-card-icon"><Icon size={24} /></div>
                    {roadmap.featured && (
                      <span className="roadmap-featured-badge">
                        <Sparkles size={12} /> POPULAR PATH
                      </span>
                    )}
                  </div>

                  <span className="roadmap-card-category">{roadmap.category}</span>
                  <h3>{roadmap.title}</h3>
                  <p className="roadmap-card-description">{roadmap.description}</p>

                  <div className="roadmap-card-meta">
                    <span><Clock3 size={15} /> {roadmap.duration}</span>
                    <span className="roadmap-level-badge">{roadmap.level}</span>
                  </div>

                  <div className="roadmap-card-skills">
                    {roadmap.skills.slice(0, 4).map((skill) => (
                      <span key={skill}>{skill}</span>
                    ))}
                    {roadmap.skills.length > 4 && (
                      <span>+{roadmap.skills.length - 4}</span>
                    )}
                  </div>

                  <div className="roadmap-card-footer">
                    <span><Layers3 size={15} /> {roadmap.milestones.length} stages</span>
                    <button
                      type="button"
                      onClick={() => openDetails(roadmap)}
                      aria-label={`View ${roadmap.title} roadmap details`}
                    >
                      Explore path <ArrowRight size={16} />
                    </button>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {filteredRoadmaps.length === 0 && (
          <div className="roadmaps-empty-state">
            <span><Search size={25} /></span>
            <h3>No roadmaps found</h3>
            <p>Try another keyword or clear your filters to see all paths.</p>
            <button type="button" onClick={clearFilters}>Clear filters</button>
          </div>
        )}
      </section>

      {/* How it works */}
      <section className="roadmaps-how-section">
        <div className="roadmaps-how-heading">
          <span className="roadmaps-section-kicker">A CLEARER WAY TO LEARN</span>
          <h2>Big goals. Smaller steps.</h2>
          <p>
            A roadmap turns an overwhelming destination into manageable learning milestones.
          </p>
        </div>

        <div className="roadmaps-how-grid">
          {[
            {
              number: "01",
              title: "Choose your destination",
              text: "Start with a career path that matches your interests and current goals.",
              icon: Target,
            },
            {
              number: "02",
              title: "Learn in sequence",
              text: "Build foundations first, then progress towards more advanced skills.",
              icon: BookOpen,
            },
            {
              number: "03",
              title: "Build real projects",
              text: "Apply what you learn through practical projects and portfolio work.",
              icon: Code2,
            },
          ].map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.article
                className="roadmaps-how-card"
                key={item.number}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: index * 0.1 }}
              >
                <div className="roadmaps-how-top">
                  <span>{item.number}</span>
                  <Icon size={23} />
                </div>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </motion.article>
            );
          })}
        </div>
      </section>

      {/* CTA */}
      <section className="roadmaps-final-cta">
        <div className="roadmaps-final-orb" aria-hidden="true" />
        <div className="roadmaps-final-content">
          <span className="roadmaps-section-kicker">YOUR NEXT CHAPTER STARTS HERE</span>
          <h2>Make your ambition actionable.</h2>
          <p>
            Choose a learning path today and take the first step towards a skill
            you can put to work.
          </p>
          <div className="roadmaps-final-actions">
            <a href="#roadmap-explorer" className="roadmaps-primary-btn">
              Find your roadmap <ArrowDown size={17} />
            </a>
            <Link to="/register" className="roadmaps-final-secondary">
              Create an account <ArrowRight size={16} />
            </Link>
          </div>
        </div>
        <div className="roadmaps-final-decoration" aria-hidden="true">E.</div>
      </section>

      {/* Roadmap details modal */}
      <AnimatePresence>
        {selectedRoadmap && (
          <motion.div
            className="roadmap-modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onMouseDown={(event) => {
              if (event.target === event.currentTarget) {
                setSelectedRoadmap(null);
              }
            }}
          >
            <motion.section
              className="roadmap-detail-modal"
              role="dialog"
              aria-modal="true"
              aria-labelledby="roadmap-modal-title"
              initial={{ opacity: 0, y: 24, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 18, scale: 0.98 }}
              transition={{ duration: 0.22 }}
            >
              <div className="roadmap-modal-header">
                <div>
                  <span className="roadmaps-section-kicker">ROADMAP OVERVIEW</span>
                  <h2 id="roadmap-modal-title">{selectedRoadmap.title}</h2>
                  <p>{selectedRoadmap.description}</p>
                </div>
                <button
                  type="button"
                  className="roadmap-modal-close"
                  aria-label="Close roadmap details"
                  onClick={() => setSelectedRoadmap(null)}
                >
                  <X size={20} />
                </button>
              </div>

              <div className="roadmap-modal-meta">
                <span><Clock3 size={16} /> {selectedRoadmap.duration}</span>
                <span><BookOpen size={16} /> {selectedRoadmap.hours}</span>
                <span><Target size={16} /> {selectedRoadmap.level}</span>
              </div>

              <h3 className="roadmap-modal-section-title">Your learning milestones</h3>

              <div className="roadmap-milestones">
                {selectedRoadmap.milestones.map((milestone, index) => (
                  <div className="roadmap-milestone" key={milestone.title}>
                    <div className="roadmap-milestone-marker">
                      <span>{String(index + 1).padStart(2, "0")}</span>
                      {index < selectedRoadmap.milestones.length - 1 && (
                        <i aria-hidden="true" />
                      )}
                    </div>
                    <div className="roadmap-milestone-content">
                      <div className="roadmap-milestone-heading">
                        <h4>{milestone.title}</h4>
                        <span>{milestone.duration}</span>
                      </div>
                      <div className="roadmap-milestone-skills">
                        {milestone.skills.map((skill) => (
                          <span key={skill}>{skill}</span>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="roadmap-modal-note">
                <Sparkles size={18} />
                <p>
                  <strong>Suggested learning order:</strong> complete each stage
                  before moving on to the next. Durations are estimates and can
                  vary with your background and weekly study time.
                </p>
              </div>

              <div className="roadmap-modal-actions">
                <button
                  type="button"
                  className="roadmap-modal-secondary"
                  onClick={() => setSelectedRoadmap(null)}
                >
                  Back to roadmaps
                </button>
                <Link
                  to="/register"
                  className="roadmaps-primary-btn"
                  onClick={() => setSelectedRoadmap(null)}
                >
                  Start your journey <ArrowRight size={16} />
                </Link>
              </div>
            </motion.section>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}

export default PublicRoadmapsPage;