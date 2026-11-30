// White bordered card with the medium-weight heading used across Settings.
const SettingsCard = ({ title, children, className = "" }) => (
  <section className={`rounded-2xl border border-slate-200/70 bg-white px-6 py-7 ${className}`}>
    <h3 className="text-[21px] font-medium text-brand-950">{title}</h3>
    {children}
  </section>
);

export const outlineButtonClass =
  "inline-flex h-[42px] cursor-pointer items-center justify-center rounded-lg border border-slate-200 bg-white px-4 text-[15px] text-brand-900 transition-colors hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-60";

export default SettingsCard;
