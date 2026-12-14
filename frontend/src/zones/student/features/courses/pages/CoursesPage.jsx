
import { useEffect, useMemo, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Search,
  BookOpen,
  Clock3,
  Star,
  ArrowRight,
  Play,
  SlidersHorizontal,
  Code2,
  BrainCircuit,
  Database,
  Globe,
  Layers3,
  Sparkles,
  GraduationCap,
  CheckCircle2,
  X,
} from "lucide-react";
import { apiRequest } from "../../../../../shared/api";
import { useAuth } from "../../../../../shared/hooks/useAuth";

const demoCourses = [
  {
    id: "java-dsa",
    title: "Java & Data Structures",
    subtitle: "Build strong programming fundamentals",
    category: "Programming",
    level: "Beginner",
    duration: "8 weeks",
    lessons: 42,
    rating: 4.9,
    students: "2.4k",
    progress: 68,
    instructor: "EduAgent Learning Team",
    icon: Code2,
    accent: "#B9A36A",
    gradient: "linear-gradient(135deg, #202741, #414D6C)",
    tags: ["Java", "DSA", "Problem Solving"],
    description:
      "Learn Java fundamentals, object-oriented programming, essential data structures, algorithms, and problem-solving techniques.",
    featured: true,
  },
  {
    id: "fullstack",
    title: "Full Stack Web Development",
    subtitle: "Create modern, responsive web applications",
    category: "Web Development",
    level: "Intermediate",
    duration: "10 weeks",
    lessons: 56,
    rating: 4.8,
    students: "1.8k",
    progress: 32,
    instructor: "EduAgent Learning Team",
    icon: Globe,
    accent: "#71AFA5",
    gradient: "linear-gradient(135deg, #173C40, #34756D)",
    tags: ["React", "Node.js", "MongoDB"],
    description:
      "Explore frontend development, REST APIs, backend fundamentals, databases, authentication, and full-stack project development.",
    featured: true,
  },
  {
    id: "agentic-ai",
    title: "Agentic AI & LLMs",
    subtitle: "Understand intelligent AI-powered workflows",
    category: "Artificial Intelligence",
    level: "Advanced",
    duration: "6 weeks",
    lessons: 35,
    rating: 5.0,
    students: "980",
    progress: 12,
    instructor: "EduAgent Learning Team",
    icon: BrainCircuit,
    accent: "#9B91D5",
    gradient: "linear-gradient(135deg, #302746, #615184)",
    tags: ["LLMs", "AI Agents", "RAG"],
    description:
      "Explore large language models, tool calling, agent workflows, retrieval-augmented generation, and AI application architecture.",
    featured: true,
  },
  {
    id: "sql",
    title: "SQL & Database Design",
    subtitle: "Query, model, and manage data confidently",
    category: "Databases",
    level: "Beginner",
    duration: "4 weeks",
    lessons: 28,
    rating: 4.7,
    students: "1.2k",
    progress: 0,
    instructor: "EduAgent Learning Team",
    icon: Database,
    accent: "#D69B77",
    gradient: "linear-gradient(135deg, #4A332D, #80594B)",
    tags: ["SQL", "MySQL", "Database Design"],
    description:
      "Learn relational database concepts, SQL queries, joins, normalization, constraints, and practical database design.",
    featured: false,
  },
  {
    id: "python",
    title: "Python Programming",
    subtitle: "Start coding with a versatile language",
    category: "Programming",
    level: "Beginner",
    duration: "5 weeks",
    lessons: 32,
    rating: 4.8,
    students: "2.1k",
    progress: 0,
    instructor: "EduAgent Learning Team",
    icon: Code2,
    accent: "#79A5CF",
    gradient: "linear-gradient(135deg, #20364C, #365B79)",
    tags: ["Python", "Functions", "OOP"],
    description:
      "Get comfortable with Python syntax, collections, functions, object-oriented programming, file handling, and practical exercises.",
    featured: false,
  },
  {
    id: "software-engineering",
    title: "Software Engineering",
    subtitle: "Turn ideas into maintainable software",
    category: "Computer Science",
    level: "Intermediate",
    duration: "5 weeks",
    lessons: 30,
    rating: 4.6,
    students: "760",
    progress: 0,
    instructor: "EduAgent Learning Team",
    icon: Layers3,
    accent: "#C49BAE",
    gradient: "linear-gradient(135deg, #49303F, #795269)",
    tags: ["SDLC", "Design Patterns", "Testing"],
    description:
      "Understand software development life cycles, requirements, architecture, design principles, testing, and maintenance.",
    featured: false,
  },
];

const categories = [
  "All Courses",
  "Programming",
  "Web Development",
  "Artificial Intelligence",
  "Databases",
  "Computer Science",
];

const levels = ["All Levels", "Beginner", "Intermediate", "Advanced"];

const surface = {
  background: "var(--surface)",
  border: "1px solid var(--border)",
  borderRadius: 18,
};

function CourseCard({ course, index, onOpen }) {
  const Icon = course.icon;

  return (
    <motion.article
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay: index * 0.055 }}
      whileHover={{ y: -5 }}
      style={{
        ...surface,
        overflow: "hidden",
        minWidth: 0,
        display: "flex",
        flexDirection: "column",
      }}
    >
      <div
        style={{
          background: course.gradient,
          minHeight: 150,
          padding: 20,
          position: "relative",
          overflow: "hidden",
          color: "#fff",
        }}
      >
        <div
          style={{
            position: "absolute",
            width: 150,
            height: 150,
            borderRadius: "50%",
            border: "1px solid rgba(255,255,255,.12)",
            right: -35,
            top: -50,
          }}
        />
        <div
          style={{
            position: "absolute",
            width: 100,
            height: 100,
            borderRadius: "50%",
            border: "1px solid rgba(255,255,255,.12)",
            right: 5,
            top: 10,
          }}
        />

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            position: "relative",
            zIndex: 1,
          }}
        >
          <span
            style={{
              padding: "6px 10px",
              borderRadius: 30,
              fontSize: 11,
              background: "rgba(255,255,255,.13)",
              border: "1px solid rgba(255,255,255,.16)",
            }}
          >
            {course.category}
          </span>

          {course.featured && (
            <span
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 4,
                fontSize: 11,
                color: "#F0DFAE",
              }}
            >
              <Sparkles size={13} /> Featured
            </span>
          )}
        </div>

        <div
          style={{
            position: "relative",
            zIndex: 1,
            marginTop: 22,
            display: "flex",
            alignItems: "center",
            gap: 12,
          }}
        >
          <div
            style={{
              width: 48,
              height: 48,
              display: "grid",
              placeItems: "center",
              borderRadius: 15,
              background: `${course.accent}24`,
              border: `1px solid ${course.accent}80`,
              color: course.accent,
            }}
          >
            <Icon size={25} />
          </div>

          <div>
            <div style={{ fontSize: 11, color: "rgba(255,255,255,.65)" }}>
              LEARNING PATH
            </div>
            <div style={{ fontWeight: 650, fontSize: 14, marginTop: 4 }}>
              {course.level} level
            </div>
          </div>
        </div>
      </div>

      <div
        style={{
          padding: 19,
          display: "flex",
          flexDirection: "column",
          flex: 1,
        }}
      >
        <h3
          style={{
            color: "var(--text)",
            fontSize: 17,
            fontWeight: 700,
            lineHeight: 1.4,
            margin: 0,
          }}
        >
          {course.title}
        </h3>

        <p
          style={{
            color: "var(--muted)",
            fontSize: 13,
            lineHeight: 1.65,
            margin: "8px 0 15px",
            minHeight: 42,
          }}
        >
          {course.subtitle}
        </p>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            flexWrap: "wrap",
            gap: 13,
            color: "var(--muted)",
            fontSize: 12,
            paddingBottom: 16,
            borderBottom: "1px solid var(--border)",
          }}
        >
          <span style={{ display: "flex", alignItems: "center", gap: 5 }}>
            <BookOpen size={14} /> {course.lessons} lessons
          </span>
          <span style={{ display: "flex", alignItems: "center", gap: 5 }}>
            <Clock3 size={14} /> {course.duration}
          </span>
          <span
            style={{
              display: "flex",
              alignItems: "center",
              gap: 4,
              color: "var(--brass)",
            }}
          >
            <Star size={13} fill="currentColor" /> {course.rating.toFixed(1)}
          </span>
        </div>

        <div style={{ marginTop: 16 }}>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              gap: 10,
              fontSize: 12,
              marginBottom: 8,
            }}
          >
            <span style={{ color: "var(--muted)" }}>
              {course.progress > 0 ? "Your progress" : "Start learning"}
            </span>
            <span style={{ color: "var(--text)", fontWeight: 700 }}>
              {course.progress}%
            </span>
          </div>

          <div
            style={{
              height: 5,
              borderRadius: 20,
              background: "var(--surface-soft)",
              overflow: "hidden",
            }}
          >
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${course.progress}%` }}
              transition={{ duration: 0.7, delay: index * 0.05 }}
              style={{
                height: "100%",
                background: course.accent,
                borderRadius: 20,
              }}
            />
          </div>
        </div>

        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: 6,
            margin: "16px 0 19px",
          }}
        >
          {course.tags.map((tag) => (
            <span
              key={tag}
              style={{
                fontSize: 10,
                padding: "5px 8px",
                borderRadius: 6,
                color: "var(--muted)",
                background: "var(--surface-soft)",
              }}
            >
              {tag}
            </span>
          ))}
        </div>

        <button
          onClick={() => onOpen(course)}
          style={{
            marginTop: "auto",
            width: "100%",
            border: "1px solid var(--border)",
            background: "var(--surface-soft)",
            color: "var(--text)",
            padding: "11px 14px",
            borderRadius: 10,
            fontSize: 13,
            fontWeight: 650,
            cursor: "pointer",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            gap: 8,
          }}
        >
          {course.progress > 0 ? (
            <>
              <Play size={15} /> Continue learning
            </>
          ) : (
            <>
              Explore course <ArrowRight size={15} />
            </>
          )}
        </button>
      </div>
    </motion.article>
  );
}

export default function CoursesPage() {
  const navigate = useNavigate();
  const { token } = useAuth();
  const [searchParams, setSearchParams] = useSearchParams();

  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState(searchParams.get("search") || "");
  const [activeCategory, setActiveCategory] = useState("All Courses");
  const [activeLevel, setActiveLevel] = useState("All Levels");
  const [sortBy, setSortBy] = useState("recommended");
  const [showFilters, setShowFilters] = useState(false);

  useEffect(() => {
    let active = true;
    apiRequest("/learning/courses", { token })
      .then((items) => {
        if (!active) return;
        setCourses(items.map((course) => ({
          ...demoCourses.find((demo) => demo.id === course.id),
          ...course,
          icon: demoCourses.find((demo) => demo.id === course.id)?.icon || BookOpen,
        })));
        setError("");
      })
      .catch((requestError) => {
        if (active) setError(requestError.message);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [token]);

  const filteredCourses = useMemo(() => {
    const query = search.trim().toLowerCase();

    const result = courses.filter((course) => {
      const matchesSearch =
        !query ||
        [
          course.title,
          course.subtitle,
          course.category,
          course.level,
          course.description,
          ...course.tags,
        ]
          .join(" ")
          .toLowerCase()
          .includes(query);

      const matchesCategory =
        activeCategory === "All Courses" ||
        course.category === activeCategory;

      const matchesLevel =
        activeLevel === "All Levels" || course.level === activeLevel;

      return matchesSearch && matchesCategory && matchesLevel;
    });

    if (sortBy === "rating") {
      result.sort((a, b) => b.rating - a.rating);
    } else if (sortBy === "duration") {
      result.sort((a, b) => parseInt(a.duration) - parseInt(b.duration));
    } else if (sortBy === "progress") {
      result.sort((a, b) => b.progress - a.progress);
    }

    return result;
  }, [courses, search, activeCategory, activeLevel, sortBy]);

  const inProgressCount = courses.filter(
    (course) => course.progress > 0 && course.progress < 100
  ).length;

  const completedCount = courses.filter(
    (course) => course.progress === 100
  ).length;

  function updateSearch(value) {
    setSearch(value);
    const nextParams = new URLSearchParams(searchParams);

    if (value.trim()) {
      nextParams.set("search", value);
    } else {
      nextParams.delete("search");
    }

    setSearchParams(nextParams, { replace: true });
  }

  function clearFilters() {
    setSearch("");
    setActiveCategory("All Courses");
    setActiveLevel("All Levels");
    setSortBy("recommended");
    setSearchParams({}, { replace: true });
  }

  function openCourse(course) {
    navigate(`/student/courses/${course.id}`);
  }

  const hasFilters =
    search.trim() !== "" ||
    activeCategory !== "All Courses" ||
    activeLevel !== "All Levels";

  return (
    <div
      style={{
        color: "var(--text)",
        padding: "clamp(18px, 3vw, 32px)",
        maxWidth: 1600,
        margin: "0 auto",
      }}
    >
      {/* Page heading */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-start",
          gap: 20,
          flexWrap: "wrap",
          marginBottom: 27,
        }}
      >
        <div>
          <div
            style={{
              color: "var(--brass)",
              fontSize: 11,
              fontWeight: 750,
              letterSpacing: 2,
              marginBottom: 10,
            }}
          >
            YOUR LEARNING SPACE
          </div>
          <h1
            style={{
              fontSize: "clamp(26px, 3vw, 34px)",
              fontWeight: 750,
              letterSpacing: "-1px",
              margin: 0,
            }}
          >
            Explore courses
          </h1>
          <p
            style={{
              color: "var(--muted)",
              fontSize: 14,
              lineHeight: 1.7,
              marginTop: 9,
              maxWidth: 600,
            }}
          >
            Build practical skills, discover new interests, and keep moving
            toward your learning goals.
          </p>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 9,
            padding: "11px 14px",
            border: "1px solid var(--border)",
            borderRadius: 12,
            background: "var(--surface)",
            fontSize: 12,
            color: "var(--muted)",
          }}
        >
          <GraduationCap size={18} color="var(--brass)" />
          <span>
            <strong style={{ color: "var(--text)" }}>
              {courses.length} courses
            </strong>{" "}
            available
          </span>
        </div>
      </motion.div>

      {/* Overview cards */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 190px), 1fr))",
          gap: 14,
          marginBottom: 28,
        }}
      >
        {[
          {
            label: "Available courses",
            value: courses.length,
            helper: "Across multiple disciplines",
            icon: BookOpen,
          },
          {
            label: "In progress",
            value: inProgressCount,
            helper: "Keep your momentum going",
            icon: Play,
          },
          {
            label: "Completed",
            value: completedCount,
            helper: "Celebrate your progress",
            icon: CheckCircle2,
          },
        ].map((item, index) => {
          const Icon = item.icon;

          return (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.07 }}
              style={{
                ...surface,
                padding: 19,
                display: "flex",
                alignItems: "center",
                gap: 14,
              }}
            >
              <div
                style={{
                  width: 44,
                  height: 44,
                  flexShrink: 0,
                  display: "grid",
                  placeItems: "center",
                  borderRadius: 13,
                  color: "var(--brass)",
                  background: "var(--surface-soft)",
                }}
              >
                <Icon size={20} />
              </div>
              <div>
                <div style={{ fontSize: 25, fontWeight: 750 }}>
                  {item.value}
                </div>
                <div style={{ fontSize: 12, fontWeight: 650 }}>
                  {item.label}
                </div>
                <div
                  style={{
                    fontSize: 10,
                    color: "var(--muted)",
                    marginTop: 5,
                  }}
                >
                  {item.helper}
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Search and sort */}
      <div
        style={{
          ...surface,
          padding: 15,
          marginBottom: 18,
          display: "flex",
          alignItems: "center",
          gap: 11,
          flexWrap: "wrap",
        }}
      >
        <div
          style={{
            flex: "1 1 260px",
            minWidth: 0,
            display: "flex",
            alignItems: "center",
            gap: 10,
            padding: "0 13px",
            borderRadius: 10,
            border: "1px solid var(--border)",
            background: "var(--surface-soft)",
          }}
        >
          <Search size={17} color="var(--muted)" />
          <input
            value={search}
            onChange={(event) => updateSearch(event.target.value)}
            placeholder="Search courses, topics, or skills..."
            aria-label="Search courses"
            style={{
              flex: 1,
              minWidth: 0,
              padding: "12px 0",
              border: "none",
              outline: "none",
              background: "transparent",
              color: "var(--text)",
              fontSize: 13,
            }}
          />
          {search && (
            <button
              onClick={() => updateSearch("")}
              aria-label="Clear search"
              style={{
                border: 0,
                background: "transparent",
                color: "var(--muted)",
                cursor: "pointer",
                display: "grid",
                placeItems: "center",
              }}
            >
              <X size={15} />
            </button>
          )}
        </div>

        <button
          onClick={() => setShowFilters((value) => !value)}
          style={{
            padding: "11px 13px",
            borderRadius: 10,
            border: "1px solid var(--border)",
            background: showFilters
              ? "var(--surface-soft)"
              : "var(--surface)",
            color: "var(--text)",
            display: "flex",
            alignItems: "center",
            gap: 8,
            cursor: "pointer",
            fontSize: 12,
            fontWeight: 600,
          }}
        >
          <SlidersHorizontal size={15} />
          Filters
        </button>

        <select
          value={sortBy}
          onChange={(event) => setSortBy(event.target.value)}
          aria-label="Sort courses"
          style={{
            padding: "11px 12px",
            borderRadius: 10,
            border: "1px solid var(--border)",
            background: "var(--surface)",
            color: "var(--text)",
            fontSize: 12,
            outline: "none",
            maxWidth: "100%",
          }}
        >
          <option value="recommended">Recommended</option>
          <option value="rating">Highest rated</option>
          <option value="duration">Shortest duration</option>
          <option value="progress">My progress</option>
        </select>
      </div>

      {/* Expandable filters */}
      {showFilters && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          style={{
            ...surface,
            padding: 18,
            marginBottom: 22,
            overflow: "hidden",
          }}
        >
          <div
            style={{
              display: "flex",
              gap: 24,
              flexWrap: "wrap",
            }}
          >
            <div style={{ flex: "1 1 220px" }}>
              <label
                style={{
                  display: "block",
                  fontSize: 12,
                  fontWeight: 700,
                  marginBottom: 10,
                }}
              >
                Difficulty level
              </label>
              <div style={{ display: "flex", gap: 7, flexWrap: "wrap" }}>
                {levels.map((level) => (
                  <button
                    key={level}
                    onClick={() => setActiveLevel(level)}
                    style={{
                      padding: "8px 11px",
                      borderRadius: 8,
                      border: "1px solid var(--border)",
                      background:
                        activeLevel === level
                          ? "var(--brass)"
                          : "var(--surface-soft)",
                      color:
                        activeLevel === level ? "#202238" : "var(--text)",
                      cursor: "pointer",
                      fontSize: 11,
                      fontWeight: 650,
                    }}
                  >
                    {level}
                  </button>
                ))}
              </div>
            </div>

            <div style={{ flex: "1 1 220px" }}>
              <label
                style={{
                  display: "block",
                  fontSize: 12,
                  fontWeight: 700,
                  marginBottom: 10,
                }}
              >
                Category
              </label>
              <select
                value={activeCategory}
                onChange={(event) => setActiveCategory(event.target.value)}
                style={{
                  width: "100%",
                  maxWidth: 320,
                  padding: 10,
                  borderRadius: 9,
                  border: "1px solid var(--border)",
                  background: "var(--surface)",
                  color: "var(--text)",
                  fontSize: 12,
                }}
              >
                {categories.map((category) => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {hasFilters && (
            <button
              onClick={clearFilters}
              style={{
                marginTop: 17,
                padding: 0,
                border: 0,
                background: "transparent",
                color: "var(--brass)",
                fontSize: 12,
                fontWeight: 700,
                cursor: "pointer",
              }}
            >
              Clear search and filters
            </button>
          )}
        </motion.div>
      )}

      {/* Category chips */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 8,
          overflowX: "auto",
          paddingBottom: 8,
          marginBottom: 20,
        }}
      >
        {categories.map((category) => {
          const selected = activeCategory === category;

          return (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              style={{
                whiteSpace: "nowrap",
                padding: "9px 14px",
                borderRadius: 30,
                border: selected
                  ? "1px solid var(--brass)"
                  : "1px solid var(--border)",
                background: selected
                  ? "var(--brass)"
                  : "var(--surface)",
                color: selected ? "#202238" : "var(--muted)",
                fontSize: 12,
                fontWeight: selected ? 700 : 500,
                cursor: "pointer",
                transition: "all .2s ease",
              }}
            >
              {category}
            </button>
          );
        })}
      </div>

      {/* Results heading */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          gap: 12,
          flexWrap: "wrap",
          marginBottom: 17,
        }}
      >
        <div>
          <h2 style={{ fontSize: 19, fontWeight: 750, margin: 0 }}>
            {activeCategory === "All Courses"
              ? "Discover your next skill"
              : activeCategory}
          </h2>
          <p
            style={{
              color: "var(--muted)",
              fontSize: 12,
              margin: "6px 0 0",
            }}
          >
            {filteredCourses.length}{" "}
            {filteredCourses.length === 1 ? "course" : "courses"} found
          </p>
        </div>

        {hasFilters && (
          <button
            onClick={clearFilters}
            style={{
              border: 0,
              background: "transparent",
              color: "var(--brass)",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              gap: 5,
              fontSize: 12,
              fontWeight: 650,
            }}
          >
            Reset filters <X size={14} />
          </button>
        )}
      </div>

      {/* Course grid */}
      {error && (
        <p role="alert" className="mb-4 rounded-xl border border-red-300 bg-red-50 p-3 text-sm text-red-700">
          Could not load courses: {error}
        </p>
      )}
      {loading && <p role="status" className="mb-4 text-sm" style={{ color: "var(--muted)" }}>Loading courses…</p>}
      {filteredCourses.length > 0 ? (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 290px), 1fr))",
            gap: 19,
            alignItems: "stretch",
          }}
        >
          {filteredCourses.map((course, index) => (
            <CourseCard
              key={course.id}
              course={course}
              index={index}
              onOpen={openCourse}
            />
          ))}
        </div>
      ) : (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          style={{
            ...surface,
            padding: "55px 20px",
            textAlign: "center",
          }}
        >
          <div
            style={{
              width: 58,
              height: 58,
              borderRadius: 18,
              display: "grid",
              placeItems: "center",
              margin: "0 auto 17px",
              background: "var(--surface-soft)",
              color: "var(--muted)",
            }}
          >
            <Search size={24} />
          </div>
          <h3 style={{ margin: 0, fontSize: 18 }}>No courses found</h3>
          <p
            style={{
              color: "var(--muted)",
              fontSize: 13,
              lineHeight: 1.7,
              margin: "9px auto 19px",
              maxWidth: 400,
            }}
          >
            Try another keyword or adjust your category and difficulty filters.
          </p>
          <button
            onClick={clearFilters}
            style={{
              border: 0,
              borderRadius: 9,
              padding: "11px 17px",
              background: "var(--brass)",
              color: "#202238",
              fontWeight: 700,
              cursor: "pointer",
            }}
          >
            Clear all filters
          </button>
        </motion.div>
      )}

      {/* Learning tip */}
      <div
        style={{
          marginTop: 28,
          padding: "20px 22px",
          border: "1px solid var(--border)",
          borderRadius: 16,
          background: "var(--surface-soft)",
          display: "flex",
          alignItems: "center",
          gap: 15,
        }}
      >
        <div
          style={{
            width: 42,
            height: 42,
            borderRadius: 13,
            background: "var(--surface)",
            display: "grid",
            placeItems: "center",
            color: "var(--brass)",
            flexShrink: 0,
          }}
        >
          <Sparkles size={20} />
        </div>
        <div style={{ flex: 1 }}>
          <h3 style={{ margin: 0, fontSize: 13, fontWeight: 750 }}>
            A little progress every day adds up
          </h3>
          <p
            style={{
              margin: "5px 0 0",
              color: "var(--muted)",
              fontSize: 12,
              lineHeight: 1.6,
            }}
          >
            Choose a course that fits your current level and make consistent
            time for practice.
          </p>
        </div>
        <button
          onClick={() => navigate("/student/planner")}
          style={{
            display: "flex",
            alignItems: "center",
            gap: 7,
            border: "1px solid var(--border)",
            borderRadius: 9,
            padding: "10px 12px",
            background: "var(--surface)",
            color: "var(--text)",
            fontSize: 12,
            fontWeight: 650,
            cursor: "pointer",
            whiteSpace: "nowrap",
          }}
        >
          Plan study time <ArrowRight size={14} />
        </button>
      </div>
    </div>
  );
}
