// Design-time stand-in for GET /api/v1/admin/system-health.
// Shape mirrors what the System Health page expects; delete this file once
// useAdminSystemHealth consumes the real endpoint.

const todayAt = (hours, minutes) => {
  const date = new Date();
  date.setHours(hours, minutes, 0, 0);
  return date.toISOString();
};

export const ADMIN_SYSTEM_HEALTH_PLACEHOLDER = {
  period: { label: "Oct 18–Nov 16, 2026", sourceLabel: "Example data" },

  // Raw figures; card captions (error share, failure rate, target check) are derived in the UI.
  summary: {
    uptimePercent: 99.98,
    apiErrors: 148,
    aiRequests: 81844,
    failedDocuments: 395,
    documentAttempts: 12717,
    latencyP95Ms: 420,
    latencyTargetMs: 500,
  },

  uptime: {
    current: 99.98,
    caption: "Availability % · Jun–Nov 2026",
    series: [
      { month: "2026-06", value: 99.95 },
      { month: "2026-07", value: 99.97 },
      { month: "2026-08", value: 99.96 },
      { month: "2026-09", value: 99.99 },
      { month: "2026-10", value: 99.97 },
      { month: "2026-11", value: 99.98 },
    ],
  },

  // `health` is a 0–100 score that sets the bar length.
  services: [
    { key: "platform", label: "Platform", status: "operational", health: 100 },
    { key: "ai", label: "AI service", status: "degraded", health: 72 },
    { key: "database", label: "Database", status: "operational", health: 100 },
    { key: "documentExport", label: "Document export", status: "operational", health: 100 },
  ],

  incidents: [
    { id: "INC-1042", title: "AI provider timeout", severity: "high", status: "investigating", occurredAt: todayAt(8, 20) },
    { id: "INC-1041", title: "API rate limit", severity: "medium", status: "resolved", occurredAt: todayAt(8, 14) },
    { id: "INC-1040", title: "Export queue", severity: "low", status: "resolved", occurredAt: todayAt(7, 42) },
    { id: "INC-1039", title: "Failed Pitch Deck", severity: "high", status: "resolved", occurredAt: todayAt(7, 20) },
  ],
};
