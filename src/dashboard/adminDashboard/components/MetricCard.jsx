import {
  formatDelta,
  formatMs,
  formatNumber,
  formatPercent,
  formatPoints,
  formatSeconds,
  formatUptime,
  joinParts,
} from "../../../utils/format";

// How a card's value and its change are written, e.g. "18,426 / +6.8%" or "18.4s / −2.1s".
const FORMATS = {
  number: { value: formatNumber, delta: formatPercent },
  seconds: { value: formatSeconds, delta: formatSeconds },
  percent: { value: formatPercent, delta: formatPercent },
  rate: { value: formatPercent, delta: formatPoints },
  uptime: { value: formatUptime, delta: formatUptime },
  ms: { value: formatMs, delta: formatMs },
};

const MetricCard = ({ label, metric, emphasis = false, format = "number" }) => {
  const formatter = FORMATS[format] || FORMATS.number;
  const caption = joinParts(formatDelta(metric?.delta, formatter.delta), metric?.caption);

  return (
    <div
      className={`rounded-xl border p-5 ${
        emphasis ? "border-brand-950 bg-brand-950" : "border-slate-200/70 bg-white"
      }`}
    >
      <p className={`text-[13px] ${emphasis ? "text-white/90" : "text-slate-600"}`}>{label}</p>
      <p
        className={`mt-3 text-[26px] font-bold leading-none tracking-tight ${
          emphasis ? "text-white" : "text-slate-900"
        }`}
      >
        {formatter.value(metric?.value)}
      </p>
      <p className={`mt-4 text-xs ${emphasis ? "text-accent-cyan" : "text-slate-500"}`}>
        {caption || " "}
      </p>
    </div>
  );
};

export default MetricCard;
