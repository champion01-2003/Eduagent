
import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  BrainCircuit,
  CheckCircle2,
  ChevronRight,
  Clock3,
  Flame,
  GraduationCap,
  Play,
  Plus,
  Sparkles,
  Target,
  Trophy,
  Zap,
} from "lucide-react";
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { useNavigate } from "react-router-dom";
import useAuth from "../../../../../shared/hooks/useAuth";

const weeklyActivity = [
  { day: "Mon", hours: 1.2 },
  { day: "Tue", hours: 2.4 },
  { day: "Wed", hours: 1.7 },
  { day: "Thu", hours: 3.1 },
  { day: "Fri", hours: 2.2 },
  { day: "Sat", hours: 3.8 },
  { day: "Sun", hours: 2.7 },
];

const courses = [
  {
    id: 1,
    title: "Data Structures & Algorithms",
    category: "COMPUTER SCIENCE",
    lesson: "Trees & Binary Search Trees",
    progress: 72,
    duration: "12 lessons left",
    icon: BrainCircuit,
    accent: "#C7B77E",
    background: "linear-gradient(135deg, #202944, #39486C)",
  },
  {
    id: 2,
    title: "Full Stack Web Development",
    category: "WEB DEVELOPMENT",
    lesson: "Building REST APIs",
    progress: 45,
    duration: "18 lessons left",
    icon: BookOpen,
    accent: "#78B9AC",
    background: "linear-gradient(135deg, #183E43, #28665E)",
  },
  {
    id: 3,
    title: "Machine Learning Foundations",
    category: "ARTIFICIAL INTELLIGENCE",
    lesson: "Supervised Learning",
    progress: 28,
    duration: "21 lessons left",
    icon: BrainCircuit,
    accent: "#B5A0F3",
    background: "linear-gradient(135deg, #3B2B59, #69518F)",
  },
];

const studyTasks = [
  {
    id: 1,
    title: "Revise binary search trees",
    course: "Data Structures & Algorithms",
    time: "09:00 AM",
    duration: "30 min",
    done: true,
  },
  {
    id: 2,
    title: "Complete REST API lesson",
    course: "Full Stack Development",
    time: "11:30 AM",
    duration: "45 min",
    done: false,
  },
  {
    id: 3,
    title: "Attempt practice quiz",
    course: "DSA · 10 questions",
    time: "04:00 PM",
    duration: "20 min",
    done: false,
  },
];

const recommendations = [
  {
    title: "Dynamic Programming",
    description: "Build on your DSA foundation",
    level: "INTERMEDIATE",
    time: "4.5 hours",
    icon: Target,
  },
  {
    title: "Prompt Engineering",
    description: "Learn to work smarter with AI",
    level: "BEGINNER",
    time: "2 hours",
    icon: Sparkles,
  },
  {
    title: "SQL for Developers",
    description: "Strengthen your database skills",
    level: "BEGINNER",
    time: "3 hours",
    icon: Zap,
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 18 },
  visible: { opacity: 1, y: 0 },
};

const panelClass =
  "rounded-2xl border border-[var(--border)] bg-[var(--surface)] text-[var(--text)]";

const softPanelClass =
  "bg-[var(--surface-soft)] text-[var(--text)]";

function SectionHeading({ eyebrow, title, action, onAction }) {
  return (
    <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
      <div>
        <p className="mb-1 text-[10px] font-extrabold uppercase tracking-[0.19em] text-[var(--brass)]">
          {eyebrow}
        </p>
        <h2 className="text-xl font-extrabold tracking-tight text-[var(--text)] sm:text-2xl">
          {title}
        </h2>
      </div>

      {action && (
        <button
          type="button"
          onClick={onAction}
          className="inline-flex items-center gap-1.5 text-xs font-bold text-[var(--muted)] transition hover:text-[var(--text)]"
        >
          {action}
          <ArrowRight size={15} />
        </button>
      )}
    </div>
  );
}

function StatCard({ icon: Icon, label, value, caption, trend, index }) {
  return (
    <motion.div
      variants={fadeUp}
      transition={{ duration: 0.4, delay: index * 0.07 }}
      className={`${panelClass} group p-4 transition duration-300 hover:-translate-y-1 hover:shadow-[var(--shadow)] sm:p-5`}
    >
      <div className="mb-5 flex items-start justify-between gap-2">
        <div className={`flex h-11 w-11 items-center justify-center rounded-xl ${softPanelClass} text-[var(--brass)] transition group-hover:scale-105`}>
          <Icon size={21} />
        </div>

        {trend && (
          <span className="rounded-full bg-emerald-500/10 px-2 py-1 text-[10px] font-bold text-emerald-500">
            {trend}
          </span>
        )}
      </div>

      <p className="text-sm font-medium text-[var(--muted)]">{label}</p>
      <p className="mt-1 text-2xl font-black tracking-tight text-[var(--text)] sm:text-3xl">
        {value}
      </p>
      <p className="mt-2 text-xs text-[var(--muted)]">{caption}</p>
    </motion.div>
  );
}

function CourseCard({ course, onContinue }) {
  const Icon = course.icon;

  return (
    <motion.article
      variants={fadeUp}
      whileHover={{ y: -4 }}
      className={`${panelClass} overflow-hidden transition-shadow hover:shadow-[var(--shadow)]`}
    >
      <div
        className="relative overflow-hidden p-5 text-white"
        style={{ background: course.background }}
      >
        <div
          className="absolute -right-8 -top-12 h-36 w-36 rounded-full border"
          style={{ borderColor: `${course.accent}55` }}
        />
        <div
          className="absolute -right-2 -top-6 h-24 w-24 rounded-full border"
          style={{ borderColor: `${course.accent}55` }}
        />

        <div className="relative z-10 flex items-start justify-between gap-3">
          <span
            className="rounded-full px-2.5 py-1 text-[9px] font-extrabold tracking-[0.13em] text-white"
            style={{
              color: course.accent,
              backgroundColor: "rgba(255,255,255,0.10)",
            }}
          >
            {course.category}
          </span>
          <Icon size={24} style={{ color: course.accent }} />
        </div>

        <h3 className="relative z-10 mt-6 max-w-[240px] text-lg font-extrabold leading-snug text-white">
          {course.title}
        </h3>
        <p className="relative z-10 mt-2 text-xs text-white/80">
          {course.lesson}
        </p>
      </div>

      <div className="p-5">
        <div className="mb-2 flex items-center justify-between gap-2 text-xs">
          <span className="font-semibold text-[var(--muted)]">
            Course progress
          </span>
          <span className="font-extrabold text-[var(--text)]">
            {course.progress}%
          </span>
        </div>

        <div className="h-2 overflow-hidden rounded-full bg-[var(--surface-soft)]">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${course.progress}%` }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="h-full rounded-full"
            style={{ backgroundColor: course.accent }}
          />
        </div>

        <div className="mt-4 flex items-center justify-between gap-3">
          <span className="text-[11px] text-[var(--muted)]">
            {course.duration}
          </span>
          <button
            type="button"
            onClick={() => onContinue(course)}
            className="inline-flex items-center gap-2 rounded-xl bg-[var(--ink)] px-3.5 py-2.5 text-xs font-bold text-[var(--paper)] transition hover:opacity-90"
          >
            <Play size={13} fill="currentColor" />
            Continue
          </button>
        </div>
      </div>
    </motion.article>
  );
}

function ActivityTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null;

  return (
    <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-[var(--text)] shadow-lg">
      <p className="text-xs font-bold">{label}</p>
      <p className="mt-1 text-sm font-semibold text-[var(--brass)]">
        {payload[0].value} hours
      </p>
    </div>
  );
}

export default function StudentDashboardPage() {
  const { user } = useAuth();
  const navigate = useNavigate();

  const displayName = (
    user?.name ||
    user?.fullName ||
    user?.firstName ||
    user?.email?.split("@")[0] ||
    "Learner"
  ).split(" ")[0];

  const completedTasks = studyTasks.filter((task) => task.done).length;

  const handleContinue = (course) => {
    navigate(
      `/student/courses?course=${encodeURIComponent(course.title)}`
    );
  };

  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={{
        hidden: {},
        visible: { transition: { staggerChildren: 0.07 } },
      }}
      className="space-y-9 text-[var(--text)]"
    >
      {/* Welcome banner */}
      <motion.section
        variants={fadeUp}
        className="relative overflow-hidden rounded-[26px] border border-white/10 bg-[#171C30] p-6 text-white shadow-[var(--shadow)] sm:p-8 lg:p-10"
      >
        <div className="absolute -right-16 -top-28 h-80 w-80 rounded-full border border-white/10" />
        <div className="absolute -right-4 -top-16 h-64 w-64 rounded-full border border-white/10" />
        <div className="absolute -bottom-32 right-[22%] h-64 w-64 rounded-full bg-[#C7B77E]/15 blur-3xl" />

        <div className="relative z-10 grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center">
          <div className="max-w-2xl">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.07] px-3 py-1.5">
              <Sparkles size={14} className="text-[#D6C68E]" />
              <span className="text-[10px] font-bold uppercase tracking-[0.15em] text-white/90">
                Your personalized learning space
              </span>
            </div>

            <h1 className="text-3xl font-black leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
              Keep your momentum,
              <br />
              <span className="text-[#D6C68E]">{displayName}.</span>
            </h1>

            <p className="mt-4 max-w-xl text-sm leading-7 text-white/80 sm:text-base">
              Every concept you master brings you closer to your goals.
              Your next breakthrough starts with one focused session.
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => navigate("/student/roadmaps")}
                className="inline-flex items-center gap-2 rounded-xl bg-[#D6C68E] px-5 py-3 text-sm font-extrabold text-[#20243A] transition hover:-translate-y-0.5 hover:brightness-105"
              >
                <Plus size={17} />
                Build my roadmap
                <ArrowUpRight size={16} />
              </button>

              <button
                type="button"
                onClick={() => navigate("/student/tutor")}
                className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/[0.07] px-5 py-3 text-sm font-bold text-white transition hover:bg-white/[0.14]"
              >
                <BrainCircuit size={17} />
                Ask AI Tutor
              </button>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8, rotate: -8 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 0.65, delay: 0.25 }}
            className="hidden min-w-[190px] flex-col items-center justify-center rounded-3xl border border-white/15 bg-white/[0.07] p-7 text-center lg:flex"
          >
            <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#D6C68E]/15 text-[#D6C68E]">
              <GraduationCap size={34} />
            </div>
            <p className="text-4xl font-black text-white">01</p>
            <p className="mt-1 text-xs font-bold uppercase tracking-[0.16em] text-white/80">
              Day at a time
            </p>
            <p className="mt-4 max-w-[160px] text-xs leading-5 text-white/70">
              Consistency beats intensity. Keep showing up.
            </p>
          </motion.div>
        </div>
      </motion.section>

      {/* Statistics */}
      <motion.section variants={fadeUp}>
        <SectionHeading eyebrow="YOUR OVERVIEW" title="Learning at a glance" />

        <div className="grid grid-cols-2 gap-3 xl:grid-cols-4">
          <StatCard index={0} icon={BookOpen} label="Enrolled courses" value="06" caption="Across 3 learning areas" trend="+2 this month" />
          <StatCard index={1} icon={Clock3} label="Learning time" value="16.5h" caption="Hours studied this week" trend="+18%" />
          <StatCard index={2} icon={Flame} label="Current streak" value="07 days" caption="You're building a habit" trend="On track" />
          <StatCard index={3} icon={Trophy} label="Lessons completed" value="24" caption="Keep collecting milestones" />
        </div>
      </motion.section>

      {/* Main learning content */}
      <div className="grid items-start gap-8 2xl:grid-cols-[minmax(0,1.55fr)_minmax(330px,0.85fr)]">
        <div className="min-w-0 space-y-9">
          {/* Courses */}
          <motion.section variants={fadeUp}>
            <SectionHeading
              eyebrow="PICK UP WHERE YOU LEFT OFF"
              title="Continue learning"
              action="View all courses"
              onAction={() => navigate("/student/courses")}
            />

            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-2">
              {courses.map((course) => (
                <CourseCard
                  key={course.id}
                  course={course}
                  onContinue={handleContinue}
                />
              ))}
            </div>
          </motion.section>

          {/* Weekly activity */}
          <motion.section variants={fadeUp} className={`${panelClass} p-5 sm:p-6`}>
            <div className="mb-5 flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="mb-1 text-[10px] font-extrabold uppercase tracking-[0.18em] text-[var(--brass)]">
                  YOUR CONSISTENCY
                </p>
                <h2 className="text-xl font-extrabold text-[var(--text)]">
                  Weekly activity
                </h2>
                <p className="mt-1 text-xs text-[var(--muted)]">
                  Your learning hours across the week
                </p>
              </div>

              <div className={`rounded-xl px-3 py-2 ${softPanelClass}`}>
                <p className="text-[10px] font-semibold text-[var(--muted)]">
                  THIS WEEK
                </p>
                <p className="text-xl font-black text-[var(--text)]">17.1h</p>
              </div>
            </div>

            <div className="h-[230px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={weeklyActivity} margin={{ top: 10, right: 6, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="eduagentActivityFill" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#B0A36E" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#B0A36E" stopOpacity={0.01} />
                    </linearGradient>
                  </defs>

                  <CartesianGrid stroke="var(--border)" strokeDasharray="4 5" vertical={false} />
                  <XAxis
                    dataKey="day"
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: "var(--muted)", fontSize: 11 }}
                    dy={10}
                  />
                  <YAxis
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: "var(--muted)", fontSize: 11 }}
                    tickFormatter={(value) => `${value}h`}
                  />
                  <Tooltip content={<ActivityTooltip />} />
                  <Area
                    type="monotone"
                    dataKey="hours"
                    stroke="#B0A36E"
                    strokeWidth={3}
                    fill="url(#eduagentActivityFill)"
                    activeDot={{ r: 5, fill: "#B0A36E", stroke: "var(--surface)", strokeWidth: 2 }}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>

            <div className={`mt-3 flex items-center gap-2 rounded-xl p-3 ${softPanelClass}`}>
              <Sparkles size={16} className="shrink-0 text-[var(--brass)]" />
              <p className="text-xs leading-5 text-[var(--muted)]">
                <span className="font-bold text-[var(--text)]">Small steps add up.</span>{" "}
                Aim for a focused study session each day to build consistency.
              </p>
            </div>
          </motion.section>
        </div>

        {/* Right column */}
        <div className="min-w-0 space-y-8">
          {/* Today's plan */}
          <motion.section variants={fadeUp} className={`${panelClass} p-5 sm:p-6`}>
            <SectionHeading
              eyebrow="MAKE TODAY COUNT"
              title="Today's study plan"
              action="Open planner"
              onAction={() => navigate("/student/planner")}
            />

            <div className={`mb-5 flex items-center justify-between rounded-xl p-3.5 ${softPanelClass}`}>
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--brass)]/15 text-[var(--brass)]">
                  <Target size={20} />
                </div>
                <div>
                  <p className="text-sm font-extrabold text-[var(--text)]">Daily focus</p>
                  <p className="text-xs text-[var(--muted)]">Complete your planned tasks</p>
                </div>
              </div>
              <span className="text-sm font-black text-[var(--text)]">
                {completedTasks}/{studyTasks.length}
              </span>
            </div>

            <div className="mb-5 h-1.5 overflow-hidden rounded-full bg-[var(--surface-soft)]">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${(completedTasks / studyTasks.length) * 100}%` }}
                transition={{ duration: 0.6 }}
                className="h-full rounded-full bg-[var(--brass)]"
              />
            </div>

            <div className="space-y-1">
              {studyTasks.map((task, index) => (
                <div key={task.id} className="flex gap-3 rounded-xl p-3 transition hover:bg-[var(--surface-soft)]">
                  <div className="flex flex-col items-center">
                    <div
                      className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full ${
                        task.done
                          ? "bg-emerald-500/15 text-emerald-500"
                          : "border border-[var(--border)] text-[var(--muted)]"
                      }`}
                    >
                      {task.done ? (
                        <CheckCircle2 size={16} />
                      ) : (
                        <span className="text-[10px] font-bold">{index + 1}</span>
                      )}
                    </div>
                    {index < studyTasks.length - 1 && (
                      <div className="mt-1 min-h-5 w-px flex-1 bg-[var(--border)]" />
                    )}
                  </div>

                  <div className="min-w-0 flex-1 pb-3">
                    <p className={`text-sm font-bold ${task.done ? "text-[var(--muted)] line-through" : "text-[var(--text)]"}`}>
                      {task.title}
                    </p>
                    <p className="mt-1 text-[11px] text-[var(--muted)]">{task.course}</p>
                    <div className="mt-2 flex items-center gap-3 text-[10px] text-[var(--muted)]">
                      <span>{task.time}</span>
                      <span>·</span>
                      <span>{task.duration}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <button
              type="button"
              onClick={() => navigate("/student/planner")}
              className="mt-2 flex w-full items-center justify-center gap-2 rounded-xl border border-[var(--border)] py-3 text-xs font-bold text-[var(--text)] transition hover:bg-[var(--surface-soft)]"
            >
              Manage study plan
              <ChevronRight size={15} />
            </button>
          </motion.section>

          {/* Streak */}
          <motion.section variants={fadeUp} className={`${panelClass} relative overflow-hidden p-5 sm:p-6`}>
            <div className="absolute -right-10 -top-10 h-36 w-36 rounded-full bg-orange-500/10 blur-2xl" />

            <div className="relative">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-[var(--muted)]">
                    YOUR MOMENTUM
                  </p>
                  <h2 className="mt-1 text-xl font-extrabold text-[var(--text)]">The streak club</h2>
                </div>
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-orange-500/10 text-orange-500">
                  <Flame size={27} />
                </div>
              </div>

              <div className="mt-5 flex items-end gap-2">
                <span className="text-5xl font-black tracking-tight text-[var(--text)]">07</span>
                <span className="mb-2 text-sm font-semibold text-[var(--muted)]">days in a row</span>
              </div>

              <div className="mt-5 grid grid-cols-7 gap-2">
                {[
                  ["M", true],
                  ["T", true],
                  ["W", true],
                  ["T", true],
                  ["F", true],
                  ["S", true],
                  ["S", false],
                ].map(([day, completed], index) => (
                  <div key={`${day}-${index}`} className="text-center">
                    <div
                      className={`mx-auto mb-2 flex h-9 w-9 items-center justify-center rounded-xl ${
                        completed
                          ? "bg-orange-500 text-white"
                          : "border border-dashed border-[var(--border)] bg-[var(--surface-soft)] text-[var(--muted)]"
                      }`}
                    >
                      {completed ? <CheckCircle2 size={17} /> : <Plus size={17} />}
                    </div>
                    <span className="text-[10px] text-[var(--muted)]">{day}</span>
                  </div>
                ))}
              </div>

              <p className="mt-4 text-xs leading-5 text-[var(--muted)]">
                One focused session today can keep your learning rhythm going.
              </p>
            </div>
          </motion.section>

          {/* Recommendations */}
          <motion.section variants={fadeUp} className={`${panelClass} p-5 sm:p-6`}>
            <SectionHeading eyebrow="CURATED FOR YOU" title="Recommended next" />

            <div className="space-y-3">
              {recommendations.map((item) => {
                const Icon = item.icon;

                return (
                  <button
                    type="button"
                    key={item.title}
                    onClick={() => navigate(`/student/roadmaps?goal=${encodeURIComponent(item.title)}`)}
                    className="group flex w-full items-start gap-3 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-3.5 text-left transition hover:border-[var(--brass)] hover:bg-[var(--surface-soft)]"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--surface-soft)] text-[var(--brass)]">
                      <Icon size={19} />
                    </div>

                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-extrabold text-[var(--text)]">{item.title}</p>
                      <p className="mt-1 text-xs leading-5 text-[var(--muted)]">{item.description}</p>
                      <div className="mt-2 flex flex-wrap items-center gap-2">
                        <span className="rounded-md bg-[var(--surface-soft)] px-2 py-1 text-[9px] font-bold tracking-wider text-[var(--muted)]">
                          {item.level}
                        </span>
                        <span className="text-[10px] text-[var(--muted)]">{item.time}</span>
                      </div>
                    </div>

                    <ChevronRight
                      size={17}
                      className="mt-1 shrink-0 text-[var(--muted)] transition group-hover:translate-x-1 group-hover:text-[var(--brass)]"
                    />
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => navigate("/student/roadmaps")}
              className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[var(--surface-soft)] py-3 text-xs font-bold text-[var(--text)] transition hover:opacity-80"
            >
              Explore learning roadmaps
              <ArrowRight size={15} />
            </button>
          </motion.section>
        </div>
      </div>

      {/* Bottom call to action */}
      <motion.section
        variants={fadeUp}
        className={`${panelClass} flex flex-col gap-5 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-7`}
      >
        <div className="flex items-start gap-4">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[var(--brass)]/15 text-[var(--brass)]">
            <Sparkles size={23} />
          </div>
          <div>
            <h2 className="text-lg font-extrabold text-[var(--text)]">
              Not sure what to learn next?
            </h2>
            <p className="mt-1 max-w-xl text-sm leading-6 text-[var(--muted)]">
              Talk to your AI tutor, explore your goals, and plan your next learning milestone.
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => navigate("/student/tutor")}
          className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-[var(--ink)] px-5 py-3 text-sm font-bold text-[var(--paper)] transition hover:-translate-y-0.5 hover:opacity-90"
        >
          Meet your AI tutor
          <ArrowRight size={16} />
        </button>
      </motion.section>
    </motion.div>
  );
}
