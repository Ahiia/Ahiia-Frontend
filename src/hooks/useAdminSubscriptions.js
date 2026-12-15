import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { ADMIN_PREVIEW_MODE } from "../config/adminAuth";
import { ADMIN_SUBSCRIPTIONS_PLACEHOLDER } from "../dashboard/adminDashboard/data/adminSubscriptionsPlaceholder";
import { getAdminSubscriptionById, getAdminSubscriptions } from "../services/admin.service";

export default function useAdminSubscriptions(rangeDays) {
  const [data, setData] = useState(ADMIN_SUBSCRIPTIONS_PLACEHOLDER);
  const [isLoading, setIsLoading] = useState(!ADMIN_PREVIEW_MODE);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (ADMIN_PREVIEW_MODE) return undefined;

    let isMounted = true;

    getAdminSubscriptions({ range: rangeDays })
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
        toast.error(err?.response?.data?.message || err?.response?.data?.detail || "Failed to load subscriptions");
      })
      .finally(() => {
        if (isMounted) setIsLoading(false);
      });

    return () => {
      isMounted = false;
    };
  }, [rangeDays]);

  return {
    data: ADMIN_PREVIEW_MODE ? ADMIN_SUBSCRIPTIONS_PLACEHOLDER : data,
    isLoading: ADMIN_PREVIEW_MODE ? false : isLoading,
    error: ADMIN_PREVIEW_MODE ? null : error,
  };
}

export function useAdminSubscription(subscriptionId) {
  const [record, setRecord] = useState(null);
  const [isLoading, setIsLoading] = useState(!ADMIN_PREVIEW_MODE && Boolean(subscriptionId));
  const [error, setError] = useState(null);

  useEffect(() => {
    if (ADMIN_PREVIEW_MODE || !subscriptionId) return undefined;

    let isMounted = true;

    getAdminSubscriptionById(subscriptionId)
      .then((res) => {
        if (!isMounted) return;
        setRecord({ id: subscriptionId, value: res?.data ?? res ?? null });
        setError(null);
      })
      .catch((err) => {
        if (!isMounted) return;
        setError(err);
        if (err?.response?.status === 404) {
          setRecord({ id: subscriptionId, value: null });
        } else {
          toast.error(
            err?.response?.data?.message || err?.response?.data?.detail || "Failed to load subscription details"
          );
        }
      })
      .finally(() => {
        if (isMounted) setIsLoading(false);
      });

    return () => {
      isMounted = false;
    };
  }, [subscriptionId]);

  if (!subscriptionId) return { data: null, isLoading: false, error: null };
  if (ADMIN_PREVIEW_MODE) {
    const found = ADMIN_SUBSCRIPTIONS_PLACEHOLDER.activity.find((s) => s.id === subscriptionId);
    return {
      data: found ? { ...found, period: ADMIN_SUBSCRIPTIONS_PLACEHOLDER.period } : null,
      isLoading: false,
      error: null,
    };
  }

  return {
    data: record?.id === subscriptionId ? record.value : null,
    isLoading,
    error,
  };
}