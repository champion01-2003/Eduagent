
import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Plus, Users, UserCheck, UserX, Clock } from "lucide-react";
import toast from "react-hot-toast";

import StatsTile from "../../../components/StatsTile";
import TableToolbar from "../../../components/TableToolbar";
import ConfirmDialog from "../../../components/ConfirmDialog";
import UserTable from "../components/UserTable";
import UserForm from "../components/UserForm";

import {
  getUsers,
  createUser,
  updateUser,
  deleteUser,
} from "../api/adminUserApi";

export default function UserListPage() {
  const navigate = useNavigate();

  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [role, setRole] = useState("all");
  const [status, setStatus] = useState("all");
  const [showForm, setShowForm] = useState(false);
  const [editingUser, setEditingUser] = useState(null);
  const [deletingUser, setDeletingUser] = useState(null);

  const loadUsers = async () => {
    try {
      setLoading(true);
      const data = await getUsers();
      setUsers(data);
    } catch {
      toast.error("Unable to load users.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadUsers();
  }, []);

  const filteredUsers = useMemo(() => {
    return users.filter((user) => {
      const matchesSearch =
        user.name.toLowerCase().includes(search.toLowerCase()) ||
        user.email.toLowerCase().includes(search.toLowerCase());

      const matchesRole = role === "all" || user.role === role;
      const matchesStatus = status === "all" || user.status === status;

      return matchesSearch && matchesRole && matchesStatus;
    });
  }, [users, search, role, status]);

  const counts = {
    total: users.length,
    active: users.filter((user) => user.status === "active").length,
    inactive: users.filter((user) => user.status === "inactive").length,
    pending: users.filter((user) => user.status === "pending").length,
  };

  const handleSave = async (form) => {
    try {
      if (editingUser) {
        const updated = await updateUser(editingUser.id, form);
        setUsers((current) =>
          current.map((user) => user.id === updated.id ? updated : user)
        );
        toast.success("User updated.");
      } else {
        const created = await createUser(form);
        setUsers((current) => [created, ...current]);
        toast.success("User created.");
      }

      setShowForm(false);
      setEditingUser(null);
    } catch {
      toast.error("Unable to save user.");
    }
  };

  const handleDelete = async () => {
    if (!deletingUser) return;

    try {
      await deleteUser(deletingUser.id);
      setUsers((current) =>
        current.filter((user) => user.id !== deletingUser.id)
      );
      toast.success("User deleted.");
    } catch {
      toast.error("Unable to delete user.");
    } finally {
      setDeletingUser(null);
    }
  };

  return (
    <div className="space-y-7">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-[var(--brass)]">
            Administration / Users
          </p>
          <h1 className="text-3xl font-bold text-[var(--text)]">
            User Management
          </h1>
          <p className="mt-2 text-sm text-[var(--muted)]">
            Manage accounts, roles, and access across EduAgent.
          </p>
        </div>

        <button
          onClick={() => {
            setEditingUser(null);
            setShowForm(true);
          }}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-[var(--ink)] px-5 py-3 text-sm font-semibold text-white transition hover:opacity-90"
        >
          <Plus size={17} /> Add User
        </button>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatsTile title="Total Users" value={counts.total} icon={Users} />
        <StatsTile title="Active Users" value={counts.active} icon={UserCheck} />
        <StatsTile title="Inactive Users" value={counts.inactive} icon={UserX} />
        <StatsTile title="Pending Users" value={counts.pending} icon={Clock} />
      </div>

      <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 sm:p-5">
        <div className="mb-5 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h2 className="font-bold text-[var(--text)]">All Accounts</h2>
            <p className="mt-1 text-xs text-[var(--muted)]">
              {filteredUsers.length} matching accounts
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            <select
              value={role}
              onChange={(event) => setRole(event.target.value)}
              className="rounded-xl border border-[var(--border)] bg-[var(--surface-soft)] px-3 py-2.5 text-sm text-[var(--text)]"
            >
              <option value="all">All roles</option>
              <option value="student">Students</option>
              <option value="instructor">Instructors</option>
              <option value="admin">Admins</option>
            </select>

            <select
              value={status}
              onChange={(event) => setStatus(event.target.value)}
              className="rounded-xl border border-[var(--border)] bg-[var(--surface-soft)] px-3 py-2.5 text-sm text-[var(--text)]"
            >
              <option value="all">All statuses</option>
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
              <option value="pending">Pending</option>
            </select>
          </div>
        </div>

        <TableToolbar
          searchValue={search}
          onSearchChange={setSearch}
          searchPlaceholder="Search by name or email..."
        />

        {loading ? (
          <div className="space-y-3 py-6">
            {[1, 2, 3, 4].map((item) => (
              <div key={item} className="h-14 animate-pulse rounded-xl bg-[var(--surface-soft)]" />
            ))}
          </div>
        ) : (
          <div className="mt-4 overflow-x-auto">
            <UserTable
              users={filteredUsers}
              onView={(user) => navigate(`/admin/users/${user.id}`)}
              onEdit={(user) => {
                setEditingUser(user);
                setShowForm(true);
              }}
              onDelete={setDeletingUser}
            />
          </div>
        )}
      </div>

      {showForm && (
        <UserForm
          user={editingUser}
          onClose={() => {
            setShowForm(false);
            setEditingUser(null);
          }}
          onSave={handleSave}
        />
      )}

      <ConfirmDialog
        open={Boolean(deletingUser)}
        title="Delete user?"
        message={`This will remove ${deletingUser?.name || "this user"} from the demo user list.`}
        confirmText="Delete User"
        onCancel={() => setDeletingUser(null)}
        onConfirm={handleDelete}
      />
    </div>
  );
}
