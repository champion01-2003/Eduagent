
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Menu,
  Search,
  Bell,
  Sun,
  Moon,
  ChevronDown,
  UserRound,
  Settings,
  LogOut,
  ShieldCheck,
} from "lucide-react";
import { useTheme } from "../../../app/providers/ThemeProvider";
import useAuth from "../../../shared/hooks/useAuth";

export default function AdminTopbar({ onMenuClick }) {
  const { theme, toggleTheme } = useTheme();
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const [search, setSearch] = useState("");
  const [profileOpen, setProfileOpen] = useState(false);

  const displayName =
    user?.name || user?.fullName || user?.email || "Administrator";

  const handleSearch = (event) => {
    event.preventDefault();

    const query = search.trim();
    if (!query) return;

    navigate(`/admin/users?search=${encodeURIComponent(query)}`);
  };

  const handleLogout = () => {
    setProfileOpen(false);
    logout();
    navigate("/login");
  };

  return (
    <header className="sticky top-0 z-30 border-b border-[var(--border)] bg-[var(--surface)]/90 backdrop-blur-xl">
      <div className="flex min-h-[76px] items-center gap-3 px-4 sm:px-6 lg:px-8">

        {/* Mobile navigation */}
        <button
          type="button"
          onClick={onMenuClick}
          aria-label="Open admin navigation"
          className="rounded-xl border border-[var(--border)] p-2.5 text-[var(--text)] transition hover:bg-[var(--surface-soft)] lg:hidden"
        >
          <Menu size={20} />
        </button>

        {/* Search */}
        <form
          onSubmit={handleSearch}
          className="flex max-w-[450px] flex-1 items-center gap-3 rounded-xl border border-[var(--border)] bg-[var(--surface-soft)] px-3.5 py-2.5 focus-within:border-[var(--brass)]"
        >
          <Search size={17} className="shrink-0 text-[var(--muted)]" />

          <input
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search users, courses, content..."
            aria-label="Search admin content"
            className="min-w-0 flex-1 bg-transparent text-sm text-[var(--text)] outline-none placeholder:text-[var(--muted)]"
          />
        </form>

        <div className="ml-auto flex items-center gap-2">

          {/* Admin label */}
          <div className="hidden items-center gap-2 rounded-xl bg-[var(--surface-soft)] px-3 py-2 lg:flex">
            <ShieldCheck size={15} className="text-[var(--brass)]" />
            <span className="text-[11px] font-semibold text-[var(--text)]">
              Admin Panel
            </span>
          </div>

          {/* Theme */}
          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle theme"
            title="Toggle theme"
            className="rounded-xl border border-[var(--border)] p-2.5 text-[var(--text)] transition hover:bg-[var(--surface-soft)]"
          >
            {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
          </button>

          {/* Profile menu */}
          <div className="relative ml-1">
            <button
              type="button"
              onClick={() => setProfileOpen((previous) => !previous)}
              aria-expanded={profileOpen}
              aria-label="Open admin profile menu"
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
                  Administrator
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
                      {user?.email || "Administrator account"}
                    </p>
                  </div>

                  <div className="space-y-1 py-2">
                    <button
                      type="button"
                      onClick={() => {
                        setProfileOpen(false);
                        navigate("/admin/profile");
                      }}
                      className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-[var(--text)] transition hover:bg-[var(--surface-soft)]"
                    >
                      <UserRound size={17} />
                      My Profile
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setProfileOpen(false);
                        navigate("/admin/settings");
                      }}
                      className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-[var(--text)] transition hover:bg-[var(--surface-soft)]"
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
