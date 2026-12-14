
export default function CohortTable({ data = [] }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[650px] text-left text-sm">
        <thead className="border-b border-[var(--border)] text-xs uppercase text-[var(--muted)]">
          <tr>
            {["Cohort", "Learners", "Active", "Completion", "Avg. Score"].map((heading) => (
              <th key={heading} className="px-4 py-4 font-semibold">{heading}</th>
            ))}
          </tr>
        </thead>

        <tbody className="divide-y divide-[var(--border)]">
          {data.map((cohort) => (
            <tr key={cohort.id} className="hover:bg-[var(--surface-soft)]">
              <td className="px-4 py-4 font-semibold text-[var(--text)]">{cohort.name}</td>
              <td className="px-4 py-4 text-[var(--muted)]">{cohort.learners}</td>
              <td className="px-4 py-4 text-[var(--muted)]">{cohort.active}</td>
              <td className="px-4 py-4">
                <div className="flex items-center gap-3">
                  <div className="h-1.5 w-20 overflow-hidden rounded-full bg-[var(--surface-soft)]">
                    <div className="h-full rounded-full bg-[var(--brass)]" style={{ width: `${cohort.completion}%` }} />
                  </div>
                  <span className="text-xs text-[var(--text)]">{cohort.completion}%</span>
                </div>
              </td>
              <td className="px-4 py-4 font-semibold text-[var(--text)]">{cohort.avgScore}%</td>
            </tr>
          ))}
          {!data.length && (
            <tr>
              <td colSpan={5} className="py-8 text-center text-[var(--muted)]">No cohort data available.</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
