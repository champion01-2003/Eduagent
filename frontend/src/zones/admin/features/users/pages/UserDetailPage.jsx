
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, BookOpen, CalendarDays, GraduationCap } from "lucide-react";
import { getUserById } from "../api/adminUserApi";
import RoleBadge from "../components/RoleBadge";
import UserActivityTimeline from "../components/UserActivityTimeline";

export default function UserDetailPage() {
  const { userId } = useParams();
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;

    getUserById(userId)
      .then((data) => {
        if (active) setUser(data);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [userId]);

  if (loading) {
    return <div className="animate-pulse rounded-2xl bg-[var(--surface-soft)] p-12" />;
  }

  if (!user) {
    return (
      <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-10 text-center">
        <h2 className="text-xl font-bold text-[var(--text)]">User not found</h2>
        <button onClick={() => navigate("/admin/users")} className="mt-4 text-sm font-semibold text-[var(--brass)]">
          Back to users
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <button
        onClick={() => navigate("/admin/users")}
        className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--muted)] hover:text-[var(--text)]"
      >
        <ArrowLeft size={17} /> Back to users
      </button>

      <section className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
          <div className="grid h-20 w-20 place-items-center rounded-2xl bg-[var(--surface-soft)] text-2xl font-bold text-[var(--ink)]">
            {user.avatar}
          </div>
          <div className="min-w-0 flex-1">
            <h1 className="text-2xl font-bold text-[var(--text)]">{user.name}</h1>
            <p className="mt-1 text-sm text-[var(--muted)]">{user.email}</p>
            <div className="mt-3 flex flex-wrap items-center gap-2">
              <RoleBadge role={user.role} />
              <span className="rounded-full bg-[var(--surface-soft)] px-3 py-1 text-xs capitalize text-[var(--muted)]">
                {user.status}
              </span>
            </div>
          </div>
          <button
            onClick={() => navigate("/admin/users")}
            className="rounded-xl border border-[var(--border)] px-4 py-2.5 text-sm font-semibold text-[var(--text)]"
          >
            Close details
          </button>
        </div>
      </section>

      <div className="grid gap-4 sm:grid-cols-3">
        {[
          { label: "Enrolled Courses", value: user.courses, icon: BookOpen },
          { label: "Course Completion", value: `${user.completion}%`, icon: GraduationCap },
          { label: "Joined EduAgent", value: user.joinedAt, icon: CalendarDays },
        ].map((item) => {
          const Icon = item.icon;
          return (
            <div key={item.label} className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5">
              <div className="mb-4 grid h-10 w-10 place-items-center rounded-xl bg-[var(--surface-soft)] text-[var(--brass)]">
                <Icon size={19} />
              </div>
              <p className="text-sm text-[var(--muted)]">{item.label}</p>
              <p className="mt-2 break-words text-xl font-bold text-[var(--text)]">{item.value}</p>
            </div>
          );
        })}
      </div>

      <div className="grid gap-6 lg:grid-cols-[1fr_1.3fr]">
        <section className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5">
          <h2 className="font-bold text-[var(--text)]">Account Information</h2>
          <dl className="mt-5 space-y-4">
            {[
              ["User ID", user.id],
              ["Department", user.department],
              ["Year / Position", user.year],
              ["Last Active", user.lastActive],
            ].map(([label, value]) => (
              <div key={label}>
                <dt className="text-xs text-[var(--muted)]">{label}</dt>
                <dd className="mt-1 break-words text-sm font-semibold text-[var(--text)]">{value || "—"}</dd>
              </div>
            ))}
          </dl>
        </section>

        <UserActivityTimeline />
      </div>
    </div>
  );
}
