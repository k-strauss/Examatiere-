# Examatiere

Plateforme éducative avec intelligence artificielle, conçue pour accompagner les élèves dans leurs apprentissages et leurs révisions.

## Stack de départ

- Next.js (App Router) et React
- TypeScript
- Tailwind CSS
- Lucide React pour les icônes
- Supabase sera intégré dans une étape dédiée

## Prérequis

- Windows 11
- Node.js 20.9 ou supérieur (version LTS recommandée)
- npm
- Visual Studio Code (recommandé)

## Installation locale

Dans PowerShell, après avoir cloné le dépôt :

```powershell
npm install
Copy-Item .env.example .env.local
npm run dev
```

Puis ouvrir http://localhost:3000.

Aucune clé API n'est nécessaire pour lancer la première version de l'interface.

## Scripts

- `npm run dev` : serveur de développement
- `npm run build` : compilation de production
- `npm run start` : serveur de production
- `npm run lint` : vérification ESLint
- `npm run typecheck` : vérification TypeScript

## Structure

```
src/
  app/          Routes et styles globaux
  components/   Composants d'interface (à développer)
  lib/          Fonctions et utilitaires partagés
  hooks/        Hooks React (à développer)
  types/        Types TypeScript partagés (à développer)
  config/       Configuration fonctionnelle (à développer)
public/         Ressources statiques
```

## Principes du projet

- L'accès aux fonctionnalités pédagogiques essentielles doit rester gratuit.
- La confidentialité des données des élèves et la sécurité seront intégrées dès la conception.
- Les services d'IA et d'hébergement peuvent avoir des quotas ou des coûts : aucune gratuité illimitée n'est promise.
- Ne jamais placer de secret serveur dans une variable préfixée par `NEXT_PUBLIC_`.

## État du développement

La première étape met en place le socle technique. L'authentification, la base de données, les fonctionnalités IA et les outils de révision arriveront dans les étapes suivantes.
