// Presentation config for the admin Referrals page. Values come from
// useAdminReferrals; this file only decides how they are labelled, derived and styled.
import { AUTH_ROUTES } from "../../../config/adminAuth";
import { formatNumber, shareOf } from "../../../utils/format";

export const REFERRALS_COPY = {
  title: "Referrals",
  subtitle: "Measure referral acquisition and review each invitation outcome.",
  referralPageLink: "User referral page →",
  growthTitle: "Referral growth",
  trendTitle: "Referral trend",
  trendCaptionPrefix: "Monthly invitations",
  conversionTitle: "Referral conversion",
  conversionCaption: (days) => `Last ${days} days`,
  conversionSegments: { successful: "Successful", pending: "Pending" },
  historyTitle: "Referral history",
  historySearchPlaceholder: "Search activity...",
  historyAllStatuses: "All statuses",
  historyEmpty: "No referrals match your filters.",
  historyColumns: { pair: "Referrer → invitee", invited: "Invited", channel: "Channel", status: "Status" },
  pair: (referrer, invitee) => `${referrer} → ${invitee}`,
};

// Where the "User referral page →" button goes.
export const USER_REFERRAL_PAGE_PATH = `${AUTH_ROUTES.ADMIN_DASHBOARD}/your-referrals`;

// Each card reads the summary totals (and the selected range) and builds { value, delta, caption }.
export const REFERRAL_METRIC_CARDS = [
  {
    key: "total",
    label: "Total referrals",
    metric: (s, rangeDays) => ({ value: s.total, delta: s.totalDelta, caption: `last ${rangeDays} days` }),
  },
  {
    key: "successful",
    label: "Successful referrals",
    metric: (s) => ({ value: s.successful, caption: "Verified sign-ups" }),
  },
  {
    key: "pending",
    label: "Pending referrals",
    metric: (s) => ({ value: s.pending, caption: "Awaiting sign-up" }),
  },
  {
    key: "conversion",
    label: "Conversion rate",
    format: "percent",
    metric: (s) => ({
      value: shareOf(s.successful, s.total),
      caption: `${formatNumber(s.successful)} of ${formatNumber(s.total)} invitations`,
    }),
  },
];

export const REFERRAL_SEARCH_FIELDS = ["referrer", "invitee", "channel"];

export const REFERRAL_CHANNELS = {
  link: "Link",
  email: "Email",
  whatsapp: "WhatsApp",
  linkedin: "LinkedIn",
};

export const REFERRAL_STATUS = {
  successful: { label: "Successful", className: "font-bold text-green-700" },
  pending: { label: "Pending", className: "text-slate-700" },
  expired: { label: "Expired", className: "text-slate-500" },
};

// ---- Referral detail page ----

export const REFERRAL_DETAIL_COPY = {
  title: "Referral detail",
  subtitle: "Review the invitation and its recorded outcome.",
  breadcrumbRoot: "Referrals",
  activityTitle: "Recorded activity",
  backLink: "← Back to referrals",
  notFoundTitle: "Referral not found",
  notFoundBody: "This referral may have been removed or the link is incorrect.",
  fields: { referrer: "Referrer", invitee: "Invitee", invited: "Invited", channel: "Channel" },
  invitationSent: "Invitation sent",
};

// Second half of the summary line: "Successful · Verified sign-up".
export const REFERRAL_OUTCOME = {
  successful: "Verified sign-up",
  pending: "Awaiting sign-up",
  expired: "Expired invitation",
};

// Status entry in Recorded activity: title and description.
export const REFERRAL_STATUS_EVENT = {
  successful: { title: "Account verified", description: "A verified sign-up is recorded for this referral." },
  pending: { title: "Awaiting sign-up", description: "No sign-up has been recorded for this referral yet." },
  expired: { title: "Invitation expired", description: "This invitation expired before a sign-up was recorded." },
};

// Invitation entry description, worded by channel.
export const REFERRAL_INVITE_DESCRIPTION = {
  link: (referrer, invitee) => `${referrer} shared a referral link with ${invitee}.`,
  email: (referrer, invitee) => `${referrer} emailed a referral invitation to ${invitee}.`,
  whatsapp: (referrer, invitee) => `${referrer} sent a referral invitation to ${invitee} on WhatsApp.`,
  linkedin: (referrer, invitee) => `${referrer} sent a referral invitation to ${invitee} on LinkedIn.`,
};
export const DEFAULT_INVITE_DESCRIPTION = (referrer, invitee) => `${referrer} invited ${invitee}.`;
