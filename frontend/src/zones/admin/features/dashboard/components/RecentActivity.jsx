
import { ArrowUpRight, BookOpen, CheckCircle2, UserPlus, FileText } from "lucide-react";

const activityIcons = {
  enrollment: BookOpen,
  completion: CheckCircle2,
  submission: FileText,
  registration: UserPlus,
};

const avatarColors = {
  blue: "bg-blue-500/10 text-blue-500",
  green: "bg-emerald-500/10 text-emerald-500",
  amber: "bg-amber-500/10 text-amber-600",
  purple: "bg-purple-500/10 text-purple-500",
};

export default function RecentActivity({ activities = [] }) {
  return (
    <section className="rounded-2xl border border-[var(--border)] bg-[var(--surface)]">
      <div className="flex items-center justify-between border-b border-[var(--border)] px-5 py-5">
        <div>
          <h2 className="text-base font-bold text-[var(--text)]">
            Recent Activity
          </h2>
          <p className="mt-1 text-xs text-[var(--muted)]">
            Latest actions across the platform
          </p>
        </div>

        <span className="rounded-lg bg-[var(--surface-soft)] px-2.5 py-1.5 text-[10px] font-semibold text-[var(--muted)]">
          Live feed preview
        </span>
      </div>

      <div className="divide-y divide-[var(--border)]">
        {activities.map((activity) => {
          const Icon = activityIcons[activity.type] || BookOpen;

          return (
            <div
              key={activity.id}
              className="flex items-center gap-3 px-5 py-4 transition hover:bg-[var(--surface-soft)]"
            >
              <div
                className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-xs font-bold ${
                  avatarColors[activity.color] || "bg-[var(--surface-soft)] text-[var(--text)]"
                }`}
              >
                {activity.initials}
              </div>

              <div className="min-w-0 flex-1">
                <p className="text-xs leading-5 text-[var(--text)]">
                  <span className="font-bold">{activity.user}</span>{" "}
                  <span className="text-[var(--muted)]">
                    {activity.action}
                  </span>{" "}
                  <span className="font-semibold">{activity.target}</span>
                </p>

                <p className="mt-1 text-[10px] text-[var(--muted)]">
                  {activity.time}
                </p>
              </div>

              <div className="hidden rounded-lg bg-[var(--surface-soft)] p-2 text-[var(--muted)] sm:block">
                <Icon size={15} />
              </div>
            </div>
          );
        })}
      </div>

      <button
        type="button"
        className="flex w-full items-center justify-center gap-2 border-t border-[var(--border)] px-5 py-3 text-xs font-semibold text-[var(--brass)] transition hover:bg-[var(--surface-soft)]"
      >
        View activity history
        <ArrowUpRight size={14} />
      </button>
    </section>
  );
}
