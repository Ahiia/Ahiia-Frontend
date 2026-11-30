import { formatActivityTime, joinParts } from "../../../utils/format";
import MessageDialog from "../components/MessageDialog";
import { SETTINGS_COPY as copy } from "./settingsConfig";

// Lists where the admin is signed in; the current device is shown first.
// `sessions` = [{ id, browser, os, location, current, lastActiveAt }]
const SessionsDialog = ({ sessions = [], onClose }) => {
  const ordered = [...sessions].sort((a, b) => Number(b.current) - Number(a.current));
  const hasOthers = sessions.some((s) => !s.current);

  return (
    <MessageDialog title={copy.sessionsTitle} subtitle={copy.sessionsSubtitle} onClose={onClose}>
      <ul className="mt-5 space-y-3">
        {ordered.map((session) => (
          <li key={session.id} className="rounded-lg border border-slate-200 px-4 py-5">
            <p className="text-[15px] text-slate-900">{copy.sessionDevice(session.browser, session.os)}</p>
            {session.location && <p className="mt-3 text-[13px] text-slate-500">{session.location}</p>}
            <p className="mt-3 text-[13px] text-slate-900">
              {session.current
                ? joinParts(copy.currentDevice, copy.activeNow)
                : joinParts(copy.lastActive, formatActivityTime(session.lastActiveAt))}
            </p>
          </li>
        ))}
      </ul>

      {!hasOthers && <p className="mt-6 text-[15px] text-slate-700">{copy.noOtherSessions}</p>}
    </MessageDialog>
  );
};

export default SessionsDialog;
