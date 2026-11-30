import { useEffect, useRef, useState } from "react";
import { Link, NavLink, Outlet, useLocation, useNavigate } from "react-router-dom";
import { useCookies } from "react-cookie";
import { ChevronDown, LogOut, Menu, X } from "lucide-react";
import { BRAND } from "../../config/brand";
import { ADMIN_PREVIEW_MODE, AUTH_ROUTES } from "../../config/adminAuth";
import { ADMIN_PREVIEW_USER } from "./data/adminOverviewPlaceholder";
import {
  ADMIN_NAV_ITEMS,
  ADMIN_WORKSPACE_LABEL,
  adminPageTitle,
  findAdminNavItem,
} from "../../config/adminNavigation";
import { logout } from "../../services/auth.service";
import { getInitials } from "../../utils/format";

const SESSION_COOKIES = ["accessToken", "refreshToken", "userData"];

function toAdminIdentity(user = {}) {
  const name =
    user.name ||
    user.fullName ||
    [user.firstName, user.lastName].filter(Boolean).join(" ") ||
    user.email ||
    "";
  return {
    name,
    // Line under the name: the admin's role title, else their company or email.
    subtitle: user.title || user.roleTitle || user.company || user.companyName || user.email || "",
    initials: getInitials(name),
  };
}

const Avatar = ({ initials, className = "" }) => (
  <span
    className={`flex shrink-0 items-center justify-center rounded-full font-bold uppercase text-white ${className}`}
    aria-hidden="true"
  >
    {initials}
  </span>
);

const AdminSidebar = ({ identity, open, onClose }) => (
  <>
    {open && (
      <div className="fixed inset-0 z-40 bg-slate-900/40 lg:hidden" onClick={onClose} aria-hidden="true" />
    )}
    <aside
      className={`fixed inset-y-0 left-0 z-50 flex w-64 flex-col overflow-y-auto bg-white px-2 pb-6 pt-6 transition-transform duration-300 lg:translate-x-0 ${
        open ? "translate-x-0 shadow-2xl" : "-translate-x-full"
      }`}
    >
      <div className="flex items-start justify-between">
        <Link to={AUTH_ROUTES.ADMIN_DASHBOARD} onClick={onClose} className="flex items-center gap-1.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand-900 p-1.5">
            <img src={BRAND.logo} alt="" className="h-full w-full object-contain" />
          </span>
          <span className="text-[22px] font-extrabold uppercase tracking-tight text-brand-900">
            {BRAND.wordmark}
          </span>
        </Link>
        <button
          type="button"
          onClick={onClose}
          className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 lg:hidden"
          aria-label="Close navigation"
        >
          <X className="h-5 w-5" />
        </button>
      </div>
      <p className="mt-3 text-xs uppercase tracking-wide text-slate-500">{ADMIN_WORKSPACE_LABEL}</p>

      <nav className="mt-4 space-y-3" aria-label="Admin">
        {ADMIN_NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink key={item.to} to={item.to} end={!item.segment} onClick={onClose} className="group relative block">
              {({ isActive }) => (
                <>
                  {isActive && (
                    <span className="absolute inset-y-0 left-0 w-1 rounded-full bg-brand-800" aria-hidden="true" />
                  )}
                  <span
                    className={`ml-5 mr-7 flex items-center gap-2.5 rounded-lg px-3 py-2.5 text-[15px] font-semibold transition-colors ${
                      isActive
                        ? "bg-brand-800 text-white shadow-md shadow-brand-800/20"
                        : "text-brand-900 group-hover:bg-slate-100"
                    }`}
                  >
                    <Icon className="h-5 w-5 shrink-0" strokeWidth={1.75} />
                    {item.label}
                  </span>
                </>
              )}
            </NavLink>
          );
        })}
      </nav>

      {identity.name && (
        <div className="ml-6 mt-8 flex items-center gap-2.5">
          <Avatar initials={identity.initials} className="h-8 w-8 bg-brand-950 text-[11px]" />
          <div className="min-w-0">
            <p className="truncate text-[13px] font-bold text-slate-900">{identity.name}</p>
            {identity.subtitle && (
              <p className="truncate text-[11px] text-slate-700">{identity.subtitle}</p>
            )}
          </div>
        </div>
      )}
    </aside>
  </>
);

const AdminHeader = ({ title, identity, onOpenMenu, onSignOut }) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef(null);

  useEffect(() => {
    if (!menuOpen) return undefined;
    const close = (e) => {
      if (e.type === "keydown" ? e.key === "Escape" : !menuRef.current?.contains(e.target)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", close);
    document.addEventListener("keydown", close);
    return () => {
      document.removeEventListener("mousedown", close);
      document.removeEventListener("keydown", close);
    };
  }, [menuOpen]);

  return (
    <header className="flex items-center justify-between gap-3 rounded-2xl bg-white py-2.5 pl-4 pr-6 sm:pl-6">
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={onOpenMenu}
          className="-ml-1 rounded-lg p-1.5 text-brand-900 hover:bg-slate-100 lg:hidden"
          aria-label="Open navigation"
        >
          <Menu className="h-5 w-5" />
        </button>
        <h1 className="text-[17px] font-bold text-brand-900">{title}</h1>
      </div>

      <div className="relative" ref={menuRef}>
        <button
          type="button"
          onClick={() => setMenuOpen((v) => !v)}
          aria-haspopup="menu"
          aria-expanded={menuOpen}
          className="flex cursor-pointer items-center gap-1.5 rounded-lg border border-slate-200 px-4 py-2 transition-colors hover:bg-slate-50"
        >
          <Avatar initials={identity.initials} className="h-7 w-7 bg-brand-900 text-[11px]" />
          <span className="hidden max-w-[180px] truncate text-[15px] font-bold text-brand-900 sm:block">
            {identity.name}
          </span>
          <ChevronDown className={`h-4 w-4 text-brand-900 transition-transform ${menuOpen ? "rotate-180" : ""}`} />
        </button>

        {menuOpen && (
          <div role="menu" className="absolute right-0 z-30 mt-2 w-56 rounded-xl border border-slate-200 bg-white p-1.5 shadow-xl">
            <div className="border-b border-slate-100 px-3 pb-2.5 pt-1.5">
              <p className="truncate text-sm font-bold text-slate-900">{identity.name}</p>
              {identity.subtitle && (
                <p className="truncate text-xs text-slate-500">{identity.subtitle}</p>
              )}
            </div>
            <button
              type="button"
              role="menuitem"
              onClick={onSignOut}
              className="mt-1 flex w-full cursor-pointer items-center gap-2 rounded-lg px-3 py-2 text-sm font-semibold text-red-600 hover:bg-red-50"
            >
              <LogOut className="h-4 w-4" />
              Sign out
            </button>
          </div>
        )}
      </div>
    </header>
  );
};

const AdminLayout = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [cookies, , removeCookie] = useCookies(SESSION_COOKIES);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // In design preview, show the placeholder admin rather than whoever is signed in.
  const identity = toAdminIdentity(ADMIN_PREVIEW_MODE ? ADMIN_PREVIEW_USER : cookies.userData);
  const activeItem = findAdminNavItem(location.pathname);

  // Preview never touches session cookies, so an open user session survives.
  const handleSignOut = () =>
    ADMIN_PREVIEW_MODE
      ? navigate(AUTH_ROUTES.ADMIN_SIGN_IN)
      : logout(
      () => SESSION_COOKIES.forEach((name) => removeCookie(name, { path: "/" })),
      AUTH_ROUTES.ADMIN_SIGN_IN
    );

  return (
    <div className="min-h-screen bg-canvas text-slate-800">
      <AdminSidebar identity={identity} open={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      <div className="px-3 py-4 sm:px-6 sm:py-6 lg:ml-64">
        <AdminHeader
          title={adminPageTitle(activeItem)}
          identity={identity}
          onOpenMenu={() => setSidebarOpen(true)}
          onSignOut={handleSignOut}
        />
        <main className="mt-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;
