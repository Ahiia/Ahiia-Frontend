import { SERVICE_BAR_STYLES, SERVICE_STATUS, SYSTEM_HEALTH_COPY as copy } from "./systemHealthConfig";

// Per-service status word with a health bar (0–100).
const ServiceStatusCard = ({ services = [], caption }) => (
  <section className="rounded-2xl border border-slate-200/70 bg-white p-5">
    <h3 className="text-[17px] font-bold text-slate-900">{copy.servicesTitle}</h3>
    <p className="mt-3 text-xs text-slate-500">{caption}</p>

    <ul className="mt-5 space-y-5">
      {services.map((service, i) => {
        const health = Math.min(100, Math.max(0, service.health ?? 0));
        const statusLabel = SERVICE_STATUS[service.status] || service.status;
        return (
          <li key={service.key}>
            <div className="flex items-center justify-between gap-3 text-[13px]">
              <span className="text-brand-800">{service.label}</span>
              <span className="font-bold text-slate-900">{statusLabel}</span>
            </div>
            <div
              className="mt-2 h-1 w-full overflow-hidden rounded-full bg-slate-200/80"
              role="progressbar"
              aria-label={`${service.label}: ${statusLabel}`}
              aria-valuenow={health}
              aria-valuemin={0}
              aria-valuemax={100}
            >
              <div
                className={`h-full rounded-full ${SERVICE_BAR_STYLES[i % SERVICE_BAR_STYLES.length]}`}
                style={{ width: `${health}%` }}
              />
            </div>
          </li>
        );
      })}
    </ul>
  </section>
);

export default ServiceStatusCard;
