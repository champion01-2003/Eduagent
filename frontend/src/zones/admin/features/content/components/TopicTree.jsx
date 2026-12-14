
import { useState } from "react";
import { ChevronDown, ChevronRight, BookOpen, Plus, Trash2 } from "lucide-react";

export default function TopicTree({ topics = [], onAdd, onRemove }) {
  const [expanded, setExpanded] = useState({});

  return (
    <div className="space-y-3">
      {topics.map((topic) => (
        <div key={topic.id} className="overflow-hidden rounded-xl border border-[var(--border)]">
          <div className="flex items-center gap-2 p-3">
            <button
              onClick={() => setExpanded((old) => ({ ...old, [topic.id]: !old[topic.id] }))}
              className="rounded-lg p-1 text-[var(--muted)]"
            >
              {expanded[topic.id] ? <ChevronDown size={17} /> : <ChevronRight size={17} />}
            </button>
            <BookOpen size={17} className="text-[var(--brass)]" />
            <span className="flex-1 text-sm font-semibold text-[var(--text)]">{topic.title}</span>
            <span className="text-xs text-[var(--muted)]">{topic.lessons?.length || 0} lessons</span>
            <button onClick={() => onRemove(topic.id)} className="rounded-lg p-2 text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10">
              <Trash2 size={15} />
            </button>
          </div>

          {expanded[topic.id] && (
            <div className="space-y-2 border-t border-[var(--border)] bg-[var(--surface-soft)] p-4">
              {(topic.lessons || []).map((lesson, index) => (
                <div key={`${topic.id}-${index}`} className="flex items-center gap-2 text-sm text-[var(--muted)]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[var(--brass)]" />
                  {lesson}
                </div>
              ))}
              {!topic.lessons?.length && (
                <p className="text-xs text-[var(--muted)]">No lessons added yet.</p>
              )}
            </div>
          )}
        </div>
      ))}

      <button onClick={onAdd} className="inline-flex items-center gap-2 rounded-xl border border-dashed border-[var(--border)] px-4 py-3 text-sm font-semibold text-[var(--brass)] hover:bg-[var(--surface-soft)]">
        <Plus size={16} /> Add Topic
      </button>
    </div>
  );
}
