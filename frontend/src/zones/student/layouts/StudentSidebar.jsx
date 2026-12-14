
import { NavLink, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  Map,
  BookOpen,
  Bot,
  ClipboardCheck,
  ChartNoAxesCombined,
  CalendarDays,
  FolderOpen,
  Trophy,
  Settings,
  GraduationCap,
  X,
  LogOut,
  Sparkles,
  ClipboardList,
} from "lucide-react";
import { motion } from "framer-motion";
import useAuth from "../../../shared/hooks/useAuth";

const navigation = [
  {
    label: "OVERVIEW",
    items: [
      {
        label: "Dashboard",
        path: "/student/dashboard",
        icon: LayoutDashboard,
      },
    ],
  },
  {
    label: "LEARNING",
    items: [
      {
        label: "My Roadmaps",
        path: "/student/roadmaps",
        icon: Map,
      },
      {
        label: "My Courses",
        path: "/student/courses",
        icon: BookOpen,
      },
      {
        label: "AI Tutor",
        path: "/student/tutor",
        icon: Bot,
      },
      {
        label: "Quizzes",
        path: "/student/quizzes",
        icon: ClipboardCheck,
      },
      {
        label: "Assignments",
        path: "/student/assignments",
        icon: ClipboardList,
      },
      {
        label: "Study Planner",
        path: "/student/planner",
        icon: CalendarDays,
      },
      {
        label: "Resource Library",
        path: "/student/library",
        icon: FolderOpen,
      },
    ],
  },
  {
    label: "YOUR GROWTH",
    items: [
      {
        label: "Progress Analytics",
        path: "/student/progress",
        icon: ChartNoAxesCombined,
      },
      {
        label: "Achievements",
        path: "/student/achievements",
        icon: Trophy,
      },
    ],
  },
];

export default function StudentSidebar({ open, onClose }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const displayName =
    user?.name || user?.fullName || user?.email || "Learner";

  const avatarLetter = displayName.charAt(0).toUpperCase();

  const handleLogout = () => {
    logout();
    onClose?.();
    navigate("/login", { replace: true });
  };

  return (
    <aside
      className={`fixed inset-y-0 left-0 z-50 flex w-[270px] flex-col
        border-r border-[var(--border)] bg-[var(--surface)]
        transition-transform duration-300
        lg:translate-x-0
        ${open ? "translate-x-0" : "-translate-x-full"}`}
    >
      {/* Brand */}
      <div className="flex h-[76px] items-center justify-between border-b border-[var(--border)] px-5">
        <NavLink
          to="/student/dashboard"
          onClick={onClose}
          className="flex items-center gap-3"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[var(--ink)] text-[var(--brass)] shadow-lg">
            <GraduationCap size={23} />
          </div>

          <div>
            <p className="text-lg font-extrabold tracking-tight text-[var(--text)]">
              EduAgent
            </p>
            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[var(--muted)]">
              Learning workspace
            </p>
          </div>
        </NavLink>

        <button
          type="button"
          onClick={onClose}
          aria-label="Close sidebar"
          className="rounded-lg p-2 text-[var(--muted)] hover:bg-[var(--surface-soft)] lg:hidden"
        >
          <X size={19} />
        </button>
      </div>

      {/* User Profile */}
      <div className="mx-4 mt-5 rounded-2xl border border-[var(--border)] bg-[var(--surface-soft)] p-3">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--ink)] text-sm font-bold text-[var(--brass)]">
            {avatarLetter}
          </div>

          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-bold text-[var(--text)]">
              {user?.name || user?.fullName || "Learner"}
            </p>
            <p className="truncate text-xs text-[var(--muted)]">
              {user?.email || "Your learning journey"}
            </p>
          </div>

          <Sparkles size={16} className="shrink-0 text-[var(--brass)]" />
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-6 overflow-y-auto px-4 py-6">
        {navigation.map((group) => (
          <section key={group.label}>
            <p className="mb-3 px-3 text-[10px] font-extrabold tracking-[0.18em] text-[var(--muted)]">
              {group.label}
            </p>

            <div className="space-y-1">
              {group.items.map(({ label, path, icon: Icon }) => (
                <NavLink
                  key={path}
                  to={path}
                  onClick={onClose}
                  className={({ isActive }) =>
                    `group flex items-center gap-3 rounded-xl border px-3 py-3 text-[13px] font-semibold transition-all duration-200 ${
                      isActive
                        ? "border-[var(--brass)]/40 bg-[var(--brass)]/15 text-[var(--text)] shadow-sm"
                        : "border-transparent text-[var(--muted)] hover:bg-[var(--surface-soft)] hover:text-[var(--text)]"
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      <Icon
                        size={18}
                        className={`shrink-0 ${
                          isActive
                            ? "text-[var(--brass)]"
                            : "text-current"
                        }`}
                      />

                      <span className="flex-1">{label}</span>

                      {isActive && (
                        <motion.span
                          layoutId="student-active-indicator"
                          className="h-1.5 w-1.5 rounded-full bg-[var(--brass)]"
                          transition={{
                            type: "spring",
                            stiffness: 350,
                            damping: 30,
                          }}
                        />
                      )}
                    </>
                  )}
                </NavLink>
              ))}
            </div>
          </section>
        ))}
      </nav>

      {/* Footer Actions */}
      <div className="border-t border-[var(--border)] p-4">
        <NavLink
          to="/student/settings"
          onClick={onClose}
          className={({ isActive }) =>
            `mb-1 flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-semibold transition ${
              isActive
                ? "bg-[var(--brass)]/15 text-[var(--text)]"
                : "text-[var(--muted)] hover:bg-[var(--surface-soft)] hover:text-[var(--text)]"
            }`
          }
        >
          <Settings size={18} />
          Settings
        </NavLink>

        <button
          type="button"
          onClick={handleLogout}
          className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm font-semibold text-rose-500 transition hover:bg-rose-500/10"
        >
          <LogOut size={18} />
          Sign out
        </button>

        <p className="mt-4 text-center text-[10px] text-[var(--muted)]">
          EduAgent · Learn smarter, every day
        </p>
      </div>
    </aside>
  );
}
