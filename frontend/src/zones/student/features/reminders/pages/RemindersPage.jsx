
import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Bell,
  Plus,
  Clock3,
  CalendarDays,
  CheckCircle2,
  Circle,
  Trash2,
  X,
  BookOpen,
  BrainCircuit,
  Target,
  ClipboardList,
  Sparkles,
  Search,
} from "lucide-react";

const initialReminders = [
  {
    id: 1,
    title: "Revise Java Collections",
    description: "Review List, Set, Map and their implementations.",
    date: "2026-11-05",
    time: "09:00",
    priority: "High",
    category: "Study",
    completed: false,
    icon: BookOpen,
  },
  {
    id: 2,
    title: "Practice DSA problems",
    description: "Solve 3 array and 2 binary search problems.",
    date: "2026-11-05",
    time: "17:00",
    priority: "Medium",
    category: "Practice",
    completed: false,
    icon: Target,
  },
  {
    id: 3,
    title: "Complete AI assignment",
    description: "Submit the Agentic AI architecture assignment.",
    date: "2026-11-06",
    time: "12:00",
    priority: "High",
    category: "Assignment",
    completed: false,
    icon: ClipboardList,
  },
  {
    id: 4,
    title: "Revise machine learning concepts",
    description: "Go through supervised and unsupervised learning.",
    date: "2026-11-07",
    time: "10:30",
    priority: "Low",
    category: "Study",
    completed: true,
    icon: BrainCircuit,
  },
];

const priorityStyles = {
  High: "bg-red-500/10 text-red-500",
  Medium: "bg-amber-500/10 text-amber-600",
  Low: "bg-emerald-500/10 text-emerald-600",
};

const emptyForm = {
  title: "",
  description: "",
  date: "",
  time: "",
  priority: "Medium",
  category: "Study",
};

function formatDate(date) {
  if (!date) return "";

  return new Date(`${date}T00:00:00`).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export default function RemindersPage() {
  const [reminders, setReminders] = useState(initialReminders);
  const [activeFilter, setActiveFilter] = useState("All");
  const [search, setSearch] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState(emptyForm);

  const completedCount = reminders.filter((item) => item.completed).length;
  const pendingCount = reminders.length - completedCount;

  const filteredReminders = useMemo(() => {
    return reminders
      .filter((item) => {
        const matchesFilter =
          activeFilter === "All" ||
          (activeFilter === "Pending" && !item.completed) ||
          (activeFilter === "Completed" && item.completed);

        const matchesSearch =
          item.title.toLowerCase().includes(search.toLowerCase()) ||
          item.description.toLowerCase().includes(search.toLowerCase());

        return matchesFilter && matchesSearch;
      })
      .sort((a, b) => {
        return `${a.date} ${a.time}`.localeCompare(`${b.date} ${b.time}`);
      });
  }, [reminders, activeFilter, search]);

  const toggleReminder = (id) => {
    setReminders((previous) =>
      previous.map((item) =>
        item.id === id
          ? { ...item, completed: !item.completed }
          : item
      )
    );
  };

  const deleteReminder = (id) => {
    setReminders((previous) =>
      previous.filter((item) => item.id !== id)
    );
  };

  const handleCreate = (event) => {
    event.preventDefault();

    if (!form.title.trim() || !form.date || !form.time) return;

    const newReminder = {
      ...form,
      id: Date.now(),
      completed: false,
      title: form.title.trim(),
      description: form.description.trim(),
      icon: form.category === "Assignment"
        ? ClipboardList
        : form.category === "Practice"
        ? Target
        : BookOpen,
    };

    setReminders((previous) => [...previous, newReminder]);
    setForm(emptyForm);
    setModalOpen(false);
  };

  return (
    <div className="min-h-screen space-y-7 pb-12">

      {/* Header */}
      <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
        <div>
          <div className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[var(--brass)]">
            <Bell size={14} />
            Personal productivity
          </div>

          <h1 className="text-2xl font-bold tracking-tight text-[var(--text)] sm:text-3xl">
            My Reminders
          </h1>

          <p className="mt-2 max-w-xl text-sm leading-6 text-[var(--muted)]">
            Keep track of your learning goals, assignments and important study
            activities.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setModalOpen(true)}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-[var(--ink)] px-5 py-3 text-sm font-semibold text-white transition hover:opacity-90"
        >
          <Plus size={17} />
          Add Reminder
        </button>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {[
          {
            label: "Total reminders",
            value: reminders.length,
            icon: Bell,
          },
          {
            label: "Pending reminders",
            value: pendingCount,
            icon: Clock3,
          },
          {
            label: "Completed",
            value: completedCount,
            icon: CheckCircle2,
          },
        ].map((item, index) => {
          const Icon = item.icon;

          return (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.08 }}
              className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5"
            >
              <div className="flex items-center justify-between">
                <span className="text-sm text-[var(--muted)]">
                  {item.label}
                </span>
                <div className="rounded-xl bg-[var(--surface-soft)] p-2.5 text-[var(--brass)]">
                  <Icon size={18} />
                </div>
              </div>

              <p className="mt-4 text-3xl font-bold text-[var(--text)]">
                {item.value}
              </p>
            </motion.div>
          );
        })}
      </div>

      {/* Productivity banner */}
      <div className="relative overflow-hidden rounded-2xl bg-[var(--ink)] p-6 text-white sm:p-7">
        <div className="pointer-events-none absolute -right-10 -top-16 h-52 w-52 rounded-full border-[35px] border-white/5" />

        <div className="relative flex items-center gap-4">
          <div className="rounded-2xl bg-white/10 p-3 text-[var(--brass)]">
            <Sparkles size={25} />
          </div>

          <div>
            <h2 className="text-lg font-bold">Stay consistent with your goals</h2>
            <p className="mt-1 text-sm text-white/65">
              Small learning sessions every day lead to meaningful progress.
            </p>
          </div>
        </div>
      </div>

      {/* Search and filters */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-2">
          {["All", "Pending", "Completed"].map((filter) => (
            <button
              key={filter}
              type="button"
              onClick={() => setActiveFilter(filter)}
              className={`rounded-xl px-4 py-2.5 text-xs font-semibold transition ${
                activeFilter === filter
                  ? "bg-[var(--ink)] text-white"
                  : "border border-[var(--border)] bg-[var(--surface)] text-[var(--muted)] hover:bg-[var(--surface-soft)]"
              }`}
            >
              {filter}
              {filter === "Pending" && ` (${pendingCount})`}
              {filter === "Completed" && ` (${completedCount})`}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3.5 py-2.5 sm:w-64">
          <Search size={16} className="text-[var(--muted)]" />
          <input
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search reminders..."
            className="min-w-0 flex-1 bg-transparent text-sm text-[var(--text)] outline-none placeholder:text-[var(--muted)]"
          />
        </div>
      </div>

      {/* Reminder list */}
      <div className="space-y-3">
        <AnimatePresence mode="popLayout">
          {filteredReminders.map((item) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, x: -15 }}
                className={`group flex flex-col gap-4 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 transition hover:border-[var(--brass)]/50 sm:flex-row sm:items-center ${
                  item.completed ? "opacity-65" : ""
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggleReminder(item.id)}
                  aria-label={item.completed ? "Mark as pending" : "Mark as completed"}
                  className="shrink-0 text-[var(--brass)]"
                >
                  {item.completed ? (
                    <CheckCircle2 size={23} />
                  ) : (
                    <Circle size={23} />
                  )}
                </button>

                <div className="flex min-w-0 flex-1 items-start gap-4">
                  <div className="hidden rounded-xl bg-[var(--surface-soft)] p-3 text-[var(--brass)] sm:block">
                    <Icon size={21} />
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className={`text-sm font-bold text-[var(--text)] ${
                        item.completed ? "line-through" : ""
                      }`}>
                        {item.title}
                      </h3>

                      <span className={`rounded-md px-2 py-1 text-[10px] font-bold ${priorityStyles[item.priority]}`}>
                        {item.priority}
                      </span>

                      {item.completed && (
                        <span className="rounded-md bg-emerald-500/10 px-2 py-1 text-[10px] font-bold text-emerald-600">
                          Completed
                        </span>
                      )}
                    </div>

                    <p className="mt-1 text-xs leading-5 text-[var(--muted)]">
                      {item.description}
                    </p>

                    <div className="mt-3 flex flex-wrap items-center gap-4 text-[11px] text-[var(--muted)]">
                      <span className="flex items-center gap-1.5">
                        <CalendarDays size={13} />
                        {formatDate(item.date)}
                      </span>

                      <span className="flex items-center gap-1.5">
                        <Clock3 size={13} />
                        {item.time}
                      </span>

                      <span>{item.category}</span>
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => deleteReminder(item.id)}
                  aria-label={`Delete ${item.title}`}
                  title="Delete reminder"
                  className="self-end rounded-lg p-2 text-[var(--muted)] transition hover:bg-red-500/10 hover:text-red-500 sm:self-center"
                >
                  <Trash2 size={17} />
                </button>
              </motion.div>
            );
          })}
        </AnimatePresence>

        {filteredReminders.length === 0 && (
          <div className="rounded-2xl border border-dashed border-[var(--border)] bg-[var(--surface)] px-5 py-14 text-center">
            <Bell size={30} className="mx-auto text-[var(--muted)]" />
            <h3 className="mt-4 font-semibold text-[var(--text)]">
              No reminders found
            </h3>
            <p className="mt-2 text-sm text-[var(--muted)]">
              Try another search or create a new reminder.
            </p>
          </div>
        )}
      </div>

      {/* Create reminder modal */}
      <AnimatePresence>
        {modalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onMouseDown={(event) => {
              if (event.target === event.currentTarget) {
                setModalOpen(false);
              }
            }}
            className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-black/55 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 15, scale: 0.97 }}
              className="my-auto w-full max-w-lg rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 shadow-2xl"
            >
              <div className="mb-6 flex items-center justify-between">
                <div>
                  <h2 className="text-lg font-bold text-[var(--text)]">
                    Create Reminder
                  </h2>
                  <p className="mt-1 text-xs text-[var(--muted)]">
                    Add a new activity to your learning schedule.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  aria-label="Close modal"
                  className="rounded-lg p-2 text-[var(--muted)] hover:bg-[var(--surface-soft)]"
                >
                  <X size={19} />
                </button>
              </div>

              <form onSubmit={handleCreate} className="space-y-4">
                <div>
                  <label className="mb-2 block text-xs font-semibold text-[var(--text)]">
                    Reminder title *
                  </label>
                  <input
                    required
                    value={form.title}
                    onChange={(event) =>
                      setForm({ ...form, title: event.target.value })
                    }
                    placeholder="e.g. Practice Java programming"
                    className="w-full rounded-xl border border-[var(--border)] bg-[var(--surface-soft)] px-4 py-3 text-sm text-[var(--text)] outline-none focus:border-[var(--brass)]"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-xs font-semibold text-[var(--text)]">
                    Description
                  </label>
                  <textarea
                    rows={3}
                    value={form.description}
                    onChange={(event) =>
                      setForm({ ...form, description: event.target.value })
                    }
                    placeholder="What do you need to remember?"
                    className="w-full resize-none rounded-xl border border-[var(--border)] bg-[var(--surface-soft)] px-4 py-3 text-sm text-[var(--text)] outline-none focus:border-[var(--brass)]"
                  />
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-2 block text-xs font-semibold text-[var(--text)]">
                      Date *
                    </label>
                    <input
                      required
                      type="date"
                      min={new Date().toLocaleDateString("en-CA")}
                      value={form.date}
                      onChange={(event) =>
                        setForm({ ...form, date: event.target.value })
                      }
                      className="w-full rounded-xl border border-[var(--border)] bg-[var(--surface-soft)] px-3 py-3 text-sm text-[var(--text)] outline-none"
                    />
                  </div>

                  <div>
                    <label className="mb-2 block text-xs font-semibold text-[var(--text)]">
                      Time *
                    </label>
                    <input
                      required
                      type="time"
                      value={form.time}
                      onChange={(event) =>
                        setForm({ ...form, time: event.target.value })
                      }
                      className="w-full rounded-xl border border-[var(--border)] bg-[var(--surface-soft)] px-3 py-3 text-sm text-[var(--text)] outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-2 block text-xs font-semibold text-[var(--text)]">
                      Priority
                    </label>
                    <select
                      value={form.priority}
                      onChange={(event) =>
                        setForm({ ...form, priority: event.target.value })
                      }
                      className="w-full rounded-xl border border-[var(--border)] bg-[var(--surface-soft)] px-3 py-3 text-sm text-[var(--text)] outline-none"
                    >
                      <option>Low</option>
                      <option>Medium</option>
                      <option>High</option>
                    </select>
                  </div>

                  <div>
                    <label className="mb-2 block text-xs font-semibold text-[var(--text)]">
                      Category
                    </label>
                    <select
                      value={form.category}
                      onChange={(event) =>
                        setForm({ ...form, category: event.target.value })
                      }
                      className="w-full rounded-xl border border-[var(--border)] bg-[var(--surface-soft)] px-3 py-3 text-sm text-[var(--text)] outline-none"
                    >
                      <option>Study</option>
                      <option>Practice</option>
                      <option>Assignment</option>
                    </select>
                  </div>
                </div>

                <div className="flex gap-3 pt-3">
                  <button
                    type="button"
                    onClick={() => setModalOpen(false)}
                    className="flex-1 rounded-xl border border-[var(--border)] px-4 py-3 text-sm font-semibold text-[var(--text)] transition hover:bg-[var(--surface-soft)]"
                  >
                    Cancel
                  </button>

                  <button
                    type="submit"
                    className="flex-1 rounded-xl bg-[var(--ink)] px-4 py-3 text-sm font-semibold text-white transition hover:opacity-90"
                  >
                    Save Reminder
                  </button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
