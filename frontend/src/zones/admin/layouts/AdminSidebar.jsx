
import { NavLink, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  Users,
  BookOpen,
  FileQuestion,
  ChartNoAxesCombined,
  BrainCircuit,
  ShieldCheck,
  ChevronLeft,
  GraduationCap,
  X,
  Library,
  Bug,
  ChartLine,
  Upload,
  LogOut,
  Settings,
  Activity,
  ClipboardList,
  Database,
  ShieldAlert,
  FileWarning,
  UserRoundSearch,
  History,
} from "lucide-react";
import useAuth from "../../../shared/hooks/useAuth";

const navigationGroups = [
  {
    title: "OVERVIEW",
    links: [
      {
        label: "Dashboard",
        path: "/admin/dashboard",
        icon: LayoutDashboard,
      },
    ],
  },
  {
    title: "PLATFORM MANAGEMENT",
    links: [
      {
        label: "Users",
        path: "/admin/users",
        icon: Users,
      },
      {
        label: "Courses & Content",
        path: "/admin/content/courses",
        icon: BookOpen,
      },
      {
        label: "Resources",
        path: "/admin/content/resources",
        icon: Database,
      },
      {
        label: "Assessments",
        path: "/admin/assessments/questions",
        icon: FileQuestion,
      },
      {
        label: "Upload Resource",
        path: "/admin/content/resources/upload",
        icon: Upload,
      },
      {
        label: "Assignments",
        path: "/admin/assessments/assignments",
        icon: ClipboardList,
      },
    ],
  },
  {
    title: "INSIGHTS",
    links: [
      {
        label: "Learning Analytics",
        path: "/admin/analytics",
        icon: ChartNoAxesCombined,
      },
      {
        label: "Engagement Reports",
        path: "/admin/analytics/engagement",
        icon: ChartLine,
      },
      {
        label: "AI Monitoring",
        path: "/admin/ai-monitoring",
        icon: BrainCircuit,
      },
      {
        label: "AI Error Logs",
        path: "/admin/ai-monitoring/errors",
        icon: Bug,
      },
    ],
  },
  {
    title: "SAFETY & CONTROL",
    links: [

      {
        label: "Moderation",
        path: "/admin/moderation",
        icon: ShieldAlert,
      },
      {
        label: "Reported Content",
        path: "/admin/moderation/content",
        icon: FileWarning,
      },
      {
        label: "User Reports",
        path: "/admin/moderation/users",
        icon: UserRoundSearch,
      },
      {
        label: "Moderation History",
        path: "/admin/moderation/history",
        icon: History,
      },
    ],
  },
];

export default function AdminSidebar({ isOpen, onClose }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const displayName =
    user?.name || user?.fullName || user?.email || "Administrator";

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <>
      {isOpen && (
        <button
          type="button"
          aria-label="Close navigation overlay"
          onClick={onClose}
          className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm lg:hidden"
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-[270px] flex-col border-r border-[var(--border)] bg-[var(--surface)] transition-transform duration-300 ${isOpen ? "translate-x-0" : "-translate-x-full"
          } lg:translate-x-0`}
      >
        {/* Brand */}
        <div className="flex h-[76px] items-center justify-between border-b border-[var(--border)] px-6">
          <button
            type="button"
            onClick={() => navigate("/admin/dashboard")}
            className="flex items-center gap-3 text-left"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--ink)] text-[var(--brass)]">
              <GraduationCap size={22} />
            </div>

            <div>
              <p className="text-lg font-extrabold tracking-tight text-[var(--text)]">
                EduAgent
              </p>
              <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[var(--muted)]">
                Administration
              </p>
            </div>
          </button>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close sidebar"
            className="rounded-lg p-2 text-[var(--muted)] hover:bg-[var(--surface-soft)] lg:hidden"
          >
            <X size={19} />
          </button>
        </div>

        {/* Admin identity */}
        <div className="mx-4 mt-5 flex items-center gap-3 rounded-2xl border border-[var(--border)] bg-[var(--surface-soft)] p-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--ink)] text-sm font-bold text-[var(--brass)]">
            {displayName.charAt(0).toUpperCase()}
          </div>

          <div className="min-w-0">
            <p className="truncate text-xs font-bold text-[var(--text)]">
              {displayName}
            </p>
            <div className="mt-1 flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              <p className="text-[10px] text-[var(--muted)]">
                Administrator
              </p>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 space-y-6 overflow-y-auto px-4 py-6">
          {navigationGroups.map((group) => (
            <div key={group.title}>
              <p className="mb-3 px-3 text-[10px] font-bold tracking-[0.16em] text-[var(--muted)]">
                {group.title}
              </p>

              <div className="space-y-1">
                {group.links.map((link) => {
                  const Icon = link.icon;

                  return (
                    <NavLink
                      key={link.path}
                      to={link.path}
                      onClick={onClose}
                      className={({ isActive }) =>
                        `group flex items-center gap-3 rounded-xl px-3 py-3 text-[13px] font-medium transition-all ${isActive
                          ? "bg-[var(--ink)] text-white shadow-md"
                          : "text-[var(--muted)] hover:bg-[var(--surface-soft)] hover:text-[var(--text)]"
                        }`
                      }
                    >
                      {({ isActive }) => (
                        <>
                          <Icon
                            size={18}
                            className={
                              isActive
                                ? "text-[var(--brass)]"
                                : "text-[var(--muted)] group-hover:text-[var(--text)]"
                            }
                          />
                          <span className="flex-1">{link.label}</span>

                          {isActive && (
                            <ChevronLeft
                              size={14}
                              className="rotate-180 text-[var(--brass)]"
                            />
                          )}
                        </>
                      )}
                    </NavLink>
                  );
                })}
              </div>
            </div>
          ))}
        </nav>

        {/* Footer */}
        <div className="border-t border-[var(--border)] p-4">
          <div className="mb-3 rounded-xl bg-[var(--surface-soft)] p-3">
            <div className="flex items-center gap-2">
              <ShieldCheck size={17} className="text-[var(--brass)]" />
              <span className="text-xs font-semibold text-[var(--text)]">
                Admin Control Center
              </span>
            </div>
            <p className="mt-1 text-[10px] leading-5 text-[var(--muted)]">
              Manage learning, users and platform activity.
            </p>
          </div>

          <button
            type="button"
            onClick={handleLogout}
            className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-xs font-semibold text-red-500 transition hover:bg-red-500/10"
          >
            <LogOut size={17} />
            Sign Out
          </button>
        </div>
      </aside>
    </>
  );
}
