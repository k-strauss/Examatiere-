# Examatiere

Plateforme éducative gratuite en construction : Next.js 15, React 19, TypeScript, Tailwind CSS et Supabase.

## Prérequis

- Node.js 20 ou version compatible avec Next.js 15
- npm
- Un projet Supabase
- Une clé d'un fournisseur IA compatible avec l'API Chat Completions pour activer l'assistant

## Installation locale

```bash
npm install
cp .env.example .env.local
npm run dev
```

Sous Windows PowerShell, copie plutôt le fichier avec :

```powershell
Copy-Item .env.example .env.local
```

Puis ouvre http://localhost:3000.

## Variables d'environnement

Renseigne dans `.env.local` :

- `NEXT_PUBLIC_APP_URL` : URL locale ou publique de l'application.
- `NEXT_PUBLIC_SUPABASE_URL` et `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` : valeurs du projet Supabase.
- `AI_PROVIDER_API_KEY` : clé privée du fournisseur IA.
- `AI_API_URL` : endpoint Chat Completions compatible (OpenAI par défaut).
- `AI_MODEL` : nom exact d'un modèle autorisé par ton fournisseur.

La clé IA doit rester exclusivement côté serveur. Ne la publie jamais dans une variable `NEXT_PUBLIC_*`, dans Git ou dans le navigateur. Les fournisseurs IA peuvent facturer les requêtes : configure un budget et des limites dans leur tableau de bord.

## Base de données

Consulte [supabase/README.md](supabase/README.md), puis exécute une seule fois la migration initiale dans un projet Supabase vierge :

`supabase/migrations/202612150001_initial_schema.sql`

## Assistant pédagogique (phase 6)

La route `/espace/assistant` propose une interface de chat, un historique personnel stocké dans Supabase et une API serveur authentifiée. L'API vérifie la session, vérifie la propriété de la conversation, limite la taille du message et conserve les messages dans les tables protégées par RLS.

Le code appelle un endpoint compatible Chat Completions. Sans `AI_PROVIDER_API_KEY`, l'interface reste accessible mais les réponses IA ne sont pas activées. La limitation de débit et le suivi des coûts doivent être ajoutés au niveau d'un service partagé/du fournisseur avant une ouverture publique : une limite mémoire locale ne serait pas fiable sur un hébergement serverless.

## Scripts

- `npm run dev` : serveur local.
- `npm run lint` : ESLint.
- `npm run typecheck` : vérification TypeScript.
- `npm run build` : compilation de production.

## État du projet

- Phases 1 à 5 : fondation, interface publique, pages de compte, espace personnel, authentification et schéma Supabase ajoutés.
- Phase 6 : assistant pédagogique et historique de conversations ajoutés au code.
- À faire : configuration réelle Supabase et IA, tests de bout en bout, outils pédagogiques, personnalisation, sécurité renforcée et déploiement.

Les phases ne sont pas considérées comme validées en production tant que les tests, la configuration externe et les vérifications de sécurité ne sont pas terminés.
