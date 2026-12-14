
import { useEffect, useState } from "react";
import { X } from "lucide-react";

const emptyForm = {
  name: "",
  email: "",
  role: "student",
  status: "active",
  department: "Computer Science",
  year: "First Year",
};

export default function UserForm({ user, onClose, onSave }) {
  const [form, setForm] = useState(emptyForm);
  const [error, setError] = useState("");

  useEffect(() => {
    setForm(user ? { ...emptyForm, ...user } : emptyForm);
    setError("");
  }, [user]);

  const handleChange = (event) => {
    setForm((current) => ({
      ...current,
      [event.target.name]: event.target.value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!form.name.trim()) {
      setError("Please enter the user's name.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      setError("Please enter a valid email address.");
      return;
    }

    onSave(form);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm">
      <div className="w-full max-w-xl rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 shadow-2xl">
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h2 className="text-xl font-bold text-[var(--text)]">
              {user ? "Edit User" : "Create User"}
            </h2>
            <p className="mt-1 text-sm text-[var(--muted)]">
              Manage account information and access.
            </p>
          </div>
          <button onClick={onClose} className="rounded-lg p-2 hover:bg-[var(--surface-soft)]">
            <X size={19} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="text-sm font-medium text-[var(--text)]">
              Full name
              <input
                name="name"
                value={form.name}
                onChange={handleChange}
                className="mt-2 w-full rounded-xl border border-[var(--border)] bg-[var(--surface-soft)] px-3 py-3 outline-none focus:border-[var(--brass)]"
                placeholder="Enter full name"
              />
            </label>

            <label className="text-sm font-medium text-[var(--text)]">
              Email address
              <input
                name="email"
                type="email"
                value={form.email}
                onChange={handleChange}
                className="mt-2 w-full rounded-xl border border-[var(--border)] bg-[var(--surface-soft)] px-3 py-3 outline-none focus:border-[var(--brass)]"
                placeholder="name@example.com"
              />
            </label>

            <label className="text-sm font-medium text-[var(--text)]">
              Role
              <select
                name="role"
                value={form.role}
                onChange={handleChange}
                className="mt-2 w-full rounded-xl border border-[var(--border)] bg-[var(--surface-soft)] px-3 py-3 outline-none"
              >
                <option value="student">Student</option>
                <option value="instructor">Instructor</option>
                <option value="admin">Admin</option>
              </select>
            </label>

            <label className="text-sm font-medium text-[var(--text)]">
              Account status
              <select
                name="status"
                value={form.status}
                onChange={handleChange}
                className="mt-2 w-full rounded-xl border border-[var(--border)] bg-[var(--surface-soft)] px-3 py-3 outline-none"
              >
                <option value="active">Active</option>
                <option value="inactive">Inactive</option>
                <option value="pending">Pending</option>
              </select>
            </label>

            <label className="text-sm font-medium text-[var(--text)]">
              Department
              <input
                name="department"
                value={form.department}
                onChange={handleChange}
                className="mt-2 w-full rounded-xl border border-[var(--border)] bg-[var(--surface-soft)] px-3 py-3 outline-none"
              />
            </label>

            <label className="text-sm font-medium text-[var(--text)]">
              Year / Position
              <input
                name="year"
                value={form.year}
                onChange={handleChange}
                className="mt-2 w-full rounded-xl border border-[var(--border)] bg-[var(--surface-soft)] px-3 py-3 outline-none"
              />
            </label>
          </div>

          {error && (
            <p className="rounded-lg bg-red-50 p-3 text-sm text-red-600 dark:bg-red-500/10 dark:text-red-300">
              {error}
            </p>
          )}

          <div className="flex justify-end gap-3 border-t border-[var(--border)] pt-4">
            <button type="button" onClick={onClose} className="rounded-xl border border-[var(--border)] px-5 py-2.5 text-sm font-semibold">
              Cancel
            </button>
            <button type="submit" className="rounded-xl bg-[var(--ink)] px-5 py-2.5 text-sm font-semibold text-white">
              {user ? "Save Changes" : "Create User"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
