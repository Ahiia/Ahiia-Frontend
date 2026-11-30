import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { AUTH_ROUTES } from "../../../config/adminAuth";
import useAdminSystemHealth from "../../../hooks/useAdminSystemHealth";
import { formatActivityTime, formatPercentagePoints, formatUptime, joinParts } from "../../../utils/format";
import AdminPageHeader from "../components/AdminPageHeader";
import AdminDataFooter from "../components/AdminDataFooter";
import LogTableCard from "../components/LogTableCard";
import MetricCard from "../components/MetricCard";
import RangeSelector from "../components/RangeSelector";
import TrendDetailsDialog from "../components/TrendDetailsDialog";
import { DEFAULT_RANGE_DAYS } from "../components/adminUiConfig";
import ServiceStatusCard from "./ServiceStatusCard";
import UptimeCard from "./UptimeCard";
import {
  INCIDENT_SEARCH_FIELDS,
  INCIDENT_SEVERITY_LABEL,
  INCIDENT_STATUS,
  SYSTEM_HEALTH_COPY as copy,
  SYSTEM_HEALTH_PATH_SEGMENT,
  SYSTEM_METRIC_CARDS,
} from "./systemHealthConfig";

const SYSTEM_HEALTH_PATH = `${AUTH_ROUTES.ADMIN_DASHBOARD}/${SYSTEM_HEALTH_PATH_SEGMENT}`;

const INCIDENT_COLUMNS = [
  {
    key: "incident",
    label: copy.logsColumns.incident,
    cellClassName: "text-[15px] font-bold text-brand-900",
    render: (inc) => (
      <Link to={`${SYSTEM_HEALTH_PATH}/${encodeURIComponent(inc.id)}`} className="hover:underline">
        {joinParts(inc.id, inc.title)}
      </Link>
    ),
  },
  {
    key: "severity",
    label: copy.logsColumns.severity,
    render: (inc) => INCIDENT_SEVERITY_LABEL[inc.severity] || inc.severity,
  },
  { key: "status", label: copy.logsColumns.status, isStatus: true },
  { key: "time", label: copy.logsColumns.time, render: (inc) => formatActivityTime(inc.occurredAt) },
];

const LOGS_COPY = {
  title: copy.logsTitle,
  searchPlaceholder: copy.logsSearchPlaceholder,
  allStatuses: copy.logsAllStatuses,
  empty: copy.logsEmpty,
};

const AdminSystemHealth = () => {
  const [rangeDays, setRangeDays] = useState(DEFAULT_RANGE_DAYS);
  const [trendOpen, setTrendOpen] = useState(false);
  const { data } = useAdminSystemHealth(rangeDays);
  const summary = data.summary ?? {};

  // "View service" on an incident links here with state.focus = "services".
  const { state } = useLocation();
  const servicesRef = useRef(null);
  useEffect(() => {
    if (state?.focus === "services") {
      servicesRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, [state]);

  return (
    <div className="space-y-6">
      <AdminPageHeader title={copy.title} subtitle={copy.subtitle}>
        <RangeSelector value={rangeDays} onChange={setRangeDays} />
      </AdminPageHeader>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {SYSTEM_METRIC_CARDS.map((card) => (
          <MetricCard key={card.key} label={card.label} format={card.format} metric={card.metric(summary, rangeDays)} />
        ))}
      </div>

      <div className="grid grid-cols-1 items-start gap-4 lg:grid-cols-[minmax(0,1.63fr)_minmax(0,1fr)]">
        <UptimeCard uptime={data.uptime} onDetails={() => setTrendOpen(true)} />
        <div ref={servicesRef} className="scroll-mt-6">
          <ServiceStatusCard services={data.services} caption={copy.servicesCaption(rangeDays)} />
        </div>
      </div>

      <LogTableCard
        rows={data.incidents}
        columns={INCIDENT_COLUMNS}
        statuses={INCIDENT_STATUS}
        searchFields={INCIDENT_SEARCH_FIELDS}
        copy={LOGS_COPY}
      />

      <AdminDataFooter period={data.period} />

      <TrendDetailsDialog
        open={trendOpen}
        onClose={() => setTrendOpen(false)}
        title={copy.uptimeTrendTitle}
        captionPrefix={copy.uptimeTrendCaptionPrefix}
        trend={{ total: data.uptime?.current, series: data.uptime?.series }}
        formatValue={formatUptime}
        changeMode="absolute"
        formatChange={formatPercentagePoints}
      />
    </div>
  );
};

export default AdminSystemHealth;
