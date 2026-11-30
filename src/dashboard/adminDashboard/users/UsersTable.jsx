import { forwardRef } from "react";
import { Link } from "react-router-dom";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { AUTH_ROUTES } from "../../../config/adminAuth";
import { formatActivityTime, formatDate, formatNumber, getInitials } from "../../../utils/format";
import StatusPill from "../components/StatusPill";
import OnboardingProgress from "./OnboardingProgress";
import {
  USER_STATUS,
  USER_TABLE_COLUMNS,
  USERS_COPY as copy,
} from "./usersConfig";

const GRID = "grid grid-cols-[minmax(0,40%)_10.5%_10%_11.5%_9.5%_13%_minmax(0,1fr)] items-center";

const PageButton = ({ disabled, onClick, label, children }) => (
  <button
    type="button"
    onClick={onClick}
    disabled={disabled}
    aria-label={label}
    className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-slate-200 text-slate-900 shadow-xs transition-colors hover:bg-slate-50 disabled:cursor-not-allowed disabled:text-slate-400 disabled:shadow-none disabled:hover:bg-transparent"
  >
    {children}
  </button>
);

const UsersTable = forwardRef(({ list, onPageChange }, ref) => {
  const { items = [], total = 0, page = 1, pageSize = items.length } = list || {};
  const pageCount = Math.max(1, Math.ceil(total / pageSize));
  const start = total ? (page - 1) * pageSize + 1 : 0;
  const end = total ? start + items.length - 1 : 0;

  return (
    <section ref={ref} className="scroll-mt-6 rounded-2xl border border-slate-200/70 bg-white px-2.5 pb-6">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[980px] text-left">
          <thead>
            <tr className={`${GRID} border-b border-slate-200/80`}>
              {USER_TABLE_COLUMNS.map((col) => (
                <th
                  key={col.key}
                  scope="col"
                  className={`py-5 text-[13px] font-semibold text-slate-700 ${
                    col.align === "left" ? "px-5 text-left" : "px-2 text-center"
                  }`}
                >
                  {col.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {items.map((user) => (
              <tr key={user.id} className={`${GRID} border-b border-slate-200/80`}>
                <td className="flex min-w-0 items-center gap-3 px-5 py-3">
                  <span
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-indigo-50 text-[13px] font-bold text-indigo-600"
                    aria-hidden="true"
                  >
                    {getInitials(user.name)}
                  </span>
                  <div className="min-w-0">
                    <p className="truncate text-[15px] font-semibold text-slate-900">{user.name}</p>
                    <p className="truncate text-xs text-slate-500">{user.email}</p>
                  </div>
                </td>
                <td className="px-2 py-3 text-center text-[15px] text-slate-600">{formatDate(user.registeredAt)}</td>
                <td className="px-2 py-3 text-center">
                  <StatusPill status={user.status} statuses={USER_STATUS} />
                </td>
                <td className="px-2 py-3 text-center text-[15px] text-slate-600">
                  {user.lastActiveAt ? formatActivityTime(user.lastActiveAt) : copy.neverActive}
                </td>
                <td className="px-2 py-3 text-center text-[15px] font-bold text-slate-900">
                  {formatNumber(user.documents)}
                </td>
                <td className="px-2 py-3">
                  <OnboardingProgress percent={user.onboarding} />
                </td>
                <td className="flex justify-center px-2 py-3">
                  <Link
                    to={`${AUTH_ROUTES.ADMIN_DASHBOARD}/users/${user.id}`}
                    state={{ preserveScroll: true }}
                    aria-label={copy.openUser(user.name)}
                    className="rounded-md p-1 text-slate-700 transition-colors hover:bg-slate-100 hover:text-slate-900"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </Link>
                </td>
              </tr>
            ))}
            {items.length === 0 && (
              <tr>
                <td colSpan={USER_TABLE_COLUMNS.length} className="block px-5 py-12 text-center text-sm text-slate-500">
                  {copy.empty}
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <div className="mt-5 flex items-center justify-between gap-4 px-5">
        <p className="text-[13px] text-slate-500">{copy.range(start, end, formatNumber(total))}</p>
        <div className="flex items-center gap-3">
          <PageButton disabled={page <= 1} onClick={() => onPageChange(page - 1)} label={copy.previousPage}>
            <ChevronLeft className="h-4 w-4" />
          </PageButton>
          <span className="min-w-3 text-center text-[13px] font-semibold text-slate-900" aria-current="page">
            {page}
          </span>
          <PageButton disabled={page >= pageCount} onClick={() => onPageChange(page + 1)} label={copy.nextPage}>
            <ChevronRight className="h-4 w-4" />
          </PageButton>
        </div>
      </div>
    </section>
  );
});

UsersTable.displayName = "UsersTable";

export default UsersTable;
