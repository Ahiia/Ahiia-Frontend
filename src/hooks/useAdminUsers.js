import { useCallback, useMemo } from "react";
import {
  ADMIN_USER_STATS_PLACEHOLDER,
  ADMIN_USERS_PLACEHOLDER,
} from "../dashboard/adminDashboard/data/adminUsersPlaceholder";
import { getAdminUserDetailPlaceholder } from "../dashboard/adminDashboard/data/adminUserDetailPlaceholder";

/**
 * Data sources for the admin Users page.
 *
 * Design phase: both hooks return placeholder data. To go live, fetch from
 * services/admin.service (stats endpoint for useAdminUserStats,
 * `getAdminUsers({ page, limit })` for useAdminUserList) and return the same
 * shapes — no component changes needed.
 */

export function useAdminUserStats(rangeDays) {
  const data = useMemo(() => ADMIN_USER_STATS_PLACEHOLDER, [rangeDays]); // eslint-disable-line react-hooks/exhaustive-deps
  return { data, isLoading: false, error: null };
}

// Returns one page: { items, total, page, pageSize }.
export function useAdminUserList({ page, pageSize }) {
  const data = useMemo(() => {
    const start = (page - 1) * pageSize;
    return {
      items: ADMIN_USERS_PLACEHOLDER.slice(start, start + pageSize),
      total: ADMIN_USERS_PLACEHOLDER.length,
      page,
      pageSize,
    };
  }, [page, pageSize]);
  return { data, isLoading: false, error: null };
}

// One user's full record for the detail drawer. Go live with `getAdminUserById(userId)`.
export function useAdminUserDetail(userId) {
  const data = useMemo(() => getAdminUserDetailPlaceholder(userId), [userId]);
  return { data, isLoading: false, error: null };
}

// Account actions. Go live by calling `updateAdminUserStatus(id, { status })`
// and `deleteAdminUser(id)` from services/admin.service; callers already await them.
export function useAdminUserActions() {
  const setStatus = useCallback(async (userId, status) => ({ id: userId, status }), []);
  const remove = useCallback(async (userId) => ({ id: userId }), []);
  return { setStatus, remove };
}
