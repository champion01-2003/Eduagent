
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Plus, ClipboardList, Users, Pencil, Trash2 } from "lucide-react";
import toast from "react-hot-toast";
import { getQuizzes, removeQuiz } from "../api/adminAssessmentApi";
import StatsTile from "../../../components/StatsTile";
import ConfirmDialog from "../../../components/ConfirmDialog";

export default function QuizManagementPage() {
  const navigate = useNavigate();
  const [quizzes, setQuizzes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deleting, setDeleting] = useState(null);
  const [search, setSearch] = useState("");

  useEffect(() => {
    getQuizzes()
      .then(setQuizzes)
      .catch(() => toast.error("Unable to load quizzes"))
      .finally(() => setLoading(false));
  }, []);

  const filtered = quizzes.filter((quiz) =>
    quiz.title.toLowerCase().includes(search.toLowerCase())
  );

  const remove = async () => {
    try {
      await removeQuiz(deleting.id);
      setQuizzes((old) => old.filter((q) => q.id !== deleting.id));
      toast.success("Quiz deleted");
    } catch {
      toast.error("Unable to delete quiz");
    } finally {
      setDeleting(null);
    }
  };

  return (
    <div className="space-y-7">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-[var(--brass)]">Administration / Assessments</p>
          <h1 className="mt-2 text-3xl font-bold text-[var(--text)]">Quiz Management</h1>
          <p className="mt-2 text-sm text-[var(--muted)]">Create quizzes and manage assessment publishing.</p>
        </div>
        <button onClick={() => navigate("/admin/assessments/quizzes/new")} className="inline-flex items-center justify-center gap-2 rounded-xl bg-[var(--ink)] px-5 py-3 text-sm font-semibold text-white">
          <Plus size={17} /> Create Quiz
        </button>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <StatsTile title="Total Quizzes" value={quizzes.length} icon={ClipboardList} />
        <StatsTile title="Published Quizzes" value={quizzes.filter((q) => q.status === "published").length} icon={ClipboardList} />
        <StatsTile title="Total Attempts" value={quizzes.reduce((sum, q) => sum + q.attempts, 0)} icon={Users} />
      </div>

      <section className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5">
        <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search quizzes..." className="mb-5 w-full rounded-xl border border-[var(--border)] bg-[var(--surface-soft)] px-4 py-3 text-sm text-[var(--text)]" />

        {loading ? <p className="py-10 text-center text-sm text-[var(--muted)]">Loading quizzes...</p> : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[650px] text-left text-sm">
              <thead className="border-b border-[var(--border)] text-xs uppercase text-[var(--muted)]">
                <tr>{["Quiz", "Subject", "Questions", "Duration", "Attempts", "Status", "Actions"].map((x) => <th key={x} className="px-3 py-4">{x}</th>)}</tr>
              </thead>
              <tbody className="divide-y divide-[var(--border)]">
                {filtered.map((quiz) => (
                  <tr key={quiz.id}>
                    <td className="px-3 py-4 font-semibold text-[var(--text)]">{quiz.title}</td>
                    <td className="px-3 py-4 text-[var(--muted)]">{quiz.subject}</td>
                    <td className="px-3 py-4 text-[var(--text)]">{quiz.questions}</td>
                    <td className="px-3 py-4 text-[var(--text)]">{quiz.duration} min</td>
                    <td className="px-3 py-4 text-[var(--text)]">{quiz.attempts}</td>
                    <td className="px-3 py-4 capitalize text-[var(--muted)]">{quiz.status}</td>
                    <td className="px-3 py-4">
                      <div className="flex gap-1">
                        <button title="Edit quiz" onClick={() => navigate(`/admin/assessments/quizzes/${quiz.id}/edit`)} className="rounded-lg p-2 text-[var(--muted)] hover:bg-[var(--surface-soft)]"><Pencil size={16} /></button>
                        <button title="Delete quiz" onClick={() => setDeleting(quiz)} className="rounded-lg p-2 text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10"><Trash2 size={16} /></button>
                      </div>
                    </td>
                  </tr>
                ))}
                {!filtered.length && <tr><td colSpan="7" className="py-10 text-center text-[var(--muted)]">No quizzes found.</td></tr>}
              </tbody>
            </table>
          </div>
        )}
      </section>

      <ConfirmDialog
        open={Boolean(deleting)}
        title="Delete quiz?"
        message={`Delete "${deleting?.title || ""}" from the demo quiz list?`}
        confirmText="Delete"
        onCancel={() => setDeleting(null)}
        onConfirm={remove}
      />
    </div>
  );
}
