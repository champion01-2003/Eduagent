
import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  Bookmark,
  BookmarkCheck,
  ExternalLink,
  BookOpen,
  Code2,
  BrainCircuit,
  Database,
  Globe,
  FileText,
  Video,
  GraduationCap,
  Sparkles,
  Clock3,
  ArrowUpRight,
  Filter,
  X,
  Library,
  BookMarked,
} from "lucide-react";

const resources = [
  {
    id: "react-docs",
    title: "React Documentation",
    description:
      "Learn components, props, state, hooks, and modern React application patterns.",
    category: "Web Development",
    type: "Documentation",
    level: "Beginner",
    readTime: "Reference",
    tags: ["React", "Frontend", "Hooks"],
    url: "https://react.dev/learn",
    icon: Code2,
    accent: "#78B9D0",
    featured: true,
  },
  {
    id: "java-docs",
    title: "Java Documentation",
    description:
      "Explore Java language features, standard libraries, APIs, and programming concepts.",
    category: "Programming",
    type: "Documentation",
    level: "Beginner",
    readTime: "Reference",
    tags: ["Java", "OOP", "Programming"],
    url: "https://dev.java/learn/",
    icon: Code2,
    accent: "#D69B77",
    featured: true,
  },
  {
    id: "python-tutorial",
    title: "Python Official Tutorial",
    description:
      "Study Python syntax, data structures, functions, modules, and exceptions.",
    category: "Programming",
    type: "Documentation",
    level: "Beginner",
    readTime: "Reference",
    tags: ["Python", "Basics", "Functions"],
    url: "https://docs.python.org/3/tutorial/",
    icon: Code2,
    accent: "#79A5CF",
    featured: false,
  },
  {
    id: "mdn-web",
    title: "MDN Web Development",
    description:
      "A practical reference for HTML, CSS, JavaScript, accessibility, and browser APIs.",
    category: "Web Development",
    type: "Guide",
    level: "Beginner",
    readTime: "Reference",
    tags: ["HTML", "CSS", "JavaScript"],
    url: "https://developer.mozilla.org/en-US/docs/Learn_web_development",
    icon: Globe,
    accent: "#71AFA5",
    featured: true,
  },
  {
    id: "spring-guides",
    title: "Spring Boot Guides",
    description:
      "Build Java backend applications and learn common Spring development patterns.",
    category: "Web Development",
    type: "Guide",
    level: "Intermediate",
    readTime: "Reference",
    tags: ["Java", "Spring Boot", "Backend"],
    url: "https://spring.io/guides",
    icon: Globe,
    accent: "#88B68B",
    featured: false,
  },
  {
    id: "sql-tutorial",
    title: "SQL Tutorial",
    description:
      "Practice SQL queries, joins, filtering, grouping, and database fundamentals.",
    category: "Databases",
    type: "Tutorial",
    level: "Beginner",
    readTime: "Self-paced",
    tags: ["SQL", "Queries", "Databases"],
    url: "https://www.w3schools.com/sql/",
    icon: Database,
    accent: "#D6A17B",
    featured: false,
  },
  {
    id: "mongodb-docs",
    title: "MongoDB Documentation",
    description:
      "Understand documents, collections, CRUD operations, and data modeling.",
    category: "Databases",
    type: "Documentation",
    level: "Intermediate",
    readTime: "Reference",
    tags: ["MongoDB", "NoSQL", "Backend"],
    url: "https://www.mongodb.com/docs/",
    icon: Database,
    accent: "#78AD89",
    featured: false,
  },
  {
    id: "huggingface-course",
    title: "Hugging Face Course",
    description:
      "Explore transformers, language models, datasets, and machine learning workflows.",
    category: "Artificial Intelligence",
    type: "Course",
    level: "Intermediate",
    readTime: "Self-paced",
    tags: ["LLMs", "Transformers", "NLP"],
    url: "https://huggingface.co/learn",
    icon: BrainCircuit,
    accent: "#C0A3D9",
    featured: true,
  },
  {
    id: "openai-agents",
    title: "OpenAI Agents Documentation",
    description:
      "Explore concepts and developer resources for building applications with AI agents.",
    category: "Artificial Intelligence",
    type: "Documentation",
    level: "Advanced",
    readTime: "Reference",
    tags: ["AI Agents", "Tools", "Workflows"],
    url: "https://platform.openai.com/docs",
    icon: BrainCircuit,
    accent: "#A89BD8",
    featured: false,
  },
  {
    id: "git-book",
    title: "Pro Git Book",
    description:
      "Learn version control, branches, merges, collaboration, and Git workflows.",
    category: "Computer Science",
    type: "Book",
    level: "Beginner",
    readTime: "Online book",
    tags: ["Git", "GitHub", "Version Control"],
    url: "https://git-scm.com/book/en/v2",
    icon: BookOpen,
    accent: "#D6A17B",
    featured: false,
  },
  {
    id: "web-dev-videos",
    title: "Web Development Video Lessons",
    description:
      "Find video-based explanations and demonstrations of web development concepts.",
    category: "Web Development",
    type: "Video",
    level: "Beginner",
    readTime: "Varies",
    tags: ["Web", "Projects", "Frontend"],
    url: "https://www.youtube.com/results?search_query=web+development+tutorial",
    icon: Video,
    accent: "#D68D91",
    featured: false,
  },
  {
    id: "dsa-practice",
    title: "Data Structures & Algorithms Practice",
    description:
      "Work through coding problems and strengthen algorithmic problem-solving skills.",
    category: "Programming",
    type: "Practice",
    level: "Intermediate",
    readTime: "Self-paced",
    tags: ["DSA", "Algorithms", "Coding"],
    url: "https://www.geeksforgeeks.org/data-structures/",
    icon: Code2,
    accent: "#C4AC70",
    featured: false,
  },
];

const categories = [
  "All Resources",
  "Programming",
  "Web Development",
  "Artificial Intelligence",
  "Databases",
  "Computer Science",
];

const resourceTypes = [
  "All Types",
  "Documentation",
  "Guide",
  "Tutorial",
  "Course",
  "Book",
  "Video",
  "Practice",
];

const levels = ["All Levels", "Beginner", "Intermediate", "Advanced"];

const surfaceStyle = {
  background: "var(--surface)",
  border: "1px solid var(--border)",
  borderRadius: 17,
};

function ResourceCard({ resource, saved, onToggleSave, index }) {
  const Icon = resource.icon;

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.97 }}
      transition={{ duration: 0.24, delay: Math.min(index * 0.035, 0.2) }}
      whileHover={{ y: -4 }}
      style={{
        ...surfaceStyle,
        padding: 19,
        display: "flex",
        flexDirection: "column",
        minWidth: 0,
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-start",
          gap: 12,
          marginBottom: 18,
        }}
      >
        <div
          style={{
            width: 46,
            height: 46,
            borderRadius: 14,
            background: `${resource.accent}20`,
            border: `1px solid ${resource.accent}60`,
            display: "grid",
            placeItems: "center",
            color: resource.accent,
            flexShrink: 0,
          }}
        >
          <Icon size={22} />
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 7 }}>
          {resource.featured && (
            <span
              style={{
                fontSize: 10,
                fontWeight: 700,
                color: "var(--brass)",
                display: "flex",
                alignItems: "center",
                gap: 4,
              }}
            >
              <Sparkles size={12} /> Featured
            </span>
          )}

          <button
            onClick={() => onToggleSave(resource.id)}
            title={saved ? "Remove bookmark" : "Save resource"}
            aria-label={
              saved
                ? `Remove ${resource.title} from saved resources`
                : `Save ${resource.title}`
            }
            style={{
              width: 34,
              height: 34,
              borderRadius: 10,
              border: "1px solid var(--border)",
              background: saved ? "var(--surface-soft)" : "transparent",
              color: saved ? "var(--brass)" : "var(--muted)",
              display: "grid",
              placeItems: "center",
              cursor: "pointer",
              flexShrink: 0,
            }}
          >
            {saved ? (
              <BookmarkCheck size={17} />
            ) : (
              <Bookmark size={17} />
            )}
          </button>
        </div>
      </div>

      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          gap: 7,
          marginBottom: 10,
        }}
      >
        <span
          style={{
            fontSize: 10,
            color: "var(--muted)",
            padding: "5px 8px",
            borderRadius: 7,
            background: "var(--surface-soft)",
          }}
        >
          {resource.category}
        </span>
        <span style={{ fontSize: 10, color: "var(--muted)" }}>
          {resource.type}
        </span>
      </div>

      <h3
        style={{
          margin: 0,
          fontSize: 16,
          lineHeight: 1.45,
          fontWeight: 750,
          color: "var(--text)",
        }}
      >
        {resource.title}
      </h3>

      <p
        style={{
          fontSize: 12,
          color: "var(--muted)",
          lineHeight: 1.8,
          margin: "9px 0 15px",
          flex: 1,
        }}
      >
        {resource.description}
      </p>

      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: 6,
          marginBottom: 17,
        }}
      >
        {resource.tags.map((tag) => (
          <span
            key={tag}
            style={{
              padding: "5px 7px",
              border: "1px solid var(--border)",
              borderRadius: 6,
              fontSize: 10,
              color: "var(--muted)",
            }}
          >
            {tag}
          </span>
        ))}
      </div>

      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          gap: 10,
          paddingTop: 13,
          borderTop: "1px solid var(--border)",
        }}
      >
        <span
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 6,
            fontSize: 10,
            color: "var(--muted)",
          }}
        >
          <Clock3 size={13} /> {resource.readTime}
        </span>

        <a
          href={resource.url}
          target="_blank"
          rel="noopener noreferrer"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 7,
            color: "var(--brass)",
            fontSize: 12,
            fontWeight: 750,
            textDecoration: "none",
          }}
        >
          Open resource <ArrowUpRight size={15} />
        </a>
      </div>
    </motion.article>
  );
}

export default function LearningLibraryPage() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All Resources");
  const [resourceType, setResourceType] = useState("All Types");
  const [level, setLevel] = useState("All Levels");
  const [savedOnly, setSavedOnly] = useState(false);
  const [showFilters, setShowFilters] = useState(false);
  const [savedIds, setSavedIds] = useState([
    "react-docs",
    "dsa-practice",
  ]);

  const filteredResources = useMemo(() => {
    const query = search.trim().toLowerCase();

    return resources.filter((resource) => {
      const searchableText = [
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
        (!query || searchableText.includes(query)) &&
        (category === "All Resources" || resource.category === category) &&
        (resourceType === "All Types" || resource.type === resourceType) &&
        (level === "All Levels" || resource.level === level) &&
        (!savedOnly || savedIds.includes(resource.id))
      );
    });
  }, [search, category, resourceType, level, savedOnly, savedIds]);

  function toggleSave(id) {
    setSavedIds((current) =>
      current.includes(id)
        ? current.filter((savedId) => savedId !== id)
        : [...current, id]
    );
  }

  function resetFilters() {
    setSearch("");
    setCategory("All Resources");
    setResourceType("All Types");
    setLevel("All Levels");
    setSavedOnly(false);
  }

  const hasFilters =
    search.trim() !== "" ||
    category !== "All Resources" ||
    resourceType !== "All Types" ||
    level !== "All Levels" ||
    savedOnly;

  return (
    <div
      style={{
        maxWidth: 1550,
        margin: "0 auto",
        padding: "clamp(18px, 3vw, 32px)",
        color: "var(--text)",
      }}
    >
      {/* Header */}
      <motion.header
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-start",
          flexWrap: "wrap",
          gap: 20,
          marginBottom: 25,
        }}
      >
        <div>
          <div
            style={{
              color: "var(--brass)",
              fontSize: 11,
              fontWeight: 800,
              letterSpacing: 2,
              marginBottom: 10,
            }}
          >
            YOUR KNOWLEDGE HUB
          </div>
          <h1
            style={{
              fontSize: "clamp(26px, 3vw, 34px)",
              letterSpacing: "-1px",
              fontWeight: 800,
              margin: 0,
            }}
          >
            Learning library
          </h1>
          <p
            style={{
              color: "var(--muted)",
              fontSize: 13,
              lineHeight: 1.8,
              maxWidth: 610,
              marginTop: 9,
            }}
          >
            Discover useful documentation, tutorials, books, and practice
            resources to support your learning journey.
          </p>
        </div>

        <div
          style={{
            ...surfaceStyle,
            padding: "12px 15px",
            display: "flex",
            alignItems: "center",
            gap: 11,
          }}
        >
          <div
            style={{
              width: 40,
              height: 40,
              borderRadius: 12,
              display: "grid",
              placeItems: "center",
              color: "var(--brass)",
              background: "var(--surface-soft)",
            }}
          >
            <Library size={20} />
          </div>
          <div>
            <div style={{ fontSize: 19, fontWeight: 800 }}>
              {resources.length}
            </div>
            <div style={{ color: "var(--muted)", fontSize: 11 }}>
              Curated resources
            </div>
          </div>
        </div>
      </motion.header>

      {/* Featured banner */}
      <section
        style={{
          borderRadius: 20,
          padding: "clamp(22px, 3vw, 30px)",
          marginBottom: 23,
          background: "linear-gradient(125deg, #202741, #353D5B 65%, #514A69)",
          color: "#fff",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute",
            width: 200,
            height: 200,
            border: "1px solid rgba(255,255,255,.12)",
            borderRadius: "50%",
            right: -35,
            top: -80,
          }}
        />
        <div
          style={{
            position: "absolute",
            width: 130,
            height: 130,
            border: "1px solid rgba(255,255,255,.12)",
            borderRadius: "50%",
            right: 0,
            top: -45,
          }}
        />

        <div
          style={{
            position: "relative",
            zIndex: 1,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 20,
            flexWrap: "wrap",
          }}
        >
          <div style={{ maxWidth: 650 }}>
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 7,
                color: "#D8C794",
                fontSize: 11,
                fontWeight: 750,
                letterSpacing: 1,
                marginBottom: 13,
              }}
            >
              <Sparkles size={15} /> HANDPICKED FOR YOUR GROWTH
            </div>
            <h2
              style={{
                fontSize: "clamp(20px, 2.5vw, 27px)",
                fontWeight: 750,
                lineHeight: 1.35,
                margin: "0 0 10px",
              }}
            >
              The right resource can change how you learn.
            </h2>
            <p
              style={{
                color: "rgba(255,255,255,.72)",
                fontSize: 12,
                lineHeight: 1.8,
                margin: 0,
              }}
            >
              Explore trusted learning material, save useful references, and
              return to them whenever you need a refresher.
            </p>
          </div>

          <div
            style={{
              width: 72,
              height: 72,
              borderRadius: 22,
              background: "rgba(255,255,255,.09)",
              border: "1px solid rgba(255,255,255,.18)",
              color: "#D8C794",
              display: "grid",
              placeItems: "center",
              flexShrink: 0,
            }}
          >
            <BookMarked size={32} />
          </div>
        </div>
      </section>

      {/* Search */}
      <section
        style={{
          ...surfaceStyle,
          padding: 14,
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          gap: 10,
          marginBottom: 18,
        }}
      >
        <div
          style={{
            flex: "1 1 260px",
            minWidth: 0,
            display: "flex",
            alignItems: "center",
            gap: 10,
            borderRadius: 10,
            border: "1px solid var(--border)",
            background: "var(--surface-soft)",
            padding: "0 12px",
          }}
        >
          <Search size={17} color="var(--muted)" />
          <input
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search resources, technologies, or topics..."
            aria-label="Search learning resources"
            style={{
              width: "100%",
              minWidth: 0,
              border: 0,
              outline: 0,
              background: "transparent",
              color: "var(--text)",
              fontSize: 12,
              padding: "13px 0",
            }}
          />
          {search && (
            <button
              onClick={() => setSearch("")}
              aria-label="Clear search"
              style={{
                border: 0,
                background: "transparent",
                color: "var(--muted)",
                cursor: "pointer",
              }}
            >
              <X size={15} />
            </button>
          )}
        </div>

        <button
          onClick={() => setShowFilters((current) => !current)}
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 8,
            padding: "11px 13px",
            borderRadius: 10,
            border: "1px solid var(--border)",
            background: showFilters ? "var(--surface-soft)" : "var(--surface)",
            color: "var(--text)",
            cursor: "pointer",
            fontSize: 12,
            fontWeight: 650,
          }}
        >
          <Filter size={15} /> Filters
        </button>

        <button
          onClick={() => setSavedOnly((current) => !current)}
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 8,
            padding: "11px 13px",
            borderRadius: 10,
            border: "1px solid var(--border)",
            background: savedOnly ? "var(--surface-soft)" : "var(--surface)",
            color: savedOnly ? "var(--brass)" : "var(--text)",
            cursor: "pointer",
            fontSize: 12,
            fontWeight: 650,
          }}
        >
          <Bookmark size={15} />
          Saved ({savedIds.length})
        </button>
      </section>

      {/* Filters */}
      <AnimatePresence initial={false}>
        {showFilters && (
          <motion.section
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            style={{
              overflow: "hidden",
              marginBottom: 20,
            }}
          >
            <div style={{ ...surfaceStyle, padding: 18 }}>
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns:
                    "repeat(auto-fit, minmax(min(100%, 190px), 1fr))",
                  gap: 15,
                }}
              >
                {[
                  {
                    label: "Resource type",
                    value: resourceType,
                    setter: setResourceType,
                    options: resourceTypes,
                  },
                  {
                    label: "Difficulty level",
                    value: level,
                    setter: setLevel,
                    options: levels,
                  },
                ].map((filter) => (
                  <div key={filter.label}>
                    <label
                      style={{
                        display: "block",
                        fontSize: 12,
                        fontWeight: 700,
                        marginBottom: 8,
                      }}
                    >
                      {filter.label}
                    </label>
                    <select
                      value={filter.value}
                      onChange={(event) => filter.setter(event.target.value)}
                      style={{
                        width: "100%",
                        padding: 11,
                        borderRadius: 9,
                        border: "1px solid var(--border)",
                        background: "var(--surface)",
                        color: "var(--text)",
                        fontSize: 12,
                      }}
                    >
                      {filter.options.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  </div>
                ))}
              </div>

              {hasFilters && (
                <button
                  onClick={resetFilters}
                  style={{
                    marginTop: 15,
                    border: 0,
                    background: "transparent",
                    color: "var(--brass)",
                    fontSize: 12,
                    fontWeight: 700,
                    cursor: "pointer",
                  }}
                >
                  Reset all filters
                </button>
              )}
            </div>
          </motion.section>
        )}
      </AnimatePresence>

      {/* Categories */}
      <div
        style={{
          display: "flex",
          gap: 8,
          overflowX: "auto",
          paddingBottom: 7,
          marginBottom: 23,
        }}
      >
        {categories.map((item) => {
          const active = category === item;

          return (
            <button
              key={item}
              onClick={() => setCategory(item)}
              style={{
                whiteSpace: "nowrap",
                padding: "9px 14px",
                borderRadius: 30,
                border: active
                  ? "1px solid var(--brass)"
                  : "1px solid var(--border)",
                background: active ? "var(--brass)" : "var(--surface)",
                color: active ? "#202238" : "var(--muted)",
                fontSize: 11,
                fontWeight: active ? 750 : 550,
                cursor: "pointer",
              }}
            >
              {item}
            </button>
          );
        })}
      </div>

      {/* Results */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          gap: 12,
          flexWrap: "wrap",
          marginBottom: 16,
        }}
      >
        <div>
          <h2 style={{ fontSize: 19, fontWeight: 750, margin: 0 }}>
            {savedOnly ? "Your saved resources" : "Explore resources"}
          </h2>
          <p
            style={{
              color: "var(--muted)",
              fontSize: 11,
              margin: "6px 0 0",
            }}
          >
            {filteredResources.length}{" "}
            {filteredResources.length === 1 ? "resource" : "resources"} found
          </p>
        </div>

        {hasFilters && (
          <button
            onClick={resetFilters}
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 6,
              border: 0,
              background: "transparent",
              color: "var(--brass)",
              fontSize: 11,
              fontWeight: 700,
              cursor: "pointer",
            }}
          >
            Clear filters <X size={14} />
          </button>
        )}
      </div>

      {filteredResources.length > 0 ? (
        <motion.div
          layout
          style={{
            display: "grid",
            gridTemplateColumns:
              "repeat(auto-fit, minmax(min(100%, 275px), 1fr))",
            gap: 16,
            alignItems: "stretch",
          }}
        >
          <AnimatePresence mode="popLayout">
            {filteredResources.map((resource, index) => (
              <ResourceCard
                key={resource.id}
                resource={resource}
                saved={savedIds.includes(resource.id)}
                onToggleSave={toggleSave}
                index={index}
              />
            ))}
          </AnimatePresence>
        </motion.div>
      ) : (
        <div
          style={{
            ...surfaceStyle,
            padding: "48px 20px",
            textAlign: "center",
          }}
        >
          <div
            style={{
              width: 58,
              height: 58,
              borderRadius: 18,
              margin: "0 auto 15px",
              display: "grid",
              placeItems: "center",
              background: "var(--surface-soft)",
              color: "var(--muted)",
            }}
          >
            <Search size={25} />
          </div>
          <h3 style={{ margin: 0, fontSize: 17 }}>No resources found</h3>
          <p
            style={{
              color: "var(--muted)",
              fontSize: 12,
              lineHeight: 1.8,
              margin: "9px auto 18px",
              maxWidth: 400,
            }}
          >
            Try a different keyword, category, or resource type. You can also
            reset your filters to see the full library.
          </p>
          <button
            onClick={resetFilters}
            style={{
              border: 0,
              borderRadius: 9,
              background: "var(--brass)",
              color: "#202238",
              padding: "11px 16px",
              fontSize: 12,
              fontWeight: 750,
              cursor: "pointer",
            }}
          >
            Show all resources
          </button>
        </div>
      )}

      {/* Footer tip */}
      <section
        style={{
          ...surfaceStyle,
          padding: 19,
          marginTop: 26,
          display: "flex",
          alignItems: "flex-start",
          gap: 13,
        }}
      >
        <div
          style={{
            width: 42,
            height: 42,
            borderRadius: 12,
            display: "grid",
            placeItems: "center",
            color: "var(--brass)",
            background: "var(--surface-soft)",
            flexShrink: 0,
          }}
        >
          <GraduationCap size={21} />
        </div>
        <div>
          <h3 style={{ margin: 0, fontSize: 13, fontWeight: 750 }}>
            Build your personal knowledge collection
          </h3>
          <p
            style={{
              color: "var(--muted)",
              fontSize: 11,
              lineHeight: 1.8,
              margin: "6px 0 0",
            }}
          >
            Bookmark useful resources to make them easier to find. This demo
            keeps bookmarks in component state; persistent saved resources
            can be added with your backend later.
          </p>
        </div>
      </section>
    </div>
  );
}
