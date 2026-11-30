// Design-time stand-ins for the admin Users API. Shapes mirror what the UI
// expects; delete this file once useAdminUsers consumes the real endpoints.

const daysAgoAt = (days, hours, minutes) => {
  const date = new Date();
  date.setDate(date.getDate() - days);
  date.setHours(hours, minutes, 0, 0);
  return date.toISOString();
};

// Stats block for the top of the page (cards, growth chart, distribution).
export const ADMIN_USER_STATS_PLACEHOLDER = {
  period: { label: "Oct 18–Nov 16, 2026" },

  metrics: {
    totalUsers: { value: 18426, delta: 6.8, caption: "all time" },
    activeUsers: { value: 6184, caption: "Monthly active accounts" },
    newUsers: { value: 2019, caption: "Registered in 30 days" },
    premiumUsers: { value: 3840, caption: "20.8% of all accounts" },
  },

  userGrowth: {
    total: 2019,
    caption: "Registrations · Jun–Nov 2026",
    series: [
      { month: "2026-06", value: 1150 },
      { month: "2026-07", value: 1300 },
      { month: "2026-08", value: 1470 },
      { month: "2026-09", value: 1630 },
      { month: "2026-10", value: 1800 },
      { month: "2026-11", value: 2019 },
    ],
  },

  accountDistribution: {
    caption: "Last 30 days",
    segments: [
      { key: "active", label: "Active", value: 17540 },
      { key: "inactive", label: "Inactive", value: 742 },
      { key: "suspended", label: "Suspended", value: 144 },
    ],
  },
};

// Full user list; the hook pages through it the way the API will.
export const ADMIN_USERS_PLACEHOLDER = [
  { id: "usr_01", name: "Lena Fischer", email: "lena@northwind-studio.com", registeredAt: "2026-09-03T10:00:00Z", status: "active", lastActiveAt: daysAgoAt(0, 16, 42), documents: 23, onboarding: 100 },
  { id: "usr_02", name: "Marcus Bell", email: "marcus.bell@helixlogistics.co", registeredAt: "2026-10-09T10:00:00Z", status: "active", lastActiveAt: daysAgoAt(0, 15, 10), documents: 3, onboarding: 80 },
  { id: "usr_03", name: "Priya Raman", email: "priya@kitebridge.io", registeredAt: "2026-08-21T10:00:00Z", status: "active", lastActiveAt: daysAgoAt(0, 14, 55), documents: 41, onboarding: 100 },
  { id: "usr_04", name: "Tomás Herrera", email: "tomas@solanafoods.mx", registeredAt: "2026-10-11T10:00:00Z", status: "inactive", lastActiveAt: null, documents: 0, onboarding: 0 },
  { id: "usr_05", name: "Aisha Bello", email: "aisha.bello@meridianhr.com", registeredAt: "2026-07-14T10:00:00Z", status: "active", lastActiveAt: daysAgoAt(1, 17, 30), documents: 17, onboarding: 100 },
  { id: "usr_06", name: "Daniel Okoye", email: "dan@ferrocap.vc", registeredAt: "2026-09-27T10:00:00Z", status: "suspended", lastActiveAt: "2026-10-02T10:04:00", documents: 9, onboarding: 80 },
  { id: "usr_07", name: "Sofia Marino", email: "sofia@luce-interiors.it", registeredAt: "2026-10-05T10:00:00Z", status: "active", lastActiveAt: daysAgoAt(0, 11, 20), documents: 5, onboarding: 80 },
  { id: "usr_08", name: "James Whitfield", email: "j.whitfield@castlerockbuild.com", registeredAt: "2026-06-02T10:00:00Z", status: "active", lastActiveAt: "2026-10-10T13:47:00", documents: 28, onboarding: 100 },
  { id: "usr_09", name: "Ngozi Eze", email: "ngozi@brightpathedu.ng", registeredAt: "2026-08-02T10:00:00Z", status: "active", lastActiveAt: daysAgoAt(0, 9, 5), documents: 12, onboarding: 100 },
  { id: "usr_10", name: "Kenji Tanaka", email: "kenji@aozoratech.jp", registeredAt: "2026-10-28T10:00:00Z", status: "active", lastActiveAt: daysAgoAt(2, 18, 12), documents: 2, onboarding: 60 },
  { id: "usr_11", name: "Fatima Sule", email: "fatima@greenfieldagro.ng", registeredAt: "2026-11-04T10:00:00Z", status: "inactive", lastActiveAt: null, documents: 0, onboarding: 20 },
  { id: "usr_12", name: "Oliver Grant", email: "oliver@grantandco.uk", registeredAt: "2026-07-30T10:00:00Z", status: "active", lastActiveAt: daysAgoAt(1, 8, 44), documents: 19, onboarding: 100 },
  { id: "usr_13", name: "Amara Nwosu", email: "amara@lagoscraft.co", registeredAt: "2026-09-15T10:00:00Z", status: "suspended", lastActiveAt: "2026-10-21T16:30:00", documents: 6, onboarding: 80 },
  { id: "usr_14", name: "Lucas Silva", email: "lucas@portoverde.br", registeredAt: "2026-11-10T10:00:00Z", status: "active", lastActiveAt: daysAgoAt(0, 7, 58), documents: 1, onboarding: 40 },
];
