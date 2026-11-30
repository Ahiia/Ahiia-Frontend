import { Link, useParams } from "react-router-dom";
import { toast } from "react-toastify";
import { AUTH_ROUTES } from "../../../config/adminAuth";
import { useAdminSubscription } from "../../../hooks/useAdminSubscriptions";
import { formatDate, joinParts } from "../../../utils/format";
import AdminPageHeader from "../components/AdminPageHeader";
import AdminDataFooter from "../components/AdminDataFooter";
import { DetailNotFound } from "../components/DetailBlocks";
import {
  ACCESS_SUMMARY,
  DETAIL_STATUS_CLASS,
  NO_RENEWAL_EVENT,
  PLAN_LABELS,
  RECORD_EVENT,
  SUBSCRIPTION_ACTIONS,
  SUBSCRIPTION_DETAIL_COPY as copy,
  SUBSCRIPTION_STATUS,
  SUBSCRIPTIONS_COPY,
} from "./subscriptionsConfig";

const SUBSCRIPTIONS_PATH = `${AUTH_ROUTES.ADMIN_DASHBOARD}/subscriptions`;
const userPath = (userId) => `${AUTH_ROUTES.ADMIN_DASHBOARD}/users/${encodeURIComponent(userId)}`;

const CARD = "rounded-2xl border border-slate-200/70 bg-white p-5";
const WIDE_BUTTON =
  "flex h-[43px] w-full cursor-pointer items-center rounded-lg px-4 text-[15px] font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-800/40";
const OUTLINE = `${WIDE_BUTTON} border border-slate-200 bg-white text-brand-900 hover:border-brand-800/40 hover:bg-slate-50`;
const PRIMARY = `${WIDE_BUTTON} bg-brand-900 text-white hover:bg-brand-800`;

const SummaryField = ({ label, children, valueClassName = "text-slate-900" }) => (
  <div>
    <dt className="text-[13px] text-slate-600">{label}</dt>
    <dd className={`mt-1.5 text-[17px] font-bold ${valueClassName}`}>{children}</dd>
  </div>
);

const SubscriptionDetail = () => {
  const { subscriptionId } = useParams();
  const { data: sub } = useAdminSubscription(subscriptionId);

  if (!sub) {
    return (
      <DetailNotFound
        title={copy.notFoundTitle}
        body={copy.notFoundBody}
        backTo={SUBSCRIPTIONS_PATH}
        backLabel={copy.back}
      />
    );
  }

  const plan = PLAN_LABELS[sub.plan] || sub.plan;
  const status = SUBSCRIPTION_STATUS[sub.status]?.label || sub.status;
  const renewal = sub.renewsAt ? formatDate(sub.renewsAt) : null;
  const access = ACCESS_SUMMARY[sub.status] || ACCESS_SUMMARY.active;
  const primary = SUBSCRIPTION_ACTIONS[access.primaryAction];
  const secondary = SUBSCRIPTION_ACTIONS[access.secondaryAction];
  const recordLine = renewal ? joinParts(renewal, RECORD_EVENT[sub.status] || status) : NO_RENEWAL_EVENT;

  return (
    <div className="space-y-4">
      <AdminPageHeader title={sub.account} subtitle={copy.subtitle(plan, status)} />

      <div className="grid grid-cols-1 items-start gap-4 pt-2 lg:grid-cols-2">
        <section className={CARD}>
          <h3 className="text-[17px] font-bold text-slate-900">{copy.summaryTitle}</h3>
          <dl className="mt-5 space-y-5">
            <SummaryField label={copy.fields.account}>{sub.account}</SummaryField>
            <SummaryField label={copy.fields.plan}>{plan}</SummaryField>
            <SummaryField label={copy.fields.status} valueClassName={DETAIL_STATUS_CLASS[sub.status] || "text-slate-900"}>
              {status}
            </SummaryField>
            <SummaryField label={copy.fields.renewal}>{renewal || SUBSCRIPTIONS_COPY.noRenewal}</SummaryField>
          </dl>
        </section>

        <section className={CARD}>
          <h3 className="text-[17px] font-bold text-slate-900">{copy.accessTitle}</h3>
          <p className="mt-4 text-[21px] font-bold text-slate-900">{access.headline(plan)}</p>
          <p className="mt-4 text-[15px] leading-[21px] text-slate-600">{access.body(plan, renewal)}</p>
          <div className="mt-4 space-y-4">
            <button type="button" onClick={() => toast.info(primary.unavailable)} className={PRIMARY}>
              {primary.label}
            </button>
            {sub.userId ? (
              <Link to={userPath(sub.userId)} className={OUTLINE}>
                {copy.viewAccount}
              </Link>
            ) : (
              <button type="button" disabled className={`${OUTLINE} cursor-not-allowed opacity-50 hover:bg-white`}>
                {copy.viewAccount}
              </button>
            )}
          </div>
        </section>
      </div>

      <section className={CARD}>
        <h3 className="text-[17px] font-bold text-slate-900">{copy.recordTitle}</h3>
        <p className="mt-5 text-[15px] font-bold text-slate-900">{recordLine}</p>
        <p className="mt-4 text-[15px] text-slate-600">{copy.recordNote}</p>
      </section>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Link to={SUBSCRIPTIONS_PATH} className={OUTLINE}>
          {copy.back}
        </Link>
        {access.secondaryAction === "contactOwner" ? (
          sub.email ? (
            <a
              href={`mailto:${sub.email}?subject=${encodeURIComponent(copy.contactSubject(plan))}`}
              className={OUTLINE}
            >
              {secondary.label}
            </a>
          ) : (
            <button type="button" disabled className={`${OUTLINE} cursor-not-allowed opacity-50 hover:bg-white`}>
              {secondary.label}
            </button>
          )
        ) : (
          <button type="button" onClick={() => toast.info(secondary.unavailable)} className={OUTLINE}>
            {secondary.label}
          </button>
        )}
      </div>

      <div className="pt-2">
        <AdminDataFooter period={sub.period} />
      </div>
    </div>
  );
};

export default SubscriptionDetail;
