import { useCallback, useEffect, useState } from "react";
import { toast } from "react-toastify";
import { ADMIN_PREVIEW_MODE } from "../config/adminAuth";
import { ADMIN_AI_USAGE_PLACEHOLDER } from "../dashboard/adminDashboard/data/adminAiUsagePlaceholder";
import { getAdminAiRequestPlaceholder } from "../dashboard/adminDashboard/data/adminAiRequestPlaceholder";
import {
  getAdminAiRequestById,
  getAdminAiUsage,
  retryAdminAiRequest,
} from "../services/admin.service";

export default function useAdminAiUsage(rangeDays) {
  const [data, setData] = useState(ADMIN_AI_USAGE_PLACEHOLDER);
  const [isLoading, setIsLoading] = useState(!ADMIN_PREVIEW_MODE);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (ADMIN_PREVIEW_MODE) return undefined;

    let isMounted = true;

    getAdminAiUsage({ range: rangeDays })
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
        toast.error(err?.response?.data?.message || err?.response?.data?.detail || "Failed to load AI usage");
      })
      .finally(() => {
        if (isMounted) setIsLoading(false);
      });

    return () => {
      isMounted = false;
    };
  }, [rangeDays]);

  return {
    data: ADMIN_PREVIEW_MODE ? ADMIN_AI_USAGE_PLACEHOLDER : data,
    isLoading: ADMIN_PREVIEW_MODE ? false : isLoading,
    error: ADMIN_PREVIEW_MODE ? null : error,
  };
}

export function useAdminAiRequest(requestId) {
  const [record, setRecord] = useState(null);
  const [isLoading, setIsLoading] = useState(!ADMIN_PREVIEW_MODE && Boolean(requestId));
  const [error, setError] = useState(null);

  useEffect(() => {
    if (ADMIN_PREVIEW_MODE || !requestId) return undefined;

    let isMounted = true;

    getAdminAiRequestById(requestId)
      .then((res) => {
        if (!isMounted) return;
        setRecord({ id: requestId, value: res?.data ?? res ?? null });
        setError(null);
      })
      .catch((err) => {
        if (!isMounted) return;
        setError(err);
        if (err?.response?.status === 404) {
          setRecord({ id: requestId, value: null });
        } else {
          toast.error(
            err?.response?.data?.message || err?.response?.data?.detail || "Failed to load AI request details"
          );
        }
      })
      .finally(() => {
        if (isMounted) setIsLoading(false);
      });

    return () => {
      isMounted = false;
    };
  }, [requestId]);

  if (!requestId) return { data: null, isLoading: false, error: null };
  if (ADMIN_PREVIEW_MODE) {
    return { data: getAdminAiRequestPlaceholder(requestId), isLoading: false, error: null };
  }

  return {
    data: record?.id === requestId ? record.value : null,
    isLoading,
    error,
  };
}

export function useAdminAiRequestActions() {
  const retry = useCallback(async (requestId) => {
    if (ADMIN_PREVIEW_MODE) return { id: requestId, queued: true };
    const res = await retryAdminAiRequest(requestId);
    return res?.data ?? res;
  }, []);

  return { retry };
}