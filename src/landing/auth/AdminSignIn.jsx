import { useState } from "react";
import { Link, Navigate, useLocation, useNavigate } from "react-router-dom";
import { useCookies } from "react-cookie";
import { toast } from "react-toastify";
import { HiOutlineEye, HiOutlineEyeSlash, HiShieldCheck } from "react-icons/hi2";
import { login } from "../../services/auth.service";
import { normalizeTokens } from "../../api/tokenRefresh";
import { BRAND } from "../../config/brand";
import {
  ADMIN_PREVIEW_MODE,
  ADMIN_ROLE,
  ADMIN_SIGN_IN_CONTENT as copy,
  AUTH_ROUTES,
} from "../../config/adminAuth";
import { hasRole } from "../../utils/roles";

const inputClass =
  "w-full rounded-xl border border-slate-200 bg-slate-50 px-5 py-4 text-base text-slate-800 placeholder:text-slate-400 outline-none transition duration-200 focus:border-brand-800 focus:bg-white focus:ring-2 focus:ring-brand-800/20";

const AdminSignIn = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [cookies, setCookie] = useCookies(["accessToken", "refreshToken", "userData"]);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  // Already signed in as an admin — skip the form.
  if (cookies.accessToken && hasRole(cookies.userData, ADMIN_ROLE)) {
    return <Navigate to={AUTH_ROUTES.ADMIN_DASHBOARD} replace />;
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (ADMIN_PREVIEW_MODE) {
      navigate(AUTH_ROUTES.ADMIN_DASHBOARD);
      return;
    }
    setLoading(true);
    try {
      const session = normalizeTokens(await login({ email: email.trim(), password }));
      if (!session.accessToken) throw new Error(copy.noToken);

      if (!hasRole(session.user, ADMIN_ROLE)) {
        toast.error(copy.notAuthorized);
        return;
      }

      const cookieOptions = { path: "/" };
      setCookie("accessToken", session.accessToken, cookieOptions);
      if (session.refreshToken) setCookie("refreshToken", session.refreshToken, cookieOptions);
      setCookie("userData", session.user, cookieOptions);

      toast.success(copy.success);
      const from = location.state?.from;
      navigate(
        from && from.startsWith(AUTH_ROUTES.ADMIN_DASHBOARD) ? from : AUTH_ROUTES.ADMIN_DASHBOARD,
        { replace: true }
      );
    } catch (error) {
      const { status, data } = error?.response || {};
      if (status === 403 && data?.code === "EMAIL_NOT_VERIFIED") {
        toast.info(copy.unverified);
        navigate(AUTH_ROUTES.VERIFY_EMAIL, { state: { email, reason: "unverified" } });
        return;
      }
      toast.error(data?.message || error?.message || copy.genericError);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen w-full flex-col bg-white lg:flex-row">
      {/* Brand panel */}
      <aside className="relative flex items-center justify-center overflow-hidden bg-gradient-to-br from-brand-950 via-brand-900 to-brand-800 px-6 py-12 sm:py-16 lg:w-1/2 lg:py-0">
        <div className="pointer-events-none absolute left-1/2 top-1/2 h-[480px] w-[480px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-indigo-400/10 blur-3xl" />
        <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full border border-white/5" />
        <div className="pointer-events-none absolute -bottom-16 -left-10 h-60 w-60 rotate-45 border border-white/5" />

        <div className="relative flex max-w-lg flex-col items-center text-center">
          <Link
            to={AUTH_ROUTES.HOME}
            aria-label={`${BRAND.name} home`}
            className="flex h-40 w-40 flex-col items-center justify-center gap-3 rounded-3xl border border-white/10 bg-white/10 shadow-2xl backdrop-blur-sm transition hover:bg-white/15 sm:h-52 sm:w-52 lg:h-64 lg:w-64"
          >
            <img src={BRAND.logo} alt={`${BRAND.name} logo`} className="h-14 w-14 sm:h-20 sm:w-20" />
            <span className="text-lg font-bold tracking-wide text-white sm:text-2xl">
              {BRAND.wordmark}
            </span>
          </Link>

          <h1 className="mt-8 text-3xl font-bold text-white sm:text-4xl lg:mt-12 lg:text-5xl">
            {copy.portalTitle}
          </h1>
          <p className="mt-4 text-base leading-relaxed text-indigo-100/90 sm:text-lg lg:text-xl">
            {copy.portalDescription}
          </p>
        </div>
      </aside>

      {/* Form panel */}
      <main className="flex flex-1 items-center justify-center px-4 py-10 sm:px-10 lg:py-0">
        <div className="w-full max-w-xl">
          <span className="inline-flex items-center gap-2 rounded-full bg-indigo-50 px-4 py-1.5 text-sm font-semibold uppercase tracking-wider text-brand-800">
            <HiShieldCheck className="h-4 w-4" />
            {copy.badge}
          </span>
          <h2 className="mt-4 text-3xl font-bold text-brand-950 sm:text-4xl">{copy.heading}</h2>
          <p className="mt-2 text-base text-slate-500 sm:text-lg">{copy.subheading}</p>

          <form onSubmit={handleSubmit} className="mt-8 space-y-6 sm:mt-10">
            <div>
              <label htmlFor="admin-email" className="mb-2 block text-base font-semibold text-slate-800">
                {copy.emailLabel}
              </label>
              <input
                id="admin-email"
                type="email"
                autoComplete="username"
                required={!ADMIN_PREVIEW_MODE}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={copy.emailPlaceholder}
                className={inputClass}
              />
            </div>

            <div>
              <label htmlFor="admin-password" className="mb-2 block text-base font-semibold text-slate-800">
                {copy.passwordLabel}
              </label>
              <div className="relative">
                <input
                  id="admin-password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="current-password"
                  required={!ADMIN_PREVIEW_MODE}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder={copy.passwordPlaceholder}
                  className={`${inputClass} pr-14`}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 transition-colors hover:text-slate-600"
                >
                  {showPassword ? (
                    <HiOutlineEyeSlash className="h-5 w-5" />
                  ) : (
                    <HiOutlineEye className="h-5 w-5" />
                  )}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full cursor-pointer rounded-xl bg-brand-900 py-4 text-lg font-semibold text-white shadow-lg shadow-brand-900/25 transition duration-200 hover:bg-brand-800 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-50"
            >
              {loading ? (
                <span className="flex items-center justify-center gap-2">
                  <span className="h-5 w-5 animate-spin rounded-full border-2 border-white border-t-transparent" />
                  {copy.submitting}
                </span>
              ) : (
                copy.submit
              )}
            </button>
          </form>

          {ADMIN_PREVIEW_MODE && (
            <p className="mt-4 text-center text-sm text-slate-500">{copy.previewNotice}</p>
          )}
        </div>
      </main>
    </div>
  );
};

export default AdminSignIn;
