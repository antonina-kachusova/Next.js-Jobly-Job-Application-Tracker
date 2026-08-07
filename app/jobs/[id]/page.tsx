"use client";

import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useState } from "react";
import JobForm from "@/components/JobForm";
import StatusBadge from "@/components/StatusBadge";
import { initialJobs } from "@/data/initialJobs";
import { useLocalStorage } from "@/hooks/useLocalStorage";
import type { Job, JobFormValues } from "@/types/job";
import { formatDate } from "@/utils/formatDate";
import { useLanguage } from "@/lib/i18n";

export default function JobDetailsPage() {
  const { language, t } = useLanguage();
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const [jobs, setJobs, isReady] = useLocalStorage<Job[]>("jobly-jobs", initialJobs);
  const [isEditing, setIsEditing] = useState(false);
  const job = jobs.find((item) => item.id === id);

  if (!isReady) return <div className="container loading-state page-loading">{t("loadingApplication")}</div>;
  if (!job) return <div className="container empty-state page-loading"><span className="empty-icon">?</span><h1>{t("applicationNotFound")}</h1><p>{t("notFoundJobText")}</p><Link className="button button-primary" href="/jobs">{t("backApplications")}</Link></div>;

  const updateJob = (values: JobFormValues) => { setJobs(jobs.map((item) => item.id === job.id ? { ...item, ...values } : item)); setIsEditing(false); };
  const deleteJob = () => { if (window.confirm(t("deleteConfirm", { position: job.position, company: job.company }))) { setJobs(jobs.filter((item) => item.id !== job.id)); router.push("/jobs"); } };
  const { id: _id, ...formValues } = job;
  void _id;

  if (isEditing) return <div className="form-page"><div className="container narrow-container"><div className="page-heading"><p className="eyebrow">{t("updateApplication")}</p><h1>{t("editJob")}</h1><p>{t("editText")}</p></div><JobForm initialValues={formValues} submitLabel={t("saveChanges")} onSubmit={updateJob} onCancel={() => setIsEditing(false)} /></div></div>;

  return (
    <div className="details-page"><div className="container details-container">
      <Link className="back-link" href="/jobs">← {t("backApplications")}</Link>
      <div className="details-hero"><div className="details-title"><div className="company-avatar large">{job.company.charAt(0)}</div><div><StatusBadge status={job.status} /><p>{job.company}</p><h1>{job.position}</h1><span className="job-location">⌖ {job.location || t("locationMissing")}</span></div></div><div className="details-actions"><button className="button button-secondary" onClick={() => setIsEditing(true)}>{t("editApplication")}</button><button className="button button-danger" onClick={deleteJob}>{t("delete")}</button></div></div>
      <div className="details-grid"><div className="details-main">
        <section className="detail-card"><h2>{t("jobDescription")}</h2><p className="pre-line">{job.description || t("noDescription")}</p></section>
        <section className="detail-card"><h2>{t("personalNotes")}</h2><p className="pre-line">{job.notes || t("noNotes")}</p></section>
      </div><aside className="details-sidebar"><section className="detail-card"><h2>{t("applicationDetails")}</h2><dl><div><dt>{t("status")}</dt><dd><StatusBadge status={job.status} /></dd></div><div><dt>{t("dateApplied")}</dt><dd>{formatDate(job.dateApplied, language)}</dd></div><div><dt>{t("location")}</dt><dd>{job.location || t("notProvided")}</dd></div></dl>{job.jobUrl && <a className="button button-secondary button-full" href={job.jobUrl} target="_blank" rel="noreferrer">{t("viewListing")} ↗</a>}</section></aside></div>
    </div></div>
  );
}
