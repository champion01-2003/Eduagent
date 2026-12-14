
import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Plus, BookOpen, Users, Eye, Pencil, Trash2 } from "lucide-react";
import toast from "react-hot-toast";
import { getCourses, saveCourse, removeCourse } from "../api/adminContentApi";
import CourseForm from "../components/CourseForm";
import StatsTile from "../../../components/StatsTile";
import ConfirmDialog from "../../../components/ConfirmDialog";

export default function CourseManagementPage() {
  const navigate = useNavigate();
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("all");
  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [deleting, setDeleting] = useState(null);

  useEffect(() => {
    getCourses()
      .then(setCourses)
      .catch(() => toast.error("Unable to load courses"))
      .finally(() => setLoading(false));
  }, []);

  const filtered = useMemo(() => courses.filter((course) => {
    const query = search.toLowerCase();
    return (
      (course.title.toLowerCase().includes(query) ||
        course.instructor.toLowerCase().includes(query)) &&
      (status === "all" || course.status === status)
    );
  }), [courses, search, status]);

  const save = async (data) => {
    try {
      const result = await saveCourse({ ...data, ...(editing ? { id: editing.id } : {}) });
      setCourses((old) => editing
        ? old.map((item) => item.id === result.id ? result : item)
        : [result, ...old]
      );
      toast.success(editing ? "Course updated" : "Course created");
      setFormOpen(false);
      setEditing(null);
    } catch {
      toast.error("Could not save course");
    }
  };

  const remove = async () => {
    try {
      await removeCourse(deleting.id);
      setCourses((old) => old.filter((course) => course.id !== deleting.id));
      toast.success("Course deleted");
    } catch {
      toast.error("Could not delete course");
    } finally {
      setDeleting(null);
    }
  };

  const published = courses.filter((c) => c.status === "published").length;
  const students = courses.reduce((sum, c) => sum + c.students, 0);

  return (
    <div className="space-y-7">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--brass)]">Administration / Content</p>
          <h1 className="mt-2 text-3xl font-bold text-[var(--text)]">Course Management</h1>
          <p className="mt-2 text-sm text-[var(--muted)]">Create, organize and publish learning courses.</p>
        </div>
        <button onClick={() => { setEditing(null); setFormOpen(true); }} className="inline-flex items-center justify-center gap-2 rounded-xl bg-[var(--ink)] px-5 py-3 text-sm font-semibold text-white">
          <Plus size={17} /> Create Course
        </button>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <StatsTile title="Total Courses" value={courses.length} icon={BookOpen} />
        <StatsTile title="Published Courses" value={published} icon={Eye} />
        <StatsTile title="Total Enrollments" value={students} icon={Users} />
      </div>

      <section className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5">
        <div className="mb-5 flex flex-col gap-3 sm:flex-row">
          <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search courses or instructors..." className="min-w-0 flex-1 rounded-xl border border-[var(--border)] bg-[var(--surface-soft)] px-4 py-3 text-sm text-[var(--text)]" />
          <select value={status} onChange={(e) => setStatus(e.target.value)} className="rounded-xl border border-[var(--border)] bg-[var(--surface-soft)] px-4 py-3 text-sm text-[var(--text)]">
            <option value="all">All statuses</option>
            <option value="published">Published</option>
            <option value="draft">Draft</option>
            <option value="review">Under review</option>
          </select>
        </div>

        {loading ? (
          <p className="py-10 text-center text-sm text-[var(--muted)]">Loading courses...</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[750px] text-left text-sm">
              <thead className="border-b border-[var(--border)] text-xs uppercase text-[var(--muted)]">
                <tr>{["Course", "Instructor", "Level", "Lessons", "Students", "Status", "Actions"].map((x) => <th key={x} className="px-3 py-4">{x}</th>)}</tr>
              </thead>
              <tbody className="divide-y divide-[var(--border)]">
                {filtered.map((course) => (
                  <tr key={course.id} className="hover:bg-[var(--surface-soft)]">
                    <td className="px-3 py-4">
                      <p className="font-semibold text-[var(--text)]">{course.title}</p>
                      <p className="mt-1 text-xs text-[var(--muted)]">{course.category}</p>
                    </td>
                    <td className="px-3 py-4 text-[var(--muted)]">{course.instructor}</td>
                    <td className="px-3 py-4 text-[var(--muted)]">{course.level}</td>
                    <td className="px-3 py-4 text-[var(--text)]">{course.lessons}</td>
                    <td className="px-3 py-4 text-[var(--text)]">{course.students.toLocaleString()}</td>
                    <td className="px-3 py-4">
                      <span className="rounded-full bg-[var(--surface-soft)] px-3 py-1 text-xs capitalize text-[var(--text)]">{course.status}</span>
                    </td>
                    <td className="px-3 py-4">
                      <div className="flex gap-1">
                        <button title="Manage topics" onClick={() => navigate(`/admin/content/courses/${course.id}/topics`)} className="rounded-lg p-2 text-[var(--muted)] hover:bg-[var(--surface-soft)]"><BookOpen size={16} /></button>
                        <button title="Edit course" onClick={() => { setEditing(course); setFormOpen(true); }} className="rounded-lg p-2 text-[var(--muted)] hover:bg-[var(--surface-soft)]"><Pencil size={16} /></button>
                        <button title="Delete course" onClick={() => setDeleting(course)} className="rounded-lg p-2 text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10"><Trash2 size={16} /></button>
                      </div>
                    </td>
                  </tr>
                ))}
                {!filtered.length && <tr><td colSpan="7" className="py-12 text-center text-[var(--muted)]">No courses found.</td></tr>}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {formOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/50 p-4">
          <div className="my-auto w-full max-w-2xl rounded-2xl bg-[var(--surface)] p-6 shadow-2xl">
            <h2 className="mb-5 text-xl font-bold text-[var(--text)]">{editing ? "Edit Course" : "Create Course"}</h2>
            <CourseForm course={editing} onSave={save} onCancel={() => setFormOpen(false)} />
          </div>
        </div>
      )}

      <ConfirmDialog
        open={Boolean(deleting)}
        title="Delete course?"
        message={`Delete "${deleting?.title || ""}" from the demo catalog?`}
        confirmText="Delete"
        onCancel={() => setDeleting(null)}
        onConfirm={remove}
      />
    </div>
  );
}
