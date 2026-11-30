import { useState } from "react";
import useAdminAiUsage from "../../../hooks/useAdminAiUsage";
import AdminPageHeader from "../components/AdminPageHeader";
import AdminDataFooter from "../components/AdminDataFooter";
import DistributionCard from "../components/DistributionCard";
import MetricCard from "../components/MetricCard";
import RangeSelector from "../components/RangeSelector";
import UserGrowthCard from "../components/UserGrowthCard";
import { DEFAULT_RANGE_DAYS } from "../components/adminUiConfig";
import TrendDetailsDialog from "../components/TrendDetailsDialog";
import AiErrorLogCard from "./AiErrorLogCard";
import { AI_METRIC_CARDS, AI_USAGE_COPY as copy } from "./aiUsageConfig";

const AdminAiUsage = () => {
  const [rangeDays, setRangeDays] = useState(DEFAULT_RANGE_DAYS);
  const [trendOpen, setTrendOpen] = useState(false);
  const { data } = useAdminAiUsage(rangeDays);
  const summary = data.summary ?? {};

  return (
    <div className="space-y-6">
      <AdminPageHeader title={copy.title} subtitle={copy.subtitle}>
        <RangeSelector value={rangeDays} onChange={setRangeDays} />
      </AdminPageHeader>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {AI_METRIC_CARDS.map((card) => (
          <MetricCard key={card.key} label={card.label} format={card.format} metric={card.metric(summary)} />
        ))}
      </div>

      <div className="grid grid-cols-1 items-start gap-4 lg:grid-cols-[minmax(0,1.63fr)_minmax(0,1fr)]">
        <UserGrowthCard
          title={copy.volumeTitle}
          growth={data.requestVolume}
          onDetails={() => setTrendOpen(true)}
        />
        <DistributionCard
          title={copy.performanceTitle}
          breakdown={data.generationPerformance}
          valueFormat="percent"
        />
      </div>

      <AiErrorLogCard logs={data.errorLogs} />

      <AdminDataFooter period={data.period} />

      <TrendDetailsDialog
        open={trendOpen}
        onClose={() => setTrendOpen(false)}
        title={copy.trendTitle}
        captionPrefix={copy.trendCaptionPrefix}
        trend={data.requestVolume}
      />
    </div>
  );
};

export default AdminAiUsage;
