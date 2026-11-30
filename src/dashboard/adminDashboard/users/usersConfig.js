// Presentation config for the admin Users page. Values come from useAdminUsers;
// this file only decides how they are labelled, ordered and styled.

export const USERS_COPY = {
  title: "Users",
  subtitle: "Find accounts, review activity and manage access with confidence.",
  distributionTitle: "Account distribution",
  neverActive: "Never",
  empty: "No users to show.",
  openUser: (name) => `Open ${name}`,
  previousPage: "Previous page",
  nextPage: "Next page",
  range: (start, end, total) => `${start}–${end} of ${total} users`,
};

export const USERS_PAGE_SIZE = 8;

export const USER_METRIC_CARDS = [
  { key: "totalUsers", label: "Total users" },
  { key: "activeUsers", label: "Active users" },
  { key: "newUsers", label: "New users" },
  { key: "premiumUsers", label: "Premium users" },
];

export const USER_TABLE_COLUMNS = [
  { key: "user", label: "User", align: "left" },
  { key: "registered", label: "Registered" },
  { key: "status", label: "Status" },
  { key: "lastActive", label: "Last active" },
  { key: "documents", label: "Documents" },
  { key: "onboarding", label: "Onboarding" },
  { key: "open", label: "Open" },
];

export const USER_STATUS = {
  active: { label: "Active", pill: "bg-green-50 text-green-700", dot: "bg-green-700" },
  inactive: { label: "Inactive", pill: "bg-indigo-50 text-indigo-600", dot: "bg-indigo-600" },
  suspended: { label: "Suspended", pill: "bg-amber-50 text-amber-700", dot: "bg-amber-600" },
};

// Fully onboarded users get green, partial progress violet.
export const ONBOARDING_BAR = { complete: "bg-emerald-700", partial: "bg-accent-violet" };

// ---- User detail drawer ----

export const USER_DETAIL_COPY = {
  close: "Close",
  notFoundTitle: "User not found",
  notFoundBody: "This account may have been deleted or the link is incorrect.",
  fields: { company: "Company", region: "Region", registered: "Registered", lastActive: "Last active" },
  activityTitle: "Activity",
  onboardingTitle: "Onboarding",
  recentDocumentsTitle: "Recent documents",
  recentDocumentsPrivacy: "Contents hidden · metadata only",
  noDocuments: "No documents yet.",
  suspend: "Suspend account",
  reactivate: "Reactivate account",
  delete: "Delete account",
  deleteConfirm: "Delete this account permanently?",
  deleteConfirmAction: "Delete",
  cancel: "Cancel",
  suspended: (name) => `${name}'s account was suspended`,
  reactivated: (name) => `${name}'s account was reactivated`,
  deleted: (name) => `${name}'s account was deleted`,
  actionFailed: "Something went wrong. Please try again.",
};

export const USER_ACTIVITY_STATS = [
  { key: "documents", label: "Documents" },
  { key: "aiEdits", label: "AI edits" },
  { key: "exports", label: "Exports" },
];

export const ONBOARDING_STEP_LABELS = {
  verifiedEmail: "Verified email",
  completedProfile: "Completed profile",
  choseTemplate: "Chose a template",
  generatedFirstDocument: "Generated first document",
  exportedDocument: "Exported a document",
};

export const DOCUMENT_STATUS = {
  completed: { label: "Completed", pill: "bg-green-50 text-green-700", dot: "bg-green-700" },
  failed: { label: "Failed", pill: "bg-red-50 text-red-600", dot: "bg-red-600" },
  generating: { label: "Generating", pill: "bg-amber-50 text-amber-700", dot: "bg-amber-600" },
  draft: { label: "Draft", pill: "bg-slate-100 text-slate-600", dot: "bg-slate-500" },
};
