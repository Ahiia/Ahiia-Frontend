import { Link } from "react-router-dom";
import { AUTH_ROUTES } from "../../../config/adminAuth";
import { formatActivityTime, joinParts } from "../../../utils/format";
import LogTableCard from "../components/LogTableCard";
import { AI_LOG_SEARCH_FIELDS, AI_LOG_STATUS, AI_USAGE_COPY as copy } from "./aiUsageConfig";

const AI_USAGE_PATH = `${AUTH_ROUTES.ADMIN_DASHBOARD}/ai-usage`;

const COLUMNS = [
  {
    key: "request",
    label: copy.logsColumns.request,
    cellClassName: "text-[15px] font-bold text-brand-900",
    render: (log) => (
      <Link to={`${AI_USAGE_PATH}/${encodeURIComponent(log.id)}`} className="hover:underline">
        {joinParts(log.id, log.context)}
      </Link>
    ),
  },
  { key: "error", label: copy.logsColumns.error, render: (log) => log.error },
  { key: "status", label: copy.logsColumns.status, isStatus: true },
  { key: "time", label: copy.logsColumns.time, render: (log) => formatActivityTime(log.occurredAt) },
];

const TABLE_COPY = {
  title: copy.logsTitle,
  searchPlaceholder: copy.logsSearchPlaceholder,
  allStatuses: copy.logsAllStatuses,
  empty: copy.logsEmpty,
};

const AiErrorLogCard = ({ logs }) => (
  <LogTableCard
    rows={logs}
    columns={COLUMNS}
    statuses={AI_LOG_STATUS}
    searchFields={AI_LOG_SEARCH_FIELDS}
    copy={TABLE_COPY}
  />
);

export default AiErrorLogCard;
