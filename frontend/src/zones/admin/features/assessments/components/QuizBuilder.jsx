
import { useMemo, useState } from "react";
import { Plus, Search, X } from "lucide-react";

export default function QuizBuilder({ questions = [], selected = [], onChange }) {
  const [search, setSearch] = useState("");

  const available = useMemo(() => {
    return questions.filter((q) =>
      !selected.some((item) => item.id === q.id) &&
      q.title.toLowerCase().includes(search.toLowerCase())
    );
  }, [questions, selected, search]);

  const add = (question) => onChange([...selected, question]);
  const remove = (id) => onChange(selected.filter((q) => q.id !== id));

  return (
    <div className="grid gap-5 lg:grid-cols-2">
      <section className="rounded-xl border border-[var(--border)] p-4">
        <h3 className="font-bold text-[var(--text)]">Available Questions</h3>
        <div className="relative my-4">
          <Search size={16} className="absolute left-3 top-3 text-[var(--muted)]" />
          <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search questions..." className="w-full rounded-xl border border-[var(--border)] bg-[var(--surface-soft)] py-2.5 pl-9 pr-3 text-sm text-[var(--text)]" />
        </div>

        <div className="max-h-80 space-y-2 overflow-y-auto">
          {available.map((q) => (
            <div key={q.id} className="flex items-center gap-2 rounded-lg bg-[var(--surface-soft)] p-3">
              <p className="min-w-0 flex-1 text-sm text-[var(--text)]">{q.title}</p>
              <button onClick={() => add(q)} className="rounded-lg p-2 text-[var(--brass)]"><Plus size={16} /></button>
            </div>
          ))}
          {!available.length && <p className="py-6 text-center text-xs text-[var(--muted)]">No available questions.</p>}
        </div>
      </section>

      <section className="rounded-xl border border-[var(--border)] p-4">
        <div className="flex items-center justify-between">
          <h3 className="font-bold text-[var(--text)]">Selected Questions</h3>
          <span className="rounded-full bg-[var(--surface-soft)] px-3 py-1 text-xs text-[var(--muted)]">{selected.length} selected</span>
        </div>

        <div className="mt-4 max-h-80 space-y-2 overflow-y-auto">
          {selected.map((q, index) => (
            <div key={q.id} className="flex items-center gap-2 rounded-lg bg-[var(--surface-soft)] p-3">
              <span className="text-xs font-bold text-[var(--brass)]">{index + 1}.</span>
              <p className="min-w-0 flex-1 text-sm text-[var(--text)]">{q.title}</p>
              <span className="text-xs text-[var(--muted)]">{q.marks}m</span>
              <button onClick={() => remove(q.id)} className="rounded-lg p-1 text-red-500"><X size={15} /></button>
            </div>
          ))}
          {!selected.length && <p className="py-6 text-center text-xs text-[var(--muted)]">Add questions from the left panel.</p>}
        </div>

        <div className="mt-4 border-t border-[var(--border)] pt-3 text-sm font-semibold text-[var(--text)]">
          Total marks: {selected.reduce((sum, q) => sum + Number(q.marks || 0), 0)}
        </div>
      </section>
    </div>
  );
}
