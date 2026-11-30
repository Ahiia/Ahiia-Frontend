import { useMemo } from "react";
import { ADMIN_SYSTEM_HEALTH_PLACEHOLDER } from "../dashboard/adminDashboard/data/adminSystemHealthPlaceholder";
import { getAdminIncidentPlaceholder } from "../dashboard/adminDashboard/data/adminIncidentPlaceholder";

/**
 * Data source for the admin System Health page.
 *
 * Design phase: returns placeholder data. To go live, fetch
 * `getAdminSystemHealth()` from services/admin.service (passing the range once
 * the endpoint accepts it) and return the same shape as
 * ADMIN_SYSTEM_HEALTH_PLACEHOLDER — no component changes needed.
 */
export default function useAdminSystemHealth(rangeDays) {
  const data = useMemo(() => ADMIN_SYSTEM_HEALTH_PLACEHOLDER, [rangeDays]); // eslint-disable-line react-hooks/exhaustive-deps
  return { data, isLoading: false, error: null };
}

// One incident's full record for the incident detail page.
// Go live with a GET to the admin incident endpoint, returning the same shape.
export function useAdminIncident(incidentId) {
  const data = useMemo(() => getAdminIncidentPlaceholder(incidentId), [incidentId]);
  return { data, isLoading: false, error: null };
}
