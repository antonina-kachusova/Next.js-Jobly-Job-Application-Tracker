"use client";

import Link from "next/link";
import { useLanguage } from "@/lib/i18n";

export default function Home() {
  const { t } = useLanguage();
  const features = [{ number: "01", title: t("stayOrganized"), text: t("stayOrganizedText") }, { number: "02", title: t("seeProgress"), text: t("seeProgressText") }, { number: "03", title: t("keepPrivate"), text: t("keepPrivateText") }];
  return (
    <>
      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-copy">
            <p className="eyebrow">{t("heroEyebrow")}</p>
            <h1>{t("heroTitle")} <span>{t("heroAccent")}</span></h1>
            <p className="hero-text">{t("heroText")}</p>
            <div className="hero-actions">
              <Link className="button button-primary" href="/jobs">{t("viewApplications")} <span aria-hidden="true">→</span></Link>
              <Link className="button button-secondary" href="/jobs/new">{t("addNewJob")}</Link>
            </div>
          </div>
          <div className="hero-visual" aria-label={t("progressPreview")}>
            <div className="visual-glow" />
            <div className="preview-card preview-main">
              <div className="preview-top"><span className="preview-logo">A</span><span className="status-badge status-interview">{t("interview")}</span></div>
              <p className="preview-company">Aurora Labs</p>
              <h2>Junior Frontend Developer</h2>
              <div className="preview-meta"><span>Kyiv · Remote</span><span>{t("twoDaysAgo")}</span></div>
              <div className="progress-line"><span /></div>
              <p className="progress-label">{t("applicationProgress")} <strong>60%</strong></p>
            </div>
            <div className="preview-card preview-small preview-offer"><span className="dot dot-green" /><div><small>{t("greatNews")}</small><strong>{t("offerReceived")}</strong></div></div>
            <div className="preview-card preview-small preview-count"><strong>8</strong><span>{t("activeApplications")}</span></div>
          </div>
        </div>
      </section>

      <section className="feature-section">
        <div className="container">
          <p className="eyebrow">{t("betterWay")}</p>
          <div className="feature-heading"><h2>{t("lessSpreadsheet")}<br />{t("moreMomentum")}</h2><p>{t("toolsText")}</p></div>
          <div className="feature-grid">
            {features.map((feature) => <article className="feature-card" key={feature.number}><span>{feature.number}</span><h3>{feature.title}</h3><p>{feature.text}</p></article>)}
          </div>
        </div>
      </section>
    </>
  );
}
