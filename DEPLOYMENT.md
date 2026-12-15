# Mise en production d'Examatiere

Le dépôt est configuré pour Next.js sur Vercel. Le déploiement réel nécessite encore une action du propriétaire du compte : connecter le projet Vercel, renseigner les secrets GitHub et les variables de production. Aucun domaine ni compte externe n'est créé automatiquement par ce dépôt.

## 1. Créer le projet Vercel

1. Ouvre https://vercel.com/new et connecte ton compte GitHub.
2. Importe le dépôt `k-strauss/Examatiere-`.
3. Sélectionne la branche de production `main`.
4. Vérifie que le framework détecté est Next.js et que la commande de build est `npm run build`.
5. Dans Project Settings, récupère les valeurs Project ID et Team/Organization ID. Crée un token Vercel dédié au déploiement.

## 2. Variables d'environnement Vercel

Dans Project → Settings → Environment Variables, ajoute ces variables pour **Production** (et Preview si tu souhaites des environnements de test séparés) :

- `NEXT_PUBLIC_APP_URL` : URL HTTPS publique réelle, sans barre oblique finale.
- `NEXT_PUBLIC_SUPABASE_URL` : URL du projet Supabase.
- `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` : clé Publishable Supabase.
- `AI_PROVIDER_API_KEY` : clé privée du fournisseur IA.
- `AI_API_URL` : endpoint Chat Completions compatible.
- `AI_MODEL` : modèle disponible auprès du fournisseur.

Ne définis jamais une clé Supabase Secret/service_role ou une clé IA avec le préfixe `NEXT_PUBLIC_`. Ne place aucune valeur secrète dans GitHub, le dépôt, les logs ou les captures d'écran.

## 3. Activer le déploiement depuis GitHub

Dans GitHub → Settings → Secrets and variables → Actions, crée ces **Repository secrets** :

- `VERCEL_TOKEN`
- `VERCEL_ORG_ID`
- `VERCEL_PROJECT_ID`

Crée aussi la **Repository variable** `VERCEL_DEPLOY_ENABLED` avec la valeur `true` dans Settings → Secrets and variables → Actions → Variables. Le workflow `.github/workflows/deploy-vercel.yml` déploie alors automatiquement la branche `main` en production et peut être lancé manuellement depuis Actions. Tant que cette variable n'est pas activée, le déploiement est ignoré ; le pipeline CI de qualité continue séparément. Vérifie que les trois secrets et les variables Vercel de production sont configurés avant d'activer le déploiement.

## 4. Préparer Supabase pour le domaine de production

Dans Supabase → Authentication → URL Configuration :

- Configure Site URL avec l'URL HTTPS définitive.
- Ajoute `https://TON-DOMAINE/auth/callback` dans Redirect URLs.
- Garde les URLs locales uniquement pour le développement.
- Configure un SMTP fiable et vérifie les e-mails de confirmation et de récupération.
- Exécute les trois migrations SQL du dépôt dans l'ordre si elles ne sont pas déjà appliquées.
- Vérifie les politiques RLS avec au moins deux comptes de test distincts.

## 5. Vérifications après déploiement

- Ouvre `https://TON-DOMAINE/api/health` : la réponse attendue est `{"status":"ok","service":"examatiere"}`.
- Teste inscription, confirmation d'e-mail, connexion, déconnexion et récupération de mot de passe.
- Teste l'assistant, les outils de révision, l'enregistrement des résultats et les droits d'accès avec deux comptes.
- Vérifie les logs Vercel et Supabase, les quotas et les alertes de dépenses du fournisseur IA.
- Teste le site sur téléphone, tablette et ordinateur.
- Configure un domaine personnalisé et vérifie HTTPS/DNS dans Vercel.
- Active la surveillance des erreurs, sauvegardes et procédures de restauration.

## 6. Conditions avant ouverture au public

Le workflow de déploiement ne constitue pas une validation métier, juridique ou de sécurité. Avant d'accepter de vrais élèves, il faut notamment terminer la revue RLS et fonctions SQL, les tests d'isolation, les procédures d'export/suppression, les durées de conservation, la politique de confidentialité, les règles concernant les mineurs, les obligations RGPD et l'audit indépendant. Vérifie aussi les plafonds globaux de dépenses IA : les quotas individuels ne protègent pas à eux seuls contre une facture imprévue.

L'offre éducative peut rester gratuite pour les élèves, mais l'hébergement, le fournisseur IA, les e-mails et le stockage peuvent générer des coûts pour l'exploitant.
