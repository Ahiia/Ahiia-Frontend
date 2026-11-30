import { useState } from "react";
import useAdminOverview from "../../hooks/useAdminOverview";
import { AUTH_ROUTES } from "../../config/adminAuth";
import AdminPageHeader from "./components/AdminPageHeader";
import AdminDataFooter from "./components/AdminDataFooter";
import DistributionCard from "./components/DistributionCard";
import MetricCard from "./components/MetricCard";
import RangeSelector from "./components/RangeSelector";
import UserGrowthCard from "./components/UserGrowthCard";
import { DEFAULT_RANGE_DAYS } from "./components/adminUiConfig";
import RecentActivityCard from "./overview/RecentActivityCard";
import { METRIC_CARDS, OVERVIEW_COPY as copy } from "./overview/overviewConfig";

const AdminOverview = () => {
  const [rangeDays, setRangeDays] = useState(DEFAULT_RANGE_DAYS);
  const { data } = useAdminOverview(rangeDays);

  return (
    <div className="space-y-6">
      <AdminPageHeader title={copy.title} subtitle={copy.subtitle}>
        <RangeSelector value={rangeDays} onChange={setRangeDays} />
      </AdminPageHeader>

      <div className="grid grid-cols-1 gap-x-3 gap-y-4 sm:grid-cols-2 xl:grid-cols-4">
        {METRIC_CARDS.map((card) => (
          <MetricCard
            key={card.key}
            label={card.label}
            metric={data.metrics?.[card.key]}
            emphasis={card.emphasis}
          />
        ))}
      </div>

      <div className="grid grid-cols-1 items-start gap-4 lg:grid-cols-[minmax(0,1.63fr)_minmax(0,1fr)]">
        <UserGrowthCard growth={data.userGrowth} detailsTo={`${AUTH_ROUTES.ADMIN_DASHBOARD}/users`} />
        <DistributionCard title={copy.subscriptionTitle} breakdown={data.subscriptionBreakdown} />
      </div>

      <RecentActivityCard activities={data.recentActivity} />

      <AdminDataFooter period={data.period} />
    </div>
  );
};

export default AdminOverview;
