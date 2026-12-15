# Configurer Supabase pour Examatiere

## 1. Créer le projet Supabase
1. Ouvre https://supabase.com/dashboard et crée un projet.
2. Choisis une région adaptée à tes utilisateurs.
3. Dans **Project Settings → API Keys**, copie le Project URL et la clé **Publishable**.
4. Ne partage jamais une clé **Secret** ou service_role.

## 2. Ajouter les variables locales
À la racine du projet, copie `.env.example` vers `.env.local`, puis renseigne :

```env
NEXT_PUBLIC_APP_URL=http://localhost:3000
NEXT_PUBLIC_SUPABASE_URL=https://TON-PROJET.supabase.co
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=sb_publishable_TA_CLE
```

La clé publishable est destinée au navigateur. Les politiques RLS protègent les données. Ne place jamais de clé Secret/service_role dans une variable NEXT_PUBLIC_.

## 3. Créer la base de données
Dans Supabase, ouvre **SQL Editor → New query**. Copie tout le fichier `supabase/migrations/202612150001_initial_schema.sql`, puis exécute-le une seule fois sur un projet neuf.

Il crée les profils, matières, cours, conversations, messages, fiches de révision et résultats de quiz. Les tables privées activent Row Level Security et chaque politique limite l'accès aux données du compte connecté. Le profil est créé automatiquement lors de l'inscription.

Pour les fonctionnalités de progression, exécute ensuite le fichier `supabase/migrations/202612150002_personalization_progress.sql`. Il ajoute les objectifs et les séances de révision avec leurs propres politiques RLS.\n\nEnfin, exécute `supabase/migrations/202612150003_security_ai_quotas.sql` pour ajouter le quota IA par compte (8 appels par minute et 100 par jour). Cette migration doit être appliquée une seule fois après les deux premières. Consulte [SECURITY.md](SECURITY.md) pour la checklist avant mise en production.

## 4. Autoriser les confirmations e-mail
Dans **Authentication → URL Configuration** :
- Site URL : `http://localhost:3000`
- Redirect URLs : ajoute `http://localhost:3000/auth/callback`

Avant le lancement public, ajoute aussi l'URL HTTPS de production et configure un fournisseur SMTP fiable.

## 5. Installer et lancer
Dans PowerShell, à la racine du dépôt :

```powershell
npm install
Copy-Item .env.example .env.local
```

Si `.env.local` existe déjà, ne le remplace pas : modifie-le directement. Puis lance :

```powershell
npm run dev
```

Ouvre http://localhost:3000/inscription, crée ton compte, confirme l'e-mail et connecte-toi. La route `/espace` redirige les visiteurs non connectés vers la page de connexion.

## Avant d'utiliser de vraies données d'élèves
- Tester les politiques RLS avec deux comptes distincts et vérifier qu'ils ne peuvent jamais lire ou modifier les données l'un de l'autre.
- Configurer SMTP, les limites d'inscription, la protection anti-abus et la surveillance.
- Finaliser les documents légaux, les durées de conservation, la suppression et l'export des données.
- Définir les règles de protection des mineurs et les autorisations nécessaires.
- Ne pas stocker de données scolaires sensibles ou de documents réels avant validation de la sécurité et de la politique de confidentialité.
