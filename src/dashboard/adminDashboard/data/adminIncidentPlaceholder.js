// Design-time stand-in for the admin incident detail endpoint.
// Combines the incident log row with the fields the detail page needs;
// delete this file once useAdminIncident consumes the real endpoint.
import { ADMIN_SYSTEM_HEALTH_PLACEHOLDER } from "./adminSystemHealthPlaceholder";

const incidentById = Object.fromEntries(ADMIN_SYSTEM_HEALTH_PLACEHOLDER.incidents.map((inc) => [inc.id, inc]));

const allOperational = [
  { key: "ai", label: "AI service", status: "operational" },
  { key: "platform", label: "Platform", status: "operational" },
  { key: "database", label: "Database", status: "operational" },
  { key: "documentExport", label: "Document export", status: "operational" },
];

const allDone = (titles) => titles.map((title) => ({ state: "done", title }));

const DETAILS = {
  "INC-1042": {
    affectedService: "AI service",
    summary: "AI provider timeout is affecting AI generation. Platform, database and document export remain operational.",
    linkedRequest: { id: "REQ-48212", context: "Pitch Deck" },
    impact: [
      { key: "ai", label: "AI service", status: "degraded", reason: "Provider timeout" },
      { key: "platform", label: "Platform", status: "operational" },
      { key: "database", label: "Database", status: "operational" },
      { key: "documentExport", label: "Document export", status: "operational" },
    ],
    timeline: [
      { kind: "event", event: "detected", title: "AI provider timeout recorded" },
      { kind: "linkedRequest" },
      { kind: "status", title: "AI service remains degraded" },
    ],
    timelineNote: "Recovery has not yet been confirmed.",
    checklist: [
      { state: "in_progress", title: "Investigate provider timeouts and AI generation failures" },
      { state: "pending_recovery", title: "Confirm a successful generation before restoring service status" },
      { state: "pending_resolution", title: "Resolve the incident after service checks pass" },
    ],
  },
  "INC-1041": {
    affectedService: "Platform API",
    summary: "API rate limiting slowed some requests. All services have recovered.",
    linkedRequest: { id: "REQ-48206", context: "AI edit" },
    impact: allOperational,
    timeline: [
      { kind: "event", event: "detected", title: "API rate limit recorded" },
      { kind: "linkedRequest" },
      { kind: "status", title: "Request rates back within limits" },
    ],
    timelineNote: "Resolved after traffic returned to normal.",
    checklist: allDone([
      "Identify the source of the request spike",
      "Confirm requests succeed within rate limits",
      "Resolve the incident after service checks pass",
    ]),
  },
  "INC-1040": {
    affectedService: "Document export",
    summary: "Document exports were queued longer than usual. Exports are processing normally.",
    linkedRequest: null,
    impact: allOperational,
    timeline: [
      { kind: "event", event: "detected", title: "Export queue delay recorded" },
      { kind: "status", title: "Export queue cleared" },
    ],
    timelineNote: "Resolved after the queue was cleared.",
    checklist: allDone([
      "Clear the export queue backlog",
      "Confirm a successful export",
      "Resolve the incident after service checks pass",
    ]),
  },
  "INC-1039": {
    affectedService: "AI service",
    summary: "Pitch Deck generations failed for a short period. AI generation has recovered.",
    linkedRequest: null,
    impact: allOperational,
    timeline: [
      { kind: "event", event: "detected", title: "Pitch Deck generation failures recorded" },
      { kind: "status", title: "Pitch Deck generation restored" },
    ],
    timelineNote: "Resolved after successful test generations.",
    checklist: allDone([
      "Investigate failed Pitch Deck generations",
      "Confirm a successful generation before restoring service status",
      "Resolve the incident after service checks pass",
    ]),
  },
};

export function getAdminIncidentPlaceholder(incidentId) {
  const incident = incidentById[incidentId];
  const detail = DETAILS[incidentId];
  if (!incident || !detail) return null;
  return {
    ...incident,
    ...detail,
    detectedAt: incident.occurredAt,
    timeline: detail.timeline.map((entry) =>
      entry.kind === "event"
        ? { ...entry, occurredAt: incident.occurredAt }
        : entry.kind === "status"
          ? { ...entry, status: incident.status }
          : entry
    ),
    period: ADMIN_SYSTEM_HEALTH_PLACEHOLDER.period,
  };
}
