import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { PlatformShell } from "@/components/platform/platform-shell";
import { createClient } from "@/lib/supabase/server";

export const metadata: Metadata = {
  title: "Mon espace",
  description: "Ton espace personnel Examatiere pour organiser tes apprentissages.",
};

export default async function EspaceLayout({ children }: { children: React.ReactNode }) {
  const supabase = await createClient();
  const { data: { user }, error } = await supabase.auth.getUser();

  if (error || !user) redirect("/connexion");

  return <PlatformShell userEmail={user.email ?? ""}>{children}</PlatformShell>;
}
