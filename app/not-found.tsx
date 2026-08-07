"use client";

import Link from "next/link";
import { useLanguage } from "@/lib/i18n";

export default function NotFound() {
  const { t } = useLanguage();
  return <div className="not-found-page"><div><p className="error-code">404</p><p className="eyebrow">{t("pageNotFound")}</p><h1>{t("slippedAway")}</h1><p>{t("pageNotFoundText")}</p><Link className="button button-primary" href="/">{t("returnHome")}</Link></div></div>;
}
