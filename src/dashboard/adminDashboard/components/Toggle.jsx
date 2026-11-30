// Pill switch. On: platform navy track, knob right. Off: grey track, knob left.
// The knob is a flex child of the track (not absolutely positioned), so it always stays inside.
const Toggle = ({ checked, onChange, label, disabled = false }) => (
  <button
    type="button"
    role="switch"
    aria-checked={checked}
    aria-label={label}
    disabled={disabled}
    onClick={() => onChange(!checked)}
    className={`inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full p-0.5 transition-colors duration-200 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-800/40 focus-visible:ring-offset-2 active:scale-95 disabled:cursor-not-allowed disabled:opacity-50 ${
      checked ? "bg-brand-900 hover:bg-brand-800" : "bg-slate-300 hover:bg-slate-400"
    }`}
  >
    <span
      aria-hidden="true"
      className={`h-5 w-5 rounded-full bg-white shadow-md transition-transform duration-200 ease-out ${
        checked ? "translate-x-5" : "translate-x-0"
      }`}
    />
  </button>
);

export default Toggle;
