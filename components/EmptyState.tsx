import Link from "next/link";
import { useLanguage } from "@/lib/i18n";

type Props = { filtered?: boolean };

export default function EmptyState({ filtered = false }: Props) {
  const { t } = useLanguage();
  return (
    <div className="empty-state">
      <span className="empty-icon" aria-hidden="true">⌁</span>
      <h2>{filtered ? t("noMatches") : t("searchStarts")}</h2>
      <p>{filtered ? t("tryDifferent") : t("addFirstText")}</p>
      {!filtered && <Link className="button button-primary" href="/jobs/new">{t("addFirstJob")}</Link>}
    </div>
  );
}
