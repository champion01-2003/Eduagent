
import { useState } from "react";
import FileUploader from "./FileUploader";

export default function ResourceForm({ onSave, onCancel }) {
  const [form, setForm] = useState({
    title: "",
    category: "Programming",
    type: "PDF",
    status: "draft",
    url: "",
    file: null,
  });

  const [error, setError] = useState("");

  const change = (e) =>
    setForm((old) => ({ ...old, [e.target.name]: e.target.value }));

  const submit = (e) => {
    e.preventDefault();

    if (!form.title.trim()) {
      setError("Resource title is required.");
      return;
    }

    if (form.type === "Link" && !form.url.trim()) {
      setError("Enter a resource URL.");
      return;
    }

    if (form.type !== "Link" && !form.file) {
      setError("Select a file to upload.");
      return;
    }

    onSave(form);
  };

  const inputClass =
    "mt-2 w-full rounded-xl border border-[var(--border)] bg-[var(--surface-soft)] px-3 py-3 text-sm text-[var(--text)]";

  return (
    <form onSubmit={submit} className="space-y-4">
      <label className="block text-sm font-semibold text-[var(--text)]">
        Resource title
        <input name="title" value={form.title} onChange={change} className={inputClass} placeholder="Enter resource name" />
      </label>

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="text-sm font-semibold text-[var(--text)]">
          Category
          <select name="category" value={form.category} onChange={change} className={inputClass}>
            <option>Programming</option>
            <option>Computer Science</option>
            <option>Web Development</option>
            <option>Artificial Intelligence</option>
            <option>Database</option>
          </select>
        </label>

        <label className="text-sm font-semibold text-[var(--text)]">
          Resource type
          <select name="type" value={form.type} onChange={change} className={inputClass}>
            <option value="PDF">PDF / Document</option>
            <option value="Presentation">Presentation</option>
            <option value="Image">Image</option>
            <option value="Link">External Link</option>
          </select>
        </label>
      </div>

      {form.type === "Link" ? (
        <label className="block text-sm font-semibold text-[var(--text)]">
          Resource URL
          <input name="url" type="url" value={form.url} onChange={change} className={inputClass} placeholder="https://example.com/resource" />
        </label>
      ) : (
        <div>
          <p className="mb-2 text-sm font-semibold text-[var(--text)]">Choose file</p>
          <FileUploader onFileSelect={(file) => setForm((old) => ({ ...old, file }))} />
        </div>
      )}

      <label className="block text-sm font-semibold text-[var(--text)]">
        Publication status
        <select name="status" value={form.status} onChange={change} className={inputClass}>
          <option value="draft">Draft</option>
          <option value="published">Published</option>
        </select>
      </label>

      {error && <p className="text-sm text-red-500">{error}</p>}

      <div className="flex justify-end gap-3 border-t border-[var(--border)] pt-4">
        <button type="button" onClick={onCancel} className="rounded-xl border border-[var(--border)] px-4 py-2.5 text-sm font-semibold text-[var(--text)]">Cancel</button>
        <button type="submit" className="rounded-xl bg-[var(--ink)] px-5 py-2.5 text-sm font-semibold text-white">Save Resource</button>
      </div>
    </form>
  );
}
