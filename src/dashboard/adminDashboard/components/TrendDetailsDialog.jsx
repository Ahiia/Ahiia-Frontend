import { useId, useRef } from "react";
import useDialog from "../../../hooks/useDialog";
import { formatDelta, formatMonth, formatMonthRange, formatNumber, joinParts, shareOf } from "../../../utils/format";
import { SHARED_COPY as copy } from "./adminUiConfig";

// Month-by-month breakdown behind a bar chart's "Details" button.
// `trend` = { total, series: [{ month: "YYYY-MM", value }] }
// `formatValue` writes each figure (default: 81,844). `changeMode` "relative" gives
// % change between the last two months; "absolute" gives the plain difference
// (for values that are already percentages, e.g. uptime), written with `formatChange`.
const TrendDetailsDialog = ({
  open,
  onClose,
  title,
  captionPrefix,
  trend,
  formatValue = formatNumber,
  changeMode = "relative",
  formatChange = formatValue,
}) => {
  const closeRef = useRef(null);
  const titleId = useId();
  useDialog(open, onClose, closeRef);

  if (!open) return null;

  const series = trend?.series ?? [];
  const first = series[0];
  const last = series.at(-1);
  const previous = series.at(-2);

  const caption = first && last ? joinParts(captionPrefix, formatMonthRange(first.month, last.month)) : captionPrefix;
  const change =
    last && previous?.value
      ? copy.trendChange(
          formatMonth(last.month, "long"),
          changeMode === "absolute"
            ? formatDelta(last.value - previous.value, formatChange)
            : formatDelta(shareOf(last.value - previous.value, previous.value)),
          formatMonth(previous.month, "long")
        )
      : null;

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
      <div className="animate-backdrop-in absolute inset-0 bg-slate-900/30" onClick={onClose} aria-hidden="true" />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className="doc-fade-in relative w-full max-w-[520px] rounded-2xl border border-slate-200 bg-white px-6 pb-6 pt-6 shadow-2xl"
      >
        <h3 id={titleId} className="text-[21px] font-bold text-slate-900">{title}</h3>
        <p className="mt-3 text-[13px] text-slate-600">{caption}</p>

        <p className="mt-5 text-[26px] font-bold leading-none tracking-tight text-slate-900">
          {formatValue(trend?.total)}
        </p>
        {change && <p className="mt-5 text-[13px] text-brand-800">{change}</p>}

        <dl className="mt-4 space-y-[13px]">
          {series.map((point) => (
            <div key={point.month} className="flex items-center justify-between gap-4 text-[15px]">
              <dt className="text-slate-900">{formatMonth(point.month, "shortYear")}</dt>
              <dd className="font-bold text-slate-900">{formatValue(point.value)}</dd>
            </div>
          ))}
        </dl>

        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          className="mt-4 h-[44px] w-full cursor-pointer rounded-lg bg-brand-950 px-4 text-left text-[15px] text-white transition-colors hover:bg-brand-900"
        >
          {copy.close}
        </button>
      </div>
    </div>
  );
};

export default TrendDetailsDialog;
