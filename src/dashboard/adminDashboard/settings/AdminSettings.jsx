import useAdminSettings, { useAdminSettingsActions } from "../../../hooks/useAdminSettings";
import AdminPageHeader from "../components/AdminPageHeader";
import AdminDataFooter from "../components/AdminDataFooter";
import AccountSettingsCard from "./AccountSettingsCard";
import NotificationsCard from "./NotificationsCard";
import ProfileCard from "./ProfileCard";
import SecurityCard from "./SecurityCard";
import { SETTINGS_COPY as copy } from "./settingsConfig";

const AdminSettings = () => {
  const { data } = useAdminSettings();
  const actions = useAdminSettingsActions();

  return (
    <div className="space-y-6">
      <AdminPageHeader title={copy.title} subtitle={copy.subtitle} />

      <ProfileCard profile={data.profile} onSave={actions.saveProfile} />

      <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-2">
        <NotificationsCard notifications={data.notifications} onUpdate={actions.updateNotification} />
        <SecurityCard
          security={data.security}
          email={data.profile?.email}
          onChangePassword={actions.changePassword}
        />
      </div>

      <AccountSettingsCard
        preferences={data.preferences}
        onUpdatePreferences={actions.updatePreferences}
        onRequestDeactivation={actions.requestDeactivation}
      />

      <AdminDataFooter period={data.period} />
    </div>
  );
};

export default AdminSettings;
