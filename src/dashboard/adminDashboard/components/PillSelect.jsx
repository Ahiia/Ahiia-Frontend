// A native <select> (keeps keyboard and screen-reader support) shown as a
// text label followed by a small caret: "All statuses ▾", "Time zone · Africa/Lagos ▾".
const PillSelect = ({ value, onChange, options, displayLabel, ariaLabel, className = "", disabled = false }) => (
  <label className={`relative flex items-center ${className}`}>
    <span aria-hidden="true" className="flex min-w-0 items-center gap-1.5">
      <span className="truncate">{displayLabel}</span>
      <span className="h-0 w-0 shrink-0 border-x-[3px] border-t-4 border-x-transparent border-t-current" />
    </span>
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      aria-label={ariaLabel}
      disabled={disabled}
      className="absolute inset-0 cursor-pointer opacity-0 disabled:cursor-not-allowed"
    >
      {options.map((option) => (
        <option key={option.value} value={option.value}>
          {option.label}
        </option>
      ))}
    </select>
  </label>
);

export default PillSelect;
