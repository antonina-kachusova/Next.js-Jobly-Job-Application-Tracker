"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import EmptyState from "@/components/EmptyState";
import JobCard from "@/components/JobCard";
import JobFilters from "@/components/JobFilters";
import { initialJobs } from "@/data/initialJobs";
import { useLocalStorage } from "@/hooks/useLocalStorage";
import type { Job, JobStatus } from "@/types/job";
import { useLanguage } from "@/lib/i18n";

export default function JobsPage() {
  const { t } = useLanguage();
  const [jobs, , isReady] = useLocalStorage<Job[]>("jobly-jobs", initialJobs);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState<"all" | JobStatus>("all");
  const filteredJobs = useMemo(() => jobs.filter((job) => {
    const matchesSearch = `${job.company} ${job.position}`.toLowerCase().includes(search.toLowerCase());
    return matchesSearch && (status === "all" || job.status === status);
  }), [jobs, search, status]);

  return (
    <div className="page-shell">
      <section className="container dashboard-heading">
        <div><p className="eyebrow">{t("dashboard")}</p><h1>{t("myApplications")}</h1><p>{t("dashboardText")}</p></div>
        <Link className="button button-primary" href="/jobs/new"><span aria-hidden="true">＋</span> {t("addNewJobShort")}</Link>
      </section>
      <section className="container dashboard-content">
        <div className="dashboard-toolbar"><div><strong>{isReady ? jobs.length : "—"}</strong><span>{t("totalApplications")}</span></div><JobFilters search={search} status={status} onSearchChange={setSearch} onStatusChange={setStatus} /></div>
        {!isReady ? <div className="loading-state">{t("loadingApplications")}</div> : filteredJobs.length > 0 ? <div className="jobs-grid">{filteredJobs.map((job) => <JobCard key={job.id} job={job} />)}</div> : <EmptyState filtered={jobs.length > 0} />}
      </section>
    </div>
  );
}
