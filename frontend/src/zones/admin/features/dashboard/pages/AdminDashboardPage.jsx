
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  Users,
  Download,
  CalendarDays,
  ArrowUpRight,
  BookOpen,
} from "lucide-react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";

import PlatformStats from "../components/PlatformStats";
import RecentActivity from "../components/RecentActivity";
import SystemHealth from "../components/SystemHealth";

import {
  getDashboardStats,
  getRecentActivities,
  getWeeklyEngagement,
  getCourseDistribution,
  getSystemServices,
} from "../api/adminDashboardApi";

const chartColors = ["#B0A36E", "#64748B", "#0D9488", "#818CF8"];

export default function AdminDashboardPage() {
  const [stats, setStats] = useState([]);
  const [activities, setActivities] = useState([]);
  const [engagement, setEngagement] = useState([]);
  const [distribution, setDistribution] = useState([]);
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;

    async function loadDashboard() {
      try {
        const [
          statsData,
          activityData,
          engagementData,
          distributionData,
          serviceData,
        ] = await Promise.all([
          getDashboardStats(),
          getRecentActivities(),
          getWeeklyEngagement(),
          getCourseDistribution(),
          getSystemServices(),
        ]);

        if (!active) return;

        setStats(statsData);
        setActivities(activityData);
        setEngagement(engagementData);
        setDistribution(distributionData);
        setServices(serviceData);
      } catch (error) {
        console.error("Unable to load admin dashboard:", error);
      } finally {
        if (active) setLoading(false);
      }
    }

    loadDashboard();

    return () => {
      active = false;
    };
  }, []);

  const handleExport = () => {
    const report = {
      generatedAt: new Date().toISOString(),
      stats,
      activities,
      engagement,
      distribution,
      services,
    };

    const blob = new Blob(
      [JSON.stringify(report, null, 2)],
      { type: "application/json" }
    );

    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");

    anchor.href = url;
    anchor.download = "eduagent-admin-dashboard-report.json";
    anchor.click();

    URL.revokeObjectURL(url);
  };

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="h-20 animate-pulse rounded-2xl bg-[var(--surface-soft)]" />
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {[1, 2, 3, 4].map((item) => (
            <div
              key={item}
              className="h-36 animate-pulse rounded-2xl bg-[var(--surface-soft)]"
            />
          ))}
        </div>
        <div className="h-80 animate-pulse rounded-2xl bg-[var(--surface-soft)]" />
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-[1600px] space-y-7 pb-10">

      {/* Page heading */}
      <div className="flex flex-col justify-between gap-5 xl:flex-row xl:items-center">
        <div>
          <div className="mb-2 flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.18em] text-[var(--brass)]">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
            Administration / Overview
          </div>

          <h1 className="text-2xl font-bold tracking-tight text-[var(--text)] sm:text-3xl">
            Platform Overview
          </h1>

          <p className="mt-2 text-sm text-[var(--muted)]">
            Monitor your learning platform, users and AI activity.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3.5 py-2.5 text-xs text-[var(--muted)]">
            <CalendarDays size={15} />
            {new Date().toLocaleDateString("en-IN", {
              day: "numeric",
              month: "short",
              year: "numeric",
            })}
          </div>

          <button
            type="button"
            onClick={handleExport}
            className="flex items-center gap-2 rounded-xl bg-[var(--ink)] px-4 py-2.5 text-xs font-semibold text-white transition hover:opacity-90"
          >
            <Download size={15} />
            Export Report
          </button>
        </div>
      </div>

      {/* Statistics */}
      <PlatformStats stats={stats} />

      {/* Engagement chart and course distribution */}
      <div className="grid grid-cols-1 gap-5 xl:grid-cols-3">

        <motion.section
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 xl:col-span-2 sm:p-6"
        >
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-base font-bold text-[var(--text)]">
                Weekly Platform Engagement
              </h2>
              <p className="mt-1 text-xs text-[var(--muted)]">
                Student activity throughout the week
              </p>
            </div>

            <div className="flex items-center gap-4 text-[10px] text-[var(--muted)]">
              <span className="flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-[#B0A36E]" />
                Students
              </span>
              <span className="flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-[#64748B]" />
                Sessions
              </span>
            </div>
          </div>

          <div className="h-[280px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={engagement}>
                <defs>
                  <linearGradient id="studentGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#B0A36E" stopOpacity={0.28} />
                    <stop offset="95%" stopColor="#B0A36E" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="sessionGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#64748B" stopOpacity={0.2} />
                    <stop offset="95%" stopColor="#64748B" stopOpacity={0} />
                  </linearGradient>
                </defs>

                <CartesianGrid
                  stroke="var(--border)"
                  strokeDasharray="4 4"
                  vertical={false}
                />

                <XAxis
                  dataKey="day"
                  tick={{ fill: "var(--muted)", fontSize: 11 }}
                  axisLine={false}
                  tickLine={false}
                />

                <YAxis
                  tick={{ fill: "var(--muted)", fontSize: 10 }}
                  axisLine={false}
                  tickLine={false}
                  width={40}
                />

                <Tooltip
                  contentStyle={{
                    background: "var(--surface)",
                    border: "1px solid var(--border)",
                    borderRadius: "12px",
                    color: "var(--text)",
                    fontSize: "12px",
                  }}
                />

                <Area
                  type="monotone"
                  dataKey="students"
                  stroke="#B0A36E"
                  strokeWidth={2.5}
                  fill="url(#studentGradient)"
                />

                <Area
                  type="monotone"
                  dataKey="sessions"
                  stroke="#64748B"
                  strokeWidth={2}
                  fill="url(#sessionGradient)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </motion.section>

        {/* Course distribution */}
        <motion.section
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 sm:p-6"
        >
          <div>
            <h2 className="text-base font-bold text-[var(--text)]">
              Course Distribution
            </h2>
            <p className="mt-1 text-xs text-[var(--muted)]">
              Enrollment across categories
            </p>
          </div>

          <div className="relative mt-4 h-[210px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={distribution}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  innerRadius={57}
                  outerRadius={83}
                  paddingAngle={4}
                  stroke="none"
                >
                  {distribution.map((entry, index) => (
                    <Cell
                      key={entry.name}
                      fill={chartColors[index % chartColors.length]}
                    />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>

            <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
              <BookOpen size={19} className="text-[var(--brass)]" />
              <p className="mt-1 text-lg font-bold text-[var(--text)]">
                186
              </p>
              <p className="text-[10px] text-[var(--muted)]">Courses</p>
            </div>
          </div>

          <div className="space-y-3">
            {distribution.map((item, index) => (
              <div
                key={item.name}
                className="flex items-center justify-between gap-3"
              >
                <div className="flex min-w-0 items-center gap-2">
                  <span
                    className="h-2.5 w-2.5 shrink-0 rounded-full"
                    style={{
                      backgroundColor: chartColors[index % chartColors.length],
                    }}
                  />
                  <span className="truncate text-[11px] text-[var(--muted)]">
                    {item.name}
                  </span>
                </div>

                <span className="text-xs font-bold text-[var(--text)]">
                  {item.value}%
                </span>
              </div>
            ))}
          </div>
        </motion.section>
      </div>

      {/* Activity and system status */}
      <div className="grid grid-cols-1 gap-5 xl:grid-cols-2">
        <RecentActivity activities={activities} />
        <SystemHealth services={services} />
      </div>

      {/* Bottom information */}
      <div className="flex flex-col justify-between gap-3 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 sm:flex-row sm:items-center">
        <div className="flex items-center gap-3">
          <div className="rounded-xl bg-[var(--surface-soft)] p-2.5 text-[var(--brass)]">
            <Users size={19} />
          </div>
          <div>
            <p className="text-sm font-bold text-[var(--text)]">
              Keep your learning community growing
            </p>
            <p className="mt-1 text-xs text-[var(--muted)]">
              Review users and platform content regularly.
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => window.location.assign("/admin/users")}
          className="flex items-center gap-2 text-xs font-semibold text-[var(--brass)] hover:underline"
        >
          Manage users
          <ArrowUpRight size={15} />
        </button>
      </div>
    </div>
  );
}
