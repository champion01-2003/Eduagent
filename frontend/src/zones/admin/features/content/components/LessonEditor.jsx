
import { useState } from "react";
import RichTextEditor from "../../../components/RichTextEditor";

export default function LessonEditor({ lesson, onSave, onCancel }) {
  const [title, setTitle] = useState(lesson?.title || "");
  const [videoUrl, setVideoUrl] = useState(lesson?.videoUrl || "");
  const [content, setContent] = useState(lesson?.content || "");

  const submit = (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    onSave({ title, videoUrl, content });
  };

  return (
    <form onSubmit={submit} className="space-y-4 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5">
      <h3 className="font-bold text-[var(--text)]">
        {lesson ? "Edit Lesson" : "Create Lesson"}
      </h3>

      <label className="block text-sm font-semibold text-[var(--text)]">
        Lesson title
        <input value={title} onChange={(e) => setTitle(e.target.value)} className="mt-2 w-full rounded-xl border border-[var(--border)] bg-[var(--surface-soft)] px-3 py-3 text-sm" placeholder="Enter lesson title" />
      </label>

      <label className="block text-sm font-semibold text-[var(--text)]">
        Video URL (optional)
        <input value={videoUrl} onChange={(e) => setVideoUrl(e.target.value)} className="mt-2 w-full rounded-xl border border-[var(--border)] bg-[var(--surface-soft)] px-3 py-3 text-sm" placeholder="https://..." />
      </label>

      <div>
        <p className="mb-2 text-sm font-semibold text-[var(--text)]">Lesson content</p>
        <RichTextEditor value={content} onChange={setContent} />
      </div>

      <div className="flex justify-end gap-3">
        <button type="button" onClick={onCancel} className="rounded-xl border border-[var(--border)] px-4 py-2 text-sm">Cancel</button>
        <button className="rounded-xl bg-[var(--ink)] px-4 py-2 text-sm font-semibold text-white">Save Lesson</button>
      </div>
    </form>
  );
}
