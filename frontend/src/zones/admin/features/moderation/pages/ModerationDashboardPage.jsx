
import { useEffect, useState } from "react";
import { Flag, ShieldCheck, FileWarning, Users } from "lucide-react";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";

import ModerationStats from "../components/ModerationStats";
import {
  getModerationStats,
  getReportedContent,
  getUserReports,
} from "../api/moderationApi";

export default function ModerationDashboardPage() {
  const [stats, setStats] = useState(null);
  const [recent, setRecent] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;

    Promise.all([
      getModerationStats(),
      getReportedContent(),
      getUserReports(),
    ])
      .then(([summary, content, users]) => {
        if (!active) return;

        setStats(summary);
        setRecent(
          [...content, ...users]
            .sort((a, b) => b.submittedAt.localeCompare(a.submittedAt))
            .slice(0, 5)
        );
      })
      .catch(() => {
        if (active) toast.error("Unable to load moderation dashboard");
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  return (
    <div className="space-y-7">
      <div>
        <p className="text-xs font-bold uppercase tracking-widest text-[var(--brass)]">
          Administration / Moderation
        </p>
        <h1 className="mt-2 text-3xl font-bold text-[var(--text)]">
          Moderation Dashboard
        </h1>
        <p className="mt-2 text-sm text-[var(--muted)]">
          Review reports and maintain a safe learning environment.
        </p>
      </div>

      {loading ? (
        <div className="rounded-2xl border border-[var(--border)] p-10 text-center text-sm text-[var(--muted)]">
          Loading moderation data...
        </div>
      ) : stats ? (
        <>
          <ModerationStats stats={stats} />

          <div className="grid gap-4 md:grid-cols-3">
            {[
              {
                title: "Reported Content",
                description: "Review flagged courses, lessons, and resources.",
                path: "/admin/moderation/content",
                icon: FileWarning,
              },
              {
                title: "User Reports",
                description: "Investigate reports submitted about users.",
                path: "/admin/moderation/users",
                icon: Users,
              },
              {
                title: "Moderation History",
                description: "Review previous moderation decisions.",
                path: "/admin/moderation/history",
                icon: ShieldCheck,
              },
            ].map(({ title, description, path, icon: Icon }) => (
              <Link
                key={path}
                to={path}
                className="group rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 transition hover:-translate-y-1 hover:shadow-[var(--shadow)]"
              >
                <Icon size={23} className="text-[var(--brass)]" />
                <h2 className="mt-4 font-bold text-[var(--text)]">{title}</h2>
                <p className="mt-2 text-sm leading-6 text-[var(--muted)]">{description}</p>
                <span className="mt-4 inline-flex text-sm font-semibold text-[var(--brass)]">
                  Open module →
                </span>
              </Link>
            ))}
          </div>

          <section className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 sm:p-6">
            <div className="mb-5 flex items-center justify-between gap-3">
              <div>
                <h2 className="font-bold text-[var(--text)]">Recent Reports</h2>
                <p className="mt-1 text-xs text-[var(--muted)]">Latest reported items across the platform.</p>
              </div>
              <Flag size={20} className="text-[var(--brass)]" />
            </div>

            <div className="space-y-3">
              {recent.map((item) => (
                <div key={item.id} className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-[var(--surface-soft)] p-4">
                  <div>
                    <p className="text-sm font-semibold text-[var(--text)]">
                      {item.title || item.reportedUser}
                    </p>
                    <p className="mt-1 text-xs text-[var(--muted)]">
                      {item.id} · {item.category || item.reason}
                    </p>
                  </div>
                  <span className="rounded-full bg-amber-500/10 px-3 py-1 text-xs font-semibold text-amber-600">
                    {item.status.replace("_", " ")}
                  </span>
                </div>
              ))}
              {!recent.length && (
                <p className="py-6 text-center text-sm text-[var(--muted)]">No recent reports.</p>
              )}
            </div>
          </section>
        </>
      ) : (
        <p className="rounded-xl border border-[var(--border)] p-8 text-center text-[var(--muted)]">
          Moderation data is unavailable.
        </p>
      )}
    </div>
  );
}
