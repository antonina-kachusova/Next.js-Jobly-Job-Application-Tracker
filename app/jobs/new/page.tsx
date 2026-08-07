"use client";

import { useRouter } from "next/navigation";
import JobForm from "@/components/JobForm";
import { initialJobs } from "@/data/initialJobs";
import { useLocalStorage } from "@/hooks/useLocalStorage";
import type { Job, JobFormValues } from "@/types/job";
import { generateId } from "@/utils/generateId";
import { useLanguage } from "@/lib/i18n";

export default function NewJobPage() {
  const { t } = useLanguage();
  const router = useRouter();
  const [jobs, setJobs, isReady] = useLocalStorage<Job[]>("jobly-jobs", initialJobs);

  const addJob = (values: JobFormValues) => {
    if (!isReady) return;
    const job: Job = { id: generateId(), ...values };
    setJobs([job, ...jobs]);
    router.push(`/jobs/${job.id}`);
  };

  return <div className="form-page"><div className="container narrow-container"><div className="page-heading"><p className="eyebrow">{t("newOpportunity")}</p><h1>{t("addApplication")}</h1><p>{t("newApplicationText")}</p></div>{isReady ? <JobForm onSubmit={addJob} onCancel={() => router.push("/jobs")} /> : <div className="loading-state">{t("preparingForm")}</div>}</div></div>;
}
