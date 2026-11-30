import { BrowserRouter, Route, Routes, Navigate } from "react-router-dom";
import Landing from "./landing/Landing";
import ScrollToTop from "./ScrollToTop";
import Home from "./landing/pages/Home";
import About from "./landing/pages/About";
import Contact from "./landing/pages/Contact";
import TermsOfService from "./landing/pages/TermsOfService";
import PrivacyPolicy from "./landing/pages/PrivacyPolicy";
import Signup from "./landing/auth/Signup";
import Login from "./landing/auth/Login";
import Otp from "./landing/auth/Otp";
import ResetPassword from "./landing/auth/ResetPassword";
import ForgotPassword from "./landing/auth/ForgotPassword";
import Onboarding from "./landing/auth/Onboarding";
import DashboardLanding from "./dashboard/DashboardLanding";
import Overview from "./dashboard/userDashboard/Overview";
import Documents from "./dashboard/userDashboard/Documents";
import CreateDocument from "./dashboard/userDashboard/CreateDocument";
import Analytics from "./dashboard/userDashboard/Analytics";
import CompanyProfile from "./dashboard/userDashboard/CompanyProfile";
import BrandKit from "./dashboard/userDashboard/BrandKit";
import SettingsLanding from "./dashboard/userDashboard/settings/SettingsLanding";
import AccountSettings from "./dashboard/userDashboard/settings/AccountSettings";
import SecuritySettings from "./dashboard/userDashboard/settings/SecuritySettings";
import NotificationSettings from "./dashboard/userDashboard/settings/NotificationSettings";
import Help from "./dashboard/userDashboard/Help";
import AdminOverview from "./dashboard/adminDashboard/AdminOverview";
import { ToastContainer } from "react-toastify";
import DocumentSetup from "./dashboard/userDashboard/DocumentSetup";
import DocumentWorkspace from "./dashboard/userDashboard/DocumentWorkspace";
import AuthGuard from "./components/AuthGuard";
import PageMetadata from "./seo/PageMetadata.jsx";
import Pricing from "./landing/pages/Pricing";
import Billing from "./dashboard/userDashboard/Billing";
import AdminSignIn from "./landing/auth/AdminSignIn";
import { ADMIN_PREVIEW_MODE, ADMIN_ROLE, AUTH_ROUTES } from "./config/adminAuth";
import { ADMIN_NAV_ITEMS } from "./config/adminNavigation";
import AdminLayout from "./dashboard/adminDashboard/AdminLayout";
import AdminSectionPlaceholder from "./dashboard/adminDashboard/AdminSectionPlaceholder";
import AdminUsers from "./dashboard/adminDashboard/users/AdminUsers";
import UserDetailDrawer from "./dashboard/adminDashboard/users/UserDetailDrawer";
import AdminAiUsage from "./dashboard/adminDashboard/aiUsage/AdminAiUsage";
import AdminDocuments from "./dashboard/adminDashboard/documents/AdminDocuments";
import AdminSubscriptions from "./dashboard/adminDashboard/subscriptions/AdminSubscriptions";
import SubscriptionDetail from "./dashboard/adminDashboard/subscriptions/SubscriptionDetail";
import AiRequestDetail from "./dashboard/adminDashboard/aiUsage/AiRequestDetail";
import AdminReferrals from "./dashboard/adminDashboard/referrals/AdminReferrals";
import ReferralDetail from "./dashboard/adminDashboard/referrals/ReferralDetail";
import AdminSystemHealth from "./dashboard/adminDashboard/systemHealth/AdminSystemHealth";
import IncidentDetail from "./dashboard/adminDashboard/systemHealth/IncidentDetail";
import AdminSettings from "./dashboard/adminDashboard/settings/AdminSettings";

// Admin sections with real pages (routed explicitly below).
const BUILT_ADMIN_SECTIONS = new Set(["users", "subscriptions", "documents", "ai-usage", "referrals", "system-health", "settings"]);

const App = () => {
  return (
    <BrowserRouter>
      <PageMetadata />
      <ScrollToTop />
      <ToastContainer />
      <Routes>
        <Route path="/signup" element={<Signup />} />
        <Route path="/login" element={<Login />} />
        <Route path="/otp" element={<Otp />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/reset-password/:token" element={<ResetPassword />} />
        <Route path="/onboarding" element={<Onboarding />} />
        <Route path={AUTH_ROUTES.ADMIN_SIGN_IN} element={<AdminSignIn />} />

        {/* User Dashboard */}
        <Route
          path="/dashboard"
          element={
            <AuthGuard>
              <DashboardLanding role="user" />
            </AuthGuard>
          }
        >
          <Route index element={<Overview />} />
          <Route path="overview" element={<Overview />} />
          <Route path="documents" element={<Documents />} />
          <Route path="documents/:documentId" element={<DocumentWorkspace />} />
          <Route path="document/:documentId" element={<DocumentWorkspace />} />
          <Route path="create-document" element={<CreateDocument />} />
          <Route
            path="create-document/:templateId"
            element={<DocumentSetup />}
          />
          <Route path="analytics" element={<Analytics />} />
          <Route path="company-profile" element={<CompanyProfile />} />
          <Route path="brand-kit" element={<BrandKit />} />
          <Route path="billing" element={<Billing />} />
          <Route path="billing/return" element={<Billing />} />

          {/* Settings — landing holds the tab navlinks, children render in its Outlet */}
          <Route path="settings" element={<SettingsLanding />}>
            <Route index element={<Navigate to="account" replace />} />
            <Route path="account" element={<AccountSettings />} />
            <Route path="security" element={<SecuritySettings />} />
            <Route path="notifications" element={<NotificationSettings />} />
          </Route>

          <Route path="help" element={<Help />} />
        </Route>

        {/* Admin Dashboard using the exact same structure */}
        <Route
          path={AUTH_ROUTES.ADMIN_DASHBOARD}
          element={
            ADMIN_PREVIEW_MODE ? (
              <AdminLayout />
            ) : (
              <AuthGuard role={ADMIN_ROLE} signInPath={AUTH_ROUTES.ADMIN_SIGN_IN}>
                <AdminLayout />
              </AuthGuard>
            )
          }
        >
          <Route index element={<AdminOverview />} />
          <Route path="users" element={<AdminUsers />}>
            <Route path=":userId" element={<UserDetailDrawer />} />
          </Route>
          <Route path="subscriptions" element={<AdminSubscriptions />} />
          <Route path="subscriptions/:subscriptionId" element={<SubscriptionDetail />} />
          <Route path="documents" element={<AdminDocuments />} />
          <Route path="ai-usage" element={<AdminAiUsage />} />
          <Route path="ai-usage/:requestId" element={<AiRequestDetail />} />
          <Route path="referrals" element={<AdminReferrals />} />
          <Route path="referrals/:referralId" element={<ReferralDetail />} />
          <Route path="system-health" element={<AdminSystemHealth />} />
          <Route path="system-health/:incidentId" element={<IncidentDetail />} />
          <Route path="settings" element={<AdminSettings />} />
          {/* Sections not designed yet show a "coming soon" card */}
          {ADMIN_NAV_ITEMS.filter((item) => item.segment && !BUILT_ADMIN_SECTIONS.has(item.segment)).map((item) => (
            <Route key={item.segment} path={item.segment} element={<AdminSectionPlaceholder />} />
          ))}
          <Route path="*" element={<Navigate to={AUTH_ROUTES.ADMIN_DASHBOARD} replace />} />
        </Route>

        <Route element={<Landing />}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/pricing" element={<Pricing />} />
          <Route path="/terms" element={<TermsOfService />} />
          <Route path="/privacy" element={<PrivacyPolicy />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
};

export default App;
