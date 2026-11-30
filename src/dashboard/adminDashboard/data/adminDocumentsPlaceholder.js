// Design-time stand-in for GET /api/v1/admin/documents (+ stats).
// Shape mirrors what the Documents page expects; delete this file once
// useAdminDocuments consumes the real endpoint. `type` values are the
// template ids from src/config/documentTemplates.js.

const todayAt = (hours, minutes) => {
  const date = new Date();
  date.setHours(hours, minutes, 0, 0);
  return date.toISOString();
};

export const ADMIN_DOCUMENTS_PLACEHOLDER = {
  period: { label: "Oct 18–Nov 16, 2026", sourceLabel: "Example data" },

  // Raw counts; attempts, rates and captions are derived in the UI.
  summary: {
    successful: 12322,
    successfulDelta: 11.6, // % change vs prior period
    failed: 395,
    successRateDeltaPts: 0.4, // percentage-point change vs prior period
  },

  growth: {
    total: 12322,
    caption: "Successful generations · Jun–Nov 2026",
    series: [
      { month: "2026-06", value: 7860 },
      { month: "2026-07", value: 8500 },
      { month: "2026-08", value: 9139 },
      { month: "2026-09", value: 10236 },
      { month: "2026-10", value: 11059 },
      { month: "2026-11", value: 12322 },
    ],
  },

  // Successful generations per document type in the selected range.
  byType: [
    { type: "business-proposal", value: 3512 },
    { type: "business-plan", value: 2698 },
    { type: "contract", value: 2105 },
    { type: "sop", value: 1544 },
    { type: "marketing-plan", value: 1402 },
    { type: "pitch-deck", value: 1061 },
  ],

  activity: [
    { id: "doc_01", title: "Solar expansion", owner: "Chidi Okafor", type: "business-proposal", status: "completed", generatedAt: todayAt(8, 42) },
    { id: "doc_02", title: "Northwind growth", owner: "Lena Fischer", type: "business-plan", status: "completed", generatedAt: todayAt(8, 38) },
    { id: "doc_03", title: "Supplier agreement", owner: "Sofia Liu", type: "contract", status: "completed", generatedAt: todayAt(8, 31) },
    { id: "doc_04", title: "Client onboarding", owner: "Ravi Menon", type: "sop", status: "completed", generatedAt: todayAt(8, 28) },
    { id: "doc_05", title: "Q4 acquisition", owner: "Lena Fischer", type: "marketing-plan", status: "completed", generatedAt: todayAt(8, 24) },
    { id: "doc_06", title: "Seed round", owner: "Ravi Menon", type: "pitch-deck", status: "failed", generatedAt: todayAt(8, 20) },
  ],
};
