"use server";

import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export type AuthFormState = { error?: string; success?: string };

function field(data: FormData, key: string) {
  const value = data.get(key);
  return typeof value === "string" ? value.trim() : "";
}

export async function signInAction(_state: AuthFormState, data: FormData): Promise<AuthFormState> {
  const email = field(data, "email").toLowerCase();
  const password = field(data, "password");
  if (!email || !password) return { error: "Renseigne ton adresse e-mail et ton mot de passe." };

  let supabase;
  try { supabase = await createClient(); }
  catch { return { error: "Supabase n’est pas configuré. Consulte le guide d’installation." }; }

  const { error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) return { error: "Connexion impossible. Vérifie tes identifiants puis réessaie." };
  redirect("/espace");
}

export async function signUpAction(_state: AuthFormState, data: FormData): Promise<AuthFormState> {
  const fullName = field(data, "name");
  const email = field(data, "email").toLowerCase();
  const password = field(data, "password");
  if (!fullName || !email || !password) return { error: "Complète tous les champs obligatoires." };
  if (fullName.length > 100 || email.length > 254) return { error: "Certaines informations sont trop longues." };
  if (password.length < 10) return { error: "Choisis un mot de passe d’au moins 10 caractères." };
  if (data.get("accepted_terms") !== "on") return { error: "Confirme avoir lu les conditions et la politique de confidentialité." };

  let supabase;
  try { supabase = await createClient(); }
  catch { return { error: "Supabase n’est pas configuré. Consulte le guide d’installation." }; }

  const appUrl = process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000";
  const { data: result, error } = await supabase.auth.signUp({
    email,
    password,
    options: { data: { full_name: fullName }, emailRedirectTo: appUrl + "/auth/callback" },
  });
  if (error) return { error: "Inscription impossible. Vérifie les informations ou réessaie plus tard." };
  if (result.session) redirect("/espace");
  return { success: "Compte créé. Vérifie ta boîte e-mail pour confirmer ton adresse avant de te connecter." };
}

export async function signOutAction() {
  const supabase = await createClient();
  await supabase.auth.signOut();
  redirect("/connexion");
}
