
import { Flag, Clock3, Eye, CheckCircle2 } from "lucide-react";

export default function ModerationStats({ stats }) {
  const items = [
    { label: "Total Reports", value: stats.totalReports, icon: Flag },
    { label: "Pending", value: stats.pending, icon: Clock3 },
    { label: "Under Review", value: stats.underReview, icon: Eye },
    { label: "Resolved", value: stats.resolved, icon: CheckCircle2 },
  ];

  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {items.map(({ label, value, icon: Icon }) => (
        <div
          key={label}
          className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5"
        >
          <div className="flex items-center justify-between">
            <p className="text-sm text-[var(--muted)]">{label}</p>
            <Icon size={20} className="text-[var(--brass)]" />
          </div>
          <p className="mt-3 text-3xl font-bold text-[var(--text)]">{value}</p>
        </div>
      ))}
    </div>
  );
}
