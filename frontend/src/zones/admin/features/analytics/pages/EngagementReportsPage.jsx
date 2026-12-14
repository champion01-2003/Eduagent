
import { useEffect, useState } from "react";
import { CalendarDays, TrendingUp, Users, BookOpen } from "lucide-react";
import toast from "react-hot-toast";

import ReportExportButton from "../components/ReportExportButton";
import EngagementChart from "../components/EngagementChart";
import {
  getEngagementReport,
} from "../api/adminAnalyticsApi";

export default function EngagementReportsPage() {
  const [period, setPeriod] = useState("month");
  const [report, setReport] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;

    setLoading(true);

    getEngagementReport(period)
      .then((data) => {
        if (active) setReport(data);
      })
      .catch(() => {
        if (active) toast.error("Unable to generate report");
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [period]);

  const cards = report ? [
    { label: "Active Learners", value: report.overview.activeLearners.toLocaleString(), icon: Users },
    { label: "Learning Sessions", value: report.engagement.reduce((sum, item) => sum + item.sessions, 0).toLocaleString(), icon: TrendingUp },
    { label: "Courses Tracked", value: report.courses.length, icon: BookOpen },
  ] : [];

  return (
    <div className="space-y-7">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-[var(--brass)]">Administration / Analytics</p>
          <h1 className="mt-2 text-3xl font-bold text-[var(--text)]">Engagement Reports</h1>
          <p className="mt-2 text-sm text-[var(--muted)]">Review and export learner engagement summaries.</p>
        </div>

        <div className="flex flex-wrap gap-2">
          <select value={period} onChange={(e) => setPeriod(e.target.value)} className="rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3 py-2.5 text-sm text-[var(--text)]">
            <option value="week">Weekly</option>
            <option value="month">Monthly</option>
            <option value="year">Yearly</option>
          </select>
          <ReportExportButton report={report} />
        </div>
      </div>

      {loading ? (
        <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-10 text-center text-sm text-[var(--muted)]">
          Generating report...
        </div>
      ) : report ? (
        <>
          <div className="grid gap-4 sm:grid-cols-3">
            {cards.map(({ label, value, icon: Icon }) => (
              <div key={label} className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5">
                <Icon className="mb-3 text-[var(--brass)]" size={21} />
                <p className="text-sm text-[var(--muted)]">{label}</p>
                <p className="mt-1 text-2xl font-bold text-[var(--text)]">{value}</p>
              </div>
            ))}
          </div>

          <section className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 sm:p-6">
            <div className="mb-5 flex items-center gap-2">
              <CalendarDays size={18} className="text-[var(--brass)]" />
              <div>
                <h2 className="font-bold text-[var(--text)]">Engagement Summary</h2>
                <p className="text-xs text-[var(--muted)]">
                  Generated {new Date(report.generatedAt).toLocaleString()}
                </p>
              </div>
            </div>
            <EngagementChart data={report.engagement} />
          </section>

          <section className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 sm:p-6">
            <h2 className="mb-4 font-bold text-[var(--text)]">Course Summary</h2>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[550px] text-left text-sm">
                <thead className="border-b border-[var(--border)] text-xs uppercase text-[var(--muted)]">
                  <tr>
                    <th className="px-3 py-3">Course</th>
                    <th className="px-3 py-3">Enrolled</th>
                    <th className="px-3 py-3">Completed</th>
                    <th className="px-3 py-3">Completion</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--border)]">
                  {report.courses.map((course) => (
                    <tr key={course.course}>
                      <td className="px-3 py-4 font-semibold text-[var(--text)]">{course.course}</td>
                      <td className="px-3 py-4 text-[var(--muted)]">{course.enrolled}</td>
                      <td className="px-3 py-4 text-[var(--muted)]">{course.completed}</td>
                      <td className="px-3 py-4 font-semibold text-[var(--text)]">{course.rate}%</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </>
      ) : (
        <p className="rounded-xl border border-[var(--border)] p-8 text-center text-sm text-[var(--muted)]">No report data available.</p>
      )}
    </div>
  );
}
