
import { motion } from "framer-motion";

export default function DataTable({
  columns = [],
  data = [],
  rowKey = "id",
  loading = false,
  emptyTitle = "No records found",
  emptyDescription = "There are no records to display.",
  onRowClick,
}) {
  if (loading) {
    return (
      <div className="space-y-3 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5">
        {[1, 2, 3, 4].map((item) => (
          <div
            key={item}
            className="h-12 animate-pulse rounded-xl bg-[var(--surface-soft)]"
          />
        ))}
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)]">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[650px] border-collapse text-left">
          <thead>
            <tr className="border-b border-[var(--border)] bg-[var(--surface-soft)]">
              {columns.map((column) => (
                <th
                  key={column.key}
                  className={`px-5 py-4 text-[10px] font-bold uppercase tracking-[0.12em] text-[var(--muted)] ${
                    column.headerClassName || ""
                  }`}
                >
                  {column.header}
                </th>
              ))}
            </tr>
          </thead>

          <tbody className="divide-y divide-[var(--border)]">
            {data.map((row, rowIndex) => (
              <motion.tr
                key={row[rowKey] ?? rowIndex}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: Math.min(rowIndex * 0.025, 0.2) }}
                onClick={() => onRowClick?.(row)}
                className={`transition hover:bg-[var(--surface-soft)] ${
                  onRowClick ? "cursor-pointer" : ""
                }`}
              >
                {columns.map((column) => (
                  <td
                    key={column.key}
                    className={`px-5 py-4 text-xs text-[var(--text)] ${
                      column.cellClassName || ""
                    }`}
                  >
                    {column.render
                      ? column.render(row[column.key], row)
                      : row[column.key] ?? "—"}
                  </td>
                ))}
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>

      {data.length === 0 && (
        <div className="px-5 py-14 text-center">
          <h3 className="text-sm font-bold text-[var(--text)]">
            {emptyTitle}
          </h3>
          <p className="mt-2 text-xs text-[var(--muted)]">
            {emptyDescription}
          </p>
        </div>
      )}

      {data.length > 0 && (
        <div className="border-t border-[var(--border)] px-5 py-3">
          <p className="text-[10px] text-[var(--muted)]">
            Showing {data.length} record{data.length === 1 ? "" : "s"}
          </p>
        </div>
      )}
    </div>
  );
}
