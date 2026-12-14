
import { useEffect, useMemo, useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Circle,
  Clock3,
  Download,
  ExternalLink,
  GraduationCap,
  Play,
  Sparkles,
  Target,
  Trophy,
} from "lucide-react";
import { useNavigate, useParams } from "react-router-dom";
import { apiRequest } from "../../../../../shared/api";
import { useAuth } from "../../../../../shared/hooks/useAuth";

function ProgressBar({ progress, accent }) {
  return (
    <div
      className="h-2.5 overflow-hidden rounded-full"
      style={{ backgroundColor: "var(--border)" }}
    >
      <motion.div
        initial={{ width: 0 }}
        animate={{ width: `${progress}%` }}
        transition={{ duration: 0.7 }}
        className="h-full rounded-full"
        style={{ backgroundColor: accent }}
      />
    </div>
  );
}

export default function RoadmapDetailsPage() {
  const { roadmapId } = useParams();
  const navigate = useNavigate();
  const { token } = useAuth();
  const [roadmap, setRoadmap] = useState(null);
  const [completedLessons, setCompletedLessons] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [expandedModules, setExpandedModules] = useState([0]);
  const [activeLesson, setActiveLesson] = useState(null);
  const [lessonContent, setLessonContent] = useState("");
  const [lessonLoading, setLessonLoading] = useState(false);
  const [lessonError, setLessonError] = useState("");
  const lessonRequestId = useRef(0);

  useEffect(() => {
    let active = true;
    lessonRequestId.current += 1;
    setLoading(true);
    setRoadmap(null);
    setCompletedLessons([]);
    setActiveLesson(null);
    setLessonContent("");
    setLessonError("");
    setError("");
    apiRequest(`/learning/roadmaps/${roadmapId}`, { token })
      .then((item) => {
        if (!active) return;
        setRoadmap(item);
        setCompletedLessons(item.completed_lessons || []);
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
  }, [roadmapId, token]);

  const allLessons = useMemo(
    () =>
      roadmap
        ? roadmap.modules.flatMap((module, moduleIndex) =>
            module.lessons.map((lesson, lessonIndex) => ({
              ...lesson,
              moduleIndex,
              lessonIndex,
              key: `${moduleIndex}-${lessonIndex}`,
            }))
          )
        : [],
    [roadmap]
  );

  if (loading) {
    return <p role="status" className="p-6 text-sm" style={{ color: "var(--muted)" }}>Loading roadmap...</p>;
  }

  if (!roadmap) {
    return (
      <div
        className="mx-auto max-w-3xl rounded-2xl border p-8 text-center"
        style={{
          backgroundColor: "var(--surface)",
          borderColor: "var(--border)",
          color: "var(--text)",
        }}
      >
        <BookOpen
          size={36}
          className="mx-auto"
          style={{ color: "var(--muted)" }}
        />
        <h1 className="mt-4 text-2xl font-bold">Roadmap not found</h1>
        <p className="mt-2 text-sm" style={{ color: "var(--muted)" }}>
          {error || "This roadmap is not available."}
        </p>
        <button
          type="button"
          onClick={() => navigate("/student/roadmaps")}
          className="mt-5 rounded-xl px-5 py-3 text-sm font-semibold"
          style={{ backgroundColor: "var(--brass)", color: "#20243A" }}
        >
          Return to My Roadmaps
        </button>
      </div>
    );
  }

  const totalLessons = allLessons.length;
  const completedCount = completedLessons.length;
  const progress = totalLessons
    ? Math.round((completedCount / totalLessons) * 100)
    : 0;

  const nextLesson =
    allLessons.find((lesson) => !completedLessons.includes(lesson.key)) ??
    allLessons[allLessons.length - 1];

  const toggleLesson = async (key) => {
    if (saving) return;
    const previous = completedLessons;
    const next = previous.includes(key)
      ? previous.filter((item) => item !== key)
      : [...previous, key];
    setCompletedLessons(next);
    setSaving(true);
    setError("");
    try {
      const updated = await apiRequest(
        `/learning/roadmaps/${roadmapId}/progress`,
        {
          method: "PUT",
          token,
          body: { completed_lessons: next },
        }
      );
      setCompletedLessons(updated.completed_lessons || []);
      setRoadmap(updated);
    } catch (requestError) {
      setCompletedLessons(previous);
      setError(requestError.message);
    } finally {
      setSaving(false);
    }
  };

  const toggleModule = (index) => {
    setExpandedModules((current) =>
      current.includes(index)
        ? current.filter((item) => item !== index)
        : [...current, index]
    );
  };

  const openNextLesson = () => {
    if (nextLesson) {
      lessonRequestId.current += 1;
      setActiveLesson(nextLesson);
      setLessonContent("");
      setLessonError("");
      setLessonLoading(false);
      setExpandedModules((current) =>
        current.includes(nextLesson.moduleIndex)
          ? current
          : [...current, nextLesson.moduleIndex]
      );
    }
  };

  const selectLesson = (lesson) => {
    lessonRequestId.current += 1;
    setActiveLesson(lesson);
    setLessonContent("");
    setLessonError("");
    setLessonLoading(false);
  };

  const generateLessonContent = async () => {
    if (!activeLesson || lessonLoading) return;
    const requestId = ++lessonRequestId.current;
    const module = roadmap.modules[activeLesson.moduleIndex];
    setLessonLoading(true);
    setLessonError("");
    try {
      const response = await apiRequest("/ai/chat", {
        method: "POST",
        token,
        body: {
          mode: "lesson",
          message: `Teach the lesson "${activeLesson.title}" from the "${module.title}" module in the "${roadmap.title}" learning path. Learner level: ${roadmap.level}. Provide a clear lesson with key ideas, one small example, and one practice exercise with a short answer-checking hint.`,
        },
      });
      if (typeof response?.answer !== "string" || !response.answer.trim()) {
        throw new Error("The AI tutor returned an empty lesson.");
      }
      if (requestId === lessonRequestId.current) {
        setLessonContent(response.answer.trim());
      }
    } catch (requestError) {
      if (requestId === lessonRequestId.current) {
        setLessonError(requestError.message);
      }
    } finally {
      if (requestId === lessonRequestId.current) {
        setLessonLoading(false);
      }
    }
  };

  return (
    <div className="mx-auto max-w-7xl space-y-7 pb-10" style={{ color: "var(--text)" }}>
      {error && <p role="alert" className="rounded-xl border border-red-300 bg-red-50 p-3 text-sm text-red-700">{error}</p>}
      <button
        type="button"
        onClick={() => navigate("/student/roadmaps")}
        className="inline-flex items-center gap-2 text-sm font-medium transition hover:opacity-75"
        style={{ color: "var(--muted)" }}
      >
        <ArrowLeft size={17} />
        Back to My Roadmaps
      </button>

      {/* Roadmap hero */}
      <motion.section
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative overflow-hidden rounded-3xl p-6 sm:p-9"
        style={{
          background: "linear-gradient(120deg, #202640 0%, #303653 58%, #46405F 100%)",
          color: "#F7F5EF",
        }}
      >
        <div
          className="pointer-events-none absolute -right-10 -top-20 h-64 w-64 rounded-full"
          style={{ backgroundColor: `${roadmap.accent}25` }}
        />

        <div className="relative grid gap-7 lg:grid-cols-[1fr_240px] lg:items-center">
          <div>
            <span
              className="inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-semibold"
              style={{
                color: "#E7D8A6",
                backgroundColor: "rgba(231,216,166,0.12)",
              }}
            >
              <Sparkles size={14} />
              {roadmap.category.toUpperCase()}
            </span>

            <h1 className="mt-5 max-w-3xl text-3xl font-bold leading-tight sm:text-4xl">
              {roadmap.title}
            </h1>

            <p className="mt-3 max-w-2xl text-sm leading-7 text-white/75 sm:text-base">
              {roadmap.description}
            </p>

            <div className="mt-5 flex flex-wrap gap-4 text-sm text-white/80">
              <span className="inline-flex items-center gap-2">
                <GraduationCap size={16} />
                {roadmap.level}
              </span>
              <span className="inline-flex items-center gap-2">
                <Clock3 size={16} />
                {roadmap.duration}
              </span>
              <span className="inline-flex items-center gap-2">
                <BookOpen size={16} />
                {totalLessons} lessons
              </span>
            </div>
          </div>

          <div
            className="rounded-2xl border p-5"
            style={{
              backgroundColor: "rgba(255,255,255,0.06)",
              borderColor: "rgba(255,255,255,0.14)",
            }}
          >
            <div className="flex items-center justify-between gap-3">
              <span className="text-sm text-white/75">Overall progress</span>
              <Target size={18} style={{ color: "#D6C68E" }} />
            </div>
            <p className="mt-3 text-4xl font-bold">{progress}%</p>
            <div className="mt-4">
              <ProgressBar progress={progress} accent="#D6C68E" />
            </div>
            <p className="mt-3 text-xs text-white/70">
              {completedCount} of {totalLessons} lessons completed
            </p>
            <button
              type="button"
              onClick={openNextLesson}
              className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-bold transition hover:opacity-90"
              style={{ backgroundColor: "#D6C68E", color: "#20243A" }}
            >
              <Play size={16} />
              {progress === 100 ? "Review lessons" : "Continue learning"}
            </button>
          </div>
        </div>
      </motion.section>

      {/* Progress summary */}
      <section className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {[
          {
            label: "Completed lessons",
            value: completedCount,
            icon: CheckCircle2,
            accent: "#35B8A0",
          },
          {
            label: "Remaining lessons",
            value: totalLessons - completedCount,
            icon: Clock3,
            accent: "#D4A65C",
          },
          {
            label: "Learning modules",
            value: roadmap.modules.length,
            icon: BookOpen,
            accent: roadmap.accent,
          },
        ].map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.label}
              className="flex items-center gap-4 rounded-2xl border p-5"
              style={{
                backgroundColor: "var(--surface)",
                borderColor: "var(--border)",
              }}
            >
              <div
                className="flex h-11 w-11 items-center justify-center rounded-xl"
                style={{
                  color: item.accent,
                  backgroundColor: `${item.accent}18`,
                }}
              >
                <Icon size={21} />
              </div>
              <div>
                <p className="text-2xl font-bold">{item.value}</p>
                <p className="mt-1 text-sm" style={{ color: "var(--muted)" }}>
                  {item.label}
                </p>
              </div>
            </div>
          );
        })}
      </section>

      <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_300px]">
        {/* Modules and lessons */}
        <section>
          <div className="mb-5">
            <h2 className="text-xl font-bold">Learning curriculum</h2>
            <p className="mt-1 text-sm" style={{ color: "var(--muted)" }}>
              Work through each module and mark lessons as you complete them.
            </p>
          </div>

          <div className="space-y-4">
            {roadmap.modules.map((module, moduleIndex) => {
              const isExpanded = expandedModules.includes(moduleIndex);
              const moduleKeys = module.lessons.map(
                (_, lessonIndex) => `${moduleIndex}-${lessonIndex}`
              );
              const moduleCompleted = moduleKeys.filter((key) =>
                completedLessons.includes(key)
              ).length;
              const isModuleComplete =
                moduleCompleted === module.lessons.length;

              return (
                <motion.div
                  key={module.title}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: moduleIndex * 0.05 }}
                  className="overflow-hidden rounded-2xl border"
                  style={{
                    backgroundColor: "var(--surface)",
                    borderColor: "var(--border)",
                  }}
                >
                  <button
                    type="button"
                    onClick={() => toggleModule(moduleIndex)}
                    className="flex w-full items-center gap-3 p-4 text-left sm:p-5"
                  >
                    <div
                      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl"
                      style={{
                        color: isModuleComplete ? "#35B8A0" : roadmap.accent,
                        backgroundColor: isModuleComplete
                          ? "rgba(53,184,160,0.12)"
                          : `${roadmap.accent}18`,
                      }}
                    >
                      {isModuleComplete ? (
                        <CheckCircle2 size={20} />
                      ) : (
                        <BookOpen size={20} />
                      )}
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span
                          className="text-xs font-semibold"
                          style={{ color: "var(--muted)" }}
                        >
                          MODULE {String(moduleIndex + 1).padStart(2, "0")}
                        </span>
                        {isModuleComplete && (
                          <span className="text-xs font-semibold text-emerald-600">
                            Completed
                          </span>
                        )}
                      </div>
                      <h3 className="mt-1 font-bold">{module.title}</h3>
                      <p
                        className="mt-1 text-xs"
                        style={{ color: "var(--muted)" }}
                      >
                        {moduleCompleted}/{module.lessons.length} lessons
                        {" · "}
                        {module.duration}
                      </p>
                    </div>

                    {isExpanded ? (
                      <ChevronDown
                        size={19}
                        style={{ color: "var(--muted)" }}
                      />
                    ) : (
                      <ChevronRight
                        size={19}
                        style={{ color: "var(--muted)" }}
                      />
                    )}
                  </button>

                  {isExpanded && (
                    <div
                      className="border-t px-4 py-2 sm:px-5"
                      style={{ borderColor: "var(--border)" }}
                    >
                      {module.lessons.map((lesson, lessonIndex) => {
                        const key = `${moduleIndex}-${lessonIndex}`;
                        const isComplete = completedLessons.includes(key);
                        const isActive = activeLesson?.key === key;

                        return (
                          <div
                            key={key}
                            className="flex items-center gap-3 border-b py-3 last:border-0"
                            style={{ borderColor: "var(--border)" }}
                          >
                            <button
                              type="button"
                              disabled={saving}
                              onClick={() => toggleLesson(key)}
                              aria-label={
                                isComplete
                                  ? `Mark ${lesson.title} incomplete`
                                  : `Mark ${lesson.title} complete`
                              }
                              className="shrink-0 rounded-full"
                            >
                              {isComplete ? (
                                <CheckCircle2
                                  size={20}
                                  className="text-emerald-500"
                                />
                              ) : (
                                <Circle
                                  size={20}
                                  style={{ color: "var(--muted)" }}
                                />
                              )}
                            </button>

                            <button
                              type="button"
                              onClick={() =>
                                selectLesson({
                                  ...lesson,
                                  key,
                                  moduleIndex,
                                  lessonIndex,
                                })
                              }
                              className="min-w-0 flex-1 text-left"
                            >
                              <p
                                className={`text-sm font-medium ${
                                  isComplete ? "line-through opacity-65" : ""
                                }`}
                              >
                                {lesson.title}
                              </p>
                              <p
                                className="mt-1 text-xs"
                                style={{ color: "var(--muted)" }}
                              >
                                {lesson.duration}
                              </p>
                            </button>

                            <button
                              type="button"
                              onClick={() =>
                                selectLesson({
                                  ...lesson,
                                  key,
                                  moduleIndex,
                                  lessonIndex,
                                })
                              }
                              aria-label={`Open ${lesson.title}`}
                              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg transition hover:opacity-75"
                              style={{
                                color: isActive
                                  ? "#20243A"
                                  : "var(--muted)",
                                backgroundColor: isActive
                                  ? "var(--brass)"
                                  : "var(--surface-soft)",
                              }}
                            >
                              <Play size={15} />
                            </button>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </motion.div>
              );
            })}
          </div>
        </section>

        {/* Right rail */}
        <aside className="space-y-5 lg:sticky lg:top-6">
          <section
            className="rounded-2xl border p-5"
            style={{
              backgroundColor: "var(--surface)",
              borderColor: "var(--border)",
            }}
          >
            <div className="flex items-center gap-2">
              <Play size={18} style={{ color: "var(--brass)" }} />
              <h2 className="font-bold">Selected lesson</h2>
            </div>

            {activeLesson ? (
              <>
                <p
                  className="mt-4 text-xs font-semibold uppercase tracking-wide"
                  style={{ color: "var(--muted)" }}
                >
                  {roadmap.modules[activeLesson.moduleIndex].title}
                </p>
                <h3 className="mt-2 text-lg font-bold">
                  {activeLesson.title}
                </h3>
                <p
                  className="mt-2 text-sm"
                  style={{ color: "var(--muted)" }}
                >
                  Estimated time: {activeLesson.duration}
                </p>

                <div
                  className="mt-4 max-h-[28rem] overflow-y-auto rounded-xl p-4 text-sm leading-6"
                  style={{
                    backgroundColor: "var(--surface-soft)",
                    color: "var(--muted)",
                  }}
                >
                  {lessonContent ? (
                    <p className="whitespace-pre-wrap">{lessonContent}</p>
                  ) : (
                    <p>
                      Generate a focused explanation, worked example, and
                      practice exercise for this lesson with your AI tutor.
                    </p>
                  )}
                </div>

                {lessonError && (
                  <p role="alert" className="mt-3 text-sm text-red-600">
                    Could not generate this lesson: {lessonError}
                  </p>
                )}

                {!lessonContent && (
                  <button
                    type="button"
                    disabled={lessonLoading}
                    onClick={generateLessonContent}
                    className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl border px-4 py-3 text-sm font-semibold disabled:cursor-wait disabled:opacity-60"
                    style={{
                      backgroundColor: "var(--surface)",
                      borderColor: "var(--border)",
                      color: "var(--text)",
                    }}
                  >
                    <Sparkles size={16} style={{ color: "var(--brass)" }} />
                    {lessonLoading ? "Generating lesson..." : "Generate lesson with AI"}
                  </button>
                )}

                <button
                  type="button"
                  disabled={saving}
                  onClick={() => toggleLesson(activeLesson.key)}
                  className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold"
                  style={{
                    backgroundColor: "var(--brass)",
                    color: "#20243A",
                  }}
                >
                  <Check size={16} />
                  {completedLessons.includes(activeLesson.key)
                    ? "Mark as incomplete"
                    : "Mark as completed"}
                </button>
              </>
            ) : (
              <>
                <div
                  className="mt-4 flex h-12 w-12 items-center justify-center rounded-xl"
                  style={{
                    backgroundColor: "var(--surface-soft)",
                    color: "var(--muted)",
                  }}
                >
                  <BookOpen size={22} />
                </div>
                <p className="mt-3 text-sm leading-6" style={{ color: "var(--muted)" }}>
                  Select a lesson from the curriculum to see its details here.
                </p>
              </>
            )}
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
              <Trophy size={20} />
            </div>
            <h3 className="mt-4 font-bold">Keep your momentum</h3>
            <p
              className="mt-2 text-sm leading-6"
              style={{ color: "var(--muted)" }}
            >
              Small, consistent study sessions can help you make steady
              progress through your roadmap.
            </p>
          </section>

          <button
            type="button"
            onClick={() => navigate("/student/tutor")}
            className="flex w-full items-center justify-between gap-3 rounded-2xl border p-4 text-left transition hover:opacity-80"
            style={{
              backgroundColor: "var(--surface)",
              borderColor: "var(--border)",
            }}
          >
            <div className="flex items-center gap-3">
              <div
                className="flex h-10 w-10 items-center justify-center rounded-xl"
                style={{
                  backgroundColor: "var(--surface-soft)",
                  color: "var(--brass)",
                }}
              >
                <Sparkles size={19} />
              </div>
              <div>
                <p className="text-sm font-bold">Need some help?</p>
                <p className="mt-1 text-xs" style={{ color: "var(--muted)" }}>
                  Ask your AI tutor
                </p>
              </div>
            </div>
            <ArrowRight size={17} style={{ color: "var(--muted)" }} />
          </button>

          <button
            type="button"
            onClick={() => window.print()}
            className="flex w-full items-center justify-center gap-2 rounded-xl border px-4 py-3 text-sm font-semibold"
            style={{
              backgroundColor: "var(--surface)",
              borderColor: "var(--border)",
              color: "var(--text)",
            }}
          >
            <Download size={16} />
            Print / save page
            <ExternalLink size={14} />
          </button>
        </aside>
      </div>

      {progress === 100 && (
        <motion.section
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-2xl border p-6 text-center"
          style={{
            backgroundColor: "var(--surface)",
            borderColor: "var(--brass)",
          }}
        >
          <Trophy size={32} className="mx-auto text-amber-500" />
          <h2 className="mt-3 text-xl font-bold">Roadmap completed!</h2>
          <p className="mt-2 text-sm" style={{ color: "var(--muted)" }}>
            You have marked every lesson as complete. Great work!
          </p>
        </motion.section>
      )}
    </div>
  );
}
