
import { Eye, Pencil, Trash2, UserRound } from "lucide-react";
import DataTable from "../../../components/DataTable";
import RoleBadge from "./RoleBadge";

export default function UserTable({
  users,
  onView,
  onEdit,
  onDelete,
}) {
  const columns = [
    {
      key: "user",
      label: "User",
      render: (_, user) => (
        <div className="flex items-center gap-3 min-w-[210px]">
          <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[var(--surface-soft)] text-sm font-bold text-[var(--ink)]">
            {user.avatar || <UserRound size={18} />}
          </div>
          <div className="min-w-0">
            <p className="font-semibold text-[var(--text)]">
              {user.name}
            </p>
            <p className="truncate text-xs text-[var(--muted)]">
              {user.email}
            </p>
          </div>
        </div>
      ),
    },
    {
      key: "role",
      label: "Role",
      render: (value) => <RoleBadge role={value} />,
    },
    {
      key: "status",
      label: "Status",
      render: (value) => {
        const styles = {
          active: "bg-emerald-100 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300",
          inactive: "bg-gray-100 text-gray-600 dark:bg-gray-500/15 dark:text-gray-300",
          pending: "bg-amber-100 text-amber-700 dark:bg-amber-500/15 dark:text-amber-300",
        };

        return (
          <span className={`rounded-full px-3 py-1 text-xs font-semibold capitalize ${styles[value] || styles.inactive}`}>
            {value}
          </span>
        );
      },
    },
    {
      key: "courses",
      label: "Courses",
    },
    {
      key: "joinedAt",
      label: "Joined",
      render: (value) =>
        new Date(value).toLocaleDateString("en-IN", {
          day: "2-digit",
          month: "short",
          year: "numeric",
        }),
    },
    {
      key: "actions",
      label: "Actions",
      render: (_, user) => (
        <div className="flex items-center gap-1">
          <button
            title="View user"
            onClick={(event) => {
              event.stopPropagation();
              onView(user);
            }}
            className="rounded-lg p-2 text-[var(--muted)] hover:bg-[var(--surface-soft)] hover:text-[var(--ink)]"
          >
            <Eye size={16} />
          </button>
          <button
            title="Edit user"
            onClick={(event) => {
              event.stopPropagation();
              onEdit(user);
            }}
            className="rounded-lg p-2 text-[var(--muted)] hover:bg-[var(--surface-soft)] hover:text-[var(--ink)]"
          >
            <Pencil size={16} />
          </button>
          <button
            title="Delete user"
            onClick={(event) => {
              event.stopPropagation();
              onDelete(user);
            }}
            className="rounded-lg p-2 text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10"
          >
            <Trash2 size={16} />
          </button>
        </div>
      ),
    },
  ];

  return (
    <DataTable
      columns={columns}
      data={users}
      rowKey="id"
      emptyMessage="No users match your filters."
    />
  );
}
