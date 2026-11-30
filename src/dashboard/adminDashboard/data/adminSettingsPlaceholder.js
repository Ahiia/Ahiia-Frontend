// Design-time stand-in for the admin's own settings.
// Shape mirrors what the Settings page expects; delete this file once
// useAdminSettings consumes the real endpoints.

export const ADMIN_SETTINGS_PLACEHOLDER = {
  period: { label: "Oct 18–Nov 16, 2026", sourceLabel: "Example data" },

  profile: {
    name: "Chidi Okafor",
    email: "chidi@solartech.ng",
    organization: "SolarTech Nigeria",
    role: "Super administrator",
  },

  notifications: [
    { key: "criticalIncidents", channels: ["email", "inApp"], enabled: true },
    { key: "failedDocuments", channels: ["inApp"], enabled: true },
    { key: "weeklyDigest", channels: ["email"], enabled: true },
  ],

  security: {
    twoFactorEnabled: true,
    passwordChangedAt: "2026-10-18",
    sessions: [
      { id: "ses_current", browser: "Chrome", os: "macOS", location: "Lagos, Nigeria", current: true, lastActiveAt: new Date().toISOString() },
    ],
  },

  preferences: { timeZone: "Africa/Lagos", language: "en" },
};
