import { Calendar } from "lucide-react";
import { RANGE_OPTIONS } from "./adminUiConfig";

const RangeSelector = ({ value, onChange }) => (
  <div className="flex items-center gap-3">
    <Calendar className="h-[18px] w-[18px] text-slate-500" aria-hidden="true" />
    <div
      role="radiogroup"
      aria-label="Date range"
      className="flex items-center rounded-lg border border-slate-200 bg-white p-1"
    >
      {RANGE_OPTIONS.map((option) => {
        const active = option.days === value;
        return (
          <button
            key={option.days}
            type="button"
            role="radio"
            aria-checked={active}
            onClick={() => onChange(option.days)}
            className={`cursor-pointer rounded-md px-3 py-1.5 text-[13px] font-semibold transition-colors ${
              active ? "bg-brand-950 text-white" : "text-brand-900 hover:bg-slate-100"
            }`}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  </div>
);

export default RangeSelector;
