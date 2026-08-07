"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLanguage } from "@/lib/i18n";

export default function Header() {
  const pathname = usePathname();
  const { language, setLanguage, t } = useLanguage();

  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link className={`brand${language === "uk" ? " brand-uk" : ""}`} href="/" aria-label={t("joblyHome")}><span className="brand-mark">{language === "uk" ? "В" : "J"}</span>{language === "uk" ? "ВАКАНСІЙКО" : "Jobly"}</Link>
        <nav aria-label={t("mainNavigation")}>
          <Link className={pathname === "/" ? "active" : ""} href="/">{t("home")}</Link>
          <Link className={pathname.startsWith("/jobs") && pathname !== "/jobs/new" ? "active" : ""} href="/jobs">{t("applications")}</Link>
          <div className="language-switcher" role="group" aria-label={t("language")}><button className={language === "uk" ? "active" : ""} onClick={() => setLanguage("uk")} type="button">UA</button><button className={language === "en" ? "active" : ""} onClick={() => setLanguage("en")} type="button">EN</button></div>
          <Link className="button button-small button-primary" href="/jobs/new"><span aria-hidden="true">＋</span> {t("addJob")}</Link>
        </nav>
      </div>
    </header>
  );
}
