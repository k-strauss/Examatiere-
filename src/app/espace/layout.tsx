import type { Metadata } from "next";
import { PlatformShell } from "@/components/platform/platform-shell";

export const metadata: Metadata = {
  title: "Mon espace",
  description: "Ton espace personnel Examatiere pour organiser tes apprentissages.",
};

export default function EspaceLayout({ children }: { children: React.ReactNode }) {
  return <PlatformShell>{children}</PlatformShell>;
}
