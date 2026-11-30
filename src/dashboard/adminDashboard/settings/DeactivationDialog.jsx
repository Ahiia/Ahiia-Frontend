import { useId, useRef, useState } from "react";
import { toast } from "react-toastify";
import useDialog from "../../../hooks/useDialog";
import { SETTINGS_COPY as copy } from "./settingsConfig";

// Sends a deactivation request (with an optional reason) to the organization owner.
const DeactivationDialog = ({ onSubmit, onClose }) => {
  const [reason, setReason] = useState("");
  const [sending, setSending] = useState(false);
  const titleId = useId();
  const reasonId = useId();
  const reasonRef = useRef(null);
  useDialog(true, onClose, reasonRef);

  const handleSend = async () => {
    setSending(true);
    try {
      await onSubmit({ reason: reason.trim() || null });
      toast.success(copy.deactivationRequested);
      onClose();
    } catch (error) {
      toast.error(error?.response?.data?.message || copy.actionFailed);
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
      <div className="animate-backdrop-in absolute inset-0 bg-slate-900/30" onClick={onClose} aria-hidden="true" />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className="doc-fade-in relative w-full max-w-[520px] rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl"
      >
        <h3 id={titleId} className="text-2xl font-bold text-slate-900">{copy.requestDeactivation}</h3>
        <p className="mt-6 text-[15px] leading-[22px] text-slate-600">{copy.deactivationBody}</p>
        <p className="mt-5 text-[13px] text-slate-600">{copy.deactivationNote}</p>

        <label htmlFor={reasonId} className="mt-6 block text-[13px] text-slate-800">
          {copy.reasonLabel}
        </label>
        <textarea
          id={reasonId}
          ref={reasonRef}
          rows={2}
          value={reason}
          onChange={(e) => setReason(e.target.value)}
          placeholder={copy.reasonPlaceholder}
          className="mt-2 h-20 w-full resize-none rounded-lg border border-slate-200 bg-white px-3 py-3 text-[15px] text-slate-800 outline-none transition placeholder:text-slate-500 focus:border-brand-800 focus:ring-2 focus:ring-brand-800/15"
        />

        <div className="mt-5 flex justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            disabled={sending}
            className="h-10 w-24 cursor-pointer rounded-lg border border-slate-200 bg-white text-[13px] text-slate-700 transition-colors hover:bg-slate-50 disabled:opacity-60"
          >
            {copy.cancel}
          </button>
          <button
            type="button"
            onClick={handleSend}
            disabled={sending}
            className="h-10 min-w-[122px] cursor-pointer rounded-lg bg-red-600 px-4 text-[13px] text-white transition-colors hover:bg-red-700 disabled:opacity-60"
          >
            {sending ? copy.sendingRequest : copy.sendRequest}
          </button>
        </div>
      </div>
    </div>
  );
};

export default DeactivationDialog;
