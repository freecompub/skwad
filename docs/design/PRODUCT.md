# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Front React servi par un backend ASP.NET Core (.NET), avec un design system propre à Skwad. API publique complète avec flux d'événements (NFR-023).

## Users

- **Porteur d'intention** (principal) : exprime un besoin depuis GitHub, Slack ou le formulaire web ; juge le résultat livré sur une démonstration, sans lire le code ; décide Accepter / Rejeter.
- **Concepteur d'usine** (principal) : conçoit les processus (fichiers YAML/Markdown versionnés dans un dépôt d'usine), surveille les exécutions, coûts et budgets, reprend une exécution suspendue.
- **Opérateur plateforme** (secondaire) : installe l'instance auto-hébergée, gère équipes, projets, rôles, plafonds, budgets, audit.
- **Responsable d'équipe** (secondaire) : suit délai intention → production, qualité au premier essai, coûts, par rapport à une référence.
- **Observateur** : rôle de consultation seule.

Les rôles se cumulent dans une équipe. Usage au bureau, sur poste de travail ; l'interface web est nécessaire pour visualiser les exécutions.

## Product Purpose

Skwad est un harness open source (AGPL-3.0), auto-hébergé, qui opère une « usine » logicielle : des agents transforment une intention humaine en changement livré, testé et démontrable, sans qu'un humain écrive le code. L'humain formule l'intention, puis valide le résultat observable. Succès : réduction du délai médian intention → production (GOAL-001), livraison acceptée au premier essai.

## Positioning

- Validation humaine du résultat observable (démonstration), pas de la seule demande de fusion.
- Scénarios de validation hors de portée des agents producteurs ; verdict réservé aux contrôles déterministes ; dossier de preuves par révision.
- Budgets d'IA bloquants par exécution, projet et équipe, y compris au coût estimé.
- Définition de l'usine en fichiers versionnés sous Git, qui font foi ; l'interface l'affiche (MVP), la modifie à la 1.0.

## Operating Context

Flux : intention (issue GitHub étiquetée, mention Slack, formulaire web) → clarification (≤ 3 tours) → spécification versionnée et critères (retenus / écartés) → production par agents isolés → quality gates, scénarios, revue par agents juges → démonstration à accès restreint (détruite ≤ 7 jours) → CI de l'équipe → demande de validation → Accepter / Rejeter (catégorie + texte) → fusion de la seule révision acceptée → mise en production datée.

Pages citées par le PRD : page de l'intention, page de l'exécution (chronologie, journaux d'étape en direct, budgets), page de la livraison, file des décisions, vue de la définition active, page Indicateurs, administration (équipes, projets, utilisateurs, secrets, fournisseurs d'IA), journal d'audit, données d'apprentissage.

## Capabilities and Constraints

- États d'intention : clarification demandée, production démarrée, livraison prête à valider, acceptée, rejetée, mise en production, en échec, close sans changement, arrêtée ; exécution « en attente » avec position en file.
- Coûts en USD ; « coût non mesurable » quand une requête ne l'est pas.
- Secrets jamais réaffichés.
- Vocabulaire du domaine (commandes, événements, agrégats) en anglais ; interface en français et anglais (NFR-061), langue par défaut de l'instance : anglais.
- Capacité : 20 exécutions simultanées par projet, 50 par instance.
- Aucun produit d'inspiration ou concurrent nommé dans l'interface ni les documents.

## Brand Commitments

- Nom : Skwad. Identité visuelle **propre**, open source ; ni Canopée, ni marque AXA (décision du 14/11/2026, qui remplace l'essai Canopée).
- Ne doit pas avoir l'air d'une application générée par une IA.
- Barre de finition : Linear (précision, calme, densité maîtrisée). « Toutes les applications se ressemblent » : Skwad doit être innovant.

## Evidence on Hand

PRD et BRD dans `SebastienDegodez/skwad/docs/project-planning/`. Aucune donnée réelle d'exécution : toute donnée affichée dans les maquettes est synthétique.

## Product Principles

1. Le résultat observable avant le code : chaque écran mène à la preuve (démonstration, dossier de preuves).
2. L'humain ne décide que l'irréversible ; tout le reste est vérifié automatiquement et montré.
3. Coûts et budgets visibles là où l'on agit, jamais cachés dans un tableau de bord séparé.
4. Git fait foi : l'interface montre la définition et sa révision, elle n'invente pas d'état parallèle.

## Accessibility & Inclusion

WCAG 2.2 niveau A sur les parcours critiques au MVP (NFR-065), AA à la 1.0. Français et anglais sur toute l'interface.
