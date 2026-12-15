import { useCallback, useEffect, useMemo, useState } from "react";
import { toast } from "react-toastify";
import { ADMIN_PREVIEW_MODE } from "../config/adminAuth";
import {
  ADMIN_USER_STATS_PLACEHOLDER,
  ADMIN_USERS_PLACEHOLDER,
} from "../dashboard/adminDashboard/data/adminUsersPlaceholder";
import { getAdminUserDetailPlaceholder } from "../dashboard/adminDashboard/data/adminUserDetailPlaceholder";
import {
  deleteAdminUser,
  getAdminUserById,
  getAdminUsers,
  getAdminUserStats,
  updateAdminUserStatus,
} from "../services/admin.service";

export function useAdminUserStats(rangeDays) {
  const [data, setData] = useState(ADMIN_USER_STATS_PLACEHOLDER);
  const [isLoading, setIsLoading] = useState(!ADMIN_PREVIEW_MODE);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (ADMIN_PREVIEW_MODE) return undefined;

    let isMounted = true;

    getAdminUserStats({ range: rangeDays })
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
        toast.error(err?.response?.data?.message || err?.response?.data?.detail || "Failed to load user statistics");
      })
      .finally(() => {
        if (isMounted) setIsLoading(false);
      });

    return () => {
      isMounted = false;
    };
  }, [rangeDays]);

  return {
    data: ADMIN_PREVIEW_MODE ? ADMIN_USER_STATS_PLACEHOLDER : data,
    isLoading: ADMIN_PREVIEW_MODE ? false : isLoading,
    error: ADMIN_PREVIEW_MODE ? null : error,
  };
}

export function useAdminUserList({ page, pageSize, search, status }) {
  const [data, setData] = useState(() => ({
    items: [],
    total: 0,
    page,
    pageSize,
  }));
  const [isLoading, setIsLoading] = useState(!ADMIN_PREVIEW_MODE);
  const [error, setError] = useState(null);

  const previewData = useMemo(() => {
    const start = (page - 1) * pageSize;
    return {
      items: ADMIN_USERS_PLACEHOLDER.slice(start, start + pageSize),
      total: ADMIN_USERS_PLACEHOLDER.length,
      page,
      pageSize,
    };
  }, [page, pageSize]);

  useEffect(() => {
    if (ADMIN_PREVIEW_MODE) return undefined;

    let isMounted = true;
    const params = { page, pageSize, limit: pageSize };
    if (search) params.search = search;
    if (status) params.status = status;

    getAdminUsers(params)
      .then((res) => {
        if (!isMounted) return;
        const payload = res?.data ?? res;
        setData({
          items: Array.isArray(payload?.items) ? payload.items : [],
          total: typeof payload?.total === "number" ? payload.total : 0,
          page: payload?.page ?? page,
          pageSize: payload?.pageSize ?? pageSize,
        });
        setError(null);
      })
      .catch((err) => {
        if (!isMounted) return;
        setError(err);
        toast.error(err?.response?.data?.message || err?.response?.data?.detail || "Failed to load users");
      })
      .finally(() => {
        if (isMounted) setIsLoading(false);
      });

    return () => {
      isMounted = false;
    };
  }, [page, pageSize, search, status]);

  return {
    data: ADMIN_PREVIEW_MODE ? previewData : data,
    isLoading: ADMIN_PREVIEW_MODE ? false : isLoading,
    error: ADMIN_PREVIEW_MODE ? null : error,
  };
}

export function useAdminUserDetail(userId) {
  const [record, setRecord] = useState(null);
  const [isLoading, setIsLoading] = useState(!ADMIN_PREVIEW_MODE && Boolean(userId));
  const [error, setError] = useState(null);

  useEffect(() => {
    if (ADMIN_PREVIEW_MODE || !userId) return undefined;

    let isMounted = true;

    getAdminUserById(userId)
      .then((res) => {
        if (!isMounted) return;
        setRecord({ id: userId, value: res?.data ?? res ?? null });
        setError(null);
      })
      .catch((err) => {
        if (!isMounted) return;
        setError(err);
        if (err?.response?.status === 404) {
          setRecord({ id: userId, value: null });
        } else {
          toast.error(err?.response?.data?.message || err?.response?.data?.detail || "Failed to load user details");
        }
      })
      .finally(() => {
        if (isMounted) setIsLoading(false);
      });

    return () => {
      isMounted = false;
    };
  }, [userId]);

  if (!userId) return { data: null, isLoading: false, error: null };
  if (ADMIN_PREVIEW_MODE) {
    return { data: getAdminUserDetailPlaceholder(userId), isLoading: false, error: null };
  }

  return {
    data: record?.id === userId ? record.value : null,
    isLoading,
    error,
  };
}

export function useAdminUserActions() {
  const setStatus = useCallback(async (userId, status) => {
    if (ADMIN_PREVIEW_MODE) return { id: userId, status };
    const res = await updateAdminUserStatus(userId, { status });
    return res?.data ?? res;
  }, []);

  const remove = useCallback(async (userId) => {
    if (ADMIN_PREVIEW_MODE) return { id: userId };
    const res = await deleteAdminUser(userId);
    return res?.data ?? res ?? { id: userId };
  }, []);

  return { setStatus, remove };
}