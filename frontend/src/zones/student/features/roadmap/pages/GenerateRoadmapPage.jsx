import { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  Clock3,
  Code2,
  Compass,
  GraduationCap,
  Lightbulb,
  Sparkles,
  Target,
  WandSparkles,
  Loader2,
} from "lucide-react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { apiRequest } from "../../../../../shared/api";
import { useAuth } from "../../../../../shared/hooks/useAuth";

const initialForm = {
  goal: "",
  level: "Beginner",
  duration: "8 weeks",
  hours: "1 hour",
  preference: "Project-based",
};

const levels = [
  {
    value: "Beginner",
    description: "I'm starting from the basics",
  },
  {
    value: "Intermediate",
    description: "I know the fundamentals",
  },
  {
    value: "Advanced",
    description: "I want to master advanced concepts",
  },
];

const durations = ["2 weeks", "4 weeks", "8 weeks", "12 weeks", "6 months"];

const studyHours = [
  "30 minutes",
  "1 hour",
  "2 hours",
  "3+ hours",
];

const preferences = [
  { value: "Theory-first", label: "Concepts first", icon: BookOpen },
  { value: "Project-based", label: "Build projects", icon: Code2 },
  { value: "Practice-based", label: "Practice problems", icon: Target },
];

function FieldLabel({ children, optional = false }) {
  return (
    <label className="mb-2 block text-sm font-semibold">
      {children}
      {optional && (
        <span
          className="ml-2 text-xs font-normal"
          style={{ color: "var(--muted)" }}
        >
          Optional
        </span>
      )}
    </label>
  );
}

function SelectionCard({ selected, onClick, children }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={selected}
      className="relative rounded-xl border p-4 text-left transition hover:-translate-y-0.5"
      style={{
        backgroundColor: selected
          ? "var(--surface-soft)"
          : "var(--surface)",
        borderColor: selected ? "var(--brass)" : "var(--border)",
        boxShadow: selected
          ? "0 0 0 1px var(--brass)"
          : "none",
        color: "var(--text)",
      }}
    >
      {children}
      {selected && (
        <span
          className="absolute right-3 top-3 flex h-5 w-5 items-center justify-center rounded-full"
          style={{
            backgroundColor: "var(--brass)",
            color: "#20243A",
          }}
        >
          <Check size={12} strokeWidth={3} />
        </span>
      )}
    </button>
  );
}

export default function GenerateRoadmapPage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { token } = useAuth();
  const [form, setForm] = useState(() => ({
    ...initialForm,
    goal: searchParams.get("goal") || "",
  }));
  const [error, setError] = useState("");
  const [generating, setGenerating] = useState(false);

  const updateField = (field, value) => {
    setForm((current) => ({ ...current, [field]: value }));
    setError("");
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!form.goal.trim()) {
      setError("Please enter a learning goal to continue.");
      return;
    }

    if (form.goal.trim().length < 3) {
      setError("Your learning goal should contain at least 3 characters.");
      return;
    }

    setGenerating(true);
    setError("");
    try {
      const roadmap = await apiRequest("/learning/roadmaps", {
        method: "POST",
        token,
        body: { ...form, goal: form.goal.trim() },
      });
      if (!roadmap?.id) {
        throw new Error("The roadmap service returned an invalid roadmap.");
      }
      navigate(`/student/roadmap/${roadmap.id}`);
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setGenerating(false);
    }
  };

  return (
    <div
      className="mx-auto max-w-6xl space-y-7 pb-10"
      style={{ color: "var(--text)" }}
    >
      {/* Back navigation */}
      <button
        type="button"
        onClick={() => navigate("/student/roadmaps")}
        className="inline-flex items-center gap-2 text-sm font-medium transition hover:opacity-75"
        style={{ color: "var(--muted)" }}
      >
        <ArrowLeft size={17} />
        Back to My Roadmaps
      </button>

      {/* Header */}
      <motion.header
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative overflow-hidden rounded-3xl p-6 sm:p-9"
        style={{
          background:
            "linear-gradient(120deg, #202640 0%, #303653 58%, #46405F 100%)",
          color: "#F7F5EF",
        }}
      >
        <div
          className="pointer-events-none absolute -right-12 -top-16 h-56 w-56 rounded-full"
          style={{ backgroundColor: "rgba(214,198,142,0.12)" }}
        />
        <div
          className="pointer-events-none absolute -bottom-24 right-1/3 h-48 w-48 rounded-full"
          style={{ backgroundColor: "rgba(124,143,247,0.12)" }}
        />

        <div className="relative max-w-3xl">
          <span
            className="inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-semibold"
            style={{
              color: "#E7D8A6",
              backgroundColor: "rgba(231,216,166,0.12)",
            }}
          >
            <Sparkles size={14} />
            AI-POWERED ROADMAP CREATOR
          </span>

          <h1 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl">
            Shape a learning path tailored to your ambitions.
          </h1>

          <p className="mt-3 text-base leading-7 opacity-85">
            Tell us what you want to achieve, your current level, and your preferred study schedule.
            Our Agentic AI Planner synthesizes a milestone-driven curriculum with actionable modules and lessons.
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-5 text-xs opacity-75">
            <span className="inline-flex items-center gap-2">
              <Compass size={15} />
              Goal-focused roadmap
            </span>
            <span className="inline-flex items-center gap-2">
              <Clock3 size={15} />
              Your own pace
            </span>
            <span className="inline-flex items-center gap-2">
              <GraduationCap size={15} />
              Structured learning
            </span>
          </div>
        </div>
      </motion.header>

      <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[minmax(0,1fr)_320px]">
        {/* Main form */}
        <motion.form
          onSubmit={handleSubmit}
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-6 rounded-2xl border p-5 sm:p-7"
          style={{
            backgroundColor: "var(--surface)",
            borderColor: "var(--border)",
          }}
        >
          <div>
            <div className="flex items-center gap-3">
              <span
                className="flex h-10 w-10 items-center justify-center rounded-xl"
                style={{
                  color: "var(--brass)",
                  backgroundColor: "var(--surface-soft)",
                }}
              >
                <Compass size={20} />
              </span>
              <div>
                <h2 className="text-lg font-bold">Your learning goal</h2>
                <p className="mt-1 text-sm" style={{ color: "var(--muted)" }}>
                  Start with what you want to accomplish.
                </p>
              </div>
            </div>

            <div className="mt-5">
              <FieldLabel>What do you want to learn?</FieldLabel>
              <textarea
                value={form.goal}
                onChange={(event) => updateField("goal", event.target.value)}
                placeholder="For example: Learn Java and DSA to prepare for technical interviews..."
                rows={4}
                maxLength={500}
                aria-invalid={Boolean(error)}
                className="w-full resize-y rounded-xl border px-4 py-3 text-sm leading-6 outline-none transition focus:ring-2"
                style={{
                  backgroundColor: "var(--surface-soft)",
                  borderColor: error ? "#DC6262" : "var(--border)",
                  color: "var(--text)",
                  "--tw-ring-color": "var(--brass)",
                }}
              />

              <div className="mt-2 flex items-start justify-between gap-3">
                {error ? (
                  <p className="text-xs text-red-500">{error}</p>
                ) : (
                  <p className="text-xs" style={{ color: "var(--muted)" }}>
                    Be specific for a more useful learning plan.
                  </p>
                )}
                <span
                  className="shrink-0 text-xs"
                  style={{ color: "var(--muted)" }}
                >
                  {form.goal.length}/500
                </span>
              </div>
            </div>
          </div>

          <div
            className="border-t pt-6"
            style={{ borderColor: "var(--border)" }}
          >
            <FieldLabel>What is your current level?</FieldLabel>
            <div className="grid gap-3 sm:grid-cols-3">
              {levels.map((level) => (
                <SelectionCard
                  key={level.value}
                  selected={form.level === level.value}
                  onClick={() => updateField("level", level.value)}
                >
                  <p className="pr-5 text-sm font-bold">{level.value}</p>
                  <p
                    className="mt-2 text-xs leading-5"
                    style={{ color: "var(--muted)" }}
                  >
                    {level.description}
                  </p>
                </SelectionCard>
              ))}
            </div>
          </div>

          <div
            className="border-t pt-6"
            style={{ borderColor: "var(--border)" }}
          >
            <FieldLabel>How long do you want to study?</FieldLabel>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
              {durations.map((duration) => (
                <SelectionCard
                  key={duration}
                  selected={form.duration === duration}
                  onClick={() => updateField("duration", duration)}
                >
                  <span className="text-sm font-semibold">{duration}</span>
                </SelectionCard>
              ))}
            </div>
          </div>

          <div
            className="border-t pt-6"
            style={{ borderColor: "var(--border)" }}
          >
            <FieldLabel>Daily study time</FieldLabel>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {studyHours.map((hours) => (
                <SelectionCard
                  key={hours}
                  selected={form.hours === hours}
                  onClick={() => updateField("hours", hours)}
                >
                  <span className="text-sm font-semibold">{hours}</span>
                </SelectionCard>
              ))}
            </div>
          </div>

          <div
            className="border-t pt-6"
            style={{ borderColor: "var(--border)" }}
          >
            <FieldLabel>How do you prefer to learn?</FieldLabel>
            <div className="grid gap-3 sm:grid-cols-3">
              {preferences.map((preference) => {
                const Icon = preference.icon;

                return (
                  <SelectionCard
                    key={preference.value}
                    selected={form.preference === preference.value}
                    onClick={() =>
                      updateField("preference", preference.value)
                    }
                  >
                    <Icon
                      size={21}
                      style={{ color: "var(--brass)" }}
                    />
                    <p className="mt-3 pr-3 text-sm font-semibold">
                      {preference.label}
                    </p>
                  </SelectionCard>
                );
              })}
            </div>
          </div>

          <div
            className="flex flex-col justify-between gap-4 border-t pt-6 sm:flex-row sm:items-center"
            style={{ borderColor: "var(--border)" }}
          >
            <p
              className="max-w-sm text-xs leading-5"
              style={{ color: "var(--muted)" }}
            >
              You can refine your learning preferences as your goals change.
            </p>

            <button
              disabled={generating}
              type="submit"
              className="inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3.5 text-sm font-bold transition hover:-translate-y-0.5 hover:opacity-90 disabled:opacity-50"
              style={{
                backgroundColor: "var(--brass)",
                color: "#20243A",
              }}
            >
              <WandSparkles size={17} />
              {generating ? "Generating roadmap..." : "Prepare my roadmap"}
              <ArrowRight size={17} />
            </button>
          </div>
        </motion.form>

        {/* Right-hand summary */}
        <aside className="space-y-5 lg:sticky lg:top-6">
          <section
            className="rounded-2xl border p-5 sm:p-6"
            style={{
              backgroundColor: "var(--surface)",
              borderColor: "var(--border)",
            }}
          >
            <h2 className="text-base font-bold">Your roadmap settings</h2>
            <p
              className="mt-1 text-sm"
              style={{ color: "var(--muted)" }}
            >
              A quick summary of your choices.
            </p>

            <div className="mt-5 space-y-4">
              {[
                { label: "Current level", value: form.level },
                { label: "Target duration", value: form.duration },
                { label: "Daily commitment", value: form.hours },
                { label: "Learning style", value: form.preference },
              ].map((item) => (
                <div
                  key={item.label}
                  className="flex items-start justify-between gap-3 border-b pb-3 last:border-0 last:pb-0"
                  style={{ borderColor: "var(--border)" }}
                >
                  <span
                    className="text-sm"
                    style={{ color: "var(--muted)" }}
                  >
                    {item.label}
                  </span>
                  <span className="text-right text-sm font-semibold">
                    {item.value}
                  </span>
                </div>
              ))}
            </div>
          </section>

          <section
            className="rounded-2xl border p-5"
            style={{
              backgroundColor: "var(--surface-soft)",
              borderColor: "var(--border)",
            }}
          >
            <div
              className="flex h-10 w-10 items-center justify-center rounded-xl"
              style={{
                backgroundColor: "var(--surface)",
                color: "var(--brass)",
              }}
            >
              <Lightbulb size={20} />
            </div>
            <h3 className="mt-4 font-bold">Agentic AI Planning</h3>
            <p
              className="mt-2 text-sm leading-6"
              style={{ color: "var(--muted)" }}
            >
              Our multi-step agent breaks down your target into weekly modules, structured lessons, and actionable milestones.
            </p>
          </section>
        </aside>
      </div>
    </div>
  );
}
