
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Menu,
  Search,
  Bell,
  Sun,
  Moon,
  Bot,
  Command,
  UserRound,
  Settings,
  LogOut,
  ChevronDown,
} from "lucide-react";
import { useTheme } from "../../../app/providers/ThemeProvider";
import useAuth from "../../../shared/hooks/useAuth";

export default function StudentTopbar({ onMenuClick }) {
  const { theme, toggleTheme } = useTheme();
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const [search, setSearch] = useState("");
  const [profileOpen, setProfileOpen] = useState(false);

  const displayName =
    user?.name || user?.fullName || user?.email || "Student";

  const handleSearch = (event) => {
    event.preventDefault();
    const query = search.trim();

    if (!query) return;

    navigate(`/student/courses?search=${encodeURIComponent(query)}`);
  };

  const handleLogout = () => {
    setProfileOpen(false);
    logout();
    navigate("/login");
  };

  return (
    <header className="shrink-0 sticky top-0 z-30 border-b border-[var(--border)] bg-[var(--surface)]/90 backdrop-blur-xl">
      <div className="flex min-h-[76px] items-center gap-3 px-4 sm:px-6 lg:px-8">

        {/* Mobile Menu */}
        <button
          type="button"
          onClick={onMenuClick}
          aria-label="Open navigation"
          className="rounded-xl border border-[var(--border)] p-2.5 text-[var(--text)] transition hover:bg-[var(--surface-soft)] lg:hidden"
        >
          <Menu size={20} />
        </button>

        {/* Search */}
        <form
          onSubmit={handleSearch}
          className="flex max-w-[480px] flex-1 items-center gap-3 rounded-xl border border-[var(--border)] bg-[var(--surface-soft)] px-3.5 py-2.5 transition focus-within:border-[var(--brass)]"
        >
          <Search size={18} className="shrink-0 text-[var(--muted)]" />

          <input
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search courses, topics, roadmaps..."
            aria-label="Search learning content"
            className="min-w-0 flex-1 bg-transparent text-sm text-[var(--text)] outline-none placeholder:text-[var(--muted)]"
          />

          <span className="hidden items-center gap-1 rounded-md border border-[var(--border)] px-1.5 py-1 text-[10px] text-[var(--muted)] sm:flex">
            <Command size={11} /> K
          </span>
        </form>

        <div className="ml-auto flex items-center gap-2">

          {/* AI Tutor */}
          <button
            type="button"
            onClick={() => navigate("/student/tutor")}
            aria-label="Open AI tutor"
            title="Ask AI Tutor"
            className="hidden items-center gap-2 rounded-xl bg-[var(--ink)] px-3.5 py-2.5 text-xs font-bold text-white transition hover:opacity-90 sm:flex"
          >
            <Bot size={16} className="text-[var(--brass)]" />
            <span>Ask AI</span>
          </button>

          {/* Theme Toggle */}
          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle color theme"
            title="Toggle theme"
            className="rounded-xl border border-[var(--border)] p-2.5 text-[var(--text)] transition hover:bg-[var(--surface-soft)]"
          >
            {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
          </button>

          {/* Reminders */}
          <button
            type="button"
            onClick={() => navigate("/student/reminders")}
            aria-label="View reminders"
            title="Reminders"
            className="relative rounded-xl border border-[var(--border)] p-2.5 text-[var(--text)] transition hover:bg-[var(--surface-soft)]"
          >
            <Bell size={18} />
          </button>

          {/* Profile Dropdown */}
          <div className="relative ml-1">
            <button
              type="button"
              onClick={() => setProfileOpen((prev) => !prev)}
              aria-expanded={profileOpen}
              aria-label="Open profile menu"
              className="flex items-center gap-2 rounded-xl border border-transparent p-1.5 transition hover:border-[var(--border)] hover:bg-[var(--surface-soft)]"
            >
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[var(--ink)] text-sm font-bold text-[var(--brass)]">
                {displayName.charAt(0).toUpperCase()}
              </div>

              <div className="hidden text-left sm:block">
                <p className="max-w-[110px] truncate text-xs font-semibold text-[var(--text)]">
                  {displayName}
                </p>
                <p className="text-[10px] text-[var(--muted)]">
                  Student
                </p>
              </div>

              <ChevronDown
                size={15}
                className={`hidden text-[var(--muted)] transition-transform sm:block ${
                  profileOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            {profileOpen && (
              <>
                {/* Click outside */}
                <button
                  type="button"
                  aria-label="Close profile menu"
                  onClick={() => setProfileOpen(false)}
                  className="fixed inset-0 z-40 cursor-default"
                />

                <div className="absolute right-0 top-full z-50 mt-3 w-60 overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-2 shadow-2xl">
                  <div className="border-b border-[var(--border)] px-3 py-3">
                    <p className="truncate text-sm font-semibold text-[var(--text)]">
                      {displayName}
                    </p>
                    <p className="truncate text-xs text-[var(--muted)]">
                      {user?.email || "Student account"}
                    </p>
                  </div>

                  <div className="space-y-1 py-2">
                    <button
                      type="button"
                      onClick={() => {
                        setProfileOpen(false);
                        navigate("/student/profile");
                      }}
                      className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-[var(--text)] transition hover:bg-[var(--surface-soft)]"
                    >
                      <UserRound size={17} />
                      My Profile
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setProfileOpen(false);
                        navigate("/student/settings");
                      }}
                      className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-[var(--text)] transition hover:bg-[var(--surface-soft)]"
                    >
                      <Settings size={17} />
                      Settings
                    </button>
                  </div>

                  <div className="border-t border-[var(--border)] pt-2">
                    <button
                      type="button"
                      onClick={handleLogout}
                      className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold text-red-500 transition hover:bg-red-500/10"
                    >
                      <LogOut size={17} />
                      Sign Out
                    </button>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
