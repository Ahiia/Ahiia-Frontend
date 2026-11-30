import { useMemo, useState } from "react";
import { toast } from "react-toastify";
import { joinParts } from "../../../utils/format";
import ChoiceDialog from "../components/ChoiceDialog";
import DeactivationDialog from "./DeactivationDialog";
import SettingsCard from "./SettingsCard";
import { LANGUAGES, SETTINGS_COPY as copy, TIME_ZONES, utcOffsetLabel } from "./settingsConfig";

const PILL =
  "inline-flex h-[42px] w-full cursor-pointer items-center justify-center gap-1.5 rounded-md border border-slate-200 bg-white px-4 text-[15px] text-brand-800 transition-colors hover:bg-slate-50 sm:w-[280px]";

// Label + small caret, opening a dialog: "Time zone · Africa/Lagos ▾".
const PillButton = ({ label, onClick }) => (
  <button type="button" onClick={onClick} aria-haspopup="dialog" className={PILL}>
    <span className="truncate">{label}</span>
    <span aria-hidden="true" className="h-0 w-0 shrink-0 border-x-[3px] border-t-4 border-x-transparent border-t-current" />
  </button>
);

const AccountSettingsCard = ({ preferences, onUpdatePreferences, onRequestDeactivation }) => {
  const [prefs, setPrefs] = useState(preferences ?? {});
  const [openDialog, setOpenDialog] = useState(null); // "timeZone" | "language" | "deactivate" | null

  // Curated zones (plus the saved one if it isn't listed), each with its live UTC offset.
  const zoneOptions = useMemo(
    () =>
      [...new Set([prefs.timeZone, ...TIME_ZONES].filter(Boolean))].map((zone) => ({
        value: zone,
        label: joinParts(zone, utcOffsetLabel(zone)),
      })),
    [prefs.timeZone]
  );
  const languageLabel = LANGUAGES.find((l) => l.value === prefs.language)?.label || prefs.language;

  // Resolves to true when saved (closes the dialog).
  const updatePreference = async (changes) => {
    const previous = prefs;
    setPrefs((p) => ({ ...p, ...changes }));
    try {
      await onUpdatePreferences(changes);
      toast.success(copy.preferencesSaved);
      return true;
    } catch (error) {
      setPrefs(previous);
      toast.error(error?.response?.data?.message || copy.actionFailed);
      return false;
    }
  };

  return (
    <SettingsCard title={copy.accountTitle} className="pb-6">
      <div className="mt-5 flex flex-col gap-4 sm:flex-row">
        <PillButton label={joinParts(copy.timeZone, prefs.timeZone)} onClick={() => setOpenDialog("timeZone")} />
        <PillButton label={joinParts(copy.language, languageLabel)} onClick={() => setOpenDialog("language")} />
      </div>

      <h4 className="mt-7 text-[17px] text-brand-950">{copy.accessTitle}</h4>
      <p className="mt-4 text-[15px] text-slate-700">{copy.accessBody}</p>

      <button
        type="button"
        onClick={() => setOpenDialog("deactivate")}
        aria-haspopup="dialog"
        className="mt-5 h-[42px] w-[200px] cursor-pointer rounded-lg border border-red-600 bg-white text-[15px] text-red-600 transition-colors hover:bg-red-50"
      >
        {copy.requestDeactivation}
      </button>

      {openDialog === "timeZone" && (
        <ChoiceDialog
          key="timeZone"
          title={copy.timeZone}
          subtitle={copy.timeZoneSubtitle}
          options={zoneOptions}
          value={prefs.timeZone}
          onSave={(timeZone) => updatePreference({ timeZone })}
          onClose={() => setOpenDialog(null)}
        />
      )}
      {openDialog === "language" && (
        <ChoiceDialog
          key="language"
          title={copy.language}
          subtitle={copy.languageSubtitle}
          options={LANGUAGES}
          value={prefs.language}
          onSave={(language) => updatePreference({ language })}
          onClose={() => setOpenDialog(null)}
        />
      )}
      {openDialog === "deactivate" && (
        <DeactivationDialog onSubmit={onRequestDeactivation} onClose={() => setOpenDialog(null)} />
      )}
    </SettingsCard>
  );
};

export default AccountSettingsCard;
