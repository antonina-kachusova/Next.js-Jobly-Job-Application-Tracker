"use client";

import { createContext, useContext, useEffect, useState } from "react";

export type Language = "uk" | "en";

const translations = {
  en: {
    home: "Home", applications: "Applications", addJob: "Add job", mainNavigation: "Main navigation", joblyHome: "Jobly home",
    builtBy: "Built by Antonina Kachusova",
    heroEyebrow: "Your job search, organized", heroTitle: "Make every application", heroAccent: "count.", heroText: "A focused place to track opportunities, prepare for interviews, and move closer to your next frontend role.", viewApplications: "View my applications", addNewJob: "Add a new job", progressPreview: "Application progress preview", interview: "Interview", twoDaysAgo: "2 days ago", applicationProgress: "Application progress", greatNews: "Great news!", offerReceived: "Offer received", activeApplications: "Active applications",
    betterWay: "A better way to search", lessSpreadsheet: "Less spreadsheet.", moreMomentum: "More momentum.", toolsText: "Simple tools designed to keep your job search clear and manageable.", stayOrganized: "Stay organized", stayOrganizedText: "Keep every role, link, note, and deadline together.", seeProgress: "See your progress", seeProgressText: "Move applications from saved to offer with clear statuses.", keepPrivate: "Keep it private", keepPrivateText: "Your application data stays in this browser on your device.",
    dashboard: "Application dashboard", myApplications: "My applications", dashboardText: "Keep track of every opportunity and your next move.", addNewJobShort: "Add new job", totalApplications: "Total applications", loadingApplications: "Loading your applications…",
    searchLabel: "Search by company or position", searchPlaceholder: "Search company or position...", filterStatus: "Filter by status", allStatuses: "All statuses",
    noMatches: "No matching applications", searchStarts: "Your job search starts here", tryDifferent: "Try a different search term or status filter.", addFirstText: "Add your first opportunity and keep every detail in one calm place.", addFirstJob: "Add your first job",
    locationMissing: "Location not provided", applied: "Applied", notApplied: "Not applied yet", viewDetails: "View details", viewJobAria: "View {position} at {company}",
    newOpportunity: "New opportunity", addApplication: "Add a job application", newApplicationText: "Capture the details now so your next steps stay clear.", preparingForm: "Preparing the form…",
    saveApplication: "Save application", roleDetails: "Role details", roleDetailsText: "The essential information about this opportunity.", company: "Company", position: "Position", location: "Location", jobUrl: "Job URL", companyPlaceholder: "e.g. Aurora Labs", positionPlaceholder: "e.g. Junior Frontend Developer", locationPlaceholder: "e.g. Kyiv · Remote", applicationStatus: "Application status", applicationStatusText: "Keep the timeline accurate and easy to scan.", status: "Status", dateApplied: "Date applied", notesContext: "Notes & context", notesContextText: "Add anything that will help you prepare and follow up.", jobDescription: "Job description", descriptionPlaceholder: "Paste the key responsibilities and requirements...", personalNotes: "Personal notes", notesPlaceholder: "Contacts, interview preparation, follow-up reminders...", cancel: "Cancel", companyRequired: "Company is required.", positionRequired: "Position is required.", statusRequired: "Status is required.", urlInvalid: "Enter a full URL starting with http:// or https://.",
    loadingApplication: "Loading application…", applicationNotFound: "Application not found", notFoundJobText: "This job may have been deleted or the link is no longer valid.", backApplications: "Back to applications", updateApplication: "Update application", editJob: "Edit job details", editText: "Keep your opportunity information accurate and useful.", saveChanges: "Save changes", deleteConfirm: "Delete the {position} application at {company}?", editApplication: "Edit application", delete: "Delete", noDescription: "No job description has been added yet.", noNotes: "No personal notes have been added yet.", applicationDetails: "Application details", notProvided: "Not provided", viewListing: "View original listing",
    pageNotFound: "Page not found", slippedAway: "This opportunity slipped away.", pageNotFoundText: "The page you are looking for does not exist, but your next application is still waiting.", returnHome: "Return home",
    saved: "Saved", offer: "Offer", rejected: "Rejected", language: "Language",
  },
  uk: {
    home: "Головна", applications: "Відгуки", addJob: "Додати вакансію", mainNavigation: "Головна навігація", joblyHome: "Головна сторінка Jobly",
    builtBy: "Створила Антоніна Качусова",
    heroEyebrow: "Ваш пошук роботи — організований", heroTitle: "Нехай кожен відгук", heroAccent: "має значення.", heroText: "Зручне місце, де можна відстежувати вакансії, готуватися до співбесід і наближатися до наступної роботи у frontend.", viewApplications: "Переглянути мої відгуки", addNewJob: "Додати нову вакансію", progressPreview: "Попередній перегляд прогресу", interview: "Співбесіда", twoDaysAgo: "2 дні тому", applicationProgress: "Прогрес відгуку", greatNews: "Чудові новини!", offerReceived: "Отримано офер", activeApplications: "Активні відгуки",
    betterWay: "Зручніший пошук роботи", lessSpreadsheet: "Менше таблиць.", moreMomentum: "Більше руху вперед.", toolsText: "Прості інструменти, які роблять пошук роботи зрозумілим і керованим.", stayOrganized: "Тримайте все до ладу", stayOrganizedText: "Зберігайте вакансії, посилання, нотатки й дедлайни разом.", seeProgress: "Слідкуйте за прогресом", seeProgressText: "Переводьте відгуки зі збережених до офера за допомогою зрозумілих статусів.", keepPrivate: "Ваші дані приватні", keepPrivateText: "Дані про відгуки залишаються у цьому браузері на вашому пристрої.",
    dashboard: "Панель відгуків", myApplications: "Мої відгуки", dashboardText: "Стежте за кожною можливістю та плануйте наступний крок.", addNewJobShort: "Додати вакансію", totalApplications: "Усього відгуків", loadingApplications: "Завантаження відгуків…",
    searchLabel: "Пошук за компанією або посадою", searchPlaceholder: "Компанія або посада...", filterStatus: "Фільтр за статусом", allStatuses: "Усі статуси",
    noMatches: "Відгуків не знайдено", searchStarts: "Ваш пошук роботи починається тут", tryDifferent: "Спробуйте інший пошуковий запит або статус.", addFirstText: "Додайте першу вакансію та зберігайте всі деталі в одному місці.", addFirstJob: "Додати першу вакансію",
    locationMissing: "Місце не вказано", applied: "Відгук від", notApplied: "Ще не надіслано", viewDetails: "Докладніше", viewJobAria: "Переглянути вакансію {position} у {company}",
    newOpportunity: "Нова можливість", addApplication: "Додати відгук на вакансію", newApplicationText: "Збережіть деталі зараз, щоб чітко бачити наступні кроки.", preparingForm: "Підготовка форми…",
    saveApplication: "Зберегти відгук", roleDetails: "Деталі вакансії", roleDetailsText: "Основна інформація про цю можливість.", company: "Компанія", position: "Посада", location: "Місце", jobUrl: "Посилання на вакансію", companyPlaceholder: "наприклад, Aurora Labs", positionPlaceholder: "наприклад, Junior Frontend Developer", locationPlaceholder: "наприклад, Київ · Віддалено", applicationStatus: "Статус відгуку", applicationStatusText: "Зберігайте точну й зрозумілу хронологію.", status: "Статус", dateApplied: "Дата відгуку", notesContext: "Нотатки й контекст", notesContextText: "Додайте все, що допоможе підготуватися та не забути про наступні кроки.", jobDescription: "Опис вакансії", descriptionPlaceholder: "Вставте основні обов’язки та вимоги...", personalNotes: "Особисті нотатки", notesPlaceholder: "Контакти, підготовка до співбесіди, нагадування...", cancel: "Скасувати", companyRequired: "Вкажіть компанію.", positionRequired: "Вкажіть посаду.", statusRequired: "Виберіть статус.", urlInvalid: "Введіть повне посилання, що починається з http:// або https://.",
    loadingApplication: "Завантаження відгуку…", applicationNotFound: "Відгук не знайдено", notFoundJobText: "Можливо, цю вакансію видалено або посилання більше не дійсне.", backApplications: "Назад до відгуків", updateApplication: "Оновлення відгуку", editJob: "Редагувати вакансію", editText: "Підтримуйте інформацію про вакансію точною й актуальною.", saveChanges: "Зберегти зміни", deleteConfirm: "Видалити відгук на посаду {position} у {company}?", editApplication: "Редагувати", delete: "Видалити", noDescription: "Опис вакансії ще не додано.", noNotes: "Особисті нотатки ще не додано.", applicationDetails: "Деталі відгуку", notProvided: "Не вказано", viewListing: "Переглянути оригінал вакансії",
    pageNotFound: "Сторінку не знайдено", slippedAway: "Ця можливість вислизнула.", pageNotFoundText: "Такої сторінки не існує, але ваша наступна вакансія вже чекає.", returnHome: "На головну",
    saved: "Збережено", offer: "Офер", rejected: "Відмовлено", language: "Мова",
  },
} as const;

export type TranslationKey = keyof typeof translations.en;
type LanguageContextValue = { language: Language; setLanguage: (language: Language) => void; t: (key: TranslationKey, values?: Record<string, string>) => string };
const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = useState<Language>("en");
  useEffect(() => {
    const stored = localStorage.getItem("jobly-language") as Language | null;
    const initial = stored === "uk" || stored === "en" ? stored : navigator.language.toLowerCase().startsWith("uk") ? "uk" : "en";
    setLanguageState(initial);
    document.documentElement.lang = initial;
  }, []);
  const setLanguage = (next: Language) => { setLanguageState(next); localStorage.setItem("jobly-language", next); document.documentElement.lang = next; };
  const t = (key: TranslationKey, values: Record<string, string> = {}) => Object.entries(values).reduce((text, [name, value]) => text.replace(`{${name}}`, value), translations[language][key] as string);
  return <LanguageContext.Provider value={{ language, setLanguage, t }}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) throw new Error("useLanguage must be used inside LanguageProvider");
  return context;
}
