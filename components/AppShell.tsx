"use client";

import Header from "./Header";
import { useLanguage } from "@/lib/i18n";

export default function AppShell({ children }: { children: React.ReactNode }) {
  const { language, t } = useLanguage();
  return <><Header /><main>{children}</main><footer className="site-footer"><div className="container footer-inner"><span>{language === "uk" ? "ВАКАНСІЙКО" : "Jobly"}</span><span>{t("builtBy")}</span></div></footer></>;
}
