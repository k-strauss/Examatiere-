import type { Metadata } from "next";
import { AuthPanel } from "@/components/auth/auth-panel";

export const metadata: Metadata = { title: "Connexion" };

export default function ConnexionPage() {
  return <AuthPanel mode="login" />;
}
