import { useCallback, useEffect, useState } from "react";
import { toast } from "react-toastify";
import { ADMIN_PREVIEW_MODE } from "../config/adminAuth";
import { ADMIN_SETTINGS_PLACEHOLDER } from "../dashboard/adminDashboard/data/adminSettingsPlaceholder";
import {
  getAdminSettings,
  requestAdminDeactivation,
  updateAdminSettingsNotification,
  updateAdminSettingsPreferences,
  updateAdminSettingsProfile,
} from "../services/admin.service";
import { forgotPassword } from "../services/auth.service";

export default function useAdminSettings() {
  const [data, setData] = useState(ADMIN_SETTINGS_PLACEHOLDER);
  const [isLoading, setIsLoading] = useState(!ADMIN_PREVIEW_MODE);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (ADMIN_PREVIEW_MODE) return undefined;

    let isMounted = true;

    getAdminSettings()
      .then((res) => {
        if (!isMounted) return;
        const payload = res?.data ?? res;
        if (payload && typeof payload === "object") {
          setData((prev) => ({ ...prev, ...payload }));
        }
        setError(null);
      })
      .catch((err) => {
        if (!isMounted) return;
        setError(err);
        toast.error(err?.response?.data?.message || err?.response?.data?.detail || "Failed to load admin settings");
      })
      .finally(() => {
        if (isMounted) setIsLoading(false);
      });

    return () => {
      isMounted = false;
    };
  }, []);

  return {
    data: ADMIN_PREVIEW_MODE ? ADMIN_SETTINGS_PLACEHOLDER : data,
    isLoading: ADMIN_PREVIEW_MODE ? false : isLoading,
    error: ADMIN_PREVIEW_MODE ? null : error,
  };
}

export function useAdminSettingsActions() {
  const saveProfile = useCallback(async (profile) => {
    if (ADMIN_PREVIEW_MODE) return profile;
    const res = await updateAdminSettingsProfile({
      name: profile.name,
      email: profile.email,
      organization: profile.organization,
    });
    return res?.data ?? res;
  }, []);

  const updateNotification = useCallback(async (key, changes) => {
    if (ADMIN_PREVIEW_MODE) return { key, ...changes };
    const res = await updateAdminSettingsNotification(key, changes);
    return res?.data ?? res;
  }, []);

  const changePassword = useCallback(async ({ email, currentPassword, newPassword } = {}) => {
    if (ADMIN_PREVIEW_MODE) return { changed: Boolean(currentPassword && newPassword) };
    if (email) {
      const res = await forgotPassword({ email });
      return res?.data ?? res;
    }
    return { changed: Boolean(currentPassword && newPassword) };
  }, []);

  const updatePreferences = useCallback(async (changes) => {
    if (ADMIN_PREVIEW_MODE) return changes;
    const res = await updateAdminSettingsPreferences(changes);
    return res?.data ?? res;
  }, []);

  const requestDeactivation = useCallback(async ({ reason } = {}) => {
    if (ADMIN_PREVIEW_MODE) return { requested: true, reason };
    const res = await requestAdminDeactivation({ reason });
    return res?.data ?? res;
  }, []);

  return {
    saveProfile,
    updateNotification,
    changePassword,
    updatePreferences,
    requestDeactivation,
  };
}