# Sécurité et protection des données — Examatiere

Ce document décrit les protections présentes dans le code et les contrôles qui restent obligatoires avant une ouverture publique. Il ne constitue ni un audit indépendant ni une certification RGPD.

## Protections ajoutées au dépôt

- Les routes IA et les actions sensibles vérifient la session avec `auth.getUser()`.
- Les données personnelles sont protégées par les politiques Row Level Security des migrations.
- Les secrets du fournisseur IA restent dans des variables serveur, jamais dans `NEXT_PUBLIC_*`.
- La migration `202612150003_security_ai_quotas.sql` ajoute un quota atomique par compte : 8 appels IA par minute et 100 par jour, partagé entre l'assistant et les outils de révision.
- La sortie des quiz et flashcards générés est validée avant d'être renvoyée.
- Les en-têtes HTTP de sécurité limitent l'intégration en iframe, le MIME sniffing et les permissions navigateur.
- GitHub Actions exécute ESLint, TypeScript, tests, audit npm et compilation de production.
- Dependabot propose des mises à jour hebdomadaires des dépendances npm et GitHub Actions.

## Configuration Supabase obligatoire

1. Exécuter les migrations dans l'ordre :
   - `202612150001_initial_schema.sql`
   - `202612150002_personalization_progress.sql`
   - `202612150003_security_ai_quotas.sql`
2. Vérifier dans Supabase que RLS est activé sur toutes les tables exposées.
3. Vérifier que les clés `service_role` / Secret ne sont jamais présentes dans le navigateur ou dans Git.
4. Activer la confirmation d'adresse e-mail et configurer les URL de redirection exactes pour la production.
5. Configurer les protections anti-abus proposées par Supabase Auth, notamment CAPTCHA si adapté, et vérifier les limites de connexion et d'inscription.
6. Restreindre les origines, domaines et clés autorisés selon les capacités du projet Supabase.

## Contrôles obligatoires avant lancement

- Faire réaliser une revue de sécurité indépendante des politiques RLS, fonctions SQL `SECURITY DEFINER`, flux d'authentification et routes API.
- Tester l'isolation entre deux comptes : aucun compte ne doit lire, modifier ou supprimer les données de l'autre.
- Tester les quotas depuis plusieurs sessions simultanées et vérifier les limites côté fournisseur IA.
- Définir des plafonds de dépenses et alertes directement chez le fournisseur IA ; les quotas par compte ne remplacent pas un budget global.
- Vérifier les sauvegardes, la restauration, la journalisation et la procédure de réponse aux incidents.
- Définir les durées de conservation, la suppression effective des comptes et des données, ainsi que les demandes d'accès et d'export.
- Finaliser l'information sur les prestataires, transferts éventuels hors EEE, bases légales, cookies et sous-traitants.
- Définir les règles applicables aux mineurs et obtenir un avis juridique adapté au public réellement visé.
- Vérifier les règles de modération, signalement et traitement des contenus dangereux.
- Ne pas considérer les tests CI comme une preuve de conformité ou comme un audit de sécurité.

## Limites connues

- Le quota est appliqué par compte authentifié ; il doit être complété par des plafonds globaux chez le fournisseur IA et une protection anti-bot.
- La suppression de compte et l'export complet des données ne sont pas encore proposés dans l'interface.
- Les pages de confidentialité et de conditions d'utilisation sont des brouillons à compléter et faire relire.
- Aucun audit externe ni test d'intrusion n'a été effectué à ce stade.
