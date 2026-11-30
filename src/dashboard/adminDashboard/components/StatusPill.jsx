const FALLBACK = { pill: "bg-slate-100 text-slate-600", dot: "bg-slate-500" };

// `statuses` maps a status key to { label, pill, dot } classes.
const StatusPill = ({ status, statuses }) => {
  const meta = statuses[status] || { ...FALLBACK, label: status };
  return (
    <span className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-md px-2 py-0.5 text-[13px] font-semibold ${meta.pill}`}>
      <span className={`h-1.5 w-1.5 rounded-full ${meta.dot}`} aria-hidden="true" />
      {meta.label}
    </span>
  );
};

export default StatusPill;
