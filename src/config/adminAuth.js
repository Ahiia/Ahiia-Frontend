import { BRAND } from "./brand";

export const ADMIN_ROLE = "Admin";

// Design preview: VITE_ADMIN_PREVIEW=true skips admin sign-in and the /admin
// guard so the dashboard can be viewed before the backend is wired up.
// It never creates or clears session cookies, so user login is unaffected.
export const ADMIN_PREVIEW_MODE = import.meta.env.VITE_ADMIN_PREVIEW === "true";

export const AUTH_ROUTES = {
  HOME: "/",
  USER_SIGN_IN: "/login",
  USER_DASHBOARD: "/dashboard",
  VERIFY_EMAIL: "/otp",
  ADMIN_SIGN_IN: "/admin-sign-in",
  ADMIN_DASHBOARD: "/admin",
};

export const ADMIN_SIGN_IN_CONTENT = {
  badge: "Secure Login",
  heading: "Welcome Back",
  subheading: "Please enter your details to sign in.",
  portalTitle: "Admin Portal",
  portalDescription: `Secure access to the ${BRAND.name} management dashboard. Monitor performance, manage users, and oversee operations.`,
  emailLabel: "Email Address",
  emailPlaceholder: `admin@${BRAND.domain}`,
  passwordLabel: "Password",
  passwordPlaceholder: "Enter your password",
  submit: "Sign In to Dashboard",
  submitting: "Signing in...",
  previewNotice: "Design preview — sign-in is skipped.",
  success: "Welcome back, admin",
  notAuthorized:
    "This account does not have admin access. Use the regular sign-in instead.",
  noToken: "Sign-in succeeded, but no session token was returned by the server.",
  unverified: "Please verify your email. We've sent a fresh code.",
  genericError: "Failed to sign in",
};
