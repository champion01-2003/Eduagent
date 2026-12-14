
import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  Activity,
  ArrowDownRight,
  ArrowUpRight,
  Award,
  BookOpen,
  BrainCircuit,
  CalendarDays,
  CheckCircle2,
  Clock3,
  Flame,
  GraduationCap,
  Target,
  TrendingUp,
  Trophy,
} from "lucide-react";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

const weeklyActivity = [
  { day: "Mon", hours: 1.8 },
  { day: "Tue", hours: 2.5 },
  { day: "Wed", hours: 1.4 },
  { day: "Thu", hours: 3.2 },
  { day: "Fri", hours: 2.1 },
  { day: "Sat", hours: 3.8 },
  { day: "Sun", hours: 2.7 },
];

const monthlyActivity = [
  { day: "Week 1", hours: 8.5 },
  { day: "Week 2", hours: 11.2 },
  { day: "Week 3", hours: 9.6 },
  { day: "Week 4", hours: 14.3 },
];

const skillData = [
  { skill: "Java", score: 82 },
  { skill: "DSA", score: 68 },
  { skill: "React", score: 76 },
  { skill: "SQL", score: 91 },
  { skill: "Python", score: 58 },
];

const completionData = [
  { name: "Completed", value: 68 },
  { name: "Remaining", value: 32 },
];

const achievements = [
  {
    title: "First Steps",
    description: "Completed your first learning module",
    icon: GraduationCap,
    date: "Oct 12, 2026",
  },
  {
    title: "7-Day Streak",
    description: "Maintained a 7-day learning streak",
    icon: Flame,
    date: "Oct 19, 2026",
  },
  {
    title: "Quiz Champion",
    description: "Scored above 90% in a quiz",
    icon: Trophy,
    date: "Oct 27, 2026",
  },
];

const chartTooltipStyle = {
  background: "var(--surface)",
  border: "1px solid var(--border)",
  borderRadius: "12px",
  color: "var(--text)",
  boxShadow: "var(--shadow)",
};

function SectionHeading({ title, subtitle, action }) {
  return (
    <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
      <div>
        <h2 className="text-lg font-bold tracking-tight text-[var(--text)]">
          {title}
        </h2>
        <p className="mt-1 text-sm text-[var(--muted)]">{subtitle}</p>
      </div>
      {action}
    </div>
  );
}

function MetricCard({
  title,
  value,
  suffix,
  change,
  positive = true,
  icon: Icon,
  detail,
  delay = 0,
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay }}
      className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
    >
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-medium text-[var(--muted)]">{title}</p>
          <div className="mt-3 flex items-baseline gap-1">
            <span className="text-3xl font-bold tracking-tight text-[var(--text)]">
              {value}
            </span>
            {suffix && (
              <span className="text-sm font-medium text-[var(--muted)]">
                {suffix}
              </span>
            )}
          </div>
        </div>

        <div className="rounded-xl bg-[var(--surface-soft)] p-3 text-[var(--brass)]">
          <Icon size={21} />
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-2 text-xs">
        <span
          className={`inline-flex items-center gap-1 rounded-full px-2 py-1 font-semibold ${
            positive
              ? "bg-emerald-500/10 text-emerald-500"
              : "bg-rose-500/10 text-rose-500"
          }`}
        >
          {positive ? (
            <ArrowUpRight size={13} />
          ) : (
            <ArrowDownRight size={13} />
          )}
          {change}
        </span>
        <span className="text-[var(--muted)]">{detail}</span>
      </div>
    </motion.div>
  );
}

function ChartCard({ children, className = "" }) {
  return (
    <div
      className={`rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-sm ${className}`}
    >
      {children}
    </div>
  );
}

export default function ProgressPage() {
  const [period, setPeriod] = useState("week");

  const activityData = useMemo(
    () => (period === "week" ? weeklyActivity : monthlyActivity),
    [period]
  );

  const totalHours = weeklyActivity
    .reduce((sum, item) => sum + item.hours, 0)
    .toFixed(1);

  const completedPercentage = completionData[0].value;

  return (
    <div className="min-h-screen space-y-8 pb-10">
      {/* Page header */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center"
      >
        <div>
          <div className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[var(--brass)]">
            <Activity size={15} />
            Your learning journey
          </div>
          <h1 className="text-2xl font-bold tracking-tight text-[var(--text)] sm:text-3xl">
            Progress & Analytics
          </h1>
          <p className="mt-2 text-sm text-[var(--muted)]">
            Track your performance, celebrate milestones, and discover where
            you can improve.
          </p>
        </div>

        <div className="flex items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4 py-2.5 text-sm text-[var(--muted)]">
          <CalendarDays size={17} className="text-[var(--brass)]" />
          November 2026
        </div>
      </motion.div>

      {/* Motivation banner */}
      <motion.div
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.1 }}
        className="relative overflow-hidden rounded-3xl bg-[var(--ink)] p-6 text-white sm:p-8"
      >
        <div className="pointer-events-none absolute -right-12 -top-20 h-64 w-64 rounded-full border border-white/10" />
        <div className="pointer-events-none absolute -right-2 -top-12 h-48 w-48 rounded-full border border-white/10" />
        <div className="pointer-events-none absolute -bottom-24 right-36 h-48 w-48 rounded-full bg-[var(--brass)]/10 blur-3xl" />

        <div className="relative z-10 flex flex-col justify-between gap-6 md:flex-row md:items-center">
          <div className="max-w-xl">
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-xs font-semibold text-[var(--brass)]">
              <SparklesIcon />
              KEEP THE MOMENTUM
            </div>
            <h2 className="text-2xl font-bold leading-tight sm:text-3xl">
              You're making progress.
              <br />
              <span className="text-[var(--brass)]">
                Keep showing up every day.
              </span>
            </h2>
            <p className="mt-3 max-w-lg text-sm leading-6 text-white/65">
              You have spent {totalHours} hours learning this week. Small,
              consistent efforts are building your skills over time.
            </p>
          </div>

          <div className="flex shrink-0 items-center gap-4 rounded-2xl border border-white/15 bg-white/10 p-5">
            <div className="rounded-2xl bg-[var(--brass)]/15 p-3 text-[var(--brass)]">
              <Flame size={30} />
            </div>
            <div>
              <p className="text-3xl font-bold">7 days</p>
              <p className="mt-1 text-xs text-white/60">Current learning streak</p>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Overview metrics */}
      <section>
        <SectionHeading
          title="Learning overview"
          subtitle="A snapshot of your learning performance"
        />

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <MetricCard
            title="Total study time"
            value="48.5"
            suffix="hrs"
            change="+12.5%"
            detail="vs last month"
            icon={Clock3}
            delay={0.05}
          />
          <MetricCard
            title="Lessons completed"
            value="36"
            change="+8 this week"
            detail="learning modules"
            icon={BookOpen}
            delay={0.1}
          />
          <MetricCard
            title="Average quiz score"
            value="86"
            suffix="%"
            change="+5.2%"
            detail="vs previous month"
            icon={Target}
            delay={0.15}
          />
          <MetricCard
            title="Learning streak"
            value="7"
            suffix="days"
            change="Personal best: 12"
            detail="keep it going"
            icon={Flame}
            delay={0.2}
          />
        </div>
      </section>

      {/* Activity chart */}
      <section>
        <ChartCard>
          <div className="mb-6 flex flex-wrap items-start justify-between gap-4">
            <div>
              <h2 className="font-bold text-[var(--text)]">
                Study activity
              </h2>
              <p className="mt-1 text-sm text-[var(--muted)]">
                Time invested in your learning
              </p>
            </div>

            <div className="flex rounded-xl bg-[var(--surface-soft)] p-1">
              {["week", "month"].map((item) => (
                <button
                  key={item}
                  onClick={() => setPeriod(item)}
                  className={`rounded-lg px-4 py-2 text-xs font-semibold capitalize transition ${
                    period === item
                      ? "bg-[var(--ink)] text-white shadow-sm"
                      : "text-[var(--muted)] hover:text-[var(--text)]"
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>

          <div className="h-[280px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart
                data={activityData}
                margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
              >
                <defs>
                  <linearGradient id="activityGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop
                      offset="0%"
                      stopColor="var(--brass)"
                      stopOpacity={0.35}
                    />
                    <stop
                      offset="95%"
                      stopColor="var(--brass)"
                      stopOpacity={0.01}
                    />
                  </linearGradient>
                </defs>
                <CartesianGrid
                  stroke="var(--border)"
                  strokeDasharray="4 5"
                  vertical={false}
                />
                <XAxis
                  dataKey="day"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: "var(--muted)", fontSize: 12 }}
                  dy={10}
                />
                <YAxis
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: "var(--muted)", fontSize: 12 }}
                  unit="h"
                />
                <Tooltip
                  contentStyle={chartTooltipStyle}
                  formatter={(value) => [`${value} hours`, "Study time"]}
                />
                <Area
                  type="monotone"
                  dataKey="hours"
                  stroke="var(--brass)"
                  strokeWidth={3}
                  fill="url(#activityGradient)"
                  activeDot={{ r: 6, strokeWidth: 0 }}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </ChartCard>
      </section>

      {/* Skills and completion */}
      <section className="grid gap-5 xl:grid-cols-5">
        <ChartCard className="xl:col-span-3">
          <SectionHeading
            title="Skill mastery"
            subtitle="Your current proficiency across different subjects"
          />

          <div className="h-[290px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={skillData}
                layout="vertical"
                margin={{ top: 5, right: 20, left: 5, bottom: 5 }}
              >
                <CartesianGrid
                  stroke="var(--border)"
                  strokeDasharray="4 5"
                  horizontal={false}
                />
                <XAxis
                  type="number"
                  domain={[0, 100]}
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: "var(--muted)", fontSize: 11 }}
                  unit="%"
                />
                <YAxis
                  type="category"
                  dataKey="skill"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: "var(--text)", fontSize: 12 }}
                  width={65}
                />
                <Tooltip
                  contentStyle={chartTooltipStyle}
                  formatter={(value) => [`${value}%`, "Mastery"]}
                />
                <Bar
                  dataKey="score"
                  fill="var(--brass)"
                  radius={[0, 7, 7, 0]}
                  barSize={18}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </ChartCard>

        <ChartCard className="flex flex-col xl:col-span-2">
          <SectionHeading
            title="Roadmap completion"
            subtitle="Overall learning roadmap progress"
          />

          <div className="relative mx-auto h-[210px] w-full max-w-[260px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={completionData}
                  dataKey="value"
                  nameKey="name"
                  innerRadius={68}
                  outerRadius={91}
                  paddingAngle={4}
                  startAngle={90}
                  endAngle={-270}
                  stroke="none"
                >
                  <Cell fill="var(--brass)" />
                  <Cell fill="var(--surface-soft)" />
                </Pie>
                <Tooltip
                  contentStyle={chartTooltipStyle}
                  formatter={(value) => [`${value}%`, "Progress"]}
                />
              </PieChart>
            </ResponsiveContainer>

            <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-4xl font-bold text-[var(--text)]">
                {completedPercentage}%
              </span>
              <span className="mt-1 text-xs text-[var(--muted)]">
                Completed
              </span>
            </div>
          </div>

          <div className="mt-3 space-y-3">
            <div className="flex items-center justify-between text-sm">
              <span className="flex items-center gap-2 text-[var(--muted)]">
                <span className="h-2.5 w-2.5 rounded-full bg-[var(--brass)]" />
                Completed
              </span>
              <span className="font-semibold text-[var(--text)]">68%</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="flex items-center gap-2 text-[var(--muted)]">
                <span className="h-2.5 w-2.5 rounded-full bg-[var(--surface-soft)]" />
                Remaining
              </span>
              <span className="font-semibold text-[var(--text)]">32%</span>
            </div>
          </div>
        </ChartCard>
      </section>

      {/* Achievements */}
      <section>
        <SectionHeading
          title="Recent achievements"
          subtitle="Milestones you have unlocked along the way"
          action={
            <button className="text-sm font-semibold text-[var(--brass)] transition hover:opacity-75">
              View all
            </button>
          }
        />

        <div className="grid gap-4 md:grid-cols-3">
          {achievements.map((achievement, index) => {
            const Icon = achievement.icon;

            return (
              <motion.div
                key={achievement.title}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.08 }}
                className="group flex items-start gap-4 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 transition hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="rounded-xl bg-[var(--surface-soft)] p-3 text-[var(--brass)] transition group-hover:scale-110">
                  <Icon size={23} />
                </div>
                <div className="min-w-0">
                  <h3 className="font-bold text-[var(--text)]">
                    {achievement.title}
                  </h3>
                  <p className="mt-1 text-sm leading-5 text-[var(--muted)]">
                    {achievement.description}
                  </p>
                  <p className="mt-3 text-xs text-[var(--muted)]">
                    Unlocked {achievement.date}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* Learning insight */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col gap-4 rounded-2xl border border-[var(--border)] bg-[var(--surface-soft)] p-5 sm:flex-row sm:items-center sm:p-6"
      >
        <div className="rounded-2xl bg-[var(--surface)] p-3 text-[var(--brass)] shadow-sm">
          <BrainCircuit size={27} />
        </div>
        <div className="flex-1">
          <h3 className="font-bold text-[var(--text)]">
            Your learning insight
          </h3>
          <p className="mt-1 text-sm leading-6 text-[var(--muted)]">
            SQL is currently your strongest skill at 91%. Consider spending
            additional practice time on Python and DSA to build a more balanced
            skill set.
          </p>
        </div>
        <div className="flex items-center gap-2 text-sm font-semibold text-[var(--brass)]">
          <TrendingUp size={17} />
          Keep improving
        </div>
      </motion.div>
    </div>
  );
}

function SparklesIcon() {
  return <Award size={14} />;
}
