import { ChevronDown, Search } from "lucide-react";
import useTableFilter from "../../../hooks/useTableFilter";
import { formatActivityTime } from "../../../utils/format";
import { ACTIVITY_COLUMNS, ACTIVITY_STATUS, OVERVIEW_COPY as copy } from "./overviewConfig";

const GRID = "grid grid-cols-[42%_19%_19%_20%]";
const SEARCH_FIELDS = ["user", "event", "type"];

const statusMeta = (status) =>
  ACTIVITY_STATUS[status] || { label: status, className: "text-slate-600" };

const RecentActivityCard = ({ activities = [] }) => {
  const { query, setQuery, status, setStatus, statusOptions, filtered: rows } =
    useTableFilter(activities, SEARCH_FIELDS);

  return (
    <section className="rounded-2xl border border-slate-200/70 bg-white p-5">
      <h3 className="text-[17px] font-bold text-slate-900">{copy.activityTitle}</h3>

      <div className="mt-5 flex flex-col gap-2.5 sm:flex-row">
        <label className="relative block sm:w-[332px]">
          <span className="sr-only">{copy.activitySearchPlaceholder}</span>
          <Search className="pointer-events-none absolute left-4 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-slate-500" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={copy.activitySearchPlaceholder}
            className="h-[38px] w-full rounded-lg border border-slate-200 pl-10 pr-3 text-[15px] text-slate-800 placeholder:text-slate-500 outline-none transition focus:border-brand-800 focus:ring-2 focus:ring-brand-800/15"
          />
        </label>
        <label className="relative block sm:w-[136px]">
          <span className="sr-only">{copy.activityAllStatuses}</span>
          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            className="h-[38px] w-full cursor-pointer appearance-none rounded-lg border border-slate-200 bg-white pl-4 pr-9 text-[15px] text-slate-600 outline-none transition focus:border-brand-800 focus:ring-2 focus:ring-brand-800/15"
          >
            <option value="">{copy.activityAllStatuses}</option>
            {statusOptions.map((s) => (
              <option key={s} value={s}>
                {statusMeta(s).label}
              </option>
            ))}
          </select>
          <ChevronDown className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
        </label>
      </div>

      <div className="mt-4 overflow-x-auto">
        <table className="w-full min-w-[720px] text-left">
          <thead>
            <tr className={`${GRID} rounded-lg bg-slate-200/70`}>
              {ACTIVITY_COLUMNS.map((col) => (
                <th key={col.key} scope="col" className="px-3 py-3 text-[13px] font-bold text-brand-900">
                  {col.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((a) => {
              const meta = statusMeta(a.status);
              return (
                <tr key={a.id} className={`${GRID} items-center border-b border-slate-200/80`}>
                  <td className="px-3 py-6 text-[15px] font-bold text-brand-900">
                    {a.user} · {a.event}
                  </td>
                  <td className="px-3 py-6 text-[13px] text-slate-700">{a.type}</td>
                  <td className={`px-3 py-6 text-[13px] font-bold ${meta.className}`}>{meta.label}</td>
                  <td className="px-3 py-6 text-[13px] text-slate-700">{formatActivityTime(a.occurredAt)}</td>
                </tr>
              );
            })}
            {rows.length === 0 && (
              <tr>
                <td colSpan={ACTIVITY_COLUMNS.length} className="block px-3 py-10 text-center text-sm text-slate-500">
                  {copy.activityEmpty}
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <p className="mt-5 text-[13px] text-slate-500">{copy.activityCount(rows.length)}</p>
    </section>
  );
};

export default RecentActivityCard;
