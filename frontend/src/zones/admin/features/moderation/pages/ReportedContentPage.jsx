
import { useEffect, useState } from "react";
import toast from "react-hot-toast";

import ReportTable from "../components/ReportTable";
import ReviewDetailsModal from "../components/ReviewDetailsModal";
import {
  getReportedContent,
  updateContentReport,
} from "../api/moderationApi";

export default function ReportedContentPage() {
  const [reports, setReports] = useState([]);
  const [selected, setSelected] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;

    getReportedContent()
      .then((data) => {
        if (active) setReports(data);
      })
      .catch(() => {
        if (active) toast.error("Unable to load reported content");
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  const handleAction = async (report, status, reason) => {
    try {
      const updated = await updateContentReport(report.id, status, reason);

      setReports((current) =>
        current.map((item) => item.id === updated.id ? updated : item)
      );

      toast.success(`Report ${report.id} updated`);
    } catch {
      toast.error("Unable to update report");
      throw new Error("Moderation action failed");
    }
  };

  return (
    <div className="space-y-7">
      <div>
        <p className="text-xs font-bold uppercase tracking-widest text-[var(--brass)]">
          Administration / Moderation
        </p>
        <h1 className="mt-2 text-3xl font-bold text-[var(--text)]">Reported Content</h1>
        <p className="mt-2 text-sm text-[var(--muted)]">
          Review flagged courses, lessons, discussions, and learning resources.
        </p>
      </div>

      <section className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 sm:p-6">
        {loading ? (
          <p className="py-10 text-center text-sm text-[var(--muted)]">Loading reports...</p>
        ) : (
          <ReportTable
            reports={reports}
            type="content"
            onView={setSelected}
          />
        )}
      </section>

      <ReviewDetailsModal
        report={selected}
        type="content"
        onClose={() => setSelected(null)}
        onAction={handleAction}
      />
    </div>
  );
}
