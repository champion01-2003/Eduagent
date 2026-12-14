
import { useEffect, useState } from "react";
import { Plus, Trash2 } from "lucide-react";

const initial = {
  title: "",
  type: "mcq",
  subject: "Java",
  topic: "",
  difficulty: "easy",
  marks: 2,
  options: ["", "", "", ""],
  answer: 0,
  explanation: "",
  status: "draft",
};

export default function QuestionForm({ question, onSave, onCancel }) {
  const [form, setForm] = useState(initial);
  const [error, setError] = useState("");

  useEffect(() => {
    setForm(question ? { ...initial, ...question } : initial);
    setError("");
  }, [question]);

  const change = (key, value) =>
    setForm((old) => ({ ...old, [key]: value }));

  const updateOption = (index, value) => {
    const options = [...form.options];
    options[index] = value;
    change("options", options);
  };

  const addOption = () => {
    if (form.options.length < 6) {
      change("options", [...form.options, ""]);
    }
  };

  const removeOption = (index) => {
    const options = form.options.filter((_, i) => i !== index);
    const answer = Math.min(Number(form.answer), options.length - 1);
    setForm((old) => ({ ...old, options, answer }));
  };

  const submit = (e) => {
    e.preventDefault();

    if (!form.title.trim() || !form.topic.trim()) {
      setError("Question and topic are required.");
      return;
    }

    if (form.type === "mcq") {
      if (form.options.length < 2 || form.options.some((item) => !item.trim())) {
        setError("Provide at least two complete answer options.");
        return;
      }
    }

    setError("");
    onSave({
      ...form,
      marks: Number(form.marks),
      answer: form.type === "mcq" ? Number(form.answer) : form.answer,
    });
  };

  const inputClass =
    "mt-2 w-full rounded-xl border border-[var(--border)] bg-[var(--surface-soft)] px-3 py-3 text-sm text-[var(--text)]";

  return (
    <form onSubmit={submit} className="space-y-5">
      <label className="block text-sm font-semibold text-[var(--text)]">
        Question
        <textarea value={form.title} onChange={(e) => change("title", e.target.value)} rows={3} className={inputClass} placeholder="Enter the question..." />
      </label>

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="text-sm font-semibold text-[var(--text)]">
          Question type
          <select value={form.type} onChange={(e) => change("type", e.target.value)} className={inputClass}>
            <option value="mcq">Multiple choice</option>
            <option value="short">Short answer</option>
            <option value="long">Long answer</option>
          </select>
        </label>

        <label className="text-sm font-semibold text-[var(--text)]">
          Subject
          <select value={form.subject} onChange={(e) => change("subject", e.target.value)} className={inputClass}>
            <option>Java</option>
            <option>DSA</option>
            <option>Operating Systems</option>
            <option>Networking</option>
            <option>DBMS</option>
            <option>Web Development</option>
          </select>
        </label>

        <label className="text-sm font-semibold text-[var(--text)]">
          Topic
          <input value={form.topic} onChange={(e) => change("topic", e.target.value)} className={inputClass} placeholder="e.g. OOP, Arrays..." />
        </label>

        <label className="text-sm font-semibold text-[var(--text)]">
          Difficulty
          <select value={form.difficulty} onChange={(e) => change("difficulty", e.target.value)} className={inputClass}>
            <option value="easy">Easy</option>
            <option value="medium">Medium</option>
            <option value="hard">Hard</option>
          </select>
        </label>

        <label className="text-sm font-semibold text-[var(--text)]">
          Marks
          <input type="number" min="1" value={form.marks} onChange={(e) => change("marks", e.target.value)} className={inputClass} />
        </label>

        <label className="text-sm font-semibold text-[var(--text)]">
          Status
          <select value={form.status} onChange={(e) => change("status", e.target.value)} className={inputClass}>
            <option value="draft">Draft</option>
            <option value="published">Published</option>
          </select>
        </label>
      </div>

      {form.type === "mcq" && (
        <div className="space-y-3 rounded-xl border border-[var(--border)] p-4">
          <div className="flex items-center justify-between gap-3">
            <h3 className="font-bold text-[var(--text)]">Answer options</h3>
            <button type="button" onClick={addOption} disabled={form.options.length >= 6} className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--brass)] disabled:opacity-40">
              <Plus size={15} /> Add option
            </button>
          </div>

          {form.options.map((option, index) => (
            <div key={index} className="flex items-center gap-2">
              <input
                type="radio"
                name="correct-answer"
                checked={Number(form.answer) === index}
                onChange={() => change("answer", index)}
                aria-label={`Mark option ${index + 1} as correct`}
              />
              <input value={option} onChange={(e) => updateOption(index, e.target.value)} placeholder={`Option ${index + 1}`} className="min-w-0 flex-1 rounded-lg border border-[var(--border)] bg-[var(--surface-soft)] px-3 py-2.5 text-sm text-[var(--text)]" />
              {form.options.length > 2 && (
                <button type="button" onClick={() => removeOption(index)} className="p-2 text-red-500"><Trash2 size={15} /></button>
              )}
            </div>
          ))}
          <p className="text-xs text-[var(--muted)]">Select the radio button beside the correct answer.</p>
        </div>
      )}

      <label className="block text-sm font-semibold text-[var(--text)]">
        Explanation / Answer guidance
        <textarea value={form.explanation} onChange={(e) => change("explanation", e.target.value)} rows={3} className={inputClass} placeholder="Explain the correct answer or provide evaluation guidance..." />
      </label>

      {error && <p className="text-sm text-red-500">{error}</p>}

      <div className="flex justify-end gap-3 border-t border-[var(--border)] pt-4">
        <button type="button" onClick={onCancel} className="rounded-xl border border-[var(--border)] px-4 py-2.5 text-sm font-semibold text-[var(--text)]">Cancel</button>
        <button type="submit" className="rounded-xl bg-[var(--ink)] px-5 py-2.5 text-sm font-semibold text-white">{question ? "Save Changes" : "Add Question"}</button>
      </div>
    </form>
  );
}
