// Design-time stand-in for the admin referrals endpoint.
// Shape mirrors what the Referrals page expects; delete this file once
// useAdminReferrals consumes the real endpoint.

export const ADMIN_REFERRALS_PLACEHOLDER = {
  period: { label: "Oct 18–Nov 16, 2026", sourceLabel: "Example data" },

  // Raw totals; captions, conversion rate and conversion bars are derived in the UI.
  summary: {
    total: 1280,
    totalDelta: 18.5,
    successful: 846,
    pending: 434,
  },

  growth: {
    total: 1280,
    caption: "Invitations sent · Jun–Nov 2026",
    series: [
      { month: "2026-06", value: 604 },
      { month: "2026-07", value: 736 },
      { month: "2026-08", value: 849 },
      { month: "2026-09", value: 981 },
      { month: "2026-10", value: 1075 },
      { month: "2026-11", value: 1280 },
    ],
  },

  history: [
    { id: "ref_01", referrer: "Chidi Okafor", invitee: "Ada Nwosu", invitedAt: "2026-11-14T10:00:00", channel: "link", status: "successful" },
    { id: "ref_02", referrer: "Lena Fischer", invitee: "Julia Braun", invitedAt: "2026-11-13T10:00:00", channel: "email", status: "successful" },
    { id: "ref_03", referrer: "Chidi Okafor", invitee: "Tunde Ajayi", invitedAt: "2026-11-12T10:00:00", channel: "whatsapp", status: "pending" },
    { id: "ref_04", referrer: "Sofia Liu", invitee: "Mei Chen", invitedAt: "2026-11-11T10:00:00", channel: "linkedin", status: "pending" },
  ],
};
