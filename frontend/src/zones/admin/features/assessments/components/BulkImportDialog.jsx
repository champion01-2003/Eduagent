
import { useRef, useState } from "react";
import { FileUp, X } from "lucide-react";

export default function BulkImportDialog({ onClose, onImport }) {
  const inputRef = useRef(null);
  const [file, setFile] = useState(null);
  const [questions, setQuestions] = useState([]);
  const [error, setError] = useState("");

  const readFile = async (selected) => {
    if (!selected) return;

    try {
      const text = await selected.text();
      const parsed = JSON.parse(text);

      if (!Array.isArray(parsed) || parsed.length === 0) {
        throw new Error("The JSON must contain a non-empty array.");
      }

      const valid = parsed.every((item) =>
        item &&
        typeof item.title === "string" &&
        item.title.trim() &&
        ["mcq", "short", "long"].includes(item.type)
      );

      if (!valid) {
        throw new Error("Each question needs a title and a valid type.");
      }

      setFile(selected);
      setQuestions(parsed);
      setError("");
    } catch (err) {
      setFile(null);
      setQuestions([]);
      setError(err.message || "Invalid JSON file.");
    }
  };

  const submit = () => {
    if (questions.length) onImport(questions);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm">
      <div className="w-full max-w-xl rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 shadow-2xl">
        <div className="mb-5 flex items-center justify-between">
          <div>
            <h2 className="text-xl font-bold text-[var(--text)]">Bulk Import Questions</h2>
            <p className="mt-1 text-xs text-[var(--muted)]">Import questions from a JSON file.</p>
          </div>
          <button onClick={onClose} className="rounded-lg p-2 text-[var(--muted)]"><X size={18} /></button>
        </div>

        <input
          ref={inputRef}
          type="file"
          accept=".json,application/json"
          className="hidden"
          onChange={(e) => readFile(e.target.files?.[0])}
        />

        <button onClick={() => inputRef.current?.click()} className="flex w-full flex-col items-center rounded-xl border-2 border-dashed border-[var(--border)] bg-[var(--surface-soft)] p-9 text-center">
          <FileUp size={28} className="mb-3 text-[var(--brass)]" />
          <span className="text-sm font-semibold text-[var(--text)]">Choose JSON file</span>
          <span className="mt-1 text-xs text-[var(--muted)]">Select a prepared question array</span>
        </button>

        {file && (
          <div className="mt-4 rounded-xl border border-[var(--border)] p-3">
            <p className="text-sm font-semibold text-[var(--text)]">{file.name}</p>
            <p className="mt-1 text-xs text-[var(--muted)]">{questions.length} questions ready to import</p>
          </div>
        )}

        {error && <p className="mt-3 text-sm text-red-500">{error}</p>}

        <div className="mt-6 flex justify-end gap-3">
          <button onClick={onClose} className="rounded-xl border border-[var(--border)] px-4 py-2.5 text-sm font-semibold text-[var(--text)]">Cancel</button>
          <button onClick={submit} disabled={!questions.length} className="rounded-xl bg-[var(--ink)] px-5 py-2.5 text-sm font-semibold text-white disabled:opacity-40">
            Import {questions.length || ""} Questions
          </button>
        </div>
      </div>
    </div>
  );
}
