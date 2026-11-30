import { useMemo } from "react";
import { ADMIN_SUBSCRIPTIONS_PLACEHOLDER } from "../dashboard/adminDashboard/data/adminSubscriptionsPlaceholder";

/**
 * Data source for the admin Subscriptions page.
 *
 * Design phase: returns placeholder data. There is no admin subscriptions
 * endpoint in api/endpoints.js yet; once the backend adds one, fetch it here
 * with `{ range: rangeDays }` and return the same shape as
 * ADMIN_SUBSCRIPTIONS_PLACEHOLDER — no component changes needed.
 */
export default function useAdminSubscriptions(rangeDays) {
  const data = useMemo(() => ADMIN_SUBSCRIPTIONS_PLACEHOLDER, [rangeDays]); // eslint-disable-line react-hooks/exhaustive-deps
  return { data, isLoading: false, error: null };
}

// One subscription record (same shape as an activity row) plus the reporting period.
export function useAdminSubscription(subscriptionId) {
  const data = useMemo(() => {
    const record = ADMIN_SUBSCRIPTIONS_PLACEHOLDER.activity.find((s) => s.id === subscriptionId);
    return record ? { ...record, period: ADMIN_SUBSCRIPTIONS_PLACEHOLDER.period } : null;
  }, [subscriptionId]);
  return { data, isLoading: false, error: null };
}
