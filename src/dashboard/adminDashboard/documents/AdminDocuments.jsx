import { useMemo, useState } from "react";
import useAdminDocuments from "../../../hooks/useAdminDocuments";
import { formatActivityTime, joinParts } from "../../../utils/format";
import AdminPageHeader from "../components/AdminPageHeader";
import AdminDataFooter from "../components/AdminDataFooter";
import DistributionCard from "../components/DistributionCard";
import LogTableCard from "../components/LogTableCard";
import MetricCard from "../components/MetricCard";
import RangeSelector from "../components/RangeSelector";
import TrendDetailsDialog from "../components/TrendDetailsDialog";
import UserGrowthCard from "../components/UserGrowthCard";
import { DEFAULT_RANGE_DAYS } from "../components/adminUiConfig";
import {
  DOCUMENT_EXTRA_FILTERS,
  DOCUMENT_METRIC_CARDS,
  DOCUMENT_SEARCH_FIELDS,
  DOCUMENT_STATUS,
  documentTypeLabel,
  DOCUMENTS_COPY as copy,
  typeBarStyles,
} from "./documentsConfig";

const ACTIVITY_COLUMNS = [
  {
    key: "document",
    label: copy.activityColumns.document,
    cellClassName: "text-[15px] font-bold text-brand-900",
    render: (doc) => joinParts(doc.title, doc.owner),
  },
  { key: "type", label: copy.activityColumns.type, render: (doc) => doc.typeLabel },
  { key: "status", label: copy.activityColumns.status, isStatus: true },
  { key: "generated", label: copy.activityColumns.generated, render: (doc) => formatActivityTime(doc.generatedAt) },
];

const ACTIVITY_COPY = {
  title: copy.activityTitle,
  searchPlaceholder: copy.activitySearchPlaceholder,
  allStatuses: copy.activityAllStatuses,
  empty: copy.activityEmpty,
};

const AdminDocuments = () => {
  const [rangeDays, setRangeDays] = useState(DEFAULT_RANGE_DAYS);
  const [trendOpen, setTrendOpen] = useState(false);
  const { data } = useAdminDocuments(rangeDays);
  const summary = data.summary ?? {};

  const byType = useMemo(
    () => ({
      caption: copy.byTypeCaption(rangeDays),
      segments: (data.byType ?? []).map((t) => ({ key: t.type, label: documentTypeLabel(t.type), value: t.value })),
    }),
    [data.byType, rangeDays]
  );

  // Add the readable type name so search matches "Pitch Deck", not "pitch-deck".
  const activity = useMemo(
    () => (data.activity ?? []).map((doc) => ({ ...doc, typeLabel: documentTypeLabel(doc.type) })),
    [data.activity]
  );

  return (
    <div className="space-y-6">
      <AdminPageHeader title={copy.title} subtitle={copy.subtitle}>
        <RangeSelector value={rangeDays} onChange={setRangeDays} />
      </AdminPageHeader>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {DOCUMENT_METRIC_CARDS.map((card) => (
          <MetricCard key={card.key} label={card.label} format={card.format} metric={card.metric(summary, rangeDays)} />
        ))}
      </div>

      <div className="grid grid-cols-1 items-start gap-4 lg:grid-cols-[minmax(0,1.63fr)_minmax(0,1fr)]">
        <UserGrowthCard title={copy.growthTitle} growth={data.growth} onDetails={() => setTrendOpen(true)} />
        <DistributionCard
          title={copy.byTypeTitle}
          breakdown={byType}
          segmentStyles={typeBarStyles(byType.segments.length)}
        />
      </div>

      <LogTableCard
        rows={activity}
        columns={ACTIVITY_COLUMNS}
        statuses={DOCUMENT_STATUS}
        searchFields={DOCUMENT_SEARCH_FIELDS}
        extraFilters={DOCUMENT_EXTRA_FILTERS}
        copy={ACTIVITY_COPY}
      />

      <AdminDataFooter period={data.period} />

      <TrendDetailsDialog
        open={trendOpen}
        onClose={() => setTrendOpen(false)}
        title={copy.trendTitle}
        captionPrefix={copy.trendCaptionPrefix}
        trend={data.growth}
      />
    </div>
  );
};

export default AdminDocuments;
