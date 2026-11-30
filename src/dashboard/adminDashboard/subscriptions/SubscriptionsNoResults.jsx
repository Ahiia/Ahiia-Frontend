import { SHARED_COPY } from "../components/adminUiConfig";
import PillSelect from "../components/PillSelect";
import { SUBSCRIPTION_STATUS, SUBSCRIPTIONS_COPY as copy } from "./subscriptionsConfig";

const FIELD =
  "h-[43px] w-full rounded-lg border border-slate-300 bg-white px-4 text-[15px] font-bold text-brand-900 transition focus-within:border-brand-800 focus-within:ring-2 focus-within:ring-brand-800/15";

// Shown in place of the Subscriptions dashboard when a search/filter matches nothing.
// `filter` is the page's useTableFilter result, so typing here keeps the same search.
const SubscriptionsNoResults = ({ filter }) => {
  const { query, setQuery, status, setStatus, statusOptions, filtered, clear } = filter;
  const statusLabel = (s) => SUBSCRIPTION_STATUS[s]?.label || s;

  return (
    <section className="rounded-2xl border border-slate-200/70 bg-white p-5">
      <h3 className="text-[17px] font-bold text-slate-900">{copy.activityTitle}</h3>

      <div className="mt-4 space-y-4">
        <label className={`${FIELD} flex items-center gap-1`}>
          <span className="sr-only">{copy.activitySearchPlaceholder}</span>
          {query && (
            <span aria-hidden="true" className="shrink-0">
              {SHARED_COPY.searchPrefix}
            </span>
          )}
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={copy.activitySearchPlaceholder}
            autoFocus={Boolean(query)}
            className="h-full min-w-0 flex-1 bg-transparent font-bold outline-none placeholder:font-normal placeholder:text-slate-600"
          />
        </label>

        <PillSelect
          value={status}
          onChange={setStatus}
          ariaLabel={copy.activityAllStatuses}
          displayLabel={status ? statusLabel(status) : copy.activityAllStatuses}
          options={[
            { value: "", label: copy.activityAllStatuses },
            ...statusOptions.map((s) => ({ value: s, label: statusLabel(s) })),
          ]}
          className={FIELD}
        />
      </div>

      <div role="status">
        <h4 className="mt-11 text-[21px] font-bold text-slate-900">{copy.noResultsTitle}</h4>
        <p className="mt-4 text-[15px] text-slate-600">{copy.noResultsBody}</p>
      </div>

      <button
        type="button"
        onClick={clear}
        className="mt-4 flex h-[43px] w-full cursor-pointer items-center rounded-lg bg-brand-900 px-4 text-[15px] font-bold text-white transition-colors hover:bg-brand-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-800/40"
      >
        {SHARED_COPY.clearLabel(filter)}
      </button>

      <p className="mt-12 text-[13px] text-slate-500">{SHARED_COPY.logMatching(filtered.length)}</p>
    </section>
  );
};

export default SubscriptionsNoResults;
