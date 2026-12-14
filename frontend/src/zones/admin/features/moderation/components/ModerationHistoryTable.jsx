
import { useMemo, useState } from "react";
import { Search } from "lucide-react";

export default function ModerationHistoryTable({ history = [] }) {
  const [search, setSearch] = useState("");
  const [targetType, setTargetType] = useState("all");

  const filtered = useMemo(() => {
    const term = search.toLowerCase();

    return history.filter((item) => {
      const matchesSearch = [
        item.id,
        item.target,
        item.action,
        item.moderator,
        item.reason,
      ].join(" ").toLowerCase().includes(term);

      return matchesSearch &&
        (targetType === "all" || item.targetType === targetType);
    });
  }, [history, search, targetType]);

  return (
    <div className="space-y-4">
      <div className="grid gap-3 sm:grid-cols-2">
        <div className="relative">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--muted)]" />
          <input
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search moderation history..."
            className="w-full rounded-xl border border-[var(--border)] bg-[var(--surface)] py-2.5 pl-9 pr-3 text-sm text-[var(--text)] outline-none focus:border-[var(--brass)]"
          />
        </div>

        <select
          value={targetType}
          onChange={(event) => setTargetType(event.target.value)}
          className="rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3 py-2.5 text-sm text-[var(--text)]"
        >
          <option value="all">All target types</option>
          <option value="Content">Content</option>
          <option value="User">User</option>
        </select>
      </div>

      <div className="overflow-x-auto rounded-xl border border-[var(--border)]">
        <table className="w-full min-w-[750px] text-left text-sm">
          <thead className="bg-[var(--surface-soft)] text-xs uppercase text-[var(--muted)]">
            <tr>
              {["Target", "Type", "Action", "Moderator", "Reason", "Date"].map((heading) => (
                <th key={heading} className="px-4 py-4 font-semibold">{heading}</th>
              ))}
            </tr>
          </thead>

          <tbody className="divide-y divide-[var(--border)]">
            {filtered.map((item) => (
              <tr key={item.id} className="hover:bg-[var(--surface-soft)]">
                <td className="px-4 py-4">
                  <p className="font-semibold text-[var(--text)]">{item.target}</p>
                  <p className="mt-1 text-xs text-[var(--muted)]">{item.id}</p>
                </td>
                <td className="px-4 py-4 text-[var(--muted)]">{item.targetType}</td>
                <td className="px-4 py-4 font-semibold text-[var(--text)]">{item.action}</td>
                <td className="px-4 py-4 text-[var(--muted)]">{item.moderator}</td>
                <td className="max-w-64 px-4 py-4 text-xs leading-5 text-[var(--muted)]">{item.reason}</td>
                <td className="whitespace-nowrap px-4 py-4 text-xs text-[var(--muted)]">{item.date}</td>
              </tr>
            ))}

            {!filtered.length && (
              <tr>
                <td colSpan={6} className="px-4 py-10 text-center text-[var(--muted)]">
                  No moderation history found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
      <p className="text-xs text-[var(--muted)]">Showing {filtered.length} records.</p>
    </div>
  );
}
