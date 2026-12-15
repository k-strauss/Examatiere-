import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Examatiere — Apprendre, comprendre, réussir",
    template: "%s | Examatiere",
  },
  description:
    "Un espace d'apprentissage pour comprendre ses cours, s'entraîner et préparer ses examens.",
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
