
import { useState } from "react";
import { motion } from "framer-motion";
import {
  Settings,
  Bell,
  Moon,
  Sun,
  BookOpen,
  Clock3,
  ShieldCheck,
  LockKeyhole,
  Eye,
  Mail,
  Smartphone,
  Sparkles,
  Save,
  RotateCcw,
  CheckCircle2,
  ChevronRight,
} from "lucide-react";
import { useTheme } from "../../../../../App/providers/ThemeProvider";

const defaultSettings = {
  emailNotifications: true,
  reminderNotifications: true,
  assignmentAlerts: true,
  weeklyReport: false,
  learningTips: true,
  publicProfile: true,
  showProgress: true,
  twoFactor: false,
  language: "English",
  dailyGoal: "2 hours",
  learningLevel: "Intermediate",
  learningStyle: "Project-based",
};

function SettingToggle({ label, description, checked, onChange }) {
  return (
    <div className="flex items-center justify-between gap-4 py-4">
      <div className="min-w-0">
        <p className="text-sm font-semibold text-[var(--text)]">{label}</p>
        <p className="mt-1 text-xs leading-5 text-[var(--muted)]">
          {description}
        </p>
      </div>

      <button
        type="button"
        role="switch"
        aria-checked={checked}
        aria-label={label}
        onClick={() => onChange(!checked)}
        className={`relative h-6 w-11 shrink-0 rounded-full transition ${
          checked ? "bg-[var(--brass)]" : "bg-[var(--border)]"
        }`}
      >
        <span
          className={`absolute top-1 h-4 w-4 rounded-full bg-white shadow transition-all ${
            checked ? "left-6" : "left-1"
          }`}
        />
      </button>
    </div>
  );
}

function SectionCard({ icon: Icon, title, description, children }) {
  return (
    <section className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 sm:p-6">
      <div className="mb-5 flex items-center gap-3">
        <div className="rounded-xl bg-[var(--surface-soft)] p-2.5 text-[var(--brass)]">
          <Icon size={19} />
        </div>

        <div>
          <h2 className="text-base font-bold text-[var(--text)]">{title}</h2>
          <p className="mt-1 text-xs text-[var(--muted)]">{description}</p>
        </div>
      </div>

      {children}
    </section>
  );
}

function SelectField({ label, value, options, onChange }) {
  return (
    <div>
      <label className="mb-2 block text-xs font-semibold text-[var(--text)]">
        {label}
      </label>

      <select
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="w-full rounded-xl border border-[var(--border)] bg-[var(--surface-soft)] px-3.5 py-3 text-sm text-[var(--text)] outline-none focus:border-[var(--brass)]"
      >
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </div>
  );
}

export default function StudentSettingsPage() {
  const { theme, toggleTheme } = useTheme();

  const [settings, setSettings] = useState(defaultSettings);
  const [saved, setSaved] = useState(false);

  const updateSetting = (key, value) => {
    setSettings((previous) => ({
      ...previous,
      [key]: value,
    }));
    setSaved(false);
  };

  const handleSave = () => {
    localStorage.setItem("eduagent-student-settings", JSON.stringify(settings));
    setSaved(true);
  };

  const handleReset = () => {
    setSettings(defaultSettings);
    localStorage.removeItem("eduagent-student-settings");
    setSaved(false);
  };

  return (
    <div className="mx-auto max-w-5xl space-y-7 pb-12">

      {/* Page heading */}
      <div>
        <div className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[var(--brass)]">
          <Settings size={14} />
          Personalize your experience
        </div>

        <h1 className="text-2xl font-bold tracking-tight text-[var(--text)] sm:text-3xl">
          Settings
        </h1>

        <p className="mt-2 text-sm leading-6 text-[var(--muted)]">
          Manage your account, learning preferences, notifications and privacy.
        </p>
      </div>

      {/* Appearance */}
      <SectionCard
        icon={theme === "dark" ? Moon : Sun}
        title="Appearance"
        description="Customize how EduAgent looks on your device."
      >
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <p className="text-sm font-semibold text-[var(--text)]">
              Interface theme
            </p>
            <p className="mt-1 text-xs text-[var(--muted)]">
              Choose your preferred appearance.
            </p>
          </div>

          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => theme === "dark" && toggleTheme()}
              className={`flex items-center gap-2 rounded-xl border px-4 py-2.5 text-xs font-semibold transition ${
                theme === "light"
                  ? "border-[var(--brass)] bg-[var(--surface-soft)] text-[var(--text)]"
                  : "border-[var(--border)] text-[var(--muted)]"
              }`}
            >
              <Sun size={15} />
              Light
            </button>

            <button
              type="button"
              onClick={() => theme === "light" && toggleTheme()}
              className={`flex items-center gap-2 rounded-xl border px-4 py-2.5 text-xs font-semibold transition ${
                theme === "dark"
                  ? "border-[var(--brass)] bg-[var(--surface-soft)] text-[var(--text)]"
                  : "border-[var(--border)] text-[var(--muted)]"
              }`}
            >
              <Moon size={15} />
              Dark
            </button>
          </div>
        </div>
      </SectionCard>

      {/* Learning preferences */}
      <SectionCard
        icon={BookOpen}
        title="Learning Preferences"
        description="Adjust your learning experience and daily study targets."
      >
        <div className="grid gap-5 sm:grid-cols-2">
          <SelectField
            label="Daily study goal"
            value={settings.dailyGoal}
            options={["30 minutes", "1 hour", "2 hours", "3 hours", "4 hours"]}
            onChange={(value) => updateSetting("dailyGoal", value)}
          />

          <SelectField
            label="Current learning level"
            value={settings.learningLevel}
            options={["Beginner", "Intermediate", "Advanced"]}
            onChange={(value) => updateSetting("learningLevel", value)}
          />

          <SelectField
            label="Preferred learning style"
            value={settings.learningStyle}
            options={[
              "Theory-first",
              "Project-based",
              "Practice-based",
              "Video-based",
            ]}
            onChange={(value) => updateSetting("learningStyle", value)}
          />

          <SelectField
            label="Language"
            value={settings.language}
            options={["English", "Hindi"]}
            onChange={(value) => updateSetting("language", value)}
          />
        </div>
      </SectionCard>

      {/* Notifications */}
      <SectionCard
        icon={Bell}
        title="Notifications"
        description="Choose which learning updates you want to receive."
      >
        <div className="divide-y divide-[var(--border)]">
          <SettingToggle
            label="Email notifications"
            description="Receive important updates through email."
            checked={settings.emailNotifications}
            onChange={(value) => updateSetting("emailNotifications", value)}
          />

          <SettingToggle
            label="Study reminders"
            description="Get notified about your scheduled study sessions."
            checked={settings.reminderNotifications}
            onChange={(value) => updateSetting("reminderNotifications", value)}
          />

          <SettingToggle
            label="Assignment alerts"
            description="Receive updates about deadlines and submissions."
            checked={settings.assignmentAlerts}
            onChange={(value) => updateSetting("assignmentAlerts", value)}
          />

          <SettingToggle
            label="Weekly learning report"
            description="Get a summary of your weekly learning activity."
            checked={settings.weeklyReport}
            onChange={(value) => updateSetting("weeklyReport", value)}
          />

          <SettingToggle
            label="Learning tips"
            description="Receive suggestions to improve your learning routine."
            checked={settings.learningTips}
            onChange={(value) => updateSetting("learningTips", value)}
          />
        </div>
      </SectionCard>

      {/* Privacy */}
      <SectionCard
        icon={ShieldCheck}
        title="Privacy & Security"
        description="Control your profile visibility and account preferences."
      >
        <div className="divide-y divide-[var(--border)]">
          <SettingToggle
            label="Public profile"
            description="Allow other learners to view your profile."
            checked={settings.publicProfile}
            onChange={(value) => updateSetting("publicProfile", value)}
          />

          <SettingToggle
            label="Show learning progress"
            description="Allow your progress to appear on leaderboards."
            checked={settings.showProgress}
            onChange={(value) => updateSetting("showProgress", value)}
          />

          <SettingToggle
            label="Two-factor authentication"
            description="Preference toggle only; authentication setup requires backend support."
            checked={settings.twoFactor}
            onChange={(value) => updateSetting("twoFactor", value)}
          />
        </div>
      </SectionCard>

      {/* Account shortcuts */}
      <SectionCard
        icon={LockKeyhole}
        title="Account Management"
        description="Quick access to your account-related pages."
      >
        <div className="space-y-2">
          <button
            type="button"
            onClick={() => window.location.assign("/student/profile")}
            className="flex w-full items-center justify-between rounded-xl p-3 text-left transition hover:bg-[var(--surface-soft)]"
          >
            <span className="flex items-center gap-3 text-sm font-medium text-[var(--text)]">
              <Eye size={17} className="text-[var(--muted)]" />
              Manage profile
            </span>
            <ChevronRight size={17} className="text-[var(--muted)]" />
          </button>

          <button
            type="button"
            onClick={() => window.location.assign("/student/profile")}
            className="flex w-full items-center justify-between rounded-xl p-3 text-left transition hover:bg-[var(--surface-soft)]"
          >
            <span className="flex items-center gap-3 text-sm font-medium text-[var(--text)]">
              <Mail size={17} className="text-[var(--muted)]" />
              Account email
            </span>
            <ChevronRight size={17} className="text-[var(--muted)]" />
          </button>

          <div className="flex items-center gap-3 rounded-xl p-3 text-xs text-[var(--muted)]">
            <Smartphone size={17} />
            Account security options can be connected to your backend later.
          </div>
        </div>
      </SectionCard>

      {/* Save actions */}
      <div className="sticky bottom-4 z-20 flex flex-col justify-between gap-3 rounded-2xl border border-[var(--border)] bg-[var(--surface)]/95 p-4 shadow-lg backdrop-blur-xl sm:flex-row sm:items-center">
        <div className="flex items-center gap-2 text-xs text-[var(--muted)]">
          {saved ? (
            <>
              <CheckCircle2 size={16} className="text-emerald-500" />
              Settings saved in this browser.
            </>
          ) : (
            <>
              <Sparkles size={16} className="text-[var(--brass)]" />
              Remember to save your changes.
            </>
          )}
        </div>

        <div className="flex gap-2">
          <button
            type="button"
            onClick={handleReset}
            className="flex items-center justify-center gap-2 rounded-xl border border-[var(--border)] px-4 py-2.5 text-xs font-semibold text-[var(--text)] transition hover:bg-[var(--surface-soft)]"
          >
            <RotateCcw size={15} />
            Reset
          </button>

          <button
            type="button"
            onClick={handleSave}
            className="flex items-center justify-center gap-2 rounded-xl bg-[var(--ink)] px-5 py-2.5 text-xs font-semibold text-white transition hover:opacity-90"
          >
            <Save size={15} />
            Save Changes
          </button>
        </div>
      </div>
    </div>
  );
}
