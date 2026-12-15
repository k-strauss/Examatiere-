import type { Metadata } from "next";
import { AuthPanel } from "@/components/auth/auth-panel";

export const metadata: Metadata = { title: "Inscription" };

export default function InscriptionPage() {
  return <AuthPanel mode="register" />;
}
