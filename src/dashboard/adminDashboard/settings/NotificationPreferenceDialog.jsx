import { joinParts } from "../../../utils/format";
import ChoiceDialog from "../components/ChoiceDialog";
import { SETTINGS_COPY as copy } from "./settingsConfig";

const OPTIONS = [
  { value: true, label: copy.enabled },
  { value: false, label: copy.disabled },
];

// Opened by "Manage" on a notification row: Enabled / Disabled.
const NotificationPreferenceDialog = ({ title, channelSummary, enabled, onSave, onClose }) => (
  <ChoiceDialog
    title={title}
    subtitle={copy.preferenceDialogSubtitle}
    detail={joinParts(copy.deliveryChannel, channelSummary)}
    options={OPTIONS}
    value={enabled}
    onSave={onSave}
    onClose={onClose}
  />
);

export default NotificationPreferenceDialog;
