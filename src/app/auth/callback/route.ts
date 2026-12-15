import { NextResponse, type NextRequest } from "next/server";
import { createClient } from "@/lib/supabase/server";

export async function GET(request: NextRequest) {
  const code = request.nextUrl.searchParams.get("code");
  const next = request.nextUrl.searchParams.get("next");
  let destination = new URL("/espace", request.url);
  if (next?.startsWith("/") && !next.startsWith("//") && !next.includes(String.fromCharCode(92)) && !next.includes(String.fromCharCode(13)) && !next.includes(String.fromCharCode(10))) {
    const candidate = new URL(next, request.url);
    if (candidate.origin === request.nextUrl.origin) destination = candidate;
  }
  if (code) {
    const supabase = await createClient();
    const { error } = await supabase.auth.exchangeCodeForSession(code);
    if (!error) return NextResponse.redirect(destination);
  }
  return NextResponse.redirect(new URL("/connexion?erreur=confirmation", request.url));
}
