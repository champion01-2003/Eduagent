
import { useEffect, useState } from "react";

const initial = {
  title: "",
  category: "Programming",
  level: "Beginner",
  instructor: "",
  status: "draft",
  description: "",
};

export default function CourseForm({ course, onSave, onCancel }) {
  const [form, setForm] = useState(initial);
  const [error, setError] = useState("");

  useEffect(() => {
    setForm(course ? { ...initial, ...course } : initial);
    setError("");
  }, [course]);

  const change = (e) =>
    setForm((old) => ({ ...old, [e.target.name]: e.target.value }));

  const submit = (e) => {
    e.preventDefault();

    if (!form.title.trim() || !form.instructor.trim()) {
      setError("Course title and instructor are required.");
      return;
    }

    onSave(form);
  };

  const inputClass =
    "mt-2 w-full rounded-xl border border-[var(--border)] bg-[var(--surface-soft)] px-3 py-3 text-sm text-[var(--text)] outline-none focus:border-[var(--brass)]";

  return (
    <form onSubmit={submit} className="space-y-5">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="text-sm font-semibold text-[var(--text)]">
          Course title
          <input className={inputClass} name="title" value={form.title} onChange={change} placeholder="e.g. Python Programming" />
        </label>

        <label className="text-sm font-semibold text-[var(--text)]">
          Instructor
          <input className={inputClass} name="instructor" value={form.instructor} onChange={change} placeholder="Instructor name" />
        </label>

        <label className="text-sm font-semibold text-[var(--text)]">
          Category
          <select className={inputClass} name="category" value={form.category} onChange={change}>
            <option>Programming</option>
            <option>Computer Science</option>
            <option>Web Development</option>
            <option>Artificial Intelligence</option>
            <option>Database</option>
          </select>
        </label>

        <label className="text-sm font-semibold text-[var(--text)]">
          Difficulty
          <select className={inputClass} name="level" value={form.level} onChange={change}>
            <option>Beginner</option>
            <option>Intermediate</option>
            <option>Advanced</option>
          </select>
        </label>

        <label className="text-sm font-semibold text-[var(--text)] sm:col-span-2">
          Publication status
          <select className={inputClass} name="status" value={form.status} onChange={change}>
            <option value="draft">Draft</option>
            <option value="review">Under review</option>
            <option value="published">Published</option>
          </select>
        </label>

        <label className="text-sm font-semibold text-[var(--text)] sm:col-span-2">
          Description
          <textarea className={inputClass} rows={4} name="description" value={form.description} onChange={change} placeholder="Describe what students will learn..." />
        </label>
      </div>

      {error && <p className="text-sm text-red-500">{error}</p>}

      <div className="flex justify-end gap-3 border-t border-[var(--border)] pt-4">
        <button type="button" onClick={onCancel} className="rounded-xl border border-[var(--border)] px-5 py-2.5 text-sm font-semibold text-[var(--text)]">
          Cancel
        </button>
        <button type="submit" className="rounded-xl bg-[var(--ink)] px-5 py-2.5 text-sm font-semibold text-white">
          {course ? "Save Changes" : "Create Course"}
        </button>
      </div>
    </form>
  );
}
