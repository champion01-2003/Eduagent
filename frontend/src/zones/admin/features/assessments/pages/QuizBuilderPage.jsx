
import { useEffect, useMemo, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import toast from "react-hot-toast";
import {
  getQuizById,
  getQuestions,
  saveQuiz,
} from "../api/adminAssessmentApi";
import QuizBuilder from "../components/QuizBuilder";

const initial = {
  title: "",
  subject: "Java",
  duration: 20,
  status: "draft",
  selectedQuestions: [],
};

export default function QuizBuilderPage() {
  const { quizId } = useParams();
  const navigate = useNavigate();
  const isEditing = Boolean(quizId && quizId !== "new");

  const [form, setForm] = useState(initial);
  const [questions, setQuestions] = useState([]);
  const [loading, setLoading] = useState(isEditing);

  useEffect(() => {
    Promise.all([
      getQuestions(),
      isEditing ? getQuizById(quizId) : Promise.resolve(null),
    ]).then(([allQuestions, quiz]) => {
      setQuestions(allQuestions);

      if (quiz) {
        const selectedQuestions = (quiz.questionIds || [])
          .map((id) => allQuestions.find((q) => q.id === id))
          .filter(Boolean);

        setForm({
          ...initial,
          ...quiz,
          selectedQuestions,
        });
      }
    }).catch(() => toast.error("Unable to load quiz data"))
      .finally(() => setLoading(false));
  }, [isEditing, quizId]);

  const totalMarks = useMemo(
    () => form.selectedQuestions.reduce((sum, q) => sum + Number(q.marks || 0), 0),
    [form.selectedQuestions]
  );

  const update = (key, value) =>
    setForm((old) => ({ ...old, [key]: value }));

  const submit = async (e) => {
    e.preventDefault();

    if (!form.title.trim() || form.selectedQuestions.length === 0) {
      toast.error("Enter a title and select at least one question.");
      return;
    }

    try {
      await saveQuiz({
        ...form,
        id: isEditing ? quizId : undefined,
        questions: form.selectedQuestions.length,
        totalMarks,
        questionIds: form.selectedQuestions.map((q) => q.id),
      });

      toast.success("Quiz saved");
      navigate("/admin/assessments/quizzes");
    } catch {
      toast.error("Unable to save quiz");
    }
  };

  if (loading) return <p className="p-8 text-[var(--muted)]">Loading quiz...</p>;

  return (
    <div className="space-y-6">
      <button onClick={() => navigate("/admin/assessments/quizzes")} className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--muted)]">
        <ArrowLeft size={17} /> Back to quizzes
      </button>

      <div>
        <p className="text-xs font-bold uppercase tracking-widest text-[var(--brass)]">Assessment / Quiz Builder</p>
        <h1 className="mt-2 text-3xl font-bold text-[var(--text)]">{isEditing ? "Edit Quiz" : "Create Quiz"}</h1>
        <p className="mt-2 text-sm text-[var(--muted)]">Configure the quiz and select questions from your question bank.</p>
      </div>

      <form onSubmit={submit} className="space-y-6">
        <section className="grid gap-4 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 sm:grid-cols-3">
          <label className="text-sm font-semibold text-[var(--text)] sm:col-span-3">
            Quiz title
            <input value={form.title} onChange={(e) => update("title", e.target.value)} className="mt-2 w-full rounded-xl border border-[var(--border)] bg-[var(--surface-soft)] px-3 py-3 text-sm" placeholder="Enter quiz title" />
          </label>

          <label className="text-sm font-semibold text-[var(--text)]">
            Subject
            <select value={form.subject} onChange={(e) => update("subject", e.target.value)} className="mt-2 w-full rounded-xl border border-[var(--border)] bg-[var(--surface-soft)] px-3 py-3 text-sm">
              <option>Java</option>
              <option>DSA</option>
              <option>DBMS</option>
              <option>Networking</option>
              <option>Operating Systems</option>
            </select>
          </label>

          <label className="text-sm font-semibold text-[var(--text)]">
            Duration (minutes)
            <input type="number" min="1" value={form.duration} onChange={(e) => update("duration", Number(e.target.value))} className="mt-2 w-full rounded-xl border border-[var(--border)] bg-[var(--surface-soft)] px-3 py-3 text-sm" />
          </label>

          <label className="text-sm font-semibold text-[var(--text)]">
            Status
            <select value={form.status} onChange={(e) => update("status", e.target.value)} className="mt-2 w-full rounded-xl border border-[var(--border)] bg-[var(--surface-soft)] px-3 py-3 text-sm">
              <option value="draft">Draft</option>
              <option value="published">Published</option>
            </select>
          </label>
        </section>

        <section className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5">
          <div className="mb-5 flex flex-wrap justify-between gap-2">
            <h2 className="text-lg font-bold text-[var(--text)]">Quiz Questions</h2>
            <p className="text-sm text-[var(--muted)]">{form.selectedQuestions.length} questions · {totalMarks} marks</p>
          </div>
          <QuizBuilder
            questions={questions.filter((q) => q.status === "published")}
            selected={form.selectedQuestions}
            onChange={(value) => update("selectedQuestions", value)}
          />
        </section>

        <div className="flex justify-end gap-3">
          <button type="button" onClick={() => navigate("/admin/assessments/quizzes")} className="rounded-xl border border-[var(--border)] px-5 py-3 text-sm font-semibold text-[var(--text)]">Cancel</button>
          <button type="submit" className="rounded-xl bg-[var(--ink)] px-6 py-3 text-sm font-semibold text-white">Save Quiz</button>
        </div>
      </form>
    </div>
  );
}
