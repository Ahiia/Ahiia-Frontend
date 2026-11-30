import { useLocation } from "react-router-dom";
import { findAdminNavItem } from "../../config/adminNavigation";

// Shown for admin sections whose screens have not been designed yet,
// so navigation inside the admin shell never lands on a blank page.
const AdminSectionPlaceholder = () => {
  const { label, icon: Icon } = findAdminNavItem(useLocation().pathname);
  return (
    <section className="flex flex-col items-center rounded-2xl border border-slate-200/70 bg-white px-6 py-16 text-center">
      <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-slate-100 text-brand-800">
        <Icon className="h-6 w-6" />
      </span>
      <h2 className="mt-4 text-xl font-extrabold text-brand-950">{label}</h2>
      <p className="mt-1.5 text-sm text-slate-500">This section is coming soon.</p>
    </section>
  );
};

export default AdminSectionPlaceholder;
