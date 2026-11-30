// Design-time stand-in for the admin subscriptions endpoint.
// Shape mirrors what the Subscriptions page expects; delete this file once
// useAdminSubscriptions consumes the real endpoint.

export const ADMIN_SUBSCRIPTIONS_PLACEHOLDER = {
  period: { label: "Oct 18–Nov 16, 2026", sourceLabel: "Example data" },

  // Raw counts; shares, captions and analytics bars are derived in the UI.
  summary: {
    freeAccounts: 14586,
    premiumAccounts: 3840,
    activeSubscriptions: 3624,
    expiredSubscriptions: 216,
    renewalRate: 94.4, // percent of due Premium subscriptions that renewed
  },

  growth: {
    total: 3624,
    caption: "Active paid accounts · Jun–Nov 2026",
    series: [
      { month: "2026-06", value: 2419 },
      { month: "2026-07", value: 2688 },
      { month: "2026-08", value: 2903 },
      { month: "2026-09", value: 3118 },
      { month: "2026-10", value: 3387 },
      { month: "2026-11", value: 3624 },
    ],
  },

  // `userId` links to the admin user record when the account exists there;
  // `email` is the account owner contact.
  activity: [
    { id: "sub_01", userId: "usr_01", account: "Lena Fischer", email: "lena@northwind-studio.com", plan: "premium", renewsAt: "2026-12-03T10:00:00", status: "active" },
    { id: "sub_02", account: "Chidi Okafor", email: "chidi@solartech.ng", plan: "premium", renewsAt: "2026-12-08T10:00:00", status: "active" },
    { id: "sub_03", userId: "usr_02", account: "Marcus Bell", email: "marcus.bell@helixlogistics.co", plan: "premium", renewsAt: "2026-11-02T10:00:00", status: "expired" },
    { id: "sub_04", account: "Sofia Liu", email: "sofia@liuandpartners.co", plan: "free", renewsAt: null, status: "active" },
  ],
};
