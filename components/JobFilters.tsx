import type { JobStatus } from "@/types/job";
import { getStatusOptions } from "@/utils/statusOptions";
import { useLanguage } from "@/lib/i18n";

type Props = {
  search: string;
  status: "all" | JobStatus;
  onSearchChange: (value: string) => void;
  onStatusChange: (value: "all" | JobStatus) => void;
};

export default function JobFilters({ search, status, onSearchChange, onStatusChange }: Props) {
  const { language, t } = useLanguage();
  const statusOptions = getStatusOptions(language);
  return (
    <div className="filters">
      <label className="search-field"><span aria-hidden="true">⌕</span><span className="sr-only">{t("searchLabel")}</span><input value={search} onChange={(event) => onSearchChange(event.target.value)} placeholder={t("searchPlaceholder")} /></label>
      <label className="select-field"><span className="sr-only">{t("filterStatus")}</span><select value={status} onChange={(event) => onStatusChange(event.target.value as "all" | JobStatus)}><option value="all">{t("allStatuses")}</option>{statusOptions.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}</select></label>
    </div>
  );
}
