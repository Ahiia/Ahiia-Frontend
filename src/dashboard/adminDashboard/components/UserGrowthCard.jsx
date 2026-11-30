import { Link } from "react-router-dom";
import { formatMonth, formatNumber, formatThousands } from "../../../utils/format";
import {
  GROWTH_AXIS_HEADROOM,
  GROWTH_AXIS_TICKS,
  GROWTH_BAR_STYLES,
  SHARED_COPY as copy,
} from "./adminUiConfig";

const PLOT_HEIGHT = 152;
const BAR_WIDTH = 38;

// Axis top sits a fixed headroom above the tallest bar (81,844 -> 91.7k, 2,019 -> 2.3k).
const axisMaxFor = (max) => (max > 0 ? max * GROWTH_AXIS_HEADROOM : 1000);

const barStyle = (index, count) => {
  if (index === count - 1) return GROWTH_BAR_STYLES.latest;
  return index % 2 === 0 ? GROWTH_BAR_STYLES.even : GROWTH_BAR_STYLES.odd;
};

const detailsClass =
  "cursor-pointer rounded-lg border border-slate-200 px-3.5 py-2.5 text-[13px] font-bold text-brand-900 transition-colors hover:bg-slate-50";

// Pass `detailsTo` to link the Details button, or `onDetails` to run an action.
// Bar chart card used for "User growth" and "AI request volume".
const UserGrowthCard = ({ growth, title = copy.userGrowthTitle, detailsTo, onDetails }) => {
  const series = growth?.series ?? [];
  const axisMax = axisMaxFor(Math.max(0, ...series.map((p) => p.value)));
  const ticks = Array.from(
    { length: GROWTH_AXIS_TICKS },
    (_, i) => (axisMax * (GROWTH_AXIS_TICKS - 1 - i)) / (GROWTH_AXIS_TICKS - 1)
  );

  return (
    <section className="rounded-2xl border border-slate-200/70 bg-white p-5">
      <h3 className="text-[17px] font-bold text-slate-900">{title}</h3>
      <p className="mt-3 text-xs text-slate-500">{growth?.caption}</p>

      <div className="mt-4 flex items-center justify-between gap-4">
        <p className="text-[26px] font-bold leading-none tracking-tight text-slate-900">
          {formatNumber(growth?.total)}
        </p>
        {detailsTo ? (
          <Link to={detailsTo} className={detailsClass}>
            {copy.userGrowthAction}
          </Link>
        ) : (
          <button type="button" onClick={onDetails} className={detailsClass}>
            {copy.userGrowthAction}
          </button>
        )}
      </div>

      {/* Chart */}
      <div className="mt-5 flex gap-2" role="img" aria-label={`${title}: ${series.map((p) => `${formatMonth(p.month)} ${formatNumber(p.value)}`).join(", ")}`}>
        <div className="relative w-9 shrink-0 text-[10px] text-slate-500" style={{ height: PLOT_HEIGHT }}>
          {ticks.map((tick, i) => (
            <span
              key={tick}
              className="absolute left-0 -translate-y-1/2"
              style={{ top: `${(i / (GROWTH_AXIS_TICKS - 1)) * 100}%` }}
            >
              {formatThousands(tick)}
            </span>
          ))}
        </div>

        <div className="min-w-0 flex-1">
          <div className="relative" style={{ height: PLOT_HEIGHT }}>
            {ticks.map((tick, i) => (
              <div
                key={tick}
                className="absolute inset-x-0 border-t border-slate-200/80"
                style={{ top: `${(i / (GROWTH_AXIS_TICKS - 1)) * 100}%` }}
              />
            ))}
            <div className="absolute inset-0 grid" style={{ gridTemplateColumns: `repeat(${series.length || 1}, minmax(0, 1fr))` }}>
              {series.map((point, i) => (
                <div key={point.month} className="flex items-end pl-1">
                  <div
                    title={`${formatMonth(point.month, "shortYear")}: ${formatNumber(point.value)}`}
                    className={`rounded-[3px] ${barStyle(i, series.length)}`}
                    style={{ width: BAR_WIDTH, height: `${(point.value / axisMax) * 100}%` }}
                  />
                </div>
              ))}
            </div>
          </div>

          <div className="mt-3 grid" style={{ gridTemplateColumns: `repeat(${series.length || 1}, minmax(0, 1fr))` }}>
            {series.map((point) => (
              <div key={point.month} className="pl-1">
                <span className="block text-center text-[10px] text-slate-500" style={{ width: BAR_WIDTH }}>
                  {formatMonth(point.month)}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default UserGrowthCard;
