import { useState } from "react";
import { Link } from "react-router-dom";
import { AUTH_ROUTES } from "../../../config/adminAuth";
import useAdminReferrals from "../../../hooks/useAdminReferrals";
import { formatDate } from "../../../utils/format";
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
  REFERRAL_CHANNELS,
  REFERRAL_METRIC_CARDS,
  REFERRAL_SEARCH_FIELDS,
  REFERRAL_STATUS,
  REFERRALS_COPY as copy,
  USER_REFERRAL_PAGE_PATH,
} from "./referralsConfig";

const REFERRALS_PATH = `${AUTH_ROUTES.ADMIN_DASHBOARD}/referrals`;

const HISTORY_COLUMNS = [
  {
    key: "pair",
    label: copy.historyColumns.pair,
    cellClassName: "text-[15px] font-bold text-brand-900",
    render: (r) => (
      <Link to={`${REFERRALS_PATH}/${encodeURIComponent(r.id)}`} className="hover:underline">
        {copy.pair(r.referrer, r.invitee)}
      </Link>
    ),
  },
  { key: "invited", label: copy.historyColumns.invited, render: (r) => formatDate(r.invitedAt) },
  { key: "channel", label: copy.historyColumns.channel, render: (r) => REFERRAL_CHANNELS[r.channel] || r.channel },
  { key: "status", label: copy.historyColumns.status, isStatus: true },
];

const HISTORY_COPY = {
  title: copy.historyTitle,
  searchPlaceholder: copy.historySearchPlaceholder,
  allStatuses: copy.historyAllStatuses,
  empty: copy.historyEmpty,
};

const AdminReferrals = () => {
  const [rangeDays, setRangeDays] = useState(DEFAULT_RANGE_DAYS);
  const [trendOpen, setTrendOpen] = useState(false);
  const { data } = useAdminReferrals(rangeDays);
  const summary = data.summary ?? {};

  const conversion = {
    caption: copy.conversionCaption(rangeDays),
    segments: [
      { key: "successful", label: copy.conversionSegments.successful, value: summary.successful },
      { key: "pending", label: copy.conversionSegments.pending, value: summary.pending },
    ],
  };

  return (
    <div className="space-y-6">
      <AdminPageHeader title={copy.title} subtitle={copy.subtitle}>
        <RangeSelector value={rangeDays} onChange={setRangeDays} />
      </AdminPageHeader>

      <Link
        to={USER_REFERRAL_PAGE_PATH}
        className="flex h-10 w-[190px] items-center rounded-lg bg-brand-900 px-3.5 text-[13px] font-bold text-white transition-colors hover:bg-brand-800"
      >
        {copy.referralPageLink}
      </Link>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {REFERRAL_METRIC_CARDS.map((card) => (
          <MetricCard key={card.key} label={card.label} format={card.format} metric={card.metric(summary, rangeDays)} />
        ))}
      </div>

      <div className="grid grid-cols-1 items-start gap-4 lg:grid-cols-[minmax(0,1.63fr)_minmax(0,1fr)]">
        <UserGrowthCard title={copy.growthTitle} growth={data.growth} onDetails={() => setTrendOpen(true)} />
        <DistributionCard title={copy.conversionTitle} breakdown={conversion} />
      </div>

      <LogTableCard
        rows={data.history}
        columns={HISTORY_COLUMNS}
        statuses={REFERRAL_STATUS}
        searchFields={REFERRAL_SEARCH_FIELDS}
        copy={HISTORY_COPY}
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

export default AdminReferrals;
