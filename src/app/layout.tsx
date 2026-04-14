import type { Metadata } from "next";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://example.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Ankit Pachauri | Data Engineer → Data Science / AI",
    template: "%s | Ankit Pachauri"
  },
  description:
    "Portfolio of Ankit Pachauri — Data Engineer & Software Engineer with 8+ years building scalable data systems, transitioning to Data Science and AI engineering.",
  keywords: [
    "Ankit Pachauri",
    "Data Engineer",
    "Data Science",
    "AI Engineer",
    "ETL",
    "Airflow",
    "Spark",
    "Kafka",
    "AWS",
    "Python",
    "SQL",
    "System Design"
  ],
  openGraph: {
    title: "Ankit Pachauri | Data Engineer → Data Science / AI",
    description:
      "Scalable data platforms, cloud-native architecture, and applied ML/AI projects.",
    type: "website"
  },
  robots: {
    index: true,
    follow: true
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="min-h-dvh bg-white text-zinc-950 antialiased dark:bg-zinc-950 dark:text-zinc-50">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}

