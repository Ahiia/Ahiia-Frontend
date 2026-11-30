// Building blocks shared by admin detail pages (AI request, incident).
import { Link } from "react-router-dom";
import { triggerBlobDownload } from "../../../services/exportAssets";
import { DEFAULT_STATUS_BANNER, SHARED_COPY, STATUS_BANNER } from "./adminUiConfig";

// White, borderless section with a large heading.
export const DetailCard = ({ title, children }) => (
  <section className="rounded-xl bg-white px-6 py-6">
    <h3 className="text-[21px] font-bold text-slate-900">{title}</h3>
    {children}
  </section>
);

// Small grey label above a bold value.
export const LabeledValue = ({ label, value }) => (
  <div className="min-w-0">
    <dt className="text-[13px] text-slate-600">{label}</dt>
    <dd className="mt-2 break-words text-[15px] font-bold text-slate-900">{value}</dd>
  </div>
);

// Tinted banner whose colour follows the record's status.
export const StatusBanner = ({ status, title, children }) => {
  const tone = STATUS_BANNER[status] || DEFAULT_STATUS_BANNER;
  return (
    <section role="status" className={`rounded-xl px-6 py-6 ${tone.container}`}>
      <h3 className={`text-[17px] font-bold ${tone.title}`}>{title}</h3>
      <p className="mt-4 text-[15px] text-slate-800">{children}</p>
    </section>
  );
};

// Downloads the record as `<id>.json`.
export const ExportLogButton = ({ record }) => (
  <button
    type="button"
    onClick={() =>
      triggerBlobDownload(
        new Blob([JSON.stringify(record, null, 2)], { type: "application/json" }),
        `${record.id}.json`
      )
    }
    className="h-9 cursor-pointer rounded-md border border-slate-200 bg-white px-3.5 text-[13px] font-bold text-brand-900 transition-colors hover:bg-slate-50"
  >
    {SHARED_COPY.exportLog}
  </button>
);

export const primaryActionClass =
  "inline-flex h-9 min-w-[108px] cursor-pointer items-center rounded-md bg-brand-950 px-3.5 text-left text-[13px] font-bold text-white transition-colors hover:bg-brand-900 disabled:cursor-not-allowed disabled:opacity-60";

export const DetailNotFound = ({ title, body, backTo, backLabel }) => (
  <section className="flex flex-col items-center rounded-2xl border border-slate-200/70 bg-white px-6 py-16 text-center">
    <h2 className="text-xl font-extrabold text-brand-950">{title}</h2>
    <p className="mt-1.5 text-sm text-slate-500">{body}</p>
    <Link
      to={backTo}
      className="mt-5 rounded-lg border border-slate-200 px-3.5 py-2 text-[13px] font-bold text-brand-900 hover:bg-slate-50"
    >
      {backLabel}
    </Link>
  </section>
);
