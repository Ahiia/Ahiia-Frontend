import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { ADMIN_PREVIEW_MODE } from "../config/adminAuth";
import { ADMIN_REFERRALS_PLACEHOLDER } from "../dashboard/adminDashboard/data/adminReferralsPlaceholder";
import { getAdminReferralById, getAdminReferrals } from "../services/admin.service";

export default function useAdminReferrals(rangeDays) {
  const [data, setData] = useState(ADMIN_REFERRALS_PLACEHOLDER);
  const [isLoading, setIsLoading] = useState(!ADMIN_PREVIEW_MODE);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (ADMIN_PREVIEW_MODE) return undefined;

    let isMounted = true;

    getAdminReferrals({ range: rangeDays })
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
        toast.error(err?.response?.data?.message || err?.response?.data?.detail || "Failed to load referrals");
      })
      .finally(() => {
        if (isMounted) setIsLoading(false);
      });

    return () => {
      isMounted = false;
    };
  }, [rangeDays]);

  return {
    data: ADMIN_PREVIEW_MODE ? ADMIN_REFERRALS_PLACEHOLDER : data,
    isLoading: ADMIN_PREVIEW_MODE ? false : isLoading,
    error: ADMIN_PREVIEW_MODE ? null : error,
  };
}

export function useAdminReferral(referralId) {
  const [record, setRecord] = useState(null);
  const [isLoading, setIsLoading] = useState(!ADMIN_PREVIEW_MODE && Boolean(referralId));
  const [error, setError] = useState(null);

  useEffect(() => {
    if (ADMIN_PREVIEW_MODE || !referralId) return undefined;

    let isMounted = true;

    getAdminReferralById(referralId)
      .then((res) => {
        if (!isMounted) return;
        setRecord({ id: referralId, value: res?.data ?? res ?? null });
        setError(null);
      })
      .catch((err) => {
        if (!isMounted) return;
        setError(err);
        if (err?.response?.status === 404) {
          setRecord({ id: referralId, value: null });
        } else {
          toast.error(
            err?.response?.data?.message || err?.response?.data?.detail || "Failed to load referral details"
          );
        }
      })
      .finally(() => {
        if (isMounted) setIsLoading(false);
      });

    return () => {
      isMounted = false;
    };
  }, [referralId]);

  if (!referralId) return { data: null, isLoading: false, error: null };
  if (ADMIN_PREVIEW_MODE) {
    const referral = ADMIN_REFERRALS_PLACEHOLDER.history.find((r) => r.id === referralId);
    return {
      data: referral ? { ...referral, period: ADMIN_REFERRALS_PLACEHOLDER.period } : null,
      isLoading: false,
      error: null,
    };
  }

  return {
    data: record?.id === referralId ? record.value : null,
    isLoading,
    error,
  };
}