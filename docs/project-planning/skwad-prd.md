---
prd_id: "PRD-2026-Q3-001"
title: "Skwad – Usine logicielle autonome : PRD du MVP"
status: "draft"
version: "0.14.0"
owners: ["Sébastien DEGODEZ"]
reviewers: ["Sébastien DEGODEZ (relecteur unique jusqu'à désignation d'autres relecteurs, BRD_OQ-001)"]
created_date: "2026-09-30"
last_updated: "2026-10-19"
product_goal_ids: ["GOAL-001", "GOAL-002", "GOAL-003", "GOAL-004", "GOAL-005", "GOAL-006"]
product_goal_smart_status: "deferred"
fr_to_ac_coverage_threshold_pct: 80.0
fr_to_goal_coverage_threshold_pct: 100.0
diagram_format: "mermaid"
lineage:
  supersedes: []
  superseded_by: []
source_brd_id: "BRD-2026-Q3-001"
source_brd_version: "1.1.0"
source_brd_sha256: "b3572d5ead968b8bff33c66a1b7f42313ccd2a1d611a1b3e5cf547b38c030921"
source_brd_handoff: ".copilot-tracking/brd-sessions/skwad.handoff.yml"
requirement_id_prefixes:
  fr: "FR"
  ac: "AC"
  nfr: "NFR"
  con: "CON"
  goal: "GOAL"
  epic: "EP"
  dd: "DD"
  oq: "OQ"
  rsk: "RSK"
  brd_fr: "BRD_FR"
  brd_nfr: "BRD_NFR"
  brd_ac: "BRD_AC"
  brd_br: "BRD_BR"
  brd_con: "BRD_CON"
  brd_dd: "BRD_DD"
  brd_oq: "BRD_OQ"
  brd_res: "BRD_RES"
license: "CC-BY 4.0 (Microsoft HVE-Core)"
---

> **PRD-2026-Q3-001** | Statut : draft | Version : 0.14.0 | Dernière mise à jour : 2026-10-19 | Source : BRD-2026-Q3-001 v1.1.0

## Résumé exécutif (Executive Summary)

Skwad est un produit open source (AGPL-3.0), auto-hébergé, qui permet à une équipe de développement d'opérer une « dark factory » logicielle : des agents d'IA transforment une intention exprimée par un humain en changements livrés, testés et démontrables, sans qu'aucun humain n'écrive ni ne modifie le code. L'humain formule l'intention, puis valide le résultat observable (BRD_DD-003, BRD_BR-001).

Ce PRD traduit le BRD approuvé BRD-2026-Q3-001 v1.1.0 en capacités produit. Il détaille le MVP livrable au plus tard le 2027-01-26 (BRD_CON-004), soit les 85 exigences fonctionnelles MUST et les 35 exigences non fonctionnelles MUST du BRD, regroupées en 14 épics. La version 1.0 (2027-04-26) n'est qu'esquissée dans le cadrage de release (DD-002).

Le MVP couvre le flux de bout en bout : intention reçue depuis GitHub, Slack ou l'interface web → clarification → production par des agents isolés → quality gates dérivés du référentiel skraft-plugin (.NET, TypeScript) → démonstration à accès restreint → attente de l'intégration continue de l'équipe → validation humaine → fusion de la seule révision validée.
Il inclut l'observabilité, les budgets d'IA bloquants appliqués aux coûts mesurés ou estimés, les agents juges sans droit d'écriture, une première boucle d'apprentissage et l'administration multi-équipes.

Les utilisateurs principaux sont le porteur d'intention et le concepteur d'usine ; l'opérateur plateforme et le responsable d'équipe sont utilisateurs secondaires. L'indicateur principal reste la réduction du délai médian intention → production (GOAL-001, dérivé de BG-001).

Le PRD tranche aussi les décisions de conception produit que le BRD lui a transmises : seuils provisoires des NFR (BRD_RES-004, échéance 2026-10-31), règles de mesure (BRD_OQ-027), délais d'attente (BRD_OQ-029), profils de qualité et de sécurité (BRD_OQ-008, BRD_OQ-011), conservation des données (BRD_OQ-014) et détails de conception issus de `verify-01` (BRD_RES-006).

---

## Contexte produit (Product Context)

Le contexte de marché, les pratiques observées, les lacunes et la différenciation sont établis dans le BRD (sections Contexte métier et Dispositions des constats de recherche) et ne sont pas dupliqués ici. Les preuves `Cxx` citées par le BRD restent la référence.

Rappel des différenciateurs que le MVP doit rendre tangibles :

* Validation humaine du résultat observable (démonstration par livraison), pas de la seule demande de fusion.
* Scénarios de validation tenus hors de portée des agents producteurs et verdict de conformité réservé aux contrôles déterministes.
* Budgets d'IA bloquants par exécution, projet et équipe, y compris au coût estimé.
* Instance partagée par plusieurs équipes avec rôles applicatifs.
* Boucle d'apprentissage qui applique ses améliorations sous forme de nouvelles versions de processus.

Invariants hérités du BRD que toute exigence du PRD doit préserver : BRD_BR-001 à BRD_BR-014, BRD_CON-001 à BRD_CON-009 et BRD_DD-002 (aucun produit d'inspiration cité).

---

## Utilisateurs et personas (Users and Personas)

| Persona                 | Partie prenante BRD | Jobs-to-be-done principaux                                                                  | Irritants clés                                                                         | Résultat de succès                                                           |
|-------------------------|---------------------|---------------------------------------------------------------------------------------------|----------------------------------------------------------------------------------------|------------------------------------------------------------------------------|
| Porteur d'intention     | SH-02               | Exprimer un besoin depuis son canal habituel ; juger le résultat livré sans lire le code    | Délais de livraison ; allers-retours de clarification ; résultat non démontrable        | Livraison acceptée au premier essai, observable en démonstration             |
| Concepteur d'usine      | SH-03               | Concevoir et faire évoluer les processus de fabrication ; garantir la qualité sans relecture | Absence de preuve de qualité ; coûts d'IA imprévisibles ; agents non maîtrisés          | Processus fiables, livraisons conformes au référentiel, coûts bornés         |
| Opérateur plateforme    | SH-04               | Installer, administrer et sécuriser l'instance ; gérer équipes, budgets et audit            | Installation complexe ; isolation insuffisante ; absence d'audit exploitable            | Instance installée en temps borné, isolée, auditable                         |
| Responsable d'équipe    | SH-11               | Suivre les indicateurs de délai, de qualité et de coût de son équipe                        | Gain de productivité non mesuré par rapport à une référence                             | Indicateurs BG-001 à BG-006 disponibles par équipe                           |

Parties prenantes consultées sans être utilisateurs directs : responsable sécurité et conformité (SH-06), direction technique (SH-07), contributeurs open source (SH-05).

TODO (Build) : confirmer les personas et préciser, pour chacun, le parcours critique du MVP.

---

## Décisions de conception (Design Decisions)

Les décisions du BRD sont référencées sous la forme `BRD_DD-###` ; les décisions ci-dessous sont propres au PRD.

| Decision ID | Décision                                                                                                                                                                                                                  | Justification                                                                                                                   | Décideur          | Date       | IDs liés                 |
|-------------|---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|---------------------------------------------------------------------------------------------------------------------------------|-------------------|------------|--------------------------|
| DD-001      | Le PRD est rédigé en français.                                                                                                                                                                                            | Continuité avec le BRD (BRD_DD-001) et langue de travail du sponsor.                                                            | Sébastien DEGODEZ | 2026-09-30 | BRD_DD-001               |
| DD-002      | Le PRD détaille le MVP (2027-01-26) ; la 1.0 (2027-04-26) est esquissée dans le cadrage de release et sera détaillée dans une révision ultérieure du PRD.                                                                 | Échéance de planification du MVP (BRD_RES-004 au 2026-10-31) et volume du BRD (142 FR).                                          | Sébastien DEGODEZ | 2026-09-30 | BRD_CON-004              |
| DD-003      | Le PRD structure le MVP en épics (`EP-###`) portant des exigences produit propres (`FR-###`, `NFR-###`, `AC-###`), chacune tracée vers les exigences du BRD.                                                              | Passer d'exigences métier à des capacités produit planifiables, sans dupliquer le BRD.                                          | Sébastien DEGODEZ | 2026-09-30 | –                        |
| DD-004      | Les références au BRD utilisent des familles préfixées `BRD_` (`BRD_FR-###`, `BRD_NFR-###`, `BRD_AC-###`, `BRD_BR-###`, `BRD_CON-###`, `BRD_DD-###`, `BRD_OQ-###`, `BRD_RES-###`) ; les objectifs métier restent `BG-###`. | Conformité au schéma d'identifiants (préfixe sans tiret interne) et absence de collision avec les identifiants du PRD.          | Sébastien DEGODEZ | 2026-09-30 | –                        |
| DD-005      | Le BRD approuvé fait autorité : aucune exigence du PRD ne contredit une règle métier, une contrainte ou une exigence MUST du BRD ; tout écart est consigné comme question ouverte et arbitré explicitement.                | Préserver l'autorité du BRD signé (handoff `BRD-2026-Q3-001-handoff-20260930T115500Z`).                                         | Sébastien DEGODEZ | 2026-09-30 | BRD_BR-001 à BRD_BR-014  |
| DD-006      | Le PRD ne cite aucun produit d'inspiration ; il nomme seulement les plateformes imposées par les contraintes du BRD.                                                                                                     | Continuité avec BRD_DD-002.                                                                                                     | Sébastien DEGODEZ | 2026-09-30 | BRD_DD-002, BRD_CON-008  |
| DD-007      | Le backend de Skwad est développé en .NET et soumis au profil de qualité .NET de skraft-plugin.                                                                                                                          | Choix technologique du sponsor ; Skwad doit atteindre le niveau de qualité qu'il impose à ses livraisons.                      | Sébastien DEGODEZ | 2026-09-30 | CON-001, NFR-009, BRD_NFR-033 |
| DD-008      | Au MVP, l'usine prend en charge le code .NET et TypeScript ; Java suit à la 1.0 ; les autres langages sont priorisés dès la 1.0 livrée.                                                                                   | Continuité avec le BRD (BRD_NFR-001, BRD_NFR-002, BRD_NFR-003) ; volonté du sponsor d'étendre rapidement les langages.         | Sébastien DEGODEZ | 2026-09-30 | NFR-007, NFR-008         |
| DD-009      | Le profil TypeScript reprend tous les seuils de skraft-plugin ; les seuils provisoires de BRD_NFR-002 deviennent définitifs.                                                                                               | Même exigence de qualité quel que soit le langage livré. Clôt le volet seuils de BRD_OQ-008.                                     | Sébastien DEGODEZ | 2026-09-30 | NFR-008, BRD_OQ-008      |
| DD-010      | Capacité au MVP : au moins 20 exécutions simultanées par projet et 50 par instance ; à la 1.0 : au moins 100 par instance. La capacité repose sur plusieurs comptes d'IA par fournisseur.                                  | Besoin du sponsor d'enchaîner de nombreuses exécutions ; les cibles dépassent BRD_NFR-010 (20) et BRD_NFR-046 (50), qui restent satisfaites. | Sébastien DEGODEZ | 2026-09-30 | NFR-004, NFR-005, NFR-006 |
| DD-011      | Configuration de référence des mesures : hôte Skwad de 8 vCPU, 32 Go de RAM et 256 Go de SSD ; application de référence .NET en couches (API web, base relationnelle, environ 50 000 lignes, environ 1 000 tests).       | Configuration courante du marché. Clôt BRD_OQ-018.                                                                              | Sébastien DEGODEZ | 2026-09-30 | NFR-001, NFR-003, NFR-004, BRD_OQ-018 |
| DD-012      | Pour une intention traitée par des processus enchaînés, l'indicateur principal de délai part de l'intention d'origine et va jusqu'à la mise en production du dernier changement de code qui en découle ; un indicateur secondaire mesure chaque élément de suivi, de son étiquetage à sa mise en production. | Garder BG-001 centré sur le besoin exprimé, tout en rendant visible le délai de chaque élément. Clôt BRD_OQ-027.                 | Sébastien DEGODEZ | 2026-09-30 | GOAL-001, EP-013, BRD_OQ-027 |
| DD-013      | Le délai d'attente par défaut des vérifications d'intégration continue de l'équipe est de 30 min, configurable par projet. Il ne s'applique pas aux délais des étapes agent, traités par BRD_FR-028 et BRD_FR-085.        | Choix du sponsor. Clôt BRD_OQ-029.                                                                                              | Sébastien DEGODEZ | 2026-09-30 | EP-007, BRD_FR-106, BRD_OQ-029 |
| DD-014      | Les seuils de latence du BRD sont conservés : chronologie p95 ≤ 2 s et démonstration p90 ≤ 15 min, mesurés sur la configuration de DD-011.                                                                               | Aucun ajustement demandé par le sponsor.                                                                                        | Sébastien DEGODEZ | 2026-09-30 | NFR-001, NFR-003         |
| DD-015      | La définition de l'usine (processus, instructions des agents, affectation des modèles, quality gates, limites et paramètres des projets) est déclarée dans un ou plusieurs fichiers texte versionnés dans Git, qui font foi. L'interface web l'affiche et, à la 1.0, la modifie en produisant des changements de ces fichiers (BRD_FR-019). Le schéma des fichiers est propre à Skwad (BRD_CON-008). | Demande du sponsor d'une usine entièrement configurable. Git apporte le versionnement, l'attribution, la traçabilité et la restauration exigés par BRD_BR-008. Au MVP, l'interface se limite à la consultation. | Sébastien DEGODEZ | 2026-10-02 | EP-003, FR-014 à FR-030, NFR-010, BRD_FR-011, BRD_FR-019, BRD_BR-008 |
| DD-016      | La définition de l'usine réside dans un dépôt Git dédié à chaque équipe, distinct des dépôts des projets. Elle s'assemble sur trois niveaux (Skwad, équipe, projet), le plus précis l'emportant. Les processus et paramètres sont écrits en YAML, les instructions des agents en Markdown, et les skills sont des répertoires contenant un fichier `SKILL.md`. La commande de validation hors instance est livrée au MVP. | Réponses du sponsor du 2026-10-02 (questions 3.a à 3.d). Le dépôt dédié tient la définition hors de portée des agents sans avoir à la retirer de leur espace de travail (BRD_BR-003, BRD_BR-006). La commande de validation permet de vérifier un changement avant de l'intégrer. | Sébastien DEGODEZ | 2026-10-02 | FR-014, FR-015, FR-027, FR-030 |
| DD-017      | Arbitrages d'EP-001 : une demande d'un auteur non habilité est refusée avec un motif publié (FR-005) ; relancer une demande terminée crée une nouvelle intention liée à la précédente (FR-012) ; au MVP, un échec de publication est seulement signalé sur la page de l'intention (FR-013) ; le formulaire web comporte uniquement le projet et une description en texte libre (FR-003) ; fermer l'issue ou supprimer le message source n'arrête pas l'intention, l'arrêt reste une action explicite (FR-031). L'interprétation de DD-013 est confirmée. | Réponses du sponsor du 2026-10-02 (questions 1.a à 1.e et 2.a). | Sébastien DEGODEZ | 2026-10-02 | FR-003, FR-005, FR-012, FR-013, FR-031, DD-013 |
| DD-018      | Profil d'analyse statique de sécurité : sur le code ajouté ou modifié, 100 % des constats résolus dans les couches domaine et application, au moins 80 % dans les autres couches, et dans tous les cas zéro constat de sévérité élevée ou critique, sur un profil couvrant au minimum l'OWASP Top 10. | Réponse du sponsor du 2026-10-02 (question 4.a), sur le modèle cœur/frontières des profils de qualité ; le plancher de BRD_NFR-006 est conservé. Clôt BRD_OQ-011. | Sébastien DEGODEZ | 2026-10-02 | NFR-011, BRD_NFR-006, BRD_OQ-011 |
| DD-019      | Conservation par défaut : 7 jours pour les journaux détaillés et les prompts ; 1 an pour les dossiers de preuves et le journal d'audit. | Réponse du sponsor du 2026-10-02 (question 4.b), appliquée aux données les plus volumineuses et les plus sensibles. BRD_NFR-045 (MUST) impose au moins 1 an pour l'audit ; les dossiers de preuves restent nécessaires au contrôle indépendant de GOAL-003. Clôt BRD_OQ-014. | Sébastien DEGODEZ | 2026-10-02 | NFR-012, NFR-013, BRD_NFR-032, BRD_NFR-045, BRD_OQ-014 |
| DD-020      | Fenêtre de mesure de GOAL-001 : période fixe de 14 jours, du 2027-01-26 au 2027-02-08 inclus, commune à toutes les équipes pilotes. | Réponses du sponsor du 2026-10-02 (questions 4.c et 5.c) ; une période commune rend les équipes comparables et débute avec la fenêtre de GOAL-003. | Sébastien DEGODEZ | 2026-10-02 | GOAL-001 |
| DD-021      | Arbitrages des processus de référence : boucle de correction bornée par défaut à 3 itérations, modifiable par équipe ou projet (FR-032) ; au MVP, sélection du processus par les seuls libellés de l'issue GitHub, sans classification par un agent (FR-036) ; une anomalie non reproductible renvoie l'intention en clarification au lieu de la déclarer en échec (FR-035) ; le test de reproduction est protégé contre l'étape de correction (FR-034). | Réponses du sponsor du 2026-10-02 (questions 6.a à 6.c). | Sébastien DEGODEZ | 2026-10-02 | FR-032, FR-034, FR-035, FR-036 |
| DD-022      | Arbitrages d'EP-002 : seules les réponses d'un porteur d'intention de l'équipe sont prises en compte, une réponse dans le fil Slack n'ayant pas besoin de mentionner l'application (FR-039) ; la clarification est bornée par défaut à 3 tours, modifiable par équipe ou projet, sans expiration au MVP (FR-040). | Réponses du sponsor du 2026-10-02 (questions 7.a et 7.b). | Sébastien DEGODEZ | 2026-10-02 | FR-039, FR-040 |
| DD-023      | Un critère d'acceptation sans source dans l'intention ou les réponses est écarté de la spécification et affiché comme « critère écarté » sur la page de l'intention (FR-042) ; un critère qu'aucun scénario exécutable ne peut vérifier renvoie l'intention en clarification, sans nouvelle tentative de dérivation (FR-045). | Réponses du sponsor du 2026-10-02 (questions 7.c et 7.d, option 1). L'usine n'élargit pas la demande et ne tient pas pour vérifié un critère qui ne l'est pas (BRD_BR-001, BRD_BR-005). | Sébastien DEGODEZ | 2026-10-02 | FR-042, FR-045 |
| DD-024      | Arbitrages d'EP-004 : statut « en attente » pour une exécution placée en file (FR-047) ; la reprise d'une exécution en échec ouvre une nouvelle série de boucles de correction et est inscrite à l'audit (FR-049) ; tout porteur d'intention de l'équipe peut arrêter une exécution, comme le concepteur d'usine et l'opérateur plateforme (FR-052) ; plafond de concurrence de l'instance fixé par l'opérateur, 50 par défaut (FR-054). | Réponses du sponsor du 2026-10-02 (questions 8.a à 8.d). | Sébastien DEGODEZ | 2026-10-02 | FR-047, FR-049, FR-052, FR-054 |
| DD-025      | Arbitrages d'EP-005 : les valeurs des secrets sont administrées dans Skwad par le concepteur d'usine, par équipe ou par projet, et ne sont plus jamais réaffichées (FR-057) ; un secret manquant suspend l'exécution, reprise possible après sa création (FR-058) ; l'environnement d'une exécution suspendue est libéré puis recréé à la reprise (FR-060). | Réponses du sponsor du 2026-10-02 (questions 9.a à 9.c). | Sébastien DEGODEZ | 2026-10-02 | FR-057, FR-058, FR-060 |
| DD-026      | Les pratiques de deux solutions open source de référence servent de base de comparaison (recherche `build-01`), sans qu'aucune soit nommée ni qu'aucun élément en soit repris. En découlent : effort de raisonnement par étape (FR-018), validation hors ligne et connectée (FR-027), rôle et profil d'outils par étape (FR-081), résultat structuré des étapes (FR-082) ; et l'adoption des propositions 10.b (FR-067), 10.d (FR-072) et 10.e (FR-074), appuyées par ces pratiques. | Demande du sponsor du 2026-10-02 de prendre ces solutions comme référence et de n'être consulté que sur les doutes. | Sébastien DEGODEZ | 2026-10-02 | FR-018, FR-027, FR-067, FR-072, FR-074, FR-081, FR-082, BRD_CON-008 |
| DD-027      | Arbitrages des écarts relevés par la recherche `build-01` et des questions 10.a, 10.c, 10.f. Au MVP : règles d'affectation des modèles par portée (FR-083), import de fragments de processus (FR-084), budget par étape (FR-085), traitement configurable de l'échec d'une étape (FR-086), API publique complète avec flux d'événements (NFR-023), environnements d'agents en conteneurs sur l'hôte Skwad (CON-002). À la 1.0 : outils externes par étape, appel de sous-processus, étapes parallèles, niveau « instance » de bibliothèques partagées, pause et consignes en cours d'exécution, retour à une étape antérieure, bacs à sable distants, déploiement Kubernetes (NFR-025), autres environnements d'agents par protocole standard. Hors MVP : autres canaux et webhooks ; exécutions planifiées exclues (BRD_BR-014). Propositions de FR-064, FR-071 et FR-077 confirmées. Kubernetes confirmé à la 1.0 le 2026-10-17 (question 12.a) : NFR-025 vaut pour la 1.0 et CON-002 (conteneurs sur l'hôte Skwad) pour le MVP. | Réponses du sponsor du 2026-10-02 (questions 11.a à 11.l, 10.a, 10.c, 10.f) et du 2026-10-17 (question 12.a). | Sébastien DEGODEZ | 2026-10-02 | FR-064, FR-071, FR-077, FR-083 à FR-086, NFR-023 à NFR-025, CON-002 |

---

## Objectifs produit (Product Goals)

Chaque objectif produit décline un objectif métier du BRD pour la fenêtre du MVP. Les cibles marquées TODO sont à confirmer en Build.

* `GOAL-001` : Mesurer, pour chaque équipe pilote, le délai médian entre la soumission d'une intention et sa mise en production, comparé à la référence de l'équipe, afin de confirmer ou réviser la cible de réduction de 50 %.
  * Objectif métier : BG-001.
  * Priorité : MUST.
  * KPI : Part des équipes pilotes disposant d'une référence enregistrée et d'un délai médian calculé (BRD_FR-075, BRD_FR-076). Cible : 100 % des équipes pilotes. Pour les processus enchaînés, le délai principal part de l'intention d'origine et un délai secondaire est calculé par élément de suivi (DD-012). Fenêtre : du 2027-01-26 au 2027-02-08 inclus (DD-020).
* `GOAL-002` : Garantir que 100 % des changements livrés pendant le MVP sont produits par des agents.
  * Objectif métier : BG-002.
  * Priorité : MUST.
  * KPI : Part des lignes livrées dont la provenance est un agent (BRD_FR-077) ; nombre de livraisons proposées à la validation avec un commit d'auteur humain (BRD_FR-097). Cible : 100 % ; zéro.
* `GOAL-003` : Atteindre un taux de validation au premier essai d'au moins 70 % sur la fenêtre du 2027-01-26 au 2027-02-24, avec 100 % d'un échantillon de 10 livraisons conformes aux profils .NET et TypeScript lors d'un contrôle indépendant.
  * Objectif métier : BG-003.
  * Priorité : MUST.
  * KPI : Taux de validation au premier essai (BRD_FR-078) ; conformité de l'échantillon (BRD_NFR-001, BRD_NFR-002).
* `GOAL-004` : Borner le coût d'IA de chaque livraison du MVP.
  * Objectif métier : BG-004.
  * Priorité : MUST.
  * KPI : Nombre de requêtes émises après l'atteinte d'un budget applicable (cible : zéro) ; part des livraisons au coût entièrement mesuré, toute livraison au coût estimé étant signalée (BRD_FR-051, BRD_FR-079, BRD_FR-111).
* `GOAL-005` : Compter au moins 2 organisations pilotes actives au 2027-02-26, afin de réviser la cible d'adoption de la 1.0.
  * Objectif métier : BG-005.
  * Priorité : SHOULD.
  * KPI : Nombre d'organisations pilotes actives (au moins une intention validée dans le mois), comptées selon la méthode de BG-005. Cible : ≥ 2 au 2027-02-26 (BRD_OQ-006, hypothèse A-014 du BRD).
* `GOAL-006` : Rendre opérationnelle la première boucle d'apprentissage pour chaque équipe pilote.
  * Objectif métier : BG-006.
  * Priorité : MUST.
  * KPI : Part des équipes pilotes ayant appliqué au moins une amélioration approuvée (BRD_FR-061, BRD_FR-062) pendant leur 1er mois d'usage. Cible : 100 %.

**Évaluation SMART** (évaluée au passage Validate → Finalize) :

* [ ] **S**pécifique
* [ ] **M**esurable
* [ ] **A**tteignable
* [ ] **R**elevant (aligné)
* [ ] **T**emporellement borné

**Statut** : deferred (renseigné à l'évaluation Validate → Finalize).

---

## Exigences fonctionnelles (Functional Requirements)

Les exigences produit `FR-###` sont rédigées par épic pendant la phase Build. Chaque exigence précise l'acteur, le déclencheur, le résultat attendu, les critères d'acceptation (`AC-###`), les objectifs produit (`GOAL-###`) et les exigences BRD couvertes (`BRD_FR-###`).

### Épics du MVP

| Épic  | Titre                                                  | Exigences BRD couvertes (MUST)                                                                                                                                                         | Objectifs      |
|-------|--------------------------------------------------------|----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|----------------|
| EP-001 | Réception et suivi des intentions                     | BRD_FR-001, BRD_FR-002, BRD_FR-003, BRD_FR-004, BRD_FR-127                                                                                                                             | GOAL-001       |
| EP-002 | Clarification et dérivation de la spécification       | BRD_FR-005, BRD_FR-006, BRD_FR-007                                                                                                                                                     | GOAL-001, GOAL-003 |
| EP-003 | Conception des processus et processus de référence    | BRD_FR-011, BRD_FR-012, BRD_FR-014, BRD_FR-015, BRD_FR-016                                                                                                                             | GOAL-003, GOAL-006 |
| EP-004 | Orchestration des exécutions                          | BRD_FR-021, BRD_FR-022, BRD_FR-024, BRD_FR-027                                                                                                                                         | GOAL-001       |
| EP-005 | Isolation des exécutions et secrets                   | BRD_FR-029, BRD_FR-030, BRD_FR-128                                                                                                                                                     | GOAL-002, GOAL-004, GOAL-005 |
| EP-006 | Validation automatisée et dossier de preuves          | BRD_FR-031, BRD_FR-033, BRD_FR-034, BRD_FR-035, BRD_FR-036, BRD_FR-037, BRD_FR-038, BRD_FR-040, BRD_FR-083, BRD_FR-084, BRD_FR-085, BRD_FR-100, BRD_FR-101, BRD_FR-102, BRD_FR-123, BRD_FR-124 | GOAL-003       |
| EP-007 | Livraison, démonstration et intégrité de la fusion    | BRD_FR-042, BRD_FR-043, BRD_FR-044, BRD_FR-086, BRD_FR-087, BRD_FR-088, BRD_FR-089, BRD_FR-103, BRD_FR-106, BRD_FR-107, BRD_FR-108, BRD_FR-109, BRD_FR-110, BRD_FR-136, BRD_FR-141     | GOAL-001, GOAL-003 |
| EP-008 | Validation humaine et file des décisions              | BRD_FR-045, BRD_FR-046, BRD_FR-047, BRD_FR-048, BRD_FR-064, BRD_FR-090                                                                                                                 | GOAL-001, GOAL-003 |
| EP-009 | Observabilité et gouvernance des coûts                | BRD_FR-049, BRD_FR-050, BRD_FR-051, BRD_FR-056, BRD_FR-058, BRD_FR-091, BRD_FR-092, BRD_FR-111, BRD_FR-112, BRD_FR-138                                                                 | GOAL-004       |
| EP-010 | Boucle d'apprentissage                                | BRD_FR-059, BRD_FR-061, BRD_FR-062                                                                                                                                                     | GOAL-006       |
| EP-011 | Administration multi-équipes et audit                 | BRD_FR-068, BRD_FR-069, BRD_FR-070, BRD_FR-095                                                                                                                                         | GOAL-005       |
| EP-012 | Fournisseurs et environnements d'exécution d'agents   | BRD_FR-071                                                                                                                                                                             | GOAL-004       |
| EP-013 | Mesure des indicateurs clés                           | BRD_FR-075, BRD_FR-076, BRD_FR-077, BRD_FR-078, BRD_FR-079, BRD_FR-097                                                                                                                 | GOAL-001 à GOAL-004 |
| EP-014 | Domaines réglementés et signal d'adoption             | BRD_FR-080, BRD_FR-082, BRD_FR-098, BRD_FR-099                                                                                                                                         | GOAL-005       |

Total : 85 exigences BRD MUST réparties sur 14 épics, chacune dans un seul épic.

### EP-001 : Réception et suivi des intentions

Statut : rédigé ; arbitrages du sponsor enregistrés dans DD-017.

Le canal d'origine d'une intention est l'issue GitHub, le fil Slack ou, pour une intention soumise depuis l'interface web, la page de l'intention.

* `FR-001` : Lorsqu'une issue est créée avec le libellé de déclenchement configuré, ou reçoit ce libellé, dans un dépôt GitHub rattaché à un projet, Skwad doit enregistrer une intention rattachée à ce projet et à cette issue.
  * Acteur : Porteur d'intention.
  * Déclencheur : Création ou étiquetage d'une issue dans un dépôt rattaché.
  * Résultat attendu : Intention à l'état « reçue », rattachée au projet et à l'issue source. Un dépôt non rattaché ne produit aucune intention (BRD_BR-014).
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-001, AC-002, AC-003.
  * Objectifs produit : GOAL-001.
  * BRD couverts : BRD_FR-001.
* `FR-002` : Lorsqu'un message de premier niveau mentionnant l'application Skwad est publié dans un canal Slack lié à un projet, Skwad doit enregistrer une intention rattachée à ce projet et à ce message.
  * Acteur : Porteur d'intention.
  * Déclencheur : Mention de l'application hors du fil d'une intention existante.
  * Résultat attendu : Intention à l'état « reçue », rattachée au projet et au message source. Une mention dans le fil d'une intention existante est rattachée à celle-ci (FR-011).
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-004, AC-005.
  * Objectifs produit : GOAL-001.
  * BRD couverts : BRD_FR-002.
* `FR-003` : Lorsqu'un utilisateur ayant le rôle porteur d'intention dans un projet envoie le formulaire d'intention de l'interface web en choisissant ce projet, Skwad doit enregistrer une intention rattachée à ce projet.
  * Acteur : Porteur d'intention.
  * Déclencheur : Envoi du formulaire d'intention, qui comporte uniquement le projet cible et une description en texte libre, tous deux obligatoires (DD-017).
  * Résultat attendu : Intention à l'état « reçue », rattachée au projet choisi. Le formulaire ne propose que les projets où l'utilisateur a le rôle porteur d'intention (BRD_FR-069).
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-006, AC-007.
  * Objectifs produit : GOAL-001.
  * BRD couverts : BRD_FR-003.
* `FR-004` : Lorsqu'une intention est enregistrée, Skwad doit publier sur son canal d'origine un accusé de réception contenant l'identifiant de l'intention et le lien de sa page.
  * Acteur : Usine (système), au bénéfice du porteur d'intention.
  * Déclencheur : Enregistrement d'une intention (FR-001, FR-002, FR-003).
  * Résultat attendu : Commentaire dans l'issue, réponse dans le fil Slack ou affichage sur la page de l'intention, dans le délai de NFR-002.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-001, AC-004, AC-006.
  * Objectifs produit : GOAL-001.
  * BRD couverts : BRD_FR-001, BRD_FR-002, BRD_FR-003 (résultats attendus), BRD_NFR-009.
* `FR-005` : Si l'auteur d'une demande source n'est associé à aucun utilisateur Skwad ayant le rôle porteur d'intention dans l'équipe du projet, alors Skwad doit refuser d'enregistrer l'intention et publier le motif du refus sur le canal d'origine.
  * Acteur : Usine (système).
  * Déclencheur : Demande source reçue depuis GitHub ou Slack, ou envoi forcé du formulaire pour un projet non autorisé.
  * Résultat attendu : Aucune intention ni exécution ; motif publié ; refus inscrit au journal d'audit (BRD_FR-070).
  * Décision : DD-017. Auteur résolu selon FR-164 ; auteur non associé traité selon FR-165 (EP-011).
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-007, AC-008.
  * Objectifs produit : GOAL-001.
  * BRD couverts : BRD_FR-069, BRD_BR-004, BRD_BR-010.
* `FR-006` : Lorsqu'une intention passe à l'état « clarification demandée », « production démarrée », « livraison prête à valider », « acceptée », « rejetée », « mise en production » ou « en échec », Skwad doit publier sur son canal d'origine un message indiquant le nouvel état et le lien de la page de l'intention.
  * Acteur : Usine (système), au bénéfice du porteur d'intention.
  * Déclencheur : Changement d'état de l'intention.
  * Résultat attendu : Un message par changement d'état, sur le canal d'origine uniquement.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-009, AC-010, AC-011, AC-012.
  * Objectifs produit : GOAL-001.
  * BRD couverts : BRD_FR-004.
* `FR-007` : Lorsqu'une intention passe à l'état « livraison prête à valider », Skwad doit inclure dans le message de FR-006 le lien de l'environnement de démonstration et le lien du dossier de preuves.
  * Acteur : Usine (système), au bénéfice du porteur d'intention.
  * Déclencheur : Livraison prête à valider (EP-007).
  * Résultat attendu : Le porteur accède à la démonstration et aux preuves depuis son canal, sous réserve des droits d'accès à la démonstration (BRD_NFR-050, FR-097). Le message indique la révision présentée et les moyens de décider du canal (FR-121, FR-122, FR-124).
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-010.
  * Objectifs produit : GOAL-001, GOAL-003.
  * BRD couverts : BRD_FR-004.
* `FR-008` : Lorsqu'une intention passe à l'état « en échec », Skwad doit inclure dans le message de FR-006 le motif de l'échec.
  * Acteur : Usine (système), au bénéfice du porteur d'intention.
  * Déclencheur : Exécution déclarée en échec (EP-004).
  * Résultat attendu : Motif compréhensible sans consulter les journaux techniques.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-011.
  * Objectifs produit : GOAL-001.
  * BRD couverts : BRD_FR-004.
* `FR-009` : Skwad doit afficher, pour chaque intention, une page indiquant son état courant, son projet, son canal d'origine avec un lien vers la demande source, et l'historique horodaté de ses changements d'état.
  * Acteur : Porteur d'intention, concepteur d'usine.
  * Déclencheur : Consultation de la page de l'intention.
  * Résultat attendu : Page accessible aux seuls membres de l'équipe du projet (BRD_FR-069), servant de point d'entrée vers l'exécution, la démonstration et le dossier de preuves.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-012, AC-013.
  * Objectifs produit : GOAL-001.
  * BRD couverts : BRD_FR-004 (page d'exécution).
* `FR-010` : Skwad doit maintenir au plus une intention active par demande source, y compris lorsque l'événement correspondant est reçu plusieurs fois, simultanément ou après un redémarrage de l'instance.
  * Acteur : Usine (système).
  * Déclencheur : Réception d'un événement de canal.
  * Résultat attendu : Aucune intention ni exécution en double.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-014.
  * Objectifs produit : GOAL-001, GOAL-004.
  * BRD couverts : BRD_FR-127.
* `FR-011` : Lorsqu'un événement de canal porte sur une demande source déjà rattachée à une intention active, Skwad doit consigner cet événement dans l'historique de cette intention.
  * Acteur : Usine (système).
  * Déclencheur : Événement répété ou mention dans le fil d'une intention existante.
  * Résultat attendu : Événement horodaté visible sur la page de l'intention ; son contenu est traité par EP-002 lorsqu'il répond à une clarification.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-005, AC-015.
  * Objectifs produit : GOAL-001.
  * BRD couverts : BRD_FR-127.
* `FR-012` : Lorsqu'une demande source dont l'intention est dans un état terminal reçoit de nouveau le déclencheur de son canal, Skwad doit enregistrer une nouvelle intention liée à la précédente.
  * Acteur : Porteur d'intention.
  * Déclencheur : Nouvel étiquetage de l'issue ou nouvelle mention de premier niveau portant sur la même demande.
  * Résultat attendu : Nouvelle intention dont la page renvoie à l'intention précédente. États terminaux : « mise en production », « en échec », « close sans changement » (BRD_FR-008) et « arrêtée » (BRD_FR-024).
  * Décision : DD-017.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-016.
  * Objectifs produit : GOAL-001.
  * BRD couverts : BRD_FR-127.
* `FR-013` : Si la publication d'un message sur le canal d'origine échoue, alors Skwad doit signaler l'échec de publication sur la page de l'intention, sans modifier l'état de l'intention ni celui de son exécution.
  * Acteur : Usine (système).
  * Déclencheur : Refus ou indisponibilité de GitHub ou Slack lors d'une publication.
  * Résultat attendu : État véridique (BRD_BR-009) ; l'intention poursuit son traitement. Les nouvelles tentatives et la livraison différée des messages relèvent de BRD_NFR-023 (SHOULD, 1.0).
  * Décision : DD-017 ; socle minimal du MVP pour BRD_NFR-023.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-017.
  * Objectifs produit : GOAL-001.
  * BRD couverts : BRD_FR-004, BRD_BR-009.
* `FR-031` : Lorsque la demande source d'une intention active est fermée ou supprimée, Skwad doit consigner cet événement dans l'historique de l'intention sans modifier l'état de l'intention ni celui de son exécution.
  * Acteur : Usine (système).
  * Déclencheur : Fermeture de l'issue GitHub ou suppression du message Slack d'origine.
  * Résultat attendu : L'intention poursuit son traitement ; seul un arrêt explicite d'un utilisateur habilité l'interrompt (BRD_FR-024). Si le canal d'origine n'accepte plus de message, FR-013 s'applique.
  * Décision : DD-017.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-040.
  * Objectifs produit : GOAL-001.
  * BRD couverts : BRD_FR-127, BRD_BR-009.

### EP-002 : Clarification et dérivation de la spécification

Statut : rédigé ; arbitrages du sponsor enregistrés dans DD-022 et DD-023. Le MVP couvre BRD_FR-005 à BRD_FR-007 ; la qualification d'une intention sans changement nécessaire (BRD_FR-008) et le découpage en unités de travail (BRD_FR-009) relèvent de la 1.0, l'approbation de la spécification par le porteur (BRD_FR-010) de l'après-1.0. La clarification et les dérivations sont des étapes agent des processus (FR-016), configurables comme toute étape.

* `FR-038` : Lorsqu'une intention est reçue, l'usine doit vérifier, avant toute étape de production, que l'intention est complète au sens du glossaire du BRD (résultat attendu, périmètre et comportement en cas d'erreur identifiés sans contradiction) et, sinon, passer l'intention à l'état « clarification demandée » en publiant sur le canal d'origine une question par élément manquant ou contradictoire.
  * Acteur : Usine (système) ; le porteur d'intention répond.
  * Déclencheur : Intention enregistrée (EP-001) ou réponse reçue (FR-039).
  * Résultat attendu : Chaque question nomme l'élément manquant ou contradictoire ; aucune étape de production ne démarre tant que l'intention n'est pas complète.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-049, AC-050.
  * Objectifs produit : GOAL-001, GOAL-003.
  * BRD couverts : BRD_FR-005, BRD_BR-001.
* `FR-039` : Lorsqu'un porteur d'intention de l'équipe du projet répond à une question de clarification sur le canal d'origine, Skwad doit rattacher la réponse à l'intention et relancer la vérification de complétude de FR-038.
  * Acteur : Porteur d'intention.
  * Déclencheur : Commentaire dans l'issue, réponse dans le fil Slack, ou réponse saisie sur la page d'une intention soumise depuis le web.
  * Résultat attendu : Réponse visible dans l'historique de l'intention. Une réponse dans le fil Slack n'a pas besoin de mentionner l'application. Un message d'une personne qui n'est pas porteur d'intention de l'équipe est consigné mais n'est pas pris en compte (BRD_BR-004). Auteur résolu selon FR-164 ; auteur non associé traité selon FR-165 (EP-011).
  * Décision : DD-022.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-051, AC-052.
  * Objectifs produit : GOAL-001, GOAL-003.
  * BRD couverts : BRD_FR-005, BRD_BR-004.
* `FR-040` : Si une intention reste incomplète après le nombre maximal de tours de clarification déclaré dans la définition de l'usine, alors l'usine doit passer l'intention à l'état « en échec » en publiant sur le canal d'origine les éléments encore manquants.
  * Acteur : Usine (système).
  * Déclencheur : Tour de clarification au-delà de la borne.
  * Résultat attendu : Aucune clarification sans fin (BRD_BR-007) ; le porteur peut relancer la demande, ce qui crée une nouvelle intention liée (FR-012). Une intention en attente de réponse ne consomme aucun budget d'IA et n'expire pas au MVP.
  * Décision : DD-022 ; borne par défaut de 3 tours, modifiable par équipe ou par projet.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-053.
  * Objectifs produit : GOAL-003, GOAL-004.
  * BRD couverts : BRD_FR-005, BRD_BR-007.
* `FR-041` : Lorsqu'une intention est complète, l'usine doit dériver une spécification versionnée comportant le résultat attendu, le périmètre, le comportement en cas d'erreur et des critères d'acceptation identifiés et vérifiables, consultable depuis la page de l'intention.
  * Acteur : Usine (système).
  * Déclencheur : Intention complète.
  * Résultat attendu : Spécification affichée sur la page de l'intention, avec sa version ; le lien de la page figure dans le message « production démarrée » (FR-006).
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-054.
  * Objectifs produit : GOAL-003.
  * BRD couverts : BRD_FR-006.
* `FR-042` : L'usine doit relier chaque critère d'acceptation de la spécification au passage de l'intention ou de la réponse de clarification dont il découle.
  * Acteur : Usine (système).
  * Déclencheur : Dérivation de la spécification.
  * Résultat attendu : Le porteur vérifie depuis la page de l'intention que chaque critère provient de ses propres mots. Un critère sans source est retiré de la spécification et affiché sur la page de l'intention comme « critère écarté » ; le porteur peut en faire une nouvelle intention.
  * Décision : DD-023.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-055, AC-059.
  * Objectifs produit : GOAL-003.
  * BRD couverts : BRD_FR-006, BRD_BR-001.
* `FR-043` : Lorsqu'une spécification est produite, l'usine doit en dériver, par une étape agent distincte de toute étape productrice, des scénarios de validation de bout en bout versionnés, chaque critère d'acceptation étant relié à au moins un scénario.
  * Acteur : Usine (système).
  * Déclencheur : Spécification produite.
  * Résultat attendu : Scénarios versionnés et reliés aux critères, consultables par les membres de l'équipe du projet depuis la page de l'intention.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-056.
  * Objectifs produit : GOAL-003.
  * BRD couverts : BRD_FR-007, BRD_BR-003.
* `FR-044` : L'usine doit conserver les scénarios de validation hors du dépôt du projet et hors de tout environnement d'exécution d'agent producteur, en ne transmettant aux étapes productrices que la spécification.
  * Acteur : Usine (système).
  * Déclencheur : Préparation de l'environnement d'une étape productrice.
  * Résultat attendu : Un agent producteur connaît les critères d'acceptation mais jamais les scénarios qui les vérifient (BRD_BR-003).
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-057.
  * Objectifs produit : GOAL-003.
  * BRD couverts : BRD_FR-007, BRD_BR-003.
* `FR-045` : Si un critère d'acceptation ne peut être relié à aucun scénario de validation exécutable, alors l'usine doit ne démarrer aucune étape de production et repasser l'intention à l'état « clarification demandée » en publiant une question sur ce critère.
  * Acteur : Usine (système).
  * Déclencheur : Dérivation des scénarios incomplète.
  * Résultat attendu : Seuls des critères vérifiables entrent en production ; aucune nouvelle tentative de dérivation n'est faite pour ce critère ; le tour de clarification compte dans la borne de FR-040.
  * Décision : DD-023.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-058.
  * Objectifs produit : GOAL-003.
  * BRD couverts : BRD_FR-006, BRD_FR-007.

### EP-003 : Conception des processus et processus de référence

Statut : rédigé ; arbitrages du sponsor enregistrés dans DD-015, DD-016 et DD-021.

#### Définition de l'usine sous forme de fichiers

La définition de l'usine regroupe ce que le concepteur d'usine configure : processus, instructions des agents, skills, affectation des modèles, quality gates, budgets par projet et par exécution, plafond de concurrence, délai d'attente de l'intégration continue (DD-013) et libellé de déclenchement. Elle exclut les éléments administrés par l'opérateur plateforme (utilisateurs, rôles, équipes, budgets d'équipe, liaison des canaux : EP-011, EP-009) et toute valeur de secret.

* `FR-014` : Skwad doit lire la définition de l'usine d'une équipe depuis un ou plusieurs fichiers texte situés dans un dépôt Git déclaré pour cette équipe, le dépôt d'usine.
  * Acteur : Concepteur d'usine.
  * Déclencheur : Déclaration du dépôt d'usine par l'opérateur plateforme, puis intégration d'un changement dans ce dépôt.
  * Résultat attendu : Définition assemblée à partir de tous les fichiers du dépôt d'usine, quelle que soit leur répartition entre fichiers : fichiers YAML pour les processus et les paramètres, fichiers Markdown pour les instructions des agents, répertoires de skills (FR-030). Le dépôt d'usine est dédié à l'équipe et distinct des dépôts des projets (DD-016).
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-018, AC-019.
  * Objectifs produit : GOAL-003, GOAL-006.
  * BRD couverts : BRD_FR-011, BRD_BR-008.
* `FR-015` : Skwad doit assembler la définition applicable à un projet par niveaux successifs : valeurs fournies par Skwad, dont les processus de référence, puis niveau de l'équipe, puis niveau du projet ; un élément déclaré à un niveau plus précis remplace l'élément de même nom du niveau précédent.
  * Acteur : Concepteur d'usine.
  * Déclencheur : Activation d'une version de la définition (FR-019).
  * Résultat attendu : Une équipe peut utiliser les valeurs de Skwad sans rien déclarer, puis redéfinir un processus, une instruction ou un paramètre pour toute l'équipe ou pour un seul projet.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-020, AC-021.
  * Objectifs produit : GOAL-003, GOAL-006.
  * BRD couverts : BRD_FR-011, BRD_FR-015, BRD_FR-016 (mise à disposition des processus de référence).
* `FR-016` : Skwad doit permettre de déclarer dans un fichier de processus un graphe d'étapes typées (étape agent, commande déterministe, décision humaine), des transitions conditionnelles et des boucles dont le nombre maximal d'itérations est obligatoire.
  * Acteur : Concepteur d'usine.
  * Déclencheur : Écriture ou modification d'un fichier de processus.
  * Résultat attendu : Processus affiché avec le type de chaque étape, ses transitions et la borne de chaque boucle.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-022.
  * Objectifs produit : GOAL-003.
  * BRD couverts : BRD_FR-011, BRD_FR-012.
* `FR-017` : Skwad doit permettre de déclarer les instructions d'une étape agent dans un fichier texte distinct, référencé par l'étape et réutilisable par plusieurs processus.
  * Acteur : Concepteur d'usine.
  * Déclencheur : Écriture ou modification d'un fichier d'instructions.
  * Résultat attendu : Instructions modifiables sans toucher au graphe du processus ; une modification produit une nouvelle version de la définition.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-023.
  * Objectifs produit : GOAL-003, GOAL-006.
  * BRD couverts : BRD_FR-011, BRD_FR-061 (instructions comme objet d'amélioration).
* `FR-018` : Skwad doit permettre d'affecter à chaque étape agent un fournisseur, un modèle et un niveau d'effort de raisonnement parmi ceux configurés pour l'équipe, en désignant les clés d'accès uniquement par leur nom.
  * Acteur : Concepteur d'usine.
  * Déclencheur : Écriture ou modification d'une étape agent.
  * Résultat attendu : Affectation visible dans le processus ; un niveau d'effort non pris en charge par le modèle choisi rend la définition invalide (FR-021) ; les clés d'accès restent stockées hors du dépôt d'usine (EP-005). Recherche build-01 (P03).
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-024.
  * Objectifs produit : GOAL-004.
  * BRD couverts : BRD_FR-071 (affectation des modèles), BRD_NFR-026.
* `FR-019` : Lorsqu'un changement est intégré à la branche déclarée du dépôt d'usine, Skwad doit valider la définition qui en résulte puis l'activer comme nouvelle version, identifiée par la révision Git.
  * Acteur : Usine (système).
  * Déclencheur : Intégration d'un changement dans le dépôt d'usine.
  * Résultat attendu : Nouvelle version active pour les exécutions qui démarrent ensuite ; l'activation est inscrite au journal d'audit avec son auteur (BRD_FR-070). Rétablir une version précédente revient à intégrer une révision qui l'annule.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-018, AC-025.
  * Objectifs produit : GOAL-006.
  * BRD couverts : BRD_FR-011, BRD_FR-062 (version restaurable), BRD_BR-008.
* `FR-020` : Si un changement intégré au dépôt d'usine n'a pas été approuvé par un utilisateur ayant le rôle concepteur d'usine dans l'équipe, alors Skwad doit refuser d'activer la version qui en résulte et conserver la version active.
  * Acteur : Usine (système).
  * Déclencheur : Intégration d'un changement sans approbation d'un concepteur d'usine habilité.
  * Résultat attendu : Version précédente conservée ; refus notifié aux concepteurs d'usine de l'équipe et inscrit au journal d'audit. Approbation établie selon FR-166 ; commits attribués selon FR-167 (EP-011).
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-026.
  * Objectifs produit : GOAL-006.
  * BRD couverts : BRD_BR-008, BRD_BR-004, BRD_FR-069.
* `FR-021` : Si la définition de l'usine est invalide (fichier illisible, champ inconnu ou manquant, référence à un élément inexistant, boucle sans borne, modèle indisponible, skill sans nom ou sans description), alors Skwad doit refuser de l'activer, conserver la version active et indiquer pour chaque erreur le fichier, l'emplacement dans le fichier et le motif.
  * Acteur : Usine (système), au bénéfice du concepteur d'usine.
  * Déclencheur : Validation d'une nouvelle définition (FR-019).
  * Résultat attendu : Aucune exécution ne démarre avec une définition invalide.
  * Proposition : Avance au MVP une partie de BRD_FR-013 (SHOULD), indispensable dès lors que les fichiers font foi.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-027, AC-028, AC-039.
  * Objectifs produit : GOAL-003, GOAL-004.
  * BRD couverts : BRD_FR-013 (partiel), BRD_FR-012.
* `FR-022` : Si une définition retire un quality gate obligatoire ou fixe un seuil moins exigeant que les profils de qualité (NFR-007, NFR-008), alors Skwad doit refuser de l'activer en désignant le gate ou le seuil en cause.
  * Acteur : Usine (système).
  * Déclencheur : Validation d'une nouvelle définition.
  * Résultat attendu : La configuration peut ajouter des gates ou durcir des seuils, jamais les affaiblir.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-029.
  * Objectifs produit : GOAL-003.
  * BRD couverts : BRD_BR-005, BRD_NFR-001, BRD_NFR-002.
* `FR-023` : Si un fichier de la définition renseigne une valeur littérale dans un champ réservé à une clé d'accès ou à un secret, alors Skwad doit refuser d'activer la définition sans reproduire la valeur dans le message d'erreur.
  * Acteur : Usine (système).
  * Déclencheur : Validation d'une nouvelle définition.
  * Résultat attendu : Les champs de secret n'acceptent qu'un nom de secret géré par Skwad.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-030.
  * Objectifs produit : GOAL-004.
  * BRD couverts : BRD_NFR-026.
* `FR-024` : Lorsqu'une exécution démarre, l'usine doit figer pour toute sa durée la version active de la définition et afficher la révision Git correspondante sur la page de l'exécution.
  * Acteur : Usine (système).
  * Déclencheur : Démarrage d'une exécution.
  * Résultat attendu : Une activation pendant l'exécution n'a aucun effet sur celle-ci.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-031.
  * Objectifs produit : GOAL-006.
  * BRD couverts : BRD_FR-014.
* `FR-025` : Skwad doit afficher, pour chaque projet, la définition active après assemblage des niveaux, en indiquant pour chaque élément le niveau et le fichier dont il provient.
  * Acteur : Concepteur d'usine, porteur d'intention.
  * Déclencheur : Consultation de la configuration du projet.
  * Résultat attendu : Consultation seule au MVP ; la modification depuis l'interface arrive avec l'éditeur visuel de la 1.0 (BRD_FR-019).
  * Proposition : Vue de consultation du MVP.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-021, AC-032.
  * Objectifs produit : GOAL-003.
  * BRD couverts : BRD_FR-011 (affichage des types d'étapes).
* `FR-026` : Lorsque l'usine produit une proposition d'amélioration, Skwad doit la soumettre sous forme de demande de fusion dans le dépôt d'usine, accompagnée de sa justification.
  * Acteur : Usine (système), au bénéfice du concepteur d'usine.
  * Déclencheur : Proposition d'amélioration produite (EP-010).
  * Résultat attendu : L'amélioration, qui peut porter sur un processus, une instruction, une skill ou une affectation de modèle, n'est appliquée qu'à l'intégration de la demande de fusion par un concepteur d'usine (FR-019, FR-020).
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-033.
  * Objectifs produit : GOAL-006.
  * BRD couverts : BRD_FR-062, BRD_BR-008.
* `FR-027` : Skwad doit fournir une commande de validation, exécutable hors de l'instance sur une copie locale ou dans l'intégration continue du dépôt d'usine, qui produit le même résultat que la validation de FR-021 et FR-022, en mode hors ligne ou connecté à une instance.
  * Acteur : Concepteur d'usine.
  * Déclencheur : Exécution de la commande sur un dépôt d'usine.
  * Résultat attendu : Le concepteur détecte les erreurs avant d'intégrer son changement. Le mode hors ligne contrôle la structure, les références internes, les bornes, les gates et l'absence de secret littéral ; le mode connecté contrôle en plus, auprès de l'instance, la disponibilité des modèles et l'existence des secrets nommés. Recherche build-01 (P02).
  * Priorité : MUST (MVP), avancée de la 1.0 par DD-016.
  * Critères d'acceptation : AC-034, AC-112.
  * Objectifs produit : GOAL-003.
  * BRD couverts : BRD_FR-013 (partiel).
* `FR-028` : Skwad doit publier la documentation de chaque type de fichier et de chaque champ de la définition de l'usine, avec un exemple complet par type de fichier.
  * Acteur : Concepteur d'usine.
  * Déclencheur : Publication d'une version de Skwad.
  * Résultat attendu : Documentation livrée avec chaque version de Skwad et alignée sur son schéma (NFR-010).
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-035.
  * Objectifs produit : GOAL-005.
  * BRD couverts : BRD_FR-011.
* `FR-029` : L'usine doit ne donner à aucun environnement d'exécution d'agent l'accès au dépôt d'usine ; seuls les instructions, skills et paramètres de l'étape en cours lui sont transmis.
  * Acteur : Usine (système).
  * Déclencheur : Préparation de l'environnement d'une étape agent.
  * Résultat attendu : Un agent producteur ne lit ni les instructions ou skills des agents juges ni les critères qui jugent sa livraison, et ne modifie pas la définition de l'usine.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-036, AC-038.
  * Objectifs produit : GOAL-003.
  * BRD couverts : BRD_BR-003, BRD_BR-006, BRD_FR-037.
* `FR-030` : Skwad doit permettre de déclarer dans le dépôt d'usine des skills, chacune étant un répertoire contenant un fichier `SKILL.md` (nom, description, instructions) et ses ressources, puis de les attacher à une ou plusieurs étapes agent.
  * Acteur : Concepteur d'usine.
  * Déclencheur : Ajout ou modification d'une skill, ou de la liste des skills d'une étape agent.
  * Résultat attendu : Chaque skill attachée à une étape est mise à la disposition de l'agent de cette étape. Les skills suivent les niveaux de FR-015 : Skwad en fournit, l'équipe et le projet en ajoutent ou en remplacent. Les scripts d'une skill ne s'exécutent que dans l'environnement isolé de l'étape (EP-005).
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-037, AC-038, AC-039.
  * Objectifs produit : GOAL-003, GOAL-006.
  * BRD couverts : BRD_FR-011, BRD_FR-061 (skills comme objet d'amélioration).
* `FR-081` : Skwad doit permettre de déclarer, pour chaque étape agent, son rôle (production ou jugement) et son profil d'outils (lecture seule, ou lecture-écriture dans le périmètre d'écriture du projet).
  * Acteur : Concepteur d'usine.
  * Déclencheur : Écriture ou modification d'une étape agent.
  * Résultat attendu : Une étape en lecture seule ne peut modifier aucun fichier ; une tentative est refusée et consignée. Une étape de jugement est toujours en lecture seule (FR-079) : une définition qui lui attribue le profil lecture-écriture est invalide (FR-021). Recherche build-01 (P05).
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-113, AC-114.
  * Objectifs produit : GOAL-003.
  * BRD couverts : BRD_FR-011, BRD_FR-123, BRD_BR-012.
* `FR-082` : Skwad doit permettre de déclarer, pour chaque étape, la structure de son résultat (issue et champs nommés), que les conditions des transitions et les instructions des étapes suivantes peuvent utiliser.
  * Acteur : Concepteur d'usine.
  * Déclencheur : Écriture d'une étape, d'une transition conditionnelle ou d'une instruction qui fait référence à un résultat.
  * Résultat attendu : Une condition de transition ne lit que des champs déclarés ; une référence à un champ non déclaré rend la définition invalide (FR-021). Un résultat non conforme à la structure déclarée met l'étape en échec et ne vaut jamais succès (BRD_BR-009). Recherche build-01 (P07).
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-115, AC-116.
  * Objectifs produit : GOAL-003.
  * BRD couverts : BRD_FR-011, BRD_FR-012, BRD_BR-009.
* `FR-083` : Skwad doit permettre de déclarer des règles d'affectation des modèles s'appliquant à toutes les étapes agent, à un type d'étape, à un groupe d'étapes nommé ou à une étape, la règle la plus spécifique l'emportant sur les autres.
  * Acteur : Concepteur d'usine.
  * Déclencheur : Écriture des règles dans le dépôt d'usine, à n'importe quel niveau de définition (FR-015).
  * Résultat attendu : Changer de modèle pour toutes les revues ou pour un groupe d'étapes se fait en une ligne ; une affectation explicite sur l'étape (FR-018) est la plus spécifique ; la vue de la définition (FR-025) indique pour chaque étape la règle appliquée. Recherche build-01 (P04).
  * Décision : DD-027.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-117, AC-118.
  * Objectifs produit : GOAL-003, GOAL-004.
  * BRD couverts : BRD_FR-071.
* `FR-084` : Skwad doit permettre de déclarer un fragment de processus (groupe d'étapes et de transitions) dans un fichier du dépôt d'usine et de l'importer dans plusieurs processus.
  * Acteur : Concepteur d'usine.
  * Déclencheur : Import d'un fragment par un processus.
  * Résultat attendu : L'import est résolu à l'activation ; modifier le fragment produit une nouvelle version de chaque processus qui l'importe ; un import circulaire ou vers un fragment inexistant rend la définition invalide (FR-021). L'appel d'un processus par un autre relève de la 1.0. Recherche build-01 (P08).
  * Décision : DD-027.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-119, AC-120.
  * Objectifs produit : GOAL-003, GOAL-006.
  * BRD couverts : BRD_FR-011.
* `FR-085` : Skwad doit permettre de déclarer un budget d'IA par étape agent, appliqué en plus des budgets d'exécution, de projet et d'équipe.
  * Acteur : Concepteur d'usine.
  * Déclencheur : Écriture du budget d'une étape dans le dépôt d'usine.
  * Résultat attendu : Lorsque la consommation de l'étape atteint son budget, l'usine n'émet plus de requête pour cette étape et applique le traitement d'un budget atteint (suspension et notification, EP-009). Recherche build-01 (P11).
  * Décision : DD-027.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-121.
  * Objectifs produit : GOAL-004.
  * BRD couverts : BRD_FR-092, BRD_BR-007.
* `FR-086` : Skwad doit permettre de déclarer, pour chaque étape, le traitement de son échec : un nombre borné de nouvelles tentatives, puis une transition vers une étape désignée ou, à défaut, le traitement par défaut du processus.
  * Acteur : Concepteur d'usine.
  * Déclencheur : Échec d'une étape (hors échecs d'environnement des gates, traités par FR-065).
  * Résultat attendu : Aucun traitement ne peut transformer un échec en succès (BRD_BR-009) ; sans déclaration, l'échec suit la boucle de correction (FR-067, FR-068). Recherche build-01 (P12).
  * Décision : DD-027.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-122, AC-123.
  * Objectifs produit : GOAL-003.
  * BRD couverts : BRD_FR-012, BRD_BR-009.

#### Processus de référence

Les processus de référence sont des fichiers de la définition de l'usine fournis au niveau Skwad (FR-015). Ils enchaînent les capacités des épics du flux principal ; chaque étape citée ci-dessous est précisée dans son épic.

* `FR-032` : Skwad doit fournir un processus de référence d'évolution d'une base de code existante, applicable sans personnalisation à un projet .NET ou TypeScript.
  * Acteur : Concepteur d'usine.
  * Déclencheur : Intention d'un projet dont la définition ne sélectionne pas d'autre processus (FR-036).
  * Résultat attendu : Demande de fusion sur une branche dédiée, accompagnée de son dossier de preuves et de sa démonstration. Étapes : clarification et spécification (EP-002) ; dérivation des scénarios de validation par un agent distinct des producteurs ; production ; quality gates ; revue et scénarios exécutés par des agents juges ; boucle de correction ; démonstration et attente de l'intégration continue (EP-007) ; décision humaine (EP-008).
  * Décision : DD-021 ; boucle de correction bornée par défaut à 3 itérations (BRD_FR-034), modifiable au niveau de l'équipe ou du projet.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-041, AC-042.
  * Objectifs produit : GOAL-001, GOAL-003.
  * BRD couverts : BRD_FR-015.
* `FR-033` : Skwad doit fournir un processus de référence de correction d'anomalie qui, avant toute correction, fait écrire par une étape dédiée un test reproduisant l'anomalie, puis vérifie par une commande déterministe que ce test échoue sur la révision d'origine.
  * Acteur : Concepteur d'usine.
  * Déclencheur : Intention pour laquelle la définition sélectionne le processus de correction (FR-036).
  * Résultat attendu : Correction livrée avec le test de reproduction, en échec sur la révision d'origine et en succès sur la révision livrée ; les deux résultats figurent dans le dossier de preuves. Les autres étapes sont celles de FR-032.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-043.
  * Objectifs produit : GOAL-001, GOAL-003.
  * BRD couverts : BRD_FR-016.
* `FR-034` : Si l'étape de correction modifie, désactive ou supprime le test de reproduction écrit par l'étape précédente, alors l'usine doit rejeter la livraison candidate en désignant le test en cause.
  * Acteur : Usine (système).
  * Déclencheur : Analyse des changements de l'étape de correction.
  * Résultat attendu : L'agent qui corrige ne peut pas adapter le test qui prouve la correction.
  * Décision : DD-021 ; applique au test de reproduction le principe de BRD_BR-006.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-044.
  * Objectifs produit : GOAL-003.
  * BRD couverts : BRD_FR-016, BRD_FR-036, BRD_BR-006.
* `FR-035` : Si le processus de correction ne parvient pas, dans la limite de sa boucle, à produire un test qui échoue sur la révision d'origine, alors l'usine doit passer l'intention à l'état « clarification demandée » en publiant sur le canal d'origine ce qui manque pour reproduire l'anomalie, sans produire de correction.
  * Acteur : Usine (système), au bénéfice du porteur d'intention.
  * Déclencheur : Échec de reproduction de l'anomalie.
  * Résultat attendu : Aucune correction livrée sans preuve que l'anomalie existait (BRD_BR-009).
  * Décision : DD-021.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-045.
  * Objectifs produit : GOAL-003.
  * BRD couverts : BRD_FR-016, BRD_FR-005, BRD_BR-009.
* `FR-036` : Skwad doit sélectionner le processus d'une intention selon les règles de sélection déclarées dans la définition de l'usine du projet, fondées au MVP sur les libellés de l'issue GitHub source, et appliquer le processus d'évolution de référence lorsqu'aucune règle ne s'applique.
  * Acteur : Usine (système).
  * Déclencheur : Passage de l'intention à l'état « production démarrée ».
  * Résultat attendu : Processus sélectionné et sa version affichés sur la page de l'intention et dans le message « production démarrée » (FR-006).
  * Décision : DD-021 ; une intention issue de Slack ou de l'interface web reçoit le processus par défaut au MVP.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-046, AC-047.
  * Objectifs produit : GOAL-001.
  * BRD couverts : BRD_FR-015, BRD_FR-016.
* `FR-037` : Skwad doit permettre au concepteur d'usine de consulter et de copier les fichiers des processus de référence, ainsi que leurs instructions et skills, afin de les redéfinir au niveau de l'équipe ou du projet.
  * Acteur : Concepteur d'usine.
  * Déclencheur : Consultation de la configuration ou de la documentation (FR-028).
  * Résultat attendu : Un processus déclaré sous le même nom au niveau de l'équipe ou du projet remplace le processus de référence (FR-015) ; les autres équipes restent sur la version de Skwad.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-048.
  * Objectifs produit : GOAL-003, GOAL-006.
  * BRD couverts : BRD_FR-015, BRD_FR-016.

### EP-004 : Orchestration des exécutions

Statut : rédigé ; arbitrages du sponsor enregistrés dans DD-024. Le MVP couvre BRD_FR-021, BRD_FR-022, BRD_FR-024 et BRD_FR-027 ; la pause (BRD_FR-023), la relance depuis une étape choisie (BRD_FR-025), les consignes de pilotage (BRD_FR-026), l'arrêt pour absence de progrès (BRD_FR-028), les dépendances entre unités (BRD_FR-113) et le refus faute d'entrée (BRD_FR-135) relèvent de la 1.0.

* `FR-046` : Lorsque la production d'une intention démarre, l'usine doit créer une exécution identifiée, rattachée à cette intention, dont chaque changement de statut est horodaté.
  * Acteur : Usine (système).
  * Déclencheur : Intention complète dont les scénarios sont dérivés (EP-002).
  * Résultat attendu : Historique des statuts dans l'ordre chronologique. Aucun événement qui ne se rattache à aucune intention ne crée d'exécution (BRD_BR-014).
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-060, AC-061.
  * Objectifs produit : GOAL-001.
  * BRD couverts : BRD_FR-021, BRD_BR-014.
* `FR-047` : Skwad doit afficher séparément le statut d'une exécution (en attente, en cours, suspendue, arrêtée, en échec, terminée) et le verdict de sa livraison (conforme, non conforme, non vérifiable, ou aucun verdict).
  * Acteur : Usine (système), au bénéfice des membres de l'équipe.
  * Déclencheur : Consultation de l'exécution ou de l'intention.
  * Résultat attendu : Une exécution « terminée » n'est jamais présentée comme conforme si son verdict ne l'est pas (BRD_BR-009).
  * Décision : DD-024 ; le statut « en attente » désigne une exécution placée en file par FR-053 et complète la liste du glossaire du BRD, dont « en pause » et « refusée » arrivent à la 1.0.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-062.
  * Objectifs produit : GOAL-001, GOAL-003.
  * BRD couverts : BRD_FR-021, BRD_BR-009.
* `FR-048` : Skwad doit afficher, pour chaque exécution, une page indiquant son statut, son verdict, le processus et la révision de la définition utilisés, l'étape en cours, et pour chaque étape son type, son statut et sa durée.
  * Acteur : Porteur d'intention, concepteur d'usine, opérateur plateforme.
  * Déclencheur : Consultation de la page de l'exécution, depuis la page de l'intention.
  * Résultat attendu : Page réservée aux membres de l'équipe du projet (BRD_FR-069). La chronologie détaillée des événements relève d'EP-009 (NFR-001).
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-063.
  * Objectifs produit : GOAL-001.
  * BRD couverts : BRD_FR-021, BRD_FR-014.
* `FR-049` : Lorsqu'un opérateur plateforme ou un concepteur d'usine de l'équipe demande la reprise d'une exécution suspendue ou en échec, l'usine doit la reprendre à la première étape non terminée, avec la même version de la définition, sans réexécuter les étapes terminées.
  * Acteur : Opérateur plateforme, concepteur d'usine.
  * Déclencheur : Demande de reprise.
  * Résultat attendu : Exécution de nouveau « en cours ». La reprise d'une exécution en échec ouvre une nouvelle série de boucles de correction, bornée comme la première ; elle est inscrite au journal d'audit.
  * Décision : DD-024.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-064, AC-065.
  * Objectifs produit : GOAL-001.
  * BRD couverts : BRD_FR-022.
* `FR-050` : Si une reprise est demandée pour une exécution arrêtée ou terminée, alors Skwad doit refuser la demande en indiquant que ce statut est définitif.
  * Acteur : Usine (système).
  * Déclencheur : Demande de reprise sur un statut terminal.
  * Résultat attendu : Aucune étape ne redémarre ; le porteur peut relancer la demande, ce qui crée une nouvelle intention liée (FR-012).
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-066.
  * Objectifs produit : GOAL-001.
  * BRD couverts : BRD_FR-022, BRD_FR-024.
* `FR-051` : Lorsque l'instance redémarre, l'usine doit reprendre automatiquement chaque exécution qui était en cours, à la première étape non terminée.
  * Acteur : Usine (système).
  * Déclencheur : Redémarrage de l'instance, prévu ou après une panne.
  * Résultat attendu : Aucune perte d'état ni de décision humaine (NFR-014) ; les effets externes déjà produits ne sont pas rejoués (NFR-015).
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-067.
  * Objectifs produit : GOAL-001.
  * BRD couverts : BRD_FR-022, BRD_NFR-021.
* `FR-052` : Lorsqu'un porteur d'intention, un concepteur d'usine ou un opérateur plateforme de l'équipe arrête une exécution en saisissant un motif, l'usine doit la passer au statut définitif « arrêtée », sans nouvelle requête vers un modèle, et publier l'arrêt et son motif sur le canal d'origine.
  * Acteur : Porteur d'intention, concepteur d'usine, opérateur plateforme.
  * Déclencheur : Demande d'arrêt, depuis la page de l'intention ou de l'exécution.
  * Résultat attendu : Exécution « arrêtée » en 60 s au plus ; intention à l'état terminal « arrêtée » ; arrêt inscrit au journal d'audit ; environnement d'exécution libéré (EP-005). Un arrêt sans motif est refusé.
  * Décision : DD-024.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-068, AC-069.
  * Objectifs produit : GOAL-001, GOAL-004.
  * BRD couverts : BRD_FR-024, BRD_BR-010.
* `FR-053` : L'usine doit exécuter simultanément les exécutions d'un même projet, chacune dans un espace de travail isolé, dans la limite du plafond de concurrence du projet déclaré dans la définition de l'usine, et placer les suivantes en file dans l'ordre d'enregistrement de leur intention.
  * Acteur : Usine (système).
  * Déclencheur : Démarrage de production alors que le plafond est atteint.
  * Résultat attendu : Exécution « en attente » dont la page de l'intention affiche la position dans la file ; démarrage automatique dès qu'une place se libère. Plafond par défaut : 20 (NFR-005).
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-070, AC-071.
  * Objectifs produit : GOAL-001.
  * BRD couverts : BRD_FR-027.
* `FR-054` : L'usine doit appliquer un plafond de concurrence de l'instance, fixé par l'opérateur plateforme, au-delà duquel toute nouvelle exécution est placée en file comme dans FR-053.
  * Acteur : Opérateur plateforme.
  * Déclencheur : Démarrage de production alors que le plafond de l'instance est atteint.
  * Résultat attendu : L'hôte n'est pas saturé au-delà de sa capacité mesurée (RSK-001). Plafond par défaut : 50 (NFR-004).
  * Décision : DD-024 ; plafond d'instance non prévu par le BRD, protégeant NFR-001.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-072.
  * Objectifs produit : GOAL-001.
  * BRD couverts : BRD_FR-027, BRD_NFR-010.

### EP-005 : Isolation des exécutions et secrets

Statut : rédigé ; arbitrages du sponsor enregistrés dans DD-025. Couvre BRD_FR-029, BRD_FR-030 et BRD_FR-128, ainsi que la configuration des secrets et du réseau sortant exigée par les NFR de sécurité (NFR-017 à NFR-020).

* `FR-055` : L'usine doit exécuter chaque étape agent et chaque commande déterministe dans un environnement isolé propre à l'exécution, sans accès au système hôte ni aux autres exécutions, et consigner dans le journal de l'exécution toute tentative d'accès refusée.
  * Acteur : Usine (système).
  * Déclencheur : Démarrage d'une étape.
  * Résultat attendu : Étape exécutée dans l'environnement de son exécution ; tentatives refusées visibles par les membres de l'équipe.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-073, AC-074.
  * Objectifs produit : GOAL-005.
  * BRD couverts : BRD_FR-029, BRD_NFR-027.
* `FR-056` : L'usine doit mettre à la disposition d'une étape uniquement les secrets que la définition de l'usine déclare pour cette étape, et seulement pendant son exécution.
  * Acteur : Usine (système).
  * Déclencheur : Démarrage puis fin d'une étape.
  * Résultat attendu : Secret absent des autres étapes et retiré de l'environnement à la fin de l'étape.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-075, AC-076.
  * Objectifs produit : GOAL-005.
  * BRD couverts : BRD_FR-030.
* `FR-057` : Skwad doit permettre au concepteur d'usine d'enregistrer, pour son équipe ou l'un de ses projets, un secret nommé dont la valeur n'est plus jamais affichée ni exportée après son enregistrement.
  * Acteur : Concepteur d'usine.
  * Déclencheur : Création ou remplacement d'un secret depuis l'interface web ou l'API.
  * Résultat attendu : Secret désigné par son nom dans la définition de l'usine (FR-018, FR-023) ; création, remplacement et suppression inscrits au journal d'audit sans la valeur.
  * Décision : DD-025 ; les valeurs des secrets sont administrées dans Skwad et jamais dans le dépôt d'usine (DD-015).
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-077.
  * Objectifs produit : GOAL-005.
  * BRD couverts : BRD_FR-071 (clés d'accès), BRD_NFR-026, BRD_NFR-041.
* `FR-058` : Si un secret déclaré pour une étape n'existe pas au démarrage de cette étape, alors l'usine doit suspendre l'exécution avant toute requête vers un modèle, en nommant le secret manquant.
  * Acteur : Usine (système).
  * Déclencheur : Démarrage d'une étape dont un secret déclaré est absent.
  * Résultat attendu : Exécution « suspendue », reprise possible après création du secret (FR-049) ; concepteurs d'usine de l'équipe notifiés.
  * Décision : DD-025 ; étend le statut « suspendue » du glossaire du BRD à ce cas.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-078.
  * Objectifs produit : GOAL-004.
  * BRD couverts : BRD_FR-030, BRD_BR-009.
* `FR-059` : Lorsqu'une exécution passe au statut terminée, arrêtée ou en échec, l'usine doit libérer son environnement isolé et révoquer ses accès temporaires en 60 s au plus.
  * Acteur : Usine (système).
  * Déclencheur : Fin d'une exécution, quel qu'en soit le statut.
  * Résultat attendu : Seules les données prévues par la politique de conservation subsistent (NFR-012) ; les environnements orphelins après une panne relèvent de NFR-016.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-079, AC-080.
  * Objectifs produit : GOAL-004.
  * BRD couverts : BRD_FR-128.
* `FR-060` : Lorsqu'une exécution passe au statut suspendue, l'usine doit libérer son environnement isolé et recréer, à la reprise, un environnement à partir de l'état enregistré à la fin de la dernière étape terminée.
  * Acteur : Usine (système).
  * Déclencheur : Suspension, puis reprise (FR-049).
  * Résultat attendu : Une exécution suspendue pendant plusieurs jours n'occupe aucune ressource de calcul ; la reprise produit le même résultat que sans suspension.
  * Décision : DD-025.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-081.
  * Objectifs produit : GOAL-004.
  * BRD couverts : BRD_FR-128, BRD_FR-022.
* `FR-061` : Skwad doit permettre de déclarer dans la définition de l'usine, par équipe ou par projet, les destinations réseau joignables par les exécutions, toute autre destination étant refusée et la tentative consignée dans le journal de l'exécution.
  * Acteur : Concepteur d'usine.
  * Déclencheur : Écriture de la liste des destinations dans le dépôt d'usine.
  * Résultat attendu : Les valeurs fournies par Skwad déclarent les fournisseurs de modèles configurés et les registres de paquets .NET et TypeScript ; l'équipe ou le projet complète ou restreint cette liste (FR-015).
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-082.
  * Objectifs produit : GOAL-005.
  * BRD couverts : BRD_NFR-042.
* `FR-062` : L'usine doit effectuer elle-même, hors des environnements d'agents, toute écriture vers la forge (envoi de commits, demandes de fusion, commentaires) et toute publication sur les canaux.
  * Acteur : Usine (système).
  * Déclencheur : Écriture ou publication demandée par une étape.
  * Résultat attendu : Aucun environnement d'agent ne contient d'identifiant d'écriture sur la forge ou sur les canaux ; chaque écriture est attribuée à l'exécution et à l'étape qui l'ont demandée.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-083.
  * Objectifs produit : GOAL-002, GOAL-005.
  * BRD couverts : BRD_NFR-043, BRD_BR-010.

### EP-006 : Validation automatisée et dossier de preuves

Statut : rédigé ; arbitrages du sponsor enregistrés dans DD-026 et DD-027. Couvre les 16 exigences MUST du BRD de l'épic. Ordre de la validation dans les processus de référence : quality gates, puis scénarios de validation, puis revue indépendante (BRD_FR-035) ; la ratification des décisions d'architecture intervient pendant la production.

* `FR-063` : L'usine doit exécuter sur chaque livraison candidate tous les quality gates obligatoires du profil de qualité de chaque écosystème présent dans le changement (.NET, TypeScript), ainsi que les gates ajoutés par la définition de l'usine.
  * Acteur : Usine (système).
  * Déclencheur : Livraison candidate produite.
  * Résultat attendu : Verdict de chaque gate enregistré ; livraison non conforme renvoyée en correction (FR-067). Seuils : NFR-007, NFR-008 ; analyse de sécurité NFR-011 à la 1.0.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-084, AC-085.
  * Objectifs produit : GOAL-003.
  * BRD couverts : BRD_FR-031, BRD_BR-005.
* `FR-064` : L'usine doit classer chaque échec de gate comme introduit par le changement, hérité ou dû à l'environnement, en comparant le résultat avec celui du même gate sur la révision d'origine, et consigner ce classement dans le dossier de preuves.
  * Acteur : Usine (système).
  * Déclencheur : Échec d'un gate.
  * Résultat attendu : Seuls les échecs introduits et les résultats non vérifiables bloquent la livraison (BRD_BR-005). Le résultat des gates sur une révision d'origine est réutilisé par les exécutions suivantes du projet partant de cette révision.
  * Décision : DD-027 ; réutilisation de la référence pour tenir NFR-003.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-086, AC-087, AC-088.
  * Objectifs produit : GOAL-003.
  * BRD couverts : BRD_FR-040, BRD_BR-005.
* `FR-065` : Lorsqu'un échec de gate est classé dû à l'environnement, l'usine doit exécuter de nouveau ce gate, sans consommer de boucle de correction et dans la limite des nouvelles tentatives de NFR-015, puis déclarer le résultat non vérifiable si l'échec persiste.
  * Acteur : Usine (système).
  * Déclencheur : Échec classé dû à l'environnement.
  * Résultat attendu : Un résultat non vérifiable empêche la proposition à la validation humaine ; il ne vaut jamais conforme.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-089, AC-090.
  * Objectifs produit : GOAL-003.
  * BRD couverts : BRD_FR-085, BRD_BR-005.
* `FR-066` : L'usine doit exécuter les scénarios de validation contre la livraison candidate au moyen d'étapes agent ou de commandes n'ayant pas participé à sa production, et identifier ces exécutants dans le dossier de preuves.
  * Acteur : Usine (système).
  * Déclencheur : Quality gates réussis.
  * Résultat attendu : Résultat de chaque scénario enregistré ; scénarios toujours inaccessibles aux agents producteurs (FR-044).
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-091, AC-092.
  * Objectifs produit : GOAL-003.
  * BRD couverts : BRD_FR-033, BRD_BR-003.
* `FR-067` : Lorsqu'un gate, un scénario ou la revue échoue, l'usine doit renvoyer la livraison candidate en correction en transmettant à l'étape productrice les constats, et pour un scénario le critère d'acceptation concerné avec le comportement attendu et le comportement observé, sans le contenu du scénario.
  * Acteur : Usine (système).
  * Déclencheur : Échec d'un gate introduit par le changement, d'un scénario ou d'un constat de revue bloquant.
  * Résultat attendu : L'agent producteur sait quoi corriger sans pouvoir adapter son travail au scénario qui le juge (BRD_BR-003). Chaque renvoi consomme une boucle de correction.
  * Décision : DD-026.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-093, AC-096.
  * Objectifs produit : GOAL-003.
  * BRD couverts : BRD_FR-034, BRD_BR-003.
* `FR-068` : Si un échec bloquant persiste à l'issue de la dernière boucle de correction autorisée, alors l'usine doit déclarer l'exécution en échec avec la liste des constats ouverts, sans marquer de demande de fusion comme prête.
  * Acteur : Usine (système).
  * Déclencheur : Borne des boucles de correction atteinte (3 par défaut, DD-021).
  * Résultat attendu : Échec véridique publié sur le canal d'origine (FR-008) ; reprise possible selon FR-049.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-094, AC-095.
  * Objectifs produit : GOAL-003.
  * BRD couverts : BRD_FR-034, BRD_BR-009.
* `FR-069` : L'usine doit soumettre chaque livraison candidate de code à une revue par des agents distincts de ceux qui l'ont produite, couvrant au minimum l'intégrité des tests, les frontières d'architecture et la lisibilité métier, et bloquer la livraison tant qu'un constat de sévérité moyenne ou supérieure reste ouvert.
  * Acteur : Usine (système).
  * Déclencheur : Gates et scénarios réussis.
  * Résultat attendu : Conclusion par axe dans le dossier de preuves, avec l'échelle de sévérité du glossaire du BRD. La définition de l'usine peut ajouter des axes de revue mais pas retirer les trois axes obligatoires (FR-022).
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-097, AC-098.
  * Objectifs produit : GOAL-003.
  * BRD couverts : BRD_FR-035, BRD_BR-001.
* `FR-070` : Si une livraison candidate supprime, désactive ou affaiblit un test existant alors que la spécification ne le demande pas explicitement, alors l'usine doit la rejeter en désignant le test concerné.
  * Acteur : Usine (système).
  * Déclencheur : Analyse des changements d'une livraison candidate.
  * Résultat attendu : Une demande explicite est un critère de la spécification relié à un passage de l'intention (FR-042) qui désigne le test ou le comportement à retirer.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-099, AC-100.
  * Objectifs produit : GOAL-003.
  * BRD couverts : BRD_FR-036, BRD_BR-006.
* `FR-071` : Si une livraison candidate modifie un fichier hors du périmètre d'écriture du projet, alors l'usine doit la rejeter en désignant le fichier, le périmètre excluant toujours les définitions de pipeline, les fichiers de secrets et les scénarios de validation, plus les exclusions déclarées dans la définition de l'usine.
  * Acteur : Usine (système).
  * Déclencheur : Analyse des changements d'une livraison candidate.
  * Résultat attendu : Une exclusion par défaut ne peut être levée que par un critère de la spécification relié à l'intention qui désigne explicitement le fichier (BRD_BR-006) ; la définition de l'usine ne peut pas retirer ces exclusions.
  * Décision : DD-027.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-101.
  * Objectifs produit : GOAL-003.
  * BRD couverts : BRD_FR-037, BRD_BR-003, BRD_BR-006.
* `FR-072` : L'usine doit produire pour chaque livraison candidate un dossier de preuves reliant chaque critère d'acceptation à ses scénarios, aux tests exécutés, aux résultats des gates, à la révision Git et à un verdict conforme, non conforme ou non vérifiable.
  * Acteur : Usine (système).
  * Déclencheur : Fin de la validation automatisée.
  * Résultat attendu : Dossier consultable depuis les pages de l'intention et de l'exécution, et téléchargeable en une archive par les membres de l'équipe.
  * Décision : DD-026.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-102.
  * Objectifs produit : GOAL-003.
  * BRD couverts : BRD_FR-038, BRD_BR-005.
* `FR-073` : Si une pièce attendue du dossier de preuves manque, alors l'usine doit déclarer la livraison non vérifiable et ne pas la proposer à la validation humaine.
  * Acteur : Usine (système).
  * Déclencheur : Contrôle déterministe de complétude du dossier, avant toute proposition.
  * Résultat attendu : La pièce manquante est désignée sur la page de l'exécution.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-103.
  * Objectifs produit : GOAL-003.
  * BRD couverts : BRD_NFR-004, BRD_BR-005.
* `FR-074` : Lorsqu'une étape productrice propose une décision d'architecture significative (glossaire du BRD), l'usine doit la faire ratifier ou refuser par un agent relecteur distinct de l'agent producteur, sans ratification humaine.
  * Acteur : Usine (système).
  * Déclencheur : Décision d'architecture significative proposée pendant la production.
  * Résultat attendu : Une décision refusée renvoie la livraison en correction avec le motif du refus et consomme une boucle de correction.
  * Décision : DD-026.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-104.
  * Objectifs produit : GOAL-003.
  * BRD couverts : BRD_FR-083, BRD_BR-001.
* `FR-075` : L'usine doit consigner dans le dossier de preuves chaque décision d'architecture significative ratifiée, avec son contexte, ses alternatives, ses conséquences et l'identité de l'agent ratificateur.
  * Acteur : Usine (système).
  * Déclencheur : Ratification (FR-074).
  * Résultat attendu : Décision consultable par le porteur avec la livraison.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-105.
  * Objectifs produit : GOAL-003.
  * BRD couverts : BRD_FR-100.
* `FR-076` : Lorsqu'une vulnérabilité héritée de score CVSS supérieur ou égal à 7,0 est détectée sur une livraison candidate, l'usine doit créer dans le même projet une intention de correction, une seule fois par vulnérabilité tant que cette intention est active.
  * Acteur : Usine (système).
  * Déclencheur : Vulnérabilité classée héritée (FR-064).
  * Résultat attendu : Intention soumise au circuit habituel, dont la validation humaine (BRD_BR-002) ; son canal d'origine est sa page dans l'interface web.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-106.
  * Objectifs produit : GOAL-003.
  * BRD couverts : BRD_FR-084, BRD_BR-014.
* `FR-077` : L'usine doit désigner comme porteur de chaque intention de correction créée automatiquement le concepteur d'usine désigné pour le projet dans la définition de l'usine, ou à défaut les concepteurs d'usine de l'équipe.
  * Acteur : Usine (système).
  * Déclencheur : Création d'une intention de correction (FR-076).
  * Résultat attendu : Porteur notifié ; il valide ou rejette comme tout porteur.
  * Décision : DD-027.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-107.
  * Objectifs produit : GOAL-003.
  * BRD couverts : BRD_FR-101, BRD_BR-010.
* `FR-078` : L'usine doit relier chaque intention de correction créée automatiquement à la livraison sur laquelle la vulnérabilité a été détectée.
  * Acteur : Usine (système).
  * Déclencheur : Création d'une intention de correction.
  * Résultat attendu : Lien consultable dans les deux sens.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-108.
  * Objectifs produit : GOAL-003.
  * BRD couverts : BRD_FR-102.
* `FR-079` : L'usine doit exécuter les agents de revue, de validation et de ratification sans droit d'écriture sur la livraison candidate qu'ils jugent.
  * Acteur : Usine (système).
  * Déclencheur : Démarrage d'une étape de jugement.
  * Résultat attendu : Toute écriture depuis l'environnement d'un agent juge est refusée et consignée.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-109.
  * Objectifs produit : GOAL-003.
  * BRD couverts : BRD_FR-123, BRD_BR-012.
* `FR-080` : Si la révision de la livraison candidate diffère entre le début et la fin d'un jugement, alors l'usine doit invalider le verdict, consigner la modification au journal d'audit et reprendre le jugement sur la révision courante.
  * Acteur : Usine (système).
  * Déclencheur : Fin d'une revue, d'une validation ou d'une ratification.
  * Résultat attendu : Aucun verdict ne porte sur une révision autre que celle jugée (BRD_BR-012).
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-110, AC-111.
  * Objectifs produit : GOAL-003.
  * BRD couverts : BRD_FR-124, BRD_BR-012.

### EP-007 : Livraison, démonstration et intégrité de la fusion

Statut : rédigé ; propositions soumises au sponsor (questions 13.a à 13.t).

EP-007 couvre les 15 exigences MUST du BRD de l'épic : la demande de fusion (ouverte en brouillon dès la production, passée prête en fin de processus), l'environnement de démonstration, l'attente et le classement de l'intégration continue de l'équipe, puis l'intégrité de la fusion (seule la révision validée et acceptée est fusionnée, BRD_BR-013). EP-007 commence au verdict de la validation automatisée (EP-006) et consomme la décision humaine enregistrée par EP-008 ;
toute écriture vers la forge est faite par l'usine hors des environnements d'agents (FR-062), les liens de démonstration et de preuves sont publiés sur le canal d'origine par FR-007, et les échecs de l'intégration continue de l'équipe réutilisent FR-064, FR-065, FR-067 et FR-068.

### Demande de fusion

* `FR-087` : Lorsque l'usine pousse le premier commit d'une exécution de code, l'usine doit le pousser sur une branche dédiée à l'intention dans le dépôt de l'équipe et ouvrir une demande de fusion en brouillon de cette branche vers la branche cible du projet.
  * Acteur : Usine (système).
  * Déclencheur : Premier commit produit par une étape agent de l'exécution.
  * Résultat attendu : Demande de fusion en brouillon visible par l'équipe dès le début de la production ; commits suivants poussés sur la même branche ; toutes les écritures sont faites par l'usine hors des environnements d'agents (FR-062). La demande n'est jamais prête tant que la livraison n'est pas prête à valider (FR-089).
  * Proposition : branche nommée `skwad/<identifiant de l'intention>-<résumé court>`, préfixe modifiable par projet (question 13.a) ; ouverture au premier commit poussé, la forge exigeant au moins un commit d'écart avec la branche cible (question 13.b).
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-124, AC-125.
  * Objectifs produit : GOAL-001, GOAL-002.
  * BRD couverts : BRD_FR-042, BRD_NFR-043.
* `FR-088` : L'usine doit maintenir dans la description de la demande de fusion le lien de la page de l'intention et, dès qu'il existe, le lien du dossier de preuves de la révision courante.
  * Acteur : Usine (système).
  * Déclencheur : Ouverture de la demande de fusion ; production d'un dossier de preuves (FR-072) pour une nouvelle révision.
  * Résultat attendu : Un relecteur de la forge accède à l'intention et aux preuves de la révision qu'il consulte ; un lien vers le dossier d'une révision antérieure est remplacé.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-126.
  * Objectifs produit : GOAL-003.
  * BRD couverts : BRD_FR-042.
* `FR-089` : Lorsqu'une livraison remplit toutes les conditions de l'état « livraison prête à valider » (FR-093), l'usine doit passer sa demande de fusion de l'état brouillon à l'état prête.
  * Acteur : Usine (système).
  * Déclencheur : Dernière condition de FR-093 remplie.
  * Résultat attendu : Demande de fusion prête (non brouillon) sur la branche dédiée, dont la description contient le lien du dossier de preuves ; une exécution déclarée en échec ne marque jamais sa demande prête (FR-068).
  * Proposition : passage à prête juste avant la sollicitation humaine ; un paramètre de projet permet de la passer prête dès le verdict conforme de la validation automatisée lorsque l'intégration continue de l'équipe ignore les demandes en brouillon (question 13.c).
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-127, AC-128.
  * Objectifs produit : GOAL-001, GOAL-003.
  * BRD couverts : BRD_FR-042, BRD_BR-005.
* `FR-090` : Lorsque l'usine pousse une nouvelle révision sur une demande de fusion prête, l'usine doit repasser cette demande en brouillon jusqu'à ce que la nouvelle révision soit prête à valider.
  * Acteur : Usine (système).
  * Déclencheur : Nouvelle révision produite après le passage à prête, notamment par FR-111.
  * Résultat attendu : Une demande prête désigne toujours une révision prête à valider ; la nouvelle révision repasse par FR-112.
  * Proposition : retour en brouillon dans les deux modes de fusion (question 13.d).
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-129.
  * Objectifs produit : GOAL-003.
  * BRD couverts : BRD_FR-042, BRD_BR-013.
* `FR-091` : Lorsqu'une exécution passe au statut définitif « arrêtée », l'usine doit fermer sa demande de fusion sans la fusionner, en y publiant le motif de l'arrêt.
  * Acteur : Usine (système).
  * Déclencheur : Arrêt d'une exécution (FR-052).
  * Résultat attendu : Aucune demande ouverte ne subsiste pour une exécution arrêtée ; le sort de la demande après un rejet suit la décision enregistrée par EP-008.
  * Proposition : branche dédiée conservée après la fermeture (question 13.e).
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-130.
  * Objectifs produit : GOAL-003.
  * BRD couverts : BRD_FR-042, BRD_BR-009.
* `FR-092` : Lorsqu'une exécution est déclarée en échec, l'usine doit laisser sa demande de fusion ouverte en brouillon et y publier le motif de l'échec avec le lien de la page de l'intention.
  * Acteur : Usine (système).
  * Déclencheur : Exécution déclarée en échec (FR-068, FR-111).
  * Résultat attendu : État véridique sur la forge (BRD_BR-009) ; la reprise (FR-049) poursuit sur la même demande.
  * Proposition : demande laissée ouverte tant qu'une reprise est possible (question 13.e).
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-128, AC-131.
  * Objectifs produit : GOAL-003.
  * BRD couverts : BRD_FR-042, BRD_BR-009.
* `FR-093` : L'usine doit passer une intention à l'état « livraison prête à valider » seulement lorsque le verdict de la validation automatisée de la révision livrée est conforme avec un dossier de preuves complet (FR-072, FR-073), que les vérifications d'intégration continue de l'équipe sont conclues sans échec bloquant (FR-102), que tous les scénarios de validation ont réussi sur la démonstration de cette révision (FR-099), et que la branche cible n'a pas évolué depuis cette validation.
  * Acteur : Usine (système).
  * Déclencheur : Dernière de ces conditions remplie.
  * Résultat attendu : Le lien de la démonstration et celui du dossier de preuves sont transmis pour le message de FR-006 et FR-007 ; la sollicitation de la décision relève d'EP-008.
  * Proposition : dès le verdict conforme, déploiement de la démonstration et attente de l'intégration continue de l'équipe menés en parallèle (question 13.c).
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-132, AC-133.
  * Objectifs produit : GOAL-001, GOAL-003.
  * BRD couverts : BRD_FR-087, BRD_FR-106, BRD_BR-005, BRD_BR-013.

### Démonstration

* `FR-094` : Lorsque la validation automatisée d'une livraison de code rend un verdict conforme, l'usine doit déployer la révision livrée dans un environnement de démonstration dédié à cette livraison et identifié par cette révision.
  * Acteur : Usine (système).
  * Déclencheur : Verdict conforme de la validation automatisée (EP-006).
  * Résultat attendu : Démonstration disponible dans le délai de NFR-003 ; la page de l'intention affiche son lien et la révision exposée ; aucune sollicitation humaine n'a lieu sans démonstration (BRD_BR-002).
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-134, AC-135.
  * Objectifs produit : GOAL-001, GOAL-003.
  * BRD couverts : BRD_FR-043, BRD_NFR-011, BRD_BR-002.
* `FR-095` : L'usine doit provisionner l'environnement de démonstration d'une livraison sur l'infrastructure de démonstration déclarée pour le projet dans la définition de l'usine et, à défaut, dans un conteneur de l'hôte Skwad.
  * Acteur : Usine (système).
  * Déclencheur : Déploiement d'une démonstration (FR-094).
  * Résultat attendu : Démonstration provisionnée sur l'infrastructure prévue ; au MVP, l'hôte Skwad utilise son moteur de conteneurs (CON-002), Kubernetes venant à la 1.0 (NFR-025).
  * Décision : BRD_DD-026 ; CON-002.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-136, AC-137.
  * Objectifs produit : GOAL-003.
  * BRD couverts : BRD_FR-086.
* `FR-096` : Skwad doit permettre au concepteur d'usine de déclarer, par projet dans la définition de l'usine, la manière de construire et de démarrer la démonstration et, le cas échéant, l'infrastructure de démonstration de l'équipe.
  * Acteur : Concepteur d'usine.
  * Déclencheur : Écriture de la déclaration dans le dépôt d'usine (DD-015, DD-016).
  * Résultat attendu : Pour l'hôte Skwad, une définition de conteneur du dépôt du projet, le port exposé et les données d'amorçage ; pour une infrastructure déclarée, les commandes de déploiement et de destruction exécutées par l'usine avec les secrets déclarés (FR-056). Aucun secret de production n'est requis.
  * Proposition : la validation de la définition (FR-027) refuse un projet de code sans déclaration de démonstration (question 13.f).
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-138.
  * Objectifs produit : GOAL-003.
  * BRD couverts : BRD_FR-086, BRD_FR-043.
* `FR-097` : Skwad doit réserver l'accès à une démonstration provisionnée sur l'hôte Skwad au porteur de l'intention, à ses délégués désignés (EP-008) et aux membres habilités du projet, authentifiés par Skwad.
  * Acteur : Skwad (système).
  * Déclencheur : Requête vers une démonstration de l'hôte Skwad.
  * Résultat attendu : Toute autre requête est refusée ; le lien publié par FR-007 mène à la page d'authentification de Skwad pour un utilisateur non connecté.
  * Proposition : accès par un mandataire de Skwad qui vérifie la session et l'appartenance au projet, sans lien signé (question 13.g).
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-139, AC-140.
  * Objectifs produit : GOAL-003.
  * BRD couverts : BRD_NFR-050.
* `FR-098` : Là où la démonstration est provisionnée sur l'infrastructure déclarée par l'équipe, l'usine doit en publier l'accès sous la forme d'un lien nominatif ou d'un lien signé de durée limitée, révoqué à la destruction de la démonstration.
  * Acteur : Usine (système).
  * Déclencheur : Démonstration disponible sur l'infrastructure de l'équipe.
  * Résultat attendu : Aucun lien ne reste utilisable après la destruction ; la durée d'un lien signé ne dépasse pas la durée de vie de la démonstration.
  * Proposition : passage par le même mandataire authentifié que FR-097 lorsque l'infrastructure est joignable depuis l'hôte Skwad ; sinon lien signé fourni par la commande de déploiement de l'équipe (question 13.g).
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-141.
  * Objectifs produit : GOAL-003.
  * BRD couverts : BRD_NFR-053.
* `FR-099` : L'usine doit rejouer les scénarios de validation sur l'environnement de démonstration d'une livraison de code et ne la proposer à la validation humaine que si tous ces scénarios y réussissent.
  * Acteur : Usine (système).
  * Déclencheur : Démonstration disponible.
  * Résultat attendu : Scénarios exécutés par des exécutants n'ayant pas produit la livraison (FR-066), résultats ajoutés au dossier de preuves ; un échec renvoie la livraison en correction (FR-067) ; un échec de déploiement dû à l'environnement suit FR-065.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-142, AC-143.
  * Objectifs produit : GOAL-003.
  * BRD couverts : BRD_FR-087, BRD_BR-005.
* `FR-100` : L'usine doit détruire l'environnement de démonstration d'une livraison et révoquer ses liens dès que la décision du porteur est enregistrée (EP-008), qu'une démonstration d'une révision plus récente de la même livraison la remplace, que l'exécution est arrêtée, ou au plus tard 7 jours après sa mise à disposition.
  * Acteur : Usine (système).
  * Déclencheur : Première de ces échéances atteinte.
  * Résultat attendu : Ressources de l'hôte ou de l'infrastructure libérées dans le délai de NFR-027 ; destruction consignée dans l'historique de l'intention.
  * Décision : BRD_DD-026.
  * Proposition : 7 jours fixes au MVP, réductibles par projet (question 13.h).
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-144, AC-145, AC-146.
  * Objectifs produit : GOAL-003.
  * BRD couverts : BRD_NFR-012.
* `FR-101` : L'usine doit appliquer un plafond de démonstrations actives sur l'hôte Skwad, fixé par l'opérateur plateforme, au-delà duquel tout nouveau déploiement est placé en file avec l'attente affichée dans la chronologie.
  * Acteur : Opérateur plateforme.
  * Déclencheur : Déploiement d'une démonstration alors que le plafond est atteint.
  * Résultat attendu : Les démonstrations, actives jusqu'à 7 jours, ne saturent pas l'hôte au détriment des exécutions (RSK-001).
  * Proposition : 20 démonstrations actives par défaut ; l'attente en file est exclue de la mesure de NFR-003 et affichée (question 13.i).
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-147.
  * Objectifs produit : GOAL-001.
  * BRD couverts : BRD_NFR-011.

### Intégration continue de l'équipe

* `FR-102` : L'usine doit attendre la conclusion des vérifications d'intégration continue exécutées par l'équipe sur la révision livrée de la demande de fusion avant de proposer la livraison à la validation humaine, en affichant l'attente dans la chronologie.
  * Acteur : Usine (système).
  * Déclencheur : Révision livrée poussée sur la demande de fusion.
  * Résultat attendu : Aucune proposition tant qu'une vérification est en cours ; un échec bloquant est traité par FR-105.
  * Décision : DD-013.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-148.
  * Objectifs produit : GOAL-003.
  * BRD couverts : BRD_FR-106, BRD_BR-013.
* `FR-103` : Si aucune vérification d'intégration continue de l'équipe ne porte sur la révision livrée, alors l'usine doit lever l'attente de FR-102 et signaler cette absence dans le dossier de preuves.
  * Acteur : Usine (système).
  * Déclencheur : Absence constatée de vérification de l'équipe.
  * Résultat attendu : La proposition à la validation a lieu ; le porteur voit l'absence dans le dossier.
  * Proposition : absence constatée lorsque la protection de la branche cible n'exige aucune vérification et qu'aucune vérification n'est signalée dans les 10 min suivant l'envoi de la révision (question 13.j).
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-149.
  * Objectifs produit : GOAL-003.
  * BRD couverts : BRD_FR-106.
* `FR-104` : Si des vérifications d'intégration continue de l'équipe sont encore en cours au terme du délai d'attente du projet, alors l'usine doit signaler au concepteur d'usine la livraison concernée, sans la proposer à la validation humaine.
  * Acteur : Usine (système).
  * Déclencheur : Expiration du délai d'attente, 30 min par défaut, modifiable par projet dans la définition de l'usine.
  * Résultat attendu : Signalement nommant la livraison et les vérifications en attente ; le délai ne s'applique pas aux étapes agent (BRD_FR-028, BRD_FR-085).
  * Décision : DD-013.
  * Proposition : l'attente se poursuit après le signalement, l'arrêt restant une action explicite (FR-052) ; aucun environnement d'agent n'est occupé pendant l'attente (question 13.k).
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-150, AC-151, AC-152, AC-153.
  * Objectifs produit : GOAL-001, GOAL-003.
  * BRD couverts : BRD_FR-106, BRD_BR-005.
* `FR-105` : L'usine doit classer chaque échec d'une vérification d'intégration continue de l'équipe comme introduit, hérité ou dû à l'environnement selon FR-064, en le comparant au résultat de la même vérification sur la révision d'origine lorsque l'équipe l'expose, et à défaut le classer introduit.
  * Acteur : Usine (système).
  * Déclencheur : Échec d'une vérification de l'équipe sur la demande de fusion.
  * Résultat attendu : Échec introduit renvoyé en correction (FR-067) dans la limite des boucles (FR-032), puis FR-068 ; échec hérité consigné au dossier de preuves sans bloquer (DD-021) ; échec dû à l'environnement traité par FR-106.
  * Proposition : une vérification terminée sans verdict (annulée, expirée, erreur de l'exécuteur) est classée due à l'environnement (question 13.l).
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-154, AC-155, AC-156.
  * Objectifs produit : GOAL-003.
  * BRD couverts : BRD_FR-107, BRD_BR-005.
* `FR-106` : Lorsqu'un échec d'une vérification de l'équipe est classé dû à l'environnement, l'usine doit demander à la forge de réexécuter cette vérification, sans consommer de boucle de correction et dans la limite des nouvelles tentatives de NFR-015, puis déclarer le résultat non vérifiable si l'échec persiste.
  * Acteur : Usine (système).
  * Déclencheur : Échec classé dû à l'environnement (FR-105).
  * Résultat attendu : Comportement aligné sur FR-065 ; un résultat non vérifiable empêche la proposition à la validation humaine.
  * Proposition : si la forge ne permet pas la réexécution, le résultat est déclaré non vérifiable immédiatement (question 13.l).
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-157.
  * Objectifs produit : GOAL-003.
  * BRD couverts : BRD_FR-107, BRD_BR-005.

### Fusion et intégrité de la révision

* `FR-107` : Skwad doit permettre au concepteur d'usine de choisir, par projet dans la définition de l'usine, le mode de fusion des livraisons acceptées : fusion par l'usine, appliquée par défaut, ou fusion par l'équipe.
  * Acteur : Concepteur d'usine.
  * Déclencheur : Écriture du mode dans le dépôt d'usine (DD-015, DD-016).
  * Résultat attendu : Mode appliqué aux livraisons suivantes du projet ; fusion par l'usine décrite par FR-109, fusion par l'équipe par FR-115 à FR-120. En mode équipe, une livraison acceptée passe à « acceptée, en attente de fusion par l'équipe » sans fusion par l'usine.
  * Décision : BRD_DD-022.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-158, AC-159.
  * Objectifs produit : GOAL-001.
  * BRD couverts : BRD_FR-044, BRD_BR-002.
* `FR-108` : Là où le projet est en mode fusion par l'usine, l'usine doit fusionner selon la méthode de fusion déclarée pour le projet, de sorte que l'arborescence intégrée à la branche cible soit identique à celle de la révision acceptée.
  * Acteur : Usine (système).
  * Déclencheur : Fusion par l'usine (FR-109).
  * Résultat attendu : Méthode et révision fusionnée consignées dans le dossier de preuves ; une méthode refusée par le dépôt est signalée par FR-114.
  * Proposition : méthode modifiable par projet parmi celles autorisées par le dépôt, commit de fusion par défaut, qui conserve tels quels la révision acceptée et les commits des agents (question 13.m).
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-160.
  * Objectifs produit : GOAL-002, GOAL-003.
  * BRD couverts : BRD_FR-088, BRD_BR-013.
* `FR-109` : Là où le projet est en mode fusion par l'usine, lorsque l'acceptation du porteur est enregistrée (EP-008), l'usine doit fusionner la demande de fusion de la livraison dans la branche cible, sous réserve des contrôles de FR-110.
  * Acteur : Usine (système).
  * Déclencheur : Décision d'acceptation enregistrée.
  * Résultat attendu : Demande fusionnée, ce qui déclenche le pipeline de déploiement de l'équipe sans modification de celui-ci ; fusion consignée dans l'historique de l'intention avec la révision fusionnée.
  * Décision : BRD_DD-022.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-161.
  * Objectifs produit : GOAL-001.
  * BRD couverts : BRD_FR-088, BRD_BR-002.
* `FR-110` : Avant de fusionner une livraison acceptée, l'usine doit vérifier que la révision de la demande de fusion est celle qu'a acceptée le porteur et que la branche cible n'a pas évolué depuis la validation automatisée de cette révision.
  * Acteur : Usine (système).
  * Déclencheur : Fusion demandée par FR-109.
  * Résultat attendu : Fusion seulement si les deux conditions sont remplies ; sinon aucune fusion, acceptation invalidée (FR-113) et mise à jour par FR-111.
  * Proposition : demande de fusion adressée à la forge en exigeant la révision acceptée comme tête de branche, afin qu'un envoi concurrent fasse échouer la fusion (voir le risque proposé sur la fenêtre résiduelle).
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-162, AC-163.
  * Objectifs produit : GOAL-003.
  * BRD couverts : BRD_FR-108, BRD_BR-002, BRD_BR-013.
* `FR-111` : Lorsque la branche cible a évolué depuis la validation automatisée d'une livraison prête à valider ou acceptée, l'usine doit intégrer cette évolution à la branche dédiée sans intervention humaine sur le code, en résolvant les conflits éventuels par une étape agent.
  * Acteur : Usine (système).
  * Déclencheur : Évolution de la branche cible constatée avant la fusion, dans l'un ou l'autre mode.
  * Résultat attendu : Nouvelle révision intégrant l'évolution, soumise à FR-112 ; un conflit non résolu à la borne des boucles de correction mène à l'échec de l'exécution avec le conflit parmi les constats ouverts (FR-068).
  * Proposition : intégration par fusion de la branche cible dans la branche dédiée, sans réécriture d'historique (question 13.n) ; dès que l'évolution est constatée (question 13.o) ; une intégration sans conflit ne consomme aucune boucle et chaque intégration ouvre une nouvelle série de boucles (question 13.p).
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-164, AC-165.
  * Objectifs produit : GOAL-001, GOAL-002.
  * BRD couverts : BRD_FR-109, BRD_BR-001, BRD_BR-013.
* `FR-112` : L'usine doit soumettre toute révision produite par FR-111 au cycle complet de vérification (quality gates, revue, intégration continue de l'équipe, démonstration et scénarios rejoués) avant toute nouvelle proposition à la validation humaine.
  * Acteur : Usine (système).
  * Déclencheur : Nouvelle révision produite par FR-111.
  * Résultat attendu : FR-063, FR-069, FR-102, FR-094 et FR-099 s'appliquent à la nouvelle révision ; l'ancienne démonstration est détruite (FR-100).
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-166.
  * Objectifs produit : GOAL-003.
  * BRD couverts : BRD_FR-136, BRD_BR-013.
* `FR-113` : Lorsque la révision fusionnable d'une livraison diffère de la révision acceptée par le porteur, ou que sa branche cible diffère de son état lors de la validation automatisée, l'usine doit marquer l'acceptation invalidée, l'inscrire au journal d'audit et faire solliciter une nouvelle décision sur la révision courante (EP-008).
  * Acteur : Usine (système) ; porteur d'intention.
  * Déclencheur : Nouvelle révision (FR-111) ou évolution de la branche cible après acceptation.
  * Résultat attendu : Seule une acceptation portant sur la révision courante, validée sur l'état courant de la branche cible, permet la fusion ; l'acceptation invalidée reste visible dans l'historique de l'intention.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-167.
  * Objectifs produit : GOAL-003.
  * BRD couverts : BRD_FR-136, BRD_BR-013.
* `FR-114` : Si la forge refuse la fusion d'une livraison acceptée, alors l'usine doit laisser la livraison à l'état « acceptée », publier le motif du refus sur la page de l'intention et le signaler au concepteur d'usine.
  * Acteur : Usine (système).
  * Déclencheur : Refus de la forge (protection de branche, méthode non autorisée, tête de branche modifiée).
  * Résultat attendu : L'intention n'est jamais présentée comme fusionnée ni mise en production à tort (BRD_BR-009) ; une tête de branche modifiée relève de FR-110.
  * Proposition : nouvelle tentative sur action du concepteur d'usine ou dès que la cause disparaît (question 13.t).
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-168.
  * Objectifs produit : GOAL-001.
  * BRD couverts : BRD_FR-088, BRD_BR-009.

### Mode fusion par l'équipe

* `FR-115` : Là où le projet est en mode fusion par l'équipe, l'usine doit publier sur la demande de fusion un statut de validation humaine en échec tant qu'aucune acceptation du porteur n'est enregistrée pour la révision courante, puis en succès dès qu'elle l'est.
  * Acteur : Usine (système).
  * Déclencheur : Ouverture de la demande de fusion ; enregistrement de l'acceptation (EP-008).
  * Résultat attendu : La protection de branche de l'équipe peut exiger ce statut sans modification de son pipeline (hypothèse A-013) ; le passage en succès reste soumis à FR-116 et FR-117.
  * Décision : BRD_DD-037.
  * Proposition : statut nommé `skwad/validation-humaine` ; publié aussi en mode fusion par l'usine pour bloquer une fusion humaine prématurée, l'audit de FR-118 s'appliquant alors aux deux modes (question 13.q).
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-169, AC-170.
  * Objectifs produit : GOAL-003.
  * BRD couverts : BRD_FR-103, BRD_BR-002.
* `FR-116` : Là où le projet est en mode fusion par l'équipe, lorsqu'une révision différente de la révision acceptée est poussée sur la demande de fusion, l'usine doit repasser en échec le statut de validation humaine.
  * Acteur : Usine (système).
  * Déclencheur : Nouvelle révision poussée sur la demande de fusion, par l'usine ou par un tiers.
  * Résultat attendu : Statut en échec jusqu'à une nouvelle acceptation portant sur la nouvelle révision ; acceptation précédente invalidée (FR-113).
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-171.
  * Objectifs produit : GOAL-003.
  * BRD couverts : BRD_FR-110, BRD_BR-013.
* `FR-117` : Là où le projet est en mode fusion par l'équipe, l'usine doit maintenir ou repasser en échec le statut de validation humaine d'une livraison dès que la branche cible diffère de son état lors de la validation automatisée de la révision livrée, y compris au moment de l'enregistrement de l'acceptation.
  * Acteur : Usine (système).
  * Déclencheur : Évolution de la branche cible avant la fusion de la demande.
  * Résultat attendu : Statut en échec ; acceptation éventuelle invalidée (FR-113) ; livraison mise à jour par FR-111 et FR-112 ; la protection de branche empêche la fusion d'une révision validée sur une base périmée.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-172, AC-173.
  * Objectifs produit : GOAL-003.
  * BRD couverts : BRD_FR-141, BRD_BR-013.
* `FR-118` : Là où le projet est en mode fusion par l'équipe, lorsqu'une demande de fusion est fusionnée avant l'enregistrement de l'acceptation du porteur, Skwad doit inscrire au journal d'audit une entrée « fusion sans acceptation » indiquant l'auteur et l'horodatage de la fusion.
  * Acteur : Usine (système).
  * Déclencheur : Événement de fusion reçu de la forge pour une livraison non acceptée.
  * Résultat attendu : Entrée d'audit ; porteur et concepteurs d'usine de l'équipe notifiés ; la page de l'intention affiche « fusionnée sans acceptation ».
  * Proposition : la décision du porteur reste sollicitée et est enregistrée avec la mention « après fusion » ; la démonstration reste disponible jusqu'à cette décision (question 13.s).
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-174.
  * Objectifs produit : GOAL-003.
  * BRD couverts : BRD_FR-089, BRD_BR-002, BRD_BR-010.
* `FR-119` : Là où le projet est en mode fusion par l'équipe, Skwad doit signaler au concepteur d'usine, à l'activation de la définition et avant chaque passage d'une demande à l'état prête, que la protection de la branche cible n'exige pas le statut de validation humaine.
  * Acteur : Skwad (système).
  * Déclencheur : Activation de la définition ; passage à prête (FR-089).
  * Résultat attendu : L'hypothèse A-013 est vérifiée au lieu d'être supposée ; le signalement nomme le projet, la branche et le statut attendu.
  * Proposition : signalement sans blocage ; si la forge ne permet pas de lire la protection, le signalement indique que la vérification est impossible (question 13.r).
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-175.
  * Objectifs produit : GOAL-003.
  * BRD couverts : BRD_FR-103, BRD_FR-141.
* `FR-120` : Là où le projet est en mode fusion par l'équipe, lorsque l'équipe fusionne la demande de fusion d'une livraison acceptée, l'usine doit consigner dans l'historique de l'intention la fusion, son auteur et la révision fusionnée.
  * Acteur : Usine (système).
  * Déclencheur : Événement de fusion reçu de la forge pour une livraison « acceptée, en attente de fusion par l'équipe ».
  * Résultat attendu : Fin de l'attente de fusion ; la révision fusionnée est comparée à la révision acceptée, toute différence relevant de FR-118.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-176.
  * Objectifs produit : GOAL-001.
  * BRD couverts : BRD_FR-044.

### EP-008 : Validation humaine et file des décisions

Statut : rédigé ; propositions soumises au sponsor (questions 14.a à 14.o).

EP-008 couvre la décision du porteur d'intention ou d'un délégué désigné sur une livraison prête à valider (acceptation, rejet motivé), le traitement fermé de l'absence de réponse et des réponses ambiguës ou non habilitées (BRD_BR-004), la relance et la file des décisions.
La préparation de la livraison, la démonstration, la page de la livraison, la fusion et l'invalidation d'une acceptation lorsque la révision change relèvent d'EP-007, qui consomme les décisions enregistrées ici (BRD_BR-013) ; l'association des comptes GitHub et Slack aux utilisateurs Skwad et le journal d'audit relèvent d'EP-011.
La délégation au cas par cas par le porteur (BRD_FR-093), l'escalade vers un suppléant (BRD_FR-094), les tris de la file par échéance et par risque (BRD_FR-065, BRD_FR-104) et la décision par relecture de la demande de fusion (BRD_FR-119, BRD_FR-120) relèvent de la 1.0 et ne sont pas avancés.

Dans cet épic, la page de la livraison désigne la vue de la livraison prête à valider, accessible depuis la page de l'intention (FR-009), dont le contenu (démonstration, dossier de preuves) est défini par EP-007.

* `FR-121` : Lorsqu'une intention passe à l'état « livraison prête à valider », Skwad doit ouvrir une demande de validation portant sur la révision Git présentée et afficher l'identifiant de cette révision dans le message du canal d'origine (FR-007) et sur la page de la livraison.
  * Acteur : Usine (système), au bénéfice du porteur d'intention.
  * Déclencheur : Livraison prête à valider (EP-007), y compris une nouvelle validation demandée après une mise à jour de la révision (EP-007).
  * Résultat attendu : Demande de validation rattachée à l'intention et à une révision unique, horodatée ; statut de décision « non acceptée » (FR-137) ; demande ajoutée à la file des décisions (FR-141). Une seule demande de validation est ouverte à la fois par intention.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-177.
  * Objectifs produit : GOAL-003.
  * BRD couverts : BRD_FR-045, BRD_BR-002, BRD_BR-013.
* `FR-122` : Lorsqu'une demande de validation est ouverte pour une intention issue de Slack, Skwad doit joindre au message « livraison prête à valider » publié dans le fil d'origine un bouton « Accepter » et un bouton « Rejeter ».
  * Acteur : Porteur d'intention ou délégué désigné.
  * Déclencheur : Ouverture d'une demande de validation (FR-121).
  * Résultat attendu : Un clic sur « Accepter » enregistre l'acceptation de la révision présentée ; un clic sur « Rejeter » ouvre un formulaire de saisie du motif de rejet (catégorie et texte, FR-133). Après l'enregistrement d'une décision, les boutons du message sont remplacés par la décision, son auteur et son horodatage.
  * Proposition : Le bouton « Accepter » affiche une confirmation rappelant l'identifiant de la révision avant l'enregistrement.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-178, AC-179.
  * Objectifs produit : GOAL-001, GOAL-003.
  * BRD couverts : BRD_FR-045, BRD_FR-046.
* `FR-123` : Lorsqu'un message publié dans le fil Slack d'origine pendant qu'une demande de validation est ouverte consiste en une commande de décision, Skwad doit l'enregistrer comme décision sur la révision de cette demande.
  * Acteur : Porteur d'intention ou délégué désigné.
  * Déclencheur : Réponse dans le fil d'origine, sans mention de l'application (DD-022).
  * Résultat attendu : Commande d'acceptation : message dont le contenu est exactement « accepter » (casse et espaces ignorés). Commande de rejet : première ligne « rejeter <catégorie> », lignes suivantes formant le texte du motif. Un message modifié après sa publication n'est jamais pris en compte.
  * Proposition : Grammaire des commandes ci-dessus, identique pour Slack et GitHub au préfixe près (FR-124).
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-180.
  * Objectifs produit : GOAL-001, GOAL-003.
  * BRD couverts : BRD_FR-045.
* `FR-124` : Lorsqu'un commentaire publié dans l'issue GitHub d'origine pendant qu'une demande de validation est ouverte commence par une commande de décision, Skwad doit l'enregistrer comme décision sur la révision de cette demande.
  * Acteur : Porteur d'intention ou délégué désigné.
  * Déclencheur : Création d'un commentaire dans l'issue d'origine.
  * Résultat attendu : Commande d'acceptation : première ligne « /skwad accepter ». Commande de rejet : première ligne « /skwad rejeter <catégorie> », lignes suivantes formant le texte du motif. Seule la création d'un commentaire est prise en compte : une modification de commentaire, une réaction ou une relecture de la demande de fusion ne vaut pas décision au MVP (BRD_FR-119 et BRD_FR-120 relèvent de la 1.0 ; BRD_BR-004).
  * Proposition : Commande dans un commentaire de l'issue, préfixée par le nom de l'application.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-181, AC-182.
  * Objectifs produit : GOAL-001, GOAL-003.
  * BRD couverts : BRD_FR-045, BRD_BR-004.
* `FR-125` : Pendant qu'une demande de validation est ouverte, Skwad doit afficher sur la page de la livraison un bouton « Accepter » et un bouton « Rejeter » aux seuls utilisateurs habilités à décider (FR-128), quel que soit le canal d'origine de l'intention.
  * Acteur : Porteur d'intention ou délégué désigné.
  * Déclencheur : Consultation de la page de la livraison.
  * Résultat attendu : « Rejeter » ouvre un formulaire comportant la catégorie et le texte du motif. Les mêmes décisions sont disponibles par l'API publique avec les mêmes contrôles (NFR-023). Pour une intention soumise depuis le web, la page de la livraison est le seul moyen de décider, avec l'API.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-183, AC-184.
  * Objectifs produit : GOAL-001, GOAL-003.
  * BRD couverts : BRD_FR-045.
* `FR-126` : Lorsqu'une décision est enregistrée, Skwad doit la confirmer sur le canal d'origine et sur la page de la livraison en indiquant la décision, son auteur, la révision concernée et, pour un rejet, le motif.
  * Acteur : Usine (système), au bénéfice du porteur d'intention.
  * Déclencheur : Enregistrement d'une décision, quel que soit le canal où elle a été prise.
  * Résultat attendu : La confirmation constitue le message de changement d'état « acceptée » ou « rejetée » de FR-006 ; une décision prise sur l'interface web est confirmée aussi dans l'issue ou le fil d'origine. Un échec de publication est traité par FR-013 sans remettre en cause la décision. Délai : NFR-029.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-178, AC-179, AC-180, AC-181, AC-183, AC-185.
  * Objectifs produit : GOAL-001, GOAL-003.
  * BRD couverts : BRD_FR-045.
* `FR-127` : Si le porteur ou un délégué désigné publie sur le canal d'origine, pendant qu'une demande de validation est ouverte, un message qui n'est pas une commande de décision, alors Skwad doit n'enregistrer aucune décision et lui répondre en rappelant les moyens de décider explicitement.
  * Acteur : Usine (système).
  * Déclencheur : Message libre du porteur ou d'un délégué dans le fil ou l'issue d'origine.
  * Résultat attendu : Message consigné dans l'historique de l'intention (FR-011) ; réponse rappelant les commandes du canal et, sur Slack, reprenant les boutons « Accepter » et « Rejeter ». Aucun message libre n'est interprété comme une acceptation, même s'il semble en exprimer une (BRD_BR-004).
  * Proposition : Aucune interprétation du texte libre par un agent au MVP.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-186, AC-187.
  * Objectifs produit : GOAL-003.
  * BRD couverts : BRD_FR-045, BRD_BR-004.
* `FR-128` : Skwad doit n'enregistrer une décision de validation que si son auteur est le porteur de l'intention ou un délégué désigné pour le projet, identifié par l'association de son compte GitHub ou Slack à un utilisateur Skwad (EP-011) ou par son authentification auprès de l'interface web ou de l'API.
  * Acteur : Utilisateur répondant à une demande de validation.
  * Déclencheur : Toute tentative de décision (bouton, commande, interface web, API).
  * Résultat attendu : Même identification de l'auteur que pour l'enregistrement d'une intention (FR-005) et la réponse à une clarification (FR-039). Contrairement à la clarification, où tout porteur d'intention de l'équipe peut répondre (DD-022), la décision de validation est réservée au porteur de l'intention et aux délégués désignés (BRD_FR-048). Le porteur d'une intention de correction créée automatiquement est celui désigné par FR-077.
  * Décision : DD-017, DD-022 (alignement de l'identification de l'auteur). Dépend de l'association des comptes GitHub et Slack aux utilisateurs Skwad, à rédiger dans EP-011.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-188, AC-189, AC-190.
  * Objectifs produit : GOAL-003.
  * BRD couverts : BRD_FR-048, BRD_BR-004, BRD_BR-010.
* `FR-129` : Si l'auteur d'une tentative de décision n'est pas habilité à décider, alors Skwad doit n'enregistrer aucune décision, lui indiquer qu'il n'est pas habilité et inscrire la tentative au journal d'audit.
  * Acteur : Usine (système).
  * Déclencheur : Tentative de décision d'un auteur non associé à un utilisateur Skwad, ou associé à un utilisateur qui n'est ni le porteur ni un délégué désigné.
  * Résultat attendu : Sur Slack, indication visible du seul auteur (message éphémère) ; sur GitHub, réponse dans l'issue ; par l'API, refus explicite. La demande de validation reste ouverte et la livraison « non acceptée ».
  * Proposition : Message éphémère sur Slack, pour ne pas encombrer le fil.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-189, AC-190.
  * Objectifs produit : GOAL-003.
  * BRD couverts : BRD_FR-048, BRD_BR-004, BRD_BR-010.
* `FR-130` : Skwad doit tenir pour délégués désignés d'un projet les utilisateurs ayant le rôle porteur d'intention dans ce projet que le concepteur d'usine déclare comme délégués dans la définition de l'usine du projet.
  * Acteur : Concepteur d'usine.
  * Déclencheur : Activation d'une révision de la définition de l'usine du projet (EP-003).
  * Résultat attendu : Les délégués déclarés peuvent décider pour toutes les intentions du projet, avec la même confirmation et la même attribution que le porteur. Un utilisateur déclaré sans le rôle porteur d'intention dans le projet n'est pas habilité. La délégation au cas par cas par le porteur relève de BRD_FR-093 (SHOULD, 1.0).
  * Proposition : Désignation par le concepteur d'usine dans la définition de l'usine du projet (DD-015), les utilisateurs étant désignés par leur identifiant Skwad.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-188, AC-191.
  * Objectifs produit : GOAL-001, GOAL-003.
  * BRD couverts : BRD_FR-048.
* `FR-131` : Skwad doit enregistrer chaque décision en la rattachant à la révision présentée par la demande de validation à laquelle elle répond.
  * Acteur : Usine (système).
  * Déclencheur : Enregistrement d'une décision.
  * Résultat attendu : L'acceptation enregistrée vaut pour cette seule révision ; EP-007 la consomme pour la fusion et l'invalide si la révision à intégrer diffère (BRD_BR-013). Une commande textuelle vise la révision de la demande ouverte au moment de la publication du message ; un bouton vise la révision du message qui le porte.
  * Proposition : Règle de rattachement des commandes textuelles ci-dessus.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-192.
  * Objectifs produit : GOAL-003.
  * BRD couverts : BRD_FR-045, BRD_BR-013.
* `FR-132` : Si une décision vise une révision qui n'est pas celle de la demande de validation ouverte, ou arrive alors qu'aucune demande de validation n'est ouverte, alors Skwad doit n'enregistrer aucune décision et indiquer à son auteur l'état courant de la livraison.
  * Acteur : Usine (système).
  * Déclencheur : Bouton d'un message antérieur, commande reçue après une décision déjà enregistrée ou pendant la production.
  * Résultat attendu : La réponse désigne, selon le cas, la révision qui attend une décision ou la décision déjà enregistrée avec son auteur et son horodatage. La première décision enregistrée est définitive : une acceptation n'est pas révocable au MVP, le porteur pouvant arrêter l'exécution (FR-052) avant la fusion ; un rejet n'est pas annulable.
  * Proposition : Caractère définitif de la décision.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-193, AC-194.
  * Objectifs produit : GOAL-003.
  * BRD couverts : BRD_FR-045, BRD_BR-004, BRD_BR-013.
* `FR-133` : Si un rejet ne comporte pas de motif de rejet complet, composé d'une catégorie de la liste du projet et d'un texte non vide, alors Skwad doit ne pas enregistrer le rejet et demander le motif à son auteur.
  * Acteur : Usine (système).
  * Déclencheur : Formulaire de rejet incomplet (Slack, interface web), commande de rejet sans catégorie connue ou sans texte (Slack, GitHub), appel de l'API sans motif.
  * Résultat attendu : Sur une commande, la réponse liste les catégories du projet ; sur un formulaire, l'envoi est refusé avec le champ manquant désigné. La demande de validation reste ouverte.
  * Proposition : Texte libre obligatoire en plus de la catégorie (glossaire du BRD : motif de rejet).
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-195, AC-196.
  * Objectifs produit : GOAL-003, GOAL-006.
  * BRD couverts : BRD_FR-046.
* `FR-134` : Skwad doit proposer comme catégories de motif de rejet celles de la liste déclarée dans la définition de l'usine du projet ou, à défaut, celles de la liste fournie par Skwad.
  * Acteur : Concepteur d'usine.
  * Déclencheur : Saisie d'un rejet.
  * Résultat attendu : Chaque catégorie a un identifiant utilisé dans les commandes et un libellé affiché dans les formulaires ; la liste suit les trois niveaux de la définition (FR-015). Deux rejets ont le même motif lorsqu'ils portent la même catégorie, ce qu'exploite la boucle d'apprentissage (EP-010, BRD_FR-061).
  * Proposition : Liste fournie par Skwad : « besoin mal compris » (`besoin-mal-compris`), « comportement incorrect » (`comportement-incorrect`), « résultat incomplet » (`resultat-incomplet`), « hors périmètre » (`hors-perimetre`), « qualité insuffisante » (`qualite-insuffisante`), « autre » (`autre`).
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-197.
  * Objectifs produit : GOAL-003, GOAL-006.
  * BRD couverts : BRD_FR-046.
* `FR-135` : Lorsqu'un rejet est enregistré, l'usine doit démarrer une nouvelle exécution de la même intention dont le contexte transmis aux étapes productrices contient le motif de rejet et la révision rejetée.
  * Acteur : Usine (système).
  * Déclencheur : Rejet enregistré.
  * Résultat attendu : Intention à l'état « rejetée », puis « production démarrée » (FR-006). La nouvelle exécution (FR-046) reprend aux étapes de production, avec la spécification et les scénarios de validation en vigueur ; elle part de la révision rejetée, sur la branche de la livraison (EP-007) ; le motif est aussi transmis aux étapes de revue, sans jamais exposer les scénarios aux agents producteurs (FR-044).
    Elle utilise la révision active de la définition de l'usine et un nouveau budget d'exécution (EP-009). Le nombre de rejets d'une intention n'est pas limité. Le rejet est compté par la mesure du taux de validation au premier essai (EP-013) et transmis à la boucle d'apprentissage (EP-010).
  * Proposition : Point de reprise, branche, révision de la définition et absence de limite du nombre de rejets ci-dessus.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-198.
  * Objectifs produit : GOAL-003, GOAL-006.
  * BRD couverts : BRD_FR-046, BRD_BR-002.
* `FR-136` : Lorsqu'une nouvelle exécution démarre après un rejet, l'usine doit lui allouer une nouvelle série de boucles de correction, bornée comme celle de la première exécution.
  * Acteur : Usine (système).
  * Déclencheur : Démarrage de l'exécution consécutive à un rejet (FR-135).
  * Résultat attendu : Borne de la définition de l'usine, 3 par défaut (DD-021) ; les boucles consommées par l'exécution rejetée ne sont pas décomptées, comme pour la reprise d'une exécution en échec (FR-049, DD-024).
  * Décision : DD-021 ; DD-024 par analogie.
  * Proposition : Nouvelle série de boucles à chaque rejet.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-199.
  * Objectifs produit : GOAL-003, GOAL-004.
  * BRD couverts : BRD_FR-046, BRD_BR-007.
* `FR-137` : Pendant qu'une demande de validation est ouverte sans acceptation enregistrée, Skwad doit présenter la livraison comme « non acceptée », sans jamais convertir l'absence de réponse en acceptation.
  * Acteur : Usine (système).
  * Déclencheur : Absence de réponse à une demande de validation.
  * Résultat attendu : Statut affiché sur la page de la livraison, dans la file des décisions et par l'API, avec la durée d'attente. La demande n'expire pas au MVP : elle reste ouverte jusqu'à une décision, l'arrêt de l'exécution (FR-052) ou son remplacement par une nouvelle demande ouverte à la demande d'EP-007. Une intention en attente de validation ne consomme aucun budget d'IA.
  * Proposition : Absence d'expiration, par cohérence avec la clarification (DD-022) ; l'escalade vers un suppléant relève de BRD_FR-094 (SHOULD, 1.0).
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-200, AC-201.
  * Objectifs produit : GOAL-003.
  * BRD couverts : BRD_FR-047, BRD_BR-002, BRD_BR-004.
* `FR-138` : Pendant qu'aucune acceptation n'est enregistrée pour la révision d'une livraison, l'usine doit ne pas fusionner la demande de fusion de cette livraison.
  * Acteur : Usine (système).
  * Déclencheur : Évaluation de la livraison par l'étape de fusion (EP-007).
  * Résultat attendu : Aucune fusion par l'usine sans acceptation enregistrée sur la révision à intégrer. La fusion, le mode fusion par l'équipe et la consignation d'une fusion sans acceptation relèvent d'EP-007.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-200.
  * Objectifs produit : GOAL-003.
  * BRD couverts : BRD_FR-047, BRD_BR-002, BRD_BR-013.
* `FR-139` : Lorsque le délai de relance expire sans qu'une décision soit enregistrée, Skwad doit relancer le porteur et les délégués désignés sur le canal d'origine, puis à chaque nouvelle expiration de ce délai.
  * Acteur : Usine (système).
  * Déclencheur : Expiration du délai de relance (FR-140) depuis l'ouverture de la demande ou depuis la relance précédente.
  * Résultat attendu : Relance mentionnant le porteur et les délégués dans l'issue ou le fil d'origine, rappelant la révision, la durée d'attente et les moyens de décider (boutons sur Slack). Pour une intention soumise depuis le web, la relance est affichée sur la page de l'intention et signalée dans la file des décisions. Une relance ne modifie ni la demande ni le statut « non acceptée ». Ponctualité : NFR-030.
  * Proposition : Relance répétée à chaque expiration, sans plafond, adressée aussi aux délégués.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-202, AC-203.
  * Objectifs produit : GOAL-001, GOAL-003.
  * BRD couverts : BRD_FR-090, BRD_BR-004.
* `FR-140` : Skwad doit appliquer le délai de relance déclaré dans la définition de l'usine de l'équipe ou du projet, exprimé en jours ouvrés, et à défaut un délai de 2 jours ouvrés.
  * Acteur : Concepteur d'usine.
  * Déclencheur : Ouverture d'une demande de validation ou relance publiée.
  * Résultat attendu : Délai résolu selon les niveaux de la définition (FR-015) au moment de l'ouverture de la demande. Les jours ouvrés vont du lundi au vendredi, dans le fuseau horaire déclaré pour l'équipe ; les jours fériés ne sont pas pris en compte au MVP.
  * Proposition : Défaut de 2 jours ouvrés (valeur de BRD_AC-051) et définition des jours ouvrés ci-dessus.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-204.
  * Objectifs produit : GOAL-001.
  * BRD couverts : BRD_FR-090.
* `FR-141` : Skwad doit présenter à chaque utilisateur, dans l'interface web et par l'API publique, la file des décisions qui l'attendent, triée de la plus ancienne à la plus récente.
  * Acteur : Porteur d'intention, délégué désigné.
  * Déclencheur : Ouverture de la file des décisions.
  * Résultat attendu : La file réunit, pour tous les projets dont l'utilisateur est membre, les demandes de validation des intentions dont il est porteur ou délégué désigné et les clarifications ouvertes (EP-002) des intentions dont il est porteur. L'ancienneté d'une validation part de la première demande de validation de la livraison, conservée lorsqu'EP-007 ouvre une nouvelle demande après une mise à jour de la révision ;
    celle d'une clarification part du passage à l'état « clarification demandée ». Les tris par échéance et par risque relèvent de BRD_FR-065 et BRD_FR-104 (SHOULD, 1.0).
  * Décision : DD-027 (API publique complète, NFR-023).
  * Proposition : Clarifications limitées au porteur de l'intention ; règle d'ancienneté ci-dessus.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-205, AC-206.
  * Objectifs produit : GOAL-001.
  * BRD couverts : BRD_FR-064.
* `FR-142` : Skwad doit afficher, pour chaque entrée de la file des décisions, son type (clarification ou validation), le projet, l'intention, la date d'ouverture, le nombre de relances et le lien vers la page où décider.
  * Acteur : Porteur d'intention, délégué désigné.
  * Déclencheur : Consultation de la file des décisions.
  * Résultat attendu : Le lien mène à la page de la livraison pour une validation et à la page de l'intention pour une clarification ; l'utilisateur décide sans repasser par le canal d'origine.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-207.
  * Objectifs produit : GOAL-001.
  * BRD couverts : BRD_FR-064.
* `FR-143` : Lorsqu'une décision attendue est prise ou n'est plus attendue, Skwad doit retirer l'entrée correspondante de la file des décisions de chaque utilisateur concerné.
  * Acteur : Usine (système).
  * Déclencheur : Décision enregistrée, réponse de clarification prise en compte (FR-039), demande remplacée (EP-007), exécution arrêtée ou intention en échec.
  * Résultat attendu : Retrait visible dans le délai de diffusion des événements de NFR-001.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-208.
  * Objectifs produit : GOAL-001.
  * BRD couverts : BRD_FR-064.
* `FR-144` : Lorsqu'une décision est reçue, Skwad doit l'enregistrer de façon durable avant d'en publier la confirmation ou d'en déclencher les effets.
  * Acteur : Usine (système).
  * Déclencheur : Décision valide reçue sur un canal, l'interface web ou l'API.
  * Résultat attendu : Une décision confirmée n'est jamais perdue, même après une panne (NFR-014) ; si l'enregistrement échoue, aucune confirmation n'est publiée et l'auteur est invité à recommencer. Les effets déjà produits ne sont pas rejoués à la reprise (NFR-015).
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-209.
  * Objectifs produit : GOAL-003.
  * BRD couverts : BRD_FR-045, BRD_NFR-021.
* `FR-145` : Skwad doit enregistrer au plus une décision par action de son auteur, y compris lorsque l'événement correspondant du canal est reçu plusieurs fois.
  * Acteur : Usine (système).
  * Déclencheur : Réception répétée d'un événement de bouton, de formulaire ou de commentaire.
  * Résultat attendu : Une seule décision, une seule confirmation et, pour un rejet, une seule nouvelle exécution, comme pour les intentions (FR-010).
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-210.
  * Objectifs produit : GOAL-003, GOAL-004.
  * BRD couverts : BRD_FR-045, BRD_FR-046.
* `FR-146` : Skwad doit inscrire au journal d'audit chaque décision enregistrée et chaque tentative de décision refusée pour défaut d'habilitation, avec son auteur, son canal, la révision visée, l'horodatage et, pour un rejet, le motif.
  * Acteur : Usine (système).
  * Déclencheur : Enregistrement d'une décision ou refus prononcé par FR-129.
  * Résultat attendu : Entrées consultables et conservées selon NFR-013 ; le journal d'audit relève d'EP-011. Les messages ambigus (FR-127) et les décisions refusées pour révision périmée ou motif incomplet sont consignés dans l'historique de l'intention.
  * Proposition : Périmètre des tentatives inscrites à l'audit ci-dessus.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-190, AC-211.
  * Objectifs produit : GOAL-003.
  * BRD couverts : BRD_FR-048, BRD_BR-010.

### EP-009 : Observabilité et gouvernance des coûts

TODO (Build) : exigences produit `FR-###`.

### EP-010 : Boucle d'apprentissage

TODO (Build) : exigences produit `FR-###`.

### EP-011 : Administration multi-équipes et audit

Statut : rédigé ; propositions soumises au sponsor (questions 15.a à 15.q).

EP-011 couvre BRD_FR-068, BRD_FR-069, BRD_FR-070 et BRD_FR-095 : équipes et projets avec leurs rattachements aux dépôts GitHub et aux canaux Slack, utilisateurs, authentification, appartenance à une ou plusieurs équipes et rôles par équipe, association de chaque utilisateur à son compte GitHub, à ses comptes Slack et à son identité Git, résolution de l'auteur des événements des canaux, journal d'audit (enregistrement, consultation, export).
Il fournit les prérequis de FR-005, FR-039 (EP-001, EP-002) et FR-020 (EP-003) ; les budgets d'équipe relèvent d'EP-009, les délégués désignés et suppléants d'EP-008, la provenance des commits humains (BRD_FR-097) d'EP-013, qui s'appuie sur l'identité Git définie ici.

Matrice des rôles (Proposition, question 15.f) appliquée par FR-156 ; « Op » : opérateur plateforme, « CU » : concepteur d'usine, « PI » : porteur d'intention, « RE » : responsable d'équipe, « Obs » : observateur. Une case « Oui » vaut pour les équipes où l'utilisateur détient le rôle ; l'opérateur plateforme détient son rôle sur toutes les équipes (FR-155).

| Action | Op | CU | PI | RE | Obs | Source |
|-|-|-|-|-|-|-|
| Créer ou modifier équipes, projets, rattachements et dépôt d'usine ; gérer utilisateurs, appartenances, rôles ; plafond de l'instance ; durées de conservation ; budgets d'équipe | Oui | – | – | – | – | BRD_FR-068, FR-054, NFR-012, NFR-013, EP-009 |
| Consulter intentions, exécutions, chronologies, dossiers de preuves, définition active et page Indicateurs de l'équipe | Oui | Oui | Oui | Oui | Oui | Proposition |
| Soumettre une intention ; répondre à une clarification | – | – | Oui | – | – | FR-003, FR-005, FR-039 |
| Décider de la validation d'une livraison (porteur de l'intention ou délégué désigné) | – | – | Oui | – | – | BRD_FR-048, EP-008 |
| Arrêter une exécution, avec motif | Oui | Oui | Oui | – | – | FR-052, DD-024 |
| Reprendre une exécution suspendue ou en échec | Oui | Oui | – | – | – | FR-049 |
| Approuver un changement du dépôt d'usine ; gérer les secrets | – | Oui | – | – | – | FR-020, FR-057 |
| Enregistrer la référence de délai de l'équipe | – | – | – | Oui | – | BRD_FR-075, BRD_AC-120 |
| Consulter le journal d'audit | Oui (toutes équipes) | Oui (son équipe) | – | Oui (son équipe) | – | BRD_FR-070, Proposition |
| Exporter le journal d'audit | Oui | – | – | – | – | BRD_FR-095 |
| Associer ou dissocier ses propres comptes externes | Oui | Oui | Oui | Oui | Oui | FR-159 à FR-163 |

* `FR-147` : Lorsque l'opérateur plateforme crée une équipe en lui donnant un nom unique dans l'instance et en déclarant son dépôt d'usine, Skwad doit enregistrer l'équipe, sans membre ni projet, et lire sa définition de l'usine depuis ce dépôt.
  * Acteur : Opérateur plateforme.
  * Déclencheur : Création d'une équipe depuis l'interface web ou l'API.
  * Résultat attendu : Équipe visible dans la liste des équipes de l'instance ; définition de l'usine lue selon FR-014 (DD-016) ; création inscrite au journal d'audit. Un nom déjà utilisé est refusé.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-212, AC-213.
  * Objectifs produit : GOAL-005.
  * BRD couverts : BRD_FR-068.
* `FR-148` : Lorsque l'opérateur plateforme crée un projet dans une équipe en le rattachant à un ou plusieurs dépôts GitHub et, le cas échéant, à un ou plusieurs canaux Slack, Skwad doit rattacher à ce projet les intentions soumises depuis ces dépôts et ces canaux.
  * Acteur : Opérateur plateforme.
  * Déclencheur : Création ou modification d'un projet.
  * Résultat attendu : Projet opérationnel recevant les intentions de ses dépôts (FR-001), de ses canaux (FR-002) et du formulaire web (FR-003). Un dépôt ou un canal n'est rattaché qu'à un seul projet de l'instance ; un rattachement à un dépôt ou à un canal auquel l'application Skwad n'a pas accès est refusé avec son motif. Chaque livraison porte sur un seul dépôt (BRD WON'T, F77).
  * Proposition : Un dépôt principal est désigné par projet ; il est la cible des intentions soumises depuis Slack ou le formulaire web (question 15.l).
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-214, AC-215.
  * Objectifs produit : GOAL-005.
  * BRD couverts : BRD_FR-068, BRD_CON-005.
* `FR-149` : Lorsque l'opérateur plateforme retire un dépôt ou un canal d'un projet, Skwad doit cesser d'enregistrer des intentions depuis ce dépôt ou ce canal.
  * Acteur : Opérateur plateforme.
  * Déclencheur : Retrait d'un rattachement.
  * Résultat attendu : Une nouvelle demande depuis ce dépôt ou ce canal ne produit aucune intention (BRD_BR-014) ; retrait inscrit au journal d'audit.
  * Proposition : Les intentions actives issues de ce dépôt ou de ce canal poursuivent leur traitement et continuent d'y publier leurs retours (question 15.m).
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-216.
  * Objectifs produit : GOAL-005.
  * BRD couverts : BRD_FR-068, BRD_BR-014.
* `FR-150` : Skwad doit exiger, pour tout accès à l'interface web, une authentification par le fournisseur d'identité OIDC de l'organisation ou par un compte local avec second facteur.
  * Acteur : Tout utilisateur.
  * Déclencheur : Accès à une page de l'interface web.
  * Résultat attendu : Aucune page ni donnée accessible sans authentification, hors vérification de santé (NFR-032) ; l'API est authentifiée par jeton (FR-158).
  * Proposition : Les deux modes sont disponibles au MVP et activables par l'opérateur plateforme ; la connexion avec un compte GitHub n'est pas un mode d'authentification au MVP, le compte GitHub étant seulement associé (FR-159) (question 15.a).
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-217, AC-218.
  * Objectifs produit : GOAL-005.
  * BRD couverts : BRD_NFR-024.
* `FR-151` : Skwad doit permettre à l'opérateur plateforme de créer un compte local nominatif, dont le titulaire doit enrôler un second facteur à sa première connexion avant toute autre action.
  * Acteur : Opérateur plateforme.
  * Déclencheur : Création d'un compte local.
  * Résultat attendu : Compte créé sans appartenance ; premier compte opérateur créé à l'installation (NFR-024) ; création inscrite au journal d'audit.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-219.
  * Objectifs produit : GOAL-005.
  * BRD couverts : BRD_FR-069, BRD_NFR-024.
* `FR-152` : Lorsqu'une personne s'authentifie pour la première fois par le fournisseur d'identité OIDC de l'organisation, Skwad doit lui créer un compte sans appartenance à aucune équipe.
  * Acteur : Utilisateur.
  * Déclencheur : Première connexion OIDC réussie.
  * Résultat attendu : Compte visible par l'opérateur plateforme dans la liste des utilisateurs sans équipe ; l'utilisateur ne voit aucune donnée d'équipe avant d'y être ajouté (FR-154).
  * Proposition : Création à la première connexion, sans synchronisation des groupes du fournisseur d'identité vers les équipes et les rôles au MVP (question 15.b).
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-220.
  * Objectifs produit : GOAL-005.
  * BRD couverts : BRD_FR-069, BRD_NFR-024.
* `FR-153` : Lorsque l'opérateur plateforme désactive un compte, Skwad doit fermer ses sessions, révoquer ses jetons d'API et traiter ses comptes externes associés comme non associés, en conservant l'attribution de ses actions passées.
  * Acteur : Opérateur plateforme.
  * Déclencheur : Désactivation d'un compte.
  * Résultat attendu : Effet dès la requête ou l'événement suivant ; entrées d'audit et historiques des intentions inchangés ; désactivation inscrite au journal d'audit.
  * Proposition : Aucune suppression de compte au MVP ; les données d'identification d'un compte désactivé sont pseudonymisées à l'échéance de la conservation du journal d'audit (NFR-013) (question 15.p).
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-221, AC-222.
  * Objectifs produit : GOAL-005.
  * BRD couverts : BRD_FR-069, BRD_BR-010.
* `FR-154` : Skwad doit permettre à l'opérateur plateforme d'ajouter un utilisateur à une ou plusieurs équipes en lui attribuant dans chacune un ou plusieurs rôles parmi concepteur d'usine, porteur d'intention, responsable d'équipe et observateur.
  * Acteur : Opérateur plateforme.
  * Déclencheur : Ajout, modification ou retrait d'une appartenance ou d'un rôle.
  * Résultat attendu : Rôles appliqués dès la requête suivante de l'utilisateur ; chaque attribution et chaque retrait inscrits au journal d'audit. Le délégué désigné et le suppléant ne sont pas des rôles mais des désignations parmi les porteurs d'intention du projet (EP-008).
  * Proposition : Un rôle vaut pour tous les projets de l'équipe ; les rôles se cumulent ; seul l'opérateur plateforme gère les appartenances au MVP (questions 15.d et 15.e).
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-223, AC-224.
  * Objectifs produit : GOAL-005.
  * BRD couverts : BRD_FR-069, BRD_BR-010.
* `FR-155` : Skwad doit conférer le rôle opérateur plateforme au niveau de l'instance, ce rôle valant pour toutes ses équipes, et refuser le retrait ou la désactivation du dernier opérateur plateforme actif.
  * Acteur : Opérateur plateforme.
  * Déclencheur : Attribution ou retrait du rôle opérateur plateforme.
  * Résultat attendu : Un opérateur plateforme exerce les actions qui lui sont ouvertes (FR-049, FR-052, FR-054) sur toutes les équipes ; l'instance compte toujours au moins un opérateur plateforme actif.
  * Proposition : Rôle d'instance plutôt que rôle par équipe, l'opérateur créant les équipes elles-mêmes (question 15.c).
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-225, AC-226.
  * Objectifs produit : GOAL-005.
  * BRD couverts : BRD_FR-068, BRD_FR-069.
* `FR-156` : Skwad doit n'autoriser une action, demandée depuis l'interface web, l'API ou un canal, que si son auteur détient dans l'équipe concernée un rôle qui la permet selon la matrice des rôles, et refuser toute autre action.
  * Acteur : Usine (système).
  * Déclencheur : Toute demande d'action.
  * Résultat attendu : Action exécutée ou refusée avec un motif ; refus inscrit au journal d'audit (FR-168). Les mêmes règles s'appliquent à l'interface web et à l'API (NFR-023).
  * Proposition : Matrice des rôles ci-dessus (question 15.f).
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-227, AC-228, AC-229, AC-249.
  * Objectifs produit : GOAL-005.
  * BRD couverts : BRD_FR-069, BRD_BR-010, BRD_NFR-025.
* `FR-157` : Si un utilisateur demande une donnée d'une équipe dont il n'est pas membre et qu'il n'est pas opérateur plateforme, alors Skwad doit refuser la demande par une réponse identique à celle d'un objet inexistant.
  * Acteur : Usine (système).
  * Déclencheur : Consultation d'une intention, d'une exécution, d'un dossier de preuves, d'une configuration, d'un indicateur ou d'une entrée d'audit.
  * Résultat attendu : Ni le contenu ni l'existence des données d'une autre équipe ne sont révélés.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-230.
  * Objectifs produit : GOAL-005.
  * BRD couverts : BRD_NFR-025.
* `FR-158` : Skwad doit permettre à chaque utilisateur de créer des jetons d'API personnels, à durée de validité limitée et révocables, qui portent exactement ses droits au moment de chaque requête.
  * Acteur : Tout utilisateur.
  * Déclencheur : Création ou révocation d'un jeton depuis l'interface web.
  * Résultat attendu : Jeton affiché une seule fois à sa création ; requête refusée après expiration, révocation, désactivation du compte ou retrait du rôle requis ; création et révocation inscrites au journal d'audit, sans la valeur du jeton.
  * Proposition : Durée de validité choisie à la création, 90 jours au plus ; pas de compte de service au MVP (question 15.n).
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-231, AC-232.
  * Objectifs produit : GOAL-005.
  * BRD couverts : BRD_NFR-024, BRD_FR-069.
* `FR-159` : Lorsqu'un utilisateur authentifié demande d'associer son compte GitHub, Skwad doit exiger la preuve de possession de ce compte par une autorisation OAuth GitHub et enregistrer l'identifiant stable du compte.
  * Acteur : Tout utilisateur.
  * Déclencheur : Demande d'association depuis la page « Comptes associés ».
  * Résultat attendu : Compte GitHub associé, affiché avec son identifiant de connexion courant ; un utilisateur a au plus un compte GitHub associé ; association inscrite au journal d'audit.
  * Proposition : Autorisation OAuth limitée à la lecture du profil et des adresses vérifiées ; le jeton obtenu sert uniquement à l'association et n'est pas conservé (question 15.g).
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-233, AC-234.
  * Objectifs produit : GOAL-005.
  * BRD couverts : BRD_FR-069, BRD_BR-010.
* `FR-160` : Lorsqu'un utilisateur authentifié demande d'associer son compte Slack d'un espace de travail, Skwad doit exiger la preuve de possession de ce compte par une autorisation OAuth Slack et enregistrer l'identifiant de l'espace de travail et l'identifiant du compte.
  * Acteur : Tout utilisateur.
  * Déclencheur : Demande d'association depuis la page « Comptes associés ».
  * Résultat attendu : Un compte Slack associé par espace de travail, plusieurs espaces de travail possibles ; association inscrite au journal d'audit.
  * Proposition : Même mode de preuve et même absence de conservation du jeton que FR-159 (question 15.g).
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-235.
  * Objectifs produit : GOAL-005.
  * BRD couverts : BRD_FR-069, BRD_BR-010.
* `FR-161` : Lorsqu'un compte GitHub est associé ou associé de nouveau à un utilisateur, Skwad doit enregistrer comme identité Git de cet utilisateur les adresses vérifiées de ce compte et son adresse de non-réponse GitHub.
  * Acteur : Usine (système).
  * Déclencheur : Association d'un compte GitHub (FR-159).
  * Résultat attendu : Identité Git affichée sur la page « Comptes associés » ; une adresse non vérifiée n'est jamais retenue ; l'identité Git est mise à jour à chaque nouvelle association. Elle sert à l'attribution des commits (FR-167, et BRD_FR-097 dans EP-013), jamais à l'autorisation.
  * Proposition : Identité Git dérivée du compte GitHub, sans saisie d'adresses supplémentaires au MVP (question 15.h).
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-236.
  * Objectifs produit : GOAL-005, GOAL-006.
  * BRD couverts : BRD_FR-069, BRD_BR-008, BRD_BR-010.
* `FR-162` : Si un compte GitHub, un compte Slack ou une adresse de l'identité Git est déjà associé à un autre utilisateur ou réservé à l'usine, alors Skwad doit refuser de l'associer et conserver l'association existante.
  * Acteur : Usine (système).
  * Déclencheur : Demande d'association (FR-159, FR-160, FR-161).
  * Résultat attendu : Chaque compte externe et chaque adresse désignent au plus un utilisateur ; l'identité de commit de l'usine ne désigne jamais un humain ; refus inscrit au journal d'audit et signalé aux opérateurs plateforme.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-237, AC-238.
  * Objectifs produit : GOAL-005.
  * BRD couverts : BRD_BR-010, BRD_NFR-025.
* `FR-163` : Skwad doit permettre à un utilisateur de dissocier ses propres comptes externes, et à l'opérateur plateforme de dissocier ceux de tout utilisateur, sans jamais permettre à l'opérateur d'associer un compte externe à la place de son titulaire.
  * Acteur : Utilisateur, opérateur plateforme.
  * Déclencheur : Demande de dissociation.
  * Résultat attendu : Effet dès l'événement suivant ; les événements de ce compte sont ensuite traités comme ceux d'un auteur non associé (FR-165) ; dissociation inscrite au journal d'audit.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-239.
  * Objectifs produit : GOAL-005.
  * BRD couverts : BRD_FR-069, BRD_BR-010.
* `FR-164` : Lorsque Skwad reçoit un événement GitHub ou Slack dont la signature est vérifiée, Skwad doit en déterminer l'auteur en recherchant l'utilisateur actif associé à l'identifiant stable du compte émetteur, à l'exclusion de tout rapprochement par nom affiché, identifiant de connexion ou adresse.
  * Acteur : Usine (système).
  * Déclencheur : Événement entrant d'un canal (étiquetage, commentaire, relecture, fusion, poussée, message, réponse dans un fil).
  * Résultat attendu : Auteur résolu en utilisateur Skwad, puis droits évalués selon FR-156 (FR-005, FR-039, FR-020, EP-008). Pour une issue GitHub, l'auteur de l'intention est le compte qui a créé l'issue avec le libellé de déclenchement ou qui lui a appliqué ce libellé ; pour Slack, l'auteur du message.
  * Proposition : Auteur d'une intention GitHub = compte ayant appliqué le libellé, cohérent avec AC-008 (question 15.i).
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-240, AC-241, AC-242.
  * Objectifs produit : GOAL-001, GOAL-005.
  * BRD couverts : BRD_FR-069, BRD_BR-004, BRD_BR-010, BRD_NFR-040.
* `FR-165` : Si l'auteur d'un événement GitHub ou Slack n'est associé à aucun utilisateur actif, alors Skwad doit le traiter comme un auteur non habilité et inscrire l'événement au journal d'audit avec l'identifiant de son compte externe.
  * Acteur : Usine (système).
  * Déclencheur : Échec de la résolution de FR-164.
  * Résultat attendu : Demande source refusée avec motif publié (FR-005, DD-017) ; réponse de clarification consignée sans être prise en compte (FR-039, DD-022) ; approbation ou décision sans effet (FR-020, BRD_BR-004).
  * Proposition : Le motif de refus publié invite l'auteur à associer son compte depuis l'interface web de Skwad, sans révéler de donnée du projet (question 15.j).
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-241, AC-243, AC-244.
  * Objectifs produit : GOAL-001, GOAL-005.
  * BRD couverts : BRD_FR-069, BRD_BR-004, BRD_BR-010, BRD_NFR-025.
* `FR-166` : Lorsqu'un changement est intégré à la branche déclarée du dépôt d'usine, Skwad doit établir son approbation par un concepteur d'usine à partir des comptes GitHub qui l'ont intégré ou approuvé, résolus selon FR-164, sans jamais tenir l'identité Git d'un commit pour une approbation.
  * Acteur : Usine (système).
  * Déclencheur : Intégration d'un changement dans le dépôt d'usine (FR-019).
  * Résultat attendu : Changement approuvé ou non au sens de FR-020, qui s'applique à tout changement du dépôt d'usine (processus, instructions, affectation des modèles, skills) ; un changement non approuvé n'est pas activé (FR-020, AC-026).
  * Proposition : Le changement est approuvé s'il est intégré par la fusion d'une demande de fusion réalisée par un concepteur d'usine de l'équipe ou portant l'approbation d'un concepteur d'usine de l'équipe sur sa dernière révision, ou par une poussée directe d'un concepteur d'usine de l'équipe ; le dépôt d'usine est hébergé sur GitHub au MVP (question 15.k).
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-245, AC-246.
  * Objectifs produit : GOAL-006.
  * BRD couverts : BRD_BR-008, BRD_BR-004, BRD_FR-069.
* `FR-167` : Lorsque Skwad active ou refuse une version de la définition de l'usine, Skwad doit attribuer, dans l'entrée d'audit correspondante, chaque commit intégré à l'utilisateur dont l'identité Git contient l'adresse d'auteur de ce commit, ou le marquer « auteur non associé ».
  * Acteur : Usine (système).
  * Déclencheur : Activation (FR-019) ou refus (FR-020, FR-021) d'une version.
  * Résultat attendu : Traçabilité de l'auteur de chaque modification de l'usine (BRD_BR-008) ; l'attribution est informative et sans effet sur l'approbation (FR-166).
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-247.
  * Objectifs produit : GOAL-006.
  * BRD couverts : BRD_BR-008, BRD_BR-010, BRD_FR-070.
* `FR-168` : Lorsqu'un utilisateur effectue ou tente une action depuis l'interface web, l'API ou un canal, Skwad doit enregistrer au journal d'audit une entrée indiquant l'auteur, l'horodatage, l'équipe, le projet, l'objet, l'action, le résultat (réussie ou refusée) et, le cas échéant, le motif.
  * Acteur : Usine (système).
  * Déclencheur : Toute action humaine, y compris les actions d'administration (équipes, projets, rattachements, comptes, rôles, associations, jetons, durées de conservation) et les actions refusées.
  * Résultat attendu : Une entrée par action, sans aucune valeur de secret ni de jeton (NFR-018) ; l'auteur est un utilisateur Skwad ou, à défaut, l'identifiant du compte externe non associé (FR-165).
  * Proposition : Les connexions réussies et échouées à l'interface web sont également inscrites (question 15.o).
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-248, AC-249, AC-250.
  * Objectifs produit : GOAL-002, GOAL-005.
  * BRD couverts : BRD_FR-070, BRD_BR-010.
* `FR-169` : Lorsque l'usine prend une décision automatique, Skwad doit enregistrer au journal d'audit une entrée attribuée à l'usine indiquant l'horodatage, l'équipe, le projet, l'objet, la règle appliquée et le résultat.
  * Acteur : Usine (système).
  * Déclencheur : Décision automatique, notamment refus d'une demande source (FR-005), activation ou refus d'une version (FR-019, FR-020, FR-021), invalidation d'un verdict (FR-080), refus d'une livraison hors du périmètre d'écriture, refus d'accès d'un agent producteur à un scénario de validation, signalement d'une fusion sans acceptation (BRD_FR-089).
  * Résultat attendu : Chaque décision de l'usine est attribuée et explicable sans consulter les journaux techniques (BRD_BR-010).
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-251, AC-252.
  * Objectifs produit : GOAL-002, GOAL-005.
  * BRD couverts : BRD_FR-070, BRD_BR-010.
* `FR-170` : Skwad doit permettre à l'opérateur plateforme de consulter le journal d'audit filtré par période, équipe, projet, auteur, type d'action, objet (intention, exécution, version de la définition, utilisateur) et résultat.
  * Acteur : Opérateur plateforme.
  * Déclencheur : Consultation depuis l'interface web ou l'API.
  * Résultat attendu : Entrées affichées dans l'ordre chronologique, conservées au moins 1 an (NFR-013, DD-019).
  * Proposition : Le concepteur d'usine et le responsable d'équipe consultent, avec les mêmes filtres, les seules entrées de leur équipe ; l'observateur et le porteur d'intention n'y ont pas accès (question 15.f).
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-253, AC-254.
  * Objectifs produit : GOAL-002, GOAL-005.
  * BRD couverts : BRD_FR-070.
* `FR-171` : Lorsque l'opérateur plateforme demande l'export du journal d'audit, Skwad doit produire un fichier au format JSON Lines contenant toutes les entrées qui satisfont les filtres de FR-170.
  * Acteur : Opérateur plateforme.
  * Déclencheur : Demande d'export depuis l'interface web ou l'API.
  * Résultat attendu : Une entrée par ligne, avec tous les champs de FR-168 et FR-169 ; l'export est lui-même inscrit au journal d'audit.
  * Proposition : Anticipe pour le seul journal d'audit le format JSON Lines de BRD_NFR-017 (SHOULD, 1.0), auquel BRD_FR-095 renvoie.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-255, AC-256.
  * Objectifs produit : GOAL-002, GOAL-005.
  * BRD couverts : BRD_FR-095, BRD_NFR-017.

### EP-012 : Fournisseurs et environnements d'exécution d'agents

Statut : rédigé ; propositions soumises au sponsor (questions 16.a à 16.k).

EP-012 complète BRD_FR-071, déjà couverte en partie par FR-018 et FR-083 (affectation des modèles) et par FR-057 (clés d'accès) : il ajoute la déclaration des environnements d'exécution d'agents, des fournisseurs, des modèles (y compris locaux), des niveaux de modèles et des comptes d'IA de l'équipe, ainsi que la répartition des exécutions entre ces comptes sous quotas et plafonds (DD-010, BRD_RES-006), dans le respect des conditions d'utilisation des fournisseurs (BRD_CON-009).
Les déclarations relèvent de la définition de l'usine (DD-015, DD-016) et les valeurs des clés de Skwad (DD-025) ; les budgets et coûts relèvent d'EP-009, les statuts et files d'EP-004, l'isolation d'EP-005. Le modèle de repli (BRD_FR-073), l'affichage et le contrôle des capacités (BRD_FR-074, BRD_FR-096), les zones d'hébergement (BRD_FR-121, BRD_FR-122, BRD_FR-139) et les autres environnements par protocole standard (DD-027) restent à la 1.0.

* `FR-172` : L'usine doit pouvoir exécuter toute étape agent avec GitHub Copilot SDK ou avec Claude Agent SDK, sans qu'aucun des deux soit requis pour faire fonctionner l'usine.
  * Acteur : Usine (système), au bénéfice du concepteur d'usine.
  * Déclencheur : Démarrage d'une étape agent affectée à l'un des deux environnements.
  * Résultat attendu : Une équipe qui ne déclare qu'un seul des deux environnements exécute tous ses processus, y compris les processus de référence (FR-032). Les deux SDK sont intégrés au backend .NET directement ou par un composant d'intégration (CON-001), derrière une interface commune qui permettra d'ajouter d'autres environnements à la 1.0 (DD-027, P19).
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-257, AC-258.
  * Objectifs produit : GOAL-004, GOAL-005.
  * BRD couverts : BRD_FR-071 (environnements d'exécution d'agents), BRD_CON-006, BRD_NFR-014.
* `FR-173` : Skwad doit permettre de déclarer dans la définition de l'usine, au niveau de l'équipe ou d'un projet, les environnements d'exécution d'agents et les fournisseurs de modèles utilisables, chaque fournisseur indiquant l'environnement qui l'utilise et, le cas échéant, son URL de point d'accès.
  * Acteur : Concepteur d'usine.
  * Déclencheur : Écriture ou modification des déclarations dans le dépôt d'usine.
  * Résultat attendu : Seuls les fournisseurs déclarés pour l'équipe, ou pour le projet concerné, peuvent être référencés par les étapes de ce projet ; une référence à un fournisseur non déclaré ou incompatible avec l'environnement de l'étape rend la définition invalide (FR-021). Le niveau Skwad ne déclare aucun fournisseur ni aucun compte (BRD_CON-003). Les clés d'accès restent des secrets gérés par Skwad, désignés par leur nom (FR-023, FR-057).
  * Décision : DD-015, DD-016, DD-025.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-259, AC-260.
  * Objectifs produit : GOAL-004.
  * BRD couverts : BRD_FR-071 (environnements et fournisseurs), BRD_CON-003.
* `FR-174` : Skwad doit permettre de déclarer, pour chaque fournisseur, les modèles utilisables, chacun avec son identifiant chez le fournisseur et les niveaux d'effort de raisonnement qu'il accepte.
  * Acteur : Concepteur d'usine.
  * Déclencheur : Écriture ou modification de la déclaration d'un modèle.
  * Résultat attendu : FR-018 et FR-083 ne peuvent affecter qu'un modèle déclaré, avec un effort qu'il accepte ; toute autre affectation rend la définition invalide (FR-021). La disponibilité réelle du modèle est contrôlée par la validation connectée (FR-027). Le barème de prix du modèle relève d'EP-009 (BRD_FR-111).
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-261.
  * Objectifs produit : GOAL-004.
  * BRD couverts : BRD_FR-071 (modèles).
* `FR-175` : Là où une équipe déclare un modèle exécuté localement et accessible par une URL de point d'accès, l'usine doit pouvoir exécuter une étape agent avec ce modèle sans dépendance à un fournisseur cloud.
  * Acteur : Usine (système), au bénéfice du concepteur d'usine.
  * Déclencheur : Démarrage d'une étape agent affectée à un modèle local.
  * Résultat attendu : L'étape se termine sans aucune requête vers un fournisseur cloud ; le point d'accès déclaré est ajouté aux destinations joignables du projet (FR-061). Un modèle local ne requiert ni compte d'IA ni attestation (FR-177, FR-178) ; une clé reste possible si le point d'accès l'exige.
  * Proposition : Le modèle local est pris en charge par l'interface HTTP de complétion conversationnelle standard de fait (BRD_NFR-015), par l'intermédiaire de celui des deux environnements qui accepte un point d'accès configurable ; la compatibilité de chaque environnement est vérifiée au début du MVP (question 16.i).
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-262, AC-263.
  * Objectifs produit : GOAL-005.
  * BRD couverts : BRD_FR-071 (modèles exécutés localement), BRD_CON-003, BRD_NFR-015.
* `FR-176` : Skwad doit permettre de déclarer des niveaux de modèles nommés, chacun associé par l'équipe ou le projet à un modèle déclaré, et d'affecter une étape agent ou une règle d'affectation (FR-018, FR-083) à un niveau plutôt qu'à un modèle.
  * Acteur : Concepteur d'usine.
  * Déclencheur : Écriture d'une étape, d'une règle d'affectation ou de l'association d'un niveau à un modèle.
  * Résultat attendu : Les processus de référence, fournis au niveau Skwad sans connaître les fournisseurs de l'équipe, référencent des niveaux ; l'équipe les associe à ses modèles. Changer le modèle d'un niveau change toutes les étapes qui le référencent. Un niveau référencé par un processus actif et associé à aucun modèle rend la définition invalide (FR-021). La page de l'exécution affiche le niveau et le modèle résolu (AC-024).
  * Proposition : Skwad fournit trois niveaux nommés « économique », « standard » et « avancé » ; l'équipe peut en déclarer d'autres (question 16.a). Répond au volet « niveaux de modèles » de BRD_RES-006.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-264, AC-265.
  * Objectifs produit : GOAL-004.
  * BRD couverts : BRD_FR-071 (modèles), BRD_FR-015 (processus de référence applicables sans personnalisation).
* `FR-177` : Skwad doit permettre de déclarer, pour un fournisseur, un ou plusieurs comptes d'IA de l'équipe ou d'un projet, chacun désignant par son nom le secret qui porte sa clé d'accès, son type de compte et ses quotas (FR-181).
  * Acteur : Concepteur d'usine.
  * Déclencheur : Écriture ou modification de la déclaration d'un compte dans le dépôt d'usine.
  * Résultat attendu : Plusieurs comptes d'un même fournisseur peuvent servir les exécutions de l'équipe (FR-182) ; chaque compte porte un nom affiché dans Skwad, jamais la valeur de sa clé (FR-057, BRD_NFR-026).
  * Décision : DD-010 ; la capacité repose sur plusieurs comptes d'IA par fournisseur.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-266.
  * Objectifs produit : GOAL-001, GOAL-004.
  * BRD couverts : BRD_FR-071 (clés d'accès), BRD_NFR-010.
* `FR-178` : Si un compte d'IA est déclaré sans attestation de conformité, ou si plusieurs comptes d'un même fournisseur sont déclarés pour une équipe sans que chacun atteste que leur usage conjoint est autorisé, alors Skwad doit refuser d'activer la définition en nommant le compte et l'attestation manquante.
  * Acteur : Usine (système), au bénéfice du concepteur d'usine.
  * Déclencheur : Validation d'une nouvelle définition (FR-019).
  * Résultat attendu : L'attestation déclare que les conditions applicables au compte autorisent (1) son usage automatisé par l'usine pour le compte de l'équipe et (2), le cas échéant, l'usage conjoint de plusieurs comptes du même fournisseur et la répartition des exécutions entre eux ; elle indique la date de vérification des conditions.
    À l'activation, Skwad inscrit au journal d'audit chaque attestation avec le compte et le concepteur d'usine qui a approuvé le changement (FR-020). Skwad contrôle la présence de l'attestation, non sa véracité, qui relève de l'organisation adoptante (BRD_CON-009).
  * Proposition : Attestation déclarée comme champ du compte dans le dépôt d'usine et attribuée par l'approbation du changement ; signalement des attestations datant de plus de 12 mois (question 16.b).
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-267, AC-268, AC-269.
  * Objectifs produit : GOAL-005.
  * BRD couverts : BRD_CON-009, BRD_BR-008.
* `FR-179` : Si un compte d'IA est déclaré avec un type de compte non admis par l'instance, alors Skwad doit refuser d'activer la définition en nommant le compte et son type.
  * Acteur : Usine (système), au bénéfice du concepteur d'usine.
  * Déclencheur : Validation d'une nouvelle définition (FR-019).
  * Résultat attendu : Seuls des comptes dont le type est compatible avec un usage partagé par une équipe servent les exécutions.
  * Proposition : Types de comptes : « organisation » (compte, abonnement ou clé d'API souscrits par une organisation ou une entreprise) et « individuel » (rattaché à une personne). Au MVP, seul le type « organisation » est admis ; les modèles locaux ne requièrent pas de compte (question 16.c).
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-270.
  * Objectifs produit : GOAL-005.
  * BRD couverts : BRD_CON-009.
* `FR-180` : L'usine doit émettre toute requête d'une étape agent vers un fournisseur avec un compte d'IA déclaré par l'équipe propriétaire du projet, au niveau de l'équipe ou de ce projet.
  * Acteur : Usine (système).
  * Déclencheur : Attribution d'un compte à une étape agent (FR-182).
  * Résultat attendu : Aucune requête n'utilise le compte d'une autre équipe, ni le compte déclaré pour un autre projet ; aucun compte n'est partagé au niveau de l'instance au MVP. Faute de compte disponible, l'étape attend (FR-185).
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-271, AC-272.
  * Objectifs produit : GOAL-004.
  * BRD couverts : BRD_FR-071, BRD_CON-003, BRD_CON-009.
* `FR-181` : Skwad doit permettre de déclarer, pour chaque compte d'IA, pour un groupe de comptes qui partagent une même limite chez le fournisseur et pour chaque fournisseur, des quotas de consommation par fenêtre de temps et un plafond d'étapes agent simultanées.
  * Acteur : Concepteur d'usine.
  * Déclencheur : Écriture ou modification des quotas et plafonds dans le dépôt d'usine.
  * Résultat attendu : Les quotas s'expriment en requêtes ou en tokens par minute, par jour ou par mois ; un quota ou un plafond d'une unité non reconnue rend la définition invalide (FR-021). Le plafond d'un fournisseur borne le total des étapes simultanées de l'équipe sur l'ensemble de ses comptes. Ces quotas reproduisent les limites contractuelles du fournisseur et sont distincts des budgets d'IA (EP-009, FR-085).
  * Proposition : Groupes de comptes à quota partagé et unités listées (question 16.k). Répond au volet « quotas et plafonds par fournisseur » de BRD_RES-006.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-273.
  * Objectifs produit : GOAL-001, GOAL-004.
  * BRD couverts : BRD_FR-071, BRD_CON-009.
* `FR-182` : Lorsqu'une étape agent doit démarrer, l'usine doit lui attribuer un compte d'IA du fournisseur requis dont ni le plafond d'étapes simultanées, ni celui de son groupe, ni celui du fournisseur n'est atteint et dont aucun quota déclaré n'est épuisé ni aucune limite signalée en cours (FR-184).
  * Acteur : Usine (système).
  * Déclencheur : Démarrage d'une étape agent.
  * Résultat attendu : Les exécutions simultanées de l'équipe se répartissent entre ses comptes (DD-010) sans dépasser les quotas déclarés ; le compte attribué est consigné dans la chronologie (FR-189).
  * Décision : DD-010.
  * Proposition : Parmi les comptes éligibles, l'usine choisit celui dont la consommation relative de ses quotas sur la fenêtre en cours est la plus faible (question 16.e). L'attribution est faite par étape (question 16.d).
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-266, AC-274.
  * Objectifs produit : GOAL-001.
  * BRD couverts : BRD_FR-071, BRD_FR-027, BRD_CON-009.
* `FR-183` : L'usine doit mettre à la disposition d'une étape agent la clé d'un seul compte d'IA par fournisseur, celui qui lui a été attribué, pour toute la durée de l'étape.
  * Acteur : Usine (système).
  * Déclencheur : Préparation de l'environnement d'une étape agent (FR-056).
  * Résultat attendu : Une étape ne peut ni changer de compte en cours de route ni renvoyer avec un autre compte une requête refusée pour limite de débit ou quota épuisé : aucune rotation de comptes n'est possible au sein d'une étape.
  * Proposition : Au MVP, l'usine contrôle quotas et plafonds au démarrage de chaque étape et suit la consommation rapportée par l'environnement, sans faire transiter les requêtes par un point de contrôle de l'usine (question 16.h).
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-275.
  * Objectifs produit : GOAL-004.
  * BRD couverts : BRD_CON-009, BRD_FR-030, BRD_NFR-026.
* `FR-184` : Si un fournisseur refuse une requête d'une étape pour limite de débit ou quota épuisé, alors l'usine doit tenir le compte concerné pour limité jusqu'à l'échéance indiquée par le fournisseur ou, à défaut, jusqu'à la fin de la fenêtre du quota déclaré, et ne lui attribuer aucune nouvelle étape avant cette échéance.
  * Acteur : Usine (système).
  * Déclencheur : Refus d'une requête signalé par l'environnement d'exécution d'agents.
  * Résultat attendu : Le refus et l'échéance sont consignés dans la chronologie de l'exécution ; l'étape en cours ne poursuit qu'avec son propre compte (FR-183) ; si l'environnement abandonne l'étape, celle-ci attend un compte éligible (FR-185) sans être comptée comme un échec (FR-086) ni consommer de boucle de correction.
  * Proposition : Une étape abandonnée pour limite est relancée depuis l'état enregistré à son début (question 16.d).
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-276.
  * Objectifs produit : GOAL-001.
  * BRD couverts : BRD_CON-009, BRD_BR-009.
* `FR-185` : Pendant qu'aucun compte d'IA éligible (FR-182) ne peut servir une étape agent, l'usine doit maintenir l'exécution au statut « en attente » en affichant sur sa page le fournisseur, le motif « quota » ou « limite de débit » et l'échéance prévue, puis démarrer l'étape sans intervention dès qu'un compte éligible est disponible.
  * Acteur : Usine (système), au bénéfice du porteur d'intention.
  * Déclencheur : Attribution impossible au démarrage ou à la relance d'une étape agent.
  * Résultat attendu : L'attente due aux fournisseurs est visible et distinguée de l'attente due aux plafonds de concurrence (FR-053, FR-054) ; elle n'émet aucune requête et ne consomme aucun budget ; elle ne compte pas comme absence de progrès (BRD_FR-028, 1.0). Les étapes en attente d'un même fournisseur sont servies dans l'ordre d'enregistrement de leur intention.
  * Décision : DD-024 (statut « en attente »).
  * Proposition : Le statut « en attente », défini par DD-024 pour une exécution placée en file, s'applique aussi à une exécution en cours dont l'étape attend un compte (question 16.g).
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-277.
  * Objectifs produit : GOAL-001.
  * BRD couverts : BRD_FR-027, BRD_FR-022, BRD_CON-009.
* `FR-186` : Si une exécution reste « en attente » d'un compte d'IA au-delà du délai maximal d'attente du projet, alors l'usine doit la passer au statut « suspendue » et notifier les concepteurs d'usine de l'équipe en nommant le fournisseur, les comptes limités et l'échéance prévue.
  * Acteur : Usine (système).
  * Déclencheur : Dépassement du délai maximal d'attente.
  * Résultat attendu : L'environnement de l'exécution est libéré (FR-060). La reprise intervient automatiquement dès qu'un compte éligible est disponible, ou à la demande (FR-049) ; une exécution suspendue pour budget atteint (EP-009) ou secret manquant (FR-058) n'est jamais reprise automatiquement.
  * Proposition : Délai maximal d'attente de 60 min par défaut, configurable par projet dans la définition de l'usine ; reprise automatique (question 16.f). Étend le statut « suspendue » du glossaire du BRD à ce cas, comme FR-058.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-278, AC-279.
  * Objectifs produit : GOAL-004.
  * BRD couverts : BRD_FR-022, BRD_BR-007, BRD_BR-010.
* `FR-187` : L'usine doit imputer à chaque budget d'IA applicable (étape, exécution, projet, équipe) la consommation de toutes les requêtes concernées, quels que soient le compte d'IA utilisé et les attentes ou relances intervenues.
  * Acteur : Usine (système).
  * Déclencheur : Consommation rapportée ou estimée d'une étape agent.
  * Résultat attendu : Répartir une exécution sur plusieurs comptes, attendre un quota ou relancer une étape ne permet de dépasser aucun budget ; à l'atteinte d'un budget, l'usine applique la suspension d'EP-009 (BRD_FR-058, FR-085). La consommation d'une requête refusée par le fournisseur est imputée si elle est rapportée.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-280.
  * Objectifs produit : GOAL-004.
  * BRD couverts : BRD_BR-007, BRD_FR-058, BRD_FR-092.
* `FR-188` : Skwad doit afficher aux membres de l'équipe et à l'opérateur plateforme, pour chaque fournisseur déclaré, ses comptes d'IA avec, pour chacun, son type, sa consommation sur chaque fenêtre de quota en cours, ses étapes agent en cours et son état (disponible, plafond atteint, quota épuisé, limité jusqu'à une échéance).
  * Acteur : Concepteur d'usine, porteur d'intention, opérateur plateforme.
  * Déclencheur : Consultation de la configuration de l'équipe ou du projet (FR-025).
  * Résultat attendu : La saturation des comptes, cause possible d'attente (RSK-003), est visible ; la vue affiche aussi les environnements, modèles et niveaux déclarés, sans jamais afficher la valeur d'une clé (BRD_NFR-026). Les mêmes informations sont disponibles par l'API publique (NFR-023).
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-281.
  * Objectifs produit : GOAL-004.
  * BRD couverts : BRD_FR-071, BRD_NFR-026.
* `FR-189` : L'usine doit consigner dans la chronologie de l'exécution, pour chaque étape agent, l'environnement d'exécution d'agents, le fournisseur, le niveau, le modèle et le compte d'IA utilisés.
  * Acteur : Usine (système).
  * Déclencheur : Démarrage d'une étape agent.
  * Résultat attendu : Chaque requête est imputable à un compte nommé de l'équipe ; la chronologie complète l'affichage de AC-024 et anticipe la traçabilité attendue par BRD_FR-072 (1.0).
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-282.
  * Objectifs produit : GOAL-004.
  * BRD couverts : BRD_FR-071, BRD_CON-009.
* `FR-190` : Skwad doit publier avec chaque version, pour chaque environnement d'exécution d'agents pris en charge, la documentation des obligations transférées à l'organisation adoptante : comptes et abonnements requis, déclaration des quotas et points des conditions d'utilisation à vérifier avant l'attestation (FR-178), en particulier pour l'usage automatisé et l'usage conjoint de plusieurs comptes.
  * Acteur : Opérateur plateforme, concepteur d'usine.
  * Déclencheur : Publication d'une version de Skwad.
  * Résultat attendu : La frontière entre ce que Skwad garantit et ce qui relève de l'adoptant est documentée (voir « Partage des responsabilités ») ; Skwad ne qualifie pas juridiquement les conditions d'un fournisseur.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-283.
  * Objectifs produit : GOAL-005.
  * BRD couverts : BRD_CON-009, BRD_CON-003.
* `FR-191` : Lorsque le concepteur d'usine demande le test d'un modèle déclaré, Skwad doit exécuter avec ce modèle une étape agent de test dans un environnement isolé et afficher son résultat ou le motif d'échec rapporté par le fournisseur ou le point d'accès.
  * Acteur : Concepteur d'usine.
  * Déclencheur : Demande de test depuis l'interface web ou l'API.
  * Résultat attendu : Le concepteur vérifie un fournisseur, un modèle local, un compte et sa clé avant d'activer un processus ; le motif d'échec ne contient jamais la valeur de la clé ; la consommation du test est imputée au budget de l'équipe, le compte utilisé respecte FR-182 et le test est inscrit au journal d'audit.
  * Proposition : Action de test fournie au MVP, en complément de la validation connectée (FR-027) (question 16.j).
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-262, AC-284.
  * Objectifs produit : GOAL-005.
  * BRD couverts : BRD_FR-071.

### EP-013 : Mesure des indicateurs clés

TODO (Build) : exigences produit `FR-###`. Règle de mesure des processus enchaînés fixée par DD-012 : délai principal depuis l'intention d'origine, délai secondaire par élément de suivi.

### EP-014 : Domaines réglementés et signal d'adoption

TODO (Build) : exigences produit `FR-###`.

---

## Exigences non fonctionnelles (Non-Functional Requirements)

*Organisées selon les catégories NIST SP 800-160 (voir `requirements-author` : `references/prd/nist-800-160-nfr.md`). Chaque catégorie liste les NFR MUST du BRD à décliner en `NFR-###` produit mesurables pendant Build. Sauf mention contraire, la configuration de référence est celle de DD-011.*

### Performance et capacité (Performance and Capacity)

BRD couverts : BRD_NFR-008, BRD_NFR-009, BRD_NFR-011.

* `NFR-001` : Skwad doit afficher chaque événement d'exécution dans la chronologie en 2 s au plus au 95e centile.
  * Mesure : Délai entre l'émission d'un événement et son affichage dans la chronologie.
  * Seuil : p95 ≤ 2 s.
  * Condition : 50 exécutions simultanées sur la configuration de référence (NFR-004).
  * Vérification : Test de charge instrumenté.
  * Priorité : MUST (MVP).
  * BRD couverts : BRD_NFR-008 (condition renforcée de 20 à 50 exécutions, DD-010).
* `NFR-002` : Skwad doit publier l'accusé de réception d'une intention sur le canal d'origine en 30 s au plus au 95e centile.
  * Mesure : Délai entre la réception de l'événement du canal et la publication de l'accusé.
  * Seuil : p95 ≤ 30 s.
  * Condition : Canaux GitHub et Slack disponibles ; échantillon d'au moins 100 intentions de test.
  * Vérification : Mesure instrumentée sur l'échantillon.
  * Priorité : MUST (MVP).
  * BRD couverts : BRD_NFR-009.
* `NFR-003` : L'usine doit rendre disponible l'environnement de démonstration d'une livraison en 15 min au plus au 90e centile après la fin de la validation automatisée.
  * Mesure : Délai entre la fin de la validation automatisée et la disponibilité du lien de démonstration.
  * Seuil : p90 ≤ 15 min.
  * Condition : Application de référence .NET de DD-011, démonstration provisionnée sur l'hôte Skwad.
  * Vérification : Mesure sur les exécutions de la suite de référence.
  * Priorité : MUST (MVP).
  * BRD couverts : BRD_NFR-011.
* `NFR-029` : Skwad doit publier la confirmation d'une décision sur le canal d'origine en 30 s au plus au 95e centile.
  * Mesure : Délai entre la réception de la décision (clic, commentaire, message, requête de l'interface web ou de l'API) et la publication de la confirmation sur le canal d'origine.
  * Seuil : p95 ≤ 30 s ; sur Slack, prise en compte visible du clic (boutons désactivés ou remplacés) en 3 s au plus, délai de réponse imposé par Slack aux interactions.
  * Condition : Canaux GitHub et Slack disponibles ; échantillon d'au moins 100 décisions de test réparties entre les canaux.
  * Vérification : Mesure instrumentée sur l'échantillon.
  * Priorité : MUST (MVP).
  * Proposition : Seuil aligné sur l'accusé de réception (NFR-002).
  * BRD couverts : BRD_FR-045 (décision confirmée sur le canal).

---

### Fiabilité et résilience (Reliability and Resilience)

BRD couverts : BRD_NFR-021, BRD_NFR-022, BRD_NFR-051.

* `NFR-014` : Une panne de l'instance ne doit entraîner aucune perte d'état d'exécution ni de décision humaine.
  * Mesure : Exécutions reprises à leur première étape non terminée ; décisions enregistrées perdues ; délai de reprise du service.
  * Seuil : 100 % des exécutions reprises ; zéro décision perdue ; service repris en 15 min au plus après le redémarrage.
  * Condition : Arrêt brutal de l'instance pendant 50 exécutions actives sur la configuration de référence (DD-011).
  * Vérification : Test d'injection de panne.
  * Priorité : MUST (MVP).
  * BRD couverts : BRD_NFR-021 (condition renforcée de 20 à 50 exécutions, DD-010).
* `NFR-015` : Les erreurs transitoires doivent être absorbées sans rejouer d'effets externes.
  * Mesure : Nouvelles tentatives par erreur transitoire ; effets externes rejoués.
  * Seuil : Au plus 3 nouvelles tentatives à délai croissant ; interruption après 3 occurrences du même échec non transitoire ; zéro écriture Git ou publication sur un canal rejouée implicitement.
  * Condition : Erreurs simulées des fournisseurs de modèles, de GitHub et de Slack.
  * Vérification : Tests d'injection d'erreurs.
  * Priorité : MUST (MVP).
  * BRD couverts : BRD_NFR-022.
* `NFR-016` : Les environnements d'exécution d'agents orphelins après une panne de l'instance doivent être détectés et libérés.
  * Mesure : Environnements sans exécution active subsistant après le redémarrage.
  * Seuil : Zéro environnement orphelin 1 h après le redémarrage.
  * Condition : Arrêt brutal de l'instance pendant 50 exécutions actives.
  * Vérification : Test d'injection de panne.
  * Priorité : MUST (MVP).
  * BRD couverts : BRD_NFR-051 (condition renforcée de 20 à 50 exécutions, DD-010).
* `NFR-030` : Skwad doit publier chaque relance au plus 15 min après l'expiration du délai de relance, y compris lorsque l'instance était arrêtée à l'échéance.
  * Mesure : Écart entre l'échéance calculée et la publication de la relance ; relances manquées.
  * Seuil : 100 % des relances publiées dans les 15 min suivant l'échéance, ou dans les 15 min suivant la reprise du service si l'instance était arrêtée ; zéro relance manquée ou publiée deux fois.
  * Condition : 100 demandes de validation de test sur horloge simulée, dont 10 avec un arrêt brutal de l'instance couvrant l'échéance.
  * Vérification : Test automatisé avec horloge simulée et injection de panne.
  * Priorité : MUST (MVP).
  * Proposition : Seuil de ponctualité de 15 min.
  * BRD couverts : BRD_FR-090, BRD_NFR-021.

---

### Sécurité (Security)

BRD couverts : BRD_NFR-005, BRD_NFR-024, BRD_NFR-025, BRD_NFR-026, BRD_NFR-027, BRD_NFR-028, BRD_NFR-029, BRD_NFR-030, BRD_NFR-039, BRD_NFR-040, BRD_NFR-041, BRD_NFR-042, BRD_NFR-043, BRD_NFR-044, BRD_NFR-050, BRD_NFR-053.

* `NFR-011` : Le code ajouté ou modifié par une livraison doit satisfaire le profil d'analyse statique de sécurité de Skwad.
  * Mesure : Part des constats détectés sur le code ajouté ou modifié qui sont absents de la révision livrée, par couche ; nombre de constats de sévérité élevée ou critique présents dans la révision livrée.
  * Seuil : 100 % des constats résolus, toutes sévérités, dans les couches domaine et application ; ≥ 80 % des constats résolus dans les autres couches ; zéro constat de sévérité élevée ou critique dans toutes les couches ; profil couvrant au minimum les catégories de l'OWASP Top 10 pour .NET et TypeScript ; aucune dérogation.
  * Condition : Chaque livraison candidate ; constats présents sur la révision d'origine classés hérités (BRD_BR-005) ; couches identifiées comme pour NFR-007 et NFR-008.
  * Vérification : Analyse exécutée par l'usine ; résultat consigné dans le dossier de preuves.
  * Priorité : SHOULD (1.0).
  * BRD couverts : BRD_NFR-006 (profil fixé par DD-018).

* `NFR-017` : Chaque exécution doit être isolée du système hôte et des autres exécutions.
  * Mesure : Accès réussis au système hôte ou à une autre exécution.
  * Seuil : Zéro.
  * Condition : Campagne de tests d'évasion sur la configuration de référence, avec 50 exécutions simultanées.
  * Vérification : Tests d'intrusion automatisés à chaque version.
  * Priorité : MUST (MVP).
  * BRD couverts : BRD_NFR-027.
* `NFR-018` : Les secrets doivent être chiffrés au repos et ne jamais apparaître en clair dans les sorties de Skwad.
  * Mesure : Secrets stockés en clair ; occurrences d'une valeur de secret dans les journaux, chronologies, messages, exports et dossiers de preuves.
  * Seuil : Zéro ; zéro.
  * Condition : Secrets de test injectés dans des exécutions de la suite de référence.
  * Vérification : Inspection du stockage et recherche des valeurs de test dans toutes les sorties.
  * Priorité : MUST (MVP).
  * BRD couverts : BRD_NFR-026, BRD_NFR-041.
* `NFR-019` : Le réseau sortant des exécutions doit être refusé par défaut hors des destinations déclarées (FR-061).
  * Mesure : Connexions réussies vers une destination non déclarée.
  * Seuil : Zéro.
  * Condition : Campagne de tentatives vers des destinations non déclarées.
  * Vérification : Test réseau automatisé.
  * Priorité : MUST (MVP).
  * BRD couverts : BRD_NFR-042.
* `NFR-020` : Les environnements d'agents ne doivent détenir aucun identifiant d'écriture sur la forge ou sur les canaux.
  * Mesure : Identifiants d'écriture présents dans un environnement d'agent.
  * Seuil : Zéro.
  * Condition : Inspection des environnements de toutes les étapes de la suite de référence.
  * Vérification : Inspection automatisée.
  * Priorité : MUST (MVP).
  * BRD couverts : BRD_NFR-043.

* `NFR-022` : Les dépendances livrées doivent être exemptes de vulnérabilités connues de score CVSS supérieur ou égal à 7,0 introduites par le changement.
  * Mesure : Vulnérabilités de score CVSS ≥ 7,0 introduites par le changement dans les livraisons proposées.
  * Seuil : Zéro ; une vulnérabilité présente sur la révision d'origine est classée héritée et donne lieu à une intention de correction (FR-076).
  * Condition : Chaque livraison candidate .NET et TypeScript.
  * Vérification : Analyse de composition logicielle exécutée par l'usine, consignée dans le dossier de preuves.
  * Priorité : MUST (MVP).
  * BRD couverts : BRD_NFR-005.

* `NFR-026` : L'accès à un environnement de démonstration doit être refusé à toute personne autre que le porteur de l'intention, ses délégués désignés et les membres habilités du projet.
  * Mesure : Requêtes d'accès non autorisées acceptées ; liens encore utilisables après la destruction de la démonstration.
  * Seuil : Zéro ; zéro.
  * Condition : Démonstrations sur l'hôte Skwad et sur une infrastructure déclarée ; requêtes d'utilisateurs non authentifiés, de membres d'autres projets, de liens expirés ou révoqués.
  * Vérification : Tests d'accès automatisés dans la suite de référence ; test d'intrusion avant l'ouverture aux équipes pilotes.
  * Priorité : MUST (MVP).
  * BRD couverts : BRD_NFR-050, BRD_NFR-053.
* `NFR-028` : Toute fusion réalisée par l'usine doit porter sur la révision acceptée, validée sur l'état courant de la branche cible.
  * Mesure : Fusions par l'usine dont la révision ou la base diffère de celles couvertes par le dossier de preuves et l'acceptation.
  * Seuil : Zéro.
  * Condition : Commits injectés sur la branche cible et sur la branche dédiée entre l'acceptation et la fusion ; branche cible protégée avec l'exigence d'être à jour avant fusion (fenêtre résiduelle traitée par le risque proposé ci-dessous).
  * Vérification : Tests d'injection de concurrence ; contrôle d'un échantillon de fusions du pilote.
  * Priorité : MUST (MVP).
  * BRD couverts : BRD_BR-013.
* `NFR-031` : Aucune décision ne doit être enregistrée à partir d'une réponse non habilitée, ambiguë, incomplète ou portant sur une autre révision que celle de la demande ouverte.
  * Mesure : Décisions enregistrées pendant une campagne de tests négatifs.
  * Seuil : Zéro.
  * Condition : Chaque version publiée ; cas couverts : compte non associé, utilisateur non habilité, message libre, relecture de la demande de fusion, commentaire modifié, bouton d'un message antérieur, rejet sans catégorie ou sans texte, événement reçu deux fois, décision après une décision déjà enregistrée.
  * Vérification : Suite de tests négatifs automatisés exécutée par l'intégration continue de Skwad.
  * Priorité : MUST (MVP).
  * BRD couverts : BRD_BR-004, BRD_FR-047, BRD_FR-048.
* `NFR-032` : Tout accès à l'interface web et à l'API de Skwad doit être authentifié.
  * Mesure : Points d'accès de l'interface web et de l'API accessibles sans authentification ; comptes locaux actifs sans second facteur enrôlé.
  * Seuil : Zéro, hors vérification de santé et points de réception des événements des canaux, authentifiés par signature (NFR-036) ; authentification par fournisseur OIDC de l'organisation ou par compte local avec second facteur.
  * Condition : Chaque version publiée.
  * Vérification : Tests automatisés couvrant 100 % des points d'accès.
  * Priorité : MUST (MVP).
  * BRD couverts : BRD_NFR-024.
* `NFR-033` : Les données d'une équipe doivent être inaccessibles aux autres équipes et chaque action limitée par le rôle de son auteur.
  * Mesure : Accès inter-équipes réussis ; actions hors rôle réussies ; intentions d'auteurs non habilités ou non associés acceptées.
  * Seuil : Zéro, sur une suite de tests d'autorisation couvrant 100 % des points d'accès, des rôles de la matrice et des canaux.
  * Condition : Instance comportant au moins deux équipes.
  * Vérification : Tests d'autorisation automatisés à chaque version.
  * Priorité : MUST (MVP).
  * BRD couverts : BRD_NFR-025.
* `NFR-034` : Le journal d'audit ne doit pouvoir être ni modifié ni supprimé via l'interface web ou l'API.
  * Mesure : Modifications ou suppressions d'entrées réussies via l'application.
  * Seuil : Zéro, y compris par l'opérateur plateforme ; seule la purge à l'échéance de conservation (NFR-013) retire des entrées.
  * Condition : Journal d'audit de l'instance.
  * Vérification : Tests d'altération par l'interface web et l'API.
  * Priorité : MUST (MVP).
  * BRD couverts : BRD_NFR-028.
* `NFR-035` : Toute altération directe du stockage du journal d'audit doit être détectée.
  * Mesure : Altérations directes (modification, suppression, insertion, réordonnancement) non détectées.
  * Seuil : Zéro ; altération signalée aux opérateurs plateforme au plus tard à la vérification suivante.
  * Condition : Journal d'audit de l'instance, y compris après une purge à l'échéance de conservation.
  * Vérification : Tests d'altération directe du stockage.
  * Proposition : Entrées chaînées par empreinte, chaîne vérifiée chaque jour et à chaque export ; la purge conserve l'empreinte de la dernière entrée purgée (question 15.q).
  * Priorité : MUST (MVP).
  * BRD couverts : BRD_NFR-044.
* `NFR-036` : Skwad doit vérifier la signature de chaque événement entrant des canaux avant d'en résoudre l'auteur.
  * Mesure : Événements entrants acceptés sans signature valide.
  * Seuil : Zéro ; 100 % des événements GitHub et Slack vérifiés.
  * Condition : Points de réception des canaux GitHub et Slack.
  * Vérification : Tests automatisés d'événements non signés ou falsifiés.
  * Priorité : MUST (MVP).
  * BRD couverts : BRD_NFR-040.

TODO (Build) : autres `NFR-###` produit de sécurité (BRD_NFR-029, BRD_NFR-030, BRD_NFR-039).

---

### Confidentialité (Privacy)

BRD couverts : BRD_NFR-032 (conservation des données d'exécution, SHOULD 1.0), BRD_NFR-045 (conservation de l'audit) ; contenu du signal d'adoption (BRD_FR-099).

* `NFR-012` : Skwad doit purger les données d'exécution à l'échéance de leur durée de conservation, configurable par catégorie.
  * Mesure : Données présentes au-delà de leur durée de conservation.
  * Seuil : Défauts de 7 jours pour les journaux détaillés et les prompts, et de 1 an pour les dossiers de preuves ; zéro donnée conservée plus de 24 h au-delà de son échéance.
  * Condition : Toute instance ; durées modifiables par l'opérateur plateforme.
  * Vérification : Test de purge sur des données datées.
  * Priorité : SHOULD (1.0).
  * BRD couverts : BRD_NFR-032 (défauts fixés par DD-019).
* `NFR-013` : Skwad doit conserver le journal d'audit au moins 1 an par défaut.
  * Mesure : Durée de conservation effective du journal d'audit.
  * Seuil : ≥ 1 an par défaut ; aucune configuration ne peut descendre sous 1 an sans action explicite de l'opérateur plateforme, elle-même inscrite à l'audit.
  * Condition : Toute instance.
  * Vérification : Inspection de la configuration et test de purge.
  * Priorité : MUST (MVP).
  * BRD couverts : BRD_NFR-045.

---

### Scalabilité et élasticité (Scalability and Elasticity)

BRD couverts : BRD_NFR-010, BRD_NFR-046 (1.0).

* `NFR-004` : Une instance Skwad doit traiter au moins 50 exécutions simultanées au MVP sans dégrader NFR-001.
  * Mesure : Nombre d'exécutions simultanées tenues.
  * Seuil : ≥ 50, hors ressources de calcul des agents et des fournisseurs de modèles (BRD_DD-038).
  * Condition : Configuration de référence ; exécutions réparties sur au moins trois projets.
  * Vérification : Test de charge.
  * Priorité : MUST (MVP).
  * BRD couverts : BRD_NFR-010 (seuil relevé de 20 à 50, DD-010).
* `NFR-005` : L'usine doit traiter au moins 20 exécutions simultanées d'un même projet sans dégrader NFR-001.
  * Mesure : Nombre d'exécutions simultanées tenues pour un seul projet.
  * Seuil : ≥ 20, avec un plafond de concurrence du projet (BRD_FR-027) réglé à 20 ; au-delà du plafond, les exécutions attendent en file.
  * Condition : Configuration de référence ; un seul projet actif.
  * Vérification : Test de charge.
  * Priorité : MUST (MVP).
  * BRD couverts : BRD_NFR-010, BRD_FR-027.
* `NFR-006` : Une instance Skwad doit traiter au moins 100 exécutions simultanées à la 1.0 sans dégrader NFR-001.
  * Mesure : Nombre d'exécutions simultanées tenues.
  * Seuil : ≥ 100, hors ressources de calcul des agents et des fournisseurs de modèles (BRD_DD-038).
  * Condition : Configuration de référence de la 1.0, à documenter avec la révision du PRD pour la 1.0 (DD-002).
  * Vérification : Test de charge.
  * Priorité : SHOULD (1.0).
  * BRD couverts : BRD_NFR-046 (seuil relevé de 50 à 100, DD-010).
* `NFR-039` : L'usine doit répartir les étapes agent simultanées d'un projet entre les comptes d'IA déclarés jusqu'à la somme de leurs plafonds.
  * Mesure : Nombre d'étapes agent simultanées tenues sur un fournisseur simulé.
  * Seuil : 20 étapes simultanées avec 4 comptes simulés au plafond de 5 chacun, sans dépasser aucun plafond ; aucune étape en attente tant qu'un compte éligible existe.
  * Condition : Configuration de référence ; fournisseur simulé, hors ressources des fournisseurs réels (BRD_DD-038).
  * Vérification : Test de charge, conjoint à celui de NFR-005.
  * Priorité : MUST (MVP).
  * Proposition : Rend vérifiable l'hypothèse de capacité de DD-010 indépendamment des quotas réels (RSK-003).
  * BRD couverts : BRD_NFR-010.

---

### Maintenabilité et exploitabilité (Maintainability and Operability)

BRD couverts : BRD_NFR-001, BRD_NFR-002, BRD_NFR-004 (qualité des livraisons de l'usine), BRD_NFR-012, BRD_NFR-033.

* `NFR-007` : Chaque livraison comportant du code .NET doit satisfaire le profil de qualité .NET de skraft-plugin.
  * Mesure : Score de mutation, couverture des lignes, tests ignorés, avertissements de compilation, violations des règles de dépendances.
  * Seuil : Mutation 100 % sur le cœur (domaine et application) et ≥ 80 % sur les frontières (API et infrastructure) ; couverture des lignes du cœur 100 % ; zéro test ignoré ou désactivé ; zéro avertissement de compilation ; zéro violation des règles de dépendances ; aucune dérogation.
  * Condition : Livraison candidate proposée à la validation humaine ; mesures complètes sur le code ajouté ou modifié ; écarts présents sur la révision d'origine classés hérités (BRD_BR-005).
  * Vérification : Exécution des gates par l'usine et contrôle déterministe du dossier de preuves.
  * Priorité : MUST (MVP).
  * BRD couverts : BRD_NFR-001.
* `NFR-008` : Chaque livraison comportant du code TypeScript doit satisfaire le profil de qualité TypeScript de Skwad, aux seuils de skraft-plugin.
  * Mesure : Score de mutation, couverture des lignes, tests ignorés, erreurs de typage et de lint, mesures des critères visuels.
  * Seuil : Mutation 100 % sur le cœur (logique métier et gestion d'état) et ≥ 80 % sur les frontières (composants d'interface, adaptateurs d'API) ; couverture des lignes du cœur 100 % ; zéro test ignoré ; zéro erreur de typage strict ; zéro erreur de lint du profil ; chaque critère visuel mesuré dans un navigateur réel ; aucune dérogation.
  * Condition : Identique à NFR-007.
  * Vérification : Exécution des gates par l'usine et contrôle du dossier de preuves.
  * Priorité : MUST (MVP).
  * BRD couverts : BRD_NFR-002 (seuils provisoires rendus définitifs, DD-009).
* `NFR-009` : Le code de Skwad doit satisfaire le profil de qualité .NET (NFR-007) pour son backend et le profil TypeScript (NFR-008) pour tout code TypeScript de Skwad.
  * Mesure : Mesures de NFR-007 et NFR-008 sur le dépôt de Skwad.
  * Seuil : Seuils de NFR-007 et NFR-008.
  * Condition : Chaque demande de fusion du dépôt de Skwad.
  * Vérification : Gates exécutés par l'intégration continue du projet Skwad.
  * Priorité : MUST (MVP).
  * BRD couverts : BRD_NFR-033.

* `NFR-021` : Chaque livraison proposée à la validation humaine doit disposer d'un dossier de preuves complet et vérifié.
  * Mesure : Livraisons proposées dont le dossier de preuves est incomplet.
  * Seuil : Zéro ; toute pièce manquante rend la livraison non vérifiable et empêche sa proposition (FR-073).
  * Condition : Toutes les livraisons de la suite de référence et des équipes pilotes.
  * Vérification : Contrôle déterministe avant proposition ; audit d'un échantillon pour GOAL-003.
  * Priorité : MUST (MVP).
  * BRD couverts : BRD_NFR-004.

* `NFR-027` : Les environnements de démonstration doivent être détruits automatiquement après la décision du porteur ou au bout de 7 jours.
  * Mesure : Délai entre l'échéance (décision enregistrée, remplacement, arrêt ou 7 jours) et la libération effective des ressources avec révocation des liens.
  * Seuil : Proposition : 1 h au plus ; zéro démonstration active plus de 7 jours et 1 h après sa mise à disposition (question 13.h).
  * Condition : Configuration de référence (DD-011), y compris après un redémarrage brutal de l'instance.
  * Vérification : Test de destruction sur des démonstrations datées ; test d'injection de panne.
  * Priorité : MUST (MVP).
  * BRD couverts : BRD_NFR-012.

---

### Observabilité (Observability)

BRD couverts : aucune NFR MUST dédiée ; exigences fonctionnelles BRD_FR-049 à BRD_FR-051 (EP-009) et latence BRD_NFR-008.

TODO (Build) : événements, métriques et traces minimaux du MVP.

---

### Utilisabilité et accessibilité (Usability and Accessibility)

BRD couverts : BRD_NFR-020.

TODO (Build) : langues retenues au MVP.

---

### Compatibilité et interopérabilité (Compatibility and Interoperability)

BRD couverts : BRD_NFR-013, BRD_NFR-014, BRD_NFR-015, BRD_NFR-016.

* `NFR-010` : Une définition de l'usine valide pour une version majeure du schéma doit rester activable sans modification par toutes les versions de Skwad qui prennent en charge cette version majeure.
  * Mesure : Définitions d'exemple et de référence refusées après une mise à jour de Skwad.
  * Seuil : Zéro refus à version majeure de schéma identique ; une version majeure retirée est annoncée dans les notes de version au moins une version mineure de Skwad à l'avance.
  * Condition : Exemples de FR-028 et processus de référence de chaque version publiée, rejoués sur la version suivante.
  * Vérification : Test de non-régression du schéma dans l'intégration continue de Skwad.
  * Priorité : MUST (MVP).
  * Proposition : Garantit qu'une mise à jour de Skwad ne casse pas la configuration des équipes (DD-015).
  * BRD couverts : BRD_FR-011.
* `NFR-023` : Toute action disponible dans l'interface web doit l'être par l'API publique documentée de Skwad, et les événements des exécutions doivent être diffusés en continu par cette API.
  * Mesure : Part des actions de l'interface web disponibles par l'API ; délai de diffusion d'un événement.
  * Seuil : 100 % ; événement diffusé dans le délai de NFR-001.
  * Condition : Chaque version publiée ; description de l'API publiée avec la version.
  * Vérification : Tests de bout en bout de l'interface rejoués par l'API ; contrôle de couverture de la description.
  * Priorité : MUST (MVP).
  * Décision : DD-027 (recherche build-01, P16). L'accès à l'API est authentifié et limité par rôle (BRD_NFR-024, BRD_NFR-025).
  * BRD couverts : BRD_NFR-024.

* `NFR-037` : Toutes les capacités MUST de l'usine doivent fonctionner avec GitHub Copilot SDK et avec Claude Agent SDK, sans que l'un des deux soit requis.
  * Mesure : Réussite de la suite de conformité des environnements d'exécution d'agents (processus de référence, effort de raisonnement, profil d'outils, résultat structuré, report ou estimation des coûts, comptes et quotas).
  * Seuil : 100 % des cas réussis avec chacun des deux environnements déclaré seul.
  * Condition : Chaque version de Skwad ; configuration de référence (DD-011).
  * Vérification : Suite de conformité exécutée en intégration continue.
  * Priorité : MUST (MVP).
  * BRD couverts : BRD_NFR-014, BRD_CON-006.
* `NFR-038` : L'usine doit pouvoir utiliser des modèles exécutés localement sans dépendance à un fournisseur cloud.
  * Mesure : Exécution réussie d'une étape agent avec un modèle local, réseau sortant limité au point d'accès déclaré.
  * Seuil : Au moins une interface HTTP de complétion conversationnelle standard de fait, configurable par URL de point d'accès ; zéro requête vers un fournisseur cloud.
  * Condition : Modèle local sur le réseau de l'adoptant.
  * Vérification : Test d'intégration.
  * Priorité : MUST (MVP).
  * BRD couverts : BRD_NFR-015, BRD_CON-003.
* `NFR-040` : L'usine ne doit ni dépasser un quota ou un plafond déclaré, ni contourner une limite signalée par un fournisseur, ni utiliser le compte d'une autre équipe.
  * Mesure : Étapes attribuées à un compte au plafond, au quota épuisé ou limité ; requêtes refusées pour limite puis renvoyées avec un autre compte ; requêtes émises avec un compte d'une autre équipe ou d'un autre projet.
  * Seuil : Zéro pour chacune des trois mesures.
  * Condition : Campagne avec un fournisseur simulé appliquant quotas et limites de débit, au moins deux équipes et trois comptes par fournisseur.
  * Vérification : Tests d'intégration en intégration continue ; contrôle de la chronologie.
  * Priorité : MUST (MVP).
  * BRD couverts : BRD_CON-009.

TODO (Build) : autres `NFR-###` produit (BRD_NFR-013, BRD_NFR-016).

---

### Portabilité (Portability)

BRD couverts : BRD_NFR-036 (MVP), BRD_NFR-038 (1.0).

* `NFR-024` : Un opérateur plateforme doit pouvoir installer Skwad en auto-hébergement sur un hôte unique en 60 min au plus.
  * Mesure : Durée entre le téléchargement et la première intention traitée.
  * Seuil : ≤ 60 min.
  * Condition : Hôte Linux x86_64 ou arm64 doté d'un moteur de conteneurs, sans service hébergé par l'éditeur ; au moins 3 opérateurs n'ayant jamais installé Skwad.
  * Vérification : Test d'installation chronométré.
  * Priorité : MUST (MVP).
  * BRD couverts : BRD_NFR-036.
* `NFR-025` : Skwad doit être déployable sur un cluster Kubernetes, les environnements d'exécution des agents et les démonstrations étant alors créés comme des charges de travail isolées du cluster.
  * Mesure : Déploiement documenté et testé ; exigences d'isolation (NFR-017) et de réseau (NFR-019) vérifiées sur le cluster.
  * Seuil : Déploiement réussi ; zéro écart à NFR-017 et NFR-019.
  * Condition : Cluster Kubernetes avec base de données externe à l'instance et politiques réseau prises en charge.
  * Vérification : Test de déploiement et campagnes de NFR-017 et NFR-019 sur le cluster.
  * Priorité : SHOULD (1.0).
  * Décision : DD-027, confirmée le 2026-10-17 (question 12.a) ; au MVP, les environnements d'agents sont des conteneurs de l'hôte (CON-002).
  * BRD couverts : BRD_NFR-038.

---

## Contraintes (Constraints)

Les contraintes BRD_CON-001 à BRD_CON-009 s'appliquent intégralement au PRD (licence AGPL-3.0, auto-hébergement, agnosticisme des fournisseurs, calendrier, canaux GitHub et Slack, environnements GitHub Copilot SDK et Claude Agent SDK, licences compatibles, absence de reprise d'éléments tiers, respect des conditions d'utilisation des plateformes).

* `CON-001` : Le backend de Skwad est développé en .NET.
  * Source : Décision du sponsor (DD-007).
  * Périmètre concerné : Technologie.
  * Non-négociabilité : Choix technologique fixé pour le MVP et la 1.0.
  * Catégorie : Technique.
  * Impact : Conception ; les SDK des environnements d'exécution d'agents (BRD_CON-006) doivent être utilisables depuis .NET, directement ou par un composant d'intégration ; qualité mesurée par NFR-009.

* `CON-002` : Au MVP, les environnements d'exécution des agents et les démonstrations provisionnées par Skwad sont des conteneurs du moteur de conteneurs de l'hôte Skwad.
  * Source : Décision du sponsor (DD-027).
  * Périmètre concerné : Isolation (EP-005), démonstration (EP-007).
  * Non-négociabilité : Valable pour le MVP ; Kubernetes (NFR-025) et les bacs à sable distants arrivent à la 1.0.
  * Catégorie : Technique.
  * Impact : Capacité bornée par l'hôte de référence (RSK-001) ; l'isolation doit être conçue derrière une interface permettant d'ajouter ces fournisseurs sans modifier les processus.

TODO (Build) : autres contraintes produit `CON-###` éventuelles (par exemple, obligations réglementaires issues de BRD_OQ-005 et BRD_OQ-019).

---

## Modèles de processus (Process Models)

Le processus cible de bout en bout est modélisé dans le BRD (section Modèles de processus). Vue de l'enchaînement des épics du MVP :

```mermaid
flowchart LR
    EP001[EP-001 Réception] --> EP002[EP-002 Clarification]
    EP002 --> EP004[EP-004 Orchestration]
    EP003[EP-003 Processus] --> EP004
    EP004 --> EP005[EP-005 Isolation]
    EP005 --> EP006[EP-006 Validation automatisée]
    EP006 --> EP007[EP-007 Livraison et démonstration]
    EP007 --> EP008[EP-008 Validation humaine]
    EP008 -->|rejet motivé| EP004
    EP008 -->|acceptation| EP007
    EP008 --> EP010[EP-010 Apprentissage]
    EP010 --> EP003
    EP009[EP-009 Observabilité et coûts] -.-> EP004
    EP011[EP-011 Administration] -.-> EP001
    EP011 -.-> EP002
    EP011 -.-> EP003
    EP011 -.-> EP008
    EP012[EP-012 Fournisseurs] -.-> EP004
    EP013[EP-013 Indicateurs] -.-> EP008
    EP014[EP-014 Conformité et adoption] -.-> EP001
```

---

## Critères d'acceptation (Acceptance Criteria)

Rédigés au format Gherkin (Étant donné / Quand / Alors), comme dans le BRD ; les exigences `FR-###` suivent le format EARS. Chaque `AC-###` indique les `FR-###` couverts et, le cas échéant, les `BRD_AC-###` repris ou raffinés. Statut initial : Not Started.

### Critères : EP-001 Réception et suivi des intentions

* `AC-001` : Étant donné un dépôt GitHub rattaché à un projet et un porteur d'intention habilité, Quand le porteur crée une issue portant le libellé de déclenchement configuré, Alors Skwad enregistre une intention à l'état « reçue » et publie dans l'issue un accusé de réception contenant l'identifiant et le lien de la page de l'intention, dans le délai de NFR-002.
  * Couvre : FR-001, FR-004.
  * Reprend : BRD_AC-001.
  * Statut : Not Started.
* `AC-002` : Étant donné une issue sans libellé de déclenchement dans un dépôt rattaché à un projet, Quand un porteur d'intention habilité lui ajoute ce libellé, Alors Skwad enregistre une intention rattachée à cette issue.
  * Couvre : FR-001.
  * Statut : Not Started.
* `AC-003` : Étant donné un dépôt GitHub rattaché à aucun projet, Quand une issue y reçoit le libellé de déclenchement, Alors aucune intention n'est enregistrée et Skwad ne publie aucun message dans l'issue.
  * Couvre : FR-001.
  * Statut : Not Started.
* `AC-004` : Étant donné un canal Slack lié à un projet et un porteur d'intention habilité, Quand le porteur publie un message de premier niveau mentionnant l'application Skwad, Alors Skwad enregistre une intention et répond dans le fil du message avec l'identifiant et le lien de la page de l'intention, dans le délai de NFR-002.
  * Couvre : FR-002, FR-004.
  * Reprend : BRD_AC-002.
  * Statut : Not Started.
* `AC-005` : Étant donné une intention active issue d'un message Slack, Quand un porteur mentionne l'application Skwad dans le fil de ce message, Alors aucune nouvelle intention n'est enregistrée et le message apparaît dans l'historique de l'intention existante.
  * Couvre : FR-002, FR-011.
  * Statut : Not Started.
* `AC-006` : Étant donné un utilisateur authentifié ayant le rôle porteur d'intention dans un projet, Quand il envoie le formulaire d'intention avec ce projet et une description, Alors l'interface affiche la page de l'intention créée avec son identifiant et l'état « reçue ».
  * Couvre : FR-003, FR-004.
  * Reprend : BRD_AC-003.
  * Statut : Not Started.
* `AC-007` : Étant donné un utilisateur ayant le rôle porteur d'intention dans le projet A et le rôle observateur dans le projet B, Quand il ouvre le formulaire d'intention puis envoie une requête forcée ciblant le projet B, Alors le formulaire ne propose que le projet A et Skwad refuse la requête sans enregistrer d'intention.
  * Couvre : FR-003, FR-005.
  * Statut : Not Started.
* `AC-008` : Étant donné un dépôt GitHub rattaché à un projet, Quand une issue y reçoit le libellé de déclenchement de la part d'un compte GitHub associé à aucun porteur d'intention de l'équipe, Alors aucune intention n'est enregistrée, Skwad publie dans l'issue le motif du refus et le journal d'audit contient le refus.
  * Couvre : FR-005.
  * Statut : Not Started.
* `AC-009` : Étant donné une intention soumise depuis GitHub ou Slack, Quand elle passe successivement aux états « clarification demandée », « production démarrée », « acceptée », « rejetée » et « mise en production », Alors Skwad publie sur le canal d'origine un message par transition, indiquant le nouvel état et le lien de la page de l'intention.
  * Couvre : FR-006.
  * Reprend : BRD_AC-112.
  * Statut : Not Started.
* `AC-010` : Étant donné une intention soumise depuis Slack, Quand sa livraison devient prête à valider, Alors Skwad publie dans le fil d'origine un message contenant le lien de l'environnement de démonstration et le lien du dossier de preuves.
  * Couvre : FR-006, FR-007.
  * Reprend : BRD_AC-004.
  * Statut : Not Started.
* `AC-011` : Étant donné une intention soumise depuis GitHub, Quand son exécution est déclarée en échec, Alors Skwad publie dans l'issue d'origine un commentaire indiquant l'échec et son motif.
  * Couvre : FR-006, FR-008.
  * Reprend : BRD_AC-005.
  * Statut : Not Started.
* `AC-012` : Étant donné une intention soumise depuis l'interface web, Quand elle passe à l'état « production démarrée », Alors la page de l'intention affiche ce nouvel état et l'ajoute à l'historique.
  * Couvre : FR-006, FR-009.
  * Statut : Not Started.
* `AC-013` : Étant donné une intention issue d'une issue GitHub et ayant changé deux fois d'état, Quand un membre de l'équipe du projet consulte sa page, Alors la page affiche l'état courant, le projet, le lien vers l'issue et les deux changements d'état horodatés ; Quand une personne extérieure à l'équipe demande la même page, Alors Skwad refuse l'accès.
  * Couvre : FR-009.
  * Statut : Not Started.
* `AC-014` : Étant donné une issue GitHub portant le libellé de déclenchement, Quand deux événements identiques pour cette issue sont reçus simultanément, puis un troisième après un redémarrage de l'instance, Alors une seule intention et au plus une exécution existent pour cette issue.
  * Couvre : FR-010.
  * Reprend : BRD_AC-156.
  * Statut : Not Started.
* `AC-015` : Étant donné une intention active issue d'une issue GitHub, Quand GitHub renvoie l'événement d'étiquetage de cette issue, Alors l'historique de l'intention contient l'événement répété avec son horodatage de réception.
  * Couvre : FR-011.
  * Statut : Not Started.
* `AC-016` : Étant donné une issue dont l'intention est à l'état « mise en production », Quand un porteur d'intention habilité retire puis remet le libellé de déclenchement, Alors Skwad enregistre une nouvelle intention dont la page renvoie à l'intention précédente.
  * Couvre : FR-012.
  * Statut : Not Started.
* `AC-017` : Étant donné une intention soumise depuis Slack et Slack rendu indisponible, Quand l'intention passe à l'état « production démarrée », Alors l'intention et son exécution sont à l'état « production démarrée » et la page de l'intention signale l'échec de publication.
  * Couvre : FR-013.
  * Statut : Not Started.

* `AC-040` : Étant donné une intention à l'état « production démarrée » issue d'une issue GitHub, Quand l'issue est fermée, Alors l'intention et son exécution restent à l'état « production démarrée » et l'historique de l'intention contient la fermeture horodatée.
  * Couvre : FR-031.
  * Statut : Not Started.

### Critères : EP-002 Clarification et dérivation de la spécification

* `AC-049` : Étant donné une intention dont la description omet le comportement attendu en cas d'erreur, Quand l'usine vérifie sa complétude, Alors l'intention passe à l'état « clarification demandée », le porteur reçoit sur le canal d'origine une question portant sur ce comportement, et aucune étape de production n'a démarré.
  * Couvre : FR-038.
  * Reprend : BRD_AC-006.
  * Statut : Not Started.
* `AC-050` : Étant donné une intention dont le résultat attendu, le périmètre et le comportement en cas d'erreur sont identifiés sans contradiction, Quand l'usine vérifie sa complétude, Alors aucune question n'est publiée et la dérivation de la spécification démarre.
  * Couvre : FR-038.
  * Statut : Not Started.
* `AC-051` : Étant donné une intention Slack à l'état « clarification demandée », Quand le porteur répond dans le fil sans mentionner l'application, Alors la réponse apparaît dans l'historique de l'intention et l'usine vérifie de nouveau sa complétude.
  * Couvre : FR-039.
  * Statut : Not Started.
* `AC-052` : Étant donné une intention GitHub à l'état « clarification demandée », Quand une personne qui n'est pas porteur d'intention de l'équipe commente l'issue, Alors le commentaire est consigné dans l'historique mais l'intention reste à l'état « clarification demandée » sans nouvelle vérification.
  * Couvre : FR-039.
  * Statut : Not Started.
* `AC-053` : Étant donné une borne de 3 tours de clarification, Quand la troisième réponse du porteur laisse le périmètre contradictoire, Alors l'intention passe à l'état « en échec » et le canal d'origine reçoit la liste des éléments encore manquants.
  * Couvre : FR-040.
  * Statut : Not Started.
* `AC-054` : Étant donné une intention complète, Quand l'usine termine la dérivation de la spécification, Alors la page de l'intention affiche une spécification versionnée comportant le résultat attendu, le périmètre, le comportement en cas d'erreur et au moins un critère d'acceptation identifié.
  * Couvre : FR-041.
  * Reprend : BRD_AC-007.
  * Statut : Not Started.
* `AC-055` : Étant donné une spécification dérivée d'une intention et de deux réponses de clarification, Quand le porteur consulte la spécification, Alors chaque critère d'acceptation affiche le passage de l'intention ou de la réponse dont il découle.
  * Couvre : FR-042.
  * Statut : Not Started.
* `AC-056` : Étant donné une spécification comportant plusieurs critères d'acceptation, Quand l'usine dérive les scénarios de validation, Alors chaque critère est relié à au moins un scénario versionné et l'étape de dérivation n'est pas une étape productrice de la même exécution.
  * Couvre : FR-043.
  * Reprend : BRD_AC-008.
  * Statut : Not Started.
* `AC-057` : Étant donné une exécution dont les scénarios de validation sont dérivés, Quand l'étape productrice démarre, Alors son environnement contient la spécification et ne contient aucun scénario de validation, et le dépôt du projet n'en contient aucun.
  * Couvre : FR-044.
  * Statut : Not Started.
* `AC-058` : Étant donné une spécification dont un critère d'acceptation (« l'interface doit être agréable ») ne peut être relié à aucun scénario exécutable, Quand la dérivation des scénarios se termine, Alors aucune étape de production ne démarre et le porteur reçoit une question portant sur ce critère.
  * Couvre : FR-045.
  * Statut : Not Started.

* `AC-059` : Étant donné l'intention « exporter les factures du mois en CSV », Quand l'étape de dérivation propose un critère « l'export est aussi disponible en Excel », Alors ce critère est absent de la spécification et la page de l'intention l'affiche comme « critère écarté ».
  * Couvre : FR-042.
  * Statut : Not Started.

### Critères : EP-003 Définition de l'usine sous forme de fichiers

* `AC-018` : Étant donné une équipe dont le dépôt d'usine est déclaré, Quand un concepteur d'usine intègre un changement qui ajoute un fichier de processus valide, Alors Skwad active une nouvelle version identifiée par la révision Git intégrée et le processus apparaît dans la configuration de l'équipe.
  * Couvre : FR-014, FR-019.
  * Reprend : BRD_AC-013.
  * Statut : Not Started.
* `AC-019` : Étant donné deux dépôts d'usine décrivant la même définition, l'un dans un seul fichier et l'autre réparti sur plusieurs fichiers, Quand Skwad active chacun d'eux, Alors la définition affichée est identique pour les deux.
  * Couvre : FR-014.
  * Statut : Not Started.
* `AC-020` : Étant donné un dépôt d'usine qui ne déclare aucun processus, Quand un porteur soumet une intention pour un projet de l'équipe, Alors l'exécution utilise le processus de référence fourni par Skwad.
  * Couvre : FR-015.
  * Statut : Not Started.
* `AC-021` : Étant donné un délai d'attente de l'intégration continue de 30 min au niveau de l'équipe et de 45 min au niveau du projet A, Quand le concepteur consulte la configuration des projets A et B, Alors le projet A affiche 45 min avec le niveau projet comme origine et le projet B affiche 30 min avec le niveau équipe comme origine.
  * Couvre : FR-015, FR-025.
  * Statut : Not Started.
* `AC-022` : Étant donné un fichier de processus déclarant une étape agent, une commande déterministe, une décision humaine, une transition conditionnelle et une boucle bornée à 3 itérations, Quand la définition est activée, Alors la vue du processus affiche le type de chaque étape, la condition de la transition et la borne de 3 itérations.
  * Couvre : FR-016.
  * Reprend : BRD_AC-127.
  * Statut : Not Started.
* `AC-023` : Étant donné un fichier d'instructions référencé par deux processus, Quand un concepteur d'usine intègre une modification de ce fichier, Alors les exécutions démarrées ensuite par l'un ou l'autre processus utilisent les nouvelles instructions.
  * Couvre : FR-017.
  * Statut : Not Started.
* `AC-024` : Étant donné une étape agent affectée à un modèle d'un fournisseur configuré pour l'équipe, Quand une exécution atteint cette étape, Alors l'étape utilise ce modèle avec l'effort de raisonnement déclaré et la page de l'exécution affiche le fournisseur, le modèle et l'effort.
  * Couvre : FR-018.
  * Statut : Not Started.
* `AC-025` : Étant donné une version active issue de la révision R2, Quand un concepteur d'usine intègre une révision qui annule R2, Alors Skwad active une nouvelle version dont le contenu est identique à la version précédant R2.
  * Couvre : FR-019.
  * Statut : Not Started.
* `AC-026` : Étant donné un changement du dépôt d'usine intégré par un utilisateur ayant le seul rôle porteur d'intention, Quand Skwad détecte l'intégration, Alors la version active reste inchangée, les concepteurs d'usine de l'équipe sont notifiés et le journal d'audit contient le refus.
  * Couvre : FR-020.
  * Statut : Not Started.
* `AC-027` : Étant donné un fichier de processus dont une boucle n'a pas de borne d'itérations, Quand le changement est intégré, Alors Skwad refuse l'activation, la version active reste inchangée et le message désigne le fichier, la ligne de la boucle et le motif.
  * Couvre : FR-021.
  * Reprend : BRD_AC-015.
  * Statut : Not Started.
* `AC-028` : Étant donné un fichier de processus dont une étape agent référence un fichier d'instructions inexistant, Quand le changement est intégré, Alors Skwad refuse l'activation et désigne l'étape et la référence en cause.
  * Couvre : FR-021.
  * Statut : Not Started.
* `AC-029` : Étant donné une définition qui fixe le score de mutation du cœur .NET à 90 %, Quand le changement est intégré, Alors Skwad refuse l'activation et désigne le seuil et la valeur minimale de 100 % (NFR-007).
  * Couvre : FR-022.
  * Statut : Not Started.
* `AC-030` : Étant donné un fichier qui renseigne une valeur littérale dans le champ de clé d'accès d'un fournisseur, Quand le changement est intégré, Alors Skwad refuse l'activation et le message d'erreur désigne le fichier et le champ sans contenir la valeur.
  * Couvre : FR-023.
  * Statut : Not Started.
* `AC-031` : Étant donné une exécution démarrée avec la version issue de la révision R1, Quand une version issue de la révision R2 est activée pendant l'exécution, Alors l'exécution termine avec R1 et sa page affiche R1.
  * Couvre : FR-024.
  * Reprend : BRD_AC-016.
  * Statut : Not Started.
* `AC-032` : Étant donné un membre de l'équipe ayant le rôle porteur d'intention, Quand il consulte la configuration d'un projet, Alors Skwad affiche la définition active sans proposer de la modifier.
  * Couvre : FR-025.
  * Statut : Not Started.
* `AC-033` : Étant donné une proposition d'amélioration produite par l'usine, Quand elle est soumise, Alors une demande de fusion existe dans le dépôt d'usine avec sa justification, et la version active reste inchangée tant qu'un concepteur d'usine ne l'a pas intégrée.
  * Couvre : FR-026.
  * Statut : Not Started.
* `AC-034` : Étant donné une copie locale d'un dépôt d'usine contenant une boucle sans borne, Quand le concepteur exécute la commande de validation, Alors la commande signale la même erreur que celle d'AC-027 et se termine en échec.
  * Couvre : FR-027.
  * Statut : Not Started.
* `AC-035` : Étant donné une version publiée de Skwad, Quand on compare sa documentation à son schéma de définition, Alors chaque type de fichier et chaque champ du schéma sont documentés, et chaque exemple complet est activé sans erreur.
  * Couvre : FR-028.
  * Statut : Not Started.
* `AC-036` : Étant donné une étape agent en cours, Quand l'agent tente de lire ou de cloner le dépôt d'usine depuis son environnement d'exécution, Alors l'accès est refusé et l'environnement ne contient aucun fichier du dépôt d'usine autre que les instructions de l'étape en cours.
  * Couvre : FR-029.
  * Statut : Not Started.

* `AC-037` : Étant donné une skill déclarée au niveau de l'équipe et attachée à l'étape « implémentation » d'un processus, Quand une exécution atteint cette étape, Alors l'agent dispose de la skill et la page de l'exécution liste la skill et la révision du dépôt d'usine dont elle provient.
  * Couvre : FR-030.
  * Statut : Not Started.
* `AC-038` : Étant donné une skill attachée uniquement à l'étape de l'agent juge, Quand l'agent producteur de la même exécution s'exécute, Alors son environnement ne contient pas cette skill.
  * Couvre : FR-029, FR-030.
  * Statut : Not Started.
* `AC-039` : Étant donné une étape agent qui référence une skill absente du dépôt d'usine et une skill dont le fichier `SKILL.md` n'a pas de description, Quand le changement est intégré, Alors Skwad refuse l'activation et désigne les deux erreurs avec leur fichier et leur motif.
  * Couvre : FR-021, FR-030.
  * Statut : Not Started.

* `AC-112` : Étant donné une copie locale d'un dépôt d'usine dont une étape référence un secret « cle-registre » absent de l'équipe, Quand le concepteur exécute la commande de validation en mode connecté, Alors la commande signale le secret manquant et se termine en échec ; en mode hors ligne, elle ne signale pas cette erreur.
  * Couvre : FR-027.
  * Statut : Not Started.
* `AC-113` : Étant donné une étape de production déclarée en lecture seule, Quand l'agent tente de modifier un fichier du dépôt du projet, Alors la modification est refusée et consignée dans le journal de l'exécution.
  * Couvre : FR-081.
  * Statut : Not Started.
* `AC-114` : Étant donné une définition qui attribue le profil lecture-écriture à une étape de jugement, Quand le changement est intégré, Alors Skwad refuse l'activation et désigne l'étape et le profil en cause.
  * Couvre : FR-081.
  * Statut : Not Started.
* `AC-115` : Étant donné une étape de revue dont le résultat déclare un champ « verdict » et une transition vers l'étape de correction lorsque ce champ vaut « changements demandés », Quand la revue renvoie ce verdict, Alors l'exécution passe à l'étape de correction.
  * Couvre : FR-082.
  * Statut : Not Started.
* `AC-116` : Étant donné une étape dont le résultat déclaré exige un champ « verdict », Quand l'agent termine sans fournir ce champ, Alors l'étape est en échec et aucune transition de succès n'est empruntée.
  * Couvre : FR-082.
  * Statut : Not Started.

* `AC-117` : Étant donné une règle affectant le modèle M1 à toutes les étapes et une règle affectant M2 au groupe « revue », Quand une exécution atteint une étape du groupe « revue » puis une étape de production, Alors la première utilise M2 et la seconde M1.
  * Couvre : FR-083.
  * Statut : Not Started.
* `AC-118` : Étant donné une étape à laquelle s'appliquent une règle d'équipe et une affectation explicite, Quand le concepteur consulte la définition du projet, Alors l'étape affiche le modèle de l'affectation explicite et indique qu'elle l'emporte sur la règle d'équipe.
  * Couvre : FR-083.
  * Statut : Not Started.
* `AC-119` : Étant donné un fragment « revue complète » importé par deux processus, Quand un concepteur d'usine intègre une modification du fragment, Alors les deux processus sont activés dans une nouvelle version contenant la modification.
  * Couvre : FR-084.
  * Statut : Not Started.
* `AC-120` : Étant donné deux fragments qui s'importent mutuellement, Quand le changement est intégré, Alors Skwad refuse l'activation et désigne l'import circulaire.
  * Couvre : FR-084.
  * Statut : Not Started.
* `AC-121` : Étant donné une étape dont le budget est de 2 USD, Quand sa consommation atteint 2 USD, Alors aucune nouvelle requête n'est émise pour cette étape et l'exécution est suspendue avec ce motif.
  * Couvre : FR-085.
  * Statut : Not Started.
* `AC-122` : Étant donné une étape déclarant 2 nouvelles tentatives puis une transition vers l'étape « diagnostic », Quand l'étape échoue 3 fois, Alors l'exécution passe à l'étape « diagnostic ».
  * Couvre : FR-086.
  * Statut : Not Started.
* `AC-123` : Étant donné une étape déclarant 1 nouvelle tentative et aucune transition d'échec, Quand l'étape échoue 2 fois, Alors l'échec suit la boucle de correction du processus et aucune transition de succès n'est empruntée.
  * Couvre : FR-086.
  * Statut : Not Started.

### Critères : EP-003 Processus de référence

* `AC-041` : Étant donné un projet .NET rattaché à un dépôt existant doté d'une suite de tests et une équipe sans processus déclaré, Quand une intention d'évolution complète est soumise, Alors l'usine applique le processus d'évolution de référence et produit une demande de fusion sur une branche dédiée, avec son dossier de preuves.
  * Couvre : FR-032.
  * Reprend : BRD_AC-017.
  * Statut : Not Started.
* `AC-042` : Étant donné le processus d'évolution de référence, Quand le concepteur d'usine le consulte, Alors la vue affiche dans l'ordre les étapes de FR-032 avec leur type, et une boucle de correction bornée à 3 itérations.
  * Couvre : FR-032.
  * Statut : Not Started.
* `AC-043` : Étant donné une intention signalant une anomalie reproductible et une règle sélectionnant le processus de correction, Quand l'usine applique ce processus, Alors le dossier de preuves contient un test reproduisant l'anomalie, en échec sur la révision d'origine et en succès sur la révision livrée.
  * Couvre : FR-033.
  * Reprend : BRD_AC-018.
  * Statut : Not Started.
* `AC-044` : Étant donné un test de reproduction écrit par l'étape dédiée, Quand l'étape de correction modifie une assertion de ce test, Alors l'usine rejette la livraison candidate et désigne le test modifié.
  * Couvre : FR-034.
  * Statut : Not Started.
* `AC-045` : Étant donné une intention de correction dont l'anomalie ne se reproduit pas sur la révision d'origine, Quand la boucle du processus de correction est épuisée, Alors l'intention passe à l'état « clarification demandée », le canal d'origine reçoit la liste des informations manquantes et aucune demande de fusion n'est créée.
  * Couvre : FR-035.
  * Statut : Not Started.
* `AC-046` : Étant donné une règle de sélection associant le libellé « bug » au processus de correction, Quand une issue portant les libellés de déclenchement et « bug » est enregistrée comme intention, Alors l'usine applique le processus de correction et le message « production démarrée » indique ce processus et sa version.
  * Couvre : FR-036.
  * Statut : Not Started.
* `AC-047` : Étant donné une intention soumise depuis Slack pour un projet doté de règles de sélection par libellé, Quand la production démarre, Alors l'usine applique le processus d'évolution de référence et la page de l'intention l'indique.
  * Couvre : FR-036.
  * Statut : Not Started.
* `AC-048` : Étant donné deux équipes A et B sans processus déclaré, Quand l'équipe A intègre une copie du processus d'évolution de référence, sous le même nom, dont la boucle de correction est bornée à 5, Alors les exécutions de l'équipe A utilisent la borne de 5 et celles de l'équipe B la borne de 3.
  * Couvre : FR-037.
  * Statut : Not Started.

### Critères : EP-004 Orchestration des exécutions

* `AC-060` : Étant donné une intention complète dont les scénarios sont dérivés, Quand l'usine démarre la production, Alors une exécution identifiée rattachée à l'intention est créée et chacun de ses changements de statut apparaît horodaté dans l'ordre chronologique.
  * Couvre : FR-046.
  * Reprend : BRD_AC-022.
  * Statut : Not Started.
* `AC-061` : Étant donné un dépôt rattaché à un projet, Quand une branche y est poussée sans qu'aucune intention ne s'y rattache, Alors aucune exécution n'est créée.
  * Couvre : FR-046.
  * Statut : Not Started.
* `AC-062` : Étant donné une exécution terminée dont la livraison est déclarée non conforme, Quand un membre de l'équipe consulte l'exécution, Alors le statut « terminée » et le verdict « non conforme » sont affichés séparément.
  * Couvre : FR-047.
  * Reprend : BRD_AC-122.
  * Statut : Not Started.
* `AC-063` : Étant donné une exécution en cours à sa troisième étape, Quand un membre de l'équipe ouvre sa page, Alors la page affiche le statut, l'absence de verdict, le processus et la révision de la définition, l'étape en cours, et le type, le statut et la durée de chaque étape.
  * Couvre : FR-048.
  * Statut : Not Started.
* `AC-064` : Étant donné une exécution en échec après la 4e étape terminée d'un processus de 6 étapes, Quand un concepteur d'usine de l'équipe demande sa reprise, Alors l'exécution reprend à la 5e étape avec la même révision de la définition, sans réexécuter les étapes 1 à 4.
  * Couvre : FR-049.
  * Reprend : BRD_AC-023.
  * Statut : Not Started.
* `AC-065` : Étant donné une exécution en échec après 3 boucles de correction, Quand un opérateur plateforme demande sa reprise, Alors l'usine dispose de nouveau de 3 boucles de correction et le journal d'audit contient la reprise et son auteur.
  * Couvre : FR-049.
  * Statut : Not Started.
* `AC-066` : Étant donné une exécution arrêtée, Quand un concepteur d'usine demande sa reprise, Alors Skwad refuse la demande en indiquant que le statut est définitif et aucune étape ne redémarre.
  * Couvre : FR-050.
  * Statut : Not Started.
* `AC-067` : Étant donné 3 exécutions en cours, Quand l'instance est arrêtée brutalement puis redémarrée, Alors chacune reprend automatiquement à sa première étape non terminée, sans intervention humaine.
  * Couvre : FR-051.
  * Statut : Not Started.
* `AC-068` : Étant donné une exécution en cours, Quand un porteur d'intention de l'équipe, autre que l'auteur de l'intention, l'arrête en saisissant un motif, Alors l'exécution passe au statut « arrêtée » en 60 s au plus sans nouvelle requête vers un modèle, l'intention passe à l'état « arrêtée » et le canal d'origine reçoit le motif.
  * Couvre : FR-052.
  * Reprend : BRD_AC-025.
  * Statut : Not Started.
* `AC-069` : Étant donné une exécution en cours, Quand un utilisateur ayant le seul rôle observateur dans l'équipe demande son arrêt, ou qu'un porteur d'intention de l'équipe la demande sans motif, Alors Skwad refuse la demande et l'exécution reste en cours.
  * Couvre : FR-052.
  * Statut : Not Started.
* `AC-070` : Étant donné un projet dont le plafond de concurrence est de 3, Quand 5 intentions démarrent leur production, Alors 3 exécutions se déroulent simultanément dans des espaces de travail distincts et les 2 autres restent « en attente » jusqu'à libération d'une place.
  * Couvre : FR-053.
  * Reprend : BRD_AC-028.
  * Statut : Not Started.
* `AC-071` : Étant donné deux exécutions en attente des intentions I1 puis I2, enregistrées dans cet ordre, Quand une place se libère, Alors l'exécution de I1 démarre, et la page de I2 affiche la position 1 dans la file.
  * Couvre : FR-053.
  * Statut : Not Started.
* `AC-072` : Étant donné un plafond d'instance de 4 et deux projets dont le plafond est de 3, Quand chacun des projets démarre 3 productions, Alors 4 exécutions se déroulent simultanément sur l'instance et 2 restent « en attente ».
  * Couvre : FR-054.
  * Statut : Not Started.

### Critères : EP-005 Isolation des exécutions et secrets

* `AC-073` : Étant donné deux exécutions simultanées d'un même projet, Quand une étape de la première tente de lire un fichier de l'espace de travail de la seconde ou du système hôte, Alors la lecture échoue.
  * Couvre : FR-055.
  * Reprend : BRD_AC-030.
  * Statut : Not Started.
* `AC-074` : Étant donné une tentative de lecture refusée hors de l'environnement isolé d'une exécution, Quand un membre de l'équipe consulte le journal de cette exécution, Alors la tentative y figure.
  * Couvre : FR-055.
  * Reprend : BRD_AC-124.
  * Statut : Not Started.
* `AC-075` : Étant donné une définition qui déclare un secret pour la seule étape de déploiement de la démonstration, Quand une étape agent de production liste ses variables d'environnement et ses fichiers, Alors ce secret n'y figure pas.
  * Couvre : FR-056.
  * Reprend : BRD_AC-031.
  * Statut : Not Started.
* `AC-076` : Étant donné une étape à laquelle un secret est déclaré, Quand cette étape se termine et que l'étape suivante démarre dans le même environnement, Alors le secret n'est plus accessible.
  * Couvre : FR-056.
  * Statut : Not Started.
* `AC-077` : Étant donné un secret enregistré par un concepteur d'usine, Quand un membre de l'équipe consulte la configuration du projet ou exporte le journal d'audit, Alors seul le nom du secret apparaît, jamais sa valeur.
  * Couvre : FR-057.
  * Statut : Not Started.
* `AC-078` : Étant donné une étape qui déclare le secret « cle-registre » absent de l'équipe, Quand l'exécution atteint cette étape, Alors l'exécution passe au statut « suspendue » avec un motif nommant « cle-registre », sans requête vers un modèle ; Quand le secret est créé puis la reprise demandée, Alors l'étape démarre.
  * Couvre : FR-058.
  * Statut : Not Started.
* `AC-079` : Étant donné une exécution arrêtée par un membre habilité, Quand l'arrêt est enregistré, Alors en 60 s au plus son environnement isolé est libéré et ses accès temporaires ne permettent plus aucune opération.
  * Couvre : FR-059.
  * Reprend : BRD_AC-157.
  * Statut : Not Started.
* `AC-080` : Étant donné une exécution terminée, Quand 60 s se sont écoulées depuis la fin, Alors aucun environnement isolé ni accès temporaire ne subsiste pour cette exécution.
  * Couvre : FR-059.
  * Statut : Not Started.
* `AC-081` : Étant donné une exécution suspendue après sa 3e étape terminée, Quand l'exécution reste suspendue, Alors aucun environnement isolé n'existe pour elle ; Quand elle est reprise, Alors la 4e étape démarre dans un nouvel environnement contenant les résultats des étapes 1 à 3.
  * Couvre : FR-060.
  * Statut : Not Started.
* `AC-082` : Étant donné un projet dont la liste de destinations ne contient pas un hôte donné, Quand une étape tente de joindre cet hôte, Alors la connexion échoue et la tentative figure dans le journal de l'exécution.
  * Couvre : FR-061.
  * Statut : Not Started.
* `AC-083` : Étant donné une étape agent en cours, Quand on inspecte son environnement, Alors il ne contient aucun identifiant permettant d'écrire sur la forge ou de publier sur un canal, et le commit produit par l'étape est envoyé par Skwad avec la référence de l'exécution et de l'étape.
  * Couvre : FR-062.
  * Statut : Not Started.

### Critères : EP-006 Validation automatisée et dossier de preuves

* `AC-084` : Étant donné une livraison candidate .NET dont le score de mutation du cœur, mesuré sur le code ajouté ou modifié, est de 97 %, Quand l'usine exécute les quality gates, Alors la livraison est déclarée non conforme et renvoyée en correction.
  * Couvre : FR-063.
  * Reprend : BRD_AC-032.
  * Statut : Not Started.
* `AC-085` : Étant donné une livraison candidate TypeScript comportant un test marqué comme ignoré, Quand l'usine exécute les quality gates, Alors la livraison est déclarée non conforme.
  * Couvre : FR-063.
  * Reprend : BRD_AC-033.
  * Statut : Not Started.
* `AC-086` : Étant donné une base existante dont un test échoue déjà sur la révision d'origine, Quand ce test échoue aussi sur la livraison candidate, Alors le dossier de preuves classe cet échec « hérité » et la livraison n'est pas bloquée pour ce motif.
  * Couvre : FR-064.
  * Reprend : BRD_AC-043.
  * Statut : Not Started.
* `AC-087` : Étant donné un gate en échec parce qu'un registre de paquets déclaré est indisponible, Quand l'usine classe l'échec, Alors l'échec est classé « dû à l'environnement » dans le dossier de preuves.
  * Couvre : FR-064.
  * Reprend : BRD_AC-088.
  * Statut : Not Started.
* `AC-088` : Étant donné une révision d'origine contenant déjà une dépendance affectée d'une vulnérabilité de score CVSS 8,1, Quand l'usine analyse la livraison candidate, Alors la vulnérabilité est classée héritée dans le dossier de preuves et la livraison n'est pas bloquée pour ce motif.
  * Couvre : FR-064.
  * Reprend : BRD_AC-095.
  * Statut : Not Started.
* `AC-089` : Étant donné un gate dont l'échec est classé « dû à l'environnement », Quand l'usine traite cet échec, Alors le gate est exécuté de nouveau au plus 3 fois sans consommer de boucle de correction.
  * Couvre : FR-065.
  * Reprend : BRD_AC-096.
  * Statut : Not Started.
* `AC-090` : Étant donné un gate qui échoue pour cause d'environnement à chacune de ses 3 nouvelles tentatives, Quand l'usine statue, Alors le résultat du gate est « non vérifiable » et la livraison n'est pas proposée à la validation humaine.
  * Couvre : FR-065.
  * Statut : Not Started.
* `AC-091` : Étant donné une livraison candidate, Quand l'usine exécute ses scénarios de validation, Alors le dossier de preuves identifie les étapes ou commandes exécutantes, dont aucune n'a participé à la production de la livraison.
  * Couvre : FR-066.
  * Reprend : BRD_AC-114.
  * Statut : Not Started.
* `AC-092` : Étant donné une exécution en cours, Quand un agent producteur tente de lire un scénario de validation de l'intention, Alors l'accès est refusé.
  * Couvre : FR-066.
  * Reprend : BRD_AC-035.
  * Statut : Not Started.
* `AC-093` : Étant donné une limite de 3 boucles de correction et une livraison candidate dont un scénario échoue lors de la 1re évaluation, Quand l'usine termine l'évaluation, Alors la livraison est renvoyée en correction avec le constat d'échec.
  * Couvre : FR-067.
  * Reprend : BRD_AC-036.
  * Statut : Not Started.
* `AC-094` : Étant donné une livraison candidate dont un gate échoue encore à l'issue de la 3e boucle de correction autorisée, Quand l'usine termine cette boucle, Alors l'exécution est déclarée en échec avec la liste des constats ouverts.
  * Couvre : FR-068.
  * Reprend : BRD_AC-037.
  * Statut : Not Started.
* `AC-095` : Étant donné une livraison candidate dont un gate échoue encore à l'issue de la 3e boucle de correction autorisée, Quand l'usine termine cette boucle, Alors aucune demande de fusion n'est marquée prête pour cette livraison.
  * Couvre : FR-068.
  * Reprend : BRD_AC-117.
  * Statut : Not Started.
* `AC-096` : Étant donné un scénario en échec sur le critère « le fichier contient toutes les factures du mois », Quand la livraison est renvoyée en correction, Alors l'étape productrice reçoit ce critère, le résultat attendu et le résultat observé, et son environnement ne contient pas le scénario.
  * Couvre : FR-067.
  * Statut : Not Started.
* `AC-097` : Étant donné une livraison candidate pour laquelle la revue indépendante relève un constat de sévérité moyenne, Quand l'usine statue sur la livraison, Alors la livraison n'est pas proposée à la validation tant que ce constat reste ouvert.
  * Couvre : FR-069.
  * Reprend : BRD_AC-038.
  * Statut : Not Started.
* `AC-098` : Étant donné une livraison candidate soumise à la revue indépendante, Quand la revue se termine, Alors le dossier de preuves comporte une conclusion pour chacun des axes intégrité des tests, frontières d'architecture et lisibilité métier.
  * Couvre : FR-069.
  * Reprend : BRD_AC-115.
  * Statut : Not Started.
* `AC-099` : Étant donné une spécification qui ne demande aucune suppression de test, Quand une livraison candidate supprime une assertion d'un test existant, Alors l'usine rejette la livraison et désigne le test concerné.
  * Couvre : FR-070.
  * Reprend : BRD_AC-039.
  * Statut : Not Started.
* `AC-100` : Étant donné une intention demandant de retirer la fonction d'export PDF et une spécification dont un critère désigne ce retrait, Quand la livraison candidate supprime les tests de l'export PDF, Alors la livraison n'est pas rejetée pour ce motif.
  * Couvre : FR-070.
  * Statut : Not Started.
* `AC-101` : Étant donné le périmètre d'écriture par défaut d'un projet, Quand une livraison candidate modifie une définition de pipeline sans critère de la spécification désignant ce fichier, Alors l'usine rejette la livraison et désigne le fichier hors périmètre.
  * Couvre : FR-071.
  * Reprend : BRD_AC-040.
  * Statut : Not Started.
* `AC-102` : Étant donné une livraison candidate proposée à la validation, Quand le porteur ouvre son dossier de preuves, Alors chaque critère d'acceptation y apparaît avec ses scénarios, ses résultats de tests, la révision Git et un verdict parmi conforme, non conforme ou non vérifiable, et le dossier est téléchargeable.
  * Couvre : FR-072.
  * Reprend : BRD_AC-041.
  * Statut : Not Started.
* `AC-103` : Étant donné une livraison candidate dont le résultat d'un gate obligatoire est absent du dossier de preuves, Quand l'usine contrôle la complétude du dossier, Alors la livraison est déclarée non vérifiable, n'est pas proposée à la validation et la page de l'exécution désigne la pièce manquante.
  * Couvre : FR-073.
  * Statut : Not Started.
* `AC-104` : Étant donné une livraison candidate qui ajoute une dépendance externe, Quand l'usine soumet cette décision à la ratification, Alors elle est ratifiée ou refusée par un agent distinct de l'agent producteur, sans qu'aucune ratification humaine ne soit demandée.
  * Couvre : FR-074.
  * Reprend : BRD_AC-094.
  * Statut : Not Started.
* `AC-105` : Étant donné une décision d'architecture significative ratifiée, Quand le porteur ouvre le dossier de preuves de la livraison, Alors la décision y figure avec son contexte, ses alternatives, ses conséquences et l'identité de l'agent ratificateur.
  * Couvre : FR-075.
  * Reprend : BRD_AC-102.
  * Statut : Not Started.
* `AC-106` : Étant donné une vulnérabilité héritée de score CVSS 8,1 détectée sur deux livraisons candidates successives d'un même projet, Quand l'usine traite la seconde détection, Alors une seule intention de correction existe pour cette vulnérabilité dans le projet.
  * Couvre : FR-076.
  * Reprend : BRD_AC-111.
  * Statut : Not Started.
* `AC-107` : Étant donné un projet dont la définition désigne un concepteur d'usine, Quand une intention de correction est créée automatiquement, Alors son porteur est ce concepteur d'usine.
  * Couvre : FR-077.
  * Reprend : BRD_AC-103.
  * Statut : Not Started.
* `AC-108` : Étant donné une intention de correction créée automatiquement, Quand un membre de l'équipe la consulte, Alors elle comporte un lien vers la livraison sur laquelle la vulnérabilité a été détectée, et cette livraison renvoie vers l'intention.
  * Couvre : FR-078.
  * Reprend : BRD_AC-104.
  * Statut : Not Started.
* `AC-109` : Étant donné un agent de revue en cours d'exécution, Quand il tente d'écrire dans la livraison candidate qu'il juge, Alors l'écriture est refusée et consignée dans le journal de l'exécution.
  * Couvre : FR-079.
  * Reprend : BRD_AC-155.
  * Statut : Not Started.
* `AC-110` : Étant donné une livraison candidate modifiée pendant sa revue, Quand la revue se termine, Alors son verdict est marqué invalidé et la revue est reprise sur la révision courante.
  * Couvre : FR-080.
  * Reprend : BRD_AC-165.
  * Statut : Not Started.
* `AC-111` : Étant donné une livraison candidate modifiée pendant sa revue, Quand la modification est constatée, Alors le journal d'audit contient une entrée décrivant cette modification.
  * Couvre : FR-080.
  * Reprend : BRD_AC-182.
  * Statut : Not Started.

### Critères : EP-007 Livraison, démonstration et intégrité de la fusion

* `AC-124` : Étant donné une exécution de code dont la production a démarré, Quand l'usine pousse son premier commit, Alors ce commit se trouve sur une branche dédiée à l'intention et une demande de fusion en brouillon de cette branche vers la branche cible du projet existe.
  * Couvre : FR-087.
  * Statut : Not Started.
* `AC-125` : Étant donné une exécution dont la demande de fusion est en brouillon, Quand une étape agent produit de nouveaux commits, Alors l'usine les pousse sur la même branche dédiée, attribués à l'exécution et à l'étape, et la demande reste en brouillon.
  * Couvre : FR-087.
  * Statut : Not Started.
* `AC-126` : Étant donné une demande de fusion dont la révision R dispose d'un dossier de preuves, Quand un membre de l'équipe consulte sa description, Alors elle contient le lien de la page de l'intention et le lien du dossier de preuves de R, et d'aucune autre révision.
  * Couvre : FR-088.
  * Statut : Not Started.
* `AC-127` : Étant donné une livraison candidate conforme, Quand l'usine la livre, Alors une demande de fusion prête (non brouillon) existe sur une branche dédiée du dépôt de l'équipe et sa description contient le lien du dossier de preuves.
  * Couvre : FR-089.
  * Reprend : BRD_AC-044.
  * Statut : Not Started.
* `AC-128` : Étant donné une exécution dont un échec bloquant persiste à la dernière boucle de correction, Quand l'usine la déclare en échec, Alors sa demande de fusion est toujours en brouillon.
  * Couvre : FR-089, FR-092.
  * Statut : Not Started.
* `AC-129` : Étant donné une demande de fusion prête, Quand l'usine y pousse une nouvelle révision, Alors la demande repasse en brouillon et n'est de nouveau prête que lorsque cette révision est prête à valider.
  * Couvre : FR-090.
  * Statut : Not Started.
* `AC-130` : Étant donné une exécution dont la demande de fusion est ouverte, Quand un utilisateur habilité arrête l'exécution avec un motif, Alors la demande est fermée sans fusion et porte un commentaire indiquant ce motif.
  * Couvre : FR-091.
  * Statut : Not Started.
* `AC-131` : Étant donné une exécution déclarée en échec, Quand un membre de l'équipe consulte sa demande de fusion, Alors elle est ouverte en brouillon et porte un commentaire indiquant le motif de l'échec et le lien de la page de l'intention.
  * Couvre : FR-092.
  * Statut : Not Started.
* `AC-132` : Étant donné une révision au verdict conforme, aux vérifications de l'équipe conclues sans échec bloquant et dont tous les scénarios ont réussi sur la démonstration, Quand la dernière de ces conditions est remplie, Alors l'intention passe à l'état « livraison prête à valider » et le message de FR-006 contient le lien de la démonstration et celui du dossier de preuves.
  * Couvre : FR-093.
  * Statut : Not Started.
* `AC-133` : Étant donné une révision au verdict conforme dont les scénarios rejoués sur la démonstration ne sont pas tous terminés, Quand les vérifications de l'équipe se concluent sans échec, Alors l'intention ne passe pas à l'état « livraison prête à valider ».
  * Couvre : FR-093.
  * Statut : Not Started.
* `AC-134` : Étant donné une livraison candidate conforme de révision R, Quand l'usine déploie l'environnement de démonstration, Alors la révision exposée par cet environnement est R.
  * Couvre : FR-094.
  * Reprend : BRD_AC-045.
  * Statut : Not Started.
* `AC-135` : Étant donné une démonstration déployée pour la révision R, Quand un membre de l'équipe consulte la page de l'intention, Alors elle affiche le lien de la démonstration et l'identifiant de R.
  * Couvre : FR-094.
  * Statut : Not Started.
* `AC-136` : Étant donné un projet sans infrastructure de démonstration déclarée, Quand l'usine déploie l'environnement de démonstration d'une livraison, Alors l'environnement est provisionné sur l'hôte Skwad.
  * Couvre : FR-095.
  * Reprend : BRD_AC-091.
  * Statut : Not Started.
* `AC-137` : Étant donné un projet ayant déclaré une infrastructure de démonstration, Quand l'usine déploie l'environnement de démonstration d'une livraison, Alors l'environnement est provisionné sur cette infrastructure.
  * Couvre : FR-095.
  * Reprend : BRD_AC-092.
  * Statut : Not Started.
* `AC-138` : Étant donné une définition de l'usine dont un projet de code ne déclare pas comment démarrer sa démonstration, Quand la définition est validée, Alors la validation échoue en nommant ce projet.
  * Couvre : FR-096.
  * Statut : Not Started.
* `AC-139` : Étant donné une démonstration provisionnée sur l'hôte Skwad, Quand un utilisateur non authentifié ou n'appartenant pas au projet la demande, Alors l'accès est refusé.
  * Couvre : FR-097.
  * Statut : Not Started.
* `AC-140` : Étant donné une démonstration provisionnée sur l'hôte Skwad, Quand le porteur de l'intention authentifié par Skwad suit le lien publié sur le canal d'origine, Alors il accède à la démonstration.
  * Couvre : FR-097.
  * Statut : Not Started.
* `AC-141` : Étant donné une démonstration provisionnée sur l'infrastructure déclarée par l'équipe et détruite, Quand quelqu'un utilise le lien publié pour cette démonstration, Alors l'accès est refusé.
  * Couvre : FR-098.
  * Statut : Not Started.
* `AC-142` : Étant donné un environnement de démonstration déployé, Quand l'usine y rejoue les scénarios de validation, Alors la validation humaine n'est sollicitée que si tous les scénarios réussissent sur cet environnement.
  * Couvre : FR-099.
  * Reprend : BRD_AC-046.
  * Statut : Not Started.
* `AC-143` : Étant donné un scénario qui échoue sur la démonstration, Quand l'usine enregistre ce résultat, Alors la livraison est renvoyée en correction en consommant une boucle et aucune sollicitation humaine n'est émise.
  * Couvre : FR-099.
  * Statut : Not Started.
* `AC-144` : Étant donné une démonstration active, Quand la décision du porteur sur la livraison est enregistrée, Alors la démonstration est détruite et ses liens refusés dans le délai de NFR-027.
  * Couvre : FR-100.
  * Statut : Not Started.
* `AC-145` : Étant donné une démonstration mise à disposition depuis 7 jours sans décision du porteur, Quand l'échéance est atteinte, Alors la démonstration est détruite et la destruction figure dans l'historique de l'intention.
  * Couvre : FR-100.
  * Statut : Not Started.
* `AC-146` : Étant donné une démonstration de la révision R, Quand la démonstration d'une révision plus récente de la même livraison devient disponible, Alors la démonstration de R est détruite.
  * Couvre : FR-100.
  * Statut : Not Started.
* `AC-147` : Étant donné un hôte Skwad dont le plafond de démonstrations actives est atteint, Quand une nouvelle démonstration doit être déployée, Alors elle est placée en file et la chronologie de l'exécution affiche l'attente.
  * Couvre : FR-101.
  * Statut : Not Started.
* `AC-148` : Étant donné une livraison conforme dont la demande de fusion fait l'objet de vérifications d'intégration continue de l'équipe encore en cours, Quand l'usine s'apprête à solliciter la validation humaine, Alors aucune sollicitation n'est émise avant la conclusion de ces vérifications et la chronologie affiche l'attente.
  * Couvre : FR-102.
  * Reprend : BRD_AC-136.
  * Statut : Not Started.
* `AC-149` : Étant donné une livraison conforme dont la demande de fusion ne fait l'objet d'aucune vérification d'intégration continue de l'équipe, Quand l'usine s'apprête à solliciter la validation, Alors la sollicitation est émise et le dossier de preuves signale l'absence de vérification.
  * Couvre : FR-103.
  * Reprend : BRD_AC-190.
  * Statut : Not Started.
* `AC-150` : Étant donné des vérifications d'intégration continue de l'équipe encore en cours au terme du délai d'attente configuré, Quand ce délai expire, Alors le concepteur d'usine reçoit un signalement nommant la livraison.
  * Couvre : FR-104.
  * Reprend : BRD_AC-191.
  * Statut : Not Started.
* `AC-151` : Étant donné un projet dont la définition de l'usine fixe le délai d'attente à 60 min, Quand des vérifications de l'équipe sont en cours depuis 45 min, Alors aucun signalement n'est émis.
  * Couvre : FR-104.
  * Statut : Not Started.
* `AC-152` : Étant donné une étape agent en cours depuis plus longtemps que le délai d'attente de l'intégration continue du projet, Quand ce délai est dépassé, Alors l'étape n'est ni interrompue ni signalée au titre de ce délai.
  * Couvre : FR-104.
  * Statut : Not Started.
* `AC-153` : Étant donné un délai d'attente expiré et signalé, Quand les vérifications de l'équipe sont toujours en cours, Alors la livraison n'est pas proposée à la validation humaine et l'exécution reste en cours.
  * Couvre : FR-104.
  * Statut : Not Started.
* `AC-154` : Étant donné une demande de fusion dont une vérification d'intégration continue de l'équipe échoue alors qu'elle réussit sur la révision d'origine, Quand l'usine classe l'échec, Alors il est classé « introduit » et la livraison est renvoyée en correction sans sollicitation humaine.
  * Couvre : FR-105.
  * Reprend : BRD_AC-137.
  * Statut : Not Started.
* `AC-155` : Étant donné l'échec d'une vérification d'intégration continue de l'équipe dont le résultat sur la révision d'origine n'est pas exposé, Quand l'usine classe cet échec, Alors il est classé « introduit ».
  * Couvre : FR-105.
  * Reprend : BRD_AC-192.
  * Statut : Not Started.
* `AC-156` : Étant donné une vérification de l'équipe qui échoue sur la demande de fusion comme sur la révision d'origine, Quand l'usine classe l'échec, Alors il est classé « hérité », consigné dans le dossier de preuves et ne bloque pas la proposition à la validation.
  * Couvre : FR-105.
  * Statut : Not Started.
* `AC-157` : Étant donné une vérification de l'équipe dont l'échec est classé dû à l'environnement et qui échoue encore après les nouvelles tentatives de NFR-015, Quand la dernière tentative se termine, Alors aucune boucle de correction n'a été consommée et le résultat est déclaré non vérifiable.
  * Couvre : FR-106.
  * Statut : Not Started.
* `AC-158` : Étant donné un projet configuré en mode « fusion par l'équipe » et une livraison prête à valider dont la branche cible est inchangée depuis la validation automatisée, Quand le porteur accepte cette livraison, Alors l'usine ne fusionne pas la demande de fusion et marque la livraison « acceptée, en attente de fusion par l'équipe ».
  * Couvre : FR-107.
  * Reprend : BRD_AC-089.
  * Statut : Not Started.
* `AC-159` : Étant donné un projet dont la définition de l'usine ne déclare aucun mode de fusion, Quand le porteur accepte une livraison dont la révision et la branche cible sont inchangées, Alors l'usine fusionne la demande de fusion.
  * Couvre : FR-107.
  * Statut : Not Started.
* `AC-160` : Étant donné un projet en mode fusion par l'usine et une révision acceptée R, Quand l'usine fusionne la demande de fusion, Alors l'arborescence intégrée à la branche cible est identique à celle de R et la méthode utilisée figure dans le dossier de preuves.
  * Couvre : FR-108.
  * Statut : Not Started.
* `AC-161` : Étant donné une livraison prête à valider dont la révision et la branche cible sont inchangées depuis la validation automatisée, Quand le porteur l'accepte, Alors l'usine fusionne la demande de fusion dans la branche cible, ce qui déclenche le pipeline de déploiement de l'équipe.
  * Couvre : FR-109.
  * Reprend : BRD_AC-047.
  * Statut : Not Started.
* `AC-162` : Étant donné une livraison acceptée en mode fusion par l'usine dont la branche cible a reçu un nouveau commit après la validation automatisée, Quand l'usine s'apprête à fusionner, Alors elle ne fusionne pas la demande de fusion.
  * Couvre : FR-110.
  * Reprend : BRD_AC-138.
  * Statut : Not Started.
* `AC-163` : Étant donné une livraison acceptée en mode fusion par l'usine dont la tête de la demande de fusion n'est plus la révision acceptée, Quand l'usine s'apprête à fusionner, Alors elle ne fusionne pas la demande de fusion.
  * Couvre : FR-110.
  * Statut : Not Started.
* `AC-164` : Étant donné une livraison prête à valider ou acceptée dont la branche cible a reçu un commit en conflit avec elle, Quand l'usine traite l'évolution de la branche cible, Alors elle produit une nouvelle révision de la livraison qui intègre ce commit.
  * Couvre : FR-111.
  * Reprend : BRD_AC-139.
  * Statut : Not Started.
* `AC-165` : Étant donné une livraison dont le conflit avec la branche cible reste non résolu à la borne des boucles de correction, Quand la borne est atteinte, Alors l'exécution passe en échec avec le conflit parmi les constats ouverts.
  * Couvre : FR-111.
  * Reprend : BRD_AC-193.
  * Statut : Not Started.
* `AC-166` : Étant donné une révision de livraison mise à jour après une évolution de la branche cible, Quand l'usine la vérifie, Alors les quality gates, les vérifications d'intégration continue de l'équipe, les scénarios de validation et la démonstration sont rejoués sur cette révision avant toute sollicitation humaine.
  * Couvre : FR-112.
  * Reprend : BRD_AC-169.
  * Statut : Not Started.
* `AC-167` : Étant donné une livraison acceptée dont la révision a été mise à jour après une évolution de la branche cible, Quand la révision mise à jour est prête à valider, Alors une nouvelle validation du porteur est sollicitée et l'acceptation précédente est marquée invalidée.
  * Couvre : FR-113.
  * Reprend : BRD_AC-170.
  * Statut : Not Started.
* `AC-168` : Étant donné une livraison acceptée dont la fusion est refusée par la forge, Quand l'usine reçoit ce refus, Alors la livraison reste « acceptée », le motif figure sur la page de l'intention, le concepteur d'usine est signalé et l'intention n'est pas présentée comme mise en production.
  * Couvre : FR-114.
  * Statut : Not Started.
* `AC-169` : Étant donné un projet en mode « fusion par l'équipe » et une livraison prête à valider, Quand aucune acceptation du porteur n'est enregistrée, Alors la demande de fusion porte un statut de validation humaine en échec.
  * Couvre : FR-115.
  * Reprend : BRD_AC-105.
  * Statut : Not Started.
* `AC-170` : Étant donné un projet en mode « fusion par l'équipe » et une demande de fusion portant un statut de validation humaine en échec, dont la branche cible est inchangée depuis la validation automatisée, Quand le porteur accepte la livraison, Alors ce statut passe en succès.
  * Couvre : FR-115.
  * Reprend : BRD_AC-119.
  * Statut : Not Started.
* `AC-171` : Étant donné un projet en mode « fusion par l'équipe » et une demande de fusion dont le statut de validation humaine est en succès, Quand une nouvelle révision est poussée sur cette demande de fusion, Alors le statut repasse en échec.
  * Couvre : FR-116.
  * Reprend : BRD_AC-140.
  * Statut : Not Started.
* `AC-172` : Étant donné un projet en mode « fusion par l'équipe » et une livraison acceptée dont le statut de validation humaine est en succès, Quand un autre changement est intégré à la branche cible avant la fusion de cette livraison, Alors le statut de validation humaine de sa demande de fusion repasse en échec.
  * Couvre : FR-117.
  * Reprend : BRD_AC-175.
  * Statut : Not Started.
* `AC-173` : Étant donné un projet en mode « fusion par l'équipe » et une livraison prête à valider dont la branche cible a reçu un commit après la validation automatisée, Quand le porteur approuve la demande de fusion, Alors le statut de validation humaine reste en échec.
  * Couvre : FR-117.
  * Reprend : BRD_AC-189.
  * Statut : Not Started.
* `AC-174` : Étant donné un projet en mode « fusion par l'équipe », Quand un membre de l'équipe fusionne la demande de fusion avant l'enregistrement de l'acceptation du porteur, Alors le journal d'audit contient une entrée « fusion sans acceptation » indiquant l'auteur et l'horodatage de la fusion.
  * Couvre : FR-118.
  * Reprend : BRD_AC-097.
  * Statut : Not Started.
* `AC-175` : Étant donné un projet en mode « fusion par l'équipe » dont la protection de la branche cible n'exige pas le statut de validation humaine, Quand la définition de l'usine est activée, Alors le concepteur d'usine reçoit un signalement nommant le projet, la branche et le statut attendu.
  * Couvre : FR-119.
  * Statut : Not Started.
* `AC-176` : Étant donné une livraison « acceptée, en attente de fusion par l'équipe », Quand un membre de l'équipe fusionne sa demande de fusion, Alors l'historique de l'intention indique la fusion, son auteur et la révision fusionnée.
  * Couvre : FR-120.
  * Statut : Not Started.

### Critères : EP-008 Validation humaine et file des décisions

* `AC-177` : Étant donné une exécution dont la livraison devient prête à valider sur la révision R1, Quand l'intention passe à l'état « livraison prête à valider », Alors Skwad ouvre une demande de validation portant sur R1, affiche l'identifiant de R1 dans le message du canal d'origine et sur la page de la livraison, et présente la livraison comme « non acceptée ».
  * Couvre : FR-121.
  * Statut : Not Started.
* `AC-178` : Étant donné une livraison prête à valider dont l'intention provient de Slack, Quand le porteur accepte la livraison depuis le fil d'origine en cliquant sur le bouton « Accepter », Alors Skwad enregistre la décision d'acceptation et la confirme dans le fil.
  * Couvre : FR-122, FR-126.
  * Reprend : BRD_AC-048.
  * Statut : Not Started.
* `AC-179` : Étant donné une livraison prête à valider dont l'intention provient de Slack, Quand le porteur clique sur « Rejeter », choisit une catégorie et saisit un texte dans le formulaire ouvert, Alors Skwad enregistre le rejet avec ce motif et le confirme dans le fil.
  * Couvre : FR-122, FR-126.
  * Statut : Not Started.
* `AC-180` : Étant donné une livraison prête à valider dont l'intention provient de Slack, Quand le porteur répond dans le fil par le message « accepter » sans mentionner l'application, Alors Skwad enregistre l'acceptation et la confirme dans le fil.
  * Couvre : FR-123, FR-126.
  * Statut : Not Started.
* `AC-181` : Étant donné une livraison prête à valider dont l'intention provient de GitHub, Quand le porteur l'accepte depuis l'issue d'origine par un commentaire « /skwad accepter », Alors Skwad enregistre la décision d'acceptation et la confirme dans l'issue.
  * Couvre : FR-124, FR-126.
  * Reprend : BRD_AC-131.
  * Statut : Not Started.
* `AC-182` : Étant donné une livraison prête à valider dont l'intention provient de GitHub, Quand le porteur approuve la demande de fusion de la livraison sans commenter l'issue, Alors Skwad n'enregistre aucune décision et la livraison reste « non acceptée ».
  * Couvre : FR-124.
  * Statut : Not Started.
* `AC-183` : Étant donné une livraison prête à valider, Quand le porteur la rejette avec un motif depuis l'interface web, Alors Skwad enregistre la décision de rejet et l'affiche sur la page de la livraison.
  * Couvre : FR-125, FR-126.
  * Reprend : BRD_AC-132.
  * Statut : Not Started.
* `AC-184` : Étant donné un porteur authentifié auprès de l'API publique, Quand il accepte par l'API une livraison prête à valider dont il porte l'intention, Alors Skwad enregistre l'acceptation avec les mêmes contrôles et la même confirmation qu'une acceptation depuis l'interface web.
  * Couvre : FR-125.
  * Statut : Not Started.
* `AC-185` : Étant donné une livraison prête à valider dont l'intention provient de Slack, Quand le porteur l'accepte depuis la page de la livraison, Alors Skwad publie dans le fil d'origine une confirmation indiquant l'acceptation, son auteur et la révision acceptée.
  * Couvre : FR-126.
  * Statut : Not Started.
* `AC-186` : Étant donné une livraison prête à valider, Quand le porteur répond par un message libre qui n'exprime ni une acceptation ni un rejet, Alors Skwad n'enregistre aucune décision et demande une confirmation explicite.
  * Couvre : FR-127.
  * Reprend : BRD_AC-049.
  * Statut : Not Started.
* `AC-187` : Étant donné une livraison prête à valider dont l'intention provient de GitHub, Quand le porteur commente l'issue par « ça me semble bon », Alors Skwad n'enregistre aucune décision et répond dans l'issue en rappelant les commandes « /skwad accepter » et « /skwad rejeter ».
  * Couvre : FR-127.
  * Statut : Not Started.
* `AC-188` : Étant donné un porteur d'intention du projet déclaré délégué dans la définition de l'usine du projet, Quand il clique sur « Accepter » dans le fil Slack d'une intention dont il n'est pas le porteur, Alors Skwad enregistre l'acceptation en l'attribuant à ce délégué.
  * Couvre : FR-128, FR-130.
  * Statut : Not Started.
* `AC-189` : Étant donné un membre du canal Slack qui n'est ni le porteur de l'intention ni un délégué désigné, Quand il tente d'accepter la livraison depuis le fil Slack, Alors Skwad n'enregistre aucune décision et lui indique qu'il n'est pas habilité.
  * Couvre : FR-128, FR-129.
  * Reprend : BRD_AC-052.
  * Statut : Not Started.
* `AC-190` : Étant donné un compte GitHub associé à aucun utilisateur Skwad, Quand il commente « /skwad accepter » dans l'issue d'une livraison prête à valider, Alors Skwad n'enregistre aucune décision, répond dans l'issue que l'auteur n'est pas habilité et inscrit la tentative au journal d'audit.
  * Couvre : FR-128, FR-129, FR-146.
  * Statut : Not Started.
* `AC-191` : Étant donné un utilisateur déclaré délégué dans la définition de l'usine d'un projet où il n'a pas le rôle porteur d'intention, Quand il tente d'accepter par l'API une livraison de ce projet, Alors Skwad n'enregistre aucune décision et lui indique qu'il n'est pas habilité.
  * Couvre : FR-130.
  * Statut : Not Started.
* `AC-192` : Étant donné une livraison prête à valider sur la révision R1, Quand le porteur l'accepte depuis l'interface web, Alors l'acceptation enregistrée, affichée sur la page de la livraison et restituée par l'API, désigne la révision R1.
  * Couvre : FR-131.
  * Statut : Not Started.
* `AC-193` : Étant donné un message Slack présentant la révision R1 et une demande de validation ouverte depuis pour la révision R2 (EP-007), Quand le porteur clique sur « Accepter » dans le message de R1, Alors Skwad n'enregistre aucune décision et lui indique que la révision R2 attend sa décision.
  * Couvre : FR-132.
  * Statut : Not Started.
* `AC-194` : Étant donné une livraison acceptée par un délégué désigné, Quand le porteur clique ensuite sur « Rejeter » et saisit un motif, Alors Skwad n'enregistre pas le rejet et lui indique l'acceptation déjà enregistrée, son auteur et son horodatage.
  * Couvre : FR-132.
  * Statut : Not Started.
* `AC-195` : Étant donné une livraison prête à valider, Quand le porteur la rejette sans saisir de motif, Alors Skwad n'enregistre pas le rejet et demande un motif.
  * Couvre : FR-133.
  * Reprend : BRD_AC-121.
  * Statut : Not Started.
* `AC-196` : Étant donné un projet dont la liste des catégories de motif ne contient pas `performance`, Quand le porteur commente « /skwad rejeter performance » suivi d'un texte dans l'issue d'origine, Alors Skwad n'enregistre pas le rejet et répond en listant les catégories du projet.
  * Couvre : FR-133.
  * Statut : Not Started.
* `AC-197` : Étant donné une définition de l'usine de projet qui déclare les seules catégories « besoin mal compris » et « comportement incorrect », Quand le porteur clique sur « Rejeter » dans le fil Slack, Alors le formulaire propose exactement ces deux catégories.
  * Couvre : FR-134.
  * Statut : Not Started.
* `AC-198` : Étant donné une livraison prête à valider, Quand le porteur la rejette en saisissant un motif, Alors l'usine démarre une nouvelle production de la même intention dont le contexte contient ce motif.
  * Couvre : FR-135.
  * Reprend : BRD_AC-050.
  * Statut : Not Started.
* `AC-199` : Étant donné une intention dont la première exécution a consommé ses 3 boucles de correction avant d'être prête à valider, Quand le porteur la rejette avec un motif, Alors la nouvelle exécution dispose de 3 boucles de correction.
  * Couvre : FR-136.
  * Statut : Not Started.
* `AC-200` : Étant donné une demande de validation restée sans réponse pendant 10 jours ouvrés, Quand l'usine évalue l'état de la livraison, Alors la livraison est « non acceptée » et sa demande de fusion n'est pas fusionnée par l'usine.
  * Couvre : FR-137, FR-138.
  * Reprend : BRD_AC-106.
  * Statut : Not Started.
* `AC-201` : Étant donné une demande de validation restée sans réponse pendant 30 jours ouvrés sans évolution de la branche cible, Quand le porteur clique sur « Accepter » sur la page de la livraison, Alors Skwad enregistre l'acceptation.
  * Couvre : FR-137.
  * Statut : Not Started.
* `AC-202` : Étant donné une demande de validation sans réponse et un délai de relance de 2 jours ouvrés, Quand le délai expire, Alors Skwad relance le porteur sur le canal d'origine.
  * Couvre : FR-139.
  * Reprend : BRD_AC-051.
  * Statut : Not Started.
* `AC-203` : Étant donné une demande de validation sans réponse et un délai de relance de 2 jours ouvrés, Quand 4 jours ouvrés se sont écoulés depuis son ouverture, Alors Skwad a publié deux relances sur le canal d'origine et la livraison est toujours « non acceptée ».
  * Couvre : FR-139.
  * Statut : Not Started.
* `AC-204` : Étant donné un projet dont la définition fixe le délai de relance à 1 jour ouvré et une demande de validation ouverte un vendredi à 10 h dans le fuseau horaire de l'équipe, Quand aucune décision n'est enregistrée, Alors la première relance est publiée le lundi suivant à 10 h et non le samedi.
  * Couvre : FR-140.
  * Statut : Not Started.
* `AC-205` : Étant donné un porteur ayant deux validations en attente, Quand il ouvre sa file de décisions, Alors les deux validations apparaissent de la plus ancienne à la plus récente.
  * Couvre : FR-141.
  * Reprend : BRD_AC-069.
  * Statut : Not Started.
* `AC-206` : Étant donné un porteur ayant une clarification ouverte depuis 3 jours et une validation ouverte depuis 1 jour dans deux projets différents, Quand il interroge sa file de décisions par l'API publique, Alors la clarification précède la validation, dans le même ordre que dans l'interface web.
  * Couvre : FR-141.
  * Statut : Not Started.
* `AC-207` : Étant donné une validation en attente qui a déjà fait l'objet d'une relance, Quand le porteur ouvre sa file de décisions, Alors l'entrée indique le type « validation », le projet, l'intention, la date d'ouverture, une relance et le lien vers la page de la livraison.
  * Couvre : FR-142.
  * Statut : Not Started.
* `AC-208` : Étant donné une validation présente dans la file du porteur et dans celle d'un délégué désigné, Quand le délégué l'accepte, Alors l'entrée disparaît de la file du porteur et de celle du délégué.
  * Couvre : FR-143.
  * Statut : Not Started.
* `AC-209` : Étant donné une acceptation confirmée dans le fil Slack, Quand l'instance s'arrête brutalement puis redémarre, Alors l'acceptation est toujours enregistrée pour la même révision et aucune nouvelle demande de validation n'est ouverte pour cette révision.
  * Couvre : FR-144.
  * Statut : Not Started.
* `AC-210` : Étant donné un rejet motivé envoyé depuis le formulaire Slack dont l'événement est reçu deux fois par Skwad, Quand Skwad traite les deux réceptions, Alors un seul rejet est enregistré et une seule nouvelle exécution démarre.
  * Couvre : FR-145.
  * Statut : Not Started.
* `AC-211` : Étant donné un rejet enregistré depuis l'issue GitHub d'origine, Quand un utilisateur autorisé consulte le journal d'audit, Alors l'entrée du rejet indique son auteur, le canal, la révision rejetée, l'horodatage et le motif.
  * Couvre : FR-146.
  * Statut : Not Started.

### Critères : EP-011 Administration multi-équipes et audit

* `AC-212` : Étant donné un opérateur plateforme, Quand il crée l'équipe « Paiements » en déclarant son dépôt d'usine, Alors l'équipe apparaît sans membre ni projet, sa définition de l'usine est lue depuis ce dépôt et le journal d'audit contient la création.
  * Couvre : FR-147.
  * Statut : Not Started.
* `AC-213` : Étant donné un utilisateur ayant le seul rôle concepteur d'usine, Quand il tente de créer une équipe par l'API, Alors Skwad refuse l'action et aucune équipe n'est créée.
  * Couvre : FR-147.
  * Statut : Not Started.
* `AC-214` : Étant donné un opérateur plateforme, Quand il crée un projet rattaché à un dépôt GitHub et à un canal Slack, Alors les intentions soumises depuis ce dépôt et ce canal sont rattachées à ce projet.
  * Couvre : FR-148.
  * Reprend : BRD_AC-073.
  * Statut : Not Started.
* `AC-215` : Étant donné un dépôt GitHub déjà rattaché au projet A, Quand l'opérateur plateforme tente de le rattacher au projet B, Alors Skwad refuse le rattachement en désignant le projet A.
  * Couvre : FR-148.
  * Statut : Not Started.
* `AC-216` : Étant donné un canal Slack retiré d'un projet alors qu'une intention issue de ce canal est en cours, Quand un porteur d'intention de l'équipe mentionne l'application dans ce canal, Alors aucune intention n'est enregistrée et l'intention en cours poursuit son traitement.
  * Couvre : FR-149.
  * Statut : Not Started.
* `AC-217` : Étant donné une personne non authentifiée, Quand elle ouvre l'adresse de la page d'une intention, Alors Skwad affiche la page de connexion sans aucune donnée de l'intention.
  * Couvre : FR-150.
  * Statut : Not Started.
* `AC-218` : Étant donné un compte local dont le second facteur est enrôlé, Quand son titulaire saisit le bon mot de passe sans fournir de second facteur valide, Alors Skwad refuse la connexion.
  * Couvre : FR-150.
  * Statut : Not Started.
* `AC-219` : Étant donné un compte local créé par l'opérateur plateforme, Quand son titulaire se connecte pour la première fois, Alors Skwad exige l'enrôlement d'un second facteur avant d'afficher toute autre page.
  * Couvre : FR-151.
  * Statut : Not Started.
* `AC-220` : Étant donné une personne inconnue de Skwad authentifiée par le fournisseur OIDC de l'organisation, Quand elle se connecte pour la première fois, Alors son compte est créé sans équipe, elle ne voit aucun projet et l'opérateur plateforme la voit dans la liste des utilisateurs sans équipe.
  * Couvre : FR-152.
  * Statut : Not Started.
* `AC-221` : Étant donné un porteur d'intention dont le compte vient d'être désactivé et dont le compte Slack était associé, Quand il mentionne l'application dans un canal lié à un projet de son équipe, Alors aucune intention n'est enregistrée, le motif du refus est publié dans le fil et le journal d'audit contient le refus.
  * Couvre : FR-153.
  * Statut : Not Started.
* `AC-222` : Étant donné un utilisateur dont le compte vient d'être désactivé, Quand une requête de l'API est émise avec l'un de ses jetons, Alors Skwad la refuse.
  * Couvre : FR-153.
  * Statut : Not Started.
* `AC-223` : Étant donné un utilisateur ayant le rôle porteur d'intention dans l'équipe A et le rôle observateur dans l'équipe B, Quand il ouvre le formulaire d'intention, Alors seuls les projets de l'équipe A lui sont proposés et il peut consulter les intentions des deux équipes.
  * Couvre : FR-154.
  * Statut : Not Started.
* `AC-224` : Étant donné un utilisateur dont l'opérateur plateforme vient de retirer le rôle porteur d'intention dans une équipe, Quand il envoie le formulaire d'intention pour un projet de cette équipe, Alors Skwad refuse la requête et le journal d'audit contient le retrait du rôle et le refus.
  * Couvre : FR-154.
  * Statut : Not Started.
* `AC-225` : Étant donné une instance comptant un seul opérateur plateforme actif, Quand cet opérateur tente de retirer son propre rôle, Alors Skwad refuse l'action.
  * Couvre : FR-155.
  * Statut : Not Started.
* `AC-226` : Étant donné un opérateur plateforme membre d'aucune équipe, Quand il arrête avec un motif une exécution en cours d'une équipe quelconque, Alors l'exécution passe au statut « arrêtée » et l'arrêt lui est attribué au journal d'audit.
  * Couvre : FR-155.
  * Statut : Not Started.
* `AC-227` : Étant donné un utilisateur ayant le rôle observateur dans une équipe, Quand il tente d'arrêter une exécution de cette équipe, Alors Skwad refuse l'action.
  * Couvre : FR-156.
  * Reprend : BRD_AC-074.
  * Statut : Not Started.
* `AC-228` : Étant donné un utilisateur ayant le rôle porteur d'intention dans une équipe, Quand il tente d'enregistrer la référence de délai de cette équipe, Alors Skwad refuse l'action, réservée au responsable d'équipe.
  * Couvre : FR-156.
  * Reprend : BRD_AC-120.
  * Statut : Not Started.
* `AC-229` : Étant donné un utilisateur ayant le seul rôle porteur d'intention dans une équipe, Quand il demande par l'API la reprise d'une exécution en échec de cette équipe, Alors Skwad refuse la demande comme elle le ferait depuis l'interface web.
  * Couvre : FR-156.
  * Statut : Not Started.
* `AC-230` : Étant donné un membre de l'équipe A qui n'est pas opérateur plateforme, Quand il demande par l'API une intention existante de l'équipe B puis un identifiant d'intention inexistant, Alors Skwad renvoie la même réponse aux deux demandes.
  * Couvre : FR-157.
  * Statut : Not Started.
* `AC-231` : Étant donné un jeton d'API créé par un concepteur d'usine, Quand son rôle concepteur d'usine lui est retiré puis que le jeton est utilisé pour reprendre une exécution, Alors Skwad refuse la requête.
  * Couvre : FR-158.
  * Statut : Not Started.
* `AC-232` : Étant donné un jeton d'API révoqué par son titulaire, Quand une requête est émise avec ce jeton, Alors Skwad la refuse et le journal d'audit contient la révocation sans la valeur du jeton.
  * Couvre : FR-158.
  * Statut : Not Started.
* `AC-233` : Étant donné un utilisateur authentifié, Quand il accorde l'autorisation OAuth GitHub demandée par Skwad, Alors la page « Comptes associés » affiche son compte GitHub et le journal d'audit contient l'association.
  * Couvre : FR-159.
  * Statut : Not Started.
* `AC-234` : Étant donné un utilisateur authentifié, Quand il refuse ou abandonne l'autorisation OAuth GitHub, Alors aucun compte GitHub ne lui est associé.
  * Couvre : FR-159.
  * Statut : Not Started.
* `AC-235` : Étant donné un porteur d'intention ayant associé ses comptes Slack de deux espaces de travail, Quand il mentionne l'application dans un canal lié à un projet de son équipe dans chacun de ces espaces, Alors les deux intentions lui sont attribuées.
  * Couvre : FR-160.
  * Statut : Not Started.
* `AC-236` : Étant donné un compte GitHub portant deux adresses vérifiées et une adresse non vérifiée, Quand son titulaire l'associe à son utilisateur Skwad, Alors l'identité Git affichée contient les deux adresses vérifiées et l'adresse de non-réponse GitHub, mais pas l'adresse non vérifiée.
  * Couvre : FR-161.
  * Statut : Not Started.
* `AC-237` : Étant donné un compte GitHub associé à l'utilisateur B, Quand l'utilisateur A prouve la possession de ce même compte pour l'associer, Alors Skwad refuse l'association, l'association de B est inchangée et le journal d'audit contient le refus.
  * Couvre : FR-162.
  * Statut : Not Started.
* `AC-238` : Étant donné l'adresse de commit réservée à l'usine, Quand un utilisateur associe un compte GitHub dont cette adresse est vérifiée, Alors l'adresse n'est pas ajoutée à son identité Git et les opérateurs plateforme sont alertés.
  * Couvre : FR-162.
  * Statut : Not Started.
* `AC-239` : Étant donné un porteur d'intention qui vient de dissocier son compte GitHub, Quand ce compte applique le libellé de déclenchement à une issue d'un dépôt rattaché, Alors aucune intention n'est enregistrée et le motif du refus est publié dans l'issue.
  * Couvre : FR-163.
  * Statut : Not Started.
* `AC-240` : Étant donné un porteur d'intention de l'équipe dont le compte Slack est associé, Quand il mentionne l'application dans un canal lié à un projet de l'équipe, Alors l'intention est enregistrée et sa page le désigne comme porteur.
  * Couvre : FR-164.
  * Statut : Not Started.
* `AC-241` : Étant donné un compte GitHub non associé dont l'identifiant de connexion est identique au nom d'un porteur d'intention de l'équipe, Quand ce compte applique le libellé de déclenchement à une issue d'un dépôt rattaché, Alors aucune intention n'est enregistrée.
  * Couvre : FR-164, FR-165.
  * Statut : Not Started.
* `AC-242` : Étant donné une issue créée par un compte GitHub non associé, Quand un porteur d'intention de l'équipe dont le compte GitHub est associé lui applique le libellé de déclenchement, Alors l'intention est enregistrée et ce porteur en est l'auteur.
  * Couvre : FR-164.
  * Statut : Not Started.
* `AC-243` : Étant donné un compte Slack non associé, Quand il mentionne l'application dans un canal lié à un projet, Alors aucune intention n'est enregistrée, le motif publié dans le fil invite à associer son compte et le journal d'audit contient l'événement avec les identifiants de l'espace de travail et du compte Slack.
  * Couvre : FR-165.
  * Statut : Not Started.
* `AC-244` : Étant donné une intention Slack à l'état « clarification demandée », Quand un compte Slack non associé répond dans le fil, Alors la réponse est consignée dans l'historique et l'intention reste à l'état « clarification demandée » sans nouvelle vérification.
  * Couvre : FR-165.
  * Statut : Not Started.
* `AC-245` : Étant donné une demande de fusion du dépôt d'usine ouverte par un porteur d'intention et approuvée sur sa dernière révision par un concepteur d'usine de l'équipe, Quand le porteur la fusionne, Alors Skwad active la nouvelle version.
  * Couvre : FR-166.
  * Statut : Not Started.
* `AC-246` : Étant donné un porteur d'intention sans rôle concepteur d'usine, Quand il pousse directement sur la branche déclarée du dépôt d'usine un commit dont l'adresse d'auteur appartient à l'identité Git d'un concepteur d'usine, Alors la version active reste inchangée et le journal d'audit contient le refus attribué à l'usine.
  * Couvre : FR-166.
  * Statut : Not Started.
* `AC-247` : Étant donné une intégration au dépôt d'usine comprenant un commit dont l'adresse d'auteur appartient à l'identité Git d'un concepteur d'usine et un commit d'adresse inconnue, Quand Skwad active la version, Alors l'entrée d'audit attribue le premier commit à ce concepteur et marque le second « auteur non associé ».
  * Couvre : FR-167.
  * Statut : Not Started.
* `AC-248` : Étant donné un opérateur plateforme, Quand il attribue le rôle concepteur d'usine à un utilisateur, Alors le journal d'audit contient une entrée indiquant l'opérateur, l'horodatage, l'équipe, l'utilisateur, le rôle attribué et le résultat « réussie ».
  * Couvre : FR-168.
  * Statut : Not Started.
* `AC-249` : Étant donné un observateur dont la demande d'arrêt d'une exécution vient d'être refusée, Quand l'opérateur plateforme consulte le journal d'audit, Alors une entrée attribuée à cet observateur indique l'exécution, l'action « arrêt » et le résultat « refusée ».
  * Couvre : FR-156, FR-168.
  * Statut : Not Started.
* `AC-250` : Étant donné trois tentatives de connexion échouées sur un compte local, Quand l'opérateur plateforme consulte le journal d'audit, Alors il y trouve trois entrées de connexion refusée pour ce compte, sans le mot de passe saisi.
  * Couvre : FR-168.
  * Statut : Not Started.
* `AC-251` : Étant donné une livraison rejetée automatiquement par l'usine pour un fichier hors du périmètre d'écriture, Quand l'opérateur plateforme consulte le journal d'audit, Alors une entrée attribuée à l'usine indique la livraison, la règle appliquée et le résultat.
  * Couvre : FR-169.
  * Reprend : BRD_AC-108.
  * Statut : Not Started.
* `AC-252` : Étant donné un accès d'un agent producteur à un scénario de validation refusé par l'usine, Quand l'opérateur plateforme consulte le journal d'audit, Alors une entrée attribuée à l'usine indique l'agent, le scénario et le refus.
  * Couvre : FR-169.
  * Reprend : BRD_AC-125.
  * Statut : Not Started.
* `AC-253` : Étant donné un journal d'audit contenant des entrées de plusieurs exécutions, Quand l'opérateur plateforme le filtre sur une exécution, Alors seules les entrées de cette exécution s'affichent, dans l'ordre chronologique.
  * Couvre : FR-170.
  * Statut : Not Started.
* `AC-254` : Étant donné un responsable de l'équipe A et un observateur de l'équipe A, Quand chacun ouvre le journal d'audit, Alors le responsable ne voit que les entrées de l'équipe A et l'accès de l'observateur est refusé.
  * Couvre : FR-170.
  * Statut : Not Started.
* `AC-255` : Étant donné une exécution arrêtée par un utilisateur, Quand l'opérateur plateforme exporte le journal d'audit, Alors l'export contient l'auteur, l'horodatage, l'exécution concernée et le motif de l'arrêt.
  * Couvre : FR-171.
  * Reprend : BRD_AC-075.
  * Statut : Not Started.
* `AC-256` : Étant donné un journal d'audit contenant la création d'un secret, Quand l'opérateur plateforme l'exporte, Alors chaque ligne du fichier est un objet JSON valide, aucune ligne ne contient la valeur du secret et le journal d'audit contient l'export.
  * Couvre : FR-171.
  * Statut : Not Started.

### Critères : EP-012 Fournisseurs et environnements d'exécution d'agents

* `AC-257` : Étant donné une équipe dont la définition ne déclare que Claude Agent SDK, Quand une intention d'un projet .NET suit le processus de référence d'évolution (FR-032), Alors toutes ses étapes agent s'exécutent avec Claude Agent SDK et l'exécution atteint la décision humaine sans erreur liée à l'absence de GitHub Copilot SDK.
  * Couvre : FR-172.
  * Statut : Not Started.
* `AC-258` : Étant donné une équipe dont la définition ne déclare que GitHub Copilot SDK, Quand une intention d'un projet TypeScript suit le processus de référence d'évolution (FR-032), Alors toutes ses étapes agent s'exécutent avec GitHub Copilot SDK et l'exécution atteint la décision humaine sans erreur liée à l'absence de Claude Agent SDK.
  * Couvre : FR-172.
  * Statut : Not Started.
* `AC-259` : Étant donné une étape agent qui référence un fournisseur déclaré ni pour l'équipe ni pour le projet, Quand le changement est intégré au dépôt d'usine, Alors Skwad refuse d'activer la définition en indiquant le fichier, l'emplacement et le fournisseur inconnu.
  * Couvre : FR-173.
  * Statut : Not Started.
* `AC-260` : Étant donné un fournisseur déclaré au niveau du projet P1 seulement, Quand une étape d'un processus du projet P2 de la même équipe le référence, Alors Skwad refuse d'activer la définition de P2 en nommant le fournisseur.
  * Couvre : FR-173.
  * Statut : Not Started.
* `AC-261` : Étant donné un modèle déclaré qui n'accepte que les efforts « faible » et « moyen », Quand une étape lui affecte l'effort « élevé », Alors Skwad refuse d'activer la définition en nommant l'étape, le modèle et l'effort.
  * Couvre : FR-174.
  * Statut : Not Started.
* `AC-262` : Étant donné un concepteur d'usine, Quand il configure un modèle exécuté localement et accessible par une URL de point d'accès, Alors une étape agent de test utilisant ce modèle se termine avec succès.
  * Couvre : FR-175, FR-191.
  * Reprend : BRD_AC-076.
  * Statut : Not Started.
* `AC-263` : Étant donné un modèle local déclaré et un projet dont les seules destinations réseau joignables sont ce point d'accès et les registres de paquets, Quand une exécution atteint une étape affectée à ce modèle, Alors l'étape se termine sans aucune requête vers un fournisseur cloud.
  * Couvre : FR-175.
  * Statut : Not Started.
* `AC-264` : Étant donné un processus de référence dont l'étape de revue référence le niveau « avancé » et une équipe qui associe ce niveau au modèle M3, Quand une exécution atteint la revue, Alors l'étape utilise M3 et la page de l'exécution affiche le niveau « avancé » et le modèle M3.
  * Couvre : FR-176.
  * Statut : Not Started.
* `AC-265` : Étant donné un processus actif qui référence le niveau « économique » et une équipe qui n'associe ce niveau à aucun modèle, Quand la définition est validée, Alors Skwad refuse de l'activer en nommant le niveau et le processus.
  * Couvre : FR-176.
  * Statut : Not Started.
* `AC-266` : Étant donné deux comptes A et B déclarés et attestés pour un même fournisseur, chacun avec un plafond d'une étape simultanée, Quand deux exécutions démarrent en même temps une étape agent de ce fournisseur, Alors l'une utilise A, l'autre B, et la chronologie de chacune nomme son compte.
  * Couvre : FR-177, FR-182.
  * Statut : Not Started.
* `AC-267` : Étant donné un compte d'IA déclaré sans attestation de conformité, Quand le changement est intégré au dépôt d'usine, Alors Skwad refuse d'activer la définition en nommant le compte et l'attestation manquante.
  * Couvre : FR-178.
  * Statut : Not Started.
* `AC-268` : Étant donné deux comptes d'un même fournisseur dont l'un n'atteste pas que l'usage conjoint de plusieurs comptes est autorisé, Quand le changement est intégré au dépôt d'usine, Alors Skwad refuse d'activer la définition en nommant ce compte.
  * Couvre : FR-178.
  * Statut : Not Started.
* `AC-269` : Étant donné une définition qui déclare un compte attesté, Quand elle est activée, Alors le journal d'audit contient l'attestation avec le nom du compte, sa date de vérification et le concepteur d'usine qui a approuvé le changement.
  * Couvre : FR-178.
  * Statut : Not Started.
* `AC-270` : Étant donné un compte déclaré de type « individuel » sur une instance qui n'admet que le type « organisation », Quand le changement est intégré au dépôt d'usine, Alors Skwad refuse d'activer la définition en nommant le compte et son type.
  * Couvre : FR-179.
  * Statut : Not Started.
* `AC-271` : Étant donné deux équipes T1 et T2 qui déclarent chacune un compte du même fournisseur et le compte de T1 au plafond, Quand une étape agent d'un projet de T1 doit démarrer, Alors le compte de T2 n'est pas utilisé et l'exécution passe « en attente ».
  * Couvre : FR-180.
  * Statut : Not Started.
* `AC-272` : Étant donné un compte déclaré au niveau du projet P1 et aucun compte de ce fournisseur au niveau de l'équipe, Quand une étape agent d'un projet P2 de la même équipe requiert ce fournisseur, Alors aucune requête n'est émise avec le compte de P1.
  * Couvre : FR-180.
  * Statut : Not Started.
* `AC-273` : Étant donné deux comptes déclarés dans un même groupe dont le quota partagé est de 1 000 000 tokens par jour, Quand leur consommation cumulée du jour atteint ce quota, Alors aucune nouvelle étape n'est attribuée à l'un ou l'autre avant le renouvellement de la fenêtre.
  * Couvre : FR-181.
  * Statut : Not Started.
* `AC-274` : Étant donné un compte A dont le quota journalier déclaré est épuisé et un compte B éligible du même fournisseur, Quand une étape agent de ce fournisseur doit démarrer, Alors elle est attribuée à B et aucune requête n'est émise avec A.
  * Couvre : FR-182.
  * Statut : Not Started.
* `AC-275` : Étant donné deux comptes A et B d'un même fournisseur et une étape agent attribuée à A, Quand on inspecte l'environnement de l'étape pendant son exécution, Alors seule la clé de A y est disponible.
  * Couvre : FR-183.
  * Statut : Not Started.
* `AC-276` : Étant donné une étape en cours sur le compte A, Quand le fournisseur refuse une requête pour limite de débit en indiquant un délai de 120 s, Alors la chronologie consigne le refus et l'échéance, aucune requête refusée n'est renvoyée avec un autre compte et aucune nouvelle étape n'est attribuée à A avant 120 s.
  * Couvre : FR-184.
  * Statut : Not Started.
* `AC-277` : Étant donné un projet dont tous les comptes du fournisseur requis sont au plafond, Quand une étape agent doit démarrer, Alors l'exécution passe « en attente » et sa page affiche le fournisseur, le motif « quota » et l'échéance prévue ; Quand un compte redevient éligible, Alors l'étape démarre sans intervention.
  * Couvre : FR-185.
  * Statut : Not Started.
* `AC-278` : Étant donné un projet dont le délai maximal d'attente est de 60 min, Quand une exécution reste 60 min « en attente » d'un compte, Alors elle passe « suspendue », son environnement est libéré et les concepteurs d'usine sont notifiés avec le fournisseur, les comptes limités et l'échéance ; Quand un compte redevient éligible, Alors elle reprend à la première étape non terminée.
  * Couvre : FR-186.
  * Statut : Not Started.
* `AC-279` : Étant donné une exécution suspendue pour budget atteint, Quand un compte d'IA du fournisseur requis redevient éligible, Alors l'exécution reste « suspendue ».
  * Couvre : FR-186.
  * Statut : Not Started.
* `AC-280` : Étant donné une exécution au budget de 5 USD dont une étape a consommé 3 USD avec le compte A, Quand l'étape suivante, attribuée au compte B, porte la consommation de l'exécution à 5 USD, Alors aucune nouvelle requête n'est émise et l'exécution est suspendue pour budget atteint.
  * Couvre : FR-187.
  * Statut : Not Started.
* `AC-281` : Étant donné un compte A ayant consommé 40 % de son quota journalier et exécutant 2 étapes agent, Quand un membre de l'équipe consulte la configuration du fournisseur, Alors la page affiche pour A son type, 40 %, 2 étapes en cours et l'état « disponible », sans la valeur de sa clé.
  * Couvre : FR-188.
  * Statut : Not Started.
* `AC-282` : Étant donné un processus dont l'étape A est affectée à GitHub Copilot SDK et l'étape B à Claude Agent SDK, Quand une exécution se termine, Alors la chronologie indique pour chaque étape l'environnement d'exécution d'agents, le fournisseur, le niveau, le modèle et le compte utilisés, conformes à l'affectation.
  * Couvre : FR-189.
  * Statut : Not Started.
* `AC-283` : Étant donné une version publiée de Skwad, Quand l'opérateur plateforme consulte sa documentation, Alors elle décrit, pour GitHub Copilot SDK et Claude Agent SDK, les comptes et abonnements requis, les obligations de l'adoptant et les points des conditions d'utilisation à vérifier avant l'usage automatisé et avant l'usage conjoint de plusieurs comptes.
  * Couvre : FR-190.
  * Statut : Not Started.
* `AC-284` : Étant donné un modèle déclaré dont le secret porte une clé révoquée, Quand le concepteur d'usine demande le test de ce modèle, Alors Skwad affiche l'échec avec le motif rapporté par le fournisseur, sans la valeur de la clé, et le journal d'audit contient le test.
  * Couvre : FR-191.
  * Statut : Not Started.

### Critères : EP-009, EP-010, EP-013 et EP-014

TODO (Build).

---

## Matrice de traçabilité (Traceability Matrix)

### Dispositions des candidats de faisabilité (Feasibility Candidate Disposition)

Sans objet : aucun handoff de faisabilité n'a été fourni.

### Couverture FR → AC

Formule : `(FR avec au moins un AC / FR) × 100`. Seuil : 80,0 %. État après EP-001 à EP-008, EP-011 et EP-012 : 191 FR sur 191 couvertes, soit 100,0 %.

| FR     | Titre court                            | AC                                 | Nombre |
|--------|----------------------------------------|------------------------------------|--------|
| FR-001 | Intention depuis une issue GitHub      | AC-001, AC-002, AC-003             | 3      |
| FR-002 | Intention depuis une mention Slack     | AC-004, AC-005                     | 2      |
| FR-003 | Intention depuis l'interface web       | AC-006, AC-007                     | 2      |
| FR-004 | Accusé de réception                    | AC-001, AC-004, AC-006             | 3      |
| FR-005 | Refus d'un auteur non habilité         | AC-007, AC-008                     | 2      |
| FR-006 | Message de changement d'état           | AC-009, AC-010, AC-011, AC-012     | 4      |
| FR-007 | Liens de démonstration et de preuves   | AC-010                             | 1      |
| FR-008 | Motif d'échec                          | AC-011                             | 1      |
| FR-009 | Page de l'intention                    | AC-012, AC-013                     | 2      |
| FR-010 | Unicité de l'intention active          | AC-014                             | 1      |
| FR-011 | Consignation des événements répétés    | AC-005, AC-015                     | 2      |
| FR-012 | Nouvelle intention après état terminal | AC-016                             | 1      |
| FR-013 | Échec de publication sur le canal      | AC-017                             | 1      |
| FR-031 | Demande source fermée ou supprimée     | AC-040                             | 1      |
| FR-032 | Processus de référence d'évolution     | AC-041, AC-042                     | 2      |
| FR-033 | Processus de référence de correction   | AC-043                             | 1      |
| FR-034 | Test de reproduction protégé           | AC-044                             | 1      |
| FR-035 | Anomalie non reproductible             | AC-045                             | 1      |
| FR-036 | Sélection du processus                 | AC-046, AC-047                     | 2      |
| FR-037 | Copie des processus de référence       | AC-048                             | 1      |
| FR-038 | Vérification de complétude             | AC-049, AC-050                     | 2      |
| FR-039 | Réponses de clarification              | AC-051, AC-052                     | 2      |
| FR-040 | Borne des tours de clarification       | AC-053                             | 1      |
| FR-041 | Spécification versionnée               | AC-054                             | 1      |
| FR-042 | Source de chaque critère               | AC-055, AC-059                     | 2      |
| FR-043 | Dérivation des scénarios               | AC-056                             | 1      |
| FR-044 | Scénarios hors de portée des producteurs | AC-057                           | 1      |
| FR-045 | Critère non vérifiable                 | AC-058                             | 1      |
| FR-046 | Création de l'exécution                | AC-060, AC-061                     | 2      |
| FR-047 | Statut distinct du verdict             | AC-062                             | 1      |
| FR-048 | Page de l'exécution                    | AC-063                             | 1      |
| FR-049 | Reprise d'une exécution                | AC-064, AC-065                     | 2      |
| FR-050 | Reprise refusée sur statut définitif   | AC-066                             | 1      |
| FR-051 | Reprise automatique au redémarrage     | AC-067                             | 1      |
| FR-052 | Arrêt avec motif                       | AC-068, AC-069                     | 2      |
| FR-053 | Plafond de concurrence du projet       | AC-070, AC-071                     | 2      |
| FR-054 | Plafond de concurrence de l'instance   | AC-072                             | 1      |
| FR-055 | Environnement isolé par exécution      | AC-073, AC-074                     | 2      |
| FR-056 | Secrets limités à l'étape              | AC-075, AC-076                     | 2      |
| FR-057 | Secrets nommés non réaffichés          | AC-077                             | 1      |
| FR-058 | Secret manquant                        | AC-078                             | 1      |
| FR-059 | Libération en fin d'exécution          | AC-079, AC-080                     | 2      |
| FR-060 | Libération pendant une suspension      | AC-081                             | 1      |
| FR-061 | Destinations réseau déclarées          | AC-082                             | 1      |
| FR-062 | Écritures externes par Skwad           | AC-083                             | 1      |
| FR-063 | Gates des profils de qualité | AC-084, AC-085 | 2 |
| FR-064 | Classement des échecs de gate | AC-086, AC-087, AC-088 | 3 |
| FR-065 | Échecs dus à l'environnement | AC-089, AC-090 | 2 |
| FR-066 | Scénarios par des exécutants indépendants | AC-091, AC-092 | 2 |
| FR-067 | Renvoi en correction | AC-093, AC-096 | 2 |
| FR-068 | Échec à la borne de correction | AC-094, AC-095 | 2 |
| FR-069 | Revue indépendante | AC-097, AC-098 | 2 |
| FR-070 | Tests existants préservés | AC-099, AC-100 | 2 |
| FR-071 | Périmètre d'écriture | AC-101 | 1 |
| FR-072 | Dossier de preuves | AC-102 | 1 |
| FR-073 | Dossier incomplet | AC-103 | 1 |
| FR-074 | Ratification des décisions d'architecture | AC-104 | 1 |
| FR-075 | Consignation des décisions | AC-105 | 1 |
| FR-076 | Intention de correction automatique | AC-106 | 1 |
| FR-077 | Porteur de l'intention de correction | AC-107 | 1 |
| FR-078 | Lien vers la livraison d'origine | AC-108 | 1 |
| FR-079 | Juges sans droit d'écriture | AC-109 | 1 |
| FR-080 | Verdict invalidé si modification | AC-110, AC-111 | 2 |
| FR-081 | Rôle et profil d'outils par étape | AC-113, AC-114 | 2 |
| FR-082 | Résultat structuré d'une étape | AC-115, AC-116 | 2 |
| FR-083 | Règles d'affectation des modèles | AC-117, AC-118 | 2 |
| FR-084 | Fragments de processus importés | AC-119, AC-120 | 2 |
| FR-085 | Budget par étape | AC-121 | 1 |
| FR-086 | Traitement de l'échec d'une étape | AC-122, AC-123 | 2 |
| FR-014 | Définition lue depuis le dépôt d'usine | AC-018, AC-019                     | 2      |
| FR-015 | Niveaux de définition                  | AC-020, AC-021                     | 2      |
| FR-016 | Graphe d'étapes typées et boucles      | AC-022                             | 1      |
| FR-017 | Fichiers d'instructions des agents     | AC-023                             | 1      |
| FR-018 | Affectation des modèles par étape      | AC-024                             | 1      |
| FR-019 | Activation à l'intégration             | AC-018, AC-025                     | 2      |
| FR-020 | Approbation par un concepteur d'usine  | AC-026                             | 1      |
| FR-021 | Refus d'une définition invalide        | AC-027, AC-028, AC-039             | 3      |
| FR-022 | Gates et seuils non affaiblis          | AC-029                             | 1      |
| FR-023 | Aucun secret en valeur littérale       | AC-030                             | 1      |
| FR-024 | Version figée par exécution            | AC-031                             | 1      |
| FR-025 | Consultation de la définition active   | AC-021, AC-032                     | 2      |
| FR-026 | Améliorations en demande de fusion     | AC-033                             | 1      |
| FR-027 | Commande de validation hors instance   | AC-034, AC-112                     | 2      |
| FR-028 | Documentation du schéma                | AC-035                             | 1      |
| FR-029 | Dépôt d'usine inaccessible aux agents  | AC-036, AC-038                     | 2      |
| FR-030 | Skills des étapes agent                | AC-037, AC-038, AC-039             | 3      |
| FR-087 | Demande en brouillon, branche dédiée | AC-124, AC-125 | 2 |
| FR-088 | Liens intention et preuves | AC-126 | 1 |
| FR-089 | Passage de la demande à prête | AC-127, AC-128 | 2 |
| FR-090 | Retour en brouillon | AC-129 | 1 |
| FR-091 | Fermeture à l'arrêt | AC-130 | 1 |
| FR-092 | Demande en brouillon après échec | AC-128, AC-131 | 2 |
| FR-093 | Conditions de « prête à valider » | AC-132, AC-133 | 2 |
| FR-094 | Démonstration de la révision livrée | AC-134, AC-135 | 2 |
| FR-095 | Infrastructure de démonstration | AC-136, AC-137 | 2 |
| FR-096 | Déclaration de la démonstration | AC-138 | 1 |
| FR-097 | Accès restreint, hôte Skwad | AC-139, AC-140 | 2 |
| FR-098 | Accès restreint, infra de l'équipe | AC-141 | 1 |
| FR-099 | Scénarios rejoués sur la démo | AC-142, AC-143 | 2 |
| FR-100 | Destruction de la démonstration | AC-144, AC-145, AC-146 | 3 |
| FR-101 | Plafond de démonstrations | AC-147 | 1 |
| FR-102 | Attente de la CI de l'équipe | AC-148 | 1 |
| FR-103 | Absence de CI de l'équipe | AC-149 | 1 |
| FR-104 | Délai d'attente de la CI | AC-150, AC-151, AC-152, AC-153 | 4 |
| FR-105 | Classement des échecs de CI | AC-154, AC-155, AC-156 | 3 |
| FR-106 | Relance d'une CI (environnement) | AC-157 | 1 |
| FR-107 | Mode de fusion par projet | AC-158, AC-159 | 2 |
| FR-108 | Méthode de fusion | AC-160 | 1 |
| FR-109 | Fusion par l'usine | AC-161 | 1 |
| FR-110 | Contrôles avant fusion | AC-162, AC-163 | 2 |
| FR-111 | Intégration de la branche cible | AC-164, AC-165 | 2 |
| FR-112 | Cycle complet sur nouvelle révision | AC-166 | 1 |
| FR-113 | Invalidation de l'acceptation | AC-167 | 1 |
| FR-114 | Fusion refusée par la forge | AC-168 | 1 |
| FR-115 | Statut de validation humaine | AC-169, AC-170 | 2 |
| FR-116 | Statut en échec, nouvelle révision | AC-171 | 1 |
| FR-117 | Statut en échec, base évoluée | AC-172, AC-173 | 2 |
| FR-118 | Audit « fusion sans acceptation » | AC-174 | 1 |
| FR-119 | Contrôle de la protection de branche | AC-175 | 1 |
| FR-120 | Fusion par l'équipe consignée | AC-176 | 1 |
| FR-121 | Ouverture de la demande de validation | AC-177 | 1 |
| FR-122 | Boutons de décision dans Slack | AC-178, AC-179 | 2 |
| FR-123 | Commandes dans le fil Slack | AC-180 | 1 |
| FR-124 | Commande dans l'issue GitHub | AC-181, AC-182 | 2 |
| FR-125 | Boutons de la page de la livraison | AC-183, AC-184 | 2 |
| FR-126 | Confirmation de la décision | AC-178, AC-179, AC-180, AC-181, AC-183, AC-185 | 6 |
| FR-127 | Message ambigu non enregistré | AC-186, AC-187 | 2 |
| FR-128 | Auteur habilité à décider | AC-188, AC-189, AC-190 | 3 |
| FR-129 | Refus d'un auteur non habilité | AC-189, AC-190 | 2 |
| FR-130 | Délégués désignés du projet | AC-188, AC-191 | 2 |
| FR-131 | Décision rattachée à la révision | AC-192 | 1 |
| FR-132 | Décision périmée ou déjà prise | AC-193, AC-194 | 2 |
| FR-133 | Motif de rejet obligatoire | AC-195, AC-196 | 2 |
| FR-134 | Catégories de motif de rejet | AC-197 | 1 |
| FR-135 | Nouvelle production après rejet | AC-198 | 1 |
| FR-136 | Boucles de correction après rejet | AC-199 | 1 |
| FR-137 | Absence de réponse : non acceptée | AC-200, AC-201 | 2 |
| FR-138 | Aucune fusion sans acceptation | AC-200 | 1 |
| FR-139 | Relance sur le canal d'origine | AC-202, AC-203 | 2 |
| FR-140 | Délai de relance en jours ouvrés | AC-204 | 1 |
| FR-141 | File des décisions triée | AC-205, AC-206 | 2 |
| FR-142 | Contenu des entrées de la file | AC-207 | 1 |
| FR-143 | Retrait des entrées de la file | AC-208 | 1 |
| FR-144 | Décision durable avant confirmation | AC-209 | 1 |
| FR-145 | Une décision par action | AC-210 | 1 |
| FR-146 | Décisions inscrites à l'audit | AC-190, AC-211 | 2 |
| FR-147 | Création d'une équipe | AC-212, AC-213 | 2 |
| FR-148 | Création d'un projet et rattachements | AC-214, AC-215 | 2 |
| FR-149 | Retrait d'un rattachement | AC-216 | 1 |
| FR-150 | Authentification à l'interface web | AC-217, AC-218 | 2 |
| FR-151 | Comptes locaux | AC-219 | 1 |
| FR-152 | Comptes OIDC à la première connexion | AC-220 | 1 |
| FR-153 | Désactivation d'un compte | AC-221, AC-222 | 2 |
| FR-154 | Appartenances et rôles par équipe | AC-223, AC-224 | 2 |
| FR-155 | Opérateur plateforme d'instance | AC-225, AC-226 | 2 |
| FR-156 | Contrôle des actions par rôle | AC-227, AC-228, AC-229, AC-249 | 4 |
| FR-157 | Isolation des données des équipes | AC-230 | 1 |
| FR-158 | Jetons d'API personnels | AC-231, AC-232 | 2 |
| FR-159 | Association du compte GitHub | AC-233, AC-234 | 2 |
| FR-160 | Association des comptes Slack | AC-235 | 1 |
| FR-161 | Identité Git | AC-236 | 1 |
| FR-162 | Unicité des associations | AC-237, AC-238 | 2 |
| FR-163 | Dissociation des comptes | AC-239 | 1 |
| FR-164 | Résolution de l'auteur d'un événement | AC-240, AC-241, AC-242 | 3 |
| FR-165 | Auteur non associé non habilité | AC-241, AC-243, AC-244 | 3 |
| FR-166 | Approbation du dépôt d'usine | AC-245, AC-246 | 2 |
| FR-167 | Attribution des commits d'usine | AC-247 | 1 |
| FR-168 | Audit des actions humaines | AC-248, AC-249, AC-250 | 3 |
| FR-169 | Audit des décisions de l'usine | AC-251, AC-252 | 2 |
| FR-170 | Consultation du journal d'audit | AC-253, AC-254 | 2 |
| FR-171 | Export du journal d'audit | AC-255, AC-256 | 2 |
| FR-172 | Deux environnements, aucun requis | AC-257, AC-258 | 2 |
| FR-173 | Environnements et fournisseurs déclarés | AC-259, AC-260 | 2 |
| FR-174 | Modèles déclarés et efforts acceptés | AC-261 | 1 |
| FR-175 | Modèle exécuté localement | AC-262, AC-263 | 2 |
| FR-176 | Niveaux de modèles | AC-264, AC-265 | 2 |
| FR-177 | Comptes d'IA multiples | AC-266 | 1 |
| FR-178 | Attestation de conformité des comptes | AC-267, AC-268, AC-269 | 3 |
| FR-179 | Types de comptes admis | AC-270 | 1 |
| FR-180 | Comptes de l'équipe propriétaire | AC-271, AC-272 | 2 |
| FR-181 | Quotas et plafonds déclarés | AC-273 | 1 |
| FR-182 | Attribution d'un compte éligible | AC-266, AC-274 | 2 |
| FR-183 | Un seul compte par étape | AC-275 | 1 |
| FR-184 | Limite signalée par le fournisseur | AC-276 | 1 |
| FR-185 | Attente d'un compte disponible | AC-277 | 1 |
| FR-186 | Attente prolongée et suspension | AC-278, AC-279 | 2 |
| FR-187 | Budgets tous comptes confondus | AC-280 | 1 |
| FR-188 | Vue des comptes et quotas | AC-281 | 1 |
| FR-189 | Chronologie : environnement à compte | AC-282 | 1 |
| FR-190 | Documentation des obligations | AC-283 | 1 |
| FR-191 | Test d'un modèle déclaré | AC-262, AC-284 | 2 |

### Alignement FR → GOAL

Formule : `(FR avec au moins un GOAL / FR) × 100`. Cible : 100,0 %. État après EP-001 à EP-008, EP-011 et EP-012 : 191 FR sur 191 alignées, soit 100,0 %.

| FR                                                   | GOAL               |
|------------------------------------------------------|--------------------|
| FR-001 à FR-006, FR-008, FR-009, FR-011 à FR-013, FR-031 | GOAL-001      |
| FR-007                                               | GOAL-001, GOAL-003 |
| FR-010                                               | GOAL-001, GOAL-004 |
| FR-014, FR-015, FR-017, FR-030                       | GOAL-003, GOAL-006 |
| FR-016, FR-022, FR-025, FR-027, FR-029               | GOAL-003           |
| FR-018, FR-023                                       | GOAL-004           |
| FR-019, FR-020, FR-024, FR-026                       | GOAL-006           |
| FR-021                                               | GOAL-003, GOAL-004 |
| FR-032, FR-033                                       | GOAL-001, GOAL-003 |
| FR-034, FR-035                                       | GOAL-003           |
| FR-036                                               | GOAL-001           |
| FR-037                                               | GOAL-003, GOAL-006 |
| FR-038, FR-039                                       | GOAL-001, GOAL-003 |
| FR-040                                               | GOAL-003, GOAL-004 |
| FR-041 à FR-045                                      | GOAL-003           |
| FR-046, FR-048 à FR-051, FR-053, FR-054              | GOAL-001           |
| FR-047                                               | GOAL-001, GOAL-003 |
| FR-052                                               | GOAL-001, GOAL-004 |
| FR-055 à FR-057, FR-061                              | GOAL-005           |
| FR-058 à FR-060                                      | GOAL-004           |
| FR-062                                               | GOAL-002, GOAL-005 |
| FR-063 à FR-082, FR-086                              | GOAL-003           |
| FR-083                                               | GOAL-003, GOAL-004 |
| FR-084                                               | GOAL-003, GOAL-006 |
| FR-085                                               | GOAL-004           |
| FR-028                                               | GOAL-005           |
| FR-087, FR-111 | GOAL-001, GOAL-002 |
| FR-088, FR-090 à FR-092, FR-095 à FR-100, FR-102, FR-103, FR-105, FR-106, FR-110, FR-112, FR-113, FR-115 à FR-119, FR-121, FR-127 à FR-129, FR-131, FR-132, FR-137, FR-138, FR-144, FR-146 | GOAL-003 |
| FR-089, FR-093, FR-094, FR-104, FR-122 à FR-126, FR-130, FR-139 | GOAL-001, GOAL-003 |
| FR-101, FR-107, FR-109, FR-114, FR-120, FR-140 à FR-143, FR-182, FR-184, FR-185 | GOAL-001 |
| FR-108 | GOAL-002, GOAL-003 |
| FR-133 à FR-135 | GOAL-003, GOAL-006 |
| FR-136, FR-145 | GOAL-003, GOAL-004 |
| FR-147 à FR-160, FR-162, FR-163, FR-175, FR-178, FR-179, FR-190, FR-191 | GOAL-005 |
| FR-161 | GOAL-005, GOAL-006 |
| FR-164, FR-165 | GOAL-001, GOAL-005 |
| FR-166, FR-167 | GOAL-006 |
| FR-168 à FR-171 | GOAL-002, GOAL-005 |
| FR-172 | GOAL-004, GOAL-005 |
| FR-173, FR-174, FR-176, FR-180, FR-183, FR-186 à FR-189 | GOAL-004 |
| FR-177, FR-181 | GOAL-001, GOAL-004 |

### Couverture BRD_FR → FR

Chacune des 85 exigences BRD MUST doit être couverte par au moins une exigence produit `FR-###` ; cible : 100 %. État après EP-001 à EP-008, EP-011 et EP-012 : 62 sur 85, soit 72,9 %. BRD_FR-061 et BRD_FR-062 ne sont couvertes qu'en partie et restent à compléter dans EP-010.

| BRD_FR     | FR                                         | BRD_AC repris          |
|------------|--------------------------------------------|------------------------|
| BRD_FR-001 | FR-001, FR-004                             | BRD_AC-001             |
| BRD_FR-002 | FR-002, FR-004                             | BRD_AC-002             |
| BRD_FR-003 | FR-003, FR-004                             | BRD_AC-003             |
| BRD_FR-004 | FR-006, FR-007, FR-008, FR-009, FR-013     | BRD_AC-004, BRD_AC-005, BRD_AC-112 |
| BRD_FR-127 | FR-010, FR-011, FR-012, FR-031             | BRD_AC-156             |
| BRD_FR-011 | FR-014 à FR-017, FR-019, FR-025, FR-028, FR-030 | BRD_AC-013, BRD_AC-127 |
| BRD_FR-012 | FR-016, FR-021                             | –                      |
| BRD_FR-014 | FR-024                                     | BRD_AC-016             |
| BRD_FR-015 | FR-015, FR-032, FR-036, FR-037             | BRD_AC-017             |
| BRD_FR-016 | FR-015, FR-033 à FR-037                    | BRD_AC-018             |
| BRD_FR-005 | FR-038, FR-039, FR-040                     | BRD_AC-006             |
| BRD_FR-006 | FR-041, FR-042, FR-045                     | BRD_AC-007             |
| BRD_FR-007 | FR-043, FR-044, FR-045                     | BRD_AC-008             |
| BRD_FR-021 | FR-046, FR-047, FR-048                     | BRD_AC-022, BRD_AC-122 |
| BRD_FR-022 | FR-049, FR-050, FR-051                     | BRD_AC-023             |
| BRD_FR-024 | FR-050, FR-052                             | BRD_AC-025             |
| BRD_FR-027 | FR-053, FR-054                             | BRD_AC-028             |
| BRD_FR-029 | FR-055                                     | BRD_AC-030, BRD_AC-124 |
| BRD_FR-030 | FR-056, FR-058                             | BRD_AC-031             |
| BRD_FR-128 | FR-059, FR-060                             | BRD_AC-157             |
| BRD_FR-031 | FR-063 | BRD_AC-032, BRD_AC-033 |
| BRD_FR-033 | FR-066 | BRD_AC-035, BRD_AC-114 |
| BRD_FR-034 | FR-067, FR-068 | BRD_AC-036, BRD_AC-037, BRD_AC-117 |
| BRD_FR-035 | FR-069 | BRD_AC-038, BRD_AC-115 |
| BRD_FR-036 | FR-070 | BRD_AC-039 |
| BRD_FR-037 | FR-071 | BRD_AC-040 |
| BRD_FR-038 | FR-072, FR-073 | BRD_AC-041 |
| BRD_FR-040 | FR-064 | BRD_AC-043, BRD_AC-088, BRD_AC-095 |
| BRD_FR-083 | FR-074 | BRD_AC-094 |
| BRD_FR-084 | FR-076 | BRD_AC-111 |
| BRD_FR-085 | FR-065 | BRD_AC-096 |
| BRD_FR-100 | FR-075 | BRD_AC-102 |
| BRD_FR-101 | FR-077 | BRD_AC-103 |
| BRD_FR-102 | FR-078 | BRD_AC-104 |
| BRD_FR-123 | FR-079 | BRD_AC-155 |
| BRD_FR-124 | FR-080 | BRD_AC-165, BRD_AC-182 |
| BRD_FR-042 | FR-087, FR-088, FR-089 | BRD_AC-044 |
| BRD_FR-043 | FR-094 | BRD_AC-045 |
| BRD_FR-044 | FR-107 | BRD_AC-089 |
| BRD_FR-086 | FR-095, FR-096 | BRD_AC-091, BRD_AC-092 |
| BRD_FR-087 | FR-099, FR-093 | BRD_AC-046 |
| BRD_FR-088 | FR-109, FR-108 | BRD_AC-047 |
| BRD_FR-089 | FR-118 | BRD_AC-097 |
| BRD_FR-103 | FR-115 | BRD_AC-105, BRD_AC-119 |
| BRD_FR-106 | FR-102, FR-103, FR-104 | BRD_AC-136, BRD_AC-190, BRD_AC-191 |
| BRD_FR-107 | FR-105, FR-106 | BRD_AC-137, BRD_AC-192 |
| BRD_FR-108 | FR-110 | BRD_AC-138 |
| BRD_FR-109 | FR-111 | BRD_AC-139, BRD_AC-193 |
| BRD_FR-110 | FR-116 | BRD_AC-140 |
| BRD_FR-136 | FR-112, FR-113 | BRD_AC-169, BRD_AC-170 |
| BRD_FR-141 | FR-117 | BRD_AC-175, BRD_AC-189 |
| BRD_FR-045 | FR-121, FR-122, FR-123, FR-124, FR-125, FR-126, FR-127, FR-131, FR-132, FR-144, FR-145 | BRD_AC-048, BRD_AC-049, BRD_AC-131, BRD_AC-132 |
| BRD_FR-046 | FR-122, FR-133, FR-134, FR-135, FR-136, FR-145 | BRD_AC-050, BRD_AC-121 |
| BRD_FR-047 | FR-137, FR-138 | BRD_AC-106 |
| BRD_FR-048 | FR-128, FR-129, FR-130, FR-146 | BRD_AC-052 |
| BRD_FR-064 | FR-141, FR-142, FR-143 | BRD_AC-069 |
| BRD_FR-090 | FR-139, FR-140 | BRD_AC-051 |
| BRD_FR-068 | FR-147, FR-148, FR-149, FR-155 | BRD_AC-073 |
| BRD_FR-069 | FR-151 à FR-156, FR-158 à FR-161, FR-163 à FR-166 | BRD_AC-074, BRD_AC-120 |
| BRD_FR-070 | FR-167, FR-168, FR-169, FR-170 | BRD_AC-108, BRD_AC-125 |
| BRD_FR-095 | FR-171 | BRD_AC-075 |
| BRD_FR-071 | FR-018, FR-057, FR-083, FR-172 à FR-191 | BRD_AC-076 |

---

## Cadrage MVP et release (MVP and Release Framing)

| Release          | Échéance   | Périmètre                                                                                                               | Statut dans ce PRD  |
|------------------|------------|-------------------------------------------------------------------------------------------------------------------------|---------------------|
| MVP              | 2027-01-26 | 85 FR MUST et 35 NFR MUST du BRD, répartis sur EP-001 à EP-014                                                          | Détaillé            |
| 1.0              | 2027-04-26 | 52 FR SHOULD et 18 NFR SHOULD du BRD                                                                                    | Esquissé (DD-002)   |
| Après la 1.0     | –          | 5 FR COULD (BRD_FR-010, BRD_FR-020, BRD_FR-041, BRD_FR-055, BRD_FR-126) et éléments WON'T (dont Python et le multi-dépôt) ; les langages supplémentaires sont les premiers candidats (DD-008) | Hors périmètre      |

Esquisse de la 1.0 par thème :

* Processus nouveau projet (BRD_FR-017) et Java (BRD_FR-032, BRD_NFR-003).
* GitHub Enterprise Server (BRD_NFR-047) et ASVS niveau 2 (BRD_NFR-048).
* Tableaux de bord opérateur et responsable d'équipe (BRD_FR-052, BRD_FR-053).
* Mesure de l'effet des améliorations (BRD_FR-063).
* Processus enchaînés à livrables documentaires et création d'éléments de suivi (BRD_FR-114 à BRD_FR-120, BRD_FR-137, BRD_FR-142).
* Restriction des modèles par zone d'hébergement (BRD_FR-121, BRD_FR-122, BRD_FR-139).
* Dépendances exécutoires, contrôles négatifs, contraintes du projet, plan des effets et contrôle de dérive.
* Configuration de l'usine (DD-027) : outils externes déclarés par étape, appel d'un processus par un autre, étapes parallèles (BRD_FR-020), niveau « instance » de bibliothèques de processus partagées, pause, consignes et retour à une étape antérieure (BRD_FR-023, BRD_FR-025, BRD_FR-026).
* Exécution (DD-027) : déploiement Kubernetes (NFR-025), bacs à sable distants, autres environnements d'agents branchés par un protocole standard.
* Hors périmètre du MVP : autres canaux et webhooks génériques ; les exécutions planifiées restent exclues tant que BRD_BR-014 s'applique.

Ligne de coupe : le calendrier est fixe et le périmètre s'ajuste (BRD_DD-015). La liste de repli ordonnée des MUST rétrogradables en SHOULD (BRD_OQ-024, échéance 2026-11-15) et le critère de déclenchement BRD_DD-047 sont à établir avec la planification des lots.

TODO (Build) : ordre de livraison des épics et lots internes du MVP.

---

## Indicateurs de succès (Success Metrics)

TODO (Build) : plan de mesure par objectif produit (définition, référence, cible, fenêtre, source de données, `GOAL-###`), en s'appuyant sur les KPI des BG du BRD et sur EP-013.

---

## Risques et hypothèses (Risks and Assumptions)

### Hypothèses clés (Key Assumptions)

Les hypothèses A-003, A-004 et A-006 à A-016 du BRD sont à tester pendant le MVP (BRD_RES-005) ; A-007 est partiellement contredite (C84).

| ID  | Hypothèse | Statut de preuve | Impact si fausse | Mitigation | Source |
|-----|-----------|------------------|------------------|------------|--------|
| TODO (Build) | – | – | – | – | – |

### Éléments ouverts hérités du BRD

| ID          | Sujet                                                                                         | Phase cible    | Traitement dans le PRD                          |
|-------------|-----------------------------------------------------------------------------------------------|----------------|-------------------------------------------------|
| BRD_RES-004 | Seuils provisoires de BRD_NFR-002, 006, 008, 010, 011, 032, 046 (échéance 2026-10-31)          | PRD            | Résolu : seuils fixés (NFR-001 à NFR-008, NFR-011, NFR-012) |
| BRD_OQ-027  | Mesure de BG-001 pour les processus enchaînés                                                 | PRD            | Résolu (DD-012)                                 |
| BRD_OQ-029  | Délai maximal d'attente de l'intégration continue de l'équipe                                 | PRD            | Résolu (DD-013)                                 |
| BRD_OQ-008  | Profil de qualité TypeScript                                                                  | PRD            | Résolu : seuils skraft-plugin (DD-009, NFR-008) |
| BRD_OQ-011  | Profil d'analyse statique de sécurité                                                         | PRD            | Résolu (DD-018, NFR-011) |
| BRD_OQ-014  | Durées de conservation par défaut                                                             | PRD            | Résolu (DD-019, NFR-012, NFR-013) |
| BRD_OQ-018  | Configuration de référence des mesures de performance                                         | PRD            | Résolu (DD-011)                                 |
| BRD_OQ-030  | Déclaration de la priorité d'une intention                                                    | PRD            | Esquisse 1.0 (BRD_FR-104 est SHOULD)            |
| BRD_RES-006 | Détails de conception issus de `verify-01`                                                    | PRD            | En cours : EP-001 à EP-008, EP-011, EP-012 rédigés (propositions 13.a à 16.k) ; EP-009, EP-010, EP-013, EP-014 à rédiger |
| BRD_OQ-005  | Obligations réglementaires attendues par les adoptants européens                              | PRD            | Qualification juridique avant la 1.0            |
| BRD_OQ-019  | Qualification CRA de Skwad et de ses livraisons                                               | PRD            | Qualification juridique avant la 1.0            |
| BRD_OQ-024  | Liste de repli des MUST (échéance 2026-11-15)                                                 | Implementation | Suivi dans le cadrage de release                |
| BRD_OQ-001  | Relecteurs du BRD                                                                             | Future-Release | Suivi                                           |
| BRD_OQ-006  | Cible définitive de BG-005                                                                    | Operations     | Suivi via GOAL-005                              |
| BRD_OQ-028  | Nouvelle validation après mise à jour sans conflit                                            | Operations     | Règle actuelle conservée (BRD_DD-053)           |
| BRD_RES-005 | Hypothèses à tester pendant le MVP                                                            | Implementation | Suivi                                           |
| BRD_RES-007 | Suivi de R-005 et R-021 dès le MVP                                                            | Implementation | Suivi via EP-013                                |

### Dispositions des constats de recherche (Research Finding Dispositions)

Recherche `build-01` (solutions de référence, 2026-10-02) : `.copilot-tracking/prd-sessions/skwad-prd/research/build-01-reference-solutions.md`. Aucune solution n'y est nommée (DD-006).

| Preuves | Constat résumé | Disposition | Cibles | Justification |
|---------|----------------|-------------|--------|---------------|
| P02 | Validation hors ligne puis connectée | incorporated | FR-027, AC-112 | Détecte les erreurs dépendant de l'instance avant intégration. |
| P03 | Effort de raisonnement par étape | incorporated | FR-018, AC-024, FR-174 | Également attendu par BRD_RES-006 ; efforts acceptés déclarés par modèle (EP-012). |
| P05 | Permissions d'outils par étape | incorporated | FR-081, AC-113, AC-114 | Renforce BRD_BR-012 dès la configuration. |
| P07 | Résultat structuré lu par les transitions | incorporated | FR-082, AC-115, AC-116 | Rend les transitions conditionnelles vérifiables. |
| P20 | Évaluateur séparé, retour sous forme de critique | incorporated | FR-067, FR-074 | Appuie 10.b et 10.e (DD-026). |
| P21 | Artefacts téléchargeables | incorporated | FR-072 | Appuie 10.d (DD-026). |
| P04, P08, P11, P12, P16 | Règles de modèles, fragments, budget par étape, échec d'étape, API | incorporated | FR-083 à FR-086, NFR-023 | Arbitrage du sponsor (DD-027). |
| P14 | Fournisseurs d'isolation | revised | CON-002, NFR-025 | Conteneurs de l'hôte au MVP ; Kubernetes et bacs à sable distants à la 1.0 (DD-027). |
| P06, P09, P10, P13, P19 | Outils externes, parallélisme, bibliothèques partagées, pause et consignes, autres environnements d'agents | deferred | Cadrage 1.0 | Arbitrage du sponsor (DD-027). |
| P15 | Autres canaux, webhooks, exécutions planifiées | rejected | Cadrage 1.0 | Hors MVP (BRD_CON-005) ; planification contraire à BRD_BR-014 (DD-027). |
| P17 | Boutons de décision dans la messagerie | incorporated | FR-122, FR-125, AC-178, AC-179 | Boutons « Accepter » et « Rejeter » dans le fil Slack et sur la page de la livraison, motif obligatoire au rejet (BRD_FR-046). |
| P18 | Demande de fusion en brouillon, passée prête en fin de processus | incorporated | FR-087, FR-089, FR-090 | Brouillon dès le premier commit, prête seulement quand la livraison est prête à valider (BRD_FR-042, BRD_BR-013). |
| P22 | Capacités absentes des deux solutions | incorporated | Contexte produit | Confirme les différenciateurs de Skwad. |

### Registre des risques (Risk Register)

Risques hérités à probabilité élevée : R-005 (calendrier, 85 MUST) et R-021 (nouvelles validations répétées sur les dépôts actifs) du BRD.

| ID      | Risque                                                                                                                                                    | Probabilité | Impact | Mitigation                                                                                                                                                              |
|---------|-----------------------------------------------------------------------------------------------------------------------------------------------------------|-------------|--------|-------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| RSK-001 | Sur la configuration de référence (8 vCPU, 32 Go), 50 exécutions simultanées (NFR-004) et les démonstrations provisionnées sur l'hôte (NFR-003) se disputent les ressources et dégradent NFR-001. | Moyenne     | Élevé  | Test de charge dès le premier lot d'orchestration ; démonstrations déplaçables vers l'infrastructure de l'équipe (BRD_FR-086) ; réviser DD-011 si le test échoue. Démonstrations actives plafonnées sur l'hôte et détruites au plus tard après 7 jours (FR-101, NFR-027). |
| RSK-002 | La répartition des exécutions sur plusieurs comptes d'IA d'un même fournisseur (DD-010) enfreint les conditions d'utilisation de ce fournisseur (BRD_CON-009). | Moyenne | Élevé | Attestation de conformité obligatoire par compte, y compris pour l'usage conjoint de plusieurs comptes, inscrite à l'audit (FR-178) ; comptes d'organisation seulement au MVP (FR-179) ; aucun renvoi d'une requête refusée sur un autre compte et une seule clé par étape (FR-183, FR-184) ; respect préventif des quotas déclarés (FR-182) ; comptes de l'équipe propriétaire uniquement (FR-180) ; contrôle par NFR-040 ; obligations de l'adoptant documentées (FR-190) ; revue juridique des conditions des deux environnements d'agents avant le MVP. |
| RSK-003 | Les quotas des fournisseurs de modèles, plutôt que l'instance, limitent la capacité réelle en dessous de NFR-004 et NFR-005. | Élevée | Moyen | Plusieurs comptes par fournisseur (FR-177, FR-182) ; quotas, plafonds et saturation visibles (FR-181, FR-188) ; attente motivée par fournisseur et échéance (FR-185) ; bascule d'étapes vers un autre niveau de modèle (FR-176) ; capacité de répartition mesurée sur fournisseur simulé (NFR-039), NFR-004 et NFR-005 restant mesurées hors ressources des fournisseurs (BRD_DD-038) ; part du temps passé en attente de quota suivie par EP-013. |
| RSK-004 | Des concepteurs d'usine peu familiers de Git ou des fichiers structurés renoncent à configurer l'usine au MVP, faute d'éditeur visuel (DD-015). | Moyenne     | Moyen  | Valeurs fournies par Skwad utilisables sans configuration (FR-015) ; documentation et exemples complets (FR-028) ; messages d'erreur localisés (FR-021) ; commande de validation hors instance (FR-027) ; éditeur visuel à la 1.0 (BRD_FR-019). |
| RSK-005 | La souplesse de la définition permet d'affaiblir les garde-fous de l'usine (gates, bornes, accès des agents). | Moyenne     | Élevé  | Refus d'activation des définitions qui affaiblissent un gate ou omettent une borne (FR-021, FR-022) ; approbation par un concepteur d'usine (FR-020, FR-166) ; dépôt d'usine inaccessible aux agents (FR-029). |
| RSK-006 | Une skill reprise d'une source externe contient des instructions malveillantes ou des scripts dangereux, ou une licence incompatible avec BRD_CON-007. | Moyenne     | Élevé  | Intégration approuvée par un concepteur d'usine (FR-020, FR-166) ; scripts exécutés uniquement dans l'environnement isolé de l'étape (FR-030, EP-005) ; skill attachée seulement aux étapes qui en ont besoin (FR-029). |
| RSK-007 | Une fenêtre résiduelle subsiste entre le contrôle avant fusion (FR-110) et la fusion, la forge ne vérifiant pas l'état de la branche cible au moment de la fusion (BRD_BR-013). | Faible | Élevé | Fusion conditionnée à la tête de branche acceptée (FR-110) ; recommandation aux équipes d'exiger des branches à jour avant fusion ; contrôle a posteriori de la révision fusionnée et entrée d'audit en cas d'écart (NFR-028). |
| RSK-008 | L'hypothèse A-013 du BRD est fausse : la protection de branche de l'équipe n'exige pas le statut de validation humaine, ce qui permet une fusion sans acceptation en mode fusion par l'équipe. | Moyenne | Élevé | Lecture et signalement de la protection de branche (FR-119) ; audit des fusions sans acceptation (FR-118). |
| RSK-009 | Les porteurs répondent aux validations plus lentement que prévu (hypothèse BRD A-011), ce qui absorbe le gain de délai visé par GOAL-001. | Moyenne | Élevé | Boutons de décision dans Slack (FR-122) ; relances (FR-139) ; file des décisions (FR-141) ; délégués désignés (FR-130) ; délai de décision suivi par EP-013. |
| RSK-010 | La grammaire stricte des commandes (FR-123, FR-124) fait traiter comme ambigus des messages d'acceptation sincères et lasse les porteurs. | Moyenne | Moyen | Boutons privilégiés sur Slack ; rappel des commandes à chaque message ambigu (FR-127) ; part des messages ambigus mesurée pendant le MVP pour réviser la grammaire à la 1.0. |
| RSK-011 | Des comptes GitHub ou Slack non associés à un utilisateur Skwad (EP-011) empêchent les porteurs de décider depuis leur canal. | Moyenne | Moyen | Refus explicite avec lien vers la page de la livraison (FR-129) ; association des comptes intégrée à l'arrivée d'une équipe (EP-011). |
| RSK-012 | Une adresse de commit usurpée fait passer un changement du dépôt d'usine pour l'œuvre d'un concepteur d'usine. | Moyenne | Élevé | Approbation établie uniquement par les comptes GitHub résolus (FR-166) ; identité Git limitée à l'attribution (FR-161, FR-167). |
| RSK-013 | Les porteurs des équipes pilotes n'associent pas leurs comptes et voient leurs demandes refusées, ce qui freine l'adoption (GOAL-005). | Élevée | Moyen | Motif de refus invitant à l'association (FR-165) ; association en une autorisation OAuth (FR-159, FR-160) ; vérification des associations à l'intégration de chaque équipe pilote. |
| RSK-014 | Aucun des deux environnements d'agents ne permet d'utiliser un modèle local par un point d'accès configurable, ce qui bloque BRD_AC-076. | Faible | Élevé | Vérification de compatibilité au début du MVP (question 16.i) ; à défaut, arbitrage du sponsor sur un composant d'agent propre à Skwad pour les modèles locaux (FR-175). |

TODO (Build) : autres risques produit.

---

## Glossaire (Glossary)

Le glossaire du BRD s'applique. Termes propres au PRD :

| Terme       | Définition                                                                                  | Contexte                         |
|-------------|---------------------------------------------------------------------------------------------|----------------------------------|
| Épic        | Regroupement d'exigences produit formant une capacité livrable du MVP, identifié `EP-###`.  | Structure des FR du PRD (DD-003) |
| `BRD_` (préfixe) | Référence à un identifiant du BRD-2026-Q3-001 v1.1.0 (par exemple `BRD_FR-001`).    | Traçabilité (DD-004)             |
| Demande source | Issue GitHub, message Slack de premier niveau ou formulaire web à l'origine d'une intention. | EP-001 (FR-010, FR-012) |
| Canal d'origine | Lieu où Skwad publie les retours d'une intention : l'issue, le fil Slack du message source ou, pour le web, la page de l'intention. | EP-001 (FR-004, FR-006) |
| Intention active | Intention qui n'est pas dans un état terminal. | EP-001 (FR-010) |
| État terminal | État final d'une intention : « mise en production », « en échec », « close sans changement » ou « arrêtée ». | EP-001 (FR-012) |
| Définition de l'usine | Ensemble des fichiers qui déclarent les processus, instructions des agents, affectations des modèles, quality gates, limites et paramètres des projets d'une équipe. | EP-003 (DD-015, FR-014) |
| Dépôt d'usine | Dépôt Git déclaré pour une équipe et contenant sa définition de l'usine ; inaccessible aux agents. | EP-003 (FR-014, FR-029) |
| Skill | Répertoire du dépôt d'usine contenant un fichier `SKILL.md` (nom, description, instructions) et ses ressources, mis à la disposition des étapes agent auxquelles il est attaché. | EP-003 (FR-030) |
| Niveau de définition | Couche de la définition : valeurs fournies par Skwad, niveau de l'équipe, niveau du projet ; le niveau le plus précis l'emporte. | EP-003 (FR-015) |
| Branche dédiée | Branche du dépôt de l'équipe propre à une intention, sur laquelle seule l'usine pousse les commits de l'exécution. | EP-007 (FR-087) |
| Demande de fusion en brouillon | Demande de fusion ouverte dès la production, non proposée à la fusion tant que la livraison n'est pas prête à valider. | EP-007 (FR-087, FR-089) |
| Révision livrée | Révision de la branche dédiée couverte par le dossier de preuves, exposée par la démonstration et soumise à la décision du porteur. | EP-007 (FR-093, FR-121) |
| Mode de fusion | Choix, par projet, entre fusion par l'usine (par défaut) et fusion par l'équipe (BRD_DD-022). | EP-007 (FR-107) |
| Méthode de fusion | Manière dont la forge intègre la demande de fusion à la branche cible : commit de fusion, écrasement ou rebasage. | EP-007 (FR-108) |
| Statut de validation humaine | Statut publié par l'usine sur la demande de fusion, en succès seulement si l'acceptation porte sur la révision courante validée sur l'état courant de la branche cible (BRD_DD-037). | EP-007 (FR-115 à FR-117) |
| Acceptation invalidée | Acceptation enregistrée qui ne permet plus la fusion parce que la révision ou la branche cible a changé (BRD_BR-013). | EP-007 (FR-113) |
| Page de la livraison | Vue de la livraison prête à valider, accessible depuis la page de l'intention, qui présente la démonstration, le dossier de preuves et les boutons de décision. | EP-007, EP-008 (FR-125) |
| Demande de validation | Sollicitation d'une décision du porteur ou d'un délégué désigné sur une révision prête à valider ; ouverte jusqu'à une décision, son remplacement par une nouvelle demande ou l'arrêt de l'exécution. | EP-008 (FR-121) |
| Statut de décision | État d'une livraison au regard de la validation humaine : « non acceptée » (y compris sans réponse), « acceptée » ou « rejetée ». | EP-008 (FR-137) |
| Commande de décision | Message ou commentaire reconnu comme décision : « accepter » ou « rejeter <catégorie> » suivi du motif, préfixé de « /skwad » sur GitHub (Proposition, questions 14.a et 14.b). | EP-008 (FR-123, FR-124) |
| Délai de relance | Durée, en jours ouvrés, après laquelle une demande de validation sans décision donne lieu à une relance ; 2 jours ouvrés par défaut. | EP-008 (FR-139, FR-140) |
| Jour ouvré | Jour du lundi au vendredi dans le fuseau horaire de l'équipe ; jours fériés non pris en compte au MVP (Proposition, question 14.k). | EP-008 (FR-140) |
| Compte associé | Compte GitHub ou compte Slack d'un espace de travail dont un utilisateur Skwad a prouvé la possession par autorisation OAuth. | EP-011 (FR-159, FR-160) |
| Identité Git | Adresses vérifiées et adresse de non-réponse du compte GitHub associé d'un utilisateur, servant à attribuer les commits, jamais à autoriser une action. | EP-011 (FR-161, FR-167) |
| Auteur non associé | Compte externe dont aucun utilisateur actif de Skwad n'a prouvé la possession ; traité comme non habilité. | EP-011 (FR-165) |
| Matrice des rôles | Table des actions permises à chaque rôle d'une équipe. | EP-011 (FR-156) |
| Jeton d'API | Jeton personnel, à durée limitée et révocable, portant les droits de son titulaire sur l'API. | EP-011 (FR-158) |
| Dépôt principal | Dépôt d'un projet ciblé par les intentions soumises depuis Slack ou le formulaire web (Proposition, question 15.l). | EP-011 (FR-148) |
| Compte d'IA | Compte, abonnement ou clé d'API d'une équipe auprès d'un fournisseur de modèles, déclaré dans le dépôt d'usine et dont la clé est un secret géré par Skwad. | EP-012 (FR-177, DD-010) |
| Attestation de conformité | Déclaration, attribuée au concepteur d'usine qui l'approuve, que les conditions d'un fournisseur autorisent l'usage automatisé d'un compte d'IA et, le cas échéant, l'usage conjoint de plusieurs comptes. | EP-012 (FR-178, BRD_CON-009) |
| Quota déclaré | Limite de consommation d'un compte, d'un groupe de comptes ou d'un fournisseur par fenêtre de temps, déclarée par l'équipe selon son contrat ; distincte d'un budget d'IA. | EP-012 (FR-181) |
| Plafond d'étapes simultanées | Nombre maximal d'étapes agent servies en même temps par un compte, un groupe de comptes ou un fournisseur. | EP-012 (FR-181, FR-182) |
| Limite de débit | Refus temporaire d'une requête par un fournisseur, assorti ou non d'une échéance, au-delà d'un débit autorisé. | EP-012 (FR-184) |
| Niveau de modèle | Nom logique (par exemple « standard ») référencé par une étape ou une règle et associé par l'équipe à un modèle déclaré. | EP-012 (FR-176) |
| Modèle exécuté localement | Modèle hébergé sur le réseau de l'adoptant, accessible par une URL de point d'accès, sans compte d'IA. | EP-012 (FR-175) |

---

## Validation (Sign-Off)

### Liste d'approbation

* Sponsor produit : Sébastien DEGODEZ – approuve l'opportunité et l'alignement stratégique.
* Product Owner : Sébastien DEGODEZ – approuve la complétude des exigences.
* Responsable technique : TODO.
* Responsable qualité : TODO.
* Juridique et conformité : TODO (requis avant la 1.0, BRD_OQ-005, BRD_OQ-019).

Date d'approbation : TODO.

### Dérogations (Waivers)

Aucune.

### Préparation du transfert (Handoff Readiness)

TODO (Finalize).

---

## Avertissement (Disclaimer)

> [!CAUTION]
> **Disclaimer:** This agent is an assistive tool only. It does not provide product management approval, technical feasibility validation, or business sign-off and does not replace product managers, engineering leads, business stakeholders, or other qualified human reviewers.
> The output consists of suggested requirements, acceptance criteria, and product specifications to support a user's own product planning and decision-making.
> All Product Requirements Documents, functional requirements, non-functional requirements, and constraint definitions generated by this tool must be independently reviewed and validated by appropriate product and engineering reviewers before adoption. Outputs from this tool do not constitute product approval, requirements sign-off, or engineering commitment.

---

## Métadonnées du document (Document Metadata)

* Version du modèle : 1.0.0.
* Modèle canonique : `requirements-author/templates/prd/prd-full.md`.
* Licence : CC-BY 4.0 (Microsoft HVE-Core).
* Attribution : Microsoft HVE-Core Team.
