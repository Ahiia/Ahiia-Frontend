import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { toast } from "react-toastify";
import { AUTH_ROUTES } from "../../../config/adminAuth";
import { useAdminAiRequest, useAdminAiRequestActions } from "../../../hooks/useAdminAiUsage";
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
  incidentStatusLabel,
  severityHeadline,
  SYSTEM_HEALTH_PATH_SEGMENT,
} from "../systemHealth/systemHealthConfig";
import { AI_LOG_STATUS, AI_REQUEST_COPY as copy, AI_USAGE_COPY, TIMELINE_OUTCOME } from "./aiUsageConfig";

const AI_USAGE_PATH = `${AUTH_ROUTES.ADMIN_DASHBOARD}/ai-usage`;
const incidentPath = (id) =>
  `${AUTH_ROUTES.ADMIN_DASHBOARD}/${SYSTEM_HEALTH_PATH_SEGMENT}/${encodeURIComponent(id)}`;

const statusLabel = (status) => AI_LOG_STATUS[status]?.label || status;

const timelineMeta = (entry) =>
  entry.kind === "event"
    ? joinParts(formatActivityTime(entry.occurredAt), TIMELINE_OUTCOME[entry.outcome] || entry.outcome)
    : joinParts(copy.currentStatus, statusLabel(entry.status));

const AiRequestDetail = () => {
  const { requestId } = useParams();
  const { data: request } = useAdminAiRequest(requestId);
  const { retry } = useAdminAiRequestActions();
  const [retrying, setRetrying] = useState(false);

  if (!request) {
    return (
      <DetailNotFound
        title={copy.notFoundTitle}
        body={copy.notFoundBody}
        backTo={AI_USAGE_PATH}
        backLabel={copy.backToLogs}
      />
    );
  }

  const incident = request.incident;

  const handleRetry = async () => {
    setRetrying(true);
    try {
      await retry(request.id);
      toast.success(copy.retryQueued(request.id));
    } catch (error) {
      toast.error(error?.response?.data?.message || copy.actionFailed);
    } finally {
      setRetrying(false);
    }
  };

  return (
    <div className="space-y-6">
      <AdminPageHeader
        title={request.id}
        subtitle={
          <>
            <Link to={AI_USAGE_PATH} className="hover:underline">
              {AI_USAGE_COPY.title}
            </Link>
            {" / "}
            {request.context}
            {" / "}
            {copy.breadcrumbDetails}
          </>
        }
      >
        <div className="flex items-center gap-2">
          <ExportLogButton record={request} />
          <button type="button" onClick={handleRetry} disabled={retrying} className={`${primaryActionClass} min-w-[136px]`}>
            {retrying ? copy.retrying : copy.retry}
          </button>
        </div>
      </AdminPageHeader>

      <StatusBanner status={request.status} title={joinParts(statusLabel(request.status), request.error)}>
        {request.errorDescription}
      </StatusBanner>

      <DetailCard title={copy.overviewTitle}>
        <dl className="mt-3 grid grid-cols-1 gap-x-6 gap-y-4 sm:grid-cols-2 lg:grid-cols-3">
          <LabeledValue label={copy.overviewFields.id} value={request.id} />
          <LabeledValue label={copy.overviewFields.context} value={request.context} />
          <LabeledValue label={copy.overviewFields.recorded} value={formatActivityTime(request.recordedAt)} />
          <LabeledValue label={copy.overviewFields.status} value={statusLabel(request.status)} />
          <LabeledValue label={copy.overviewFields.service} value={request.service} />
          <LabeledValue
            label={copy.overviewFields.incident}
            value={
              incident ? (
                <Link to={incidentPath(incident.id)} className="hover:underline">
                  {incident.id}
                </Link>
              ) : (
                copy.noIncident
              )
            }
          />
        </dl>
      </DetailCard>

      <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-2">
        <DetailCard title={copy.failureTitle}>
          <dl className="mt-3 space-y-4">
            <LabeledValue label={copy.failureFields.error} value={request.error} />
            <LabeledValue label={copy.failureFields.operation} value={request.operation} />
            <LabeledValue label={copy.failureFields.output} value={request.output || copy.noOutput} />
            <LabeledValue label={copy.failureFields.recovery} value={request.recovery} />
          </dl>
        </DetailCard>

        <DetailCard title={copy.timelineTitle}>
          <ol className="mt-3 space-y-4">
            {(request.timeline ?? []).map((entry, i) => (
              <li key={`${entry.kind}-${i}`}>
                <p className="text-[13px] text-slate-600">{timelineMeta(entry)}</p>
                <p className="mt-2 text-[15px] font-bold text-slate-900">{entry.title}</p>
              </li>
            ))}
          </ol>
          {request.timelineNote && <p className="mt-4 text-[13px] text-slate-600">{request.timelineNote}</p>}
        </DetailCard>
      </div>

      {incident && (
        <DetailCard title={copy.incidentTitle}>
          <p className="mt-4 text-[17px] font-bold text-slate-900">
            <Link to={incidentPath(incident.id)} className="hover:underline">
              {joinParts(incident.id, incident.title)}
            </Link>
          </p>
          <p className="mt-4 text-[15px] text-slate-800">
            {joinParts(severityHeadline(incident.severity), incidentStatusLabel(incident.status), incident.impact)}
          </p>
          {incident.note && <p className="mt-4 text-[13px] text-slate-600">{incident.note}</p>}
        </DetailCard>
      )}

      <AdminDataFooter period={request.period} />
    </div>
  );
};

export default AiRequestDetail;
