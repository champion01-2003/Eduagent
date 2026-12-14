
import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowLeft, ArrowRight, Award, BookOpen, CheckCircle2, Clock3,
  Code2, Filter, RotateCcw, Search, Sparkles, Target, Trophy, XCircle
} from "lucide-react";
import { apiRequest } from "../../../../../shared/api";
import { useAuth } from "../../../../../shared/hooks/useAuth";

const topics = [
  "All Topics", "Programming", "Web Development",
  "Artificial Intelligence", "Databases", "Computer Science"
];
const levels = ["All Levels", "Beginner", "Intermediate", "Advanced"];
function FilterPill({ active, onClick, children }) {
  return (
    <button onClick={onClick} className="whitespace-nowrap rounded-full border px-3.5 py-2 text-xs font-semibold transition"
      style={{
        background: active ? "var(--brass)" : "var(--surface)",
        color: active ? "#fff" : "var(--muted)",
        borderColor: active ? "var(--brass)" : "var(--border)"
      }}>
      {children}
    </button>
  );
}

export default function QuizzesPage() {
  const { token } = useAuth();
  const [quizzes, setQuizzes] = useState([]);
  const [attempts, setAttempts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [generating, setGenerating] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [topic, setTopic] = useState("All Topics");
  const [level, setLevel] = useState("All Levels");
  const [activeQuiz, setActiveQuiz] = useState(null);
  const [questionIndex, setQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [result, setResult] = useState(null);

  useEffect(() => {
    let active = true;
    Promise.all([
      apiRequest("/learning/quizzes", { token }),
      apiRequest("/learning/quizzes/attempts", { token }),
    ])
      .then(([quizItems, attemptItems]) => {
        if (!active) return;
        setQuizzes(quizItems);
        setAttempts(attemptItems.map((attempt) => ({
          ...attempt,
          date: attempt.created_at
            ? new Date(`${attempt.created_at.replace(" ", "T")}Z`).toLocaleDateString()
            : "Saved",
        })));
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

  const filtered = useMemo(() => quizzes.filter((quiz) =>
    `${quiz.title} ${quiz.description} ${quiz.category}`.toLowerCase().includes(search.toLowerCase()) &&
    (topic === "All Topics" || quiz.category === topic) &&
    (level === "All Levels" || quiz.level === level)
  ), [quizzes, search, topic, level]);

  const cardStyle = { background: "var(--surface)", borderColor: "var(--border)" };
  const mutedStyle = { color: "var(--muted)" };

  async function startQuiz(quiz) {
    setGenerating(true);
    setError("");
    try {
      const generatedQuiz = await apiRequest("/learning/quizzes", {
        method: "POST",
        token,
        body: {
          topic: quiz.topic || quiz.title,
          level: quiz.level,
          course_id: quiz.course_id,
          question_count: 5,
        },
      });
      setActiveQuiz(generatedQuiz);
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setGenerating(false);
    }
    setQuestionIndex(0);
    setAnswers({});
    setResult(null);
  }

  async function submitQuiz() {
    setSubmitting(true);
    setError("");
    try {
      const attempt = await apiRequest(
        `/learning/quizzes/${activeQuiz.id}/attempts`,
        {
          method: "POST",
          token,
          body: {
            answers: activeQuiz.questions.map((_, index) => answers[index] ?? null),
          },
        }
      );
      setResult({
        correct: attempt.correct,
        total: attempt.total,
        score: attempt.score,
      });
      setAttempts((old) => [
        { ...attempt, date: "Just now" },
        ...old,
      ]);
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setSubmitting(false);
    }
  }

  if (activeQuiz && result) {
    return (
      <div className="mx-auto max-w-3xl space-y-5 pb-10">
        {error && <p role="alert" className="rounded-xl border border-red-300 bg-red-50 p-3 text-sm text-red-700">{error}</p>}
        <button onClick={() => setActiveQuiz(null)} className="inline-flex items-center gap-2 text-sm" style={mutedStyle}>
          <ArrowLeft size={16} /> Back to quizzes
        </button>
        <section className="rounded-3xl border p-7 text-center sm:p-10" style={cardStyle}>
          <Trophy size={42} className="mx-auto" style={{ color: "var(--brass)" }} />
          <p className="mt-4 text-xs font-bold uppercase tracking-[.2em]" style={mutedStyle}>Quiz completed</p>
          <h1 className="mt-2 text-4xl font-semibold" style={{ color: "var(--text)" }}>{result.score}%</h1>
          <p className="mt-2 text-sm" style={mutedStyle}>
            {result.correct} of {result.total} answers correct in {activeQuiz.title}.
          </p>
          <div className="mx-auto mt-6 h-2 max-w-sm overflow-hidden rounded-full" style={{ background: "var(--surface-soft)" }}>
            <div className="h-full rounded-full" style={{ width: `${result.score}%`, background: "var(--brass)" }} />
          </div>
          <p className="mt-5 text-sm" style={{ color: "var(--text)" }}>
            {result.score >= 80 ? "Excellent work! Keep building on this progress." : result.score >= 60 ? "Good effort. Review the explanations and try again." : "Keep practicing. Review the answers and give it another try."}
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <button onClick={() => startQuiz(activeQuiz)} className="inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold text-white" style={{ background: "var(--ink)" }}>
              <RotateCcw size={16} /> Retake quiz
            </button>
            <button onClick={() => setActiveQuiz(null)} className="rounded-xl border px-5 py-3 text-sm font-semibold" style={{ borderColor: "var(--border)", color: "var(--text)" }}>
              Browse quizzes
            </button>
          </div>
        </section>
        <h2 className="text-lg font-semibold" style={{ color: "var(--text)" }}>Answer review</h2>
        {activeQuiz.questions.map((q, i) => {
          const correct = answers[i] === q.answer;
          return (
            <div key={q.q} className="rounded-2xl border p-5" style={cardStyle}>
              <div className="flex items-start gap-3">
                {correct
                  ? <CheckCircle2 size={19} color="#3d9b79" />
                  : <XCircle size={19} color="#d36d6d" />}
                <div>
                  <p className="font-semibold" style={{ color: "var(--text)" }}>{i + 1}. {q.q}</p>
                  <p className="mt-2 text-sm" style={mutedStyle}>Your answer: {answers[i] === undefined ? "Not answered" : q.options[answers[i]]}</p>
                  <p className="mt-1 text-sm" style={{ color: "#3d9b79" }}>Correct answer: {q.options[q.answer]}</p>
                  <p className="mt-2 text-sm" style={mutedStyle}>{q.explanation}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    );
  }

  if (activeQuiz) {
    const question = activeQuiz.questions[questionIndex];
    const selected = answers[questionIndex];
    const lastQuestion = questionIndex === activeQuiz.questions.length - 1;

    return (
      <div className="mx-auto max-w-3xl space-y-5 pb-10">
        {error && <p role="alert" className="rounded-xl border border-red-300 bg-red-50 p-3 text-sm text-red-700">{error}</p>}
        <button onClick={() => setActiveQuiz(null)} className="inline-flex items-center gap-2 text-sm" style={mutedStyle}>
          <ArrowLeft size={16} /> Exit quiz
        </button>
        <section className="rounded-3xl border p-6 sm:p-8" style={cardStyle}>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest" style={mutedStyle}>Knowledge check</p>
              <h1 className="mt-1 text-xl font-semibold" style={{ color: "var(--text)" }}>{activeQuiz.title}</h1>
            </div>
            <span className="rounded-full px-3 py-1.5 text-xs" style={{ background: "var(--surface-soft)", color: "var(--muted)" }}>
              Question {questionIndex + 1} of {activeQuiz.questions.length}
            </span>
          </div>
          <div className="mt-6 h-1.5 overflow-hidden rounded-full" style={{ background: "var(--surface-soft)" }}>
            <div className="h-full rounded-full transition-all" style={{ width: `${((questionIndex + 1) / activeQuiz.questions.length) * 100}%`, background: "var(--brass)" }} />
          </div>
          <h2 className="mt-8 text-xl font-semibold leading-relaxed" style={{ color: "var(--text)" }}>{question.q}</h2>
          <div className="mt-5 space-y-3">
            {question.options.map((option, i) => (
              <button key={option} onClick={() => setAnswers((old) => ({ ...old, [questionIndex]: i }))}
                className="flex w-full items-center gap-3 rounded-2xl border p-4 text-left transition"
                style={{
                  borderColor: selected === i ? "var(--brass)" : "var(--border)",
                  background: selected === i ? "var(--surface-soft)" : "var(--surface)",
                  color: "var(--text)"
                }}>
                <span className="flex h-8 w-8 items-center justify-center rounded-lg border text-xs font-bold"
                  style={{ borderColor: selected === i ? "var(--brass)" : "var(--border)", color: selected === i ? "var(--brass)" : "var(--muted)" }}>
                  {String.fromCharCode(65 + i)}
                </span>
                <span className="text-sm font-medium">{option}</span>
                {selected === i && <CheckCircle2 className="ml-auto" size={18} color="var(--brass)" />}
              </button>
            ))}
          </div>
          <div className="mt-8 flex items-center justify-between gap-3">
            <button disabled={questionIndex === 0} onClick={() => setQuestionIndex((i) => i - 1)}
              className="inline-flex items-center gap-2 rounded-xl border px-4 py-3 text-sm disabled:opacity-40"
              style={{ borderColor: "var(--border)", color: "var(--text)" }}>
              <ArrowLeft size={16} /> Previous
            </button>
            {lastQuestion
              ? <button disabled={submitting} onClick={submitQuiz} className="inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold text-white disabled:opacity-50" style={{ background: "var(--ink)" }}>{submitting ? "Saving..." : "Submit quiz"} <CheckCircle2 size={16} /></button>
              : <button onClick={() => setQuestionIndex((i) => i + 1)} className="inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold text-white" style={{ background: "var(--ink)" }}>Next question <ArrowRight size={16} /></button>}
          </div>
        </section>
      </div>
    );
  }

  const average = Math.round(attempts.reduce((sum, a) => sum + a.score, 0) / Math.max(attempts.length, 1));
  const best = Math.max(...attempts.map((a) => a.score), 0);

  return (
    <div className="space-y-8 pb-10">
      {error && <p role="alert" className="rounded-xl border border-red-300 bg-red-50 p-3 text-sm text-red-700">{error}</p>}
      {loading && <p role="status" className="text-sm" style={mutedStyle}>Loading quizzes...</p>}
      <motion.header initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
        <div>
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-semibold" style={{ borderColor: "var(--border)", color: "var(--brass)", background: "var(--surface)" }}>
            <Sparkles size={14} /> Practice with purpose
          </div>
          <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl" style={{ color: "var(--text)" }}>Quizzes & assessments</h1>
          <p className="mt-2 max-w-2xl text-sm leading-6 sm:text-base" style={mutedStyle}>
            Turn what you learn into lasting knowledge with short, focused practice sessions.
          </p>
        </div>
        <div className="flex items-center gap-3 rounded-2xl border px-4 py-3" style={cardStyle}>
          <Award size={24} style={{ color: "var(--brass)" }} />
          <div><p className="text-xs" style={mutedStyle}>Attempts recorded</p><p className="text-xl font-semibold" style={{ color: "var(--text)" }}>{attempts.length}</p></div>
        </div>
      </motion.header>

      <div className="grid gap-4 sm:grid-cols-3">
        {[
          { label: "Quizzes available", value: quizzes.length, sub: "Across your learning topics", Icon: BookOpen },
          { label: "Average recent score", value: `${average}%`, sub: "Based on recorded attempts", Icon: Target },
          { label: "Best recent score", value: `${best}%`, sub: "Keep building your skills", Icon: Trophy }
        ].map((stat, i) => (
          <motion.div key={stat.label} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.06 }} className="rounded-2xl border p-5" style={cardStyle}>
            <div className="flex items-center justify-between"><span className="text-sm" style={mutedStyle}>{stat.label}</span><stat.Icon size={19} color="var(--brass)" /></div>
            <p className="mt-3 text-3xl font-semibold" style={{ color: "var(--text)" }}>{stat.value}</p>
            <p className="mt-1 text-xs" style={mutedStyle}>{stat.sub}</p>
          </motion.div>
        ))}
      </div>

      <section className="rounded-3xl border p-5 sm:p-6" style={cardStyle}>
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div><h2 className="text-lg font-semibold" style={{ color: "var(--text)" }}>Explore quizzes</h2><p className="mt-1 text-sm" style={mutedStyle}>Choose a topic and challenge yourself.</p></div>
          <div className="relative w-full lg:max-w-xs">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2" size={17} style={mutedStyle} />
            <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search quizzes..."
              className="w-full rounded-xl border py-3 pl-10 pr-4 text-sm outline-none focus:ring-2"
              style={{ borderColor: "var(--border)", background: "var(--surface-soft)", color: "var(--text)" }} />
          </div>
        </div>
        <div className="mt-5 flex flex-wrap items-center gap-2"><Filter size={15} style={mutedStyle} />{topics.map((item) => <FilterPill key={item} active={topic === item} onClick={() => setTopic(item)}>{item}</FilterPill>)}</div>
        <div className="mt-3 flex flex-wrap gap-2">{levels.map((item) => <FilterPill key={item} active={level === item} onClick={() => setLevel(item)}>{item}</FilterPill>)}</div>

        {filtered.length ? (
          <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {filtered.map((quiz, i) => (
              <motion.article key={quiz.id} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.04 }} whileHover={{ y: -3 }} className="flex flex-col rounded-2xl border p-5" style={cardStyle}>
                <div className="flex items-start justify-between gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl" style={{ background: `${quiz.color}20`, color: quiz.color }}><Code2 size={23} /></div>
                  <span className="rounded-full px-2.5 py-1 text-[11px] font-semibold" style={{ background: "var(--surface-soft)", color: "var(--muted)" }}>{quiz.level}</span>
                </div>
                <p className="mt-4 text-[11px] font-bold uppercase tracking-widest" style={{ color: "var(--brass)" }}>{quiz.category}</p>
                <h3 className="mt-1 text-lg font-semibold" style={{ color: "var(--text)" }}>{quiz.title}</h3>
                <p className="mt-2 min-h-[42px] text-sm leading-6" style={mutedStyle}>{quiz.description}</p>
                <div className="mt-5 flex items-center gap-4 border-t pt-4 text-xs" style={{ borderColor: "var(--border)", color: "var(--muted)" }}>
                  <span className="inline-flex items-center gap-1.5"><BookOpen size={14} /> {quiz.question_count} questions</span>
                  <span className="inline-flex items-center gap-1.5"><Clock3 size={14} /> {quiz.duration}</span>
                </div>
                <button disabled={generating} onClick={() => startQuiz(quiz)} className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold text-white hover:opacity-90 disabled:opacity-50" style={{ background: "var(--ink)" }}>
                  {generating ? "Generating..." : "Generate quiz"} <ArrowRight size={16} />
                </button>
              </motion.article>
            ))}
          </div>
        ) : (
          <div className="py-14 text-center">
            <Search size={28} className="mx-auto" style={mutedStyle} />
            <p className="mt-3 font-semibold" style={{ color: "var(--text)" }}>No quizzes found</p>
            <p className="mt-1 text-sm" style={mutedStyle}>Try another search or change the filters.</p>
            <button onClick={() => { setSearch(""); setTopic("All Topics"); setLevel("All Levels"); }} className="mt-4 text-sm font-semibold" style={{ color: "var(--brass)" }}>Clear filters</button>
          </div>
        )}
      </section>

      <section className="rounded-3xl border p-5 sm:p-6" style={cardStyle}>
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div><h2 className="text-lg font-semibold" style={{ color: "var(--text)" }}>Recent attempts</h2><p className="mt-1 text-sm" style={mutedStyle}>Your latest practice sessions.</p></div>
          <span className="text-xs" style={mutedStyle}>Saved to your account</span>
        </div>
        <div className="mt-5 space-y-3">
          {attempts.slice(0, 5).map((attempt) => (
            <div key={attempt.id} className="flex flex-wrap items-center gap-3 rounded-2xl p-3 sm:p-4" style={{ background: "var(--surface-soft)" }}>
              <div className="flex h-10 w-10 items-center justify-center rounded-xl" style={{ background: "var(--surface)", color: "var(--brass)" }}><Award size={19} /></div>
              <div className="min-w-[140px] flex-1"><p className="text-sm font-semibold" style={{ color: "var(--text)" }}>{attempt.title}</p><p className="mt-1 text-xs" style={mutedStyle}>{attempt.date}</p></div>
              <div className="text-right"><p className="text-sm font-bold" style={{ color: attempt.score >= 70 ? "#3d9b79" : "#c58a4a" }}>{attempt.score}%</p><p className="text-[11px]" style={mutedStyle}>{attempt.score >= 70 ? "On track" : "Keep practicing"}</p></div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
