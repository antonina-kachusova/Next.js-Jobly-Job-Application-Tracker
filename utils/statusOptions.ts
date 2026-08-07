import type { JobStatus } from "@/types/job";
import type { Language } from "@/lib/i18n";

const labels: Record<Language, Record<JobStatus, string>> = {
  en: { saved: "Saved", applied: "Applied", interview: "Interview", offer: "Offer", rejected: "Rejected" },
  uk: { saved: "Збережено", applied: "Надіслано", interview: "Співбесіда", offer: "Офер", rejected: "Відмовлено" },
};

export const getStatusOptions = (language: Language) => (Object.keys(labels[language]) as JobStatus[]).map((value) => ({ value, label: labels[language][value] }));
export const getStatusLabel = (status: JobStatus, language: Language) => labels[language][status] ?? status;
