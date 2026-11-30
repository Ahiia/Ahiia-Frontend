import { BRAND } from "../../../config/brand";
import { SHARED_COPY } from "./adminUiConfig";

// "Ahiia.ai admin · data · Oct 18–Nov 16, 2026". `period.sourceLabel` can override "data".
const AdminDataFooter = ({ period }) =>
  period?.label ? (
    <p className="text-[13px] text-slate-500">
      {SHARED_COPY.dataFooter(BRAND.name, period.sourceLabel || SHARED_COPY.dataSourceDefault, period.label)}
    </p>
  ) : null;

export default AdminDataFooter;
