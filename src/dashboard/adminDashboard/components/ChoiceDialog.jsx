import { useId, useRef, useState } from "react";
import useDialog from "../../../hooks/useDialog";
import { SHARED_COPY } from "./adminUiConfig";

/**
 * Pick one option and save it (notification on/off, time zone, language).
 * options: [{ value, label }]; `detail` is an optional small line under the subtitle.
 * `onSave(value)` resolves to true when saved, which closes the dialog.
 * Mount it with a `key` so the draft starts from the saved value each time.
 */
const ChoiceDialog = ({ title, subtitle, detail, options, value, onSave, onClose }) => {
  const [draft, setDraft] = useState(value);
  const [saving, setSaving] = useState(false);
  const titleId = useId();
  const groupName = useId();
  const selectedRef = useRef(null);
  useDialog(true, onClose, selectedRef);

  const handleSave = async () => {
    if (draft === value) return onClose();
    setSaving(true);
    const saved = await onSave(draft);
    setSaving(false);
    if (saved) onClose();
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
        <h3 id={titleId} className="text-2xl font-bold text-slate-900">{title}</h3>
        {subtitle && <p className="mt-6 text-[15px] text-slate-600">{subtitle}</p>}
        {detail && <p className="mt-4 text-[13px] text-slate-600">{detail}</p>}

        <fieldset className={`${detail ? "mt-6" : "mt-5"} max-h-[50vh] space-y-5 overflow-y-auto`}>
          <legend className="sr-only">{title}</legend>
          {options.map((option) => {
            const selected = draft === option.value;
            return (
              <label
                key={String(option.value)}
                className={`flex h-[46px] cursor-pointer items-center gap-3 rounded-lg border px-3 text-[15px] text-slate-900 transition-colors ${
                  selected ? "border-brand-950" : "border-slate-200 hover:border-slate-300"
                }`}
              >
                <input
                  ref={option.value === value ? selectedRef : undefined}
                  type="radio"
                  name={groupName}
                  checked={selected}
                  onChange={() => setDraft(option.value)}
                  className="peer sr-only"
                />
                <span
                  aria-hidden="true"
                  className={`h-4 w-4 shrink-0 rounded-full peer-focus-visible:ring-2 peer-focus-visible:ring-brand-800/40 ${
                    selected ? "bg-brand-950" : "border border-slate-300 bg-white"
                  }`}
                />
                {option.label}
              </label>
            );
          })}
        </fieldset>

        <div className="mt-5 flex justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            disabled={saving}
            className="h-10 w-24 cursor-pointer rounded-lg border border-slate-200 bg-white text-[13px] text-slate-700 transition-colors hover:bg-slate-50 disabled:opacity-60"
          >
            {SHARED_COPY.cancel}
          </button>
          <button
            type="button"
            onClick={handleSave}
            disabled={saving}
            className="h-10 min-w-[122px] cursor-pointer rounded-lg bg-brand-950 px-4 text-[13px] text-white transition-colors hover:bg-brand-900 disabled:opacity-60"
          >
            {saving ? SHARED_COPY.saving : SHARED_COPY.saveChanges}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ChoiceDialog;
