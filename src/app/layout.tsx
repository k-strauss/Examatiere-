import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://examatiere.fr"),
  title: {
    default: "Examatiere — Apprendre, comprendre, progresser",
    template: "%s | Examatiere",
  },
  description:
    "Un espace d'apprentissage pour comprendre ses cours, organiser ses révisions et préparer ses examens.",
  applicationName: "Examatiere",
  keywords: ["apprentissage", "révisions", "examens", "éducation", "assistant pédagogique"],
  openGraph: {
    title: "Examatiere — Apprendre, comprendre, progresser",
    description:
      "Un espace d'apprentissage pensé pour aider les élèves à comprendre, réviser et progresser.",
    siteName: "Examatiere",
    locale: "fr_FR",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#2563eb",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}
