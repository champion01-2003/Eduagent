
import {
  Activity,
  CheckCircle2,
  AlertTriangle,
  Clock3,
  Server,
} from "lucide-react";

export default function SystemHealth({ services = [] }) {
  const operational = services.filter(
    (service) => service.status === "Operational"
  ).length;

  return (
    <section className="rounded-2xl border border-[var(--border)] bg-[var(--surface)]">
      <div className="flex items-center justify-between border-b border-[var(--border)] px-5 py-5">
        <div>
          <h2 className="text-base font-bold text-[var(--text)]">
            System Health
          </h2>
          <p className="mt-1 text-xs text-[var(--muted)]">
            Service monitoring preview
          </p>
        </div>

        <div className="rounded-xl bg-[var(--surface-soft)] p-2.5 text-[var(--brass)]">
          <Activity size={19} />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 p-5">
        <div className="rounded-xl bg-[var(--surface-soft)] p-4">
          <p className="text-[10px] font-medium text-[var(--muted)]">
            Operational services
          </p>
          <p className="mt-2 text-2xl font-bold text-[var(--text)]">
            {operational}/{services.length}
          </p>
        </div>

        <div className="rounded-xl bg-[var(--surface-soft)] p-4">
          <p className="text-[10px] font-medium text-[var(--muted)]">
            Service availability
          </p>
          <p className="mt-2 text-2xl font-bold text-[var(--text)]">
            99.4%
          </p>
        </div>
      </div>

      <div className="space-y-1 px-5 pb-5">
        {services.map((service) => {
          const healthy = service.status === "Operational";

          return (
            <div
              key={service.id}
              className="flex flex-col gap-2 rounded-xl p-3 transition hover:bg-[var(--surface-soft)] sm:flex-row sm:items-center"
            >
              <div className="flex min-w-0 flex-1 items-center gap-3">
                <div
                  className={`rounded-lg p-2 ${
                    healthy
                      ? "bg-emerald-500/10 text-emerald-500"
                      : "bg-amber-500/10 text-amber-600"
                  }`}
                >
                  {healthy ? (
                    <CheckCircle2 size={16} />
                  ) : (
                    <AlertTriangle size={16} />
                  )}
                </div>

                <div className="min-w-0">
                  <p className="truncate text-xs font-semibold text-[var(--text)]">
                    {service.name}
                  </p>
                  <p className="mt-1 text-[10px] text-[var(--muted)]">
                    {service.status}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4 pl-11 text-[10px] text-[var(--muted)] sm:pl-0">
                <span className="flex items-center gap-1">
                  <Server size={12} />
                  {service.uptime}
                </span>

                <span className="flex items-center gap-1">
                  <Clock3 size={12} />
                  {service.latency}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
