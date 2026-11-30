import { useMemo } from "react";
import { ADMIN_OVERVIEW_PLACEHOLDER } from "../dashboard/adminDashboard/data/adminOverviewPlaceholder";

/**
 * Single data source for the admin Overview page.
 *
 * Design phase: returns placeholder data. To go live, fetch
 * `getAdminOverview({ range: rangeDays })` from services/admin.service and
 * return the same shape as ADMIN_OVERVIEW_PLACEHOLDER — no component changes needed.
 */
export default function useAdminOverview(rangeDays) {
  const data = useMemo(() => ADMIN_OVERVIEW_PLACEHOLDER, [rangeDays]); // eslint-disable-line react-hooks/exhaustive-deps
  return { data, isLoading: false, error: null };
}
