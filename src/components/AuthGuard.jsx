import { Navigate, useLocation } from "react-router-dom";
import { useCookies } from "react-cookie";
import { AUTH_ROUTES } from "../config/adminAuth";
import { hasRole } from "../utils/roles";

export default function AuthGuard({
  children,
  role,
  signInPath = AUTH_ROUTES.USER_SIGN_IN,
  unauthorizedPath = AUTH_ROUTES.USER_DASHBOARD,
}) {
  const [cookies] = useCookies(["accessToken", "userData"]);
  const location = useLocation();

  if (!cookies.accessToken) {
    return <Navigate to={signInPath} replace state={{ from: location.pathname + location.search + location.hash }} />;
  }

  if (!hasRole(cookies.userData, role)) {
    return <Navigate to={unauthorizedPath} replace />;
  }

  return children;
}
