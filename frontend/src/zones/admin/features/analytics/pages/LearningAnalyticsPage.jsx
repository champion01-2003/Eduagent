
import { useEffect, useState } from "react";
import {
  Users,
  UserCheck,
  GraduationCap,
  Clock3,
  RefreshCw,
} from "lucide-react";
import toast from "react-hot-toast";

import StatsTile from "../../../components/StatsTile";
import EngagementChart from "../components/EngagementChart";
import CourseCompletionChart from "../components/CourseCompletionChart";
import CohortTable from "../components/CohortTable";
import ReportExportButton from "../components/ReportExportButton";

import {
  getAnalyticsOverview,
  getEngagementData,
  getCourseCompletion,
  getCohortPerformance,
  getEngagementReport,
} from "../api/adminAnalyticsApi";

export default function LearningAnalyticsPage() {
  const [period, setPeriod] = useState("week");
  const [overview, setOverview] = useState(null);
  const [engagement, setEngagement] = useState([]);
  const [courses, setCourses] = useState([]);
  const [cohorts, setCohorts] = useState([]);
  const [report, setReport] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;

    const load = async () => {
      setLoading(true);

      try {
        const [stats, trend, courseData, cohortData, reportData] =
          await Promise.all([
            getAnalyticsOverview(),
            getEngagementData(period),
            getCourseCompletion(),
            getCohortPerformance(),
            getEngagementReport(period),
          ]);

        if (!active) return;

        setOverview(stats);
        setEngagement(trend);
        setCourses(courseData);
        setCohorts(cohortData);
        setReport(reportData);
      } catch {
        if (active) toast.error("Unable to load analytics");
      } finally {
        if (active) setLoading(false);
      }
    };

    load();
    return () => {
      active = false;
    };
  }, [period]);

  const periodLabel = {
    week: "Last 7 days",
    month: "Last 4 weeks",
    year: "Last 12 months",
  }[period];

  return (
    <div className="space-y-7">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-[var(--brass)]">Administration / Analytics</p>
          <h1 className="mt-2 text-3xl font-bold text-[var(--text)]">Learning Analytics</h1>
          <p className="mt-2 text-sm text-[var(--muted)]">Understand learning activity and platform performance.</p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <select value={period} onChange={(e) => setPeriod(e.target.value)} className="rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3 py-2.5 text-sm text-[var(--text)]">
            <option value="week">Last 7 days</option>
            <option value="month">Last 4 weeks</option>
            <option value="year">Last 12 months</option>
          </select>
          <ReportExportButton report={report} />
        </div>
      </div>

      {loading && !overview ? (
        <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-10 text-center text-sm text-[var(--muted)]">
          <RefreshCw className="mx-auto mb-3 animate-spin" />
          Loading analytics...
        </div>
      ) : (
        <>
          {overview && (
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              <StatsTile title="Total Learners" value={overview.totalLearners.toLocaleString()} icon={Users} change={`+${overview.learnerGrowth}%`} />
              <StatsTile title="Active Learners" value={overview.activeLearners.toLocaleString()} icon={UserCheck} change={`+${overview.engagementGrowth}%`} />
              <StatsTile title="Avg. Completion" value={`${overview.averageCompletion}%`} icon={GraduationCap} />
              <StatsTile title="Study Hours / Week" value={`${overview.averageStudyHours}h`} icon={Clock3} />
            </div>
          )}

          <section className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 sm:p-6">
            <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2 className="text-lg font-bold text-[var(--text)]">Learner Engagement</h2>
                <p className="mt-1 text-xs text-[var(--muted)]">{periodLabel} · Active learners and learning sessions</p>
              </div>
            </div>
            <EngagementChart data={engagement} />
          </section>

          <section className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 sm:p-6">
            <div className="mb-5">
              <h2 className="text-lg font-bold text-[var(--text)]">Course Completion Rates</h2>
              <p className="mt-1 text-xs text-[var(--muted)]">Percentage of enrolled learners who completed each course.</p>
            </div>
            <CourseCompletionChart data={courses} />
          </section>

          <section className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 sm:p-6">
            <div className="mb-5">
              <h2 className="text-lg font-bold text-[var(--text)]">Cohort Performance</h2>
              <p className="mt-1 text-xs text-[var(--muted)]">Compare learner activity and average assessment scores.</p>
            </div>
            <CohortTable data={cohorts} />
          </section>
        </>
      )}
    </div>
  );
}
