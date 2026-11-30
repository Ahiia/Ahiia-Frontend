import { useState } from "react";
import { formatLongDate, joinParts } from "../../../utils/format";
import ChangePasswordDialog from "./ChangePasswordDialog";
import SessionsDialog from "./SessionsDialog";
import SettingsCard, { outlineButtonClass } from "./SettingsCard";
import { SETTINGS_COPY as copy, TWO_FACTOR_STATUS } from "./settingsConfig";

const SecurityCard = ({ security, email, onChangePassword }) => {
  const [openDialog, setOpenDialog] = useState(null); // "password" | "sessions" | null
  const sessions = security?.sessions ?? [];
  const current = sessions.find((s) => s.current);
  const close = () => setOpenDialog(null);

  return (
    <SettingsCard title={copy.securityTitle} className="pb-6">
      <p className="mt-5 text-[15px] text-brand-800">
        {joinParts(copy.twoFactor, TWO_FACTOR_STATUS[Boolean(security?.twoFactorEnabled)])}
      </p>
      {security?.passwordChangedAt && (
        <p className="mt-4 text-[13px] text-slate-600">
          {joinParts(copy.lastPasswordChange, formatLongDate(security.passwordChangedAt))}
        </p>
      )}
      <button
        type="button"
        onClick={() => setOpenDialog("password")}
        aria-haspopup="dialog"
        className={`${outlineButtonClass} mt-4 w-[168px]`}
      >
        {copy.changePassword}
      </button>

      {current && (
        <div className="mt-6 text-[15px] leading-[21px] text-brand-800">
          <p>{joinParts(copy.activeSession, copy.sessionDevice(current.browser, current.os))}</p>
          <p>{joinParts(current.location, copy.thisDevice)}</p>
        </div>
      )}
      <button
        type="button"
        onClick={() => setOpenDialog("sessions")}
        aria-haspopup="dialog"
        className={`${outlineButtonClass} mt-4 w-[168px]`}
      >
        {copy.reviewSessions}
      </button>

      {openDialog === "password" && (
        <ChangePasswordDialog email={email} onSubmit={onChangePassword} onClose={close} />
      )}
      {openDialog === "sessions" && <SessionsDialog sessions={sessions} onClose={close} />}
    </SettingsCard>
  );
};

export default SecurityCard;
