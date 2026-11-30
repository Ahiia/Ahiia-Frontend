import { useId, useRef } from "react";
import useDialog from "../../../hooks/useDialog";
import { SHARED_COPY } from "./adminUiConfig";

// Read-only dialog: title, subtitle, any content, and a dark Close button.
const MessageDialog = ({ title, subtitle, children, onClose }) => {
  const titleId = useId();
  const closeRef = useRef(null);
  useDialog(true, onClose, closeRef);

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
      <div className="animate-backdrop-in absolute inset-0 bg-slate-900/30" onClick={onClose} aria-hidden="true" />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className="doc-fade-in relative w-full max-w-[520px] rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl"
      >
        <h3 id={titleId} className="text-2xl font-bold text-slate-900">{title}</h3>
        {subtitle && <p className="mt-6 text-[15px] text-slate-600">{subtitle}</p>}
        {children}
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          className="mt-5 h-10 w-24 cursor-pointer rounded-lg bg-brand-950 text-[13px] text-white transition-colors hover:bg-brand-900"
        >
          {SHARED_COPY.close}
        </button>
      </div>
    </div>
  );
};

export default MessageDialog;
