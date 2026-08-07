import type { JobStatus } from "@/types/job";
import { getStatusLabel } from "@/utils/statusOptions";
import { useLanguage } from "@/lib/i18n";

export default function StatusBadge({ status }: { status: JobStatus }) {
  const { language } = useLanguage();
  return <span className={`status-badge status-${status}`}><span className="status-dot" />{getStatusLabel(status, language)}</span>;
}
