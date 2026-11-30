const AdminPageHeader = ({ title, subtitle, children }) => (
  <section className="flex flex-col gap-4 rounded-2xl border border-slate-200/70 bg-white px-6 py-5 sm:flex-row sm:items-center sm:justify-between">
    <div>
      <h2 className="text-[26px] font-extrabold leading-tight tracking-tight text-brand-950">{title}</h2>
      {subtitle && <p className="mt-1.5 text-[15px] text-slate-700">{subtitle}</p>}
    </div>
    {children}
  </section>
);

export default AdminPageHeader;
