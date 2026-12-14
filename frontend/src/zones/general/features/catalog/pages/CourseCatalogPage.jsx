
import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  BrainCircuit,
  Check,
  Code2,
  Clock3,
  Filter,
  GraduationCap,
  Search,
  SlidersHorizontal,
  Sparkles,
  Star,
  X,
} from "lucide-react";
import "./CourseCatalogPage.css";

const courses = [
  {
    id: 1,
    title: "Modern Frontend Development",
    category: "Web Development",
    level: "Beginner",
    description:
      "Build responsive interfaces with HTML, CSS, JavaScript, and React fundamentals.",
    duration: "8 weeks",
    lessons: 32,
    skills: ["HTML & CSS", "JavaScript", "React"],
    icon: Code2,
    accent: "course-purple",
    featured: true,
  },
  {
    id: 2,
    title: "Java DSA Foundations",
    category: "Programming",
    level: "Intermediate",
    description:
      "Learn data structures, algorithmic thinking, and efficient problem-solving patterns.",
    duration: "10 weeks",
    lessons: 40,
    skills: ["Java", "DSA", "Problem solving"],
    icon: BrainCircuit,
    accent: "course-gold",
    featured: true,
  },
  {
    id: 3,
    title: "AI & Machine Learning Essentials",
    category: "Artificial Intelligence",
    level: "Beginner",
    description:
      "Explore Python, machine learning concepts, and the foundations of intelligent systems.",
    duration: "9 weeks",
    lessons: 36,
    skills: ["Python", "ML", "AI"],
    icon: BrainCircuit,
    accent: "course-teal",
    featured: true,
  },
  {
    id: 4,
    title: "Backend API Development",
    category: "Web Development",
    level: "Intermediate",
    description:
      "Understand REST APIs, server-side application design, and data persistence.",
    duration: "7 weeks",
    lessons: 28,
    skills: ["Node.js", "REST APIs", "Databases"],
    icon: Code2,
    accent: "course-blue",
    featured: false,
  },
  {
    id: 5,
    title: "SQL & Database Design",
    category: "Data & Databases",
    level: "Beginner",
    description:
      "Practice relational data modeling, queries, joins, and database fundamentals.",
    duration: "4 weeks",
    lessons: 18,
    skills: ["SQL", "Schema design", "Queries"],
    icon: BookOpen,
    accent: "course-rose",
    featured: false,
  },
  {
    id: 6,
    title: "Generative AI Fundamentals",
    category: "Artificial Intelligence",
    level: "Intermediate",
    description:
      "Learn the fundamentals of language models, prompting, and AI application workflows.",
    duration: "6 weeks",
    lessons: 24,
    skills: ["LLMs", "Prompting", "AI apps"],
    icon: Sparkles,
    accent: "course-gold",
    featured: false,
  },
  {
    id: 7,
    title: "Git & Collaborative Development",
    category: "Programming",
    level: "Beginner",
    description:
      "Build confidence with version control, branching, pull requests, and team workflows.",
    duration: "2 weeks",
    lessons: 10,
    skills: ["Git", "GitHub", "Teamwork"],
    icon: GraduationCap,
    accent: "course-teal",
    featured: false,
  },
  {
    id: 8,
    title: "Data Analysis with Python",
    category: "Data & Databases",
    level: "Intermediate",
    description:
      "Explore data cleaning, analysis, and visualization using Python-based tools.",
    duration: "6 weeks",
    lessons: 25,
    skills: ["Python", "Pandas", "Visualization"],
    icon: BrainCircuit,
    accent: "course-blue",
    featured: false,
  },
];

const categories = [
  "All topics",
  "Web Development",
  "Programming",
  "Artificial Intelligence",
  "Data & Databases",
];

const levels = ["All levels", "Beginner", "Intermediate", "Advanced"];

export default function CourseCatalogPage() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All topics");
  const [level, setLevel] = useState("All levels");
  const [sort, setSort] = useState("featured");
  const [filtersOpen, setFiltersOpen] = useState(false);

  const filteredCourses = useMemo(() => {
    const query = search.trim().toLowerCase();

    const results = courses.filter((course) => {
      const matchesSearch =
        !query ||
        course.title.toLowerCase().includes(query) ||
        course.description.toLowerCase().includes(query) ||
        course.skills.some((skill) => skill.toLowerCase().includes(query));

      const matchesCategory =
        category === "All topics" || course.category === category;

      const matchesLevel =
        level === "All levels" || course.level === level;

      return matchesSearch && matchesCategory && matchesLevel;
    });

    if (sort === "title") {
      results.sort((a, b) => a.title.localeCompare(b.title));
    } else if (sort === "duration") {
      results.sort((a, b) => a.lessons - b.lessons);
    } else if (sort === "featured") {
      results.sort((a, b) => Number(b.featured) - Number(a.featured));
    }

    return results;
  }, [search, category, level, sort]);

  const clearFilters = () => {
    setSearch("");
    setCategory("All topics");
    setLevel("All levels");
    setSort("featured");
  };

  return (
    <main className="catalog-page">
      <section className="catalog-hero">
        <div className="catalog-hero-glow" />
        <div className="catalog-container catalog-hero-inner">
          <motion.div
            className="catalog-hero-copy"
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="catalog-eyebrow">
              <Sparkles size={15} />
              YOUR LEARNING LIBRARY
            </span>

            <h1>
              Find your next
              <br />
              <span>breakthrough.</span>
            </h1>

            <p>
              Explore skills, discover new interests, and find a learning
              direction that fits your goals.
            </p>

            <div className="catalog-hero-points">
              <span><Check size={15} /> Structured topics</span>
              <span><Check size={15} /> Skill-focused learning</span>
              <span><Check size={15} /> Learn at your pace</span>
            </div>
          </motion.div>

          <motion.div
            className="catalog-hero-art"
            initial={{ opacity: 0, scale: 0.92, rotate: 2 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 0.7, delay: 0.12 }}
          >
            <div className="catalog-art-orbit catalog-art-orbit-one" />
            <div className="catalog-art-orbit catalog-art-orbit-two" />

            <div className="catalog-art-main">
              <span className="catalog-art-sparkle"><Sparkles size={23} /></span>
              <GraduationCap size={78} strokeWidth={1.15} />
              <span className="catalog-art-caption">A world of skills</span>
            </div>

            <motion.div
              className="catalog-art-float catalog-art-float-top"
              animate={{ y: [0, -7, 0] }}
              transition={{ duration: 3.5, repeat: Infinity }}
            >
              <BrainCircuit size={18} />
              <span>AI-powered learning</span>
            </motion.div>

            <motion.div
              className="catalog-art-float catalog-art-float-bottom"
              animate={{ y: [0, 7, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
            >
              <BookOpen size={18} />
              <span>Learn something new</span>
            </motion.div>
          </motion.div>
        </div>
      </section>

      <section className="catalog-content" id="course-results">
        <div className="catalog-container">
          <div className="catalog-section-heading">
            <div>
              <span className="section-eyebrow">EXPLORE & DISCOVER</span>
              <h2>Courses for your next step.</h2>
              <p>Find a topic, choose your level, and start exploring.</p>
            </div>

            <div className="catalog-count">
              <BookOpen size={17} />
              <strong>{filteredCourses.length}</strong>
              <span>{filteredCourses.length === 1 ? "course" : "courses"}</span>
            </div>
          </div>

          <div className="catalog-toolbar">
            <label className="catalog-search">
              <Search size={19} />
              <input
                type="search"
                placeholder="Search skills, courses, or topics..."
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                aria-label="Search courses"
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
            </label>

            <button
              type="button"
              className={`catalog-filter-toggle ${filtersOpen ? "is-active" : ""}`}
              onClick={() => setFiltersOpen((open) => !open)}
              aria-expanded={filtersOpen}
            >
              <SlidersHorizontal size={17} />
              Filters
              <Filter size={14} />
            </button>

            <label className="catalog-sort">
              <span>Sort by</span>
              <select value={sort} onChange={(event) => setSort(event.target.value)}>
                <option value="featured">Featured</option>
                <option value="title">Course name</option>
                <option value="duration">Shortest first</option>
              </select>
            </label>
          </div>

          {filtersOpen && (
            <motion.div
              className="catalog-filter-panel"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
            >
              <label>
                <span>Topic</span>
                <select
                  value={category}
                  onChange={(event) => setCategory(event.target.value)}
                >
                  {categories.map((item) => (
                    <option key={item} value={item}>{item}</option>
                  ))}
                </select>
              </label>

              <label>
                <span>Difficulty</span>
                <select
                  value={level}
                  onChange={(event) => setLevel(event.target.value)}
                >
                  {levels.map((item) => (
                    <option key={item} value={item}>{item}</option>
                  ))}
                </select>
              </label>

              <button
                type="button"
                className="catalog-clear-button"
                onClick={clearFilters}
              >
                Clear all filters
              </button>
            </motion.div>
          )}

          <div className="catalog-category-chips" aria-label="Filter by topic">
            {categories.map((item) => (
              <button
                key={item}
                type="button"
                className={category === item ? "is-selected" : ""}
                onClick={() => setCategory(item)}
                aria-pressed={category === item}
              >
                {item}
              </button>
            ))}
          </div>

          {filteredCourses.length > 0 ? (
            <motion.div layout className="catalog-course-grid">
              {filteredCourses.map((course, index) => {
                const Icon = course.icon;

                return (
                  <motion.article
                    layout
                    key={course.id}
                    className="catalog-course-card"
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.35, delay: index * 0.035 }}
                  >
                    <div className={`catalog-course-art ${course.accent}`}>
                      <span className="catalog-course-icon"><Icon size={30} /></span>
                      <span className="catalog-course-art-number">
                        {String(course.id).padStart(2, "0")}
                      </span>
                      {course.featured && (
                        <span className="catalog-featured-label">
                          <Sparkles size={12} /> Featured
                        </span>
                      )}
                    </div>

                    <div className="catalog-course-body">
                      <div className="catalog-course-meta">
                        <span>{course.category}</span>
                        <span className="catalog-level">{course.level}</span>
                      </div>

                      <h3>{course.title}</h3>
                      <p>{course.description}</p>

                      <div className="catalog-skill-tags">
                        {course.skills.map((skill) => (
                          <span key={skill}>{skill}</span>
                        ))}
                      </div>

                      <div className="catalog-course-info">
                        <span><Clock3 size={15} /> {course.duration}</span>
                        <span><BookOpen size={15} /> {course.lessons} lessons</span>
                      </div>

                      <Link
                        to="/register"
                        className="catalog-course-link"
                        aria-label={`Start learning ${course.title}`}
                      >
                        Explore course <ArrowUpRight size={17} />
                      </Link>
                    </div>
                  </motion.article>
                );
              })}
            </motion.div>
          ) : (
            <div className="catalog-empty-state">
              <span><Search size={27} /></span>
              <h3>No courses found</h3>
              <p>Try another keyword or clear your filters to explore all topics.</p>
              <button type="button" onClick={clearFilters}>Reset search and filters</button>
            </div>
          )}

          <div className="catalog-bottom-cta">
            <div className="catalog-bottom-icon"><GraduationCap size={25} /></div>
            <div>
              <h3>Not sure where to begin?</h3>
              <p>Explore a roadmap to help you decide what to learn next.</p>
            </div>
            <Link to="/roadmaps">
              Find your direction <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
