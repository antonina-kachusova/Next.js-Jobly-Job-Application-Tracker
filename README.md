# Jobly — Job Application Tracker

[English](#english) · [Українська](#ua) · [View Live Site](https://next-js-jobly-job-application-track.vercel.app/)

[![Jobly — Job Application Tracker Demo](public/demo/jobly-demo.gif)](https://next-js-jobly-job-application-track.vercel.app/)

## English
Jobly is a responsive job application tracker built with Next.js, React, and TypeScript. It gives job seekers one clear place to save opportunities, monitor application progress, and keep the information they need for interviews and follow-ups.
The application works entirely in the browser. It does not require an account or a backend, and the user's job data remains on their device.

### What users can do
- View all job applications on a responsive dashboard
- Add new opportunities with company, position, location, URL, date, description, and personal notes
- Edit existing applications and delete them with a confirmation step
- Track progress with `Saved`, `Applied`, `Interview`, `Offer`, and `Rejected` statuses
- Search applications by company or position
- Filter applications by status
- Open a dedicated details page for every application
- Keep application data after a page reload through browser storage
- Switch the complete interface between English and Ukrainian
- Keep the selected interface language between visits
- Use the application comfortably on desktop, tablet, and mobile screens

### Technology stack
- Next.js 16 with App Router
- React 19
- TypeScript
- React hooks and Context API
- Browser `localStorage`
- Plain CSS
- ESLint
- Vercel
  
The project intentionally uses no backend, authentication service, Tailwind CSS, or external component library.

### Result of the project
The result is a practical, privacy-friendly workspace that replaces scattered notes and spreadsheets with one focused application. Users can quickly understand where each opportunity stands, find important details, and decide what to do next.
The project also demonstrates a complete frontend workflow: reusable UI components, typed data, controlled forms, validation, dynamic routing, persistent client-side state, responsive design, and interface localization.

### Main features
- Full create, read, update, and delete workflow for job applications
- Dynamic job details route using `/jobs/[id]`
- Controlled React form shared by create and edit flows
- Validation for required fields and job URLs
- Typed reusable `useLocalStorage` hook
- Realistic demo applications for first-time visitors
- Empty, loading, filtered, and not-found states
- Custom 404 page
- English and Ukrainian translation dictionaries
- Locale-aware status labels and formatted dates
- Accessible labels for navigation, filters, controls, and links
- Responsive layout built without a CSS framework

### Technology stack
- Next.js 16 with App Router
- React 19
- TypeScript
- React hooks and Context API
- Browser `localStorage`
- Plain CSS
- ESLint
- Vercel
The project intentionally uses no backend, authentication service, Tailwind CSS, or external component library.

### What I learned
While building Jobly, I learned how to:
- Structure a multi-page project with the Next.js App Router
- Create static, dynamic, and custom not-found routes
- Model application data and component props with TypeScript
- Build controlled forms and display validation feedback
- Share one form between create and edit operations
- Persist typed state safely in `localStorage`
- Avoid hydration-related storage issues by waiting for client initialization
- Derive searched and filtered data with `useMemo`
- Build reusable cards, filters, badges, forms, and empty states
- Manage a global language preference with React Context
- Design and use a typed translation dictionary
- Format dates according to the selected locale with `Intl.DateTimeFormat`
- Build a responsive interface using CSS Grid, Flexbox, and media queries
- Verify the project with TypeScript, ESLint, and Next.js build tools

### Improvements and optimizations
- `useMemo` prevents the filtered application list from being recalculated on unrelated renders
- A generic `useLocalStorage` hook centralizes browser persistence instead of duplicating storage logic across pages
- The create and edit experiences reuse the same `JobForm` component
- Shared status and date utilities keep labels and formatting consistent
- A single language provider updates the entire interface and saves the user's preference
- Application data and interface language are stored separately, so changing the language never changes user content
- System fonts remove a network dependency and allow the interface to render immediately
- The project uses no heavy UI or localization dependencies, keeping the implementation focused
- Responsive breakpoints adapt navigation, forms, cards, actions, and detail layouts to smaller screens

### Project structure
```text
app/                  Routes, pages, root layout, and global styles
  jobs/               Dashboard, create page, and dynamic details page
components/           Reusable application UI components
data/                 Initial demo applications
hooks/                Reusable localStorage hook
lib/                  Language provider and translation dictionaries
types/                TypeScript job and status types
utils/                Date formatting, ID generation, and status helpers
```

### Run locally
Requirements: Node.js and npm.
```bash
git clone https://github.com/antonina-kachusova/Next.js-Jobly-Job-Application-Tracker.git
cd Next.js-Jobly-Job-Application-Tracker
npm install
npm run dev
```
Open [http://localhost:3000](http://localhost:3000). If port `3000` is already in use, Next.js will display the alternative local address in the terminal.

### Available scripts
```bash
npm run dev      # Start the development server
npm run lint     # Run ESLint
npm run build    # Create a production build
npm run start    # Start the production server
```

### Data and privacy
Job applications are stored in the current browser's `localStorage`. They are not uploaded to a server. This makes the project simple and private, but it also means that data is not automatically synchronized between browsers or devices and may be lost if browser storage is cleared.

### Author
Antonina Kachusova

---

<a id="ua"></a>

## ВАКАНСІЙКО — українська версія

**ВАКАНСІЙКО** — це адаптивний застосунок для відстеження відгуків на вакансії, створений за допомогою Next.js, React і TypeScript. Він надає користувачеві одне зрозуміле місце для збереження вакансій, контролю етапів пошуку роботи та ведення нотаток для співбесід і наступних кроків.

Застосунок повністю працює у браузері. Він не потребує реєстрації або backend, а дані про вакансії залишаються на пристрої користувача.

### Що може робити користувач

- Переглядати всі відгуки на адаптивній панелі
- Додавати компанію, посаду, місце, посилання, дату, опис вакансії та особисті нотатки
- Редагувати наявні відгуки та видаляти їх після підтвердження
- Відстежувати прогрес за статусами `Збережено`, `Надіслано`, `Співбесіда`, `Офер` і `Відмовлено`
- Шукати відгуки за назвою компанії або посади
- Фільтрувати відгуки за статусом
- Відкривати окрему сторінку з деталями кожної вакансії
- Зберігати дані після перезавантаження сторінки завдяки сховищу браузера
- Перемикати весь інтерфейс між українською та англійською мовами
- Зберігати вибрану мову між відвідуваннями
- Зручно користуватися застосунком на комп’ютері, планшеті й телефоні

### Результат проєкту

У результаті створено практичний і приватний робочий простір, який замінює розрізнені нотатки й таблиці одним зосередженим застосунком. Користувач швидко бачить стан кожної можливості, знаходить важливі деталі та розуміє свій наступний крок.

Проєкт також демонструє повний цикл frontend-розробки: багаторазові UI-компоненти, типізовані дані, контрольовані форми, валідацію, динамічну маршрутизацію, постійний клієнтський стан, адаптивний дизайн і локалізацію інтерфейсу.

### Основні можливості

- Повний цикл створення, перегляду, редагування та видалення відгуків
- Динамічна сторінка деталей за маршрутом `/jobs/[id]`
- Спільна контрольована React-форма для створення й редагування
- Валідація обов’язкових полів і посилання на вакансію
- Типізований багаторазовий hook `useLocalStorage`
- Реалістичні демонстраційні вакансії для першого запуску
- Стани завантаження, порожнього списку та відсутності результатів
- Власна сторінка 404
- Словники українського й англійського перекладу
- Локалізовані назви статусів і форматування дат
- Доступні текстові мітки для навігації, фільтрів, елементів керування та посилань
- Адаптивний інтерфейс без CSS-фреймворку

### Технології

- Next.js 16 з App Router
- React 19
- TypeScript
- React hooks і Context API
- Browser `localStorage`
- Чистий CSS
- ESLint

У проєкті навмисно не використовуються backend, сервіс авторизації, Tailwind CSS або зовнішня бібліотека компонентів.

### Що я вивчила

Під час створення ВАКАНСІЙКО я навчилася:

- Організовувати багатосторінковий проєкт із Next.js App Router
- Створювати статичні, динамічні та власні not-found маршрути
- Описувати дані застосунку та props компонентів за допомогою TypeScript
- Створювати контрольовані форми та показувати повідомлення валідації
- Використовувати одну форму для створення й редагування даних
- Безпечно зберігати типізований стан у `localStorage`
- Уникати проблем гідратації під час ініціалізації даних із браузерного сховища
- Формувати результати пошуку та фільтрації за допомогою `useMemo`
- Створювати багаторазові картки, фільтри, badges, форми й порожні стани
- Керувати глобальним вибором мови через React Context
- Проєктувати й використовувати типізований словник перекладів
- Форматувати дати відповідно до вибраної локалі через `Intl.DateTimeFormat`
- Створювати адаптивний інтерфейс за допомогою CSS Grid, Flexbox і media queries
- Перевіряти проєкт інструментами TypeScript, ESLint і Next.js

### Покращення й оптимізація

- `useMemo` запобігає повторному обчисленню відфільтрованого списку під час не пов’язаних із ним рендерів
- Універсальний hook `useLocalStorage` централізує роботу зі сховищем замість дублювання логіки на різних сторінках
- Створення й редагування використовують один компонент `JobForm`
- Спільні утиліти статусів і дат забезпечують однакові назви та форматування в усьому застосунку
- Єдиний провайдер мови оновлює весь інтерфейс і зберігає вибір користувача
- Дані вакансій і мова інтерфейсу зберігаються окремо, тому перемикання мови не змінює введений користувачем контент
- Системні шрифти прибирають мережеву залежність і дають змогу відразу відобразити інтерфейс
- Відсутність важких UI- та i18n-бібліотек робить реалізацію компактною
- Адаптивні точки переходу змінюють навігацію, форми, картки, кнопки та сторінку деталей для малих екранів

### Структура проєкту

```text
app/                  Маршрути, сторінки, головний layout і глобальні стилі
  jobs/               Панель, сторінка створення та динамічна сторінка деталей
components/           Багаторазові компоненти інтерфейсу
data/                 Початкові демонстраційні вакансії
hooks/                Багаторазовий hook для localStorage
lib/                  Провайдер мови та словники перекладів
types/                TypeScript-типи вакансії та статусів
utils/                Форматування дат, створення ID і робота зі статусами
```

### Локальний запуск

Потрібні Node.js і npm.

```bash
git clone https://github.com/antonina-kachusova/Next.js-Jobly-Job-Application-Tracker.git
cd Next.js-Jobly-Job-Application-Tracker
npm install
npm run dev
```

Відкрийте [http://localhost:3000](http://localhost:3000). Якщо порт `3000` уже зайнятий, Next.js покаже в терміналі іншу локальну адресу.

### Доступні команди

```bash
npm run dev      # Запустити сервер розробки
npm run lint     # Запустити ESLint
npm run build    # Створити production-збірку
npm run start    # Запустити production-сервер
```

### Дані та приватність

Відгуки зберігаються у `localStorage` поточного браузера й не надсилаються на сервер. Це робить застосунок простим і приватним, але дані не синхронізуються автоматично між браузерами чи пристроями та можуть бути втрачені після очищення браузерного сховища.

### Авторка

Антоніна Качусова
