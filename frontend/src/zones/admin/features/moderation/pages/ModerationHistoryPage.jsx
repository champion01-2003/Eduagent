
import { useEffect, useState } from "react";
import { History } from "lucide-react";
import toast from "react-hot-toast";

import ModerationHistoryTable from "../components/ModerationHistoryTable";
import { getModerationHistory } from "../api/moderationApi";

export default function ModerationHistoryPage() {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;

    getModerationHistory()
      .then((data) => {
        if (active) setHistory(data);
      })
      .catch(() => {
        if (active) toast.error("Unable to load moderation history");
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
        <h1 className="mt-2 text-3xl font-bold text-[var(--text)]">Moderation History</h1>
        <p className="mt-2 text-sm text-[var(--muted)]">
          Review the record of moderation decisions made by administrators.
        </p>
      </div>

      <section className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 sm:p-6">
        <div className="mb-5 flex items-center gap-2">
          <History size={19} className="text-[var(--brass)]" />
          <h2 className="font-bold text-[var(--text)]">Action History</h2>
        </div>

        {loading ? (
          <p className="py-10 text-center text-sm text-[var(--muted)]">Loading history...</p>
        ) : (
          <ModerationHistoryTable history={history} />
        )}
      </section>
    </div>
  );
}
