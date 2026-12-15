import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export const metadata: Metadata = { title: "Politique de confidentialité" };

export default function ConfidentialitePage() {
  return (
    <main className="min-h-screen bg-slate-50 px-5 py-12 sm:px-8">
      <article className="mx-auto max-w-3xl rounded-3xl border border-slate-200 bg-white p-7 shadow-sm sm:p-12">
        <Link href="/" className="inline-flex items-center gap-2 text-sm font-semibold text-brand-700"><ArrowLeft size={16} /> Accueil</Link>
        <p className="mt-9 text-xs font-extrabold uppercase tracking-[0.2em] text-brand-600">Vie privée</p>
        <h1 className="mt-3 text-4xl font-black tracking-tight">Politique de confidentialité</h1>
        <p className="mt-4 text-sm text-slate-500">Projet de document — à compléter selon les traitements réellement mis en place.</p>
        <div className="mt-8 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm leading-6 text-amber-900">
          Important : cette version est un canevas et ne constitue pas une conformité RGPD certifiée. Ne collecte aucune donnée réelle avant d’avoir identifié le responsable de traitement, les prestataires, les durées de conservation et les bases légales.
        </div>
        <div className="prose prose-slate mt-10 max-w-none">
          <h2>1. Responsable du traitement</h2>
          <p>Le nom et les coordonnées du responsable de traitement doivent être ajoutés ici avant la mise en service.</p>
          <h2>2. Données susceptibles d’être traitées</h2>
          <p>Selon les fonctionnalités activées, les données pourraient inclure les informations de compte, les préférences pédagogiques, les conversations avec l’assistant, les fichiers transmis et les données techniques nécessaires à la sécurité. Seules les données strictement nécessaires devront être collectées.</p>
          <h2>3. Finalités et bases légales</h2>
          <p>Chaque finalité (création de compte, fourniture des outils, assistance, sécurité et support) devra être associée à une base légale appropriée et expliquée aux utilisateurs.</p>
          <h2>4. Intelligence artificielle et prestataires</h2>
          <p>Avant d’activer l’assistant, il faudra identifier le fournisseur d’IA, préciser quelles données lui sont transmises, vérifier ses conditions de conservation et informer clairement les utilisateurs. Les secrets techniques ne doivent jamais être exposés dans le navigateur.</p>
          <h2>5. Conservation et sécurité</h2>
          <p>Les durées de conservation doivent être définies par catégorie de données. Des mesures telles que le contrôle d’accès, le chiffrement adapté, la limitation des accès et les règles de sécurité en base de données devront être appliquées.</p>
          <h2>6. Mineurs</h2>
          <p>La plateforme vise un public scolaire susceptible de comprendre des mineurs. Des règles spécifiques concernant l’âge, l’information des parents ou représentants légaux, le consentement lorsqu’il est requis et la protection des données des enfants doivent être définies avant l’ouverture.</p>
          <h2>7. Droits des personnes</h2>
          <p>Les utilisateurs doivent pouvoir exercer leurs droits d’accès, de rectification, d’effacement, de limitation et, lorsque cela s’applique, de portabilité et d’opposition. Une adresse de contact dédiée doit être renseignée ici.</p>
          <h2>8. Cookies et mesure d’audience</h2>
          <p>Les cookies et traceurs réellement utilisés devront être inventoriés. Tout dispositif soumis à consentement devra respecter les règles applicables et proposer un choix valable.</p>
          <h2>9. Contact et réclamations</h2>
          <p>Ajouter les coordonnées de contact du responsable et les informations permettant d’exercer ses droits. Les personnes peuvent également, selon leur situation, saisir la CNIL.</p>
        </div>
        <p className="mt-12 border-t border-slate-100 pt-6 text-xs text-slate-400">Dernière mise à jour : document de travail.</p>
      </article>
    </main>
  );
}
