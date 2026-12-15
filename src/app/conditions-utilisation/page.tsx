import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export const metadata: Metadata = { title: "Conditions d’utilisation" };

export default function ConditionsPage() {
  return (
    <main className="min-h-screen bg-slate-50 px-5 py-12 sm:px-8">
      <article className="mx-auto max-w-3xl rounded-3xl border border-slate-200 bg-white p-7 shadow-sm sm:p-12">
        <Link href="/" className="inline-flex items-center gap-2 text-sm font-semibold text-brand-700"><ArrowLeft size={16} /> Accueil</Link>
        <p className="mt-9 text-xs font-extrabold uppercase tracking-[0.2em] text-brand-600">Informations légales</p>
        <h1 className="mt-3 text-4xl font-black tracking-tight">Conditions d’utilisation</h1>
        <p className="mt-4 text-sm text-slate-500">Projet de document — à faire relire et compléter avant l’ouverture publique.</p>
        <div className="mt-8 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm leading-6 text-amber-900">
          Cette page est un brouillon informatif, pas un document juridique final. L’identité de l’éditeur, les coordonnées, les règles applicables aux mineurs et les modalités des services doivent être vérifiées avant publication.
        </div>
        <div className="prose prose-slate mt-10 max-w-none">
          <h2>1. Objet du service</h2>
          <p>Examatiere est un projet de plateforme éducative destiné à accompagner l’apprentissage, la révision et la préparation aux examens. Les fonctionnalités sont mises à disposition progressivement.</p>
          <h2>2. Accès et compte</h2>
          <p>Lorsque l’inscription sera activée, chaque utilisateur devra fournir des informations exactes, protéger ses identifiants et signaler toute utilisation non autorisée de son compte. Les conditions d’âge et, le cas échéant, l’autorisation d’un représentant légal devront être précisées avant l’ouverture.</p>
          <h2>3. Utilisation responsable</h2>
          <p>L’utilisateur s’engage à ne pas perturber le service, contourner ses mesures de sécurité, publier des contenus illicites ou porter atteinte aux droits d’autrui. Les outils pédagogiques doivent être utilisés dans le respect des règles de l’établissement scolaire.</p>
          <h2>4. Contenus générés par l’intelligence artificielle</h2>
          <p>Les réponses automatisées peuvent contenir des erreurs ou des informations incomplètes. Elles constituent une aide à l’apprentissage et ne remplacent ni les cours, ni les enseignants, ni la vérification des sources.</p>
          <h2>5. Disponibilité et évolution</h2>
          <p>Le service est en développement. Certaines fonctionnalités peuvent être indisponibles, modifiées ou limitées. Les éventuels quotas et coûts de services externes devront être annoncés clairement.</p>
          <h2>6. Propriété intellectuelle</h2>
          <p>Les éléments propres à Examatiere sont protégés par les règles applicables. Les utilisateurs doivent respecter les droits attachés aux documents, images et contenus qu’ils importent ou consultent.</p>
          <h2>7. Données personnelles</h2>
          <p>Le traitement des données doit être décrit dans la <Link href="/confidentialite">politique de confidentialité</Link>, qui devra être finalisée avant toute collecte réelle.</p>
          <h2>8. Contact et éditeur</h2>
          <p>Les coordonnées de l’éditeur, l’adresse de contact et les informations légales obligatoires restent à compléter avant mise en production.</p>
        </div>
        <p className="mt-12 border-t border-slate-100 pt-6 text-xs text-slate-400">Dernière mise à jour : document de travail.</p>
      </article>
    </main>
  );
}
