# Examatiere

Plateforme éducative gratuite en construction : Next.js 15, React 19, TypeScript, Tailwind CSS et Supabase.

## Prérequis

- Node.js 20 ou version compatible avec Next.js 15
- npm
- Un projet Supabase configuré avec la migration initiale
- Une clé d'un fournisseur IA compatible avec l'API Chat Completions pour activer les générations

## Installation locale

```bash
npm install
```

Sous Windows PowerShell :

```powershell
Copy-Item .env.example .env.local
npm run dev
```

Puis ouvre http://localhost:3000.

## Variables d'environnement

Renseigne dans `.env.local` :

- `NEXT_PUBLIC_APP_URL` : URL locale ou publique.
- `NEXT_PUBLIC_SUPABASE_URL` et `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` : valeurs Supabase.
- `AI_PROVIDER_API_KEY` : clé privée du fournisseur IA.
- `AI_API_URL` : endpoint Chat Completions compatible.
- `AI_MODEL` : modèle disponible chez le fournisseur.

La clé IA doit rester exclusivement côté serveur. Les fournisseurs IA peuvent facturer les requêtes : configure un budget et des limites.

## Base de données

Consulte [supabase/README.md](supabase/README.md), puis exécute dans l’ordre les trois migrations sur ton projet Supabase :

1. `supabase/migrations/202612150001_initial_schema.sql`
2. `supabase/migrations/202612150002_personalization_progress.sql`
3. `supabase/migrations/202612150003_security_ai_quotas.sql`

## Fonctionnalités ajoutées

- Assistant pédagogique avec historique personnel : `/espace/assistant`.
- Générateur de fiches de révision sauvegardées dans Supabase : `/espace/outils`.
- Quiz interactifs de 8 questions avec correction et enregistrement des résultats.
- Examens blancs de 20 questions à difficulté progressive.
- Correction guidée d’exercices avec étapes de raisonnement.
- Générateur de flashcards question/réponse, sauvegardées dans la bibliothèque personnelle.
- Bibliothèque « Mes révisions » avec consultation des fiches, flashcards et derniers résultats de quiz (`/espace/revisions`).
- Profil scolaire personnalisable, matières et objectifs personnels (`/espace/progression`).
- Suivi manuel des séances de révision, temps consacré et recommandations basées sur les résultats par matière.
- API serveur authentifiée, vérification de propriété des matières, validation des données et limites de longueur.
- Quotas IA par compte (8 requêtes/minute et 100/jour), en-têtes HTTP de sécurité et validation stricte des réponses générées.
- CI GitHub : lint, TypeScript, tests unitaires, audit npm et build ; mises à jour Dependabot hebdomadaires.

Les fiches et flashcards sont sauvegardées dans la table `revision_sheets`. L'import PDF, l'extraction de texte, le suivi automatique du temps, les notifications de rappel et les parcours adaptatifs restent à construire.

## Déploiement

Consulte [DEPLOYMENT.md](DEPLOYMENT.md) pour connecter Vercel, configurer les secrets GitHub, les variables de production et Supabase. Après déploiement, le contrôle de santé est disponible sur `/api/health`. Le workflow de déploiement reste désactivé tant que la variable GitHub Actions `VERCEL_DEPLOY_ENABLED` n'est pas définie à `true`.

## Scripts

- `npm run dev` : serveur local.
- `npm run lint` : ESLint.
- `npm run typecheck` : vérification TypeScript.
- `npm test` : tests unitaires des validations de sécurité.
- `npm run build` : compilation de production.

## État du projet

- Phases 1 à 5 : fondation, interface publique, pages de compte, espace personnel, authentification et schéma Supabase ajoutés au code.
- Phase 6 : assistant pédagogique et historique ajoutés au code.
- Phase 7 : fiches, quiz, flashcards, corrections d’exercices et examens blancs ajoutés au code.
- Phase 8 : profil scolaire, matières, objectifs, séances et recommandations de progression ajoutés au code.
- Phase 9 : quotas IA, validations, en-têtes de sécurité, tests unitaires et pipeline CI ajoutés au code. L'audit externe, les contrôles de production et la finalisation RGPD restent à faire.
- Phase 10 : configuration Vercel, endpoint de santé, workflow de déploiement conditionnel et guide de mise en production ajoutés au dépôt. La création du projet Vercel, les secrets, le domaine, la configuration Supabase de production et la validation finale restent à effectuer.
- À faire : import de documents, audit de sécurité indépendant, finalisation RGPD et ouverture publique.

Les phases ne sont pas considérées comme validées en production tant que les tests, la configuration externe et les vérifications de sécurité ne sont pas terminés.
