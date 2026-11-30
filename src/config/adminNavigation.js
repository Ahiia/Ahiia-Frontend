import {
  LayoutGrid,
  UsersRound,
  ChartColumnBig,
  FileCodeCorner,
  Sparkles,
  UserRound,
  ShieldPlus,
  Settings,
} from "lucide-react";
import { AUTH_ROUTES } from "./adminAuth";

const base = AUTH_ROUTES.ADMIN_DASHBOARD;

// `segment` is the child route under the admin base; "" is the index (Overview).
export const ADMIN_NAV_ITEMS = [
  { segment: "", label: "Overview", icon: LayoutGrid },
  { segment: "users", label: "Users", icon: UsersRound, breadcrumb: true },
  { segment: "subscriptions", label: "Subscriptions", icon: ChartColumnBig, breadcrumb: true },
  { segment: "documents", label: "Documents", icon: FileCodeCorner, breadcrumb: true },
  { segment: "ai-usage", label: "AI Usage", icon: Sparkles },
  { segment: "referrals", label: "Referrals", icon: UserRound },
  { segment: "your-referrals", label: "Your referrals", icon: UserRound },
  { segment: "system-health", label: "System Health", icon: ShieldPlus },
  { segment: "settings", label: "Settings", icon: Settings },
].map((item) => ({ ...item, to: item.segment ? `${base}/${item.segment}` : base }));

export function findAdminNavItem(pathname) {
  const path = pathname.replace(/\/+$/, "") || "/";
  return (
    ADMIN_NAV_ITEMS.find((item) => item.segment && path.startsWith(item.to)) ||
    ADMIN_NAV_ITEMS.find((item) => !item.segment)
  );
}

export const ADMIN_WORKSPACE_LABEL = "Admin Workspace";
export const ADMIN_BREADCRUMB_ROOT = "Admin";

// Header title: "Admin / Users" for items marked `breadcrumb`, otherwise the label.
export const adminPageTitle = (item) =>
  item.breadcrumb ? `${ADMIN_BREADCRUMB_ROOT} / ${item.label}` : item.label;
