// Presentation config for the admin Documents page. Values come from
// useAdminDocuments; this file only decides how they are labelled, derived and styled.
import { TEMPLATES } from "../../../config/documentTemplates";
import { formatNumber, formatPercent, shareOf } from "../../../utils/format";

const NUMBER_WORDS = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten"];
const inWords = (n) => NUMBER_WORDS[n] ?? formatNumber(n);

// "Business plan" -> "Business Plan"; acronyms like "SOP" are kept.
const titleCase = (text) => text.replace(/\b\w/g, (c) => c.toUpperCase());

// Document types come from the app's template list, so admin stays in sync with it.
export const DOCUMENT_TYPE_LABELS = Object.fromEntries(TEMPLATES.map((t) => [t.id, titleCase(t.title)]));
export const documentTypeLabel = (type) => DOCUMENT_TYPE_LABELS[type] || type;
const TYPE_COUNT_WORD = inWords(TEMPLATES.length);

export const DOCUMENTS_COPY = {
  title: "Documents",
  subtitle: `Monitor all ${TYPE_COUNT_WORD} MVP document types and every generation outcome.`,
  growthTitle: "Document generation trends",
  trendTitle: "Document generation trend",
  trendCaptionPrefix: "Monthly successful generations",
  byTypeTitle: "Generation by document type",
  byTypeCaption: (days) => `Last ${days} days`,
  activityTitle: "Document activity",
  activitySearchPlaceholder: "Search documents...",
  activityAllStatuses: "All statuses",
  activityAllTypes: "All types",
  activityEmpty: "No documents match your filters.",
  activityColumns: { document: "Document / owner", type: "Type", status: "Status", generated: "Generated" },
};

const attempts = (s) => s.successful + s.failed;

// Each card reads the summary counts (and the selected range) and builds { value, delta, caption }.
export const DOCUMENT_METRIC_CARDS = [
  {
    key: "successful",
    label: "Successful generations",
    metric: (s, rangeDays) => ({ value: s.successful, delta: s.successfulDelta, caption: `last ${rangeDays} days` }),
  },
  {
    key: "failed",
    label: "Failed generations",
    metric: (s) => ({ value: s.failed, caption: `${formatPercent(shareOf(s.failed, attempts(s)))} of attempts` }),
  },
  {
    key: "attempts",
    label: "Generation attempts",
    metric: (s) => ({ value: attempts(s), caption: `All ${TYPE_COUNT_WORD} document types` }),
  },
  {
    key: "successRate",
    label: "Success rate",
    format: "rate",
    metric: (s) => ({
      value: shareOf(s.successful, attempts(s)),
      delta: s.successRateDeltaPts,
      caption: "vs prior period",
    }),
  },
];

// Type bars alternate: gradient, cyan.
const TYPE_BAR_CYCLE = ["bg-gradient-to-r from-accent-violet to-accent-cyan", "bg-accent-cyan"];
export const typeBarStyles = (count) => Array.from({ length: count }, (_, i) => TYPE_BAR_CYCLE[i % TYPE_BAR_CYCLE.length]);

export const DOCUMENT_SEARCH_FIELDS = ["title", "owner", "typeLabel"];

// Extra "All types ▾" dropdown in Document activity.
export const DOCUMENT_EXTRA_FILTERS = [
  { key: "type", allLabel: DOCUMENTS_COPY.activityAllTypes, labelFor: documentTypeLabel },
];

export const DOCUMENT_STATUS = {
  completed: { label: "Completed", className: "font-bold text-green-700" },
  generating: { label: "Generating", className: "font-bold text-amber-600" },
  failed: { label: "Failed", className: "font-bold text-red-600" },
};
