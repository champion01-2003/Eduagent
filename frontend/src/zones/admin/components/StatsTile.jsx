
import { motion } from "framer-motion";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";

export default function StatsTile({
  title,
  value,
  change,
  changeLabel = "vs. last month",
  icon: Icon,
  trend = "up",
}) {
  const isPositive = trend === "up";

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -3 }}
      className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 transition-shadow hover:shadow-lg"
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-xs font-medium text-[var(--muted)]">{title}</p>
          <h3 className="mt-3 text-2xl font-bold tracking-tight text-[var(--text)]">
            {value ?? "—"}
          </h3>
        </div>

        {Icon && (
          <div className="rounded-xl bg-[var(--surface-soft)] p-3 text-[var(--brass)]">
            <Icon size={21} />
          </div>
        )}
      </div>

      {change !== undefined && change !== null && (
        <div className="mt-4 flex flex-wrap items-center gap-1.5">
          <span
            className={`inline-flex items-center gap-1 text-xs font-bold ${
              isPositive ? "text-emerald-500" : "text-red-500"
            }`}
          >
            {isPositive ? (
              <ArrowUpRight size={14} />
            ) : (
              <ArrowDownRight size={14} />
            )}
            {change}
          </span>

          <span className="text-[10px] text-[var(--muted)]">
            {changeLabel}
          </span>
        </div>
      )}
    </motion.div>
  );
}
