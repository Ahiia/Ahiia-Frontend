import { formatMonth, formatUptime } from "../../../utils/format";
import { SYSTEM_HEALTH_COPY as copy } from "./systemHealthConfig";

// Platform uptime: headline availability plus a tile per month; the latest month is highlighted.
// `uptime` = { current, caption, series: [{ month: "YYYY-MM", value }] }
const UptimeCard = ({ uptime, onDetails }) => {
  const series = uptime?.series ?? [];

  return (
    <section className="rounded-2xl border border-slate-200/70 bg-white px-5 pb-16 pt-5">
      <h3 className="text-[17px] font-bold text-slate-900">{copy.uptimeTitle}</h3>
      <p className="mt-3 text-xs text-slate-500">{uptime?.caption}</p>

      <div className="mt-4 flex items-center justify-between gap-4">
        <p className="text-[26px] font-bold leading-none tracking-tight text-slate-900">
          {formatUptime(uptime?.current)}
        </p>
        <button
          type="button"
          onClick={onDetails}
          className="cursor-pointer rounded-lg border border-slate-200 px-3.5 py-2.5 text-[13px] font-bold text-brand-900 transition-colors hover:bg-slate-50"
        >
          {copy.uptimeAction}
        </button>
      </div>

      <ul className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3">
        {series.map((point, i) => {
          const latest = i === series.length - 1;
          return (
            <li
              key={point.month}
              aria-current={latest ? "true" : undefined}
              className={`flex h-[70px] flex-col items-center justify-center gap-1.5 rounded-md border ${
                latest ? "border-slate-300 bg-slate-200/70" : "border-slate-200 bg-white"
              }`}
            >
              <span className="text-xs text-slate-700">{formatMonth(point.month, "shortYear")}</span>
              <span className="text-base text-slate-800">{formatUptime(point.value)}</span>
            </li>
          );
        })}
      </ul>
    </section>
  );
};

export default UptimeCard;
