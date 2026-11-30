// Design-time stand-in for GET /api/v1/admin/ai-usage.
// Shape mirrors what the UI expects; delete this file once useAdminAiUsage
// consumes the real endpoint.

const todayAt = (hours, minutes) => {
  const date = new Date();
  date.setHours(hours, minutes, 0, 0);
  return date.toISOString();
};

export const ADMIN_AI_USAGE_PLACEHOLDER = {
  period: { label: "Oct 18–Nov 16, 2026", sourceLabel: "Example data" },

  // Raw totals; card captions (success rate, etc.) are derived in the UI.
  summary: {
    requests: 81844,
    generations: 12322,
    edits: 69522,
    successful: 79962,
    failed: 1882,
    avgGenerationSeconds: 18.4,
    avgGenerationDeltaSeconds: -2.1,
  },

  requestVolume: {
    total: 81844,
    caption: "Requests · Jun–Nov 2026",
    series: [
      { month: "2026-06", value: 41200 },
      { month: "2026-07", value: 49300 },
      { month: "2026-08", value: 55200 },
      { month: "2026-09", value: 62400 },
      { month: "2026-10", value: 69183 },
      { month: "2026-11", value: 81844 },
    ],
  },

  // Share of generations per speed bucket, in percent.
  generationPerformance: {
    caption: "Last 30 days",
    segments: [
      { key: "under15s", label: "Under 15 seconds", value: 62 },
      { key: "15to30s", label: "15–30 seconds", value: 29 },
      { key: "over30s", label: "Over 30 seconds", value: 9 },
    ],
  },

  errorLogs: [
    { id: "REQ-48212", context: "Pitch Deck", error: "Provider timeout", status: "investigating", occurredAt: todayAt(8, 20) },
    { id: "REQ-48206", context: "AI edit", error: "Rate limited", status: "resolved", occurredAt: todayAt(8, 14) },
    { id: "REQ-48199", context: "Business Plan", error: "Invalid response", status: "resolved", occurredAt: todayAt(8, 3) },
    { id: "REQ-48183", context: "Contract", error: "Provider timeout", status: "resolved", occurredAt: todayAt(7, 52) },
  ],
};
