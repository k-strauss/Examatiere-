"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

function value(formData: FormData, key: string) {
  const item = formData.get(key);
  return typeof item === "string" ? item.trim() : "";
}

async function authenticatedClient() {
  const supabase = await createClient();
  const { data: { user }, error } = await supabase.auth.getUser();
  if (error || !user) redirect("/connexion");
  return { supabase, user };
}

export async function updateLearningProfile(formData: FormData) {
  const { supabase, user } = await authenticatedClient();
  const fullName = value(formData, "full_name").slice(0, 100);
  const schoolLevel = value(formData, "school_level").slice(0, 80);
  const allowedLevels = ["", "Primaire", "6e", "5e", "4e", "3e", "Seconde", "Première", "Terminale", "Études supérieures", "Autre"];
  if (!allowedLevels.includes(schoolLevel)) redirect("/espace/progression?error=profile");
  const { error } = await supabase.from("profiles").update({
    full_name: fullName,
    school_level: schoolLevel || null,
  }).eq("id", user.id);
  if (error) redirect("/espace/progression?error=profile");
  revalidatePath("/espace/progression");
  revalidatePath("/espace/parametres");
  redirect("/espace/progression?saved=profile");
}

export async function addLearningSubject(formData: FormData) {
  const { supabase, user } = await authenticatedClient();
  const name = value(formData, "name").slice(0, 100);
  if (!name) redirect("/espace/progression?error=subject");
  const { error } = await supabase.from("subjects").insert({ user_id: user.id, name });
  if (error) redirect("/espace/progression?error=subject");
  revalidatePath("/espace/progression");
  revalidatePath("/espace");
  redirect("/espace/progression?saved=subject");
}

export async function addLearningGoal(formData: FormData) {
  const { supabase, user } = await authenticatedClient();
  const title = value(formData, "title").slice(0, 160);
  const date = value(formData, "target_date");
  if (!title) redirect("/espace/progression?error=goal");
  const { error } = await supabase.from("study_goals").insert({
    user_id: user.id,
    title,
    target_date: date || null,
  });
  if (error) redirect("/espace/progression?error=goal");
  revalidatePath("/espace/progression");
  redirect("/espace/progression?saved=goal");
}

export async function toggleLearningGoal(formData: FormData) {
  const { supabase, user } = await authenticatedClient();
  const id = value(formData, "id");
  const completed = value(formData, "completed") === "true";
  if (!id) redirect("/espace/progression");
  const { error } = await supabase.from("study_goals").update({
    completed,
    completed_at: completed ? new Date().toISOString() : null,
  }).eq("id", id).eq("user_id", user.id);
  if (error) redirect("/espace/progression?error=goal");
  revalidatePath("/espace/progression");
}

export async function deleteLearningGoal(formData: FormData) {
  const { supabase, user } = await authenticatedClient();
  const id = value(formData, "id");
  if (!id) redirect("/espace/progression");
  const { error } = await supabase.from("study_goals").delete().eq("id", id).eq("user_id", user.id);
  if (error) redirect("/espace/progression?error=goal");
  revalidatePath("/espace/progression");
}

export async function addStudySession(formData: FormData) {
  const { supabase, user } = await authenticatedClient();
  const duration = Number(value(formData, "duration_minutes"));
  const subjectId = value(formData, "subject_id");
  const note = value(formData, "note").slice(0, 300);
  if (!Number.isInteger(duration) || duration < 1 || duration > 600) redirect("/espace/progression?error=session");
  const { error } = await supabase.from("study_sessions").insert({
    user_id: user.id,
    subject_id: subjectId || null,
    duration_minutes: duration,
    note,
  });
  if (error) redirect("/espace/progression?error=session");
  revalidatePath("/espace/progression");
  revalidatePath("/espace");
  redirect("/espace/progression?saved=session");
}
