
import { useState } from "react";
import { motion } from "framer-motion";
import {
  Award,
  BookOpen,
  Camera,
  Check,
  ChevronRight,
  Clock3,
  Code2,
  Edit3,
  Github,
  Globe,
  GraduationCap,
  Linkedin,
  Mail,
  MapPin,
  Save,
  ShieldCheck,
  Sparkles,
  Target,
  User,
  X,
} from "lucide-react";
import { useAuth } from "../../../../../shared/hooks/useAuth.jsx";

const initialProfile = {
  fullName: "Shivani Patel",
  username: "shivani_patel",
  email: "shivani@example.com",
  phone: "",
  location: "India",
  college: "Kamla Nehru Institute of Technology",
  degree: "B.Tech",
  specialization: "Computer Science and Engineering",
  year: "Final Year",
  bio: "Aspiring software developer passionate about building practical applications, solving problems, and exploring AI-powered technologies.",
  github: "",
  linkedin: "https://linkedin.com/in/shivani-p-36077331a",
  website: "",
};

const learningPreferences = [
  "Frontend Development",
  "Backend Development",
  "Data Structures & Algorithms",
  "Artificial Intelligence",
  "Machine Learning",
  "Database Management",
  "System Design",
];

function ProfileField({
  label,
  value,
  onChange,
  placeholder,
  disabled = false,
  type = "text",
  multiline = false,
}) {
  const commonClass =
    "w-full rounded-xl border border-[var(--border)] bg-[var(--surface-soft)] px-4 py-3 text-sm text-[var(--text)] outline-none transition placeholder:text-[var(--muted)] focus:border-[var(--brass)] disabled:cursor-not-allowed disabled:opacity-70";

  return (
    <div>
      <label className="mb-2 block text-xs font-semibold text-[var(--text)]">
        {label}
      </label>
      {multiline ? (
        <textarea
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          disabled={disabled}
          rows={4}
          className={`${commonClass} resize-none`}
        />
      ) : (
        <input
          type={type}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          disabled={disabled}
          className={commonClass}
        />
      )}
    </div>
  );
}

function InfoCard({ icon: Icon, label, value }) {
  return (
    <div className="flex items-start gap-3 rounded-xl bg-[var(--surface-soft)] p-4">
      <div className="rounded-lg bg-[var(--surface)] p-2 text-[var(--brass)]">
        <Icon size={18} />
      </div>
      <div className="min-w-0">
        <p className="text-xs text-[var(--muted)]">{label}</p>
        <p className="mt-1 break-words text-sm font-semibold text-[var(--text)]">
          {value || "Not added"}
        </p>
      </div>
    </div>
  );
}

export default function StudentProfilePage() {
  const { user } = useAuth();

  const [profile, setProfile] = useState(() => ({
    ...initialProfile,
    fullName: user?.name || initialProfile.fullName,
    email: user?.email || initialProfile.email,
  }));

  const [editing, setEditing] = useState(false);
  const [activeTab, setActiveTab] = useState("personal");
  const [selectedInterests, setSelectedInterests] = useState([
    "Frontend Development",
    "Data Structures & Algorithms",
    "Artificial Intelligence",
  ]);
  const [dailyGoal, setDailyGoal] = useState("3");
  const [learningLevel, setLearningLevel] = useState("Intermediate");
  const [saveMessage, setSaveMessage] = useState("");

  const updateProfile = (field, value) => {
    setProfile((previous) => ({
      ...previous,
      [field]: value,
    }));
  };

  const toggleInterest = (interest) => {
    setSelectedInterests((previous) =>
      previous.includes(interest)
        ? previous.filter((item) => item !== interest)
        : [...previous, interest]
    );
  };

  const handleSave = () => {
    // Demo-only save. Connect this handler to your profile API later.
    setEditing(false);
    setSaveMessage("Your profile changes have been saved in this session.");

    window.setTimeout(() => setSaveMessage(""), 3000);
  };

  const tabs = [
    { id: "personal", label: "Personal information", icon: User },
    { id: "education", label: "Education", icon: GraduationCap },
    { id: "preferences", label: "Learning preferences", icon: Target },
    { id: "account", label: "Account details", icon: ShieldCheck },
  ];

  return (
    <div className="min-h-screen space-y-8 pb-10">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[var(--brass)]">
          <User size={15} />
          Your account
        </div>
        <h1 className="text-2xl font-bold tracking-tight text-[var(--text)] sm:text-3xl">
          My Profile
        </h1>
        <p className="mt-2 text-sm text-[var(--muted)]">
          Manage your personal information and learning preferences.
        </p>
      </motion.div>

      {/* Profile hero */}
      <motion.section
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative overflow-hidden rounded-3xl border border-[var(--border)] bg-[var(--surface)] shadow-sm"
      >
        <div className="h-32 bg-[var(--ink)] sm:h-40">
          <div className="absolute right-10 top-0 h-44 w-44 rounded-full border border-white/10" />
          <div className="absolute right-20 top-8 h-28 w-28 rounded-full border border-white/10" />
        </div>

        <div className="relative px-5 pb-6 sm:px-8">
          <div className="-mt-12 flex flex-col gap-4 sm:-mt-14 sm:flex-row sm:items-end sm:justify-between">
            <div className="flex items-end gap-4">
              <div className="relative flex h-24 w-24 shrink-0 items-center justify-center rounded-3xl border-4 border-[var(--surface)] bg-[var(--surface-soft)] text-3xl font-bold text-[var(--brass)] shadow-lg sm:h-28 sm:w-28">
                {profile.fullName
                  .split(" ")
                  .map((word) => word[0])
                  .join("")
                  .slice(0, 2)
                  .toUpperCase()}

                <button
                  type="button"
                  title="Profile photo upload (coming soon)"
                  className="absolute -bottom-1 -right-1 rounded-full border-2 border-[var(--surface)] bg-[var(--ink)] p-2 text-white"
                >
                  <Camera size={14} />
                </button>
              </div>

              <div className="pb-1">
                <h2 className="text-xl font-bold text-[var(--text)] sm:text-2xl">
                  {profile.fullName}
                </h2>
                <p className="mt-1 text-sm text-[var(--muted)]">
                  @{profile.username}
                </p>
                <span className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-3 py-1 text-[10px] font-bold text-emerald-500">
                  <ShieldCheck size={12} />
                  Student account
                </span>
              </div>
            </div>

            <button
              onClick={() => {
                setEditing((previous) => !previous);
                setSaveMessage("");
              }}
              className="inline-flex items-center justify-center gap-2 self-start rounded-xl bg-[var(--ink)] px-4 py-3 text-sm font-semibold text-white transition hover:opacity-85 sm:self-auto"
            >
              {editing ? <X size={16} /> : <Edit3 size={16} />}
              {editing ? "Cancel editing" : "Edit profile"}
            </button>
          </div>

          <p className="mt-6 max-w-2xl text-sm leading-6 text-[var(--muted)]">
            {profile.bio}
          </p>

          <div className="mt-5 flex flex-wrap gap-4 text-xs text-[var(--muted)]">
            <span className="inline-flex items-center gap-1.5">
              <MapPin size={14} />
              {profile.location}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <GraduationCap size={14} />
              {profile.degree}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Mail size={14} />
              {profile.email}
            </span>
          </div>
        </div>
      </motion.section>

      {/* Learning stats */}
      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {[
          {
            label: "Lessons completed",
            value: "36",
            icon: BookOpen,
          },
          {
            label: "Learning streak",
            value: "7 days",
            icon: Clock3,
          },
          {
            label: "Achievements",
            value: "4",
            icon: Award,
          },
          {
            label: "Quiz average",
            value: "86%",
            icon: Sparkles,
          },
        ].map((item, index) => {
          const Icon = item.icon;

          return (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.06 }}
              className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-sm"
            >
              <div className="flex items-center justify-between">
                <p className="text-sm text-[var(--muted)]">{item.label}</p>
                <span className="rounded-xl bg-[var(--surface-soft)] p-2.5 text-[var(--brass)]">
                  <Icon size={19} />
                </span>
              </div>
              <p className="mt-3 text-2xl font-bold text-[var(--text)]">
                {item.value}
              </p>
            </motion.div>
          );
        })}
      </section>

      {/* Profile content */}
      <section className="grid items-start gap-5 lg:grid-cols-[250px_1fr]">
        {/* Tabs */}
        <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-3">
          <p className="px-3 pb-3 pt-2 text-[10px] font-bold uppercase tracking-[0.16em] text-[var(--muted)]">
            Profile settings
          </p>

          <div className="space-y-1">
            {tabs.map((tab) => {
              const Icon = tab.icon;

              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left text-sm font-medium transition ${
                    activeTab === tab.id
                      ? "bg-[var(--ink)] text-white"
                      : "text-[var(--muted)] hover:bg-[var(--surface-soft)] hover:text-[var(--text)]"
                  }`}
                >
                  <Icon size={17} />
                  <span className="flex-1">{tab.label}</span>
                  <ChevronRight size={15} />
                </button>
              );
            })}
          </div>
        </div>

        {/* Form */}
        <div className="min-w-0 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-sm sm:p-7">
          {saveMessage && (
            <div className="mb-5 flex items-center gap-2 rounded-xl bg-emerald-500/10 p-3 text-sm text-emerald-500">
              <Check size={16} />
              {saveMessage}
            </div>
          )}

          {activeTab === "personal" && (
            <>
              <div className="mb-6">
                <h2 className="text-lg font-bold text-[var(--text)]">
                  Personal information
                </h2>
                <p className="mt-1 text-sm text-[var(--muted)]">
                  Update your basic profile details.
                </p>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <ProfileField
                  label="Full name"
                  value={profile.fullName}
                  onChange={(e) => updateProfile("fullName", e.target.value)}
                  disabled={!editing}
                />
                <ProfileField
                  label="Username"
                  value={profile.username}
                  onChange={(e) => updateProfile("username", e.target.value)}
                  disabled={!editing}
                />
                <ProfileField
                  label="Email address"
                  type="email"
                  value={profile.email}
                  onChange={(e) => updateProfile("email", e.target.value)}
                  disabled={!editing}
                />
                <ProfileField
                  label="Phone number"
                  value={profile.phone}
                  onChange={(e) => updateProfile("phone", e.target.value)}
                  placeholder="Add your phone number"
                  disabled={!editing}
                />
                <ProfileField
                  label="Location"
                  value={profile.location}
                  onChange={(e) => updateProfile("location", e.target.value)}
                  disabled={!editing}
                />
                <div className="sm:col-span-2">
                  <ProfileField
                    label="About me"
                    value={profile.bio}
                    onChange={(e) => updateProfile("bio", e.target.value)}
                    disabled={!editing}
                    multiline
                  />
                </div>
              </div>
            </>
          )}

          {activeTab === "education" && (
            <>
              <div className="mb-6">
                <h2 className="text-lg font-bold text-[var(--text)]">
                  Education details
                </h2>
                <p className="mt-1 text-sm text-[var(--muted)]">
                  Tell us about your academic background.
                </p>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <ProfileField
                  label="College / University"
                  value={profile.college}
                  onChange={(e) => updateProfile("college", e.target.value)}
                  disabled={!editing}
                />
                <ProfileField
                  label="Degree"
                  value={profile.degree}
                  onChange={(e) => updateProfile("degree", e.target.value)}
                  disabled={!editing}
                />
                <ProfileField
                  label="Specialization"
                  value={profile.specialization}
                  onChange={(e) =>
                    updateProfile("specialization", e.target.value)
                  }
                  disabled={!editing}
                />
                <ProfileField
                  label="Current academic year"
                  value={profile.year}
                  onChange={(e) => updateProfile("year", e.target.value)}
                  disabled={!editing}
                />
              </div>
            </>
          )}

          {activeTab === "preferences" && (
            <>
              <div className="mb-6">
                <h2 className="text-lg font-bold text-[var(--text)]">
                  Learning preferences
                </h2>
                <p className="mt-1 text-sm text-[var(--muted)]">
                  Customize your learning goals and areas of interest.
                </p>
              </div>

              <div>
                <label className="mb-3 block text-xs font-semibold text-[var(--text)]">
                  Areas of interest
                </label>

                <div className="flex flex-wrap gap-2">
                  {learningPreferences.map((interest) => {
                    const selected = selectedInterests.includes(interest);

                    return (
                      <button
                        key={interest}
                        type="button"
                        onClick={() => editing && toggleInterest(interest)}
                        disabled={!editing}
                        className={`rounded-xl border px-3 py-2.5 text-xs font-medium transition disabled:cursor-not-allowed ${
                          selected
                            ? "border-[var(--brass)] bg-[var(--brass)]/10 text-[var(--brass)]"
                            : "border-[var(--border)] bg-[var(--surface-soft)] text-[var(--muted)]"
                        }`}
                      >
                        {selected && <Check size={12} className="mr-1 inline" />}
                        {interest}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="mt-7 grid gap-5 sm:grid-cols-2">
                <div>
                  <label className="mb-2 block text-xs font-semibold text-[var(--text)]">
                    Daily study goal
                  </label>
                  <select
                    value={dailyGoal}
                    onChange={(e) => setDailyGoal(e.target.value)}
                    disabled={!editing}
                    className="w-full rounded-xl border border-[var(--border)] bg-[var(--surface-soft)] px-4 py-3 text-sm text-[var(--text)] outline-none disabled:opacity-70"
                  >
                    <option value="1">1 hour per day</option>
                    <option value="2">2 hours per day</option>
                    <option value="3">3 hours per day</option>
                    <option value="4">4 hours per day</option>
                    <option value="5">5+ hours per day</option>
                  </select>
                </div>

                <div>
                  <label className="mb-2 block text-xs font-semibold text-[var(--text)]">
                    Current skill level
                  </label>
                  <select
                    value={learningLevel}
                    onChange={(e) => setLearningLevel(e.target.value)}
                    disabled={!editing}
                    className="w-full rounded-xl border border-[var(--border)] bg-[var(--surface-soft)] px-4 py-3 text-sm text-[var(--text)] outline-none disabled:opacity-70"
                  >
                    <option>Beginner</option>
                    <option>Intermediate</option>
                    <option>Advanced</option>
                  </select>
                </div>
              </div>
            </>
          )}

          {activeTab === "account" && (
            <>
              <div className="mb-6">
                <h2 className="text-lg font-bold text-[var(--text)]">
                  Account details
                </h2>
                <p className="mt-1 text-sm text-[var(--muted)]">
                  Review your account information and connected profiles.
                </p>
              </div>

              <div className="space-y-4">
                <InfoCard
                  icon={Mail}
                  label="Registered email"
                  value={profile.email}
                />
                <InfoCard
                  icon={ShieldCheck}
                  label="Account role"
                  value={user?.role || "Student"}
                />
                <InfoCard
                  icon={GraduationCap}
                  label="Account type"
                  value="Student"
                />
              </div>

              <div className="mt-7 border-t border-[var(--border)] pt-6">
                <h3 className="mb-4 font-bold text-[var(--text)]">
                  Social profiles
                </h3>

                <div className="space-y-4">
                  <ProfileField
                    label="GitHub profile URL"
                    value={profile.github}
                    onChange={(e) => updateProfile("github", e.target.value)}
                    placeholder="https://github.com/username"
                    disabled={!editing}
                  />
                  <ProfileField
                    label="LinkedIn profile URL"
                    value={profile.linkedin}
                    onChange={(e) => updateProfile("linkedin", e.target.value)}
                    placeholder="https://linkedin.com/in/username"
                    disabled={!editing}
                  />
                  <ProfileField
                    label="Personal website"
                    value={profile.website}
                    onChange={(e) => updateProfile("website", e.target.value)}
                    placeholder="https://yourwebsite.com"
                    disabled={!editing}
                  />
                </div>
              </div>
            </>
          )}

          {editing && (
            <div className="mt-8 flex justify-end border-t border-[var(--border)] pt-5">
              <button
                onClick={handleSave}
                className="inline-flex items-center gap-2 rounded-xl bg-[var(--ink)] px-5 py-3 text-sm font-semibold text-white transition hover:opacity-85"
              >
                <Save size={16} />
                Save changes
              </button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
