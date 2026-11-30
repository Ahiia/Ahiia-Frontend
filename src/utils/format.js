const integerFormatter = new Intl.NumberFormat("en-US");

export const formatNumber = (value) =>
  Number.isFinite(value) ? integerFormatter.format(value) : "—";

// 2300 -> "2.3k", 0 -> "0.0k"
export const formatThousands = (value) => `${(value / 1000).toFixed(1)}k`;

// 66.09 -> "66.1%"; pass `digits` for finer values (99.98 -> "99.98%").
export const formatPercent = (value, digits = 1) =>
  `${Number.isInteger(value) ? value : value.toFixed(digits)}%`;

// Availability to two decimals: 99.98 -> "99.98%", 0.181 -> "0.18%".
export const formatUptime = (value) => (Number.isFinite(value) ? formatPercent(value, 2) : "—");

// Difference between two percentages: 0.01 -> "0.01 percentage points".
export const formatPercentagePoints = (value) =>
  Number.isFinite(value) ? `${value.toFixed(2)} percentage points` : "—";

// Change in a rate: 0.4 -> "0.4 pts".
export const formatPoints = (value) => (Number.isFinite(value) ? `${value.toFixed(1)} pts` : "—");

// 420 -> "420ms"
export const formatMs = (value) => (Number.isFinite(value) ? `${formatNumber(Math.round(value))}ms` : "—");

// 18.4 -> "18.4s"
export const formatSeconds = (value) => (Number.isFinite(value) ? `${value.toFixed(1)}s` : "—");

// Part of a whole as a percentage number (79962 of 81844 -> 97.7...).
export const shareOf = (part, whole) => (whole ? (part / whole) * 100 : 0);

// Signed change: 6.8 -> "+6.8%", -2.1 with formatSeconds -> "−2.1s".
export const formatDelta = (value, formatter = formatPercent) => {
  if (!Number.isFinite(value)) return null;
  const sign = value > 0 ? "+" : value < 0 ? "−" : "";
  return `${sign}${formatter(Math.abs(value))}`;
};

export const joinParts = (...parts) => parts.filter(Boolean).join(" · ");

const timeFormatter = new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit" });
const dateFormatter = new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric" });
const fullDateFormatter = new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", year: "numeric" });

// "Sep 3, 2026"
export function formatDate(isoString) {
  const date = new Date(isoString);
  return Number.isNaN(date.getTime()) ? "—" : fullDateFormatter.format(date);
}

// "Today, 08:42" / "Yesterday, 17:05" / "Oct 2, 10:04"
export function formatActivityTime(isoString, now = new Date()) {
  const date = new Date(isoString);
  if (Number.isNaN(date.getTime())) return "—";
  const startOfDay = (d) => new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime();
  const dayDiff = Math.round((startOfDay(now) - startOfDay(date)) / 86_400_000);
  const day = dayDiff === 0 ? "Today" : dayDiff === 1 ? "Yesterday" : dateFormatter.format(date);
  return `${day}, ${timeFormatter.format(date)}`;
}

export function getInitials(name = "") {
  return (
    name
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((word) => word[0].toUpperCase())
      .join("") || "?"
  );
}

// Months arrive from the API as "YYYY-MM".
const MONTH_FORMATTERS = {
  short: new Intl.DateTimeFormat("en-US", { month: "short" }), // "Jun"
  long: new Intl.DateTimeFormat("en-US", { month: "long" }), // "November"
  shortYear: new Intl.DateTimeFormat("en-US", { month: "short", year: "numeric" }), // "Jun 2026"
};

const parseMonth = (month) => {
  const [year, monthIndex] = String(month).split("-").map(Number);
  return new Date(year, monthIndex - 1, 1);
};

export function formatMonth(month, style = "short") {
  const date = parseMonth(month);
  return Number.isNaN(date.getTime()) ? String(month ?? "—") : MONTH_FORMATTERS[style].format(date);
}

// "Jun–Nov 2026", or "Dec 2025–Feb 2026" across years.
export function formatMonthRange(first, last) {
  const start = parseMonth(first);
  const end = parseMonth(last);
  return start.getFullYear() === end.getFullYear()
    ? `${formatMonth(first)}–${formatMonth(last)} ${end.getFullYear()}`
    : `${formatMonth(first, "shortYear")}–${formatMonth(last, "shortYear")}`;
}

const longDateFormatter = new Intl.DateTimeFormat("en-US", { month: "long", day: "numeric", year: "numeric" });

// "2026-10-18" -> "October 18, 2026" (date-only strings are read as local dates).
export function formatLongDate(value) {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(value));
  const date = match ? new Date(+match[1], +match[2] - 1, +match[3]) : new Date(value);
  return Number.isNaN(date.getTime()) ? "—" : longDateFormatter.format(date);
}
