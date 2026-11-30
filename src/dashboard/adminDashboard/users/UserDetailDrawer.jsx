import { useRef, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";
import { Check, CirclePause, CirclePlay, Lock, Trash2, X } from "lucide-react";
import { AUTH_ROUTES } from "../../../config/adminAuth";
import { useAdminUserActions, useAdminUserDetail } from "../../../hooks/useAdminUsers";
import useDialog from "../../../hooks/useDialog";
import { formatActivityTime, formatDate, formatNumber, getInitials, joinParts } from "../../../utils/format";
import StatusPill from "../components/StatusPill";
import OnboardingProgress from "./OnboardingProgress";
import {
  DOCUMENT_STATUS,
  ONBOARDING_STEP_LABELS,
  USER_ACTIVITY_STATS,
  USER_DETAIL_COPY as copy,
  USER_STATUS,
  USERS_COPY,
} from "./usersConfig";

const USERS_PATH = `${AUTH_ROUTES.ADMIN_DASHBOARD}/users`;
const SUSPENDED = "suspended";
const ACTIVE = "active";

const SectionTitle = ({ children }) => (
  <h4 className="text-[13px] font-semibold text-slate-700">{children}</h4>
);

const Field = ({ label, value }) => (
  <div className="min-w-0">
    <dt className="text-[13px] text-slate-500">{label}</dt>
    <dd className="mt-1 truncate text-[15px] text-slate-900">{value || "—"}</dd>
  </div>
);

const UserDetailContent = ({ user, onClose, titleId }) => {
  const { setStatus, remove } = useAdminUserActions();
  const [status, setLocalStatus] = useState(user.status);
  const [confirmingDelete, setConfirmingDelete] = useState(false);
  const [busy, setBusy] = useState(false);
  const isSuspended = status === SUSPENDED;

  const run = async (action, onSuccess) => {
    setBusy(true);
    try {
      await action();
      onSuccess();
    } catch (error) {
      toast.error(error?.response?.data?.message || copy.actionFailed);
    } finally {
      setBusy(false);
    }
  };

  const toggleSuspend = () => {
    const next = isSuspended ? ACTIVE : SUSPENDED;
    run(
      () => setStatus(user.id, next),
      () => {
        setLocalStatus(next);
        toast.success(isSuspended ? copy.reactivated(user.name) : copy.suspended(user.name));
      }
    );
  };

  const confirmDelete = () =>
    run(
      () => remove(user.id),
      () => {
        toast.success(copy.deleted(user.name));
        onClose();
      }
    );

  return (
    <>
      {/* Header */}
      <header className="flex items-start gap-4 border-b border-slate-200 pb-5 pl-6 pr-14 pt-6">
        <span
          className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-indigo-50 text-[15px] font-bold text-indigo-600"
          aria-hidden="true"
        >
          {getInitials(user.name)}
        </span>
        <div className="min-w-0 flex-1 pt-0.5">
          <h3 id={titleId} className="truncate text-[17px] font-bold text-slate-900">{user.name}</h3>
          <p className="mt-0.5 truncate text-[15px] text-slate-600">{user.email}</p>
          <div className="mt-3">
            <StatusPill status={status} statuses={USER_STATUS} />
          </div>
        </div>
      </header>

      {/* Body */}
      <div className="flex-1 overflow-y-auto px-8 pb-6 pt-4">
        <dl className="grid grid-cols-2 gap-x-6 gap-y-5">
          <Field label={copy.fields.company} value={user.company} />
          <Field label={copy.fields.region} value={user.region} />
          <Field label={copy.fields.registered} value={formatDate(user.registeredAt)} />
          <Field
            label={copy.fields.lastActive}
            value={user.lastActiveAt ? formatActivityTime(user.lastActiveAt) : USERS_COPY.neverActive}
          />
        </dl>

        <section className="mt-7">
          <SectionTitle>{copy.activityTitle}</SectionTitle>
          <dl className="mt-3 grid grid-cols-3 divide-x divide-slate-200 rounded-lg border border-slate-200">
            {USER_ACTIVITY_STATS.map((stat) => (
              <div key={stat.key} className="px-3.5 py-3">
                <dt className="text-xs text-slate-600">{stat.label}</dt>
                <dd className="mt-1 text-lg font-bold leading-tight text-slate-900">
                  {formatNumber(user.activity?.[stat.key])}
                </dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="mt-7">
          <div className="flex items-center justify-between gap-4">
            <SectionTitle>{copy.onboardingTitle}</SectionTitle>
            <OnboardingProgress percent={user.onboarding} align="end" />
          </div>
          <ul className="mt-3 space-y-2">
            {(user.onboardingSteps ?? []).map((step) => (
              <li key={step.key} className="flex items-center gap-3 text-[15px] text-slate-800">
                <span
                  className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${
                    step.completed ? "bg-emerald-700 text-white" : "border-2 border-slate-200"
                  }`}
                  aria-hidden="true"
                >
                  {step.completed && <Check className="h-3 w-3" strokeWidth={3.5} />}
                </span>
                <span className={step.completed ? "" : "text-slate-500"}>
                  {ONBOARDING_STEP_LABELS[step.key] || step.key}
                </span>
                <span className="sr-only">{step.completed ? "(done)" : "(not done)"}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-7">
          <SectionTitle>{copy.recentDocumentsTitle}</SectionTitle>
          <p className="mt-1 flex items-center gap-1 text-xs text-slate-500">
            <Lock className="h-3 w-3" aria-hidden="true" />
            {copy.recentDocumentsPrivacy}
          </p>
          {user.recentDocuments?.length ? (
            <ul className="mt-3 divide-y divide-slate-200 rounded-lg border border-slate-200">
              {user.recentDocuments.map((doc) => (
                <li key={doc.id} className="flex items-center justify-between gap-3 px-3.5 py-3">
                  <div className="min-w-0">
                    <p className="truncate text-[15px] font-medium text-slate-900">{doc.title}</p>
                    <p className="mt-0.5 text-xs text-slate-500">{joinParts(doc.id, formatDate(doc.createdAt))}</p>
                  </div>
                  <StatusPill status={doc.status} statuses={DOCUMENT_STATUS} />
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-3 rounded-lg border border-dashed border-slate-200 px-3.5 py-4 text-sm text-slate-500">
              {copy.noDocuments}
            </p>
          )}
        </section>
      </div>

      {/* Footer actions */}
      <footer className="flex min-h-[68px] items-center gap-5 border-t border-slate-200 bg-slate-50 px-6 py-4">
        {confirmingDelete ? (
          <>
            <p className="flex-1 text-[13px] font-semibold text-slate-900">{copy.deleteConfirm}</p>
            <button
              type="button"
              onClick={() => setConfirmingDelete(false)}
              disabled={busy}
              className="cursor-pointer text-[13px] font-semibold text-slate-600 hover:text-slate-900 disabled:opacity-50"
            >
              {copy.cancel}
            </button>
            <button
              type="button"
              onClick={confirmDelete}
              disabled={busy}
              className="cursor-pointer rounded-lg bg-red-600 px-3.5 py-2 text-[13px] font-bold text-white transition-colors hover:bg-red-700 disabled:opacity-50"
            >
              {copy.deleteConfirmAction}
            </button>
          </>
        ) : (
          <>
            <button
              type="button"
              onClick={toggleSuspend}
              disabled={busy}
              className="flex cursor-pointer items-center gap-2 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-[13px] font-bold text-slate-900 shadow-xs transition-colors hover:bg-slate-50 disabled:opacity-50"
            >
              {isSuspended ? <CirclePlay className="h-4 w-4" /> : <CirclePause className="h-4 w-4" />}
              {isSuspended ? copy.reactivate : copy.suspend}
            </button>
            <button
              type="button"
              onClick={() => setConfirmingDelete(true)}
              disabled={busy}
              className="flex cursor-pointer items-center gap-2 text-[13px] font-semibold text-slate-600 transition-colors hover:text-red-600 disabled:opacity-50"
            >
              <Trash2 className="h-4 w-4" />
              {copy.delete}
            </button>
          </>
        )}
      </footer>
    </>
  );
};

const UserDetailDrawer = () => {
  const { userId } = useParams();
  const navigate = useNavigate();
  const { data: user } = useAdminUserDetail(userId);
  const closeRef = useRef(null);
  const titleId = "user-detail-title";

  const close = () => navigate(USERS_PATH, { state: { preserveScroll: true } });
  useDialog(true, close, closeRef);

  return (
    <div className="fixed inset-0 z-[60]">
      <div className="animate-backdrop-in absolute inset-0 bg-slate-900/30" onClick={close} aria-hidden="true" />
      <aside
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className="animate-drawer-in absolute inset-y-0 right-0 flex w-full max-w-[448px] flex-col bg-white shadow-2xl"
      >
        <button
          ref={closeRef}
          type="button"
          onClick={close}
          aria-label={copy.close}
          className="absolute right-5 top-6 z-10 cursor-pointer rounded-md p-1.5 text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900"
        >
          <X className="h-[18px] w-[18px]" strokeWidth={2.25} />
        </button>

        {user ? (
          <UserDetailContent key={user.id} user={user} onClose={close} titleId={titleId} />
        ) : (
          <div className="flex flex-1 flex-col items-center justify-center px-8 text-center">
            <h3 id={titleId} className="text-lg font-bold text-slate-900">{copy.notFoundTitle}</h3>
            <p className="mt-1.5 text-sm text-slate-500">{copy.notFoundBody}</p>
          </div>
        )}
      </aside>
    </div>
  );
};

export default UserDetailDrawer;
