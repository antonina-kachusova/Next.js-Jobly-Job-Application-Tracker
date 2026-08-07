import type { Language } from "@/lib/i18n";

export function formatDate(date: string, language: Language): string {
  if (!date) return language === "uk" ? "Не вказано" : "Not provided";

  return new Intl.DateTimeFormat(language === "uk" ? "uk-UA" : "en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${date}T00:00:00Z`));
}
