
import { Search, SlidersHorizontal, X } from "lucide-react";

export default function TableToolbar({
  search,
  onSearchChange,
  searchPlaceholder = "Search...",
  filters = [],
  actions,
}) {
  return (
    <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
      <div className="flex flex-1 flex-col gap-3 sm:flex-row">
        <div className="flex min-w-0 flex-1 items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3.5 py-2.5 sm:max-w-sm">
          <Search size={17} className="shrink-0 text-[var(--muted)]" />

          <input
            value={search}
            onChange={(event) => onSearchChange?.(event.target.value)}
            placeholder={searchPlaceholder}
            className="min-w-0 flex-1 bg-transparent text-sm text-[var(--text)] outline-none placeholder:text-[var(--muted)]"
          />

          {search && (
            <button
              type="button"
              onClick={() => onSearchChange?.("")}
              aria-label="Clear search"
              className="text-[var(--muted)] hover:text-[var(--text)]"
            >
              <X size={15} />
            </button>
          )}
        </div>

        {filters.map((filter) => (
          <div key={filter.label} className="flex items-center gap-2">
            {filter.icon && (
              <SlidersHorizontal size={15} className="text-[var(--muted)]" />
            )}

            <select
              value={filter.value}
              onChange={(event) => filter.onChange?.(event.target.value)}
              aria-label={filter.label}
              className="min-w-[130px] rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3 py-2.5 text-xs font-medium text-[var(--text)] outline-none focus:border-[var(--brass)]"
            >
              {filter.options.map((option) => (
                <option
                  key={typeof option === "string" ? option : option.value}
                  value={typeof option === "string" ? option : option.value}
                >
                  {typeof option === "string" ? option : option.label}
                </option>
              ))}
            </select>
          </div>
        ))}
      </div>

      {actions && (
        <div className="flex flex-wrap items-center gap-2">{actions}</div>
      )}
    </div>
  );
}
