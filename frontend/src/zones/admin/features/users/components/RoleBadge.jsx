
const roleStyles = {
  admin: "bg-purple-100 text-purple-700 dark:bg-purple-500/15 dark:text-purple-300",
  instructor: "bg-blue-100 text-blue-700 dark:bg-blue-500/15 dark:text-blue-300",
  student: "bg-cyan-100 text-cyan-700 dark:bg-cyan-500/15 dark:text-cyan-300",
};

export default function RoleBadge({ role = "student" }) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold capitalize ${
        roleStyles[role] || roleStyles.student
      }`}
    >
      {role}
    </span>
  );
}
