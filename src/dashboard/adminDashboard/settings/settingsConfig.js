// Presentation config for the admin Settings page. Values come from
// useAdminSettings; this file only decides how they are labelled and worded.

export const SETTINGS_COPY = {
  title: "Settings",
  subtitle: "Manage your admin profile, security preferences and account access.",
  actionFailed: "Something went wrong. Please try again.",

  profileTitle: "Admin profile",
  profileSubtitle: "Your personal information and workspace identity.",
  profileFields: { name: "Full name", email: "Email address", organization: "Organization" },
  role: "Role",
  saveChanges: "Save changes",
  saving: "Saving...",
  profileSavedTitle: "Profile saved",
  profileSavedBody: "Your profile and preferences have been saved.",
  nameRequired: "Enter your full name.",
  emailInvalid: "Enter a valid email address.",

  notificationsTitle: "Notifications",
  manage: "Manage",
  preferenceDialogSubtitle: "Choose whether to receive these alerts.",
  deliveryChannel: "Delivery channel",
  enabled: "Enabled",
  disabled: "Disabled",
  noChannels: "No channels",
  notificationUpdated: (label) => `${label} updated`,

  securityTitle: "Security",
  twoFactor: "Two-factor authentication",
  lastPasswordChange: "Last password change",
  changePassword: "Change password",
  changePasswordFor: (email) => `Update the password for ${email}.`,
  passwordHint: "Use a password you do not use elsewhere.",
  updatePassword: "Update password",
  updatingPassword: "Updating...",
  passwordUpdated: "Password updated",
  currentPasswordRequired: "Enter your current password.",
  passwordUnchanged: "Choose a new password that is different from your current one.",
  passwordMismatch: "Passwords do not match. Try again.",
  activeSession: "Active session",
  thisDevice: "This device",
  sessionDevice: (browser, os) => `${browser} on ${os}`,
  reviewSessions: "Review sessions",
  sessionsTitle: "Active sessions",
  sessionsSubtitle: "Review where your account is signed in.",
  currentDevice: "Current device",
  activeNow: "Active now",
  lastActive: "Last active",
  noOtherSessions: "No other active sessions.",
  close: "Close",

  accountTitle: "Account settings",
  timeZone: "Time zone",
  language: "Language",
  timeZoneSubtitle: "Choose the time zone used to display dates and times.",
  languageSubtitle: "Your current account language.",
  preferencesSaved: "Preferences updated",
  accessTitle: "Account access",
  accessBody: "Request account deactivation through your organization owner. Other administrators retain access.",
  requestDeactivation: "Request deactivation",
  deactivationBody: "Your organization owner must review this request. Your account remains active until it is approved.",
  deactivationNote: "Other administrators retain access.",
  reasonLabel: "Reason (optional)",
  reasonPlaceholder: "Enter a reason for this request",
  sendRequest: "Send request",
  sendingRequest: "Sending...",
  cancel: "Cancel",
  deactivationRequested: "Deactivation request sent to your organization owner",
};

export const NOTIFICATION_LABELS = {
  criticalIncidents: "Critical incidents",
  failedDocuments: "Failed document alerts",
  weeklyDigest: "Weekly platform digest",
};

// Order and wording of delivery channels ("Email + in-app").
export const NOTIFICATION_CHANNELS = [
  { key: "email", label: "Email" },
  { key: "inApp", label: "In-app" },
];

export const LANGUAGES = [{ value: "en", label: "English" }];

export const TWO_FACTOR_STATUS = { true: "Enabled", false: "Disabled" };

export const PASSWORD_FIELDS = [
  { key: "current", label: "Current password", placeholder: "Enter current password", autoComplete: "current-password" },
  { key: "next", label: "New password", placeholder: "Enter new password", autoComplete: "new-password" },
  { key: "confirm", label: "Confirm new password", placeholder: "Re-enter new password", autoComplete: "new-password" },
];

// Same rules as the reset-password screen (src/landing/auth/ResetPassword.jsx).
export const PASSWORD_RULES = [
  { test: (p) => p.length >= 8, message: "Use at least 8 characters." },
  { test: (p) => /[a-z]/.test(p) && /[A-Z]/.test(p), message: "Use upper and lower case letters." },
  { test: (p) => /[0-9]/.test(p) || /[^A-Za-z0-9]/.test(p), message: "Include a number or symbol." },
];

// Time zones offered in the Time zone dialog (IANA names).
export const TIME_ZONES = ["Africa/Lagos", "Africa/Accra", "Africa/Johannesburg"];

// "Africa/Lagos" -> "UTC+1", "Africa/Accra" -> "UTC+0", from the browser's time-zone data.
export function utcOffsetLabel(timeZone, at = new Date()) {
  try {
    const part = new Intl.DateTimeFormat("en-US", { timeZone, timeZoneName: "shortOffset" })
      .formatToParts(at)
      .find((p) => p.type === "timeZoneName")?.value;
    if (!part) return null;
    const offset = part.replace(/^GMT/, "");
    return `UTC${offset || "+0"}`;
  } catch {
    return null;
  }
}
