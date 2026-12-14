
import { useRef, useState } from "react";
import { FileUp, File, X } from "lucide-react";

export default function FileUploader({ onFileSelect, accept = ".pdf,.doc,.docx,.ppt,.pptx,.png,.jpg,.zip" }) {
  const inputRef = useRef(null);
  const [file, setFile] = useState(null);
  const [error, setError] = useState("");

  const selectFile = (selected) => {
    if (!selected) return;

    if (selected.size > 10 * 1024 * 1024) {
      setError("File size must be 10 MB or less.");
      return;
    }

    setError("");
    setFile(selected);
    onFileSelect?.(selected);
  };

  return (
    <div>
      <input
        ref={inputRef}
        type="file"
        accept={accept}
        className="hidden"
        onChange={(e) => selectFile(e.target.files?.[0])}
      />

      <button
        type="button"
        onClick={() => inputRef.current?.click()}
        className="flex w-full flex-col items-center justify-center rounded-2xl border-2 border-dashed border-[var(--border)] bg-[var(--surface-soft)] px-5 py-10 text-center transition hover:border-[var(--brass)]"
      >
        <span className="mb-3 grid h-12 w-12 place-items-center rounded-xl bg-[var(--surface)] text-[var(--brass)]">
          <FileUp size={23} />
        </span>
        <span className="text-sm font-semibold text-[var(--text)]">Click to upload a file</span>
        <span className="mt-1 text-xs text-[var(--muted)]">Maximum file size: 10 MB</span>
      </button>

      {error && <p className="mt-2 text-xs text-red-500">{error}</p>}

      {file && (
        <div className="mt-3 flex items-center gap-3 rounded-xl border border-[var(--border)] p-3">
          <File size={20} className="text-[var(--brass)]" />
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-semibold text-[var(--text)]">{file.name}</p>
            <p className="text-xs text-[var(--muted)]">{(file.size / 1024 / 1024).toFixed(2)} MB</p>
          </div>
          <button
            type="button"
            onClick={() => {
              setFile(null);
              setError("");
              if (inputRef.current) inputRef.current.value = "";
              onFileSelect?.(null);
            }}
            className="rounded-lg p-2 text-[var(--muted)] hover:bg-[var(--surface-soft)]"
          >
            <X size={16} />
          </button>
        </div>
      )}
    </div>
  );
}
