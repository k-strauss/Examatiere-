import Link from "next/link";
import { ArrowLeft, Bell, LockKeyhole, ShieldCheck, UserRound } from "lucide-react";

const sections = [
  { icon: UserRound, title: "Informations personnelles", text: "Ton nom, ton adresse e-mail et ton niveau scolaire seront affichés ici après la connexion." },
  { icon: Bell, title: "Notifications", text: "Les préférences de rappel et de suivi seront configurables lorsque le compte sera activé." },
  { icon: LockKeyhole, title: "Sécurité du compte", text: "La gestion du mot de passe et des sessions sera disponible après l’intégration de l’authentification." },
  { icon: ShieldCheck, title: "Confidentialité", text: "Consulte les informations sur les données et leur utilisation." },
];

export default function SettingsPage() {
  return (
    <div className="mx-auto max-w-4xl space-y-7">
      <div>
        <Link href="/espace" className="inline-flex items-center gap-2 text-xs font-semibold text-slate-400 transition hover:text-blue-700"><ArrowLeft size={14} /> Retour au tableau de bord</Link>
        <h1 className="mt-4 text-3xl font-black tracking-tight text-slate-950">Paramètres</h1>
        <p className="mt-2 text-sm text-slate-500">Les réglages de ton espace personnel.</p>
      </div>
      <div className="rounded-2xl border border-blue-100 bg-blue-50/70 p-5">
        <p className="text-sm font-bold text-blue-900">Compte non connecté</p>
        <p className="mt-1 text-sm leading-6 text-blue-800/80">La création de compte et la connexion ne sont pas encore reliées à un service d’authentification. Aucun réglage personnel n’est enregistré pour le moment.</p>
        <Link href="/connexion" className="mt-3 inline-flex text-sm font-bold text-blue-700 underline underline-offset-4">Voir la page de connexion</Link>
      </div>
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
        {sections.map(({ icon: Icon, title, text }, index) => (
          <section key={title} className={`flex gap-4 p-5 sm:p-6 ${index ? "border-t border-slate-100" : ""}`}>
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-slate-50 text-slate-600"><Icon size={19} /></span>
            <div><h2 className="text-sm font-bold text-slate-900">{title}</h2><p className="mt-1 text-sm leading-6 text-slate-500">{text}</p></div>
          </section>
        ))}
      </div>
    </div>
  );
}
