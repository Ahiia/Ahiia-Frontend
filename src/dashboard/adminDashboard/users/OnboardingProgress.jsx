import { ONBOARDING_BAR } from "./usersConfig";

const OnboardingProgress = ({ percent = 0, align = "center" }) => {
  const value = Math.min(100, Math.max(0, percent));
  return (
    <div className={`flex items-center gap-2.5 ${align === "end" ? "justify-end" : "justify-center"}`}>
      <div
        className="h-[5px] w-[78px] overflow-hidden rounded-full bg-slate-100"
        role="progressbar"
        aria-label="Onboarding"
        aria-valuenow={value}
        aria-valuemin={0}
        aria-valuemax={100}
      >
        <div
          className={`h-full rounded-full ${value >= 100 ? ONBOARDING_BAR.complete : ONBOARDING_BAR.partial}`}
          style={{ width: `${value}%` }}
        />
      </div>
      <span className="w-9 text-left text-xs font-bold text-slate-900">{value}%</span>
    </div>
  );
};

export default OnboardingProgress;
