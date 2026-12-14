
import { useEffect, useState } from "react";
import toast from "react-hot-toast";

import ReportTable from "../components/ReportTable";
import ReviewDetailsModal from "../components/ReviewDetailsModal";
import {
  getUserReports,
  updateUserReport,
} from "../api/moderationApi";

export default function UserReportsPage() {
  const [reports, setReports] = useState([]);
  const [selected, setSelected] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;

    getUserReports()
      .then((data) => {
        if (active) setReports(data);
      })
      .catch(() => {
        if (active) toast.error("Unable to load user reports");
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  const handleAction = async (report, status, reason) => {
    // User reports support review and resolution, not content approval/rejection.
    const nextStatus = status === "under_review" ? "under_review" : "resolved";

    try {
      const updated = await updateUserReport(report.id, nextStatus, reason);

      setReports((current) =>
        current.map((item) => item.id === updated.id ? updated : item)
      );

      toast.success(`User report ${report.id} updated`);
    } catch {
      toast.error("Unable to update user report");
      throw new Error("Moderation action failed");
    }
  };

  return (
    <div className="space-y-7">
      <div>
        <p className="text-xs font-bold uppercase tracking-widest text-[var(--brass)]">
          Administration / Moderation
        </p>
        <h1 className="mt-2 text-3xl font-bold text-[var(--text)]">User Reports</h1>
        <p className="mt-2 text-sm text-[var(--muted)]">
          Review harassment, spam, impersonation, and other user reports.
        </p>
      </div>

      <section className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 sm:p-6">
        {loading ? (
          <p className="py-10 text-center text-sm text-[var(--muted)]">Loading user reports...</p>
        ) : (
          <ReportTable
            reports={reports}
            type="user"
            onView={setSelected}
          />
        )}
      </section>

      <ReviewDetailsModal
        report={selected}
        type="user"
        onClose={() => setSelected(null)}
        onAction={handleAction}
      />
    </div>
  );
}
