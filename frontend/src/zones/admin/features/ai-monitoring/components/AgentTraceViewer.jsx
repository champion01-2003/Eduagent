
import { useState } from "react";
import { CheckCircle2, Circle, Clock3, XCircle, LoaderCircle, ChevronDown } from "lucide-react";

const statusIcon = {
  completed: CheckCircle2,
  failed: XCircle,
  running: LoaderCircle,
  pending: Circle,
};

const statusColor = {
  completed: "text-emerald-600",
  failed: "text-red-500",
  running: "text-amber-500",
  pending: "text-[var(--muted)]",
};

export default function AgentTraceViewer({ traces = [] }) {
  const [selectedId, setSelectedId] = useState(traces[0]?.id || "");
  const [expanded, setExpanded] = useState(true);

  const selected = traces.find((trace) => trace.id === selectedId);

  return (
    <div className="space-y-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h3 className="font-bold text-[var(--text)]">Execution Trace</h3>
          <p className="mt-1 text-xs text-[var(--muted)]">Inspect individual agent workflow steps.</p>
        </div>

        <select
          value={selectedId}
          onChange={(event) => setSelectedId(event.target.value)}
          className="max-w-full rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3 py-2.5 text-sm text-[var(--text)]"
        >
          {traces.map((trace) => (
            <option key={trace.id} value={trace.id}>
              {trace.id} · {trace.agent}
            </option>
          ))}
        </select>
      </div>

      {!selected ? (
        <p className="py-8 text-center text-sm text-[var(--muted)]">No execution traces available.</p>
      ) : (
        <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface-soft)] p-4 sm:p-5">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <p className="text-xs text-[var(--muted)]">{selected.id}</p>
              <h4 className="mt-1 font-bold text-[var(--text)]">{selected.agent}</h4>
              <p className="mt-1 text-sm text-[var(--muted)]">{selected.task}</p>
            </div>

            <span className={`rounded-full px-3 py-1 text-xs font-semibold ${
              selected.status === "success"
                ? "bg-emerald-500/10 text-emerald-600"
                : selected.status === "failed"
                ? "bg-red-500/10 text-red-500"
                : "bg-amber-500/10 text-amber-600"
            }`}>
              {selected.status}
            </span>
          </div>

          <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3">
            <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-3">
              <p className="text-xs text-[var(--muted)]">Duration</p>
              <p className="mt-1 font-bold text-[var(--text)]">{selected.duration}s</p>
            </div>
            <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-3">
              <p className="text-xs text-[var(--muted)]">Tokens</p>
              <p className="mt-1 font-bold text-[var(--text)]">{selected.tokens.toLocaleString()}</p>
            </div>
            <div className="col-span-2 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-3 sm:col-span-1">
              <p className="text-xs text-[var(--muted)]">User</p>
              <p className="mt-1 truncate text-sm font-semibold text-[var(--text)]">{selected.user}</p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setExpanded((value) => !value)}
            className="mt-5 flex w-full items-center justify-between border-b border-[var(--border)] pb-3 text-left text-sm font-semibold text-[var(--text)]"
          >
            Workflow steps ({selected.steps.length})
            <ChevronDown size={17} className={`transition-transform ${expanded ? "rotate-180" : ""}`} />
          </button>

          {expanded && (
            <div className="mt-4 space-y-4">
              {selected.steps.map((step, index) => {
                const Icon = statusIcon[step.status] || Circle;

                return (
                  <div key={`${selected.id}-${index}`} className="relative flex gap-3">
                    {index !== selected.steps.length - 1 && (
                      <span className="absolute left-[11px] top-7 h-full w-px bg-[var(--border)]" />
                    )}

                    <span className={`relative z-10 mt-0.5 ${statusColor[step.status]}`}>
                      <Icon size={22} className={step.status === "running" ? "animate-spin" : ""} />
                    </span>

                    <div className="min-w-0 flex-1 pb-2">
                      <div className="flex flex-wrap justify-between gap-2">
                        <p className="text-sm font-semibold text-[var(--text)]">{step.name}</p>
                        <span className="text-xs text-[var(--muted)]">{step.duration}</span>
                      </div>
                      <p className="mt-1 text-xs leading-5 text-[var(--muted)]">{step.detail}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
