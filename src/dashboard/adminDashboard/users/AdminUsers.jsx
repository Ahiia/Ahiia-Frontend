import { useRef, useState } from "react";
import { Outlet } from "react-router-dom";
import { useAdminUserList, useAdminUserStats } from "../../../hooks/useAdminUsers";
import AdminPageHeader from "../components/AdminPageHeader";
import AdminDataFooter from "../components/AdminDataFooter";
import DistributionCard from "../components/DistributionCard";
import MetricCard from "../components/MetricCard";
import RangeSelector from "../components/RangeSelector";
import UserGrowthCard from "../components/UserGrowthCard";
import { DEFAULT_RANGE_DAYS } from "../components/adminUiConfig";
import UsersTable from "./UsersTable";
import { USER_METRIC_CARDS, USERS_COPY as copy, USERS_PAGE_SIZE } from "./usersConfig";

const AdminUsers = () => {
  const [rangeDays, setRangeDays] = useState(DEFAULT_RANGE_DAYS);
  const [page, setPage] = useState(1);
  const tableRef = useRef(null);

  const { data: stats } = useAdminUserStats(rangeDays);
  const { data: list } = useAdminUserList({ page, pageSize: USERS_PAGE_SIZE });

  return (
    <div className="space-y-6">
      <AdminPageHeader title={copy.title} subtitle={copy.subtitle}>
        <RangeSelector value={rangeDays} onChange={setRangeDays} />
      </AdminPageHeader>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {USER_METRIC_CARDS.map((card) => (
          <MetricCard key={card.key} label={card.label} metric={stats.metrics?.[card.key]} />
        ))}
      </div>

      <div className="grid grid-cols-1 items-start gap-4 lg:grid-cols-[minmax(0,1.63fr)_minmax(0,1fr)]">
        <UserGrowthCard
          growth={stats.userGrowth}
          onDetails={() => tableRef.current?.scrollIntoView({ behavior: "smooth", block: "start" })}
        />
        <DistributionCard title={copy.distributionTitle} breakdown={stats.accountDistribution} />
      </div>

      <UsersTable ref={tableRef} list={list} onPageChange={setPage} />

      <AdminDataFooter period={stats.period} />

      {/* User detail drawer (/users/:userId) renders here, over the list */}
      <Outlet />
    </div>
  );
};

export default AdminUsers;
