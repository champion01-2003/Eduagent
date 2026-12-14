
import { useMemo, useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowRight, CalendarDays, CheckCircle2, Clock3, FileText,
  Filter, Paperclip, Plus, Search, Send, UploadCloud, X
} from "lucide-react";

const initialAssignments = [
  {
    id: 1,
    title: "Build a Responsive Portfolio",
    course: "Web Development",
    description: "Create a responsive portfolio website with About, Skills, Projects, and Contact sections.",
    dueDate: "2026-11-08",
    points: 100,
    status: "Pending",
    priority: "High",
    type: "Project"
  },
  {
    id: 2,
    title: "Java OOP Practice Set",
    course: "Java Programming",
    description: "Solve questions covering inheritance, abstraction, interfaces, and polymorphism.",
    dueDate: "2026-11-05",
    points: 50,
    status: "Pending",
    priority: "Medium",
    type: "Practice"
  },
  {
    id: 3,
    title: "SQL Queries and Joins",
    course: "Database Systems",
    description: "Write queries using joins, grouping, aggregate functions, and subqueries.",
    dueDate: "2026-11-12",
    points: 75,
    status: "Pending",
    priority: "Medium",
    type: "Exercise"
  },
  {
    id: 4,
    title: "DSA Complexity Analysis",
    course: "Data Structures",
    description: "Analyze the time and space complexity of selected searching and sorting algorithms.",
    dueDate: "2026-11-03",
    points: 60,
    status: "Submitted",
    priority: "High",
    type: "Written"
  },
  {
    id: 5,
    title: "AI Learning Reflection",
    course: "Artificial Intelligence",
    description: "Explain how an AI learning assistant can personalize a learner's study plan.",
    dueDate: "2026-10-29",
    points: 40,
    status: "Graded",
    priority: "Low",
    type: "Written",
    grade: 36
  }
];

const filters = ["All", "Pending", "Submitted", "Graded", "Overdue"];

function formatDate(dateString) {
  return new Date(`${dateString}T12:00:00`).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric"
  });
}

function getStatus(assignment) {
  if (assignment.status === "Submitted" || assignment.status === "Graded") {
    return assignment.status;
  }

  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const due = new Date(`${assignment.dueDate}T00:00:00`);

  return due < today ? "Overdue" : "Pending";
}

function StatusBadge({ status }) {
  const styles = {
    Pending: { color: "#b77928", background: "rgba(183,121,40,.12)" },
    Submitted: { color: "#477ac1", background: "rgba(71,122,193,.12)" },
    Graded: { color: "#33876b", background: "rgba(51,135,107,.12)" },
    Overdue: { color: "#c85f5f", background: "rgba(200,95,95,.12)" }
  };

  return (
    <span
      className="rounded-full px-3 py-1.5 text-xs font-semibold"
      style={styles[status] || styles.Pending}
    >
      {status}
    </span>
  );
}

export default function AssignmentsPage() {
  const [assignments, setAssignments] = useState(initialAssignments);
  const [activeFilter, setActiveFilter] = useState("All");
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState(null);
  const [submissionText, setSubmissionText] = useState("");
  const [attachment, setAttachment] = useState(null);
  const [notice, setNotice] = useState("");
  const fileRef = useRef(null);

  const cardStyle = {
    background: "var(--surface)",
    borderColor: "var(--border)"
  };

  const mutedStyle = { color: "var(--muted)" };

  const visibleAssignments = useMemo(() => {
    return assignments.filter((assignment) => {
      const status = getStatus(assignment);
      const matchesFilter =
        activeFilter === "All" || status === activeFilter;

      const query = search.toLowerCase();
      const matchesSearch =
        assignment.title.toLowerCase().includes(query) ||
        assignment.course.toLowerCase().includes(query) ||
        assignment.description.toLowerCase().includes(query);

      return matchesFilter && matchesSearch;
    });
  }, [assignments, activeFilter, search]);

  const pendingCount = assignments.filter(
    (a) => getStatus(a) === "Pending"
  ).length;

  const submittedCount = assignments.filter(
    (a) => getStatus(a) === "Submitted"
  ).length;

  const gradedAssignments = assignments.filter(
    (a) => a.status === "Graded"
  );

  const averageGrade = gradedAssignments.length
    ? Math.round(
        gradedAssignments.reduce(
          (sum, a) => sum + (a.grade / a.points) * 100,
          0
        ) / gradedAssignments.length
      )
    : 0;

  function openSubmission(assignment) {
    setSelected(assignment);
    setSubmissionText(assignment.submissionText || "");
    setAttachment(null);
    setNotice("");
  }

  function submitAssignment() {
    if (!submissionText.trim() && !attachment) {
      setNotice("Add a written response or select a file before submitting.");
      return;
    }

    setAssignments((current) =>
      current.map((assignment) =>
        assignment.id === selected.id
          ? {
              ...assignment,
              status: "Submitted",
              submissionText: submissionText.trim(),
              attachmentName: attachment?.name || assignment.attachmentName,
              submittedAt: new Date().toISOString()
            }
          : assignment
      )
    );

    setSelected(null);
    setNotice("");
    setActiveFilter("All");
  }

  return (
    <div className="space-y-8 pb-10">
      <motion.header
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col justify-between gap-5 md:flex-row md:items-end"
      >
        <div>
          <div
            className="mb-3 inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-semibold"
            style={{
              borderColor: "var(--border)",
              color: "var(--brass)",
              background: "var(--surface)"
            }}
          >
            <FileText size={14} />
            Learning tasks
          </div>

          <h1
            className="text-3xl font-semibold tracking-tight sm:text-4xl"
            style={{ color: "var(--text)" }}
          >
            Assignments
          </h1>

          <p className="mt-2 max-w-2xl text-sm leading-6 sm:text-base" style={mutedStyle}>
            Keep your learning on track, meet deadlines, and review your submitted work.
          </p>
        </div>

        <button
          onClick={() => {
            setActiveFilter("Pending");
            setSearch("");
          }}
          className="inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold text-white"
          style={{ background: "var(--ink)" }}
        >
          <Clock3 size={16} />
          View pending work
        </button>
      </motion.header>

      {/* Summary cards */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {[
          {
            label: "Total assignments",
            value: assignments.length,
            description: "Across your courses",
            icon: FileText
          },
          {
            label: "Pending",
            value: pendingCount,
            description: "Ready for your attention",
            icon: Clock3
          },
          {
            label: "Submitted",
            value: submittedCount,
            description: "Awaiting evaluation",
            icon: Send
          },
          {
            label: "Average grade",
            value: `${averageGrade}%`,
            description: "From graded assignments",
            icon: CheckCircle2
          }
        ].map((item, index) => {
          const Icon = item.icon;

          return (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.06 }}
              className="rounded-2xl border p-5"
              style={cardStyle}
            >
              <div className="flex items-center justify-between">
                <span className="text-sm" style={mutedStyle}>{item.label}</span>
                <Icon size={19} color="var(--brass)" />
              </div>

              <p
                className="mt-3 text-3xl font-semibold"
                style={{ color: "var(--text)" }}
              >
                {item.value}
              </p>

              <p className="mt-1 text-xs" style={mutedStyle}>{item.description}</p>
            </motion.div>
          );
        })}
      </div>

      {/* Assignment list */}
      <section className="rounded-3xl border p-5 sm:p-6" style={cardStyle}>
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h2 className="text-lg font-semibold" style={{ color: "var(--text)" }}>
              Your coursework
            </h2>
            <p className="mt-1 text-sm" style={mutedStyle}>
              Track deadlines and manage submissions.
            </p>
          </div>

          <div className="relative w-full lg:max-w-xs">
            <Search
              size={17}
              className="absolute left-3 top-1/2 -translate-y-1/2"
              style={mutedStyle}
            />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search assignments..."
              className="w-full rounded-xl border py-3 pl-10 pr-4 text-sm outline-none focus:ring-2"
              style={{
                borderColor: "var(--border)",
                background: "var(--surface-soft)",
                color: "var(--text)"
              }}
            />
          </div>
        </div>

        <div className="mt-5 flex flex-wrap items-center gap-2">
          <Filter size={15} style={mutedStyle} />
          {filters.map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className="rounded-full border px-3.5 py-2 text-xs font-semibold transition"
              style={{
                background: activeFilter === filter ? "var(--brass)" : "var(--surface)",
                color: activeFilter === filter ? "#fff" : "var(--muted)",
                borderColor: activeFilter === filter ? "var(--brass)" : "var(--border)"
              }}
            >
              {filter}
            </button>
          ))}
        </div>

        <div className="mt-6 space-y-4">
          {visibleAssignments.map((assignment, index) => {
            const status = getStatus(assignment);

            return (
              <motion.article
                key={assignment.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.04 }}
                className="rounded-2xl border p-4 sm:p-5"
                style={cardStyle}
              >
                <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
                  <div
                    className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl"
                    style={{
                      background: "var(--surface-soft)",
                      color: "var(--brass)"
                    }}
                  >
                    <FileText size={23} />
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3
                        className="text-base font-semibold"
                        style={{ color: "var(--text)" }}
                      >
                        {assignment.title}
                      </h3>
                      <StatusBadge status={status} />
                    </div>

                    <p className="mt-1 text-xs font-semibold" style={{ color: "var(--brass)" }}>
                      {assignment.course}
                    </p>

                    <p className="mt-3 text-sm leading-6" style={mutedStyle}>
                      {assignment.description}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-xs" style={mutedStyle}>
                      <span className="inline-flex items-center gap-1.5">
                        <CalendarDays size={14} />
                        Due {formatDate(assignment.dueDate)}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <AwardIcon />
                        {assignment.points} points
                      </span>
                      <span>Type: {assignment.type}</span>
                    </div>

                    {assignment.attachmentName && (
                      <p className="mt-2 inline-flex items-center gap-1.5 text-xs" style={mutedStyle}>
                        <Paperclip size={13} />
                        {assignment.attachmentName}
                      </p>
                    )}

                    {assignment.status === "Graded" && (
                      <p className="mt-3 text-sm font-semibold" style={{ color: "#33876b" }}>
                        Grade: {assignment.grade}/{assignment.points}
                      </p>
                    )}
                  </div>

                  <div className="sm:pt-1">
                    {status === "Pending" || status === "Overdue" ? (
                      <button
                        onClick={() => openSubmission(assignment)}
                        className="inline-flex w-full items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold text-white sm:w-auto"
                        style={{ background: "var(--ink)" }}
                      >
                        Submit work <ArrowRight size={15} />
                      </button>
                    ) : (
                      <button
                        onClick={() => openSubmission(assignment)}
                        className="w-full rounded-xl border px-4 py-3 text-sm font-semibold sm:w-auto"
                        style={{
                          borderColor: "var(--border)",
                          color: "var(--text)"
                        }}
                      >
                        View submission
                      </button>
                    )}
                  </div>
                </div>
              </motion.article>
            );
          })}

          {visibleAssignments.length === 0 && (
            <div className="py-12 text-center">
              <Search size={28} className="mx-auto" style={mutedStyle} />
              <p className="mt-3 font-semibold" style={{ color: "var(--text)" }}>
                No assignments found
              </p>
              <p className="mt-1 text-sm" style={mutedStyle}>
                Try a different search term or status filter.
              </p>
              <button
                onClick={() => {
                  setSearch("");
                  setActiveFilter("All");
                }}
                className="mt-4 text-sm font-semibold"
                style={{ color: "var(--brass)" }}
              >
                Clear filters
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Submission modal */}
      {selected && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto p-4"
          style={{ background: "rgba(8,12,24,.65)" }}
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) setSelected(null);
          }}
        >
          <motion.div
            initial={{ opacity: 0, y: 15, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            className="my-auto w-full max-w-2xl rounded-3xl border p-5 shadow-2xl sm:p-7"
            style={cardStyle}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-widest" style={{ color: "var(--brass)" }}>
                  Assignment submission
                </p>
                <h2 className="mt-2 text-xl font-semibold" style={{ color: "var(--text)" }}>
                  {selected.title}
                </h2>
                <p className="mt-1 text-sm" style={mutedStyle}>
                  Due {formatDate(selected.dueDate)}
                </p>
              </div>
              <button
                onClick={() => setSelected(null)}
                className="rounded-xl border p-2"
                style={{ borderColor: "var(--border)", color: "var(--muted)" }}
                aria-label="Close submission form"
              >
                <X size={18} />
              </button>
            </div>

            <div className="mt-6">
              <label className="mb-2 block text-sm font-semibold" style={{ color: "var(--text)" }}>
                Written response or project link
              </label>
              <textarea
                value={submissionText}
                onChange={(e) => setSubmissionText(e.target.value)}
                rows={5}
                placeholder="Describe your work, add your solution, or paste a project link..."
                className="w-full resize-y rounded-2xl border p-4 text-sm outline-none focus:ring-2"
                style={{
                  borderColor: "var(--border)",
                  background: "var(--surface-soft)",
                  color: "var(--text)"
                }}
              />
            </div>

            <div className="mt-5">
              <input
                ref={fileRef}
                type="file"
                className="hidden"
                accept=".pdf,.doc,.docx,.txt,.zip,.java,.js,.py,.html,.css"
                onChange={(e) => setAttachment(e.target.files?.[0] || null)}
              />

              <button
                onClick={() => fileRef.current?.click()}
                className="flex w-full flex-col items-center justify-center rounded-2xl border border-dashed p-6 text-center transition"
                style={{
                  borderColor: "var(--brass)",
                  background: "var(--surface-soft)",
                  color: "var(--text)"
                }}
              >
                <UploadCloud size={26} style={{ color: "var(--brass)" }} />
                <span className="mt-2 text-sm font-semibold">
                  {attachment ? attachment.name : selected.attachmentName || "Choose a file to attach"}
                </span>
                <span className="mt-1 text-xs" style={mutedStyle}>
                  PDF, DOC, TXT, ZIP or source code
                </span>
              </button>

              {attachment && (
                <button
                  onClick={() => {
                    setAttachment(null);
                    if (fileRef.current) fileRef.current.value = "";
                  }}
                  className="mt-2 inline-flex items-center gap-1 text-xs"
                  style={{ color: "#c85f5f" }}
                >
                  <X size={13} /> Remove selected file
                </button>
              )}
            </div>

            {notice && (
              <p className="mt-4 text-sm" style={{ color: "#c85f5f" }}>{notice}</p>
            )}

            <div className="mt-6 flex flex-wrap justify-end gap-3">
              <button
                onClick={() => setSelected(null)}
                className="rounded-xl border px-4 py-3 text-sm font-semibold"
                style={{ borderColor: "var(--border)", color: "var(--text)" }}
              >
                Cancel
              </button>
              <button
                onClick={submitAssignment}
                className="inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold text-white"
                style={{ background: "var(--ink)" }}
              >
                <Send size={15} /> Submit assignment
              </button>
            </div>

            <p className="mt-4 text-xs leading-5" style={mutedStyle}>
              Demo mode: the selected file stays in your browser session and is not uploaded to a server.
            </p>
          </motion.div>
        </div>
      )}

      <p className="text-xs leading-5" style={mutedStyle}>
        Assignment records and submissions currently use frontend demo data. Connect your backend to load official deadlines, upload files, and persist submissions.
      </p>
    </div>
  );
}

function AwardIcon() {
  return <CheckCircle2 size={14} />;
}
