export type JobStatus = "saved" | "applied" | "interview" | "offer" | "rejected";

export type Job = {
  id: string;
  company: string;
  position: string;
  location: string;
  jobUrl: string;
  status: JobStatus;
  dateApplied: string;
  description: string;
  notes: string;
};

export type JobFormValues = Omit<Job, "id">;
