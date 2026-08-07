import type { Metadata } from "next";
import AppShell from "@/components/AppShell";
import { LanguageProvider } from "@/lib/i18n";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "Jobly | Job Application Tracker", template: "%s | Jobly" },
  description: "A calm, simple workspace for tracking every job application.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <LanguageProvider><AppShell>{children}</AppShell></LanguageProvider>
      </body>
    </html>
  );
}
