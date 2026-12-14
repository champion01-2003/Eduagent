
import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  Award,
  BookOpen,
  BrainCircuit,
  CheckCircle2,
  ChevronRight,
  Clock3,
  Download,
  Flame,
  GraduationCap,
  LockKeyhole,
  Medal,
  Search,
  Sparkles,
  Star,
  Target,
  Trophy,
  Zap,
} from "lucide-react";

const achievements = [
  {
    id: 1,
    title: "First Steps",
    description: "Complete your first learning lesson.",
    category: "Learning",
    icon: BookOpen,
    unlocked: true,
    date: "Oct 12, 2026",
    rarity: "Common",
    points: 50,
  },
  {
    id: 2,
    title: "Consistency Champion",
    description: "Maintain a learning streak of 7 consecutive days.",
    category: "Consistency",
    icon: Flame,
    unlocked: true,
    date: "Oct 19, 2026",
    rarity: "Rare",
    points: 100,
  },
  {
    id: 3,
    title: "Quiz Master",
    description: "Score 90% or higher in a quiz.",
    category: "Performance",
    icon: Trophy,
    unlocked: true,
    date: "Oct 27, 2026",
    rarity: "Epic",
    points: 150,
  },
  {
    id: 4,
    title: "Knowledge Explorer",
    description: "Complete 10 learning modules.",
    category: "Learning",
    icon: GraduationCap,
    unlocked: true,
    date: "Oct 30, 2026",
    rarity: "Rare",
    points: 100,
  },
  {
    id: 5,
    title: "Problem Solver",
    description: "Successfully solve 25 coding challenges.",
    category: "Performance",
    icon: BrainCircuit,
    unlocked: false,
    progress: 18,
    target: 25,
    rarity: "Epic",
    points: 200,
  },
  {
    id: 6,
    title: "Dedicated Learner",
    description: "Reach a 30-day learning streak.",
    category: "Consistency",
    icon: Zap,
    unlocked: false,
    progress: 7,
    target: 30,
    rarity: "Legendary",
    points: 300,
  },
  {
    id: 7,
    title: "Roadmap Finisher",
    description: "Complete an entire learning roadmap.",
    category: "Learning",
    icon: Target,
    unlocked: false,
    progress: 68,
    target: 100,
    rarity: "Legendary",
    points: 300,
  },
  {
    id: 8,
    title: "Perfect Score",
    description: "Get a 100% score in any quiz.",
    category: "Performance",
    icon: Star,
    unlocked: false,
    progress: 86,
    target: 100,
    rarity: "Epic",
    points: 250,
  },
];

const certificates = [
  {
    id: 1,
    title: "Java Programming Fundamentals",
    issuer: "EduAgent Learning Platform",
    date: "October 2026",
    credential: "EA-JAVA-2026-001",
    status: "Earned",
    skills: ["Java", "OOP", "Problem Solving"],
  },
  {
    id: 2,
    title: "Full Stack Web Development",
    issuer: "EduAgent Learning Platform",
    date: "In progress",
    credential: null,
    status: "In progress",
    skills: ["React", "Node.js", "Database"],
  },
];

const categories = ["All", "Learning", "Consistency", "Performance"];

const rarityStyles = {
  Common: "bg-slate-500/10 text-slate-500",
  Rare: "bg-sky-500/10 text-sky-500",
  Epic: "bg-violet-500/10 text-violet-500",
  Legendary: "bg-amber-500/10 text-amber-500",
};

function StatCard({ icon: Icon, label, value, detail }) {
  return (
    <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-sm">
      <div className="flex items-center justify-between">
        <span className="text-sm text-[var(--muted)]">{label}</span>
        <span className="rounded-xl bg-[var(--surface-soft)] p-2.5 text-[var(--brass)]">
          <Icon size={20} />
        </span>
      </div>
      <p className="mt-3 text-3xl font-bold text-[var(--text)]">{value}</p>
      <p className="mt-1 text-xs text-[var(--muted)]">{detail}</p>
    </div>
  );
}

function CertificateCard({ certificate, onDownload }) {
  const earned = certificate.status === "Earned";

  return (
    <motion.div
      whileHover={{ y: -4 }}
      className="overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] shadow-sm"
    >
      <div className="relative overflow-hidden bg-[var(--ink)] p-6 text-white">
        <div className="absolute -right-8 -top-8 h-36 w-36 rounded-full border border-white/10" />
        <div className="absolute -right-2 -top-2 h-24 w-24 rounded-full border border-white/10" />

        <div className="relative z-10 flex items-start justify-between">
          <div className="rounded-xl border border-white/15 bg-white/10 p-3 text-[var(--brass)]">
            <Award size={28} />
          </div>
          {earned ? (
            <span className="rounded-full bg-emerald-400/15 px-3 py-1 text-xs font-semibold text-emerald-300">
              Earned
            </span>
          ) : (
            <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-white/70">
              In progress
            </span>
          )}
        </div>

        <div className="relative z-10 mt-7">
          <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[var(--brass)]">
            Certificate of achievement
          </p>
          <h3 className="mt-2 max-w-xs text-xl font-bold leading-snug">
            {certificate.title}
          </h3>
          <p className="mt-2 text-xs text-white/55">{certificate.issuer}</p>
        </div>
      </div>

      <div className="p-5">
        <div className="mb-4 flex flex-wrap gap-2">
          {certificate.skills.map((skill) => (
            <span
              key={skill}
              className="rounded-lg bg-[var(--surface-soft)] px-2.5 py-1 text-xs text-[var(--muted)]"
            >
              {skill}
            </span>
          ))}
        </div>

        <div className="flex items-center justify-between border-t border-[var(--border)] pt-4">
          <div>
            <p className="text-xs text-[var(--muted)]">
              {earned ? "Issued" : "Expected"}
            </p>
            <p className="mt-1 text-sm font-semibold text-[var(--text)]">
              {certificate.date}
            </p>
          </div>

          {earned ? (
            <button
              onClick={() => onDownload(certificate)}
              className="inline-flex items-center gap-2 rounded-xl bg-[var(--ink)] px-4 py-2.5 text-xs font-semibold text-white transition hover:opacity-85"
            >
              <Download size={15} />
              Download
            </button>
          ) : (
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--muted)]">
              <Clock3 size={14} />
              Keep learning
            </span>
          )}
        </div>
      </div>
    </motion.div>
  );
}

export default function AchievementsPage() {
  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [activeTab, setActiveTab] = useState("achievements");

  const unlockedCount = achievements.filter((item) => item.unlocked).length;

  const filteredAchievements = useMemo(() => {
    return achievements.filter((item) => {
      const matchesCategory =
        category === "All" || item.category === category;

      const matchesSearch =
        item.title.toLowerCase().includes(search.toLowerCase()) ||
        item.description.toLowerCase().includes(search.toLowerCase());

      return matchesCategory && matchesSearch;
    });
  }, [category, search]);

  const totalPoints = achievements
    .filter((item) => item.unlocked)
    .reduce((sum, item) => sum + item.points, 0);

  const handleDownload = (certificate) => {
    // Demo certificate download.
    // Replace this with your backend certificate PDF endpoint later.
    const content = `
EDUAGENT LEARNING PLATFORM
CERTIFICATE OF ACHIEVEMENT

This certificate is awarded for successfully completing:

${certificate.title}

Issued by: ${certificate.issuer}
Date: ${certificate.date}
Credential ID: ${certificate.credential}

Skills:
${certificate.skills.join(", ")}

This is a demonstration certificate.
    `.trim();

    const blob = new Blob([content], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = `${certificate.title.replaceAll(" ", "-")}.txt`;
    link.click();

    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen space-y-8 pb-10">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center"
      >
        <div>
          <div className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[var(--brass)]">
            <Trophy size={15} />
            Celebrate your growth
          </div>
          <h1 className="text-2xl font-bold tracking-tight text-[var(--text)] sm:text-3xl">
            Achievements & Certificates
          </h1>
          <p className="mt-2 text-sm text-[var(--muted)]">
            Every milestone counts. Keep learning and unlock new rewards.
          </p>
        </div>
      </motion.div>

      {/* Hero */}
      <motion.div
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        className="relative overflow-hidden rounded-3xl bg-[var(--ink)] p-6 text-white sm:p-8"
      >
        <div className="pointer-events-none absolute -right-10 -top-20 h-64 w-64 rounded-full border border-white/10" />
        <div className="pointer-events-none absolute -right-2 -top-12 h-48 w-48 rounded-full border border-white/10" />

        <div className="relative z-10 grid gap-7 md:grid-cols-[1fr_auto] md:items-center">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-xs font-semibold text-[var(--brass)]">
              <Sparkles size={14} />
              YOUR LEARNING MILESTONES
            </div>

            <h2 className="mt-5 max-w-xl text-2xl font-bold leading-tight sm:text-3xl">
              Progress is worth celebrating.
              <span className="block text-[var(--brass)]">
                You've earned every step.
              </span>
            </h2>

            <p className="mt-3 max-w-lg text-sm leading-6 text-white/60">
              You have unlocked {unlockedCount} achievements and collected{" "}
              {totalPoints} learning points. Your next milestone is waiting.
            </p>
          </div>

          <div className="flex items-center gap-4 rounded-2xl border border-white/15 bg-white/10 p-5">
            <div className="rounded-2xl bg-[var(--brass)]/15 p-3 text-[var(--brass)]">
              <Medal size={32} />
            </div>
            <div>
              <p className="text-3xl font-bold">{totalPoints}</p>
              <p className="mt-1 text-xs text-white/60">Total points earned</p>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Statistics */}
      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          icon={Trophy}
          label="Unlocked achievements"
          value={`${unlockedCount}/${achievements.length}`}
          detail="Keep completing milestones"
        />
        <StatCard
          icon={Star}
          label="Learning points"
          value={totalPoints}
          detail="Points from achievements"
        />
        <StatCard
          icon={Award}
          label="Certificates earned"
          value="1"
          detail="Available certificates"
        />
        <StatCard
          icon={Target}
          label="Next milestone"
          value="18/25"
          detail="Coding challenges solved"
        />
      </section>

      {/* Tabs */}
      <div className="flex flex-wrap gap-2 border-b border-[var(--border)]">
        <button
          onClick={() => setActiveTab("achievements")}
          className={`border-b-2 px-4 py-3 text-sm font-semibold transition ${
            activeTab === "achievements"
              ? "border-[var(--brass)] text-[var(--brass)]"
              : "border-transparent text-[var(--muted)] hover:text-[var(--text)]"
          }`}
        >
          Achievements
        </button>

        <button
          onClick={() => setActiveTab("certificates")}
          className={`border-b-2 px-4 py-3 text-sm font-semibold transition ${
            activeTab === "certificates"
              ? "border-[var(--brass)] text-[var(--brass)]"
              : "border-transparent text-[var(--muted)] hover:text-[var(--text)]"
          }`}
        >
          Certificates
        </button>
      </div>

      {/* Achievement section */}
      {activeTab === "achievements" && (
        <section>
          <div className="mb-5 flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
            <div>
              <h2 className="text-lg font-bold text-[var(--text)]">
                Your badges
              </h2>
              <p className="mt-1 text-sm text-[var(--muted)]">
                Discover what you have earned and what is still ahead.
              </p>
            </div>

            <div className="relative w-full lg:max-w-xs">
              <Search
                size={17}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--muted)]"
              />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search achievements..."
                className="w-full rounded-xl border border-[var(--border)] bg-[var(--surface)] py-2.5 pl-10 pr-4 text-sm text-[var(--text)] outline-none transition placeholder:text-[var(--muted)] focus:border-[var(--brass)]"
              />
            </div>
          </div>

          <div className="mb-5 flex flex-wrap gap-2">
            {categories.map((item) => (
              <button
                key={item}
                onClick={() => setCategory(item)}
                className={`rounded-xl px-4 py-2 text-xs font-semibold transition ${
                  category === item
                    ? "bg-[var(--ink)] text-white"
                    : "border border-[var(--border)] bg-[var(--surface)] text-[var(--muted)] hover:text-[var(--text)]"
                }`}
              >
                {item}
              </button>
            ))}
          </div>

          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {filteredAchievements.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className={`relative overflow-hidden rounded-2xl border bg-[var(--surface)] p-5 transition hover:-translate-y-1 hover:shadow-lg ${
                    item.unlocked
                      ? "border-[var(--border)]"
                      : "border-dashed border-[var(--border)]"
                  }`}
                >
                  <div className="flex items-start justify-between">
                    <div
                      className={`rounded-2xl p-3 ${
                        item.unlocked
                          ? "bg-[var(--surface-soft)] text-[var(--brass)]"
                          : "bg-[var(--surface-soft)] text-[var(--muted)]"
                      }`}
                    >
                      <Icon size={25} />
                    </div>

                    {item.unlocked ? (
                      <CheckCircle2 size={19} className="text-emerald-500" />
                    ) : (
                      <LockKeyhole
                        size={18}
                        className="text-[var(--muted)]"
                      />
                    )}
                  </div>

                  <div className="mt-5">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="font-bold text-[var(--text)]">
                        {item.title}
                      </h3>
                    </div>

                    <p className="mt-2 min-h-[40px] text-xs leading-5 text-[var(--muted)]">
                      {item.description}
                    </p>

                    <span
                      className={`mt-3 inline-flex rounded-full px-2.5 py-1 text-[10px] font-bold ${rarityStyles[item.rarity]}`}
                    >
                      {item.rarity}
                    </span>

                    {!item.unlocked && (
                      <div className="mt-4">
                        <div className="mb-2 flex justify-between text-xs">
                          <span className="text-[var(--muted)]">Progress</span>
                          <span className="font-semibold text-[var(--text)]">
                            {item.progress}/{item.target}
                          </span>
                        </div>
                        <div className="h-1.5 overflow-hidden rounded-full bg-[var(--surface-soft)]">
                          <div
                            className="h-full rounded-full bg-[var(--brass)] transition-all"
                            style={{
                              width: `${Math.min(
                                100,
                                (item.progress / item.target) * 100
                              )}%`,
                            }}
                          />
                        </div>
                      </div>
                    )}

                    <div className="mt-4 flex items-center justify-between border-t border-[var(--border)] pt-3">
                      <span className="text-xs text-[var(--muted)]">
                        {item.unlocked ? item.date : "Not unlocked"}
                      </span>
                      <span className="text-xs font-bold text-[var(--brass)]">
                        +{item.points} XP
                      </span>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {filteredAchievements.length === 0 && (
            <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-10 text-center">
              <Search
                size={30}
                className="mx-auto text-[var(--muted)]"
              />
              <h3 className="mt-3 font-bold text-[var(--text)]">
                No achievements found
              </h3>
              <p className="mt-1 text-sm text-[var(--muted)]">
                Try another search term or category.
              </p>
            </div>
          )}
        </section>
      )}

      {/* Certificates section */}
      {activeTab === "certificates" && (
        <section>
          <div className="mb-5">
            <h2 className="text-lg font-bold text-[var(--text)]">
              Your certificates
            </h2>
            <p className="mt-1 text-sm text-[var(--muted)]">
              Certificates earned and learning paths currently in progress.
            </p>
          </div>

          <div className="grid gap-5 lg:grid-cols-2">
            {certificates.map((certificate) => (
              <CertificateCard
                key={certificate.id}
                certificate={certificate}
                onDownload={handleDownload}
              />
            ))}
          </div>
        </section>
      )}

      {/* Bottom encouragement */}
      <div className="flex items-center gap-3 rounded-2xl border border-[var(--border)] bg-[var(--surface-soft)] p-5">
        <div className="rounded-xl bg-[var(--surface)] p-3 text-[var(--brass)]">
          <Sparkles size={21} />
        </div>
        <div>
          <h3 className="font-bold text-[var(--text)]">
            More achievements are waiting for you
          </h3>
          <p className="mt-1 text-sm text-[var(--muted)]">
            Complete lessons, practice quizzes, and maintain your learning
            streak to unlock new badges.
          </p>
        </div>
      </div>
    </div>
  );
}
