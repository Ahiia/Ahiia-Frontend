// Presentation config for the admin System Health page. Values come from
// useAdminSystemHealth; this file only decides how they are labelled, derived and styled.
import { formatPercent, formatUptime, shareOf } from "../../../utils/format";

export const SYSTEM_HEALTH_COPY = {
  title: "System Health",
  subtitle: "Live service visibility, reliability trends and actionable incident logs.",
  uptimeTitle: "Platform uptime",
  uptimeAction: "Details",
  uptimeTrendTitle: "Platform availability",
  uptimeTrendCaptionPrefix: "Monthly availability",
  servicesTitle: "Service status",
  servicesCaption: (days) => `Last ${days} days`,
  logsTitle: "System error logs",
  logsSearchPlaceholder: "Search activity...",
  logsAllStatuses: "All statuses",
  logsEmpty: "No incidents match your filters.",
  logsColumns: { incident: "Incident / service", severity: "Severity", status: "Status", time: "Time" },
};

// Each card reads the summary figures (and the selected range) and builds { value, caption }.
export const SYSTEM_METRIC_CARDS = [
  {
    key: "uptime",
    label: "Platform uptime",
    format: "uptime",
    metric: (s, rangeDays) => ({ value: s.uptimePercent, caption: `Last ${rangeDays} days` }),
  },
  {
    key: "apiErrors",
    label: "API errors",
    metric: (s) => ({
      value: s.apiErrors,
      caption: `${formatUptime(shareOf(s.apiErrors, s.aiRequests))} of AI requests`,
    }),
  },
  {
    key: "failedDocuments",
    label: "Failed documents",
    metric: (s) => ({
      value: s.failedDocuments,
      caption: `${formatPercent(shareOf(s.failedDocuments, s.documentAttempts))} failure rate`,
    }),
  },
  {
    key: "latency",
    label: "API latency · p95",
    format: "ms",
    metric: (s) => ({
      value: s.latencyP95Ms,
      caption:
        s.latencyP95Ms <= s.latencyTargetMs
          ? `Within ${s.latencyTargetMs}ms target`
          : `Above ${s.latencyTargetMs}ms target`,
    }),
  },
];

export const SERVICE_STATUS = {
  operational: "Operational",
  degraded: "Degraded",
  outage: "Outage",
  maintenance: "Maintenance",
};

// Bars alternate: violet→blue gradient, then cyan.
export const SERVICE_BAR_STYLES = [
  "bg-gradient-to-r from-accent-violet to-blue-500",
  "bg-accent-cyan",
];

export const INCIDENT_SEARCH_FIELDS = ["id", "title", "severity"];

export const INCIDENT_SEVERITY_LABEL = {
  critical: "Critical",
  high: "High",
  medium: "Medium",
  low: "Low",
};

export const INCIDENT_STATUS = {
  investigating: { label: "Investigating", className: "font-bold text-red-600" },
  monitoring: { label: "Monitoring", className: "font-bold text-amber-600" },
  resolved: { label: "Resolved", className: "text-slate-700" },
};

// "High" -> "High severity" (banners, related-incident lines).
export const severityHeadline = (severity) =>
  `${INCIDENT_SEVERITY_LABEL[severity] || severity} severity`;

export const incidentStatusLabel = (status) => INCIDENT_STATUS[status]?.label || status;

export const SYSTEM_HEALTH_PATH_SEGMENT = "system-health";

// ---- Incident detail page ----

export const INCIDENT_DETAIL_COPY = {
  viewService: "View service",
  overviewTitle: "Incident overview",
  impactTitle: "Service impact",
  timelineTitle: "Incident timeline",
  checklistTitle: "Response checklist",
  currentStatus: "Current status",
  linkedFailure: "Linked failure",
  none: "None",
  notFoundTitle: "Incident not found",
  notFoundBody: "This incident may have been removed from the error log.",
  backToHealth: "Back to System Health",
  overviewFields: {
    id: "Incident ID",
    service: "Affected service",
    detected: "Detected",
    severity: "Severity",
    status: "Status",
    linkedRequest: "Linked request",
  },
};

export const INCIDENT_TIMELINE_EVENT = { detected: "Detected", mitigated: "Mitigated", resolved: "Resolved" };

export const CHECKLIST_STATE = {
  in_progress: "In progress",
  pending_recovery: "Pending recovery",
  pending_resolution: "Pending resolution",
  done: "Done",
};
