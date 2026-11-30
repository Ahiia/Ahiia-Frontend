import { useMemo } from "react";
import useTableFilter from "../../../hooks/useTableFilter";
import { SHARED_COPY } from "./adminUiConfig";
import PillSelect from "./PillSelect";

const GRID = "grid grid-cols-[42%_19%_19%_20%] items-center";
const FIELD =
  "h-[42px] rounded-lg border border-slate-300 bg-white text-[15px] text-slate-700 transition focus-within:border-brand-800 focus-within:ring-2 focus-within:ring-brand-800/15";

/**
 * Searchable, status-filterable table card (AI error logs, Referral history).
 *
 * columns:  [{ key, label, cellClassName?, render(row) }]; a column with
 *           `isStatus: true` renders the row's status from `statuses`.
 * statuses: { [status]: { label, className } }
 * copy:     { title, searchPlaceholder, allStatuses, empty }
 * filter:   optional result of useTableFilter owned by the page (when the page
 *           needs the search state too); otherwise the card keeps its own.
 * extraFilters: optional extra dropdowns after status, e.g.
 *           [{ key: "type", allLabel: "All types", labelFor: (value) => "Pitch Deck" }].
 *           Pass a stable (module-level) array.
 */
const NO_EXTRA_FILTERS = [];

const LogTableCard = ({ rows = [], columns, statuses, searchFields, copy, filter, extraFilters = NO_EXTRA_FILTERS }) => {
  const filterKeys = useMemo(() => extraFilters.map((f) => f.key), [extraFilters]);
  const ownFilter = useTableFilter(rows, searchFields, filterKeys);
  const active = filter ?? ownFilter;
  const { query, setQuery, status, setStatus, statusOptions, filtered, isFiltered, clear } = active;
  const statusMeta = (s) => statuses[s] || { label: s, className: "text-slate-700" };

  return (
    <section className="rounded-2xl border border-slate-200/70 bg-white p-5">
      <h3 className="text-[17px] font-bold text-slate-900">{copy.title}</h3>

      <div className="mt-5 flex flex-col gap-2 sm:flex-row">
        <label className={`${FIELD} flex items-center gap-1 px-3 sm:w-[260px]`}>
          <span className="sr-only">{copy.searchPlaceholder}</span>
          {query && (
            <span aria-hidden="true" className="shrink-0">
              {SHARED_COPY.searchPrefix}
            </span>
          )}
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={copy.searchPlaceholder}
            // A page-owned filter remounts this card when its layout switches mid-search;
            // keep the cursor in the box so typing isn't interrupted.
            autoFocus={Boolean(filter && query)}
            className="h-full min-w-0 flex-1 bg-transparent outline-none placeholder:text-slate-600"
          />
        </label>

        <PillSelect
          value={status}
          onChange={setStatus}
          ariaLabel={copy.allStatuses}
          displayLabel={status ? statusMeta(status).label : copy.allStatuses}
          options={[
            { value: "", label: copy.allStatuses },
            ...statusOptions.map((s) => ({ value: s, label: statusMeta(s).label })),
          ]}
          className={`${FIELD} px-3 sm:w-[170px]`}
        />

        {extraFilters.map((extra) => {
          const value = active.extraValues?.[extra.key] ?? "";
          return (
            <PillSelect
              key={extra.key}
              value={value}
              onChange={(next) => active.setExtraValue(extra.key, next)}
              ariaLabel={extra.allLabel}
              displayLabel={value ? extra.labelFor(value) : extra.allLabel}
              options={[
                { value: "", label: extra.allLabel },
                ...(active.extraOptions?.[extra.key] ?? []).map((v) => ({ value: v, label: extra.labelFor(v) })),
              ]}
              className={`${FIELD} px-3 sm:w-[170px]`}
            />
          );
        })}
      </div>

      <div className="mt-6 overflow-x-auto">
        <table className="w-full min-w-[720px] text-left">
          <thead>
            <tr className={`${GRID} border-b border-slate-200/80`}>
              {columns.map((col) => (
                <th key={col.key} scope="col" className="px-3 pb-3.5 text-[13px] font-bold text-brand-900">
                  {col.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.map((row) => (
              <tr key={row.id} className={`${GRID} border-b border-slate-200/80`}>
                {columns.map((col) => {
                  if (col.isStatus) {
                    const meta = statusMeta(row.status);
                    return (
                      <td key={col.key} className={`px-3 py-6 text-[13px] ${meta.className}`}>
                        {meta.label}
                      </td>
                    );
                  }
                  return (
                    <td key={col.key} className={`px-3 py-6 ${col.cellClassName || "text-[13px] text-slate-700"}`}>
                      {col.render(row)}
                    </td>
                  );
                })}
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr>
                <td colSpan={columns.length} className="block px-3 py-10 text-center text-sm text-slate-500">
                  {copy.empty}
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <p className="mt-5 text-[13px] text-slate-500" aria-live="polite">
        {isFiltered ? SHARED_COPY.logMatching(filtered.length) : SHARED_COPY.logCount(filtered.length)}
      </p>

      {isFiltered && (
        <button
          type="button"
          onClick={clear}
          className="mt-4 h-[46px] w-full cursor-pointer rounded-lg border border-slate-200 px-4 text-left text-[15px] text-slate-700 transition-colors hover:bg-slate-50"
        >
          {SHARED_COPY.clearLabel(active)}
        </button>
      )}
    </section>
  );
};

export default LogTableCard;
