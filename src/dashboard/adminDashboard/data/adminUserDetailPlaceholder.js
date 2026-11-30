// Design-time stand-in for GET /api/v1/admin/users/:id.
// Combines the list record with the extra fields the detail drawer needs;
// delete this file once useAdminUserDetail consumes the real endpoint.
import { ADMIN_USERS_PLACEHOLDER } from "./adminUsersPlaceholder";

const ONBOARDING_STEP_KEYS = [
  "verifiedEmail",
  "completedProfile",
  "choseTemplate",
  "generatedFirstDocument",
  "exportedDocument",
];

const DETAIL_EXTRAS = {
  usr_01: {
    company: "Northwind Studio", region: "Germany", aiEdits: 184, exports: 17,
    recentDocuments: [
      { id: "DOC-48213", title: "Business Proposal", createdAt: "2026-10-11T09:00:00Z", status: "completed" },
      { id: "DOC-48202", title: "Marketing Plan", createdAt: "2026-10-05T09:00:00Z", status: "failed" },
    ],
  },
  usr_02: {
    company: "Helix Logistics", region: "United Kingdom", aiEdits: 22, exports: 2,
    recentDocuments: [{ id: "DOC-48190", title: "Business Plan", createdAt: "2026-10-18T09:00:00Z", status: "completed" }],
  },
  usr_03: {
    company: "Kitebridge", region: "India", aiEdits: 296, exports: 33,
    recentDocuments: [
      { id: "DOC-48231", title: "Pitch Deck", createdAt: "2026-11-14T09:00:00Z", status: "completed" },
      { id: "DOC-48226", title: "SOP", createdAt: "2026-11-09T09:00:00Z", status: "completed" },
    ],
  },
  usr_04: { company: "Solana Foods", region: "Mexico", aiEdits: 0, exports: 0, recentDocuments: [] },
  usr_05: {
    company: "Meridian HR", region: "Nigeria", aiEdits: 131, exports: 14,
    recentDocuments: [{ id: "DOC-48219", title: "Contract", createdAt: "2026-11-12T09:00:00Z", status: "completed" }],
  },
  usr_06: {
    company: "Ferrocap Ventures", region: "Nigeria", aiEdits: 58, exports: 4,
    recentDocuments: [{ id: "DOC-48140", title: "Pitch Deck", createdAt: "2026-10-01T09:00:00Z", status: "failed" }],
  },
  usr_07: {
    company: "Luce Interiors", region: "Italy", aiEdits: 37, exports: 3,
    recentDocuments: [{ id: "DOC-48207", title: "Marketing Plan", createdAt: "2026-11-02T09:00:00Z", status: "completed" }],
  },
  usr_08: {
    company: "Castlerock Build", region: "United States", aiEdits: 210, exports: 25,
    recentDocuments: [{ id: "DOC-48166", title: "Business Proposal", createdAt: "2026-10-10T09:00:00Z", status: "completed" }],
  },
  usr_09: {
    company: "Brightpath Education", region: "Nigeria", aiEdits: 88, exports: 10,
    recentDocuments: [{ id: "DOC-48236", title: "Business Plan", createdAt: "2026-11-15T09:00:00Z", status: "completed" }],
  },
  usr_10: {
    company: "Aozora Tech", region: "Japan", aiEdits: 9, exports: 0,
    recentDocuments: [{ id: "DOC-48221", title: "SOP", createdAt: "2026-11-01T09:00:00Z", status: "failed" }],
  },
  usr_11: { company: "Greenfield Agro", region: "Nigeria", aiEdits: 0, exports: 0, recentDocuments: [] },
  usr_12: {
    company: "Grant & Co", region: "United Kingdom", aiEdits: 142, exports: 16,
    recentDocuments: [{ id: "DOC-48233", title: "Contract", createdAt: "2026-11-13T09:00:00Z", status: "completed" }],
  },
  usr_13: {
    company: "Lagos Craft", region: "Nigeria", aiEdits: 41, exports: 3,
    recentDocuments: [{ id: "DOC-48172", title: "Marketing Plan", createdAt: "2026-10-20T09:00:00Z", status: "completed" }],
  },
  usr_14: { company: "Porto Verde", region: "Brazil", aiEdits: 4, exports: 0, recentDocuments: [] },
};

export function getAdminUserDetailPlaceholder(userId) {
  const user = ADMIN_USERS_PLACEHOLDER.find((u) => u.id === userId);
  if (!user) return null;
  const { aiEdits, exports, ...extras } = DETAIL_EXTRAS[userId] || {};
  const completedSteps = Math.round((user.onboarding / 100) * ONBOARDING_STEP_KEYS.length);

  return {
    ...user,
    ...extras,
    activity: { documents: user.documents, aiEdits: aiEdits ?? 0, exports: exports ?? 0 },
    onboardingSteps: ONBOARDING_STEP_KEYS.map((key, i) => ({ key, completed: i < completedSteps })),
  };
}
