import { useState } from "react";
import { toast } from "react-toastify";
import { joinParts } from "../../../utils/format";
import Toggle from "../components/Toggle";
import NotificationPreferenceDialog from "./NotificationPreferenceDialog";
import SettingsCard from "./SettingsCard";
import { NOTIFICATION_CHANNELS, NOTIFICATION_LABELS, SETTINGS_COPY as copy } from "./settingsConfig";

// ["email", "inApp"] -> "Email + in-app"
const channelSummary = (channels = []) => {
  const labels = NOTIFICATION_CHANNELS.filter((c) => channels.includes(c.key)).map((c, i) =>
    i === 0 ? c.label : c.label.toLowerCase()
  );
  return labels.length ? labels.join(" + ") : copy.noChannels;
};

const labelFor = (key) => NOTIFICATION_LABELS[key] || key;

const NotificationsCard = ({ notifications = [], onUpdate }) => {
  const [items, setItems] = useState(notifications);
  const [managingKey, setManagingKey] = useState(null);
  const managing = items.find((item) => item.key === managingKey);

  // Optimistic update; rolls back if the save fails. Resolves to true on success.
  const update = async (key, changes) => {
    const previous = items;
    setItems((list) => list.map((item) => (item.key === key ? { ...item, ...changes } : item)));
    try {
      await onUpdate(key, changes);
      toast.success(copy.notificationUpdated(labelFor(key)));
      return true;
    } catch (error) {
      setItems(previous);
      toast.error(error?.response?.data?.message || copy.actionFailed);
      return false;
    }
  };

  return (
    <SettingsCard title={copy.notificationsTitle}>
      <ul className="mt-4 space-y-4">
        {items.map((item) => (
          <li key={item.key} className="flex items-center justify-between gap-4">
            <div className="min-w-0">
              <p className="text-[15px] text-brand-800">{labelFor(item.key)}</p>
              <p className="mt-1.5 text-[13px] text-slate-600">
                {joinParts(channelSummary(item.channels), item.enabled ? copy.enabled : copy.disabled)}
              </p>
            </div>
            <div className="flex shrink-0 items-center gap-3">
              <Toggle
                checked={item.enabled}
                onChange={(enabled) => update(item.key, { enabled })}
                label={labelFor(item.key)}
              />
              <button
                type="button"
                onClick={() => setManagingKey(item.key)}
                aria-haspopup="dialog"
                className="h-[42px] w-[88px] cursor-pointer rounded-lg border border-slate-300 bg-white text-[13px] font-semibold text-brand-900 shadow-xs transition hover:border-brand-800/50 hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-800/40 active:scale-[0.97]"
              >
                {copy.manage}
              </button>
            </div>
          </li>
        ))}
      </ul>

      {managing && (
        <NotificationPreferenceDialog
          key={managing.key}
          title={labelFor(managing.key)}
          channelSummary={channelSummary(managing.channels)}
          enabled={managing.enabled}
          onSave={(enabled) => (enabled === managing.enabled ? Promise.resolve(true) : update(managing.key, { enabled }))}
          onClose={() => setManagingKey(null)}
        />
      )}
    </SettingsCard>
  );
};

export default NotificationsCard;
