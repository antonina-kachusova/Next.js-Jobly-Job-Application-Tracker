import Link from "next/link";
import type { Job } from "@/types/job";
import { formatDate } from "@/utils/formatDate";
import StatusBadge from "./StatusBadge";
import { useLanguage } from "@/lib/i18n";

export default function JobCard({ job }: { job: Job }) {
  const { language, t } = useLanguage();
  return (
    <article className="job-card">
      <div className="job-card-top">
        <div className="company-avatar" aria-hidden="true">{job.company.charAt(0).toUpperCase()}</div>
        <StatusBadge status={job.status} />
      </div>
      <div className="job-card-body">
        <p className="company-name">{job.company}</p>
        <h2><Link href={`/jobs/${job.id}`}>{job.position}</Link></h2>
        <p className="job-location"><span aria-hidden="true">⌖</span>{job.location || t("locationMissing")}</p>
      </div>
      <div className="job-card-footer">
        <span>{job.dateApplied ? `${t("applied")} ${formatDate(job.dateApplied, language)}` : t("notApplied")}</span>
        <Link aria-label={t("viewJobAria", { position: job.position, company: job.company })} href={`/jobs/${job.id}`}>{t("viewDetails")} <span aria-hidden="true">→</span></Link>
      </div>
    </article>
  );
}
