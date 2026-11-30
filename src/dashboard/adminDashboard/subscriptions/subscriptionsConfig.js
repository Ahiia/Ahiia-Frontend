// Presentation config for the admin Subscriptions page. Values come from
// useAdminSubscriptions; this file only decides how they are labelled, derived and styled.
import { formatPercent, shareOf } from "../../../utils/format";

export const SUBSCRIPTIONS_COPY = {
  title: "Subscriptions",
  subtitle: "Understand plan adoption, renewals and subscription performance.",
  growthTitle: "Premium subscriber growth",
  trendTitle: "Premium subscriber trend",
  trendCaptionPrefix: "Monthly active paid accounts",
  analyticsTitle: "Subscription analytics",
  analyticsCaption: (days) => `Last ${days} days`,
  analytics: { free: "Free accounts", premium: "Premium accounts", renewal: "Renewal rate" },
  activityTitle: "Subscription activity",
  activitySearchPlaceholder: "Search activity...",
  activityAllStatuses: "All statuses",
  activityEmpty: "No subscriptions match your filters.",
  noResultsSubtitle: "Find accounts and review subscription access.",
  noResultsTitle: "No subscriptions found",
  noResultsBody: "No accounts match your search. Try a different name or clear your filters.",
  activityColumns: { account: "Account", plan: "Plan", renewal: "Renewal date", status: "Status" },
  noRenewal: "No renewal",
};

const allUsers = (s) => s.freeAccounts + s.premiumAccounts;

// Each card reads the summary counts and builds { value, caption }.
export const SUBSCRIPTION_METRIC_CARDS = [
  {
    key: "free",
    label: "Free accounts",
    metric: (s) => ({ value: s.freeAccounts, caption: `${formatPercent(shareOf(s.freeAccounts, allUsers(s)))} of all users` }),
  },
  {
    key: "premium",
    label: "Premium accounts",
    metric: (s) => ({ value: s.premiumAccounts, caption: `${formatPercent(shareOf(s.premiumAccounts, allUsers(s)))} of all users` }),
  },
  {
    key: "active",
    label: "Active subscriptions",
    metric: (s) => ({
      value: s.activeSubscriptions,
      caption: `${formatPercent(shareOf(s.activeSubscriptions, s.premiumAccounts))} of Premium`,
    }),
  },
  {
    key: "expired",
    label: "Expired subscriptions",
    metric: (s) => ({
      value: s.expiredSubscriptions,
      caption: `${formatPercent(shareOf(s.expiredSubscriptions, s.premiumAccounts))} of Premium`,
    }),
  },
];

// Subscription analytics rows: Free and Premium as shares of all users, then the renewal rate.
export const analyticsSegments = (s) => [
  { key: "free", label: SUBSCRIPTIONS_COPY.analytics.free, value: s.freeAccounts, share: shareOf(s.freeAccounts, allUsers(s)) },
  { key: "premium", label: SUBSCRIPTIONS_COPY.analytics.premium, value: s.premiumAccounts, share: shareOf(s.premiumAccounts, allUsers(s)) },
  { key: "renewal", label: SUBSCRIPTIONS_COPY.analytics.renewal, share: s.renewalRate, display: formatPercent(s.renewalRate) },
];

// Bars: gradient, cyan, gradient.
export const ANALYTICS_BAR_STYLES = [
  "bg-gradient-to-r from-accent-violet to-accent-cyan",
  "bg-accent-cyan",
  "bg-gradient-to-r from-accent-violet to-accent-cyan",
];

export const PLAN_LABELS = { free: "Free", premium: "Premium" };

export const SUBSCRIPTION_SEARCH_FIELDS = ["account", "plan"];

export const SUBSCRIPTION_STATUS = {
  active: { label: "Active", className: "font-bold text-green-700" },
  past_due: { label: "Past due", className: "font-bold text-amber-600" },
  expired: { label: "Expired", className: "font-bold text-red-600" },
  cancelled: { label: "Cancelled", className: "text-slate-700" },
};

// ---- Subscription detail page ----

export const SUBSCRIPTION_DETAIL_COPY = {
  subtitle: (plan, status) => `${plan} subscription · ${status}`,
  summaryTitle: "Subscription summary",
  fields: { account: "Account", plan: "Plan", status: "Status", renewal: "Renewal date" },
  accessTitle: "Access and renewal",
  viewAccount: "View account",
  recordTitle: "Current subscription record",
  recordNote: "Status and renewal information from the subscription activity record.",
  back: "Back to subscriptions",
  contactSubject: (plan) => `Your ${plan} subscription`,
  notFoundTitle: "Subscription not found",
  notFoundBody: "This subscription may have been removed or the link is incorrect.",
};

// "Access and renewal" content and the page actions, per status.
// `plan` is the plan label ("Premium"), `date` the formatted renewal date or null.
// primaryAction: main navy button. secondaryAction: bottom-right button —
// "changePlan" or "contactOwner" (emails the account owner).
export const ACCESS_SUMMARY = {
  active: {
    headline: (plan) => `${plan} subscription active`,
    body: (plan, date) =>
      date
        ? `This account has an active ${plan} subscription. The next renewal is scheduled for ${date}.`
        : `This account is on the ${plan} plan. No renewal is scheduled.`,
    primaryAction: "manage",
    secondaryAction: "changePlan",
  },
  past_due: {
    headline: () => "Payment past due",
    body: (plan, date) => `The ${plan} renewal${date ? ` due ${date}` : ""} has not been paid yet. Access continues until the grace period ends.`,
    primaryAction: "reviewRenewal",
    secondaryAction: "contactOwner",
  },
  expired: {
    headline: () => "Subscription expired",
    body: () => "The renewal date has passed. Review the subscription before restoring paid access.",
    primaryAction: "reviewRenewal",
    secondaryAction: "contactOwner",
  },
  cancelled: {
    headline: () => "Subscription cancelled",
    body: (plan) => `This ${plan} subscription was cancelled and will not renew.`,
    primaryAction: "manage",
    secondaryAction: "contactOwner",
  },
};

// Button labels and, until billing is connected, what a click explains.
export const SUBSCRIPTION_ACTIONS = {
  manage: { label: "Manage subscription", unavailable: "Subscription management will open here once billing is connected." },
  reviewRenewal: { label: "Review renewal", unavailable: "Renewal review will open here once billing is connected." },
  changePlan: { label: "Change plan", unavailable: "Plan changes will open here once billing is connected." },
  contactOwner: { label: "Contact account owner" },
};

// "Dec 3, 2026 · Renewal scheduled" line in the record card.
export const RECORD_EVENT = {
  active: "Renewal scheduled",
  past_due: "Payment due",
  expired: "Expired",
  cancelled: "Cancelled",
};
export const NO_RENEWAL_EVENT = "No renewal scheduled";

// Brighter status colours for the detail summary.
export const DETAIL_STATUS_CLASS = {
  active: "text-green-500",
  past_due: "text-amber-600",
  expired: "text-red-600",
  cancelled: "text-slate-700",
};
