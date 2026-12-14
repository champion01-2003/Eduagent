
import { BookOpen, LogIn, Trophy, ClipboardCheck } from "lucide-react";

const activities = [
  {
    title: "Completed Java Fundamentals",
    detail: "Course completion recorded",
    date: "Today, 10:30 AM",
    icon: BookOpen,
  },
  {
    title: "Passed Weekly Assessment",
    detail: "Scored 88% in Java Quiz",
    date: "Yesterday, 4:15 PM",
    icon: ClipboardCheck,
  },
  {
    title: "Earned a new achievement",
    detail: "Consistency Champion",
    date: "Oct 30, 2026",
    icon: Trophy,
  },
  {
    title: "Logged into EduAgent",
    detail: "Student portal session",
    date: "Oct 29, 2026",
    icon: LogIn,
  },
];

export default function UserActivityTimeline() {
  return (
    <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5">
      <h3 className="font-bold text-[var(--text)]">Recent Activity</h3>
      <p className="mb-6 mt-1 text-sm text-[var(--muted)]">
        Illustrative user activity history
      </p>

      <div className="space-y-6">
        {activities.map((activity, index) => {
          const Icon = activity.icon;

          return (
            <div key={activity.title} className="relative flex gap-4">
              {index !== activities.length - 1 && (
                <div className="absolute left-4 top-9 h-10 w-px bg-[var(--border)]" />
              )}

              <div className="z-10 grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-[var(--surface-soft)] text-[var(--brass)]">
                <Icon size={17} />
              </div>

              <div className="min-w-0 flex-1">
                <p className="text-sm font-semibold text-[var(--text)]">
                  {activity.title}
                </p>
                <p className="mt-1 text-xs text-[var(--muted)]">
                  {activity.detail}
                </p>
                <p className="mt-2 text-xs text-[var(--muted)]">
                  {activity.date}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
