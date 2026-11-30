import { useCallback, useMemo } from "react";
import { ADMIN_AI_USAGE_PLACEHOLDER } from "../dashboard/adminDashboard/data/adminAiUsagePlaceholder";
import { getAdminAiRequestPlaceholder } from "../dashboard/adminDashboard/data/adminAiRequestPlaceholder";

/**
 * Data source for the admin AI Usage page.
 *
 * Design phase: returns placeholder data. To go live, fetch
 * `getAdminAiUsage({ range: rangeDays })` from services/admin.service and
 * return the same shape as ADMIN_AI_USAGE_PLACEHOLDER — no component changes needed.
 */
export default function useAdminAiUsage(rangeDays) {
  const data = useMemo(() => ADMIN_AI_USAGE_PLACEHOLDER, [rangeDays]); // eslint-disable-line react-hooks/exhaustive-deps
  return { data, isLoading: false, error: null };
}

// One AI request's full record for the request detail page.
// Go live with a GET to the admin AI request endpoint, returning the same shape.
export function useAdminAiRequest(requestId) {
  const data = useMemo(() => getAdminAiRequestPlaceholder(requestId), [requestId]);
  return { data, isLoading: false, error: null };
}

// Request actions. Go live by POSTing the retry to the admin AI request endpoint;
// the page already awaits the call and reports failures.
export function useAdminAiRequestActions() {
  const retry = useCallback(async (requestId) => ({ id: requestId, queued: true }), []);
  return { retry };
}
