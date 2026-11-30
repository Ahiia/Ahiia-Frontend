// Presentation config for the admin Overview. Values come from useAdminOverview;
// this file only decides how they are labelled, ordered and styled.

export const OVERVIEW_COPY = {
  title: "Overview",
  subtitle: "Adoption, document generation and platform reliability at a glance.",
  subscriptionTitle: "Subscription breakdown",
  activityTitle: "Recent activities",
  activitySearchPlaceholder: "Search documents...",
  activityAllStatuses: "All Status",
  activityEmpty: "No activity matches your filters.",
  activityCount: (n) => `Showing ${n} recent record${n === 1 ? "" : "s"}`,
};

export const METRIC_CARDS = [
  { key: "totalUsers", label: "Total users" },
  { key: "activeUsers", label: "Active users" },
  { key: "newUsers", label: "New users" },
  { key: "premiumUsers", label: "Premium users" },
  { key: "freeUsers", label: "Free users" },
  { key: "subscribers", label: "Subscribers" },
  { key: "documentsGenerated", label: "Documents generated", emphasis: true },
  { key: "failedGenerations", label: "Failed generations" },
];

export const ACTIVITY_COLUMNS = [
  { key: "event", label: "User / event" },
  { key: "type", label: "Type" },
  { key: "status", label: "Status" },
  { key: "when", label: "When" },
];

export const ACTIVITY_STATUS = {
  completed: { label: "Completed", className: "text-green-700" },
  active: { label: "Active", className: "text-green-700" },
  pending: { label: "Pending", className: "text-amber-600" },
  failed: { label: "Failed", className: "text-red-600" },
};
