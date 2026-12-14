
import { useEffect, useMemo, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  BrainCircuit,
  Check,
  CheckCircle2,
  ChevronDown,
  Clock3,
  Code2,
  Database,
  Globe,
  GraduationCap,
  Layers3,
  LockKeyhole,
  Play,
  PlayCircle,
  Sparkles,
  Star,
  Target,
  Trophy,
  Users,
} from "lucide-react";
import { apiRequest } from "../../../../../shared/api";
import { useAuth } from "../../../../../shared/hooks/useAuth";

const courseCatalog = {
  "java-dsa": {
    title: "Java & Data Structures",
    subtitle: "Build strong programming fundamentals",
    category: "Programming",
    level: "Beginner",
    duration: "8 weeks",
    lessons: 42,
    rating: 4.9,
    students: "2.4k",
    instructor: "EduAgent Learning Team",
    accent: "#B9A36A",
    gradient: "linear-gradient(135deg, #202741, #414D6C)",
    icon: Code2,
    description:
      "Build a solid programming foundation with Java, object-oriented programming, data structures, algorithms, and practical problem-solving exercises.",
    objectives: [
      "Write Java programs using core language concepts.",
      "Apply object-oriented programming principles.",
      "Implement common data structures and algorithms.",
      "Analyze problem-solving approaches and time complexity.",
    ],
    modules: [
      {
        title: "Getting Started with Java",
        lessons: [
          { title: "Introduction to Java", duration: "12 min", type: "video" },
          { title: "Setting Up Your Environment", duration: "15 min", type: "reading" },
          { title: "Variables and Data Types", duration: "24 min", type: "video" },
          { title: "Operators and Input/Output", duration: "20 min", type: "practice" },
        ],
      },
      {
        title: "Control Flow and Methods",
        lessons: [
          { title: "Conditional Statements", duration: "22 min", type: "video" },
          { title: "Loops and Iterations", duration: "25 min", type: "video" },
          { title: "Methods and Parameters", duration: "28 min", type: "reading" },
          { title: "Control Flow Practice", duration: "30 min", type: "practice" },
        ],
      },
      {
        title: "Object-Oriented Programming",
        lessons: [
          { title: "Classes and Objects", duration: "28 min", type: "video" },
          { title: "Inheritance and Polymorphism", duration: "32 min", type: "video" },
          { title: "Encapsulation and Abstraction", duration: "26 min", type: "reading" },
          { title: "OOP Coding Exercise", duration: "35 min", type: "practice" },
        ],
      },
      {
        title: "Data Structures",
        lessons: [
          { title: "Arrays and Strings", duration: "30 min", type: "video" },
          { title: "Linked Lists", duration: "35 min", type: "video" },
          { title: "Stacks and Queues", duration: "32 min", type: "reading" },
          { title: "Trees and Graphs Overview", duration: "40 min", type: "video" },
        ],
      },
      {
        title: "Algorithms and Problem Solving",
        lessons: [
          { title: "Searching and Sorting", duration: "35 min", type: "video" },
          { title: "Recursion and Backtracking", duration: "40 min", type: "video" },
          { title: "Time and Space Complexity", duration: "28 min", type: "reading" },
          { title: "Final Coding Challenge", duration: "45 min", type: "practice" },
        ],
      },
    ],
  },

  fullstack: {
    title: "Full Stack Web Development",
    subtitle: "Create modern, responsive web applications",
    category: "Web Development",
    level: "Intermediate",
    duration: "10 weeks",
    lessons: 56,
    rating: 4.8,
    students: "1.8k",
    instructor: "EduAgent Learning Team",
    accent: "#71AFA5",
    gradient: "linear-gradient(135deg, #173C40, #34756D)",
    icon: Globe,
    description:
      "Learn to build full-stack applications by combining responsive frontend interfaces, backend APIs, databases, authentication, and deployment.",
    objectives: [
      "Build responsive interfaces with React.",
      "Create backend services and REST APIs.",
      "Connect applications to a database.",
      "Understand authentication and deployment workflows.",
    ],
    modules: [
      {
        title: "Web Development Foundations",
        lessons: [
          { title: "How the Web Works", duration: "15 min", type: "video" },
          { title: "HTML and Semantic Structure", duration: "25 min", type: "video" },
          { title: "CSS and Responsive Layouts", duration: "35 min", type: "practice" },
          { title: "JavaScript Fundamentals", duration: "30 min", type: "reading" },
        ],
      },
      {
        title: "React Frontend Development",
        lessons: [
          { title: "Components and JSX", duration: "25 min", type: "video" },
          { title: "Props and State", duration: "30 min", type: "video" },
          { title: "React Router", duration: "28 min", type: "reading" },
          { title: "Build a React Interface", duration: "40 min", type: "practice" },
        ],
      },
      {
        title: "Backend and REST APIs",
        lessons: [
          { title: "Introduction to Node.js", duration: "25 min", type: "video" },
          { title: "Express Routes and Controllers", duration: "35 min", type: "video" },
          { title: "REST API Design", duration: "30 min", type: "reading" },
          { title: "Create Your First API", duration: "45 min", type: "practice" },
        ],
      },
      {
        title: "Databases and Authentication",
        lessons: [
          { title: "Database Fundamentals", duration: "25 min", type: "video" },
          { title: "CRUD Operations", duration: "35 min", type: "practice" },
          { title: "Authentication Concepts", duration: "30 min", type: "reading" },
          { title: "Connect Frontend and Backend", duration: "45 min", type: "practice" },
        ],
      },
      {
        title: "Deployment and Final Project",
        lessons: [
          { title: "Environment Variables", duration: "20 min", type: "reading" },
          { title: "Testing and Debugging", duration: "30 min", type: "video" },
          { title: "Deployment Basics", duration: "30 min", type: "video" },
          { title: "Full Stack Project", duration: "60 min", type: "practice" },
        ],
      },
    ],
  },

  "agentic-ai": {
    title: "Agentic AI & LLMs",
    subtitle: "Understand intelligent AI-powered workflows",
    category: "Artificial Intelligence",
    level: "Advanced",
    duration: "6 weeks",
    lessons: 35,
    rating: 5.0,
    students: "980",
    instructor: "EduAgent Learning Team",
    accent: "#9B91D5",
    gradient: "linear-gradient(135deg, #302746, #615184)",
    icon: BrainCircuit,
    description:
      "Explore large language models, tool calling, agent planning, retrieval-augmented generation, and the design of AI-powered applications.",
    objectives: [
      "Understand LLM fundamentals and prompting.",
      "Design workflows that use tools and multiple steps.",
      "Understand embeddings and retrieval-augmented generation.",
      "Build and evaluate practical AI-powered applications.",
    ],
    modules: [
      {
        title: "LLM Fundamentals",
        lessons: [
          { title: "Introduction to Large Language Models", duration: "20 min", type: "video" },
          { title: "Tokens and Context Windows", duration: "25 min", type: "reading" },
          { title: "Prompt Engineering Basics", duration: "30 min", type: "practice" },
          { title: "Working with Model APIs", duration: "40 min", type: "video" },
        ],
      },
      {
        title: "Understanding AI Agents",
        lessons: [
          { title: "What Makes an AI Agent?", duration: "20 min", type: "video" },
          { title: "Planning and Reasoning Workflows", duration: "35 min", type: "reading" },
          { title: "Tools and Function Calling", duration: "35 min", type: "video" },
          { title: "Design an Agent Workflow", duration: "45 min", type: "practice" },
        ],
      },
      {
        title: "Retrieval-Augmented Generation",
        lessons: [
          { title: "Embeddings and Vector Search", duration: "30 min", type: "video" },
          { title: "Document Chunking", duration: "25 min", type: "reading" },
          { title: "Build a Retrieval Pipeline", duration: "45 min", type: "practice" },
          { title: "Evaluate Retrieval Quality", duration: "30 min", type: "practice" },
        ],
      },
      {
        title: "Multi-Agent Systems",
        lessons: [
          { title: "Multi-Agent Architecture", duration: "30 min", type: "video" },
          { title: "Agent Communication", duration: "25 min", type: "reading" },
          { title: "Orchestration and Handoffs", duration: "35 min", type: "video" },
          { title: "Build a Multi-Agent Prototype", duration: "50 min", type: "practice" },
        ],
      },
      {
        title: "Evaluation and Final Project",
        lessons: [
          { title: "AI Safety and Guardrails", duration: "25 min", type: "reading" },
          { title: "Testing Agent Outputs", duration: "30 min", type: "practice" },
          { title: "Monitoring and Evaluation", duration: "30 min", type: "video" },
          { title: "Create an AI Learning Assistant", duration: "60 min", type: "practice" },
        ],
      },
    ],
  },

  sql: {
    title: "SQL & Database Design",
    subtitle: "Query, model, and manage data confidently",
    category: "Databases",
    level: "Beginner",
    duration: "4 weeks",
    lessons: 28,
    rating: 4.7,
    students: "1.2k",
    instructor: "EduAgent Learning Team",
    accent: "#D69B77",
    gradient: "linear-gradient(135deg, #4A332D, #80594B)",
    icon: Database,
    description:
      "Learn how relational databases work, write SQL queries, organize data, and design reliable database schemas.",
    objectives: [
      "Write queries to retrieve and modify data.",
      "Use joins and aggregate functions.",
      "Understand normalization and relationships.",
      "Design a basic relational database.",
    ],
    modules: [
      {
        title: "Database Foundations",
        lessons: [
          { title: "Introduction to Databases", duration: "15 min", type: "video" },
          { title: "Tables, Rows, and Columns", duration: "20 min", type: "reading" },
          { title: "Your First SQL Query", duration: "25 min", type: "practice" },
        ],
      },
      {
        title: "Querying Data",
        lessons: [
          { title: "Filtering and Sorting", duration: "25 min", type: "video" },
          { title: "Aggregate Functions", duration: "25 min", type: "reading" },
          { title: "Grouping Data", duration: "30 min", type: "practice" },
        ],
      },
      {
        title: "Joins and Relationships",
        lessons: [
          { title: "Primary and Foreign Keys", duration: "20 min", type: "video" },
          { title: "Inner and Outer Joins", duration: "30 min", type: "video" },
          { title: "Join Practice Problems", duration: "35 min", type: "practice" },
        ],
      },
      {
        title: "Database Design",
        lessons: [
          { title: "Normalization Basics", duration: "25 min", type: "reading" },
          { title: "Schema Design", duration: "30 min", type: "video" },
          { title: "Build a Database Schema", duration: "40 min", type: "practice" },
        ],
      },
    ],
  },

  python: {
    title: "Python Programming",
    subtitle: "Start coding with a versatile language",
    category: "Programming",
    level: "Beginner",
    duration: "5 weeks",
    lessons: 32,
    rating: 4.8,
    students: "2.1k",
    instructor: "EduAgent Learning Team",
    accent: "#79A5CF",
    gradient: "linear-gradient(135deg, #20364C, #365B79)",
    icon: Code2,
    description:
      "Learn Python syntax, collections, functions, object-oriented programming, and practical programming techniques.",
    objectives: [
      "Write programs using Python fundamentals.",
      "Work with collections, functions, and files.",
      "Understand classes and objects.",
      "Practice solving problems with Python.",
    ],
    modules: [
      {
        title: "Python Fundamentals",
        lessons: [
          { title: "Introduction to Python", duration: "15 min", type: "video" },
          { title: "Variables and Data Types", duration: "25 min", type: "video" },
          { title: "Operators and Expressions", duration: "20 min", type: "reading" },
        ],
      },
      {
        title: "Control Flow and Collections",
        lessons: [
          { title: "Conditions and Loops", duration: "25 min", type: "video" },
          { title: "Lists, Tuples, and Sets", duration: "30 min", type: "reading" },
          { title: "Dictionaries and Practice", duration: "30 min", type: "practice" },
        ],
      },
      {
        title: "Functions and OOP",
        lessons: [
          { title: "Writing Functions", duration: "25 min", type: "video" },
          { title: "Classes and Objects", duration: "30 min", type: "video" },
          { title: "Object-Oriented Practice", duration: "35 min", type: "practice" },
        ],
      },
    ],
  },

  "software-engineering": {
    title: "Software Engineering",
    subtitle: "Turn ideas into maintainable software",
    category: "Computer Science",
    level: "Intermediate",
    duration: "5 weeks",
    lessons: 30,
    rating: 4.6,
    students: "760",
    instructor: "EduAgent Learning Team",
    accent: "#C49BAE",
    gradient: "linear-gradient(135deg, #49303F, #795269)",
    icon: Layers3,
    description:
      "Understand software development processes, requirements, system design, testing, and maintainability.",
    objectives: [
      "Explain software development life cycles.",
      "Gather and document requirements.",
      "Understand basic software design principles.",
      "Plan testing and maintenance activities.",
    ],
    modules: [
      {
        title: "Software Development Foundations",
        lessons: [
          { title: "Introduction to Software Engineering", duration: "20 min", type: "video" },
          { title: "Software Development Life Cycle", duration: "25 min", type: "reading" },
          { title: "Requirements Engineering", duration: "30 min", type: "video" },
        ],
      },
      {
        title: "Design and Architecture",
        lessons: [
          { title: "Software Design Principles", duration: "30 min", type: "video" },
          { title: "Architecture Fundamentals", duration: "30 min", type: "reading" },
          { title: "Design a Small System", duration: "40 min", type: "practice" },
        ],
      },
      {
        title: "Testing and Maintenance",
        lessons: [
          { title: "Testing Fundamentals", duration: "25 min", type: "video" },
          { title: "Unit and Integration Testing", duration: "30 min", type: "reading" },
          { title: "Quality and Maintenance", duration: "30 min", type: "practice" },
        ],
      },
    ],
  },
};

const typeLabels = {
  video: "Video lesson",
  reading: "Reading",
  practice: "Practice",
};

const pageSurface = {
  background: "var(--surface)",
  border: "1px solid var(--border)",
  borderRadius: 16,
};

function formatDuration(duration) {
  return duration;
}

export default function CourseDetailsPage() {
  const { courseId } = useParams();
  const navigate = useNavigate();
  const { token } = useAuth();

  const [courseData, setCourseData] = useState(null);
  const [completedLessons, setCompletedLessons] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [progressSaving, setProgressSaving] = useState(false);
  const [lessonContent, setLessonContent] = useState(null);
  const [contentLoading, setContentLoading] = useState(false);
  const [contentError, setContentError] = useState("");

  const [expandedModules, setExpandedModules] = useState([0]);
  const [selectedLesson, setSelectedLesson] = useState(null);

  useEffect(() => {
    let active = true;
    setLoading(true);
    Promise.all([
      apiRequest(`/learning/courses/${courseId}`, { token }),
      apiRequest(`/learning/courses/${courseId}/progress`, { token }),
    ])
      .then(([courseResponse, progressResponse]) => {
        if (!active) return;
        setCourseData(courseResponse);
        setCompletedLessons(progressResponse.completed_lessons || []);
        setSelectedLesson(progressResponse.current_lesson || null);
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
  }, [courseId, token]);

  const course = useMemo(() => {
    if (!courseData) return null;
    const presentation = courseCatalog[courseId] || {};
    const icons = {
      Code2,
      Globe,
      BrainCircuit,
      Database,
      Layers3,
      BookOpen,
    };
    return {
      ...presentation,
      ...courseData,
      icon: icons[courseData.icon] || presentation.icon || BookOpen,
    };
  }, [courseData, courseId]);

  const allLessons = useMemo(
    () =>
      course?.modules.flatMap((module, moduleIndex) =>
        module.lessons.map((lesson, lessonIndex) => ({
          ...lesson,
          key: lesson.id,
          moduleIndex,
          lessonIndex,
          moduleTitle: module.title,
        }))
      ) || [],
    [course]
  );
  const selectedLessonDetails = allLessons.find(
    (lesson) => lesson.key === selectedLesson
  );

  useEffect(() => {
    if (!selectedLessonDetails) {
      setLessonContent(null);
      setContentError("");
      return undefined;
    }

    let active = true;
    setLessonContent(null);
    setContentError("");
    setContentLoading(true);
    apiRequest(`/learning/courses/${courseId}/content`, {
      method: "POST",
      token,
      body: {
        module_title: selectedLessonDetails.moduleTitle,
        lesson_title: selectedLessonDetails.title,
      },
    })
      .then((content) => {
        if (active) setLessonContent(content);
      })
      .catch((requestError) => {
        if (active) setContentError(requestError.message);
      })
      .finally(() => {
        if (active) setContentLoading(false);
      });
    return () => {
      active = false;
    };
  }, [courseId, selectedLessonDetails, token]);

  if (loading) {
    return <p role="status" style={{ padding: 30, color: "var(--muted)" }}>Loading course…</p>;
  }

  if (!course) {
    return (
      <div style={{ padding: 30, color: "var(--text)" }}>
        <button
          onClick={() => navigate("/student/courses")}
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 8,
            border: 0,
            background: "transparent",
            color: "var(--muted)",
            cursor: "pointer",
          }}
        >
          <ArrowLeft size={17} /> Back to courses
        </button>

        <div style={{ ...pageSurface, marginTop: 20, padding: 30 }}>
          <h2>Course not found</h2>
          <p style={{ color: "var(--muted)" }}>
            {error || "This course is not available."}
          </p>
          <button
            onClick={() => navigate("/student/courses")}
            style={primaryButton}
          >
            Browse courses
          </button>
        </div>
      </div>
    );
  }

  const Icon = course.icon || BookOpen;

  const completedCount = allLessons.filter((lesson) =>
    completedLessons.includes(lesson.key)
  ).length;

  const progress =
    allLessons.length > 0
      ? Math.round((completedCount / allLessons.length) * 100)
      : 0;

  function toggleModule(index) {
    setExpandedModules((current) =>
      current.includes(index)
        ? current.filter((item) => item !== index)
        : [...current, index]
    );
  }

  async function toggleLessonComplete(lessonKey) {
    if (progressSaving) return;
    const previous = completedLessons;
    const next = previous.includes(lessonKey)
      ? previous.filter((key) => key !== lessonKey)
      : [...previous, lessonKey];
    setCompletedLessons(next);
    setProgressSaving(true);
    setError("");
    try {
      const progressResponse = await apiRequest(
        `/learning/courses/${courseId}/progress`,
        {
          method: "PUT",
          token,
          body: {
            completed_lessons: next,
            current_lesson: selectedLesson,
          },
        }
      );
      setCompletedLessons(progressResponse.completed_lessons || []);
    } catch (requestError) {
      setCompletedLessons(previous);
      setError(requestError.message);
    } finally {
      setProgressSaving(false);
    }
  }

  function startLearning() {
    const nextLesson = allLessons.find(
      (lesson) => !completedLessons.includes(lesson.key)
    );

    const lesson = nextLesson || allLessons[0];

    if (lesson) {
      setExpandedModules((current) =>
        current.includes(lesson.moduleIndex)
          ? current
          : [...current, lesson.moduleIndex]
      );
      setSelectedLesson(lesson.key);
      document.getElementById("course-curriculum")?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  }

  function openLesson(lesson) {
    setSelectedLesson(lesson.key);
  }

  function goToNextLesson() {
    if (!selectedLessonDetails) {
      startLearning();
      return;
    }

    const currentIndex = allLessons.findIndex(
      (lesson) => lesson.key === selectedLessonDetails.key
    );

    const nextLesson = allLessons[currentIndex + 1];

    if (nextLesson) {
      setExpandedModules((current) =>
        current.includes(nextLesson.moduleIndex)
          ? current
          : [...current, nextLesson.moduleIndex]
      );
      setSelectedLesson(nextLesson.key);
    }
  }

  return (
    <div
      style={{
        maxWidth: 1500,
        margin: "0 auto",
        padding: "clamp(18px, 3vw, 32px)",
        color: "var(--text)",
      }}
    >
      {error && (
        <p role="alert" style={{ color: "#b42318", margin: "0 0 16px" }}>
          {error}
        </p>
      )}
      <button
        onClick={() => navigate("/student/courses")}
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: 8,
          border: 0,
          background: "transparent",
          color: "var(--muted)",
          cursor: "pointer",
          fontSize: 13,
          marginBottom: 20,
          padding: 0,
        }}
      >
        <ArrowLeft size={16} /> Back to courses
      </button>

      {/* Course hero */}
      <motion.section
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
        style={{
          borderRadius: 22,
          overflow: "hidden",
          background: course.gradient || "linear-gradient(135deg, #202741, #414D6C)",
          color: "#fff",
          padding: "clamp(23px, 4vw, 42px)",
          position: "relative",
          marginBottom: 23,
        }}
      >
        <div
          style={{
            position: "absolute",
            right: -65,
            top: -100,
            width: 300,
            height: 300,
            border: "1px solid rgba(255,255,255,.12)",
            borderRadius: "50%",
            pointerEvents: "none",
          }}
        />
        <div
          style={{
            position: "absolute",
            right: 10,
            top: -45,
            width: 210,
            height: 210,
            border: "1px solid rgba(255,255,255,.12)",
            borderRadius: "50%",
            pointerEvents: "none",
          }}
        />

        <div
          style={{
            position: "relative",
            zIndex: 1,
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 320px), 1fr))",
            gap: 30,
            alignItems: "center",
          }}
        >
          <div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                flexWrap: "wrap",
                gap: 8,
                marginBottom: 17,
              }}
            >
              <span style={heroBadge}>{course.category}</span>
              <span style={heroBadge}>{course.level}</span>
              <span
                style={{
                  ...heroBadge,
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 5,
                }}
              >
                <Star size={12} fill="currentColor" /> {course.rating}
              </span>
            </div>

            <h1
              style={{
                fontSize: "clamp(27px, 4vw, 40px)",
                letterSpacing: "-1px",
                lineHeight: 1.18,
                fontWeight: 800,
                maxWidth: 700,
                margin: "0 0 14px",
              }}
            >
              {course.title}
            </h1>

            <p
              style={{
                fontSize: 14,
                color: "rgba(255,255,255,.76)",
                lineHeight: 1.8,
                maxWidth: 680,
                margin: "0 0 22px",
              }}
            >
              {course.description}
            </p>

            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 9,
                flexWrap: "wrap",
                color: "rgba(255,255,255,.78)",
                fontSize: 12,
                marginBottom: 24,
              }}
            >
              <span
                style={{
                  width: 33,
                  height: 33,
                  display: "grid",
                  placeItems: "center",
                  borderRadius: "50%",
                  background: "rgba(255,255,255,.13)",
                }}
              >
                <GraduationCap size={17} />
              </span>
              <span>
                Prepared by{" "}
                <strong style={{ color: "#fff" }}>{course.instructor}</strong>
              </span>
            </div>

            <div style={{ display: "flex", gap: 11, flexWrap: "wrap" }}>
              <button
                onClick={startLearning}
                style={{
                  ...primaryButton,
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 9,
                  padding: "13px 18px",
                }}
              >
                <Play size={16} fill="currentColor" />
                {progress > 0 ? "Continue learning" : "Start learning"}
                <ArrowRight size={16} />
              </button>

              <button
                onClick={() => navigate("/student/tutor")}
                style={{
                  padding: "12px 16px",
                  border: "1px solid rgba(255,255,255,.25)",
                  background: "rgba(255,255,255,.08)",
                  color: "#fff",
                  borderRadius: 10,
                  fontSize: 13,
                  fontWeight: 650,
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 8,
                  cursor: "pointer",
                }}
              >
                <BrainCircuit size={16} /> Ask AI Tutor
              </button>
            </div>
          </div>

          <div
            style={{
              justifySelf: "center",
              width: "100%",
              maxWidth: 350,
              padding: 24,
              borderRadius: 19,
              border: "1px solid rgba(255,255,255,.17)",
              background: "rgba(255,255,255,.08)",
              backdropFilter: "blur(10px)",
            }}
          >
            <div
              style={{
                width: 62,
                height: 62,
                borderRadius: 18,
                background: `${course.accent || "#B9A36A"}30`,
                border: `1px solid ${course.accent || "#B9A36A"}88`,
                display: "grid",
                placeItems: "center",
                color: course.accent || "#B9A36A",
                marginBottom: 21,
              }}
            >
              <Icon size={31} />
            </div>

            <div style={{ fontSize: 12, color: "rgba(255,255,255,.68)" }}>
              YOUR COURSE PROGRESS
            </div>
            <div
              style={{
                display: "flex",
                alignItems: "baseline",
                gap: 7,
                marginTop: 7,
              }}
            >
              <span style={{ fontSize: 40, fontWeight: 800 }}>{progress}%</span>
              <span style={{ fontSize: 12, color: "rgba(255,255,255,.65)" }}>
                complete
              </span>
            </div>

            <div
              style={{
                height: 7,
                background: "rgba(255,255,255,.15)",
                borderRadius: 20,
                overflow: "hidden",
                margin: "15px 0 12px",
              }}
            >
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.7 }}
                style={{
                  height: "100%",
                  background: course.accent || "#B9A36A",
                  borderRadius: 20,
                }}
              />
            </div>

            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                gap: 10,
                fontSize: 12,
                color: "rgba(255,255,255,.7)",
              }}
            >
              <span>{completedCount} lessons completed</span>
              <span>{allLessons.length} lessons</span>
            </div>

            {progress === 100 && (
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 7,
                  marginTop: 18,
                  color: "#E7D8A6",
                  fontSize: 12,
                  fontWeight: 700,
                }}
              >
                <Trophy size={16} /> Course completed!
              </div>
            )}
          </div>
        </div>
      </motion.section>

      {/* Course facts */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 155px), 1fr))",
          gap: 13,
          marginBottom: 27,
        }}
      >
        {[
          { icon: BookOpen, label: "Lessons", value: allLessons.length },
          { icon: Clock3, label: "Duration", value: course.duration },
          { icon: Users, label: "Learners", value: course.students || "—" },
          { icon: Star, label: "Rating", value: `${course.rating}/5` },
        ].map((item) => {
          const FactIcon = item.icon;

          return (
            <div
              key={item.label}
              style={{
                ...pageSurface,
                padding: 17,
                display: "flex",
                alignItems: "center",
                gap: 12,
              }}
            >
              <div
                style={{
                  width: 40,
                  height: 40,
                  borderRadius: 12,
                  background: "var(--surface-soft)",
                  color: "var(--brass)",
                  display: "grid",
                  placeItems: "center",
                  flexShrink: 0,
                }}
              >
                <FactIcon size={18} />
              </div>
              <div>
                <div style={{ fontSize: 11, color: "var(--muted)" }}>
                  {item.label}
                </div>
                <div style={{ fontSize: 16, fontWeight: 750, marginTop: 4 }}>
                  {item.value}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Main content */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 340px), 1fr))",
          alignItems: "start",
          gap: 23,
        }}
      >
        <div style={{ minWidth: 0 }}>
          <section style={{ ...pageSurface, padding: 23, marginBottom: 20 }}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 10,
                marginBottom: 17,
              }}
            >
              <Target size={19} color="var(--brass)" />
              <h2 style={{ fontSize: 19, fontWeight: 750, margin: 0 }}>
                What you'll learn
              </h2>
            </div>

            <div style={{ display: "grid", gap: 13 }}>
              {course.objectives.map((objective) => (
                <div
                  key={objective}
                  style={{
                    display: "flex",
                    alignItems: "flex-start",
                    gap: 10,
                    fontSize: 13,
                    color: "var(--muted)",
                    lineHeight: 1.65,
                  }}
                >
                  <span
                    style={{
                      color: "var(--brass)",
                      marginTop: 2,
                      flexShrink: 0,
                    }}
                  >
                    <CheckCircle2 size={16} />
                  </span>
                  {objective}
                </div>
              ))}
            </div>
          </section>

          <section
            id="course-curriculum"
            style={{ ...pageSurface, padding: 23, scrollMarginTop: 25 }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "flex-start",
                gap: 15,
                flexWrap: "wrap",
                marginBottom: 19,
              }}
            >
              <div>
                <h2 style={{ fontSize: 19, fontWeight: 750, margin: 0 }}>
                  Course curriculum
                </h2>
                <p
                  style={{
                    fontSize: 12,
                    color: "var(--muted)",
                    margin: "7px 0 0",
                    lineHeight: 1.6,
                  }}
                >
                  Explore the modules and select a lesson to begin.
                </p>
              </div>

              <span
                style={{
                  borderRadius: 8,
                  padding: "7px 10px",
                  background: "var(--surface-soft)",
                  color: "var(--muted)",
                  fontSize: 11,
                }}
              >
                {course.modules.length} modules
              </span>
            </div>

            <div style={{ display: "grid", gap: 11 }}>
              {course.modules.map((module, moduleIndex) => {
                const isExpanded = expandedModules.includes(moduleIndex);
                const moduleCompleted = module.lessons.filter((_, lessonIndex) =>
                  completedLessons.includes(
                    module.lessons[lessonIndex].id
                  )
                ).length;

                return (
                  <div
                    key={module.title}
                    style={{
                      border: "1px solid var(--border)",
                      borderRadius: 12,
                      overflow: "hidden",
                    }}
                  >
                    <button
                      onClick={() => toggleModule(moduleIndex)}
                      aria-expanded={isExpanded}
                      style={{
                        width: "100%",
                        display: "flex",
                        alignItems: "center",
                        gap: 12,
                        padding: 15,
                        background: isExpanded
                          ? "var(--surface-soft)"
                          : "var(--surface)",
                        border: 0,
                        color: "var(--text)",
                        textAlign: "left",
                        cursor: "pointer",
                      }}
                    >
                      <div
                        style={{
                          width: 34,
                          height: 34,
                          borderRadius: 10,
                          display: "grid",
                          placeItems: "center",
                          background: "var(--surface-soft)",
                          color: "var(--brass)",
                          flexShrink: 0,
                          fontSize: 12,
                          fontWeight: 750,
                        }}
                      >
                        {String(moduleIndex + 1).padStart(2, "0")}
                      </div>

                      <div style={{ flex: 1, minWidth: 0 }}>
                        <div
                          style={{
                            fontSize: 13,
                            fontWeight: 700,
                            lineHeight: 1.5,
                          }}
                        >
                          {module.title}
                        </div>
                        <div
                          style={{
                            fontSize: 11,
                            color: "var(--muted)",
                            marginTop: 4,
                          }}
                        >
                          {module.lessons.length} lessons · {moduleCompleted}/
                          {module.lessons.length} completed
                        </div>
                      </div>

                      <ChevronDown
                        size={17}
                        style={{
                          color: "var(--muted)",
                          flexShrink: 0,
                          transform: isExpanded ? "rotate(180deg)" : "rotate(0)",
                          transition: "transform .2s ease",
                        }}
                      />
                    </button>

                    <AnimatePresence initial={false}>
                      {isExpanded && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.2 }}
                          style={{ overflow: "hidden" }}
                        >
                          {module.lessons.map((lesson, lessonIndex) => {
                            const lessonKey = lesson.id;
                            const isComplete =
                              completedLessons.includes(lessonKey);
                            const isSelected = selectedLesson === lessonKey;

                            return (
                              <div
                                key={lessonKey}
                                style={{
                                  display: "flex",
                                  alignItems: "center",
                                  gap: 10,
                                  padding: "13px 14px",
                                  borderTop: "1px solid var(--border)",
                                  background: isSelected
                                    ? "var(--surface-soft)"
                                    : "var(--surface)",
                                }}
                              >
                                <button
                                  onClick={() =>
                                    openLesson({
                                      ...lesson,
                                      key: lessonKey,
                                      moduleIndex,
                                      lessonIndex,
                                      moduleTitle: module.title,
                                    })
                                  }
                                  aria-label={`Open lesson ${lesson.title}`}
                                  style={{
                                    width: 34,
                                    height: 34,
                                    flexShrink: 0,
                                    borderRadius: 10,
                                    display: "grid",
                                    placeItems: "center",
                                    border: "1px solid var(--border)",
                                    background: isComplete
                                      ? "var(--brass)"
                                      : "var(--surface-soft)",
                                    color: isComplete ? "#202238" : "var(--muted)",
                                    cursor: "pointer",
                                  }}
                                >
                                  {isComplete ? (
                                    <Check size={15} />
                                  ) : (
                                    <PlayCircle size={16} />
                                  )}
                                </button>

                                <button
                                  onClick={() =>
                                    openLesson({
                                      ...lesson,
                                      key: lessonKey,
                                      moduleIndex,
                                      lessonIndex,
                                      moduleTitle: module.title,
                                    })
                                  }
                                  style={{
                                    flex: 1,
                                    minWidth: 0,
                                    border: 0,
                                    padding: 0,
                                    textAlign: "left",
                                    background: "transparent",
                                    color: "var(--text)",
                                    cursor: "pointer",
                                  }}
                                >
                                  <div
                                    style={{
                                      fontSize: 12,
                                      fontWeight: isSelected ? 750 : 550,
                                      lineHeight: 1.5,
                                    }}
                                  >
                                    {lesson.title}
                                  </div>
                                  <div
                                    style={{
                                      fontSize: 10,
                                      color: "var(--muted)",
                                      marginTop: 4,
                                    }}
                                  >
                                    {typeLabels[lesson.type] || "Lesson"} ·{" "}
                                    {formatDuration(lesson.duration)}
                                  </div>
                                </button>

                                <button
                                  disabled={progressSaving}
                                  onClick={() =>
                                    toggleLessonComplete(lessonKey)
                                  }
                                  title={
                                    isComplete
                                      ? "Mark as incomplete"
                                      : "Mark as completed"
                                  }
                                  aria-label={
                                    isComplete
                                      ? `Mark ${lesson.title} incomplete`
                                      : `Mark ${lesson.title} complete`
                                  }
                                  style={{
                                    border: 0,
                                    background: "transparent",
                                    color: isComplete
                                      ? "var(--brass)"
                                      : "var(--muted)",
                                    cursor: "pointer",
                                    padding: 5,
                                    flexShrink: 0,
                                  }}
                                >
                                  <CheckCircle2
                                    size={17}
                                    fill={
                                      isComplete
                                        ? "var(--brass)"
                                        : "transparent"
                                    }
                                    color={
                                      isComplete ? "#202238" : "var(--muted)"
                                    }
                                  />
                                </button>
                              </div>
                            );
                          })}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </section>
        </div>

        {/* Lesson panel */}
        <aside style={{ minWidth: 0 }}>
          <section
            style={{
              ...pageSurface,
              padding: 22,
              position: "sticky",
              top: 22,
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 9,
                marginBottom: 18,
              }}
            >
              <PlayCircle size={19} color="var(--brass)" />
              <h2 style={{ fontSize: 17, fontWeight: 750, margin: 0 }}>
                Lesson preview
              </h2>
            </div>

            {selectedLessonDetails ? (
              <motion.div
                key={selectedLessonDetails.key}
                initial={{ opacity: 0, y: 7 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <div
                  style={{
                    aspectRatio: "16 / 9",
                    borderRadius: 13,
                    background: course.gradient,
                    display: "grid",
                    placeItems: "center",
                    marginBottom: 17,
                    color: "#fff",
                  }}
                >
                  <div style={{ textAlign: "center" }}>
                    <div
                      style={{
                        width: 54,
                        height: 54,
                        display: "grid",
                        placeItems: "center",
                        margin: "0 auto 10px",
                        borderRadius: "50%",
                        background: "rgba(255,255,255,.14)",
                        border: "1px solid rgba(255,255,255,.25)",
                      }}
                    >
                      <Play size={23} fill="currentColor" />
                    </div>
                    <div style={{ fontSize: 11, color: "rgba(255,255,255,.75)" }}>
                      LESSON PREVIEW
                    </div>
                  </div>
                </div>

                <div
                  style={{
                    fontSize: 10,
                    color: "var(--brass)",
                    fontWeight: 750,
                    letterSpacing: 1,
                    textTransform: "uppercase",
                  }}
                >
                  {selectedLessonDetails.moduleTitle}
                </div>

                <h3
                  style={{
                    fontSize: 17,
                    lineHeight: 1.5,
                    margin: "8px 0",
                  }}
                >
                  {selectedLessonDetails.title}
                </h3>

                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 7,
                    color: "var(--muted)",
                    fontSize: 11,
                    marginBottom: 18,
                  }}
                >
                  <Clock3 size={14} />
                  {selectedLessonDetails.duration}
                  <span>·</span>
                  {typeLabels[selectedLessonDetails.type] || "Lesson"}
                </div>

                {contentLoading ? (
                  <p role="status" style={{ color: "var(--muted)", fontSize: 12 }}>
                    Preparing lesson content…
                  </p>
                ) : contentError ? (
                  <p role="alert" style={{ color: "#b42318", fontSize: 12 }}>
                    Could not load lesson content: {contentError}
                  </p>
                ) : lessonContent ? (
                  <div style={{ marginBottom: 18 }}>
                    <p style={{ fontSize: 12, lineHeight: 1.8, color: "var(--muted)", whiteSpace: "pre-wrap" }}>
                      {lessonContent.content}
                    </p>
                    <p style={{ fontSize: 12, lineHeight: 1.7, marginTop: 12 }}>
                      <strong>Try this:</strong> {lessonContent.practice}
                    </p>
                    {lessonContent.key_points?.length > 0 && (
                      <ul style={{ fontSize: 12, lineHeight: 1.7, paddingLeft: 18, color: "var(--muted)" }}>
                        {lessonContent.key_points.map((point) => <li key={point}>{point}</li>)}
                      </ul>
                    )}
                    {lessonContent.references?.map((reference) => (
                      <a
                        key={reference.url}
                        href={reference.url}
                        target="_blank"
                        rel="noreferrer"
                        style={{ display: "block", marginTop: 8, color: "var(--brass)", fontSize: 12 }}
                      >
                        {reference.title}
                      </a>
                    ))}
                  </div>
                ) : (
                <p
                  style={{
                    fontSize: 12,
                    lineHeight: 1.8,
                    color: "var(--muted)",
                    marginBottom: 18,
                  }}
                >
                  Select a lesson to load its learning material.
                </p>
                )}

                <button
                  disabled={progressSaving}
                  onClick={() =>
                    toggleLessonComplete(selectedLessonDetails.key)
                  }
                  style={{
                    width: "100%",
                    padding: "12px 14px",
                    borderRadius: 10,
                    border: "1px solid var(--border)",
                    background: completedLessons.includes(
                      selectedLessonDetails.key
                    )
                      ? "var(--surface-soft)"
                      : "var(--brass)",
                    color: completedLessons.includes(
                      selectedLessonDetails.key
                    )
                      ? "var(--text)"
                      : "#202238",
                    fontSize: 12,
                    fontWeight: 750,
                    cursor: "pointer",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: 8,
                  }}
                >
                  <CheckCircle2 size={16} />
                  {completedLessons.includes(selectedLessonDetails.key)
                    ? "Mark as incomplete"
                    : "Mark as completed"}
                </button>

                <button
                  onClick={goToNextLesson}
                  style={{
                    width: "100%",
                    marginTop: 9,
                    padding: "11px 14px",
                    borderRadius: 10,
                    border: 0,
                    background: "transparent",
                    color: "var(--brass)",
                    fontSize: 12,
                    fontWeight: 750,
                    cursor: "pointer",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: 7,
                  }}
                >
                  Next lesson <ArrowRight size={15} />
                </button>
              </motion.div>
            ) : (
              <div style={{ textAlign: "center", padding: "18px 4px" }}>
                <div
                  style={{
                    width: 62,
                    height: 62,
                    borderRadius: 18,
                    background: "var(--surface-soft)",
                    color: "var(--brass)",
                    display: "grid",
                    placeItems: "center",
                    margin: "0 auto 17px",
                  }}
                >
                  <BookOpen size={27} />
                </div>
                <h3 style={{ fontSize: 15, margin: "0 0 8px" }}>
                  Ready to begin?
                </h3>
                <p
                  style={{
                    color: "var(--muted)",
                    fontSize: 12,
                    lineHeight: 1.8,
                    margin: "0 0 18px",
                  }}
                >
                  Choose any lesson from the curriculum, or start from the
                  first incomplete lesson.
                </p>
                <button onClick={startLearning} style={primaryButton}>
                  <Play size={15} fill="currentColor" /> Start learning
                </button>
              </div>
            )}

            <div
              style={{
                borderTop: "1px solid var(--border)",
                paddingTop: 17,
                marginTop: 19,
                display: "flex",
                alignItems: "flex-start",
                gap: 10,
              }}
            >
              <div style={{ color: "var(--brass)", marginTop: 2 }}>
                <Sparkles size={16} />
              </div>
              <div>
                <div style={{ fontSize: 12, fontWeight: 750 }}>
                  Need a little help?
                </div>
                <p
                  style={{
                    color: "var(--muted)",
                    fontSize: 11,
                    lineHeight: 1.7,
                    margin: "5px 0 10px",
                  }}
                >
                  Ask the EduAgent tutor to explain concepts or help you
                  practice.
                </p>
                <button
                  onClick={() => navigate("/student/tutor")}
                  style={{
                    border: 0,
                    background: "transparent",
                    color: "var(--brass)",
                    fontSize: 11,
                    fontWeight: 750,
                    cursor: "pointer",
                    padding: 0,
                  }}
                >
                  Open AI Tutor →
                </button>
              </div>
            </div>

            <div
              style={{
                marginTop: 19,
                padding: 14,
                borderRadius: 11,
                background: "var(--surface-soft)",
                display: "flex",
                gap: 10,
                alignItems: "flex-start",
              }}
            >
              <LockKeyhole
                size={16}
                color="var(--muted)"
                style={{ marginTop: 2, flexShrink: 0 }}
              />
              <p
                style={{
                  color: "var(--muted)",
                  fontSize: 10,
                  lineHeight: 1.7,
                  margin: 0,
                }}
              >
                Your course progress is saved to your account and will be
                available when you return.
              </p>
            </div>
          </section>
        </aside>
      </div>
    </div>
  );
}

const primaryButton = {
  border: 0,
  borderRadius: 10,
  background: "var(--brass)",
  color: "#202238",
  padding: "12px 16px",
  fontSize: 12,
  fontWeight: 750,
  cursor: "pointer",
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  gap: 8,
};

const heroBadge = {
  padding: "7px 10px",
  borderRadius: 30,
  background: "rgba(255,255,255,.1)",
  border: "1px solid rgba(255,255,255,.16)",
  color: "#fff",
  fontSize: 11,
};
