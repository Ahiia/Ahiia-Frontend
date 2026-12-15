import { api } from "../api/api";
import { ENDPOINTS } from "../api/endpoints";

/** Fetch admin overview metrics, growth trend, subscription breakdown, and recent activity. */
export const getAdminOverview = async (params = {}) => {
  const response = await api.get(ENDPOINTS.ADMIN_OVERVIEW, { params });
  return response.data;
};

/** Fetch admin user statistics, growth series, and account distribution. */
export const getAdminUserStats = async (params = {}) => {
  const response = await api.get(ENDPOINTS.ADMIN_USER_STATS, { params });
  return response.data;
};

/** Fetch paginated admin user list. */
export const getAdminUsers = async (params = {}) => {
  const response = await api.get(ENDPOINTS.ADMIN_USERS, { params });
  return response.data;
};

/** Fetch full user detail record by user ID. */
export const getAdminUserById = async (id) => {
  const response = await api.get(ENDPOINTS.ADMIN_USER_BY_ID(id));
  return response.data;
};

/** Permanently delete a user account by ID. */
export const deleteAdminUser = async (id) => {
  const response = await api.delete(ENDPOINTS.ADMIN_USER_BY_ID(id));
  return response.data;
};

/** Update a user's status (e.g., { status: "active" | "suspended" }). */
export const updateAdminUserStatus = async (id, payload) => {
  const response = await api.patch(ENDPOINTS.ADMIN_USER_STATUS(id), payload);
  return response.data;
};

/** Fetch admin document metrics, growth, type breakdown, and activity log. */
export const getAdminDocuments = async (params = {}) => {
  const response = await api.get(ENDPOINTS.ADMIN_DOCUMENTS, { params });
  return response.data;
};

/** Fetch paginated admin document generations. */
export const getAdminGenerations = async (params = {}) => {
  const response = await api.get(ENDPOINTS.ADMIN_GENERATIONS, { params });
  return response.data;
};

/** Fetch admin subscription metrics, growth series, and subscription activity. */
export const getAdminSubscriptions = async (params = {}) => {
  const response = await api.get(ENDPOINTS.ADMIN_SUBSCRIPTIONS, { params });
  return response.data;
};

/** Fetch full subscription detail record by subscription ID. */
export const getAdminSubscriptionById = async (subscriptionId) => {
  const response = await api.get(ENDPOINTS.ADMIN_SUBSCRIPTION_BY_ID(subscriptionId));
  return response.data;
};

/** Fetch admin AI usage metrics, request volume, performance breakdown, and error logs. */
export const getAdminAiUsage = async (params = {}) => {
  const response = await api.get(ENDPOINTS.ADMIN_AI_USAGE, { params });
  return response.data;
};

/** Fetch full AI request log detail and linked incident by request ID. */
export const getAdminAiRequestById = async (requestId) => {
  const response = await api.get(ENDPOINTS.ADMIN_AI_REQUEST_BY_ID(requestId));
  return response.data;
};

/** Queue a retry for a failed AI request. */
export const retryAdminAiRequest = async (requestId) => {
  const response = await api.post(ENDPOINTS.ADMIN_AI_REQUEST_RETRY(requestId));
  return response.data;
};

/** Fetch admin referral summary, growth series, and referral history. */
export const getAdminReferrals = async (params = {}) => {
  const response = await api.get(ENDPOINTS.ADMIN_REFERRALS, { params });
  return response.data;
};

/** Fetch full referral record by referral ID. */
export const getAdminReferralById = async (referralId) => {
  const response = await api.get(ENDPOINTS.ADMIN_REFERRAL_BY_ID(referralId));
  return response.data;
};

/** Fetch admin system health summary, uptime series, service statuses, and incidents. */
export const getAdminSystemHealth = async (params = {}) => {
  const response = await api.get(ENDPOINTS.ADMIN_SYSTEM_HEALTH, { params });
  return response.data;
};

/** Fetch full incident report by incident ID. */
export const getAdminIncidentById = async (incidentId) => {
  const response = await api.get(ENDPOINTS.ADMIN_INCIDENT_BY_ID(incidentId));
  return response.data;
};

/** Fetch admin settings (profile, notifications, security, preferences). */
export const getAdminSettings = async () => {
  const response = await api.get(ENDPOINTS.ADMIN_SETTINGS);
  return response.data;
};

/** Update admin profile settings. */
export const updateAdminSettingsProfile = async (payload) => {
  const response = await api.patch(ENDPOINTS.ADMIN_SETTINGS_PROFILE, payload);
  return response.data;
};

/** Update an admin notification preference by key. */
export const updateAdminSettingsNotification = async (key, payload) => {
  const response = await api.patch(ENDPOINTS.ADMIN_SETTINGS_NOTIFICATION(key), payload);
  return response.data;
};

/** Update admin regional/language preferences. */
export const updateAdminSettingsPreferences = async (payload) => {
  const response = await api.patch(ENDPOINTS.ADMIN_SETTINGS_PREFERENCES, payload);
  return response.data;
};

/** Submit an admin account deactivation request. */
export const requestAdminDeactivation = async (payload) => {
  const response = await api.post(ENDPOINTS.ADMIN_SETTINGS_DEACTIVATION, payload);
  return response.data;
};