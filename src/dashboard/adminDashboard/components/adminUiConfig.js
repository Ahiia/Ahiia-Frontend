// Presentation settings shared by every admin page.

export const RANGE_OPTIONS = [
  { days: 7, label: "7 days" },
  { days: 30, label: "30 days" },
  { days: 90, label: "90 days" },
];
export const DEFAULT_RANGE_DAYS = 30;

export const SHARED_COPY = {
  userGrowthTitle: "User growth",
  userGrowthAction: "Details",
  dataSourceDefault: "data",
  close: "Close",
  cancel: "Cancel",
  saveChanges: "Save changes",
  saving: "Saving...",
  exportLog: "Export log",
  // Log tables (AI error logs, Referral history)
  searchPrefix: "Search:",
  logCount: (n) => `Showing ${n} recent record${n === 1 ? "" : "s"}`,
  logMatching: (n) => `${n} matching record${n === 1 ? "" : "s"}`,
  clearLabel: ({ hasQuery, hasStatus, filterCount = hasStatus ? 1 : 0 }) =>
    (hasQuery && hasStatus) || filterCount > 1 ? "Clear filters" : hasQuery ? "Clear search" : "Clear filter",
  // "November · +18.3% vs October"
  trendChange: (month, delta, previousMonth) => `${month} · ${delta} vs ${previousMonth}`,
  dataFooter: (brandName, sourceLabel, periodLabel) => `${brandName} admin · ${sourceLabel} · ${periodLabel}`,
};

// Bars alternate light/dark; the latest period is highlighted.
export const GROWTH_BAR_STYLES = {
  even: "bg-brand-300",
  odd: "bg-brand-800",
  latest: "bg-gradient-to-r from-accent-violet to-accent-cyan",
};
export const GROWTH_AXIS_TICKS = 4;
export const GROWTH_AXIS_HEADROOM = 1.12;

// Distribution bars: first segment gradient, second cyan, third blue.
export const DISTRIBUTION_SEGMENT_STYLES = [
  "bg-gradient-to-r from-accent-violet to-accent-cyan",
  "bg-accent-cyan",
  "bg-blue-600",
];
export const DEFAULT_SEGMENT_STYLE = "bg-brand-800";

// Detail page banner tint per status (AI requests, incidents).
export const STATUS_BANNER = {
  investigating: { container: "bg-rose-100", title: "text-red-600" },
  monitoring: { container: "bg-amber-50", title: "text-amber-700" },
  open: { container: "bg-amber-50", title: "text-amber-700" },
  resolved: { container: "bg-green-50", title: "text-green-700" },
};
export const DEFAULT_STATUS_BANNER = { container: "bg-slate-100", title: "text-slate-900" };
