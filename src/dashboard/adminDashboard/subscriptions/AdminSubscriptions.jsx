import { useState } from "react";
import { Link } from "react-router-dom";
import { AUTH_ROUTES } from "../../../config/adminAuth";
import useAdminSubscriptions from "../../../hooks/useAdminSubscriptions";
import useTableFilter from "../../../hooks/useTableFilter";
import { formatDate } from "../../../utils/format";
import AdminPageHeader from "../components/AdminPageHeader";
import AdminDataFooter from "../components/AdminDataFooter";
import DistributionCard from "../components/DistributionCard";
import LogTableCard from "../components/LogTableCard";
import MetricCard from "../components/MetricCard";
import RangeSelector from "../components/RangeSelector";
import TrendDetailsDialog from "../components/TrendDetailsDialog";
import UserGrowthCard from "../components/UserGrowthCard";
import SubscriptionsNoResults from "./SubscriptionsNoResults";
import { DEFAULT_RANGE_DAYS } from "../components/adminUiConfig";
import {
  ANALYTICS_BAR_STYLES,
  analyticsSegments,
  PLAN_LABELS,
  SUBSCRIPTION_METRIC_CARDS,
  SUBSCRIPTION_SEARCH_FIELDS,
  SUBSCRIPTION_STATUS,
  SUBSCRIPTIONS_COPY as copy,
} from "./subscriptionsConfig";

const SUBSCRIPTIONS_PATH = `${AUTH_ROUTES.ADMIN_DASHBOARD}/subscriptions`;

const ACTIVITY_COLUMNS = [
  {
    key: "account",
    label: copy.activityColumns.account,
    cellClassName: "text-[15px] font-bold text-brand-900",
    render: (row) => (
      <Link to={`${SUBSCRIPTIONS_PATH}/${encodeURIComponent(row.id)}`} className="hover:underline">
        {row.account}
      </Link>
    ),
  },
  { key: "plan", label: copy.activityColumns.plan, render: (row) => PLAN_LABELS[row.plan] || row.plan },
  {
    key: "renewal",
    label: copy.activityColumns.renewal,
    render: (row) => (row.renewsAt ? formatDate(row.renewsAt) : copy.noRenewal),
  },
  { key: "status", label: copy.activityColumns.status, isStatus: true },
];

const ACTIVITY_COPY = {
  title: copy.activityTitle,
  searchPlaceholder: copy.activitySearchPlaceholder,
  allStatuses: copy.activityAllStatuses,
  empty: copy.activityEmpty,
};

const AdminSubscriptions = () => {
  const [rangeDays, setRangeDays] = useState(DEFAULT_RANGE_DAYS);
  const [trendOpen, setTrendOpen] = useState(false);
  const { data } = useAdminSubscriptions(rangeDays);
  const summary = data.summary ?? {};

  // Search state lives here so the page can switch to the "no results" layout and back.
  const filter = useTableFilter(data.activity, SUBSCRIPTION_SEARCH_FIELDS);
  const noResults = filter.isFiltered && filter.filtered.length === 0;

  if (noResults) {
    return (
      <div className="space-y-6">
        <AdminPageHeader title={copy.title} subtitle={copy.noResultsSubtitle} />
        <SubscriptionsNoResults filter={filter} />
        <AdminDataFooter period={data.period} />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <AdminPageHeader title={copy.title} subtitle={copy.subtitle}>
        <RangeSelector value={rangeDays} onChange={setRangeDays} />
      </AdminPageHeader>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {SUBSCRIPTION_METRIC_CARDS.map((card) => (
          <MetricCard key={card.key} label={card.label} metric={card.metric(summary)} />
        ))}
      </div>

      <div className="grid grid-cols-1 items-start gap-4 lg:grid-cols-[minmax(0,1.63fr)_minmax(0,1fr)]">
        <UserGrowthCard title={copy.growthTitle} growth={data.growth} onDetails={() => setTrendOpen(true)} />
        <DistributionCard
          title={copy.analyticsTitle}
          breakdown={{ caption: copy.analyticsCaption(rangeDays), segments: analyticsSegments(summary) }}
          segmentStyles={ANALYTICS_BAR_STYLES}
        />
      </div>

      <LogTableCard
        rows={data.activity}
        columns={ACTIVITY_COLUMNS}
        statuses={SUBSCRIPTION_STATUS}
        searchFields={SUBSCRIPTION_SEARCH_FIELDS}
        copy={ACTIVITY_COPY}
        filter={filter}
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

export default AdminSubscriptions;
