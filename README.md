# Examatiere

Plateforme éducative avec intelligence artificielle, conçue pour accompagner les élèves dans leurs apprentissages et leurs révisions.

## Stack
- Next.js 15 (App Router), React 19 et TypeScript
- Tailwind CSS et Lucide React
- Supabase Auth, PostgreSQL et Row Level Security

## Prérequis
- Windows 11
- Node.js 20.9 ou supérieur (version LTS recommandée)
- npm et Visual Studio Code (recommandé)

## Installation locale
Dans PowerShell, après avoir cloné le dépôt :

```powershell
npm install
Copy-Item .env.example .env.local
```

Renseigne ensuite les trois variables Supabase dans `.env.local` (voir [le guide Supabase](supabase/README.md)), puis lance :

```powershell
npm run dev
```

Ouvre http://localhost:3000.

## Scripts
- `npm run dev` : serveur de développement
- `npm run build` : compilation de production
- `npm run start` : serveur de production
- `npm run lint` : vérification ESLint
- `npm run typecheck` : vérification TypeScript

## Sécurité
- Les sessions Supabase sont conservées dans des cookies via `@supabase/ssr`.
- Les pages de l'espace personnel vérifient la session côté serveur.
- Les tables privées utilisent Row Level Security.
- Ne jamais placer de secret serveur dans une variable préfixée par `NEXT_PUBLIC_`.
- Les services d'IA et d'hébergement peuvent avoir des quotas ou des coûts ; aucune gratuité illimitée n'est promise.

## État
L'interface, les pages d'authentification et l'espace personnel sont présents. L'intégration Supabase est préparée dans le code ; le propriétaire du projet doit encore créer son projet Supabase, appliquer la migration SQL et configurer ses variables locales. Les tests de compilation et les tests de sécurité en conditions réelles restent à effectuer.
