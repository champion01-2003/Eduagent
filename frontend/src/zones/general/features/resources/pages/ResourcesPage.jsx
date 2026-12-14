
import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowDownRight,
  ArrowUpRight,
  Bookmark,
  BookOpen,
  Check,
  Code2,
  ExternalLink,
  FileText,
  Filter,
  GraduationCap,
  Layers3,
  PlayCircle,
  Search,
  Sparkles,
  X,
} from "lucide-react";
import { Link } from "react-router-dom";
import "./ResourcesPage.css";

const CATEGORIES = [
  "All Resources",
  "Web Development",
  "Programming",
  "AI & Machine Learning",
  "Databases",
  "Developer Tools",
];

const RESOURCES = [
  {
    id: 1,
    title: "MDN Web Docs",
    description:
      "Learn HTML, CSS, JavaScript, browser APIs, and modern web development through detailed guides.",
    category: "Web Development",
    type: "Documentation",
    level: "Beginner",
    time: "Self-paced",
    icon: Code2,
    accent: "blue",
    tags: ["HTML", "CSS", "JavaScript"],
    url: "https://developer.mozilla.org/",
    featured: true,
  },
  {
    id: 2,
    title: "React Documentation",
    description:
      "Understand components, props, state, hooks, and how to build interactive user interfaces.",
    category: "Web Development",
    type: "Documentation",
    level: "Intermediate",
    time: "Self-paced",
    icon: Layers3,
    accent: "cyan",
    tags: ["React", "Hooks", "Components"],
    url: "https://react.dev/learn",
    featured: true,
  },
  {
    id: 3,
    title: "Java Programming",
    description:
      "Explore Java fundamentals, object-oriented programming, collections, and core language concepts.",
    category: "Programming",
    type: "Learning Guide",
    level: "Beginner",
    time: "Self-paced",
    icon: BookOpen,
    accent: "orange",
    tags: ["Java", "OOP", "Collections"],
    url: "https://dev.java/learn/",
    featured: false,
  },
  {
    id: 4,
    title: "Python Tutorial",
    description:
      "Build a solid foundation in Python syntax, data structures, modules, and exception handling.",
    category: "Programming",
    type: "Documentation",
    level: "Beginner",
    time: "Self-paced",
    icon: FileText,
    accent: "gold",
    tags: ["Python", "Basics", "Practice"],
    url: "https://docs.python.org/3/tutorial/",
    featured: false,
  },
  {
    id: 5,
    title: "Machine Learning Specialization",
    description:
      "Start learning supervised learning, neural networks, and practical machine-learning workflows.",
    category: "AI & Machine Learning",
    type: "Course",
    level: "Intermediate",
    time: "Multi-week",
    icon: GraduationCap,
    accent: "violet",
    tags: ["ML", "Neural Networks", "AI"],
    url: "https://www.coursera.org/specializations/machine-learning-introduction",
    featured: true,
  },
  {
    id: 6,
    title: "FastAPI Documentation",
    description:
      "Learn to create Python APIs with request validation, automatic documentation, and async support.",
    category: "AI & Machine Learning",
    type: "Documentation",
    level: "Intermediate",
    time: "Self-paced",
    icon: Code2,
    accent: "green",
    tags: ["Python", "REST API", "Backend"],
    url: "https://fastapi.tiangolo.com/",
    featured: false,
  },
  {
    id: 7,
    title: "MongoDB University",
    description:
      "Learn document databases, querying, data modeling, and practical MongoDB development.",
    category: "Databases",
    type: "Course",
    level: "Beginner",
    time: "Self-paced",
    icon: Layers3,
    accent: "green",
    tags: ["MongoDB", "NoSQL", "Data Modeling"],
    url: "https://learn.mongodb.com/",
    featured: false,
  },
  {
    id: 8,
    title: "Git Reference",
    description:
      "Master version-control concepts, branching, commits, merging, and everyday Git commands.",
    category: "Developer Tools",
    type: "Reference",
    level: "Beginner",
    time: "Quick reference",
    icon: FileText,
    accent: "orange",
    tags: ["Git", "GitHub", "Version Control"],
    url: "https://git-scm.com/docs",
    featured: false,
  },
  {
    id: 9,
    title: "Node.js Learn",
    description:
      "Explore server-side JavaScript, asynchronous programming, modules, and building network applications.",
    category: "Web Development",
    type: "Learning Guide",
    level: "Intermediate",
    time: "Self-paced",
    icon: Code2,
    accent: "green",
    tags: ["Node.js", "JavaScript", "Backend"],
    url: "https://nodejs.org/en/learn",
    featured: false,
  },
  {
    id: 10,
    title: "freeCodeCamp",
    description:
      "Practice programming with structured lessons and hands-on coding projects across multiple topics.",
    category: "Developer Tools",
    type: "Interactive Practice",
    level: "Beginner",
    time: "Self-paced",
    icon: PlayCircle,
    accent: "violet",
    tags: ["Projects", "Practice", "Web"],
    url: "https://www.freecodecamp.org/learn/",
    featured: true,
  },
  {
    id: 11,
    title: "SQL Tutorial",
    description:
      "Build confidence with SQL queries, joins, filtering, aggregation, and relational database concepts.",
    category: "Databases",
    type: "Interactive Practice",
    level: "Beginner",
    time: "Self-paced",
    icon: FileText,
    accent: "blue",
    tags: ["SQL", "Queries", "Joins"],
    url: "https://sqlbolt.com/",
    featured: false,
  },
  {
    id: 12,
    title: "Hugging Face Learn",
    description:
      "Explore natural language processing, transformers, datasets, and modern open-source AI tools.",
    category: "AI & Machine Learning",
    type: "Learning Guide",
    level: "Advanced",
    time: "Self-paced",
    icon: Sparkles,
    accent: "gold",
    tags: ["Transformers", "NLP", "LLMs"],
    url: "https://huggingface.co/learn",
    featured: true,
  },
];

const TYPES = [
  "All Types",
  "Documentation",
  "Learning Guide",
  "Course",
  "Interactive Practice",
  "Reference",
];

const LEVELS = ["All Levels", "Beginner", "Intermediate", "Advanced"];

export default function ResourcesPage() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All Resources");
  const [type, setType] = useState("All Types");
  const [level, setLevel] = useState("All Levels");
  const [sort, setSort] = useState("recommended");
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [savedIds, setSavedIds] = useState([]);
  const [savedOnly, setSavedOnly] = useState(false);

  const filteredResources = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    const filtered = RESOURCES.filter((resource) => {
      const searchable = [
        resource.title,
        resource.description,
        resource.category,
        resource.type,
        resource.level,
        ...resource.tags,
      ]
        .join(" ")
        .toLowerCase();

      return (
        (!normalizedQuery || searchable.includes(normalizedQuery)) &&
        (category === "All Resources" || resource.category === category) &&
        (type === "All Types" || resource.type === type) &&
        (level === "All Levels" || resource.level === level) &&
        (!savedOnly || savedIds.includes(resource.id))
      );
    });

    if (sort === "title") {
      filtered.sort((a, b) => a.title.localeCompare(b.title));
    } else if (sort === "level") {
      const rank = { Beginner: 1, Intermediate: 2, Advanced: 3 };
      filtered.sort((a, b) => rank[a.level] - rank[b.level]);
    } else {
      filtered.sort(
        (a, b) => Number(b.featured) - Number(a.featured)
      );
    }

    return filtered;
  }, [query, category, type, level, sort, savedOnly, savedIds]);

  const toggleSaved = (id) => {
    setSavedIds((current) =>
      current.includes(id)
        ? current.filter((savedId) => savedId !== id)
        : [...current, id]
    );
  };

  const clearFilters = () => {
    setQuery("");
    setCategory("All Resources");
    setType("All Types");
    setLevel("All Levels");
    setSort("recommended");
    setSavedOnly(false);
  };

  return (
    <main className="resources-page">
      <section className="resources-hero">
        <div className="resources-hero-grid" aria-hidden="true" />

        <motion.div
          className="resources-hero-content"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65 }}
        >
          <span className="resources-eyebrow">
            <Sparkles size={15} />
            YOUR LEARNING LIBRARY
          </span>

          <h1>
            Find the right resource.
            <br />
            <span>Build the right skills.</span>
          </h1>

          <p>
            Discover trusted documentation, practical tutorials, courses,
            and developer tools to move forward on your learning journey.
          </p>

          <div className="resources-hero-actions">
            <a href="#resource-library" className="resources-primary-btn">
              Explore library <ArrowDownRight size={18} />
            </a>
            <Link to="/roadmaps" className="resources-secondary-btn">
              View learning roadmaps <ArrowUpRight size={17} />
            </Link>
          </div>

          <div className="resources-hero-proof">
            <span className="resources-proof-icon">
              <Check size={15} />
            </span>
            Curated external learning links
            <span className="resources-proof-divider" />
            Beginner to advanced
          </div>
        </motion.div>

        <motion.div
          className="resources-hero-visual"
          initial={{ opacity: 0, scale: 0.94, y: 18 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.15 }}
        >
          <div className="resources-visual-orbit orbit-a" />
          <div className="resources-visual-orbit orbit-b" />

          <div className="resources-stack-card stack-back">
            <div className="resources-stack-line wide" />
            <div className="resources-stack-line" />
            <div className="resources-stack-line short" />
          </div>

          <div className="resources-stack-card stack-front">
            <div className="resources-stack-top">
              <span className="resources-stack-symbol">
                <BookOpen size={21} />
              </span>
              <span className="resources-stack-label">LEARNING RESOURCE</span>
              <span className="resources-stack-status">CURATED</span>
            </div>
            <div className="resources-stack-title">
              Learn something
              <br />
              worth building.
            </div>
            <div className="resources-stack-tags">
              <span>Documentation</span>
              <span>Practice</span>
              <span>Projects</span>
            </div>
            <div className="resources-stack-bottom">
              <span>EDUAGENT LIBRARY</span>
              <ArrowUpRight size={18} />
            </div>
          </div>

          <div className="resources-float-card float-bookmark">
            <Bookmark size={17} />
            <span>
              <strong>Save your picks</strong>
              <small>Build a personal shortlist</small>
            </span>
          </div>

          <div className="resources-float-card float-learning">
            <span className="resources-float-check">
              <Check size={15} />
            </span>
            <span>
              <strong>Learn at your pace</strong>
              <small>Explore by skill level</small>
            </span>
          </div>
        </motion.div>
      </section>

      <section className="resources-stats" aria-label="Library overview">
        <div className="resources-stat">
          <span className="resources-stat-icon"><BookOpen size={19} /></span>
          <div><strong>{RESOURCES.length}+</strong><span>Learning resources</span></div>
        </div>
        <div className="resources-stat">
          <span className="resources-stat-icon"><Layers3 size={19} /></span>
          <div><strong>5</strong><span>Skill categories</span></div>
        </div>
        <div className="resources-stat">
          <span className="resources-stat-icon"><GraduationCap size={20} /></span>
          <div><strong>3</strong><span>Learning levels</span></div>
        </div>
        <div className="resources-stat">
          <span className="resources-stat-icon"><Bookmark size={19} /></span>
          <div><strong>{savedIds.length}</strong><span>Saved by you</span></div>
        </div>
      </section>

      <section
        className="resources-library section-container"
        id="resource-library"
      >
        <div className="resources-section-heading">
          <div>
            <span className="resources-section-kicker">THE RESOURCE HUB</span>
            <h2>Your next breakthrough <span>starts here.</span></h2>
            <p>
              Search the library, narrow down your options, and open a resource
              when you are ready to learn.
            </p>
          </div>
          <button
            className={`resources-saved-toggle ${savedOnly ? "is-active" : ""}`}
            type="button"
            onClick={() => setSavedOnly((current) => !current)}
          >
            <Bookmark size={17} />
            Saved resources
            <span>{savedIds.length}</span>
          </button>
        </div>

        <div className="resources-toolbar">
          <label className="resources-search">
            <Search size={19} />
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search Java, React, AI, databases..."
              aria-label="Search learning resources"
            />
            {query && (
              <button type="button" onClick={() => setQuery("")} aria-label="Clear search">
                <X size={16} />
              </button>
            )}
          </label>

          <button
            className={`resources-filter-toggle ${filtersOpen ? "is-active" : ""}`}
            type="button"
            onClick={() => setFiltersOpen((current) => !current)}
            aria-expanded={filtersOpen}
          >
            <Filter size={17} />
            Filters
          </button>

          <label className="resources-sort">
            <span>Sort by</span>
            <select value={sort} onChange={(event) => setSort(event.target.value)}>
              <option value="recommended">Recommended</option>
              <option value="title">Name A–Z</option>
              <option value="level">Beginner first</option>
            </select>
          </label>
        </div>

        <div className="resources-category-list" aria-label="Resource categories">
          {CATEGORIES.map((item) => (
            <button
              type="button"
              key={item}
              className={`resources-category-chip ${category === item ? "is-active" : ""}`}
              onClick={() => setCategory(item)}
            >
              {item}
            </button>
          ))}
        </div>

        <AnimatePresence initial={false}>
          {filtersOpen && (
            <motion.div
              className="resources-advanced-filters"
              initial={{ opacity: 0, height: 0, y: -6 }}
              animate={{ opacity: 1, height: "auto", y: 0 }}
              exit={{ opacity: 0, height: 0, y: -6 }}
              transition={{ duration: 0.22 }}
            >
              <label>
                <span>Resource type</span>
                <select value={type} onChange={(event) => setType(event.target.value)}>
                  {TYPES.map((item) => <option key={item}>{item}</option>)}
                </select>
              </label>
              <label>
                <span>Difficulty level</span>
                <select value={level} onChange={(event) => setLevel(event.target.value)}>
                  {LEVELS.map((item) => <option key={item}>{item}</option>)}
                </select>
              </label>
              <button type="button" onClick={clearFilters}>
                Reset all filters
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="resources-results-row">
          <p>
            Showing <strong>{filteredResources.length}</strong> of {RESOURCES.length} resources
          </p>
          {(query || category !== "All Resources" || type !== "All Types" ||
            level !== "All Levels" || savedOnly) && (
            <button type="button" onClick={clearFilters}>Clear selection <X size={14} /></button>
          )}
        </div>

        <motion.div layout className="resources-card-grid">
          <AnimatePresence mode="popLayout">
            {filteredResources.map((resource, index) => {
              const Icon = resource.icon;
              const isSaved = savedIds.includes(resource.id);

              return (
                <motion.article
                  layout
                  key={resource.id}
                  className={`resource-card accent-${resource.accent}`}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.28, delay: Math.min(index * 0.035, 0.2) }}
                >
                  <div className="resource-card-top">
                    <span className="resource-card-icon"><Icon size={23} /></span>
                    <div className="resource-card-top-right">
                      {resource.featured && <span className="resource-featured">Recommended</span>}
                      <button
                        className={`resource-bookmark ${isSaved ? "is-saved" : ""}`}
                        type="button"
                        onClick={() => toggleSaved(resource.id)}
                        aria-label={isSaved ? `Remove ${resource.title} from saved resources` : `Save ${resource.title}`}
                        title={isSaved ? "Remove bookmark" : "Save resource"}
                      >
                        <Bookmark size={18} fill={isSaved ? "currentColor" : "none"} />
                      </button>
                    </div>
                  </div>

                  <div className="resource-card-category">{resource.category}</div>
                  <h3>{resource.title}</h3>
                  <p className="resource-card-description">{resource.description}</p>

                  <div className="resource-card-tags">
                    {resource.tags.map((tag) => <span key={tag}>{tag}</span>)}
                  </div>

                  <div className="resource-card-meta">
                    <span>{resource.type}</span>
                    <span className={`resource-level level-${resource.level.toLowerCase()}`}>
                      {resource.level}
                    </span>
                  </div>

                  <div className="resource-card-footer">
                    <span className="resource-time">{resource.time}</span>
                    <a
                      href={resource.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="resource-open-link"
                    >
                      Open resource <ExternalLink size={15} />
                    </a>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {filteredResources.length === 0 && (
          <motion.div
            className="resources-empty-state"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <span><Search size={25} /></span>
            <h3>No matching resources found</h3>
            <p>Try another keyword or reset your filters to explore the full library.</p>
            <button type="button" onClick={clearFilters}>Reset resource library</button>
          </motion.div>
        )}

        <p className="resources-disclaimer">
          Resources open on external websites. Their content, availability, and
          terms are managed by their respective publishers.
        </p>
      </section>

      <section className="resources-bottom-cta">
        <div className="resources-cta-glow" />
        <div className="resources-cta-content">
          <span className="resources-section-kicker">MAKE LEARNING INTENTIONAL</span>
          <h2>Resources are the start. <span>Your roadmap is the plan.</span></h2>
          <p>
            Connect what you learn with a structured path, clear milestones,
            and the skills you want to develop next.
          </p>
          <div className="resources-cta-actions">
            <Link to="/roadmaps" className="resources-primary-btn">
              Explore roadmaps <ArrowUpRight size={17} />
            </Link>
            <Link to="/register" className="resources-cta-text-link">
              Create your learning account <ArrowUpRight size={16} />
            </Link>
          </div>
        </div>
        <div className="resources-cta-decoration" aria-hidden="true">
          <div><BookOpen size={26} /></div>
          <span />
          <div><GraduationCap size={26} /></div>
          <span />
          <div><Sparkles size={25} /></div>
        </div>
      </section>
    </main>
  );
}
