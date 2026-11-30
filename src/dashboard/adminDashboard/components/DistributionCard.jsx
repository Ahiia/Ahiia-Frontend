import { formatNumber, formatPercent } from "../../../utils/format";
import { DEFAULT_SEGMENT_STYLE, DISTRIBUTION_SEGMENT_STYLES } from "./adminUiConfig";

const VALUE_FORMATS = { number: formatNumber, percent: formatPercent };

// Labelled share bars, e.g. Subscription breakdown, Account distribution,
// Generation performance. `breakdown` = { caption, segments: [{ key, label, value }] }
// `valueFormat` controls the right-hand figure: "number" (14,586) or "percent" (62%).
// A segment may also carry `share` (bar length, 0–100) and `display` (ready-made
// figure) when rows mix counts and rates, e.g. "Renewal rate 94.4%".
const DistributionCard = ({
  title,
  breakdown,
  segmentStyles = DISTRIBUTION_SEGMENT_STYLES,
  valueFormat = "number",
}) => {
  const formatValue = VALUE_FORMATS[valueFormat] || formatNumber;
  const segments = breakdown?.segments ?? [];
  const total = segments.reduce((sum, s) => sum + (s.value || 0), 0);

  return (
    <section className="rounded-2xl border border-slate-200/70 bg-white p-5">
      <h3 className="text-[17px] font-bold text-slate-900">{title}</h3>
      <p className="mt-3 text-xs text-slate-500">{breakdown?.caption}</p>

      <ul className="mt-5 space-y-5">
        {segments.map((segment, i) => {
          const share = Math.min(100, Math.max(0, segment.share ?? (total ? (segment.value / total) * 100 : 0)));
          return (
            <li key={segment.key}>
              <div className="flex items-center justify-between gap-3 text-[13px]">
                <span className="text-brand-800">{segment.label}</span>
                <span className="text-xs font-bold text-slate-900">{segment.display ?? formatValue(segment.value)}</span>
              </div>
              <div
                className="mt-2 h-1 w-full overflow-hidden rounded-full bg-slate-200/80"
                role="progressbar"
                aria-label={segment.label}
                aria-valuenow={Math.round(share)}
                aria-valuemin={0}
                aria-valuemax={100}
              >
                <div
                  className={`h-full min-w-1 rounded-full ${segmentStyles[i] || DEFAULT_SEGMENT_STYLE}`}
                  style={{ width: `${share}%` }}
                />
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
};

export default DistributionCard;
