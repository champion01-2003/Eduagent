
import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Plus, Upload, FileQuestion, CheckCircle2, Pencil, Trash2 } from "lucide-react";
import toast from "react-hot-toast";

import StatsTile from "../../../components/StatsTile";
import ConfirmDialog from "../../../components/ConfirmDialog";
import QuestionFilters from "../components/QuestionFilters";
import BulkImportDialog from "../components/BulkImportDialog";

import {
  getQuestions,
  removeQuestion,
  importQuestions,
} from "../api/adminAssessmentApi";

export default function QuestionBankPage() {
  const navigate = useNavigate();
  const [questions, setQuestions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [difficulty, setDifficulty] = useState("all");
  const [type, setType] = useState("all");
  const [subject, setSubject] = useState("all");
  const [importOpen, setImportOpen] = useState(false);
  const [deleting, setDeleting] = useState(null);

  useEffect(() => {
    getQuestions()
      .then(setQuestions)
      .catch(() => toast.error("Unable to load questions"))
      .finally(() => setLoading(false));
  }, []);

  const filtered = useMemo(() => questions.filter((q) => {
    const query = search.toLowerCase();
    return (
      q.title.toLowerCase().includes(query) &&
      (difficulty === "all" || q.difficulty === difficulty) &&
      (type === "all" || q.type === type) &&
      (subject === "all" || q.subject === subject)
    );
  }), [questions, search, difficulty, type, subject]);

  const published = questions.filter((q) => q.status === "published").length;

  const handleImport = async (items) => {
    try {
      const imported = await importQuestions(items);
      setQuestions((old) => [...imported, ...old]);
      setImportOpen(false);
      toast.success(`${imported.length} questions imported`);
    } catch {
      toast.error("Import failed");
    }
  };

  const handleDelete = async () => {
    try {
      await removeQuestion(deleting.id);
      setQuestions((old) => old.filter((q) => q.id !== deleting.id));
      toast.success("Question deleted");
    } catch {
      toast.error("Unable to delete question");
    } finally {
      setDeleting(null);
    }
  };

  return (
    <div className="space-y-7">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-[var(--brass)]">Administration / Assessments</p>
          <h1 className="mt-2 text-3xl font-bold text-[var(--text)]">Question Bank</h1>
          <p className="mt-2 text-sm text-[var(--muted)]">Create, organize and reuse assessment questions.</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button onClick={() => setImportOpen(true)} className="inline-flex items-center gap-2 rounded-xl border border-[var(--border)] px-4 py-3 text-sm font-semibold text-[var(--text)]">
            <Upload size={16} /> Bulk Import
          </button>
          <button onClick={() => navigate("/admin/assessments/questions/new")} className="inline-flex items-center gap-2 rounded-xl bg-[var(--ink)] px-4 py-3 text-sm font-semibold text-white">
            <Plus size={16} /> Add Question
          </button>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <StatsTile title="Total Questions" value={questions.length} icon={FileQuestion} />
        <StatsTile title="Published Questions" value={published} icon={CheckCircle2} />
        <StatsTile title="Draft Questions" value={questions.length - published} icon={Pencil} />
      </div>

      <section className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5">
        <div className="mb-4 flex flex-col gap-3">
          <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search question text..." className="w-full rounded-xl border border-[var(--border)] bg-[var(--surface-soft)] px-4 py-3 text-sm text-[var(--text)]" />
          <QuestionFilters
            difficulty={difficulty}
            setDifficulty={setDifficulty}
            type={type}
            setType={setType}
            subject={subject}
            setSubject={setSubject}
          />
        </div>

        {loading ? (
          <p className="py-10 text-center text-sm text-[var(--muted)]">Loading questions...</p>
        ) : (
          <div className="space-y-3">
            {filtered.map((q) => (
              <article key={q.id} className="flex flex-col gap-4 rounded-xl border border-[var(--border)] p-4 sm:flex-row sm:items-center">
                <div className="min-w-0 flex-1">
                  <p className="text-xs text-[var(--muted)]">{q.id} · {q.subject} · {q.topic}</p>
                  <h3 className="mt-2 font-semibold text-[var(--text)]">{q.title}</h3>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {[q.type.toUpperCase(), q.difficulty, `${q.marks} marks`, q.status].map((tag) => (
                      <span key={tag} className="rounded-full bg-[var(--surface-soft)] px-2.5 py-1 text-[10px] font-semibold capitalize text-[var(--muted)]">{tag}</span>
                    ))}
                  </div>
                </div>
                <div className="flex shrink-0 gap-2">
                  <button onClick={() => navigate(`/admin/assessments/questions/${q.id}/edit`)} className="rounded-lg border border-[var(--border)] p-2 text-[var(--muted)]"><Pencil size={16} /></button>
                  <button onClick={() => setDeleting(q)} className="rounded-lg border border-[var(--border)] p-2 text-red-500"><Trash2 size={16} /></button>
                </div>
              </article>
            ))}
            {!filtered.length && <p className="py-10 text-center text-sm text-[var(--muted)]">No matching questions found.</p>}
          </div>
        )}
      </section>

      {importOpen && <BulkImportDialog onClose={() => setImportOpen(false)} onImport={handleImport} />}

      <ConfirmDialog
        open={Boolean(deleting)}
        title="Delete question?"
        message={`Remove "${deleting?.title || ""}" from the demo question bank?`}
        confirmText="Delete"
        onCancel={() => setDeleting(null)}
        onConfirm={handleDelete}
      />
    </div>
  );
}
