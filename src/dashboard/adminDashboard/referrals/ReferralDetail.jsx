import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { AUTH_ROUTES } from "../../../config/adminAuth";
import { useAdminReferral } from "../../../hooks/useAdminReferrals";
import { formatDate, joinParts } from "../../../utils/format";
import AdminPageHeader from "../components/AdminPageHeader";
import AdminDataFooter from "../components/AdminDataFooter";
import RangeSelector from "../components/RangeSelector";
import { DEFAULT_RANGE_DAYS } from "../components/adminUiConfig";
import {
  DEFAULT_INVITE_DESCRIPTION,
  REFERRAL_CHANNELS,
  REFERRAL_DETAIL_COPY as copy,
  REFERRAL_INVITE_DESCRIPTION,
  REFERRAL_OUTCOME,
  REFERRAL_STATUS,
  REFERRAL_STATUS_EVENT,
  REFERRALS_COPY,
} from "./referralsConfig";

const REFERRALS_PATH = `${AUTH_ROUTES.ADMIN_DASHBOARD}/referrals`;

const statusLabel = (status) => REFERRAL_STATUS[status]?.label || status;

const Field = ({ label, value }) => (
  <div className="min-w-0">
    <dt className="text-[13px] text-slate-600">{label}</dt>
    <dd className="mt-2 truncate text-[15px] text-slate-900">{value}</dd>
  </div>
);

// Recorded activity entries, derived from the referral record.
function activityFor(referral) {
  const describeInvite = REFERRAL_INVITE_DESCRIPTION[referral.channel] || DEFAULT_INVITE_DESCRIPTION;
  const statusEvent = REFERRAL_STATUS_EVENT[referral.status];
  return [
    {
      key: "invited",
      title: joinParts(formatDate(referral.invitedAt), copy.invitationSent),
      description: describeInvite(referral.referrer, referral.invitee),
    },
    statusEvent && {
      key: "status",
      title: joinParts(statusLabel(referral.status), statusEvent.title),
      description: statusEvent.description,
    },
  ].filter(Boolean);
}

const ReferralDetail = () => {
  const { referralId } = useParams();
  const [rangeDays, setRangeDays] = useState(DEFAULT_RANGE_DAYS);
  const { data: referral } = useAdminReferral(referralId);

  return (
    <div className="space-y-6">
      <AdminPageHeader title={copy.title} subtitle={copy.subtitle}>
        <RangeSelector value={rangeDays} onChange={setRangeDays} />
      </AdminPageHeader>

      <p className="text-[13px] text-slate-600">
        <Link to={REFERRALS_PATH} className="hover:underline">
          {copy.breadcrumbRoot}
        </Link>
        {" / "}
        {copy.title}
      </p>

      {referral ? (
        <>
          <section className="rounded-2xl border border-slate-200/70 bg-white px-6 pb-20 pt-7">
            <h3 className="text-[26px] font-bold leading-tight text-slate-900">
              {REFERRALS_COPY.pair(referral.referrer, referral.invitee)}
            </h3>
            <p className="mt-5 text-[15px] text-slate-800">
              {joinParts(statusLabel(referral.status), REFERRAL_OUTCOME[referral.status])}
            </p>
            <dl className="mt-6 grid grid-cols-2 gap-x-6 gap-y-5 lg:grid-cols-4">
              <Field label={copy.fields.referrer} value={referral.referrer} />
              <Field label={copy.fields.invitee} value={referral.invitee} />
              <Field label={copy.fields.invited} value={formatDate(referral.invitedAt)} />
              <Field label={copy.fields.channel} value={REFERRAL_CHANNELS[referral.channel] || referral.channel} />
            </dl>
          </section>

          <section className="rounded-2xl border border-slate-200/70 bg-white px-6 pb-6 pt-6">
            <h3 className="text-[21px] font-bold text-slate-900">{copy.activityTitle}</h3>
            <ol className="mt-4 space-y-4">
              {activityFor(referral).map((entry) => (
                <li key={entry.key}>
                  <p className="text-[15px] text-slate-900">{entry.title}</p>
                  <p className="mt-4 text-[15px] text-slate-600">{entry.description}</p>
                </li>
              ))}
            </ol>
          </section>
        </>
      ) : (
        <section className="flex flex-col items-center rounded-2xl border border-slate-200/70 bg-white px-6 py-16 text-center">
          <h3 className="text-xl font-extrabold text-brand-950">{copy.notFoundTitle}</h3>
          <p className="mt-1.5 text-sm text-slate-500">{copy.notFoundBody}</p>
        </section>
      )}

      <Link to={REFERRALS_PATH} className="inline-block text-[15px] text-slate-800 hover:underline">
        {copy.backLink}
      </Link>

      <div className="pt-20">
        <AdminDataFooter period={referral?.period} />
      </div>
    </div>
  );
};

export default ReferralDetail;
