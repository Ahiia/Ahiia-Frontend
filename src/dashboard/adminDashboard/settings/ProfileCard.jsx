import { useState } from "react";
import { toast } from "react-toastify";
import { joinParts } from "../../../utils/format";
import MessageDialog from "../components/MessageDialog";
import SettingsCard from "./SettingsCard";
import { SETTINGS_COPY as copy } from "./settingsConfig";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const FIELDS = [
  { key: "name", type: "text", autoComplete: "name" },
  { key: "email", type: "email", autoComplete: "email" },
  { key: "organization", type: "text", autoComplete: "organization" },
];

const ProfileCard = ({ profile, onSave }) => {
  const [form, setForm] = useState({
    name: profile?.name ?? "",
    email: profile?.email ?? "",
    organization: profile?.organization ?? "",
  });
  const [saving, setSaving] = useState(false);
  const [savedProfile, setSavedProfile] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const values = { ...form, name: form.name.trim(), email: form.email.trim(), organization: form.organization.trim() };
    if (!values.name) return toast.error(copy.nameRequired);
    if (!EMAIL_PATTERN.test(values.email)) return toast.error(copy.emailInvalid);

    setSaving(true);
    try {
      await onSave(values);
      setSavedProfile(values);
    } catch (error) {
      toast.error(error?.response?.data?.message || copy.actionFailed);
    } finally {
      setSaving(false);
    }
  };

  return (
    <SettingsCard title={copy.profileTitle}>
      <p className="mt-5 text-[15px] text-slate-600">{copy.profileSubtitle}</p>

      <form onSubmit={handleSubmit} noValidate>
        <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-3">
          {FIELDS.map((field) => (
            <label key={field.key} className="block">
              <span className="text-[13px] text-slate-600">{copy.profileFields[field.key]}</span>
              <input
                type={field.type}
                autoComplete={field.autoComplete}
                value={form[field.key]}
                onChange={(e) => setForm((f) => ({ ...f, [field.key]: e.target.value }))}
                className="mt-2 h-[46px] w-full rounded-lg border border-slate-200 bg-white px-4 text-[15px] text-slate-800 outline-none transition focus:border-brand-800 focus:ring-2 focus:ring-brand-800/15"
              />
            </label>
          ))}
        </div>

        {profile?.role && <p className="mt-6 text-[13px] text-slate-600">{joinParts(copy.role, profile.role)}</p>}

        <button
          type="submit"
          disabled={saving}
          className="mt-3 h-12 w-40 cursor-pointer rounded-[14px] bg-brand-900 text-[15px] font-bold text-white transition-colors hover:bg-brand-800 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {saving ? copy.saving : copy.saveChanges}
        </button>
      </form>

      {savedProfile && (
        <MessageDialog
          title={copy.profileSavedTitle}
          subtitle={copy.profileSavedBody}
          onClose={() => setSavedProfile(null)}
        >
          <p className="mt-5 text-[15px] text-slate-900">{savedProfile.name}</p>
          <p className="mt-3 text-[15px] text-slate-600">{savedProfile.email}</p>
          <p className="mt-3 text-[13px] text-slate-600">{joinParts(savedProfile.organization, profile?.role)}</p>
        </MessageDialog>
      )}
    </SettingsCard>
  );
};

export default ProfileCard;
