"use client";

import { FormEvent, useState } from "react";
import type { JobFormValues } from "@/types/job";
import { getStatusOptions } from "@/utils/statusOptions";
import { useLanguage } from "@/lib/i18n";

const emptyValues: JobFormValues = { company: "", position: "", location: "", jobUrl: "", status: "saved", dateApplied: "", description: "", notes: "" };

type Props = {
  initialValues?: JobFormValues;
  submitLabel?: string;
  onSubmit: (values: JobFormValues) => void;
  onCancel: () => void;
};

export default function JobForm({ initialValues = emptyValues, submitLabel, onSubmit, onCancel }: Props) {
  const { language, t } = useLanguage();
  const statusOptions = getStatusOptions(language);
  const [values, setValues] = useState<JobFormValues>(initialValues);
  const [errors, setErrors] = useState<Partial<Record<keyof JobFormValues, string>>>({});

  const updateField = (field: keyof JobFormValues, value: string) => {
    setValues((current) => ({ ...current, [field]: value }));
    if (errors[field]) setErrors((current) => ({ ...current, [field]: undefined }));
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors: typeof errors = {};
    if (!values.company.trim()) nextErrors.company = t("companyRequired");
    if (!values.position.trim()) nextErrors.position = t("positionRequired");
    if (!values.status) nextErrors.status = t("statusRequired");
    if (values.jobUrl && !/^https?:\/\//i.test(values.jobUrl)) nextErrors.jobUrl = t("urlInvalid");
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length === 0) onSubmit({ ...values, company: values.company.trim(), position: values.position.trim() });
  };

  return (
    <form className="job-form" onSubmit={handleSubmit} noValidate>
      <div className="form-section"><div className="form-section-heading"><span>01</span><div><h2>{t("roleDetails")}</h2><p>{t("roleDetailsText")}</p></div></div>
        <div className="form-grid">
          <label>{t("company")} <span className="required">*</span><input className={errors.company ? "invalid" : ""} value={values.company} onChange={(e) => updateField("company", e.target.value)} placeholder={t("companyPlaceholder")} />{errors.company && <small className="field-error">{errors.company}</small>}</label>
          <label>{t("position")} <span className="required">*</span><input className={errors.position ? "invalid" : ""} value={values.position} onChange={(e) => updateField("position", e.target.value)} placeholder={t("positionPlaceholder")} />{errors.position && <small className="field-error">{errors.position}</small>}</label>
          <label>{t("location")}<input value={values.location} onChange={(e) => updateField("location", e.target.value)} placeholder={t("locationPlaceholder")} /></label>
          <label>{t("jobUrl")}<input className={errors.jobUrl ? "invalid" : ""} type="url" value={values.jobUrl} onChange={(e) => updateField("jobUrl", e.target.value)} placeholder="https://company.com/jobs/..." />{errors.jobUrl && <small className="field-error">{errors.jobUrl}</small>}</label>
        </div>
      </div>
      <div className="form-section"><div className="form-section-heading"><span>02</span><div><h2>{t("applicationStatus")}</h2><p>{t("applicationStatusText")}</p></div></div>
        <div className="form-grid">
          <label>{t("status")} <span className="required">*</span><select value={values.status} onChange={(e) => updateField("status", e.target.value)}>{statusOptions.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}</select></label>
          <label>{t("dateApplied")}<input lang={language} type="date" value={values.dateApplied} onChange={(e) => updateField("dateApplied", e.target.value)} /></label>
        </div>
      </div>
      <div className="form-section"><div className="form-section-heading"><span>03</span><div><h2>{t("notesContext")}</h2><p>{t("notesContextText")}</p></div></div>
        <div className="form-stack">
          <label>{t("jobDescription")}<textarea rows={5} value={values.description} onChange={(e) => updateField("description", e.target.value)} placeholder={t("descriptionPlaceholder")} /></label>
          <label>{t("personalNotes")}<textarea rows={4} value={values.notes} onChange={(e) => updateField("notes", e.target.value)} placeholder={t("notesPlaceholder")} /></label>
        </div>
      </div>
      <div className="form-actions"><button className="button button-secondary" type="button" onClick={onCancel}>{t("cancel")}</button><button className="button button-primary" type="submit">{submitLabel ?? t("saveApplication")} <span aria-hidden="true">→</span></button></div>
    </form>
  );
}
