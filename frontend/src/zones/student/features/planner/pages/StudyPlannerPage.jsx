
import { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  Check,
  CheckCircle2,
  Clock3,
  Edit3,
  Flame,
  Plus,
  Search,
  Target,
  Trash2,
  X,
  Zap,
  BookOpen,
  Code2,
  BrainCircuit,
  BriefcaseBusiness,
} from "lucide-react";
import { apiRequest } from "../../../../../shared/api";
import { useAuth } from "../../../../../shared/hooks/useAuth";

const initialTasks = [];

const subjectOptions = ["Java", "DSA", "React", "SQL", "Python", "AI/ML"];

const priorityStyles = {
  High: "bg-rose-500/10 text-rose-500",
  Medium: "bg-amber-500/10 text-amber-500",
  Low: "bg-emerald-500/10 text-emerald-500",
};

const subjectIcons = {
  Java: Code2,
  DSA: BrainCircuit,
  React: BookOpen,
  SQL: BriefcaseBusiness,
  Python: Code2,
  "AI/ML": BrainCircuit,
};

const today = new Date();
today.setHours(0, 0, 0, 0);

function toDateString(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function getWeekDates(referenceDate) {
  const date = new Date(referenceDate);
  const day = date.getDay();
  const mondayOffset = day === 0 ? -6 : 1 - day;
  date.setDate(date.getDate() + mondayOffset);

  return Array.from({ length: 7 }, (_, index) => {
    const current = new Date(date);
    current.setDate(date.getDate() + index);
    return current;
  });
}

function formatDate(dateString) {
  return new Date(`${dateString}T00:00:00`).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
  });
}

function formatTime(time) {
  const [hour, minute] = time.split(":").map(Number);
  const suffix = hour >= 12 ? "PM" : "AM";
  const formattedHour = hour % 12 || 12;
  return `${formattedHour}:${String(minute).padStart(2, "0")} ${suffix}`;
}

function TaskModal({ task, selectedDate, onClose, onSave, saving, error }) {
  const [form, setForm] = useState(
    task || {
      title: "",
      subject: "Java",
      date: selectedDate,
      startTime: "09:00",
      duration: 60,
      priority: "Medium",
      type: "Learning",
      completed: false,
    }
  );

  const updateField = (field, value) => {
    setForm((previous) => ({ ...previous, [field]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!form.title.trim()) return;

    onSave({
      ...form,
      title: form.title.trim(),
      duration: Number(form.duration),
    });
  };

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <motion.form
        initial={{ opacity: 0, y: 20, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        onSubmit={handleSubmit}
        className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-6 shadow-2xl"
      >
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h2 className="text-xl font-bold text-[var(--text)]">
              {task ? "Edit study task" : "Create study task"}
            </h2>
            <p className="mt-1 text-sm text-[var(--muted)]">
              Organize your next learning session.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl p-2 text-[var(--muted)] hover:bg-[var(--surface-soft)]"
          >
            <X size={20} />
          </button>
        </div>

        {error && <p role="alert" className="mb-4 text-sm text-red-600">{error}</p>}

        <div className="space-y-4">
          <div>
            <label className="mb-2 block text-xs font-semibold text-[var(--text)]">
              Task title *
            </label>
            <input
              required
              autoFocus
              value={form.title}
              onChange={(e) => updateField("title", e.target.value)}
              placeholder="e.g. Practice DSA problems"
              className="w-full rounded-xl border border-[var(--border)] bg-[var(--surface-soft)] px-4 py-3 text-sm text-[var(--text)] outline-none focus:border-[var(--brass)]"
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-2 block text-xs font-semibold text-[var(--text)]">
                Subject
              </label>
              <select
                value={form.subject}
                onChange={(e) => updateField("subject", e.target.value)}
                className="w-full rounded-xl border border-[var(--border)] bg-[var(--surface-soft)] px-3 py-3 text-sm text-[var(--text)] outline-none"
              >
                {subjectOptions.map((subject) => (
                  <option key={subject}>{subject}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-2 block text-xs font-semibold text-[var(--text)]">
                Task type
              </label>
              <select
                value={form.type}
                onChange={(e) => updateField("type", e.target.value)}
                className="w-full rounded-xl border border-[var(--border)] bg-[var(--surface-soft)] px-3 py-3 text-sm text-[var(--text)] outline-none"
              >
                {["Learning", "Practice", "Coding", "Revision", "Project"].map(
                  (type) => (
                    <option key={type}>{type}</option>
                  )
                )}
              </select>
            </div>

            <div>
              <label className="mb-2 block text-xs font-semibold text-[var(--text)]">
                Date
              </label>
              <input
                type="date"
                required
                value={form.date}
                onChange={(e) => updateField("date", e.target.value)}
                className="w-full rounded-xl border border-[var(--border)] bg-[var(--surface-soft)] px-3 py-3 text-sm text-[var(--text)] outline-none"
              />
            </div>

            <div>
              <label className="mb-2 block text-xs font-semibold text-[var(--text)]">
                Start time
              </label>
              <input
                type="time"
                required
                value={form.startTime}
                onChange={(e) => updateField("startTime", e.target.value)}
                className="w-full rounded-xl border border-[var(--border)] bg-[var(--surface-soft)] px-3 py-3 text-sm text-[var(--text)] outline-none"
              />
            </div>

            <div>
              <label className="mb-2 block text-xs font-semibold text-[var(--text)]">
                Duration (minutes)
              </label>
              <input
                type="number"
                min="15"
                max="600"
                step="15"
                value={form.duration}
                onChange={(e) => updateField("duration", e.target.value)}
                className="w-full rounded-xl border border-[var(--border)] bg-[var(--surface-soft)] px-3 py-3 text-sm text-[var(--text)] outline-none"
              />
            </div>

            <div>
              <label className="mb-2 block text-xs font-semibold text-[var(--text)]">
                Priority
              </label>
              <select
                value={form.priority}
                onChange={(e) => updateField("priority", e.target.value)}
                className="w-full rounded-xl border border-[var(--border)] bg-[var(--surface-soft)] px-3 py-3 text-sm text-[var(--text)] outline-none"
              >
                {["High", "Medium", "Low"].map((priority) => (
                  <option key={priority}>{priority}</option>
                ))}
              </select>
            </div>
          </div>
        </div>

        <div className="mt-7 flex justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl border border-[var(--border)] px-5 py-2.5 text-sm font-semibold text-[var(--muted)]"
          >
            Cancel
          </button>
          <button
            disabled={saving}
            type="submit"
            className="rounded-xl bg-[var(--ink)] px-5 py-2.5 text-sm font-semibold text-white transition hover:opacity-85 disabled:opacity-50"
          >
            {saving ? "Saving..." : task ? "Save changes" : "Create task"}
          </button>
        </div>
      </motion.form>
    </div>
  );
}

export default function StudyPlannerPage() {
  const { token } = useAuth();
  const [tasks, setTasks] = useState(initialTasks);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [selectedDate, setSelectedDate] = useState(toDateString(today));
  const [weekOffset, setWeekOffset] = useState(0);
  const [filter, setFilter] = useState("All");
  const [search, setSearch] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);

  useEffect(() => {
    let active = true;
    apiRequest("/learning/study-tasks", { token })
      .then((items) => {
        if (active) setTasks(items);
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

  const weekDates = useMemo(() => {
    const reference = new Date(today);
    reference.setDate(reference.getDate() + weekOffset * 7);
    return getWeekDates(reference);
  }, [weekOffset]);

  const selectedTasks = useMemo(() => {
    return tasks
      .filter((task) => {
        const matchesDate = task.date === selectedDate;
        const matchesFilter =
          filter === "All" ||
          (filter === "Completed" && task.completed) ||
          (filter === "Pending" && !task.completed);

        const matchesSearch =
          task.title.toLowerCase().includes(search.toLowerCase()) ||
          task.subject.toLowerCase().includes(search.toLowerCase());

        return matchesDate && matchesFilter && matchesSearch;
      })
      .sort((a, b) => a.startTime.localeCompare(b.startTime));
  }, [tasks, selectedDate, filter, search]);

  const dayTasks = tasks.filter((task) => task.date === selectedDate);
  const completedTasks = dayTasks.filter((task) => task.completed).length;
  const totalMinutes = dayTasks.reduce(
    (sum, task) => sum + task.duration,
    0
  );
  const completedMinutes = dayTasks
    .filter((task) => task.completed)
    .reduce((sum, task) => sum + task.duration, 0);

  const weekCompleted = tasks.filter(
    (task) => task.completed && weekDates.some(
      (date) => toDateString(date) === task.date
    )
  ).length;

  const openCreateModal = () => {
    setEditingTask(null);
    setModalOpen(true);
  };

  const openEditModal = (task) => {
    setEditingTask(task);
    setModalOpen(true);
  };

  const saveTask = async (form) => {
    setSaving(true);
    setError("");
    try {
      const saved = await apiRequest(
        editingTask
          ? `/learning/study-tasks/${editingTask.id}`
          : "/learning/study-tasks",
        {
          method: editingTask ? "PUT" : "POST",
          token,
          body: form,
        }
      );
      setTasks((previous) =>
        editingTask
          ? previous.map((task) => task.id === saved.id ? saved : task)
          : [...previous, saved]
      );
      setSelectedDate(form.date);
      setModalOpen(false);
      setEditingTask(null);
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setSaving(false);
    }
  };

  const toggleTask = async (taskId) => {
    if (saving) return;
    const previous = tasks;
    const task = previous.find((item) => item.id === taskId);
    if (!task) return;
    const updatedTask = { ...task, completed: !task.completed };
    setTasks(previous.map((item) => item.id === taskId ? updatedTask : item));
    setSaving(true);
    setError("");
    try {
      const saved = await apiRequest(`/learning/study-tasks/${taskId}`, {
        method: "PUT",
        token,
        body: updatedTask,
      });
      setTasks((items) => items.map((item) => item.id === taskId ? saved : item));
    } catch (requestError) {
      setTasks(previous);
      setError(requestError.message);
    } finally {
      setSaving(false);
    }
  };

  const deleteTask = async (taskId) => {
    if (saving) return;
    setSaving(true);
    setError("");
    try {
      await apiRequest(`/learning/study-tasks/${taskId}`, {
        method: "DELETE",
        token,
      });
      setTasks((previous) => previous.filter((task) => task.id !== taskId));
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setSaving(false);
    }
  };

  const goToToday = () => {
    setWeekOffset(0);
    setSelectedDate(toDateString(today));
  };

  const monthLabel = weekDates[0].toLocaleDateString("en-IN", {
    month: "long",
    year: "numeric",
  });

  return (
    <div className="min-h-screen space-y-8 pb-10">
      {error && <p role="alert" className="rounded-xl border border-red-300 bg-red-50 p-3 text-sm text-red-700">{error}</p>}
      {loading && <p role="status" className="text-sm text-[var(--muted)]">Loading study tasks...</p>}
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center"
      >
        <div>
          <div className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[var(--brass)]">
            <CalendarDays size={15} />
            Plan with purpose
          </div>
          <h1 className="text-2xl font-bold tracking-tight text-[var(--text)] sm:text-3xl">
            Study Planner
          </h1>
          <p className="mt-2 text-sm text-[var(--muted)]">
            Organize your learning sessions and stay consistent with your goals.
          </p>
        </div>

        <button
          onClick={openCreateModal}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-[var(--ink)] px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:-translate-y-0.5 hover:opacity-90"
        >
          <Plus size={18} />
          Add study task
        </button>
      </motion.div>

      {/* Summary */}
      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5">
          <div className="flex items-center justify-between">
            <span className="text-sm text-[var(--muted)]">Today's tasks</span>
            <BookOpen className="text-[var(--brass)]" size={21} />
          </div>
          <p className="mt-3 text-3xl font-bold text-[var(--text)]">
            {dayTasks.length}
          </p>
          <p className="mt-1 text-xs text-[var(--muted)]">Scheduled sessions</p>
        </div>

        <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5">
          <div className="flex items-center justify-between">
            <span className="text-sm text-[var(--muted)]">Completed</span>
            <CheckCircle2 className="text-emerald-500" size={21} />
          </div>
          <p className="mt-3 text-3xl font-bold text-[var(--text)]">
            {completedTasks}/{dayTasks.length}
          </p>
          <p className="mt-1 text-xs text-[var(--muted)]">Tasks finished today</p>
        </div>

        <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5">
          <div className="flex items-center justify-between">
            <span className="text-sm text-[var(--muted)]">Study time</span>
            <Clock3 className="text-[var(--brass)]" size={21} />
          </div>
          <p className="mt-3 text-3xl font-bold text-[var(--text)]">
            {Math.floor(totalMinutes / 60)}h {totalMinutes % 60}m
          </p>
          <p className="mt-1 text-xs text-[var(--muted)]">Scheduled today</p>
        </div>

        <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5">
          <div className="flex items-center justify-between">
            <span className="text-sm text-[var(--muted)]">Weekly progress</span>
            <Flame className="text-orange-500" size={21} />
          </div>
          <p className="mt-3 text-3xl font-bold text-[var(--text)]">
            {weekCompleted}
          </p>
          <p className="mt-1 text-xs text-[var(--muted)]">Tasks completed this week</p>
        </div>
      </section>

      {/* Weekly calendar */}
      <section className="rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-sm sm:p-6">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="font-bold text-[var(--text)]">Weekly schedule</h2>
            <p className="mt-1 text-sm text-[var(--muted)]">
              {monthLabel}
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setWeekOffset((value) => value - 1)}
              className="rounded-xl border border-[var(--border)] p-2.5 text-[var(--muted)] hover:bg-[var(--surface-soft)]"
              aria-label="Previous week"
            >
              <ArrowLeft size={17} />
            </button>
            <button
              onClick={goToToday}
              className="rounded-xl border border-[var(--border)] px-3 py-2.5 text-xs font-semibold text-[var(--text)] hover:bg-[var(--surface-soft)]"
            >
              Today
            </button>
            <button
              onClick={() => setWeekOffset((value) => value + 1)}
              className="rounded-xl border border-[var(--border)] p-2.5 text-[var(--muted)] hover:bg-[var(--surface-soft)]"
              aria-label="Next week"
            >
              <ArrowRight size={17} />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-7 gap-2">
          {weekDates.map((date) => {
            const dateString = toDateString(date);
            const isSelected = selectedDate === dateString;
            const isToday = dateString === toDateString(today);
            const count = tasks.filter((task) => task.date === dateString).length;
            const done = tasks.filter(
              (task) => task.date === dateString && task.completed
            ).length;

            return (
              <button
                key={dateString}
                onClick={() => setSelectedDate(dateString)}
                className={`flex min-w-0 flex-col items-center rounded-2xl border px-1 py-3 transition sm:py-4 ${
                  isSelected
                    ? "border-[var(--ink)] bg-[var(--ink)] text-white"
                    : "border-[var(--border)] bg-[var(--surface-soft)] text-[var(--text)] hover:border-[var(--brass)]"
                }`}
              >
                <span className={`text-[10px] font-semibold sm:text-xs ${
                  isSelected ? "text-white/65" : "text-[var(--muted)]"
                }`}>
                  {date.toLocaleDateString("en-IN", { weekday: "short" })}
                </span>

                <span className="my-2 text-lg font-bold sm:text-xl">
                  {date.getDate()}
                </span>

                <span
                  className={`h-1.5 w-1.5 rounded-full ${
                    count === 0
                      ? "bg-transparent"
                      : isSelected
                      ? "bg-[var(--brass)]"
                      : "bg-[var(--brass)]"
                  }`}
                />

                <span className={`mt-2 text-[9px] sm:text-[10px] ${
                  isSelected ? "text-white/65" : "text-[var(--muted)]"
                }`}>
                  {done}/{count} done
                </span>

                {isToday && (
                  <span className={`mt-1 text-[9px] font-bold ${
                    isSelected ? "text-[var(--brass)]" : "text-[var(--brass)]"
                  }`}>
                    TODAY
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </section>

      {/* Daily task list */}
      <section>
        <div className="mb-5 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-lg font-bold text-[var(--text)]">
              Daily study tasks
            </h2>
            <p className="mt-1 text-sm text-[var(--muted)]">
              {formatDate(selectedDate)} · {dayTasks.length} scheduled tasks ·{" "}
              {completedMinutes} minutes completed
            </p>
          </div>

          <button
            onClick={openCreateModal}
            className="inline-flex items-center gap-2 self-start rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4 py-2.5 text-xs font-semibold text-[var(--text)] transition hover:border-[var(--brass)]"
          >
            <Plus size={15} />
            Add task
          </button>
        </div>

        <div className="mb-4 flex flex-col gap-3 sm:flex-row">
          <div className="flex flex-wrap gap-2">
            {["All", "Pending", "Completed"].map((item) => (
              <button
                key={item}
                onClick={() => setFilter(item)}
                className={`rounded-xl px-4 py-2 text-xs font-semibold transition ${
                  filter === item
                    ? "bg-[var(--ink)] text-white"
                    : "border border-[var(--border)] bg-[var(--surface)] text-[var(--muted)] hover:text-[var(--text)]"
                }`}
              >
                {item}
              </button>
            ))}
          </div>

          <div className="relative sm:ml-auto sm:w-64">
            <Search
              size={16}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--muted)]"
            />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search tasks..."
              className="w-full rounded-xl border border-[var(--border)] bg-[var(--surface)] py-2.5 pl-9 pr-3 text-sm text-[var(--text)] outline-none focus:border-[var(--brass)]"
            />
          </div>
        </div>

        <div className="space-y-3">
          <AnimatePresence mode="popLayout">
            {selectedTasks.map((task) => {
              const Icon = subjectIcons[task.subject] || BookOpen;

              return (
                <motion.div
                  key={task.id}
                  layout
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, x: -15 }}
                  className={`group flex flex-col gap-4 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 transition hover:shadow-md sm:flex-row sm:items-center ${
                    task.completed ? "opacity-75" : ""
                  }`}
                >
                  <button
                    onClick={() => toggleTask(task.id)}
                    className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border transition ${
                      task.completed
                        ? "border-emerald-500 bg-emerald-500 text-white"
                        : "border-[var(--border)] text-transparent hover:border-[var(--brass)]"
                    }`}
                    aria-label={
                      task.completed ? "Mark as pending" : "Mark as completed"
                    }
                  >
                    <Check size={14} />
                  </button>

                  <div className="flex flex-1 items-center gap-3">
                    <div className="rounded-xl bg-[var(--surface-soft)] p-3 text-[var(--brass)]">
                      <Icon size={20} />
                    </div>

                    <div className="min-w-0 flex-1">
                      <h3 className={`font-semibold text-[var(--text)] ${
                        task.completed ? "line-through opacity-60" : ""
                      }`}>
                        {task.title}
                      </h3>
                      <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-[var(--muted)]">
                        <span>{task.subject}</span>
                        <span>·</span>
                        <span>{task.type}</span>
                        <span>·</span>
                        <span className="inline-flex items-center gap-1">
                          <Clock3 size={12} />
                          {formatTime(task.startTime)}
                        </span>
                        <span>·</span>
                        <span>{task.duration} min</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-3 sm:justify-end">
                    <span className={`rounded-full px-3 py-1 text-[10px] font-bold ${priorityStyles[task.priority]}`}>
                      {task.priority} priority
                    </span>

                    <div className="flex items-center gap-1 opacity-100 transition sm:opacity-0 sm:group-hover:opacity-100">
                      <button
                        onClick={() => openEditModal(task)}
                        className="rounded-lg p-2 text-[var(--muted)] hover:bg-[var(--surface-soft)] hover:text-[var(--text)]"
                        aria-label="Edit task"
                      >
                        <Edit3 size={15} />
                      </button>
                      <button
                        onClick={() => deleteTask(task.id)}
                        className="rounded-lg p-2 text-[var(--muted)] hover:bg-rose-500/10 hover:text-rose-500"
                        aria-label="Delete task"
                      >
                        <Trash2 size={15} />
                      </button>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>

          {selectedTasks.length === 0 && (
            <div className="rounded-2xl border border-dashed border-[var(--border)] bg-[var(--surface)] p-10 text-center">
              <CalendarDays
                size={32}
                className="mx-auto text-[var(--muted)]"
              />
              <h3 className="mt-3 font-bold text-[var(--text)]">
                No study tasks found
              </h3>
              <p className="mt-1 text-sm text-[var(--muted)]">
                Add a task or change your filters to see your schedule.
              </p>
              <button
                onClick={openCreateModal}
                className="mt-4 rounded-xl bg-[var(--ink)] px-4 py-2.5 text-xs font-semibold text-white"
              >
                Create a task
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Daily goal */}
      <section className="rounded-2xl border border-[var(--border)] bg-[var(--surface-soft)] p-5 sm:p-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
          <div className="rounded-xl bg-[var(--surface)] p-3 text-[var(--brass)]">
            <Target size={25} />
          </div>
          <div className="flex-1">
            <h3 className="font-bold text-[var(--text)]">
              Today's study goal
            </h3>
            <p className="mt-1 text-sm text-[var(--muted)]">
              Complete 3 hours of focused learning.
            </p>
            <div className="mt-4 h-2 overflow-hidden rounded-full bg-[var(--border)]">
              <div
                className="h-full rounded-full bg-[var(--brass)] transition-all"
                style={{
                  width: `${Math.min(100, (completedMinutes / 180) * 100)}%`,
                }}
              />
            </div>
            <div className="mt-2 flex justify-between text-xs text-[var(--muted)]">
              <span>{Math.floor(completedMinutes / 60)}h {completedMinutes % 60}m completed</span>
              <span>3h target</span>
            </div>
          </div>
          <div className="text-right">
            <p className="text-2xl font-bold text-[var(--text)]">
              {Math.round(Math.min(100, (completedMinutes / 180) * 100))}%
            </p>
            <p className="text-xs text-[var(--muted)]">Goal progress</p>
          </div>
        </div>
      </section>

      {modalOpen && (
        <TaskModal
          task={editingTask}
          selectedDate={selectedDate}
          saving={saving}
          error={error}
          onClose={() => {
            setModalOpen(false);
            setEditingTask(null);
          }}
          onSave={saveTask}
        />
      )}
    </div>
  );
}
