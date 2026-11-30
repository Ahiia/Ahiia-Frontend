// Presentation config for the admin AI Usage page. Values come from
// useAdminAiUsage; this file only decides how they are labelled, derived and styled.
import { formatNumber, formatPercent, shareOf } from "../../../utils/format";

export const AI_USAGE_COPY = {
  title: "AI Usage",
  subtitle: "Track AI demand, generation speed and errors across the platform.",
  volumeTitle: "AI request volume",
  trendTitle: "AI request trend",
  trendCaptionPrefix: "Monthly requests",
  performanceTitle: "Generation performance",
  logsTitle: "AI error logs",
  logsSearchPlaceholder: "Search activity...",
  logsAllStatuses: "All statuses",
  logsEmpty: "No errors match your filters.",
  logsColumns: { request: "Request / context", error: "Error", status: "Status", time: "Time" },
};

// Each card reads the summary totals and builds { value, delta, caption }.
export const AI_METRIC_CARDS = [
  {
    key: "requests",
    label: "AI requests",
    metric: (s) => ({
      value: s.requests,
      caption: `${formatNumber(s.generations)} generations + ${formatNumber(s.edits)} edits`,
    }),
  },
  {
    key: "successful",
    label: "Successful requests",
    metric: (s) => ({
      value: s.successful,
      caption: `${formatPercent(shareOf(s.successful, s.requests))} success rate`,
    }),
  },
  {
    key: "failed",
    label: "Failed requests",
    metric: (s) => ({
      value: s.failed,
      caption: `${formatPercent(shareOf(s.failed, s.requests))} failure rate`,
    }),
  },
  {
    key: "avgGenerationTime",
    label: "Avg. generation time",
    format: "seconds",
    metric: (s) => ({
      value: s.avgGenerationSeconds,
      delta: s.avgGenerationDeltaSeconds,
      caption: "vs prior period",
    }),
  },
];


export const AI_LOG_SEARCH_FIELDS = ["id", "context", "error"];

export const AI_LOG_STATUS = {
  investigating: { label: "Investigating", className: "font-bold text-red-600" },
  open: { label: "Open", className: "font-bold text-amber-600" },
  resolved: { label: "Resolved", className: "text-slate-700" },
};

// ---- AI request detail page ----

export const AI_REQUEST_COPY = {
  breadcrumbDetails: "Request details",
  retry: "Retry request",
  retrying: "Retrying...",
  retryQueued: (id) => `Retry queued for ${id}`,
  actionFailed: "Something went wrong. Please try again.",
  overviewTitle: "Request overview",
  failureTitle: "Failure context",
  timelineTitle: "Request timeline",
  incidentTitle: "Related incident",
  currentStatus: "Current status",
  noOutput: "No generated output",
  noIncident: "None",
  notFoundTitle: "Request not found",
  notFoundBody: "This request may have been removed from the error log.",
  backToLogs: "Back to AI Usage",
  overviewFields: {
    id: "Request ID",
    context: "Document context",
    recorded: "Recorded",
    status: "Status",
    service: "Service",
    incident: "Related incident",
  },
  failureFields: {
    error: "Error",
    operation: "Operation context",
    output: "Output",
    recovery: "Recovery",
  },
};

export const TIMELINE_OUTCOME = { failed: "Failed", succeeded: "Succeeded", retried: "Retried" };

