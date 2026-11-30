// Design-time stand-in for GET /api/v1/admin/overview.
// Shape mirrors what the UI expects from the API; delete this file once
// useAdminOverview consumes the real endpoint.

const todayAt = (hours, minutes) => {
  const date = new Date();
  date.setHours(hours, minutes, 0, 0);
  return date.toISOString();
};

// Shown in the admin shell during design preview when no one is signed in.
export const ADMIN_PREVIEW_USER = { name: "Chidi Okafor", title: "Super administrator" };

export const ADMIN_OVERVIEW_PLACEHOLDER = {
  period: { label: "Oct 18–Nov 16, 2026" },

  metrics: {
    totalUsers: { value: 18426, delta: 6.8, caption: "all time" },
    activeUsers: { value: 6184, delta: 9.1, caption: "monthly active" },
    newUsers: { value: 2019, delta: 14.2, caption: "this month" },
    premiumUsers: { value: 3840, caption: "20.8% of all users" },
    freeUsers: { value: 14586, caption: "79.2% of all users" },
    subscribers: { value: 3624, caption: "Active paid subscriptions" },
    documentsGenerated: { value: 12322, delta: 11.6, caption: "successful" },
    failedGenerations: { value: 395, caption: "3.1% of 12,717 attempts" },
  },

  userGrowth: {
    total: 2019,
    caption: "New users · Jun–Nov 2026",
    series: [
      { month: "2026-06", value: 1150 },
      { month: "2026-07", value: 1300 },
      { month: "2026-08", value: 1470 },
      { month: "2026-09", value: 1630 },
      { month: "2026-10", value: 1800 },
      { month: "2026-11", value: 2019 },
    ],
  },

  subscriptionBreakdown: {
    caption: "Last 30 days",
    segments: [
      { key: "free", label: "Free", value: 14586 },
      { key: "premiumActive", label: "Premium · active", value: 3624 },
      { key: "premiumExpired", label: "Premium · expired", value: 216 },
    ],
  },

  recentActivity: [
    { id: "act_1", user: "Lena Fischer", event: "Proposal created", type: "Business Proposal", status: "completed", occurredAt: todayAt(8, 42) },
    { id: "act_2", user: "Chidi Okafor", event: "Plan upgraded", type: "Premium", status: "active", occurredAt: todayAt(8, 31) },
    { id: "act_3", user: "Ravi Menon", event: "Generation failed", type: "Pitch Deck", status: "failed", occurredAt: todayAt(8, 20) },
    { id: "act_4", user: "Sofia Liu", event: "Account created", type: "Free", status: "active", occurredAt: todayAt(8, 12) },
  ],
};
