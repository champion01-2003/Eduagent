
import { useEffect, useState } from "react";
import { Plus, ClipboardCheck, FileText, Trash2, Pencil } from "lucide-react";
import toast from "react-hot-toast";
import {
  getAssignments,
  saveAssignment,
  removeAssignment,
} from "../api/adminAssessmentApi";
import ConfirmDialog from "../../../components/ConfirmDialog";

const initial = {
  title: "",
  course: "Complete Java Programming",
  dueDate: "",
  status: "draft",
};

export default function AssignmentManagementPage() {
  const [assignments, setAssignments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState(initial);
  const [editing, setEditing] = useState(null);
  const [deleting, setDeleting] = useState(null);
  const [formOpen, setFormOpen] = useState(false);

  useEffect(() => {
    getAssignments()
      .then(setAssignments)
      .catch(() => toast.error("Unable to load assignments"))
      .finally(() => setLoading(false));
  }, []);

  const openEdit = (assignment) => {
    setEditing(assignment);
    setForm({
      title: assignment.title,
      course: assignment.course,
      dueDate: assignment.dueDate,
      status: assignment.status,
    });
    setFormOpen(true);
  };

  const openCreate = () => {
    setEditing(null);
    setForm(initial);
    setFormOpen(true);
  };

  const save = async (e) => {
    e.preventDefault();

    if (!form.title.trim() || !form.dueDate) {
      toast.error("Enter an assignment title and due date");
      return;
    }

    try {
      const result = await saveAssignment({
        ...form,
        ...(editing ? { id: editing.id } : {}),
      });

      setAssignments((old) => editing
        ? old.map((item) => item.id === result.id ? result : item)
        : [result, ...old]
      );

      setFormOpen(false);
      setEditing(null);
      toast.success("Assignment saved");
    } catch {
      toast.error("Unable to save assignment");
    }
  };

  const remove = async () => {
    try {
      await removeAssignment(deleting.id);
      setAssignments((old) => old.filter((item) => item.id !== deleting.id));
      toast.success("Assignment deleted");
    } catch {
      toast.error("Unable to delete assignment");
    } finally {
      setDeleting(null);
    }
  };

  return (
    <div className="space-y-7">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-[var(--brass)]">Administration / Assessments</p>
          <h1 className="mt-2 text-3xl font-bold text-[var(--text)]">Assignment Management</h1>
          <p className="mt-2 text-sm text-[var(--muted)]">Publish coursework and track submission counts.</p>
        </div>
        <button onClick={openCreate} className="inline-flex items-center justify-center gap-2 rounded-xl bg-[var(--ink)] px-5 py-3 text-sm font-semibold text-white">
          <Plus size={17} /> Create Assignment
        </button>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5">
          <FileText className="mb-3 text-[var(--brass)]" />
          <p className="text-sm text-[var(--muted)]">Total assignments</p>
          <p className="mt-1 text-2xl font-bold text-[var(--text)]">{assignments.length}</p>
        </div>
        <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5">
          <ClipboardCheck className="mb-3 text-[var(--brass)]" />
          <p className="text-sm text-[var(--muted)]">Published</p>
          <p className="mt-1 text-2xl font-bold text-[var(--text)]">{assignments.filter((a) => a.status === "published").length}</p>
        </div>
        <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5">
          <FileText className="mb-3 text-[var(--brass)]" />
          <p className="text-sm text-[var(--muted)]">Submissions</p>
          <p className="mt-1 text-2xl font-bold text-[var(--text)]">{assignments.reduce((sum, a) => sum + a.submissions, 0)}</p>
        </div>
      </div>

      <section className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5">
        {loading ? <p className="py-10 text-center text-sm text-[var(--muted)]">Loading assignments...</p> : (
          <div className="space-y-3">
            {assignments.map((assignment) => (
              <article key={assignment.id} className="flex flex-col justify-between gap-4 rounded-xl border border-[var(--border)] p-4 sm:flex-row sm:items-center">
                <div className="min-w-0">
                  <h3 className="font-bold text-[var(--text)]">{assignment.title}</h3>
                  <p className="mt-1 text-xs text-[var(--muted)]">{assignment.course}</p>
                  <div className="mt-3 flex flex-wrap gap-3 text-xs text-[var(--muted)]">
                    <span>Due: {assignment.dueDate}</span>
                    <span>{assignment.submissions}/{assignment.totalStudents} submissions</span>
                    <span className="capitalize">{assignment.status}</span>
                  </div>
                </div>
                <div className="flex shrink-0 gap-2">
                  <button onClick={() => openEdit(assignment)} className="rounded-lg border border-[var(--border)] p-2 text-[var(--muted)]"><Pencil size={16} /></button>
                  <button onClick={() => setDeleting(assignment)} className="rounded-lg border border-[var(--border)] p-2 text-red-500"><Trash2 size={16} /></button>
                </div>
              </article>
            ))}
            {!assignments.length && <p className="py-10 text-center text-sm text-[var(--muted)]">No assignments available.</p>}
          </div>
        )}
      </section>

      {formOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/50 p-4">
          <form onSubmit={save} className="my-auto w-full max-w-xl space-y-4 rounded-2xl bg-[var(--surface)] p-6 shadow-2xl">
            <h2 className="text-xl font-bold text-[var(--text)]">{editing ? "Edit Assignment" : "Create Assignment"}</h2>

            <label className="block text-sm font-semibold text-[var(--text)]">
              Assignment title
              <input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} className="mt-2 w-full rounded-xl border border-[var(--border)] bg-[var(--surface-soft)] px-3 py-3 text-sm" placeholder="Enter assignment title" />
            </label>

            <label className="block text-sm font-semibold text-[var(--text)]">
              Course
              <select value={form.course} onChange={(e) => setForm({ ...form, course: e.target.value })} className="mt-2 w-full rounded-xl border border-[var(--border)] bg-[var(--surface-soft)] px-3 py-3 text-sm">
                <option>Complete Java Programming</option>
                <option>Data Structures and Algorithms</option>
                <option>React Development Masterclass</option>
                <option>Database Management Systems</option>
              </select>
            </label>

            <label className="block text-sm font-semibold text-[var(--text)]">
              Due date
              <input type="date" value={form.dueDate} onChange={(e) => setForm({ ...form, dueDate: e.target.value })} className="mt-2 w-full rounded-xl border border-[var(--border)] bg-[var(--surface-soft)] px-3 py-3 text-sm" />
            </label>

            <label className="block text-sm font-semibold text-[var(--text)]">
              Status
              <select value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })} className="mt-2 w-full rounded-xl border border-[var(--border)] bg-[var(--surface-soft)] px-3 py-3 text-sm">
                <option value="draft">Draft</option>
                <option value="published">Published</option>
              </select>
            </label>

            <div className="flex justify-end gap-3 border-t border-[var(--border)] pt-4">
              <button type="button" onClick={() => setFormOpen(false)} className="rounded-xl border border-[var(--border)] px-4 py-2.5 text-sm font-semibold text-[var(--text)]">Cancel</button>
              <button type="submit" className="rounded-xl bg-[var(--ink)] px-5 py-2.5 text-sm font-semibold text-white">Save Assignment</button>
            </div>
          </form>
        </div>
      )}

      <ConfirmDialog
        open={Boolean(deleting)}
        title="Delete assignment?"
        message={`Delete "${deleting?.title || ""}" from the demo assignments?`}
        confirmText="Delete"
        onCancel={() => setDeleting(null)}
        onConfirm={remove}
      />
    </div>
  );
}
