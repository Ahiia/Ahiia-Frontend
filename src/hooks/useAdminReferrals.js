import { useMemo } from "react";
import { ADMIN_REFERRALS_PLACEHOLDER } from "../dashboard/adminDashboard/data/adminReferralsPlaceholder";

/**
 * Data sources for the admin Referrals pages.
 *
 * Design phase: return placeholder data. There is no admin referrals endpoint
 * in api/endpoints.js yet; once the backend adds one, fetch it here and return
 * the same shapes as ADMIN_REFERRALS_PLACEHOLDER — no component changes needed.
 */
export default function useAdminReferrals(rangeDays) {
  const data = useMemo(() => ADMIN_REFERRALS_PLACEHOLDER, [rangeDays]); // eslint-disable-line react-hooks/exhaustive-deps
  return { data, isLoading: false, error: null };
}

// One referral record (same shape as a history row) plus the reporting period.
export function useAdminReferral(referralId) {
  const data = useMemo(() => {
    const referral = ADMIN_REFERRALS_PLACEHOLDER.history.find((r) => r.id === referralId);
    return referral ? { ...referral, period: ADMIN_REFERRALS_PLACEHOLDER.period } : null;
  }, [referralId]);
  return { data, isLoading: false, error: null };
}
