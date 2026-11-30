import { Link, useParams } from "react-router-dom";
import { AUTH_ROUTES } from "../../../config/adminAuth";
import { useAdminIncident } from "../../../hooks/useAdminSystemHealth";
import { formatActivityTime, joinParts } from "../../../utils/format";
import AdminPageHeader from "../components/AdminPageHeader";
import AdminDataFooter from "../components/AdminDataFooter";
import {
  DetailCard,
  DetailNotFound,
  ExportLogButton,
  LabeledValue,
  primaryActionClass,
  StatusBanner,
} from "../components/DetailBlocks";
import {
  CHECKLIST_STATE,
  INCIDENT_DETAIL_COPY as copy,
  INCIDENT_SEVERITY_LABEL,
  INCIDENT_TIMELINE_EVENT,
  incidentStatusLabel,
  SERVICE_STATUS,
  severityHeadline,
  SYSTEM_HEALTH_COPY,
  SYSTEM_HEALTH_PATH_SEGMENT,
} from "./systemHealthConfig";

const SYSTEM_HEALTH_PATH = `${AUTH_ROUTES.ADMIN_DASHBOARD}/${SYSTEM_HEALTH_PATH_SEGMENT}`;
const requestPath = (id) => `${AUTH_ROUTES.ADMIN_DASHBOARD}/ai-usage/${encodeURIComponent(id)}`;

const RequestLink = ({ request }) => (
  <Link to={requestPath(request.id)} className="hover:underline">
    {joinParts(request.id, request.context)}
  </Link>
);

// Timeline entry -> { meta, title } lines.
function timelineLines(entry, incident) {
  if (entry.kind === "event") {
    return {
      meta: joinParts(formatActivityTime(entry.occurredAt), INCIDENT_TIMELINE_EVENT[entry.event] || entry.event),
      title: entry.title,
    };
  }
  if (entry.kind === "linkedRequest") {
    return incident.linkedRequest
      ? { meta: copy.linkedFailure, title: <RequestLink request={incident.linkedRequest} /> }
      : null;
  }
  return { meta: joinParts(copy.currentStatus, incidentStatusLabel(entry.status)), title: entry.title };
}

const IncidentDetail = () => {
  const { incidentId } = useParams();
  const { data: incident } = useAdminIncident(incidentId);

  if (!incident) {
    return (
      <DetailNotFound
        title={copy.notFoundTitle}
        body={copy.notFoundBody}
        backTo={SYSTEM_HEALTH_PATH}
        backLabel={copy.backToHealth}
      />
    );
  }

  const timeline = (incident.timeline ?? [])
    .map((entry, i) => ({ key: `${entry.kind}-${i}`, ...timelineLines(entry, incident) }))
    .filter((line) => line.meta);

  return (
    <div className="space-y-6">
      <AdminPageHeader
        title={incident.id}
        subtitle={
          <>
            <Link to={SYSTEM_HEALTH_PATH} className="hover:underline">
              {SYSTEM_HEALTH_COPY.title}
            </Link>
            {" / "}
            {incident.title}
          </>
        }
      >
        <div className="flex items-center gap-2">
          <ExportLogButton record={incident} />
          <Link
            to={SYSTEM_HEALTH_PATH}
            state={{ focus: "services", preserveScroll: true }}
            className={primaryActionClass}
          >
            {copy.viewService}
          </Link>
        </div>
      </AdminPageHeader>

      <StatusBanner
        status={incident.status}
        title={joinParts(severityHeadline(incident.severity), incidentStatusLabel(incident.status))}
      >
        {incident.summary}
      </StatusBanner>

      <DetailCard title={copy.overviewTitle}>
        <dl className="mt-3 grid grid-cols-1 gap-x-6 gap-y-4 sm:grid-cols-2 lg:grid-cols-3">
          <LabeledValue label={copy.overviewFields.id} value={incident.id} />
          <LabeledValue label={copy.overviewFields.service} value={incident.affectedService} />
          <LabeledValue label={copy.overviewFields.detected} value={formatActivityTime(incident.detectedAt)} />
          <LabeledValue
            label={copy.overviewFields.severity}
            value={INCIDENT_SEVERITY_LABEL[incident.severity] || incident.severity}
          />
          <LabeledValue label={copy.overviewFields.status} value={incidentStatusLabel(incident.status)} />
          <LabeledValue
            label={copy.overviewFields.linkedRequest}
            value={incident.linkedRequest ? <RequestLink request={incident.linkedRequest} /> : copy.none}
          />
        </dl>
      </DetailCard>

      <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-2">
        <DetailCard title={copy.impactTitle}>
          <dl className="mt-3 space-y-4">
            {(incident.impact ?? []).map((service) => (
              <LabeledValue
                key={service.key}
                label={service.label}
                value={joinParts(SERVICE_STATUS[service.status] || service.status, service.reason)}
              />
            ))}
          </dl>
        </DetailCard>

        <DetailCard title={copy.timelineTitle}>
          <ol className="mt-3 space-y-4">
            {timeline.map((line) => (
              <li key={line.key}>
                <p className="text-[13px] text-slate-600">{line.meta}</p>
                <p className="mt-2 text-[15px] font-bold text-slate-900">{line.title}</p>
              </li>
            ))}
          </ol>
          {incident.timelineNote && <p className="mt-4 text-[13px] text-slate-600">{incident.timelineNote}</p>}
        </DetailCard>
      </div>

      <DetailCard title={copy.checklistTitle}>
        <ol className="mt-3 space-y-4">
          {(incident.checklist ?? []).map((item) => (
            <li key={item.title}>
              <p className="text-[13px] text-slate-600">{CHECKLIST_STATE[item.state] || item.state}</p>
              <p className="mt-2 text-[15px] font-bold text-slate-900">{item.title}</p>
            </li>
          ))}
        </ol>
      </DetailCard>

      <AdminDataFooter period={incident.period} />
    </div>
  );
};

export default IncidentDetail;
