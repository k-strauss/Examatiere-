import Link from "next/link";
import { ArrowLeft, Bell, LockKeyhole, ShieldCheck, UserRound } from "lucide-react";
import { createClient } from "@/lib/supabase/server";

const sections = [
  { icon: UserRound, title: "Informations personnelles", text: "La gestion du nom et du niveau scolaire sera ajoutée avec le profil utilisateur." },
  { icon: Bell, title: "Notifications", text: "Les préférences de rappel et de suivi seront configurables dans une prochaine version." },
  { icon: LockKeyhole, title: "Sécurité du compte", text: "La connexion et la déconnexion sont disponibles. La réinitialisation du mot de passe et la gestion des sessions restent à intégrer." },
  { icon: ShieldCheck, title: "Confidentialité", text: "Consulte les informations sur les données et leur utilisation." },
];

export default async function SettingsPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  return (
    <div className="mx-auto max-w-4xl space-y-7">
      <div>
        <Link href="/espace" className="inline-flex items-center gap-2 text-xs font-semibold text-slate-400 transition hover:text-blue-700"><ArrowLeft size={14} /> Retour au tableau de bord</Link>
        <h1 className="mt-4 text-3xl font-black tracking-tight text-slate-950">Paramètres</h1>
        <p className="mt-2 text-sm text-slate-500">Les réglages de ton espace personnel.</p>
      </div>
      <div className="rounded-2xl border border-blue-100 bg-blue-50/70 p-5">
        <p className="text-sm font-bold text-blue-900">Compte connecté</p>
        <p className="mt-1 break-all text-sm text-blue-800/80">{user?.email}</p>
        <p className="mt-2 text-xs leading-5 text-blue-800/70">Certains réglages de profil ne sont pas encore disponibles dans l’interface.</p>
      </div>
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
        {sections.map(({ icon: Icon, title, text }, index) => (
          <section key={title} className={`flex gap-4 p-5 sm:p-6 ${index ? "border-t border-slate-100" : ""}`}>
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-slate-50 text-slate-600"><Icon size={19} /></span>
            <div><h2 className="text-sm font-bold text-slate-900">{title}</h2><p className="mt-1 text-sm leading-6 text-slate-500">{text}</p></div>
          </section>
        ))}
      </div>
      <p className="text-xs text-slate-400">Pour le moment, la suppression de compte et l’export des données doivent être traités par une procédure dédiée avant l’ouverture au public.</p>
    </div>
  );
}
