import { useId, useRef, useState } from "react";
import { toast } from "react-toastify";
import useDialog from "../../../hooks/useDialog";
import { PASSWORD_FIELDS, PASSWORD_RULES, SETTINGS_COPY as copy } from "./settingsConfig";

const EMPTY = { current: "", next: "", confirm: "" };

// First problem with the entered passwords as { field, message }, or null when valid.
function validate(values) {
  if (!values.current) return { field: "current", message: copy.currentPasswordRequired };
  const failedRule = PASSWORD_RULES.find((rule) => !rule.test(values.next));
  if (failedRule) return { field: "next", message: failedRule.message };
  if (values.next === values.current) return { field: "next", message: copy.passwordUnchanged };
  if (values.next !== values.confirm) return { field: "confirm", message: copy.passwordMismatch };
  return null;
}

const ChangePasswordDialog = ({ email, onSubmit, onClose }) => {
  const [values, setValues] = useState(EMPTY);
  const [error, setError] = useState(null);
  const [saving, setSaving] = useState(false);
  const titleId = useId();
  const errorId = useId();
  const fieldRefs = useRef({});
  const firstFieldRef = useRef(null);
  useDialog(true, onClose, firstFieldRef);

  const handleChange = (key, value) => {
    setValues((v) => ({ ...v, [key]: value }));
    if (error?.field === key) setError(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const problem = validate(values);
    if (problem) {
      setError(problem);
      fieldRefs.current[problem.field]?.focus();
      return;
    }

    setSaving(true);
    try {
      await onSubmit({ currentPassword: values.current, newPassword: values.next });
      toast.success(copy.passwordUpdated);
      onClose();
    } catch (err) {
      toast.error(err?.response?.data?.message || copy.actionFailed);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
      <div className="animate-backdrop-in absolute inset-0 bg-slate-900/30" onClick={onClose} aria-hidden="true" />
      <form
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        onSubmit={handleSubmit}
        noValidate
        className="doc-fade-in relative w-full max-w-[520px] rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl"
      >
        <h3 id={titleId} className="text-2xl font-bold text-slate-900">{copy.changePassword}</h3>
        <p className="mt-6 text-[15px] text-slate-600">{copy.changePasswordFor(email)}</p>

        <div className="mt-6 space-y-6">
          {PASSWORD_FIELDS.map((field, i) => {
            const invalid = error?.field === field.key;
            return (
              <div key={field.key}>
                <label className="block">
                  <span className="text-[13px] text-slate-800">{field.label}</span>
                  <input
                    ref={(node) => {
                      fieldRefs.current[field.key] = node;
                      if (i === 0) firstFieldRef.current = node;
                    }}
                    type="password"
                    autoComplete={field.autoComplete}
                    value={values[field.key]}
                    onChange={(e) => handleChange(field.key, e.target.value)}
                    placeholder={field.placeholder}
                    aria-invalid={invalid}
                    aria-describedby={invalid ? errorId : undefined}
                    className={`mt-2 h-[46px] w-full rounded-lg border bg-white px-3 text-[15px] text-slate-800 outline-none transition placeholder:text-slate-500 focus:ring-2 ${
                      invalid
                        ? "border-red-600 focus:border-red-600 focus:ring-red-600/15"
                        : "border-slate-200 focus:border-brand-800 focus:ring-brand-800/15"
                    }`}
                  />
                </label>
                {invalid && (
                  <p id={errorId} role="alert" className="mt-2 text-[13px] text-red-600">
                    {error.message}
                  </p>
                )}
              </div>
            );
          })}
        </div>

        <p className="mt-6 text-[13px] text-slate-600">{copy.passwordHint}</p>

        <div className="mt-5 flex justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            disabled={saving}
            className="h-10 w-24 cursor-pointer rounded-lg border border-slate-200 bg-white text-[13px] text-slate-700 transition-colors hover:bg-slate-50 disabled:opacity-60"
          >
            {copy.cancel}
          </button>
          <button
            type="submit"
            disabled={saving}
            className="h-10 min-w-[144px] cursor-pointer rounded-lg bg-brand-950 px-4 text-[13px] text-white transition-colors hover:bg-brand-900 disabled:opacity-60"
          >
            {saving ? copy.updatingPassword : copy.updatePassword}
          </button>
        </div>
      </form>
    </div>
  );
};

export default ChangePasswordDialog;
