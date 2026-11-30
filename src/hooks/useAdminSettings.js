import { useCallback, useMemo } from "react";
import { ADMIN_SETTINGS_PLACEHOLDER } from "../dashboard/adminDashboard/data/adminSettingsPlaceholder";

/**
 * Data source for the admin Settings page.
 *
 * Design phase: returns placeholder data. To go live, load the signed-in
 * admin from ENDPOINTS.USER_ME / PROFILE and notification preferences from
 * ENDPOINTS.USER_NOTIFICATION_PREFERENCES, returning the same shape as
 * ADMIN_SETTINGS_PLACEHOLDER — no component changes needed.
 */
export default function useAdminSettings() {
  const data = useMemo(() => ADMIN_SETTINGS_PLACEHOLDER, []);
  return { data, isLoading: false, error: null };
}

/**
 * Settings actions. Each resolves immediately during design; callers already
 * await them and report failures. Suggested wiring when going live:
 *   saveProfile          -> PATCH ENDPOINTS.PROFILE
 *   updateNotification   -> PATCH ENDPOINTS.USER_NOTIFICATION_PREFERENCES
 *   changePassword       -> backend endpoint to be added (current + new password)
 *   updatePreferences    -> PATCH ENDPOINTS.PROFILE
 *   requestDeactivation  -> backend endpoint to be added ({ reason })
 */
export function useAdminSettingsActions() {
  const saveProfile = useCallback(async (profile) => profile, []);
  const updateNotification = useCallback(async (key, changes) => ({ key, ...changes }), []);
  const changePassword = useCallback(async ({ currentPassword, newPassword }) => ({ changed: Boolean(currentPassword && newPassword) }), []);
  const updatePreferences = useCallback(async (changes) => changes, []);
  const requestDeactivation = useCallback(async ({ reason } = {}) => ({ requested: true, reason }), []);
  return { saveProfile, updateNotification, changePassword, updatePreferences, requestDeactivation };
}
