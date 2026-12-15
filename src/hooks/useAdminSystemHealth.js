import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { ADMIN_PREVIEW_MODE } from "../config/adminAuth";
import { ADMIN_SYSTEM_HEALTH_PLACEHOLDER } from "../dashboard/adminDashboard/data/adminSystemHealthPlaceholder";
import { getAdminIncidentPlaceholder } from "../dashboard/adminDashboard/data/adminIncidentPlaceholder";
import { getAdminIncidentById, getAdminSystemHealth } from "../services/admin.service";

export default function useAdminSystemHealth(rangeDays) {
  const [data, setData] = useState(ADMIN_SYSTEM_HEALTH_PLACEHOLDER);
  const [isLoading, setIsLoading] = useState(!ADMIN_PREVIEW_MODE);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (ADMIN_PREVIEW_MODE) return undefined;

    let isMounted = true;

    getAdminSystemHealth({ range: rangeDays })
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
        toast.error(err?.response?.data?.message || err?.response?.data?.detail || "Failed to load system health");
      })
      .finally(() => {
        if (isMounted) setIsLoading(false);
      });

    return () => {
      isMounted = false;
    };
  }, [rangeDays]);

  return {
    data: ADMIN_PREVIEW_MODE ? ADMIN_SYSTEM_HEALTH_PLACEHOLDER : data,
    isLoading: ADMIN_PREVIEW_MODE ? false : isLoading,
    error: ADMIN_PREVIEW_MODE ? null : error,
  };
}

export function useAdminIncident(incidentId) {
  const [record, setRecord] = useState(null);
  const [isLoading, setIsLoading] = useState(!ADMIN_PREVIEW_MODE && Boolean(incidentId));
  const [error, setError] = useState(null);

  useEffect(() => {
    if (ADMIN_PREVIEW_MODE || !incidentId) return undefined;

    let isMounted = true;

    getAdminIncidentById(incidentId)
      .then((res) => {
        if (!isMounted) return;
        setRecord({ id: incidentId, value: res?.data ?? res ?? null });
        setError(null);
      })
      .catch((err) => {
        if (!isMounted) return;
        setError(err);
        if (err?.response?.status === 404) {
          setRecord({ id: incidentId, value: null });
        } else {
          toast.error(
            err?.response?.data?.message || err?.response?.data?.detail || "Failed to load incident details"
          );
        }
      })
      .finally(() => {
        if (isMounted) setIsLoading(false);
      });

    return () => {
      isMounted = false;
    };
  }, [incidentId]);

  if (!incidentId) return { data: null, isLoading: false, error: null };
  if (ADMIN_PREVIEW_MODE) {
    return { data: getAdminIncidentPlaceholder(incidentId), isLoading: false, error: null };
  }

  return {
    data: record?.id === incidentId ? record.value : null,
    isLoading,
    error,
  };
}