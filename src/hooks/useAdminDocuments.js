import { useMemo } from "react";
import { ADMIN_DOCUMENTS_PLACEHOLDER } from "../dashboard/adminDashboard/data/adminDocumentsPlaceholder";

/**
 * Data source for the admin Documents page.
 *
 * Design phase: returns placeholder data. To go live, fetch
 * `getAdminDocuments({ range: rangeDays })` (and `getAdminGenerations` for the
 * stats if they come from there) from services/admin.service, returning the
 * same shape as ADMIN_DOCUMENTS_PLACEHOLDER — no component changes needed.
 */
export default function useAdminDocuments(rangeDays) {
  const data = useMemo(() => ADMIN_DOCUMENTS_PLACEHOLDER, [rangeDays]); // eslint-disable-line react-hooks/exhaustive-deps
  return { data, isLoading: false, error: null };
}
