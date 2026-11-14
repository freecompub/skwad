---
prd_id: "PRD-2026-Q3-001"
title: "Skwad – Usine logicielle autonome : PRD du MVP"
status: "draft"
version: "1.1.0-draft.10"
owners: ["Sébastien DEGODEZ"]
reviewers: ["Sébastien DEGODEZ (relecteur unique jusqu'à désignation d'autres relecteurs, BRD_OQ-001)"]
created_date: "2026-09-30"
last_updated: "2026-11-14"
product_goal_ids: ["GOAL-001", "GOAL-002", "GOAL-003", "GOAL-004", "GOAL-005", "GOAL-006"]
product_goal_smart_status: "pass"
fr_to_ac_coverage_threshold_pct: 80.0
fr_to_goal_coverage_threshold_pct: 100.0
diagram_format: "mermaid"
lineage:
  supersedes: []
  superseded_by: []
source_brd_id: "BRD-2026-Q3-001"
source_brd_version: "1.2.0-draft.4"
source_brd_sha256: "bb6d512f17928759eeabf19ec2d65e1867efaa8f8b80e1447c6daae87a8ff796"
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

> **PRD-2026-Q3-001** | Statut : draft | Version : 1.1.0-draft.10 | Dernière mise à jour : 2026-11-14 | Source : BRD-2026-Q3-001 v1.2.0-draft.4

## Résumé exécutif (Executive Summary)

Skwad est un produit open source (AGPL-3.0), auto-hébergé, qui permet à une équipe de développement d'opérer une « dark factory » logicielle : des agents d'IA transforment une intention exprimée par un humain en changements livrés, testés et démontrables, sans qu'aucun humain n'écrive ni ne modifie le code. L'humain formule l'intention, puis valide le résultat observable (BRD_DD-003, BRD_BR-001).

Ce PRD traduit le BRD BRD-2026-Q3-001 v1.2.0-draft.4 en capacités produit ; comme le BRD, il est repris en brouillon et modifié directement (DD-033). Il détaille le MVP livrable au plus tard le 2027-01-26 (BRD_CON-004), soit les 87 exigences fonctionnelles MUST et les 35 exigences non fonctionnelles MUST du BRD, regroupées en 21 épics, précédés du socle EP-000. La version 1.0 (2027-04-26) n'est qu'esquissée dans le cadrage de release (DD-002).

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
* Budgets d'IA bloquants par projet, par équipe et par période, en plus du budget par exécution, appliqués à tous les processus et au coût estimé.
* Instance partagée par plusieurs équipes cloisonnées, avec des rôles applicatifs par équipe.
* Boucle d'apprentissage qui applique ses améliorations sous forme de nouvelles versions de processus.

Invariants hérités du BRD que toute exigence du PRD doit préserver : BRD_BR-001 à BRD_BR-014, BRD_CON-001 à BRD_CON-009 et BRD_DD-002 (aucun produit d'inspiration cité). Au MVP, BRD_BR-011 est respectée ainsi : les publications sur les canaux n'agissent pas sur les systèmes de l'équipe ; l'écriture sur la branche dédiée et la demande de fusion restent réversibles ; la démonstration est isolée puis détruite (FR-100) ;
la fusion, seul effet irréversible, n'intervient qu'après l'acceptation humaine de la révision validée (FR-109, FR-110, FR-113) ; toute autre action à effet externe déclarée est refusée (FR-281, DD-031). Le risque résiduel d'une commande déterministe qui atteindrait une destination déclarée avec un secret est suivi par RSK-031 ; le plan des effets arrive à la 1.0.

---

## Utilisateurs et personas (Users and Personas)

| Persona                 | Partie prenante BRD | Jobs-to-be-done principaux                                                                  | Irritants clés                                                                         | Résultat de succès                                                           |
|-------------------------|---------------------|---------------------------------------------------------------------------------------------|----------------------------------------------------------------------------------------|------------------------------------------------------------------------------|
| Porteur d'intention     | SH-02               | Exprimer un besoin depuis son canal habituel ; juger le résultat livré sans lire le code    | Délais de livraison ; allers-retours de clarification ; résultat non démontrable        | Livraison acceptée au premier essai, observable en démonstration             |
| Concepteur d'usine      | SH-03               | Concevoir et faire évoluer les processus de fabrication ; garantir la qualité sans relecture | Absence de preuve de qualité ; coûts d'IA imprévisibles ; agents non maîtrisés          | Processus fiables, livraisons conformes au référentiel, coûts bornés         |
| Opérateur plateforme    | SH-04               | Installer, administrer et sécuriser l'instance ; gérer équipes, budgets et audit            | Installation complexe ; isolation insuffisante ; absence d'audit exploitable            | Instance installée en temps borné, isolée, auditable                         |
| Responsable d'équipe    | SH-11               | Suivre les indicateurs de délai, de qualité et de coût de son équipe                        | Gain de productivité non mesuré par rapport à une référence                             | Indicateurs BG-001 à BG-006 disponibles par équipe                           |

Parties prenantes consultées sans être utilisateurs directs : responsable sécurité et conformité (SH-06), direction technique (SH-07), contributeurs open source (SH-05).

Les quatre personas sont confirmés par la grille des parties prenantes du BRD. Le porteur d'intention (SH-02) et le concepteur d'usine (SH-03) y sont les utilisateurs principaux. L'opérateur plateforme (SH-04) et le responsable d'équipe (SH-11) y sont des utilisateurs secondaires. Chaque persona correspond à un rôle de la matrice des rôles d'EP-001 (FR-154, FR-155, FR-156) ; les rôles se cumulent dans une même équipe (DD-028).
Le parcours critique d'un persona est la suite minimale d'actions que le MVP doit permettre de bout en bout le 2027-01-26.

**Porteur d'intention (SH-02).** Il exprime un besoin depuis son canal habituel et juge le résultat sans lire le code.

1. Il associe ses comptes GitHub et Slack à son utilisateur Skwad (FR-159, FR-160) ; sinon, sa demande est refusée avec un motif qui l'invite à les associer (FR-005, FR-165).
2. Il soumet une intention par une issue GitHub étiquetée ou par une mention de l'application dans Slack (FR-001, FR-002) ; il reçoit un accusé de réception avec le lien de la page de l'intention (FR-004, FR-009, NFR-002).
3. Il répond aux questions de clarification dans le fil d'origine, au plus 3 tours par défaut (FR-038 à FR-040, DD-022). Il consulte ensuite la spécification, les critères qu'elle retient et les critères écartés (FR-041, FR-042).
4. Il suit l'avancement par les messages d'état publiés sur le canal d'origine (FR-006, FR-008) et par la chronologie de l'exécution (FR-192, FR-193).
5. Il reçoit le message « livraison prête à valider » avec le lien de la démonstration et celui du dossier de preuves (FR-007, FR-093, FR-121). Il éprouve le résultat sur la démonstration, dont l'accès lui est réservé (FR-094, FR-097, FR-099).
6. Il décide par le bouton « Accepter » ou « Rejeter » du fil Slack, par une commande `/skwad` dans l'issue GitHub ou depuis la page de la livraison (FR-122 à FR-125). Un rejet exige une catégorie et un texte (FR-133) ; la décision est confirmée sur le canal (FR-126, NFR-029). S'il tarde, il est relancé (FR-139) et retrouve la demande dans sa file des décisions (FR-141).
7. Après une acceptation, l'usine fusionne la révision acceptée (FR-109, FR-110). La mise en production est ensuite datée par le déploiement GitHub ou, à défaut, par la fusion, et lui est notifiée (FR-244, FR-245, FR-006). Après un rejet, une nouvelle exécution démarre avec le motif du rejet (FR-135).

**Délégués désignés (EP-017).** Un délégué désigné n'est pas un rôle. C'est un porteur d'intention du projet que le concepteur d'usine désigne dans la définition de l'usine (FR-130, FR-154). Son parcours reprend les étapes 5 et 6 du porteur : il est relancé avec lui (FR-139) et la demande figure dans sa file des décisions (FR-141). Il accède à la démonstration (FR-097) et décide avec la même confirmation et la même attribution que le porteur (FR-128, FR-126).
La délégation au cas par cas et l'escalade vers un suppléant relèvent de la 1.0 (BRD_FR-093, BRD_FR-094).

**Concepteur d'usine (SH-03).** Il conçoit les processus de fabrication et en garantit la qualité sans relire le code.

1. Il associe son compte GitHub (FR-159) et prend en main le dépôt d'usine que l'opérateur plateforme a déclaré à la création de l'équipe (FR-147, FR-014).
2. Il part des valeurs fournies par Skwad et des processus de référence (FR-015, FR-032, FR-037). Il redéfinit au niveau de l'équipe ou du projet les processus, les instructions, les skills et l'affectation des modèles (FR-016 à FR-018, FR-030, FR-083), puis vérifie le résultat avec la commande de validation hors instance (FR-027).
3. Il déclare les paramètres d'exécution du projet :
   * fournisseurs, modèles et comptes d'IA avec leur attestation de conformité (FR-173, FR-174, FR-177, FR-178) ;
   * barème de prix, budgets d'exécution et d'étape (FR-201, FR-205, FR-085) ;
   * secrets et destinations réseau (FR-057, FR-061) ;
   * démonstration, délégués désignés et environnement de production (FR-096, FR-130, FR-243).
4. Il approuve l'intégration du changement dans le dépôt d'usine (FR-020, FR-166). Skwad active la nouvelle version ou la refuse en donnant ses motifs (FR-019, FR-021, FR-022). Le concepteur consulte ensuite la définition active, assemblée à partir de ses niveaux (FR-025).
5. Il surveille les exécutions : chronologie, journaux d'étape, coûts et budgets (FR-192, FR-194, FR-195, FR-198). Il traite les notifications et reprend une exécution suspendue ou en échec (FR-216, FR-049, FR-215).
6. Il exploite les données d'apprentissage (FR-220, FR-221). Il examine puis intègre une proposition d'amélioration de l'usine (FR-222, FR-224, FR-234) et peut la retirer par un retour arrière (FR-236). Le suivi de GOAL-006 est assuré par FR-239.

**Opérateur plateforme (SH-04).** Il installe, administre et sécurise l'instance.

1. Il installe Skwad en auto-hébergement sur un hôte unique en 60 min au plus (NFR-024, CON-002) et contrôle le point de vérification de santé (NFR-060).
2. Il configure l'authentification par le fournisseur d'identité OIDC de l'organisation ou par des comptes locaux avec second facteur (FR-150, FR-151).
3. Il crée les équipes avec leur dépôt d'usine et les projets avec leurs dépôts GitHub et leurs canaux Slack. Pour chaque projet, il déclare s'il relève d'un domaine réglementé (FR-147, FR-148, FR-267).
4. Il ajoute les utilisateurs aux équipes avec leurs rôles (FR-154, FR-155). Il règle les plafonds d'exécutions et de démonstrations, les budgets d'équipe et les durées de conservation (FR-054, FR-101, FR-203, NFR-012).
5. Il suit l'exploitation : saturation des comptes d'IA (FR-188), métriques (NFR-058) et notifications de suspension (FR-211). Il reprend ou arrête une exécution en saisissant un motif (FR-049, FR-052).
6. Il consulte le journal d'audit filtré et l'exporte (FR-170, FR-171).
7. Il active le signal d'adoption après en avoir vu l'aperçu, puis en consulte l'historique (FR-274, FR-273, FR-280).

**Responsable d'équipe (SH-11).** Il suit le délai, la qualité et le coût de son équipe par rapport à sa référence.

1. L'opérateur plateforme lui attribue le rôle de responsable d'équipe (FR-154). Ce rôle peut se cumuler avec un autre.
2. Il enregistre au plus tard le 2027-01-25 la référence de délai de son équipe : médiane des 90 jours précédant l'adoption, avec sa méthode et l'événement de fin retenu (FR-240, FR-241). Il peut remplacer cette référence en donnant un motif (FR-242).
3. Il vérifie avec le concepteur d'usine que l'environnement de production est déclaré (FR-243). Cette déclaration permet de dater la mise en production par le déploiement plutôt que par la fusion (FR-244 à FR-246).
4. Il consulte la page Indicateurs de l'équipe (FR-264) :
   * délai médian et écart à la référence, décomposition par phase (FR-247, FR-250) ;
   * provenance des lignes livrées (FR-258) ;
   * taux de validation au premier essai (FR-260) ;
   * budgets et coûts (FR-261 à FR-263).

   Il ouvre le détail des livraisons qui composent chaque valeur (FR-265).
5. Il exporte les indicateurs et les communique au mainteneur (FR-266, hypothèse BRD A-014). Il consulte aussi le journal d'audit de son équipe (FR-170).

**Observateur (rôle d'EP-001).** L'observateur est un rôle de consultation, sans persona propre (DD-030). Il sert notamment le responsable sécurité et conformité (SH-06), la direction technique (SH-07) et les membres d'une équipe qui ne soumettent pas d'intention. Il consulte les intentions, les exécutions, les chronologies, les dossiers de preuves, la définition active et la page Indicateurs de son équipe (FR-009, FR-192, FR-072, FR-025, FR-264).
Il n'a accès ni au journal d'audit ni aux données d'apprentissage. Il ne peut ni soumettre, ni décider, ni arrêter une exécution (FR-156, AC-227, AC-254, AC-328).

---

## Décisions de conception (Design Decisions)

Les décisions du BRD sont référencées sous la forme `BRD_DD-###` ; les décisions ci-dessous sont propres au PRD.

| Decision ID | Décision                                                                                                                                                                                                                  | Justification                                                                                                                   | Décideur          | Date       | IDs liés                 |
|-------------|---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|---------------------------------------------------------------------------------------------------------------------------------|-------------------|------------|--------------------------|
| DD-001      | Le PRD est rédigé en français.                                                                                                                                                                                            | Continuité avec le BRD (BRD_DD-001) et langue de travail du sponsor.                                                            | Sébastien DEGODEZ | 2026-09-30 | BRD_DD-001               |
| DD-002      | Le PRD détaille le MVP (2027-01-26) ; la 1.0 (2027-04-26) est esquissée dans le cadrage de release et sera détaillée dans une révision ultérieure du PRD.                                                                 | Échéance de planification du MVP (BRD_RES-004 au 2026-10-31) et volume du BRD (139 FR).                                          | Sébastien DEGODEZ | 2026-09-30 | BRD_CON-004              |
| DD-003      | Le PRD structure le MVP en épics (`EP-###`) portant des exigences produit propres (`FR-###`, `NFR-###`, `AC-###`), chacune tracée vers les exigences du BRD.                                                              | Passer d'exigences métier à des capacités produit planifiables, sans dupliquer le BRD.                                          | Sébastien DEGODEZ | 2026-09-30 | –                        |
| DD-004      | Les références au BRD utilisent des familles préfixées `BRD_` (`BRD_FR-###`, `BRD_NFR-###`, `BRD_AC-###`, `BRD_BR-###`, `BRD_CON-###`, `BRD_DD-###`, `BRD_OQ-###`, `BRD_RES-###`) ; les objectifs métier restent `BG-###`. | Conformité au schéma d'identifiants (préfixe sans tiret interne) et absence de collision avec les identifiants du PRD.          | Sébastien DEGODEZ | 2026-09-30 | –                        |
| DD-005      | Le BRD approuvé fait autorité : aucune exigence du PRD ne contredit une règle métier, une contrainte ou une exigence MUST du BRD ; tout écart est consigné comme question ouverte et arbitré explicitement.                | Préserver l'autorité du BRD signé (handoff `BRD-2026-Q3-001-handoff-20260930T115500Z`).                                         | Sébastien DEGODEZ | 2026-09-30 | BRD_BR-001 à BRD_BR-014  |
| DD-006      | Le PRD ne cite aucun produit d'inspiration ; il nomme seulement les plateformes imposées par les contraintes du BRD.                                                                                                     | Continuité avec BRD_DD-002.                                                                                                     | Sébastien DEGODEZ | 2026-09-30 | BRD_DD-002, BRD_CON-008  |
| DD-007      | Le backend de Skwad est développé en .NET et soumis au profil de qualité .NET de skraft-plugin.                                                                                                                          | Choix technologique du sponsor ; Skwad doit atteindre le niveau de qualité qu'il impose à ses livraisons.                      | Sébastien DEGODEZ | 2026-09-30 | CON-001, NFR-009, BRD_NFR-033 |
| DD-008      | Au MVP, l'usine prend en charge le code .NET et TypeScript ; Java suit à la 1.0 ; les autres langages sont priorisés dès la 1.0 livrée.                                                                                   | Continuité avec le BRD (BRD_NFR-001, BRD_NFR-002, BRD_NFR-003) ; volonté du sponsor d'étendre rapidement les langages.         | Sébastien DEGODEZ | 2026-09-30 | NFR-007, NFR-008         |
| DD-009      | Le profil TypeScript reprend tous les seuils de skraft-plugin ; les seuils provisoires de BRD_NFR-002 deviennent définitifs.                                                                                               | Même exigence de qualité quel que soit le langage livré. Clôt le volet seuils de BRD_OQ-008.                                     | Sébastien DEGODEZ | 2026-09-30 | NFR-008, BRD_OQ-008      |
| DD-010      | Capacité au MVP : au moins 20 exécutions simultanées par projet et 50 par instance ; à la 1.0 : au moins 100 par instance. La capacité repose sur plusieurs comptes d'IA par fournisseur.                                  | Besoin du sponsor d'enchaîner de nombreuses exécutions ; les cibles dépassent BRD_NFR-010 (20) et BRD_NFR-046 (50), qui restent satisfaites. | Sébastien DEGODEZ | 2026-09-30 | NFR-004, NFR-005, NFR-006 |
| DD-011      | Configuration de référence des mesures : hôte Skwad de 8 vCPU, 32 Go de RAM et 256 Go de SSD ; application de référence .NET en couches (API web, base relationnelle, environ 50 000 lignes, environ 1 000 tests).       | Configuration courante du marché. Clôt BRD_OQ-018.                                                                              | Sébastien DEGODEZ | 2026-09-30 | NFR-001, NFR-003, NFR-004, BRD_OQ-018 |
| DD-012      | Pour une intention traitée par des processus enchaînés, l'indicateur principal de délai part de l'intention d'origine et va jusqu'à la mise en production du dernier changement de code qui en découle ; un indicateur secondaire mesure chaque élément de suivi, de son étiquetage à sa mise en production. | Garder BG-001 centré sur le besoin exprimé, tout en rendant visible le délai de chaque élément. Clôt BRD_OQ-027.                 | Sébastien DEGODEZ | 2026-09-30 | GOAL-001, EP-018 à EP-020, BRD_OQ-027 |
| DD-013      | Le délai d'attente par défaut des vérifications d'intégration continue de l'équipe est de 30 min, configurable par projet. Il ne s'applique pas aux délais des étapes agent, traités par BRD_FR-028 et BRD_FR-085.        | Choix du sponsor. Clôt BRD_OQ-029.                                                                                              | Sébastien DEGODEZ | 2026-09-30 | EP-013 à EP-015, BRD_FR-106, BRD_OQ-029 |
| DD-014      | Les seuils de latence du BRD sont conservés : chronologie p95 ≤ 2 s et démonstration p90 ≤ 15 min, mesurés sur la configuration de DD-011.                                                                               | Aucun ajustement demandé par le sponsor.                                                                                        | Sébastien DEGODEZ | 2026-09-30 | NFR-001, NFR-003         |
| DD-015      | La définition de l'usine (processus, instructions des agents, affectation des modèles, quality gates, limites et paramètres des projets) est déclarée dans un ou plusieurs fichiers texte versionnés dans Git, qui font foi. L'interface web l'affiche et, à la 1.0, la modifie en produisant des changements de ces fichiers (BRD_FR-019). Le schéma des fichiers est propre à Skwad (BRD_CON-008). | Demande du sponsor d'une usine entièrement configurable. Git apporte le versionnement, l'attribution, la traçabilité et la restauration exigés par BRD_BR-008. Au MVP, l'interface se limite à la consultation. | Sébastien DEGODEZ | 2026-10-02 | EP-002 et EP-003, FR-014 à FR-030, NFR-010, BRD_FR-011, BRD_FR-019, BRD_BR-008 |
| DD-016      | La définition de l'usine réside dans un dépôt Git dédié à chaque équipe, distinct des dépôts des projets. Elle s'assemble sur trois niveaux (Skwad, équipe, projet), le plus précis l'emportant. Le graphe de chaque processus est écrit en DOT et les paramètres en YAML (révisé par DD-035), les instructions des agents en Markdown, et les skills sont des répertoires contenant un fichier `SKILL.md`. La commande de validation hors instance est livrée au MVP. | Réponses du sponsor du 2026-10-02 (questions 3.a à 3.d). Le dépôt dédié tient la définition hors de portée des agents sans avoir à la retirer de leur espace de travail (BRD_BR-003, BRD_BR-006). La commande de validation permet de vérifier un changement avant de l'intégrer. | Sébastien DEGODEZ | 2026-10-02 | FR-014, FR-015, FR-027, FR-030 |
| DD-017      | Arbitrages d'EP-004 : une demande d'un auteur non habilité est refusée avec un motif publié (FR-005) ; relancer une demande terminée crée une nouvelle intention liée à la précédente (FR-012) ; au MVP, un échec de publication est seulement signalé sur la page de l'intention (FR-013) ; le formulaire web comporte uniquement le projet et une description en texte libre (FR-003) ; fermer l'issue ou supprimer le message source n'arrête pas l'intention, l'arrêt reste une action explicite (FR-031). L'interprétation de DD-013 est confirmée. | Réponses du sponsor du 2026-10-02 (questions 1.a à 1.e et 2.a). | Sébastien DEGODEZ | 2026-10-02 | FR-003, FR-005, FR-012, FR-013, FR-031, DD-013 |
| DD-018      | Profil d'analyse statique de sécurité : sur le code ajouté ou modifié, 100 % des constats résolus dans les couches domaine et application, au moins 80 % dans les autres couches, et dans tous les cas zéro constat de sévérité élevée ou critique, sur un profil couvrant au minimum l'OWASP Top 10. | Réponse du sponsor du 2026-10-02 (question 4.a), sur le modèle cœur/frontières des profils de qualité ; le plancher de BRD_NFR-006 est conservé. Clôt BRD_OQ-011. | Sébastien DEGODEZ | 2026-10-02 | NFR-011, BRD_NFR-006, BRD_OQ-011 |
| DD-019      | Conservation par défaut : 7 jours pour les journaux détaillés et les prompts ; 1 an pour les dossiers de preuves et le journal d'audit. | Réponse du sponsor du 2026-10-02 (question 4.b), appliquée aux données les plus volumineuses et les plus sensibles. BRD_NFR-045 (MUST) impose au moins 1 an pour l'audit ; les dossiers de preuves restent nécessaires au contrôle indépendant de GOAL-003. Clôt BRD_OQ-014. | Sébastien DEGODEZ | 2026-10-02 | NFR-012, NFR-013, BRD_NFR-032, BRD_NFR-045, BRD_OQ-014 |
| DD-020      | Fenêtre de mesure de GOAL-001 : période fixe de 14 jours, du 2027-01-26 au 2027-02-08 inclus, commune à toutes les équipes pilotes. | Réponses du sponsor du 2026-10-02 (questions 4.c et 5.c) ; une période commune rend les équipes comparables et débute avec la fenêtre de GOAL-003. | Sébastien DEGODEZ | 2026-10-02 | GOAL-001 |
| DD-021      | Arbitrages des processus de référence : boucle de correction bornée par défaut à 3 itérations, modifiable par équipe ou projet (FR-032) ; au MVP, sélection du processus par les seuls libellés de l'issue GitHub, sans classification par un agent (FR-036) ; une anomalie non reproductible renvoie l'intention en clarification au lieu de la déclarer en échec (FR-035) ; le test de reproduction est protégé contre l'étape de correction (FR-034). | Réponses du sponsor du 2026-10-02 (questions 6.a à 6.c). | Sébastien DEGODEZ | 2026-10-02 | FR-032, FR-034, FR-035, FR-036 |
| DD-022      | Arbitrages d'EP-006 : seules les réponses d'un porteur d'intention de l'équipe sont prises en compte, une réponse dans le fil Slack n'ayant pas besoin de mentionner l'application (FR-039) ; la clarification est bornée par défaut à 3 tours, modifiable par équipe ou projet, sans expiration au MVP (FR-040). | Réponses du sponsor du 2026-10-02 (questions 7.a et 7.b). | Sébastien DEGODEZ | 2026-10-02 | FR-039, FR-040 |
| DD-023      | Un critère d'acceptation sans source dans l'intention ou les réponses est écarté de la spécification et affiché comme « critère écarté » sur la page de l'intention (FR-042) ; un critère qu'aucun scénario exécutable ne peut vérifier renvoie l'intention en clarification, sans nouvelle tentative de dérivation (FR-045). | Réponses du sponsor du 2026-10-02 (questions 7.c et 7.d, option 1). L'usine n'élargit pas la demande et ne tient pas pour vérifié un critère qui ne l'est pas (BRD_BR-001, BRD_BR-005). | Sébastien DEGODEZ | 2026-10-02 | FR-042, FR-045 |
| DD-024      | Arbitrages d'EP-007 : statut « en attente » pour une exécution placée en file (FR-047) ; la reprise d'une exécution en échec ouvre une nouvelle série de boucles de correction et est inscrite à l'audit (FR-049) ; tout porteur d'intention de l'équipe peut arrêter une exécution, comme le concepteur d'usine et l'opérateur plateforme (FR-052) ; plafond de concurrence de l'instance fixé par l'opérateur, 50 par défaut (FR-054). | Réponses du sponsor du 2026-10-02 (questions 8.a à 8.d). | Sébastien DEGODEZ | 2026-10-02 | FR-047, FR-049, FR-052, FR-054 |
| DD-025      | Arbitrages d'EP-005 : les valeurs des secrets sont administrées dans Skwad par le concepteur d'usine, par équipe ou par projet, et ne sont plus jamais réaffichées (FR-057) ; un secret manquant suspend l'exécution, reprise possible après sa création (FR-058) ; l'environnement d'une exécution suspendue est libéré puis recréé à la reprise (FR-060). | Réponses du sponsor du 2026-10-02 (questions 9.a à 9.c). | Sébastien DEGODEZ | 2026-10-02 | FR-057, FR-058, FR-060 |
| DD-026      | Les pratiques de deux solutions open source de référence servent de base de comparaison (recherche `build-01`), sans qu'aucune soit nommée ni qu'aucun élément en soit repris. En découlent : effort de raisonnement par étape (FR-018), validation hors ligne et connectée (FR-027), rôle et profil d'outils par étape (FR-081), résultat structuré des étapes (FR-082) ; et l'adoption des propositions 10.b (FR-067), 10.d (FR-072) et 10.e (FR-074), appuyées par ces pratiques. | Demande du sponsor du 2026-10-02 de prendre ces solutions comme référence et de n'être consulté que sur les doutes. | Sébastien DEGODEZ | 2026-10-02 | FR-018, FR-027, FR-067, FR-072, FR-074, FR-081, FR-082, BRD_CON-008 |
| DD-027      | Arbitrages des écarts relevés par la recherche `build-01` et des questions 10.a, 10.c, 10.f. Au MVP : règles d'affectation des modèles par portée (FR-083), import de fragments de processus (FR-084), budget par étape (FR-085), traitement configurable de l'échec d'une étape (FR-086), API publique complète avec flux d'événements (NFR-023), environnements d'agents en conteneurs sur l'hôte Skwad (CON-002). À la 1.0 : outils externes par étape, appel de sous-processus, étapes parallèles, niveau « instance » de bibliothèques partagées, pause et consignes en cours d'exécution, retour à une étape antérieure, bacs à sable distants, déploiement Kubernetes (NFR-025), autres environnements d'agents par protocole standard. Hors MVP : autres canaux et webhooks ; exécutions planifiées exclues (BRD_BR-014). Propositions de FR-064, FR-071 et FR-077 confirmées. Kubernetes confirmé à la 1.0 le 2026-10-17 (question 12.a) : NFR-025 vaut pour la 1.0 et CON-002 (conteneurs sur l'hôte Skwad) pour le MVP. | Réponses du sponsor du 2026-10-02 (questions 11.a à 11.l, 10.a, 10.c, 10.f) et du 2026-10-17 (question 12.a). | Sébastien DEGODEZ | 2026-10-02 | FR-064, FR-071, FR-077, FR-083 à FR-086, NFR-023 à NFR-025, CON-002 |
| DD-028      | Arbitrages d'EP-013 à EP-015, EP-017, EP-001 et EP-008 : recommandations des questions 13.a à 16.k adoptées sans exception. Principaux points : demande de fusion en brouillon au premier commit, passée prête juste avant la sollicitation humaine (FR-087, FR-089) ; démonstration à accès authentifié par Skwad, détruite au plus tard 7 jours après sa mise à disposition, 20 démonstrations actives par défaut sur l'hôte (FR-097, FR-100, FR-101) ; au-delà du délai d'attente de la CI de l'équipe, signalement et poursuite de l'attente (FR-104) ; commit de fusion par défaut et intégration de la branche cible par fusion (FR-108, FR-111) ; statut `skwad/validation-humaine` publié dans les deux modes de fusion (FR-115) ; boutons Slack, commandes strictes et préfixe `/skwad` sur GitHub, décision non modifiable et demande sans expiration (FR-122 à FR-124) ; motif de rejet composé d'une catégorie et d'un texte (FR-133) ; relance tous les 2 jours ouvrés par défaut (FR-140) ; authentification OIDC ou compte local avec second facteur (FR-150) ; rôles par équipe cumulables, opérateur plateforme au niveau de l'instance (FR-154, FR-155) ; association des comptes par OAuth et identité Git issue du compte GitHub (FR-159 à FR-161) ; niveaux de modèles fournis par Skwad (FR-176) ; attestation de conformité obligatoire et comptes d'organisation seulement (FR-178, FR-179) ; un compte d'IA par étape, jamais de renvoi d'une requête refusée avec un autre compte (FR-182 à FR-184) ; suspension après 60 min d'attente d'un compte (FR-186). Détail de chaque arbitrage : [skwad-prd-decisions.md](./skwad-prd-decisions.md). | Réponse du sponsor du 2026-10-19 : adoption de toutes les recommandations. | Sébastien DEGODEZ | 2026-10-19 | FR-087 à FR-191, NFR-026 à NFR-040 |
| DD-029      | Arbitrages d'EP-009 à EP-011, EP-021, EP-018 à EP-020, EP-016, des NFR restantes et de la liste de repli : recommandations des questions 17.a à 22.n adoptées sans exception. Principaux points : budget par exécution obligatoire, budgets d'équipe et de projet au mois civil, USD seulement, budgets et barème lus dans la version active à chaque contrôle (FR-206, FR-203, FR-204, FR-207, seule exception au gel de FR-024) ; coût mesurable requête par requête, sinon « coût non mesurable » (FR-208) ; journal d'étape en direct (NFR-042) ; analyse d'amélioration déclenchée par 3 rejets de même catégorie sur une version de processus ou à la demande, sans calendrier, budget de 5 USD, 1er mois d'usage compté depuis la première intention (FR-219 à FR-224, GOAL-006) ; mise en production datée par le déploiement GitHub vers l'environnement de production déclaré, à défaut par la fusion après 14 jours ; commit externe détecté par le registre de provenance (FR-243 à FR-247, FR-254) ; signal d'adoption activé par l'opérateur après aperçu, GOAL-005 mesuré sur les signaux de janvier complétés par les données communiquées par les pilotes (FR-272 à FR-280) ; ASVS 5.0.0 niveau 1, CloudEvents, OpenMetrics et traces OTLP au MVP, interface en français et en anglais (NFR-054 à NFR-062) ; liste de repli de BRD_OQ-024 et critère de déclenchement de BRD_DD-047 (revues du 2026-12-01, du 2026-12-15 et du 2027-01-05, gel au 2027-01-12). Détail de chaque arbitrage : [skwad-prd-decisions.md](./skwad-prd-decisions.md). | Réponse du sponsor du 2026-10-19 : adoption de toutes les recommandations. Clôt BRD_OQ-024. | Sébastien DEGODEZ | 2026-10-19 | FR-192 à FR-280, NFR-041 à NFR-064, BRD_OQ-024, BRD_DD-047 |
| DD-030      | Arbitrages de fin de Build (questions 23.a à 23.d) : aucune exigence ajoutée entre le gel du 2027-01-12 et le MVP du 2027-01-26, la période servant aux campagnes finales, à la correction des anomalies et à l'intégration des équipes pilotes ; FR-230 à FR-232, FR-234 à FR-236 et FR-238 rattachées à l'entrée 11 de la liste de repli, BRD_FR-062 étant réalisée par FR-019, FR-020, FR-024, FR-166 et FR-239 ; l'observateur est un rôle de consultation sans persona propre ; le squelette du lot L1 utilise l'environnement d'agents dont la remontée des coûts requête par requête est vérifiée en premier, la vérification de BRD A-007 étant avancée au lot L1. Détail de chaque arbitrage : [skwad-prd-decisions.md](./skwad-prd-decisions.md). | Réponses du sponsor du 2026-10-19 (recommandations adoptées). | Sébastien DEGODEZ | 2026-10-19 | Personas, ordre de livraison, BRD_OQ-024, RSK-015 |
| DD-031      | Arbitrages de la revue qualité de Validate (questions 24.a à 24.l) : GOAL-002 et GOAL-004 évalués du 2027-01-26 au 2027-02-24 inclus ; BRD_BR-011 respectée au MVP en refusant toute action à effet externe irréversible hors de celles de l'usine (FR-281), plan des effets à la 1.0 ; purge des journaux détaillés et des prompts à 7 jours dès le MVP (NFR-012) ; redéploiement d'une démonstration expirée à la demande du porteur (FR-282) ; règles implicites des champs descriptifs promues en exigences ; registre détaillé des arbitrages dans [skwad-prd-decisions.md](./skwad-prd-decisions.md) ; avancement partiel de BRD_FR-013 confirmé (FR-021) ; CON-002 maintenue pour le MVP et contraintes réglementaires suivies avec BRD_OQ-005 et BRD_OQ-019 ; lien nominatif obligatoire pour une démonstration sur l'infrastructure de l'équipe (FR-098) ; accessibilité WCAG 2.2 niveau A au MVP (NFR-065) ; dérogation W-001 pour les approbateurs technique et qualité ; mutants équivalents exclus seulement s'ils sont déclarés, justifiés et confirmés par un agent juge (NFR-007, NFR-008). | Réponses du sponsor du 2026-10-19 aux constats `PRD_STANDARD_FINDINGS_V1` de la revue de Validate (recommandations adoptées). | Sébastien DEGODEZ | 2026-10-19 | GOAL-002, GOAL-004, FR-021, FR-098, FR-281, FR-282, NFR-007, NFR-008, NFR-012, NFR-065, CON-002, W-001 |
| DD-032      | Corrections de la revue qualité de Finalize (constats `req-qual-001` à `req-qual-008` du rapport `finalize-v0.18.0`) : FR-281 à FR-294 placées dans les lots L1 à L4 ; justification action par action de BRD_BR-011 au MVP et risque résiduel RSK-031 ; étapes agent de clarification et de dérivation soumises aux budgets d'étape, de projet et d'équipe, leur coût imputé à l'intention (FR-294) ; mesure de GOAL-006 en cas de rétrogradation du rang 11 ; NFR-012 limitée aux journaux détaillés et aux prompts (MUST, MVP) et NFR-066 pour les autres catégories (SHOULD, 1.0) ; motif du statut « en attente » porté par FR-047 et AC-070 ; lignes ajoutées à la matrice des rôles. | Constats de la revue de Finalize ; corrections confirmées par le sponsor lors de l'approbation du 2026-10-19, dont FR-294 et NFR-066. | Sébastien DEGODEZ | 2026-10-19 | FR-047, FR-281 à FR-294, NFR-012, NFR-066, RSK-031, AC-070, AC-443 |
| DD-033      | Le PRD, jamais utilisé depuis son approbation, est repris en brouillon (1.1.0-draft.1) et modifié directement, à la suite du BRD 1.2.0-draft.1. La restriction des modèles par zone d'hébergement et la qualification des obligations européennes sortent du cadrage de la 1.0 ; l'avertissement de domaine réglementé d'EP-016 est conservé. | Décision du sponsor du 2026-11-14 (BRD_DD-060). | Sébastien DEGODEZ | 2026-11-14 | BRD_DD-060, EP-016 |
| DD-034      | Skwad exécute les processus avec son propre moteur d'exécution, développé en .NET (CON-001). Le moteur possède la boucle d'exécution, les sessions d'agent et le journal ; les environnements d'exécution d'agents (BRD_CON-006) sont des adaptateurs qui exécutent un tour d'agent à sa demande et ne possèdent ni session ni journal. Aucun mécanisme d'orchestration d'un outil hôte tiers n'est requis. | Décision du sponsor du 2026-11-14 (BRD_DD-061). Un seul journal, un seul modèle d'événements et un seul chemin de permissions, quel que soit l'environnement d'agents ; l'exécution devient observable étape par étape. | Sébastien DEGODEZ | 2026-11-14 | BRD_DD-061, BRD_CON-006, CON-001, EP-007, EP-008 |
| DD-035      | Le graphe d'un processus (FR-016) est déclaré dans un fichier DOT : la forme d'un nœud donne son type (départ, fin, étape agent, commande déterministe, décision humaine, condition, départ en parallèle, jonction, appel d'un autre processus) et ses attributs nomment l'agent, le skill et la classe de modèle. Une arête porte soit une issue attendue, soit une condition sur les champs déclarés du résultat (FR-082). Chaque arête de retour porte une borne d'itérations obligatoire, et le moteur plafonne en plus le nombre de visites d'une étape par exécution. Une étape peut être marquée comme porte de fin : l'exécution ne se termine en succès que si elle a réussi. Aucun prompt ni nom de modèle n'y figure : les instructions restent en Markdown (FR-017) et l'affectation des modèles en YAML (FR-018, FR-083). Le dialecte est propre à Skwad (BRD_CON-008). Révise DD-016 et FR-014. | Décision du sponsor du 2026-11-14 : le graphe DOT est déjà la base de travail du référentiel de craft. Les arêtes expriment les boucles, le différentiel se relit dans une demande de fusion et le fichier se dessine sans outil propre. | Sébastien DEGODEZ | 2026-11-14 | DD-016, FR-014, FR-016, FR-017, FR-018, FR-083, BRD_CON-008 |
| DD-036      | Le journal d'une exécution est en ajout seul et fait foi ; la base de données n'en est qu'une projection pour les listes, la chronologie, les coûts et la recherche. Chaque étape y enregistre son entrée, son résultat, son coût et, à sa fin, un point de reprise : la révision de la branche dédiée qui contient son travail. La reprise (FR-049, FR-060) remet l'espace de travail à la révision du dernier point de reprise, réutilise le résultat enregistré des étapes terminées et ne réexécute que l'étape interrompue et les suivantes. Chaque exécution d'une étape a son propre identifiant, distinct du nombre de visites et du nombre de tentatives : une reprise ajoute une exécution, elle ne réécrit pas l'histoire. Une étape peut être déclarée « toujours réexécutée à la reprise » lorsque sa réussite ne garantit pas la validité de ce qu'elle a produit. Une étape dont l'effet externe a pu avoir lieu n'est jamais rejouée sans décision humaine. | Décision du sponsor du 2026-11-14 (BRD_DD-061). Reprendre sans repayer les agents, et reconstruire tout état affiché à partir d'une seule source. | Sébastien DEGODEZ | 2026-11-14 | BRD_DD-061, FR-049, EP-007, EP-009 à EP-011 |
| DD-037      | Les garanties sont portées par le moteur, pas par le graphe. Chaque action d'un agent traverse, dans cet ordre : les contrôles déclarés par la définition de l'usine, les garde-fous du moteur, la permission, puis l'isolation. Un contrôle déclaré peut refuser une action ou en restreindre les arguments, jamais accorder ce qu'un garde-fou refuse. La permission n'est jamais une question posée à un humain (BRD_BR-001) : une action hors du profil d'outils de l'étape (FR-081) est refusée, et l'agent en reçoit le motif. Lorsqu'un environnement d'agents exécute lui-même ses outils, le moteur garantit seulement le refus d'une action avant son exécution ; la restriction des arguments et le filtrage des résultats ne valent que pour les outils que le moteur exécute. La suite de conformité (NFR-037) vérifie ce refus pour chaque environnement. Les actions à effet externe (poussée, demande de fusion, fusion) sont des opérations du moteur, qui vérifie lui-même le verdict et la décision humaine requis. | Décision du sponsor du 2026-11-14 (BRD_DD-061). Une copie modifiée d'un processus ne peut contourner aucune règle métier. | Sébastien DEGODEZ | 2026-11-14 | BRD_DD-061, BRD_BR-011, FR-081, FR-281, EP-005, EP-013 à EP-015 |
| DD-038      | Le résultat de chaque étape agent est contraint par un schéma déclaré (FR-082) et validé par le moteur, que l'environnement d'agents sache ou non imposer une sortie structurée. Une réponse hors schéma donne lieu à un nombre borné de tours de correction dans la même session (2 par défaut), puis met l'étape en échec ; aucune transition ne dépend d'un texte libre. Le verdict d'une revue par lectures indépendantes est calculé par le moteur à partir des constats des relecteurs et de leur vérification par un agent distinct ; aucun agent ne le prononce. | Décision du sponsor du 2026-11-14, reprise de la règle de verdict du référentiel de craft. Le flux reste déterministe même quand le contenu ne l'est pas. | Sébastien DEGODEZ | 2026-11-14 | FR-082, EP-012, BRD_DD-019 |
| DD-039      | Le référentiel skraft-plugin s'exécute nativement sur le moteur : ses agents, ses skills et leur enchaînement sont repris tels quels dans la définition fournie par Skwad (FR-015) ; ses scripts d'état, son serveur d'outils et son intégration aux orchestrations d'outils hôtes ne le sont pas. | Décision du sponsor du 2026-11-14 (BRD_DD-061) : Skwad devient la base d'exécution du référentiel. | Sébastien DEGODEZ | 2026-11-14 | BRD_DD-061, BRD_DD-007, FR-015, FR-030 |
| DD-040      | Le découpage du MVP en contextes bornés, avec leurs agrégats, commandes, requêtes et événements, est tenu dans un document compagnon, `skwad-prd-domain-model.md`. Ce document ne crée aucune exigence : chaque élément renvoie à un épic, et le PRD fait foi en cas d'écart. | Demande du sponsor du 2026-11-14 : préparer le découpage en modules et la séparation des commandes et des requêtes sans alourdir le PRD. | Sébastien DEGODEZ | 2026-11-14 | DD-034, DD-036, EP-001 à EP-021 |
| DD-041      | Le découpage des épics en stories suit les skills `backlog-slicing` et `story-elaboration` du référentiel skraft. Le PRD prépare ce découpage dans la section « Préparation du découpage des épics » : résultat, contrôles de fin et fil traceur de chaque épic, tranches des épics denses et questions de cadrage (QC-01 à QC-06). | Demande du sponsor du 2026-11-14 : préparer le découpage dès le PRD pour que la carte des stories soit vérifiable mécaniquement (couverture de chaque FR, un fil traceur par épic, dépendances réelles seulement). | Sébastien DEGODEZ | 2026-11-14 | EP-001 à EP-021, DD-039 |
| DD-042      | Un épic EP-000 « Socle de la plateforme et moteur d'exécution » est créé et construit avant tous les autres : il réalise CON-001, CON-002, NFR-009, NFR-023 et DD-034 à DD-037, sans exigence BRD MUST. Pour le découpage, seul l'ordre des lots L1 à L6 est repris : leurs dates sont indicatives et les jalons du backlog n'ont pas d'échéance. Tranche QC-01 et QC-02. | Réponses du sponsor du 2026-11-14 : le socle mérite son épic, et les dates des lots, déjà dépassées pour L1, ne pilotent pas le découpage. Les échéances de BRD_CON-004 ne sont pas modifiées par cette décision. | Sébastien DEGODEZ | 2026-11-14 | EP-000, DD-034 à DD-037, DD-041, CON-001, CON-002, NFR-009, NFR-023 |
| DD-043      | Chaque NFR du PRD est rattachée à un seul épic, celui dont les stories la vérifient ; les NFR transverses (qualité du code de Skwad, résilience, API, installation, authentification, observabilité, bilinguisme, accessibilité, capacité) sont rattachées à EP-000. La table figure dans « Préparation du découpage des épics ». Tranche QC-04. | Réponse du sponsor du 2026-11-14. La couverture de chaque épic doit lister les NFR et les contraintes qui le lient avant le découpage en stories. | Sébastien DEGODEZ | 2026-11-14 | EP-000 à EP-021, DD-041, DD-042 |
| DD-044      | Les épics sont numérotés dans leur ordre de construction, et les quatre épics les plus denses sont découpés en nouveaux épics. Correspondance, ancien → nouveau : EP-011 → EP-001 ; EP-003 → EP-002 (définition de l'usine) et EP-003 (processus de référence) ; EP-001 → EP-004 ; EP-005 inchangé ; EP-002 → EP-006 ; EP-004 → EP-007 ; EP-012 → EP-008 ; EP-009 → EP-009 (chronologie et journaux), EP-010 (coûts et budgets) et EP-011 (contrôle, suspension, reprise) ; EP-006 → EP-012 ; EP-007 → EP-013 (demande de fusion et démonstration), EP-014 (intégration continue de l'équipe et intégrité de la fusion) et EP-015 (mode fusion par l'équipe) ; EP-014 → EP-016 ; EP-008 → EP-017 ; EP-013 → EP-018 (délai), EP-019 (provenance) et EP-020 (indicateurs de l'équipe) ; EP-010 → EP-021. Les identifiants `FR`, `NFR` et `AC` ne changent pas. Une mention de l'ancien épic entier est devenue une plage (par exemple « EP-013 à EP-015 »). Tranche QC-03. | Réponse du sponsor du 2026-11-14 : de nouveaux épics plutôt que des tranches, et une numérotation cohérente avec l'ordre. Le PRD n'ayant pas encore servi, aucun backlog ne dépend des anciens identifiants. | Sébastien DEGODEZ | 2026-11-14 | EP-000 à EP-021, DD-041, DD-042 |
| DD-045      | Ordre des canaux dans le découpage : GitHub d'abord, l'interface web aussitôt après, Slack en dernier. Chaque épic qui sert plusieurs canaux livre sa partie commune, puis GitHub (fil traceur), puis l'interface web, puis Slack. Slack reste dans le périmètre du MVP (BRD_CON-005). La liste de repli et le contenu des lots, qui placent encore la soumission web en zone de coupe, sont à réviser (QC-07). Tranche QC-05. | Réponse du sponsor du 2026-11-14 : il faut une interface de bureau pour visualiser ce que fait l'usine avant d'ouvrir un second canal de conversation. | Sébastien DEGODEZ | 2026-11-14 | EP-001, EP-004, EP-017, BRD_CON-005, FR-003 |
| DD-046      | Dans EP-008, le contrat d'adaptateur d'un environnement d'exécution d'agents (DD-034) est la première story ; chaque environnement fait ensuite l'objet d'une story distincte, vérifiée par la suite de conformité. Tranche QC-06. | Réponse du sponsor du 2026-11-14. Chaque environnement fonctionne et se vérifie sans l'autre ; le squelette du lot L1 n'en utilise qu'un. | Sébastien DEGODEZ | 2026-11-14 | EP-008, DD-034, NFR-037, FR-172 |
| DD-047      | Toute vue de visualisation de Skwad (graphe d'un processus, graphe et chronologie d'une exécution, file des décisions, page d'une livraison, indicateurs) est construite pour s'afficher à deux endroits : dans l'interface web de Skwad et comme canvas de l'application GitHub Copilot. Une vue ne dépend que de l'API publique (NFR-023). EP-000 livre la coquille commune aux deux. Les exigences correspondantes restent à écrire (QC-08). | Demande du sponsor du 2026-11-14 : les utilisateurs de l'application GitHub Copilot visualisent l'usine sans quitter leur outil. | Sébastien DEGODEZ | 2026-11-14 | EP-000, NFR-023, DD-045 |
| DD-048      | DD-035 à DD-038 sont précisées après relecture, le 2026-11-14, de la documentation et du code publics de trois solutions open source de référence dans leur état du 2026-11-13 : types de nœuds complets, conditions d'arête et porte de fin (DD-035) ; point de reprise lié à une révision du code, identifiant d'exécution d'étape et étape toujours réexécutée (DD-036) ; permission sans question à un humain et limite des contrôles sur les environnements qui exécutent leurs propres outils (DD-037) ; tours de correction d'un résultat hors schéma (DD-038). Le calcul du verdict de revue par le moteur ne vient d'aucune des trois : il est propre à Skwad et à son référentiel de craft. Deux écarts restent à arbitrer (QC-09, QC-10). | Demande du sponsor du 2026-11-14 de vérifier la proposition sur ces références. Aucune n'est nommée et aucun élément n'en est repris (BRD_DD-002, DD-006, BRD_CON-008). | Sébastien DEGODEZ | 2026-11-14 | DD-035, DD-036, DD-037, DD-038, DD-026, NFR-037 |
| DD-049      | Les étapes parallèles et l'appel d'un processus par un autre sont livrés au MVP (FR-295 à FR-298, AC-444 à AC-451), dans EP-002 pour leur déclaration et EP-007 pour leur exécution, au lot L2 ; DD-027, qui les plaçait à la 1.0, est révisée sur ces deux points. Deux limites au MVP : les branches parallèles sont en lecture seule, et un processus appelé n'en appelle aucun autre ; les branches en écriture et les appels sur plusieurs niveaux restent à la 1.0. Le MVP couvre 87 exigences BRD MUST. Les différenciateurs rappelés dans le contexte produit suivent le BRD 1.2.0-draft.3. Tranche QC-09 et QC-10. | Décision du sponsor du 2026-11-14 (BRD_DD-062). L'enchaînement du référentiel de craft (DD-039) lance ses relecteurs en parallèle et appelle sa revue comme un processus à part ; ses relecteurs ne modifient rien, ce qui rend la limite en lecture seule sans effet sur lui. | Sébastien DEGODEZ | 2026-11-14 | BRD_DD-062, BRD_FR-020, BRD_FR-143, DD-027, DD-038, DD-039, FR-084, FR-295 à FR-298 |
| DD-050      | La pause (FR-299), les consignes de pilotage (FR-300, FR-301) et l'arrêt global des exécutions avec blocage des démarrages (FR-302, FR-303) sont spécifiés pour la 1.0 dans EP-007, sans changer le périmètre ni les lots du MVP. La pause libère la place de concurrence et prend effet à la fin de l'étape en cours ; sa reprise redemande une place comme un démarrage. Une consigne n'est remise qu'aux agents producteurs : dérivation des scénarios, relecteurs et commandes déterministes n'en reçoivent jamais. Les plafonds de concurrence, la file et les blocages sont portés par un seul agrégat `RunAdmission` par instance ; l'arrêt global est un processus qui émet un `StopRun` par exécution ; la portée « hôte d'exécution » remplace « nœud » (DD-035). Commandes et événements ajoutés au [modèle de domaine](./skwad-prd-domain-model.md) (DM-05 tranché). | Besoins issus des maquettes des écrans Exécution et Flotte (2026-11-14) ; l'arrêt global s'appuie sur BRD_FR-144 (BRD_DD-063). L'indépendance des relecteurs protège la valeur de preuve du verdict (FR-029). | Sébastien DEGODEZ | 2026-11-14 | BRD_FR-023, BRD_FR-026, BRD_FR-144, EP-007 |

---

## Objectifs produit (Product Goals)

Chaque objectif produit décline un objectif métier du BRD pour la fenêtre du MVP. Les cibles sont confirmées par les décisions du sponsor (DD-020, DD-029).

* `GOAL-001` : Mesurer, pour chaque équipe pilote, le délai médian entre la soumission d'une intention et sa mise en production, comparé à la référence de l'équipe, afin de confirmer ou réviser la cible de réduction de 50 %.
  * Objectif métier : BG-001.
  * Priorité : MUST.
  * KPI : Part des équipes pilotes disposant d'une référence enregistrée et d'un délai médian calculé (BRD_FR-075, BRD_FR-076). Cible : 100 % des équipes pilotes. Pour les processus enchaînés, le délai principal part de l'intention d'origine et un délai secondaire est calculé par élément de suivi (DD-012). Fenêtre : du 2027-01-26 au 2027-02-08 inclus (DD-020).
* `GOAL-002` : Garantir que 100 % des changements livrés du 2027-01-26 au 2027-02-24 inclus sont produits par des agents.
  * Objectif métier : BG-002.
  * Priorité : MUST.
  * KPI : Part des lignes livrées dont la provenance est un agent (BRD_FR-077) ; nombre de livraisons proposées à la validation avec un commit externe (FR-254, BRD_FR-097). Cible : 100 % ; zéro. Fenêtre : du 2027-01-26 au 2027-02-24 inclus (DD-031).
* `GOAL-003` : Atteindre un taux de validation au premier essai d'au moins 70 % sur la fenêtre du 2027-01-26 au 2027-02-24, avec 100 % d'un échantillon de 10 livraisons conformes aux profils .NET et TypeScript lors d'un contrôle indépendant.
  * Objectif métier : BG-003.
  * Priorité : MUST.
  * KPI : Taux de validation au premier essai (BRD_FR-078) ; conformité de l'échantillon (BRD_NFR-001, BRD_NFR-002).
* `GOAL-004` : N'émettre aucune requête vers un modèle après l'atteinte d'un budget applicable et produire au coût entièrement mesuré 100 % des livraisons issues d'un environnement qui rapporte le coût, du 2027-01-26 au 2027-02-24 inclus.
  * Objectif métier : BG-004.
  * Priorité : MUST.
  * KPI : Nombre de requêtes émises après l'atteinte d'un budget applicable (cible : zéro) ; part des livraisons au coût entièrement mesuré, toute livraison au coût estimé étant signalée (BRD_FR-051, BRD_FR-079, BRD_FR-111). Fenêtre : du 2027-01-26 au 2027-02-24 inclus (DD-031).
* `GOAL-005` : Compter au moins 2 organisations pilotes actives au 2027-02-26, afin de réviser la cible d'adoption de la 1.0.
  * Objectif métier : BG-005.
  * Priorité : SHOULD.
  * KPI : Nombre d'organisations pilotes actives (au moins une intention validée dans le mois), comptées selon la méthode de BG-005. Cible : ≥ 2 au 2027-02-26 (BRD_OQ-006, hypothèse A-014 du BRD). Source : signaux d'adoption de janvier 2027, complétés par le nombre de février à date relevé dans l'historique local (FR-280) et communiqué volontairement par les équipes pilotes (DD-029).
* `GOAL-006` : Rendre opérationnelle la première boucle d'apprentissage pour chaque équipe pilote.
  * Objectif métier : BG-006.
  * Priorité : MUST.
  * KPI : Part des équipes pilotes ayant appliqué au moins une amélioration approuvée (BRD_FR-061, BRD_FR-062) pendant leur 1er mois d'usage, compté depuis la première intention d'un projet de l'équipe (DD-029). Cible : 100 %.

**Évaluation SMART** (Validate, 2026-10-19, après DD-031) :

| Objectif | Spécifique | Mesurable | Atteignable | Relevant | Temporellement borné | Commentaire |
|----------|------------|-----------|-------------|----------|----------------------|-------------|
| GOAL-001 | Oui | Oui | Oui | Oui | Oui | Disponibilité de la mesure ; fenêtre du 2027-01-26 au 2027-02-08 (DD-020). |
| GOAL-002 | Oui | Oui | Oui | Oui | Oui | Fenêtre du 2027-01-26 au 2027-02-24 (DD-031) ; commit externe défini par FR-254. |
| GOAL-003 | Oui | Oui | Oui | Oui | Oui | Seuil de 70 % et échantillon de 10 livraisons, fenêtre du 2027-01-26 au 2027-02-24. |
| GOAL-004 | Oui | Oui | Oui | Oui | Oui | Deux cibles chiffrées, fenêtre du 2027-01-26 au 2027-02-24 (DD-031). |
| GOAL-005 | Oui | Oui | Oui | Oui | Oui | Au moins 2 organisations au 2027-02-26 ; source fixée par DD-029. |
| GOAL-006 | Oui | Oui | Oui | Oui | Oui | 1er mois d'usage compté depuis la première intention (DD-029). |

**Statut** : pass.

---

## Exigences fonctionnelles (Functional Requirements)

Les exigences produit `FR-###` sont rédigées par épic pendant la phase Build. Chaque exigence précise l'acteur, le déclencheur, le résultat attendu, les critères d'acceptation (`AC-###`), les objectifs produit (`GOAL-###`) et les exigences BRD couvertes (`BRD_FR-###`).

### Épics du MVP

| Épic  | Titre                                                  | Exigences BRD couvertes (MUST)                                                                                                                                                         | Objectifs      |
|-------|--------------------------------------------------------|----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|----------------|
| EP-000 | Socle de la plateforme et moteur d'exécution | Aucune : réalise CON-001, CON-002, les NFR transverses (DD-043) et DD-034 à DD-037 | – |
| EP-001 | Administration multi-équipes et audit | BRD_FR-068, BRD_FR-069, BRD_FR-070, BRD_FR-095 | GOAL-005 |
| EP-002 | Définition de l'usine sous forme de fichiers | BRD_FR-011, BRD_FR-012, BRD_FR-014, BRD_FR-020, BRD_FR-143 | GOAL-003, GOAL-006 |
| EP-003 | Processus de référence | BRD_FR-015, BRD_FR-016 | GOAL-003, GOAL-006 |
| EP-004 | Réception et suivi des intentions | BRD_FR-001, BRD_FR-002, BRD_FR-003, BRD_FR-004, BRD_FR-127 | GOAL-001 |
| EP-005 | Isolation des exécutions et secrets | BRD_FR-029, BRD_FR-030, BRD_FR-128 | GOAL-002, GOAL-004, GOAL-005 |
| EP-006 | Clarification et dérivation de la spécification | BRD_FR-005, BRD_FR-006, BRD_FR-007 | GOAL-001, GOAL-003 |
| EP-007 | Orchestration des exécutions | BRD_FR-021, BRD_FR-022, BRD_FR-024, BRD_FR-027 | GOAL-001 |
| EP-008 | Fournisseurs et environnements d'exécution d'agents | BRD_FR-071 | GOAL-004 |
| EP-009 | Chronologie et journaux d'étape | BRD_FR-049, BRD_FR-050 | GOAL-004 |
| EP-010 | Coûts et budgets | BRD_FR-051, BRD_FR-056, BRD_FR-058, BRD_FR-091, BRD_FR-092, BRD_FR-111, BRD_FR-112 | GOAL-004 |
| EP-011 | Contrôle des budgets, suspension et reprise | BRD_FR-138 | GOAL-004 |
| EP-012 | Validation automatisée et dossier de preuves | BRD_FR-031, BRD_FR-033, BRD_FR-034, BRD_FR-035, BRD_FR-036, BRD_FR-037, BRD_FR-038, BRD_FR-040, BRD_FR-083, BRD_FR-084, BRD_FR-085, BRD_FR-100, BRD_FR-101, BRD_FR-102, BRD_FR-123, BRD_FR-124 | GOAL-003 |
| EP-013 | Demande de fusion et démonstration | BRD_FR-042, BRD_FR-043, BRD_FR-086, BRD_FR-087, BRD_FR-106 | GOAL-001, GOAL-003 |
| EP-014 | Intégration continue de l'équipe et intégrité de la fusion | BRD_FR-044, BRD_FR-088, BRD_FR-107, BRD_FR-108, BRD_FR-109, BRD_FR-136 | GOAL-001, GOAL-003 |
| EP-015 | Mode fusion par l'équipe | BRD_FR-089, BRD_FR-103, BRD_FR-110, BRD_FR-141 | GOAL-001, GOAL-003 |
| EP-016 | Domaines réglementés et signal d'adoption | BRD_FR-080, BRD_FR-082, BRD_FR-098, BRD_FR-099 | GOAL-005 |
| EP-017 | Validation humaine et file des décisions | BRD_FR-045, BRD_FR-046, BRD_FR-047, BRD_FR-048, BRD_FR-064, BRD_FR-090 | GOAL-001, GOAL-003 |
| EP-018 | Délai de l'intention à la mise en production | BRD_FR-075, BRD_FR-076 | GOAL-001 à GOAL-004 |
| EP-019 | Provenance et commits externes | BRD_FR-077, BRD_FR-097 | GOAL-001 à GOAL-004 |
| EP-020 | Indicateurs de l'équipe | BRD_FR-078, BRD_FR-079 | GOAL-001 à GOAL-004 |
| EP-021 | Boucle d'apprentissage | BRD_FR-059, BRD_FR-061, BRD_FR-062 | GOAL-006 |

Total : 87 exigences BRD MUST réparties sur 21 épics (EP-001 à EP-021), chacune rattachée à un seul épic : une exigence réalisée par plusieurs épics issus d'un même découpage est comptée dans le premier. EP-000 n'en porte aucune : il livre le socle sur lequel les 21 autres sont construits (DD-042, DD-044).

### Préparation du découpage des épics

Cette section prépare les 22 épics pour leur découpage en stories selon les skills `backlog-slicing` et `story-elaboration` du référentiel skraft (DD-041). Elle ne crée aucune exigence : elle ajoute à chaque épic ce que la carte des stories attend de lui et consigne les décisions de cadrage prises avant le premier découpage.

Règles reprises du skill, appliquées ici :

* Un épic du PRD donne un épic du backlog, avec le même identifiant et le même titre.
* Chaque épic porte un résultat en une phrase (pour qui, ce qui change) et 2 à 5 contrôles de fin, dont la livraison en production.
* La première story de chaque épic est son fil traceur : le chemin le plus mince à travers toutes les couches que l'épic touche, démontrable une fois terminé.
* Une story couvre au plus 4 FR et ne descend pas sous une demi-journée ; un épic compte en général 8 à 12 stories.
* Une dépendance entre stories n'existe que pour un prérequis réel (donnée, décision ou code produit par une autre story), jamais pour redire l'ordre de construction.
* Un jalon par lot du PRD (L1 à L6), sans date d'échéance (DD-042) ; une story n'attend jamais une story d'un jalon ultérieur.

Règles propres à Skwad, décidées par le sponsor :

* Les épics sont numérotés dans leur ordre de construction (DD-044).
* Dans un épic qui sert plusieurs canaux, les stories suivent l'ordre GitHub, puis interface web, puis Slack : la partie commune d'abord, GitHub pour le fil traceur, l'interface web aussitôt après pour visualiser le résultat, Slack en dernier (DD-045).
* Dans EP-008, le contrat d'adaptateur vient d'abord, puis une story par environnement d'agents (DD-046).
* Toute vue de visualisation livrée par un épic est aussi affichable comme canvas de l'application GitHub Copilot (DD-047).

#### Résultat, contrôles de fin et fil traceur de chaque épic

« Lots » indique le premier lot où l'épic apparaît, puis ceux où il se poursuit. Seul l'ordre des lots compte pour le découpage (DD-042).

| Épic | Titre | Lots | Résultat (pour qui, ce qui change) | Terminé quand | Fil traceur proposé |
|------|-------|------|------------------------------------|---------------|---------------------|
| EP-000 | Socle de la plateforme et moteur d'exécution | L1 | L'équipe qui développe Skwad dispose d'une instance déployée, d'un moteur d'exécution et d'une coquille d'interface sur lesquels chaque épic se branche. | Le dépôt se construit et passe le profil de qualité en intégration continue ; une instance se déploie sur un hôte à conteneurs ; une exécution écrit son journal et se relit après un redémarrage ; une vue s'affiche dans l'interface web et comme canvas ; livré avant tout autre épic. | Un processus à une étape déterministe, lancé par l'API sur une instance déployée, s'exécute, son journal se relit après un redémarrage et son graphe s'affiche. |
| EP-001 | Administration multi-équipes et audit | L1, L6 | L'opérateur plateforme ouvre l'instance à plusieurs équipes : chaque action est rattachée à un utilisateur, un rôle et une équipe. | Une équipe, un projet et leurs rôles sont créés et appliqués ; l'auteur d'un événement GitHub est résolu, puis celui d'un événement Slack ; le journal d'audit se consulte ; livré avec L1. | Un opérateur crée une équipe et un projet rattaché à un dépôt GitHub, attribue un rôle, et l'action paraît au journal d'audit. |
| EP-002 | Définition de l'usine sous forme de fichiers | L1 | Le concepteur d'usine décrit son usine dans des fichiers versionnés. | Une définition du dépôt d'usine est lue, assemblée sur trois niveaux, validée puis activée ; un processus invalide est refusé avec son motif ; la validation hors instance fonctionne ; livré avec L1. | Un fichier de processus à une étape est lu depuis le dépôt d'usine, validé, activé et affiché avec son graphe (FR-014 à FR-016). |
| EP-003 | Processus de référence | L1, L5 | Une équipe qui n'a rien déclaré dispose d'un processus d'évolution et d'un processus de correction prêts à l'emploi. | Le processus d'évolution de référence s'applique par défaut ; la sélection par libellé fonctionne ; le processus de correction reproduit l'anomalie avant de la corriger ; livré avec L5. | Une intention sans processus personnalisé est traitée par le processus d'évolution de référence. |
| EP-004 | Réception et suivi des intentions | L1, L6 | Le porteur d'intention soumet son besoin depuis GitHub, l'interface web ou Slack, et suit son avancement sur le même canal. | Une issue GitHub étiquetée crée une intention ; la page de l'intention montre son état ; le formulaire web puis une mention Slack en créent une aussi ; un auteur non habilité est refusé avec un motif ; livré avec L1. | Une issue GitHub étiquetée devient une intention visible sur sa page (FR-001). |
| EP-005 | Isolation des exécutions et secrets | L1 | L'équipe sait que chaque exécution tourne dans un environnement isolé, sans accès aux secrets qu'elle n'a pas déclarés. | Chaque exécution a son environnement ; un secret manquant suspend l'exécution ; une exécution suspendue ne consomme aucune ressource ; livré avec L1. | Une étape s'exécute dans un conteneur créé pour elle, avec un secret injecté par son nom, puis le conteneur est détruit. |
| EP-006 | Clarification et dérivation de la spécification | L1, L2 | Le porteur d'intention obtient une spécification vérifiable de son besoin sans rédiger de critères lui-même. | Une question de clarification reçoit sa réponse sur le canal ; les critères sans source sont écartés et affichés ; les scénarios de validation restent hors de portée des agents producteurs ; livré avec L2. | Une intention claire donne une spécification et un scénario de validation, sans clarification (FR-038, FR-041, FR-043). |
| EP-007 | Orchestration des exécutions | L1, L2 | Le concepteur d'usine voit une exécution avancer étape par étape et peut la reprendre ou l'arrêter. | Une exécution suit le graphe figé de sa version ; les boucles s'arrêtent à leur borne ; une exécution suspendue ou en échec reprend ; la concurrence est plafonnée ; le test de charge de L2 passe. | Une exécution d'un processus à une étape démarre, se termine et affiche son statut (FR-046). |
| EP-008 | Fournisseurs et environnements d'exécution d'agents | L1, L2 | Le concepteur d'usine branche ses fournisseurs, ses modèles et ses comptes d'IA, sur l'un ou l'autre des deux environnements d'agents. | Le contrat d'adaptateur est défini ; chaque environnement passe la suite de conformité ; un modèle local est utilisable ; les exécutions se répartissent entre les comptes sous quotas ; livré avec L2. | Une étape agent s'exécute sur un premier environnement d'agents, à travers le contrat d'adaptateur, avec un modèle déclaré dans la définition (FR-172). |
| EP-009 | Chronologie et journaux d'étape | L2 | Le concepteur d'usine suit chaque exécution en temps réel et lit le journal de chaque étape. | La chronologie s'affiche en temps réel ; le journal d'une étape en cours se lit, secrets masqués ; les journaux détaillés sont purgés à l'échéance ; livré avec L2. | La chronologie d'une exécution affiche ses événements à mesure qu'ils arrivent. |
| EP-010 | Coûts et budgets | L2, L5, L6 | Le concepteur d'usine connaît le coût de chaque étape et fixe les budgets d'IA de ses projets et de ses exécutions. | Chaque coût est qualifié mesuré, estimé ou non mesuré ; le barème de prix s'applique ; une définition sans budget par exécution est refusée ; les budgets d'équipe et de projet sont suivis au mois ; livré avec L2. | Le coût mesuré d'une étape agent s'affiche sur la page de l'exécution. |
| EP-011 | Contrôle des budgets, suspension et reprise | L2 | L'équipe est certaine qu'aucun budget d'IA n'est dépassé et reprend une exécution après relèvement. | Aucune requête n'est émise après l'atteinte d'un budget ; une étape au coût non mesurable est refusée ; la suspension est notifiée ; l'exécution reprend après relèvement ; livré avec L2. | Une exécution qui atteint son budget est suspendue avant la requête suivante et le concepteur d'usine en est notifié. |
| EP-012 | Validation automatisée et dossier de preuves | L1, L2, L3, L6 | Le porteur d'intention reçoit un verdict de conformité fondé sur des contrôles déterministes et un dossier de preuves. | Les quality gates classent régressions et échecs hérités ; les agents juges n'ont aucun droit d'écriture ; un résultat non vérifiable ne vaut jamais « conforme » ; le dossier de preuves est produit ; livré avec L3. | Un quality gate s'exécute sur une révision et son résultat figure dans un dossier de preuves (FR-063, FR-072). |
| EP-013 | Demande de fusion et démonstration | L1, L3, L6 | Le porteur d'intention éprouve le résultat sur une démonstration à accès restreint, reliée à sa demande de fusion. | Une demande de fusion en brouillon existe dès la production ; une démonstration est déployée par livraison et détruite à l'échéance ; les scénarios de validation y sont rejoués ; livré avec L3. | Une demande de fusion en brouillon et une démonstration sur l'hôte Skwad sont créées pour une révision (FR-087, FR-093 à FR-095). |
| EP-014 | Intégration continue de l'équipe et intégrité de la fusion | L1, L3, L4 | L'équipe est certaine que seule la révision acceptée, vérifiée par son intégration continue, est fusionnée. | La validation humaine n'est sollicitée qu'après la réussite de l'intégration continue de l'équipe ; ses échecs sont classés ; une branche cible qui évolue invalide l'acceptation ; seule la révision acceptée est fusionnée ; livré avec L4. | Une révision acceptée, dont l'intégration continue de l'équipe a réussi, est fusionnée par l'usine (FR-109, FR-110). |
| EP-015 | Mode fusion par l'équipe | L6 | Une équipe qui fusionne elle-même garde la garantie qu'aucune fusion ne précède l'acceptation sans être signalée. | Le mode se choisit par projet ; le statut de validation humaine reste en échec jusqu'à l'acceptation ; une fusion antérieure à l'acceptation est inscrite à l'audit ; livré avec L6. | En mode fusion par l'équipe, la demande de fusion porte un statut en échec tant que le porteur n'a pas accepté. |
| EP-016 | Domaines réglementés et signal d'adoption | L1, L3, L4 | L'opérateur plateforme garde la main sur ce qui sort de l'instance, et le porteur est averti quand un projet relève d'un domaine réglementé. | Le signal d'adoption reste désactivé sans activation explicite ; son aperçu montre le contenu exact ; l'avertissement paraît sur l'intention, la livraison et la demande de fusion ; livré avec L4. | Le signal d'adoption est désactivé à l'installation et son aperçu s'affiche sans rien transmettre (FR-272 à FR-275). |
| EP-017 | Validation humaine et file des décisions | L1, L4, L5 | Le porteur d'intention accepte ou rejette une livraison depuis son canal, et aucune décision n'est déduite d'un silence. | Une acceptation et un rejet motivé s'enregistrent depuis GitHub, puis depuis la page de la livraison, puis depuis Slack ; une réponse ambiguë ou non habilitée est refusée ; relances et file fonctionnent ; livré avec L5. | Une commande `/skwad accepter` dans l'issue d'origine enregistre l'acceptation de la révision ouverte (FR-121, FR-124, FR-128). |
| EP-018 | Délai de l'intention à la mise en production | L1, L4 | Le responsable d'équipe mesure le délai de l'intention à la mise en production contre la référence de son équipe. | La référence de délai est enregistrée ; la mise en production est datée par le déploiement ou, à défaut, par la fusion ; le délai médian et sa décomposition sont calculés ; livré avec L4. | Un responsable d'équipe enregistre la référence de délai de son équipe (FR-240 à FR-242). |
| EP-019 | Provenance et commits externes | L2 | L'équipe prouve que le code livré vient de l'usine, et un commit humain sur une branche de livraison bloque. | La provenance de chaque commit de l'usine est enregistrée ; un commit externe est détecté ; la livraison concernée n'est ni proposée ni fusionnée ; livré avec L2. | Un commit poussé par l'usine est inscrit au registre de provenance (FR-252 à FR-259). |
| EP-020 | Indicateurs de l'équipe | L4 | Le responsable d'équipe consulte et exporte les indicateurs de son équipe. | Le taux de validation au premier essai et le coût par livraison sont calculés ; la page Indicateurs les affiche ; l'export redonne les mêmes valeurs hors de Skwad ; livré avec L4. | La page Indicateurs de l'équipe affiche le taux de validation au premier essai. |
| EP-021 | Boucle d'apprentissage | L4, L5 | Le concepteur d'usine reçoit des propositions d'amélioration tirées des rejets et les applique comme nouvelles versions. | Les données d'apprentissage sont enregistrées par livraison ; une analyse produit une proposition sous forme de demande de fusion du dépôt d'usine ; son approbation active une version ; le retour arrière fonctionne ; livré avec L5. | Les données d'apprentissage d'une livraison décidée sont enregistrées avec sa version de processus (FR-217 à FR-221). |

Le squelette de bout en bout du lot L1 est la somme des fils traceurs d'EP-006, EP-007, EP-008, EP-012, EP-013, EP-014 et EP-017 : leurs premières stories sont donc livrées en L1, avant le reste de leur épic.

#### Taille des épics

Les quatre épics de plus de 28 FR ont été découpés par DD-044. Après découpage, aucun épic ne dépasse 26 FR ; EP-002 (26 FR), EP-017 (26 FR) et EP-001 (25 FR) sont à surveiller au premier découpage en stories.

#### Exigences non fonctionnelles et contraintes par épic

Chacune des 66 NFR du PRD est rattachée à un seul épic, celui dont les stories la vérifient ; les NFR transverses vont à EP-000, qui en fournit le mécanisme une fois pour tous les épics. CON-002 lie trois épics. Ce rattachement alimente la couverture de chaque épic dans la carte des stories (DD-043) ; il ne change ni le texte ni la priorité d'une NFR, et les NFR de la 1.0 (NFR-006, NFR-025) restent hors du MVP.

| Épic | Titre | NFR liées | Contraintes | Ce qu'elles imposent à l'épic |
|------|-------|-----------|-------------|-------------------------------|
| EP-000 | Socle de la plateforme et moteur d'exécution | NFR-004, NFR-006, NFR-009, NFR-014, NFR-015, NFR-023, NFR-024, NFR-025, NFR-032, NFR-054, NFR-057, NFR-058, NFR-059, NFR-060, NFR-061, NFR-065 | CON-001, CON-002 | Qualité du code de Skwad, résilience de l'instance, API publique, installation, authentification, sécurité applicative, événements, métriques, traces, santé, bilinguisme, accessibilité, capacité de l'instance |
| EP-001 | Administration multi-équipes et audit | NFR-013, NFR-033, NFR-034, NFR-035 | – | Cloisonnement des équipes, journal d'audit non modifiable, détection d'altération, conservation de l'audit |
| EP-002 | Définition de l'usine sous forme de fichiers | NFR-010 | – | Compatibilité d'une définition avec les versions du schéma |
| EP-003 | Processus de référence | – | – | – |
| EP-004 | Réception et suivi des intentions | NFR-002, NFR-036, NFR-062, NFR-063 | – | Accusé de réception, signature des événements de canal, langue des contenus publiés, parcours GitHub et Slack |
| EP-005 | Isolation des exécutions et secrets | NFR-017, NFR-018, NFR-019, NFR-020, NFR-056 | CON-002 | Isolation, secrets chiffrés, réseau sortant refusé par défaut, aucun identifiant d'écriture dans les environnements, aucune révision contenant un secret |
| EP-006 | Clarification et dérivation de la spécification | NFR-055 | – | Aucun contenu entrant n'étend le mandat des agents |
| EP-007 | Orchestration des exécutions | NFR-005, NFR-016 | – | Exécutions simultanées d'un projet, libération des environnements orphelins |
| EP-008 | Fournisseurs et environnements d'exécution d'agents | NFR-037, NFR-038, NFR-039, NFR-040 | – | Deux environnements d'agents, modèles locaux, répartition entre comptes d'IA, respect des quotas |
| EP-009 | Chronologie et journaux d'étape | NFR-001, NFR-012, NFR-042, NFR-066 | – | Latence de la chronologie et des journaux d'étape, purge des données d'exécution |
| EP-010 | Coûts et budgets | NFR-044 | – | Exactitude du coût affiché d'une étape |
| EP-011 | Contrôle des budgets, suspension et reprise | NFR-041, NFR-043 | – | Aucune requête après l'atteinte d'un budget, notification d'une suspension |
| EP-012 | Validation automatisée et dossier de preuves | NFR-007, NFR-008, NFR-011, NFR-021, NFR-022 | – | Profils de qualité .NET et TypeScript, analyse statique de sécurité, dossier de preuves complet, dépendances sans vulnérabilité élevée |
| EP-013 | Demande de fusion et démonstration | NFR-003, NFR-026, NFR-027 | CON-002 | Délai et accès de la démonstration, destruction automatique |
| EP-014 | Intégration continue de l'équipe et intégrité de la fusion | NFR-028, NFR-064 | – | Fusion de la seule révision acceptée, pipeline de l'équipe inchangé |
| EP-015 | Mode fusion par l'équipe | – | – | – |
| EP-016 | Domaines réglementés et signal d'adoption | NFR-052, NFR-053 | – | Aucune donnée transmise hors du signal d'adoption, conservation minimale côté réception |
| EP-017 | Validation humaine et file des décisions | NFR-029, NFR-030, NFR-031 | – | Confirmation d'une décision, ponctualité des relances, refus des réponses non habilitées ou ambiguës |
| EP-018 | Délai de l'intention à la mise en production | – | – | – |
| EP-019 | Provenance et commits externes | NFR-050 | – | Blocage des livraisons contenant un commit externe |
| EP-020 | Indicateurs de l'équipe | NFR-048, NFR-049, NFR-051 | – | Fraîcheur et exactitude des indicateurs, conservation des mesures |
| EP-021 | Boucle d'apprentissage | NFR-045, NFR-046, NFR-047 | – | Délai de soumission d'une proposition, aucune perte de donnée d'apprentissage, conservation |

#### Décisions de cadrage et points ouverts

| ID | Question | Décision |
|----|----------|----------|
| QC-01 | Où placer le socle de la plateforme ? | Épic EP-000, construit en premier (DD-042) |
| QC-02 | Les dates des lots sont-elles recalées ? | Les dates ne comptent pas ; seul l'ordre des lots est repris (DD-042) |
| QC-03 | Tranches ou nouveaux épics pour les épics denses ? | Nouveaux épics, et tous les épics renumérotés dans l'ordre de construction (DD-044) |
| QC-04 | À quel épic rattacher chaque NFR et chaque contrainte ? | Table ci-dessus (DD-043) |
| QC-05 | Dans quel ordre traiter les canaux ? | GitHub d'abord, interface web aussitôt après, Slack en dernier (DD-045) |
| QC-06 | Une story par environnement d'agents ? | Contrat d'adaptateur d'abord, puis une story par environnement (DD-046) |
| QC-07 | La liste de repli et le contenu des lots suivent-ils le nouvel ordre des canaux ? La soumission web (FR-003) y est au rang 4 des exigences rétrogradables et au lot L6, alors que les exigences Slack sont au lot L1. | **Ouvert.** À réviser avant le découpage : DD-045 fixe l'ordre des stories, pas encore celui des lots |
| QC-08 | Quelles exigences décrivent la compatibilité canvas (DD-047) ? Aucune `FR` ne la porte. | **Ouvert.** À ajouter dans EP-000 avec leurs critères d'acceptation |
| QC-09 | Les étapes parallèles et l'appel d'un processus par un autre passent-ils de la 1.0 au MVP ? | Oui : FR-295 à FR-298, dans EP-002 et EP-007 (DD-049) |
| QC-10 | Le contexte métier du BRD est-il mis à jour ? | Oui : relecture `verify-02`, BRD 1.2.0-draft.3 (BRD_DD-062) ; les différenciateurs rappelés dans le contexte produit sont ajustés (DD-049) |

### EP-000 : Socle de la plateforme et moteur d'exécution

Statut : cadré par DD-042 ; aucune exigence `FR-###` propre à ce stade.

EP-000 est le premier épic construit. Il livre ce dont tous les autres dépendent et qu'aucun ne porte : le dépôt et sa structure en .NET (CON-001), l'intégration continue soumise au profil de qualité de Skwad (NFR-009), le déploiement d'une instance sur un hôte doté d'un moteur de conteneurs (CON-002), le squelette de l'API publique (NFR-023) et le cœur du moteur d'exécution : lecture d'un graphe de processus (DD-035), journal d'exécution en ajout seul et projection (DD-036), contrat d'adaptateur d'un environnement d'agents (DD-034) et chaîne des contrôles (DD-037).
Il ne livre aucune capacité visible d'un porteur d'intention : son fil traceur est une exécution d'un processus à une étape déterministe, lancée par l'API sur une instance déployée, dont le journal se relit après un redémarrage.
Les exigences testables de la reprise par étape et de l'ordre des contrôles, si elles sont ajoutées, le seront dans cet épic.

### EP-001 : Administration multi-équipes et audit

Statut : rédigé ; arbitrages du sponsor enregistrés dans DD-028.

EP-001 couvre BRD_FR-068, BRD_FR-069, BRD_FR-070 et BRD_FR-095 : équipes et projets avec leurs rattachements aux dépôts GitHub et aux canaux Slack, utilisateurs, authentification, appartenance à une ou plusieurs équipes et rôles par équipe, association de chaque utilisateur à son compte GitHub, à ses comptes Slack et à son identité Git, résolution de l'auteur des événements des canaux, journal d'audit (enregistrement, consultation, export).
Il fournit les prérequis de FR-005, FR-039 (EP-004, EP-006) et FR-020 (EP-002 et EP-003) ; les budgets d'équipe relèvent d'EP-009 à EP-011, les délégués désignés et suppléants d'EP-017, la provenance des commits humains (BRD_FR-097) d'EP-018 à EP-020 (FR-255), qui s'appuie sur l'identité Git définie ici.

Matrice des rôles appliquée par FR-156 ; « Op » : opérateur plateforme, « CU » : concepteur d'usine, « PI » : porteur d'intention, « RE » : responsable d'équipe, « Obs » : observateur. Une case « Oui » vaut pour les équipes où l'utilisateur détient le rôle ; l'opérateur plateforme détient son rôle sur toutes les équipes (FR-155).

| Action | Op | CU | PI | RE | Obs | Source |
|-|-|-|-|-|-|-|
| Créer ou modifier équipes, projets, rattachements et dépôt d'usine ; gérer utilisateurs, appartenances, rôles ; plafond de l'instance ; durées de conservation ; budgets d'équipe | Oui | – | – | – | – | BRD_FR-068, FR-054, NFR-012, NFR-013, EP-009 à EP-011 |
| Consulter intentions, exécutions, chronologies, journaux d'étape, coûts, budgets et consommations, dossiers de preuves, définition active et page Indicateurs de l'équipe | Oui | Oui | Oui | Oui | Oui | DD-028, DD-029, FR-195, FR-198, FR-203 à FR-205 |
| Soumettre une intention ; répondre à une clarification | – | – | Oui | – | – | FR-003, FR-005, FR-039 |
| Décider de la validation d'une livraison (porteur de l'intention ou délégué désigné) | – | – | Oui | – | – | BRD_FR-048, EP-017 |
| Arrêter une exécution, avec motif | Oui | Oui | Oui | – | – | FR-052, DD-024 |
| Reprendre une exécution suspendue ou en échec | Oui | Oui | – | – | – | FR-049 |
| Approuver un changement du dépôt d'usine ; gérer les secrets | – | Oui | – | – | – | FR-020, FR-057 |
| Enregistrer la référence de délai de l'équipe | – | – | – | Oui | – | BRD_FR-075, BRD_AC-120 |
| Consulter le journal d'audit | Oui (toutes équipes) | Oui (son équipe) | – | Oui (son équipe) | – | BRD_FR-070, DD-028 |
| Exporter le journal d'audit | Oui | – | – | – | – | BRD_FR-095 |
| Consulter les données d'apprentissage | Oui (toutes équipes) | Oui (son équipe) | – | Oui (son équipe) | – | FR-220, FR-221, DD-029 |
| Demander une analyse d'amélioration ou le retour à la version précédant une amélioration | – | Oui | – | – | – | FR-224, FR-236, DD-029 |
| Restaurer une branche dédiée bloquée par un commit externe | Oui | Oui | – | – | – | FR-257, DD-029 |
| Exporter les indicateurs | Oui (toutes équipes) | – | – | Oui (son équipe) | – | FR-266, DD-029 |
| Activer, désactiver et consulter le signal d'adoption ; régénérer l'identifiant d'instance | Oui | – | – | – | – | FR-273 à FR-275, FR-277, FR-280 |
| Redéployer une démonstration expirée (porteur de l'intention ou délégué désigné) | – | – | Oui | – | – | FR-282 |
| Tester un modèle déclaré | – | Oui | – | – | – | FR-191 |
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
  * Décision : DD-028 ; un dépôt principal est désigné par projet ; il est la cible des intentions soumises depuis Slack ou le formulaire web.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-214, AC-215.
  * Objectifs produit : GOAL-005.
  * BRD couverts : BRD_FR-068, BRD_CON-005.
* `FR-149` : Lorsque l'opérateur plateforme retire un dépôt ou un canal d'un projet, Skwad doit cesser d'enregistrer des intentions depuis ce dépôt ou ce canal.
  * Acteur : Opérateur plateforme.
  * Déclencheur : Retrait d'un rattachement.
  * Résultat attendu : Une nouvelle demande depuis ce dépôt ou ce canal ne produit aucune intention (BRD_BR-014) ; retrait inscrit au journal d'audit.
  * Décision : DD-028 ; les intentions actives issues de ce dépôt ou de ce canal poursuivent leur traitement et continuent d'y publier leurs retours.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-216.
  * Objectifs produit : GOAL-005.
  * BRD couverts : BRD_FR-068, BRD_BR-014.
* `FR-150` : Skwad doit exiger, pour tout accès à l'interface web, une authentification par le fournisseur d'identité OIDC de l'organisation ou par un compte local avec second facteur.
  * Acteur : Tout utilisateur.
  * Déclencheur : Accès à une page de l'interface web.
  * Résultat attendu : Aucune page ni donnée accessible sans authentification, hors vérification de santé (NFR-032) ; l'API est authentifiée par jeton (FR-158).
  * Décision : DD-028 ; les deux modes sont disponibles au MVP et activables par l'opérateur plateforme ; la connexion avec un compte GitHub n'est pas un mode d'authentification au MVP, le compte GitHub étant seulement associé (FR-159).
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
  * Décision : DD-028 ; création à la première connexion, sans synchronisation des groupes du fournisseur d'identité vers les équipes et les rôles au MVP.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-220.
  * Objectifs produit : GOAL-005.
  * BRD couverts : BRD_FR-069, BRD_NFR-024.
* `FR-153` : Lorsque l'opérateur plateforme désactive un compte, Skwad doit fermer ses sessions, révoquer ses jetons d'API et traiter ses comptes externes associés comme non associés, en conservant l'attribution de ses actions passées.
  * Acteur : Opérateur plateforme.
  * Déclencheur : Désactivation d'un compte.
  * Résultat attendu : Effet dès la requête ou l'événement suivant ; entrées d'audit et historiques des intentions inchangés ; désactivation inscrite au journal d'audit.
  * Décision : DD-028 ; aucune suppression de compte au MVP ; les données d'identification d'un compte désactivé sont pseudonymisées à l'échéance de la conservation du journal d'audit (NFR-013).
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-221, AC-222.
  * Objectifs produit : GOAL-005.
  * BRD couverts : BRD_FR-069, BRD_BR-010.
* `FR-154` : Skwad doit permettre à l'opérateur plateforme d'ajouter un utilisateur à une ou plusieurs équipes en lui attribuant dans chacune un ou plusieurs rôles parmi concepteur d'usine, porteur d'intention, responsable d'équipe et observateur.
  * Acteur : Opérateur plateforme.
  * Déclencheur : Ajout, modification ou retrait d'une appartenance ou d'un rôle.
  * Résultat attendu : Rôles appliqués dès la requête suivante de l'utilisateur ; chaque attribution et chaque retrait inscrits au journal d'audit. Le délégué désigné et le suppléant ne sont pas des rôles mais des désignations parmi les porteurs d'intention du projet (EP-017).
  * Décision : DD-028 ; un rôle vaut pour tous les projets de l'équipe ; les rôles se cumulent ; seul l'opérateur plateforme gère les appartenances au MVP.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-223, AC-224.
  * Objectifs produit : GOAL-005.
  * BRD couverts : BRD_FR-069, BRD_BR-010.
* `FR-155` : Skwad doit conférer le rôle opérateur plateforme au niveau de l'instance, ce rôle valant pour toutes ses équipes, et refuser le retrait ou la désactivation du dernier opérateur plateforme actif.
  * Acteur : Opérateur plateforme.
  * Déclencheur : Attribution ou retrait du rôle opérateur plateforme.
  * Résultat attendu : Un opérateur plateforme exerce les actions qui lui sont ouvertes (FR-049, FR-052, FR-054) sur toutes les équipes ; l'instance compte toujours au moins un opérateur plateforme actif.
  * Décision : DD-028 ; rôle d'instance plutôt que rôle par équipe, l'opérateur créant les équipes elles-mêmes.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-225, AC-226.
  * Objectifs produit : GOAL-005.
  * BRD couverts : BRD_FR-068, BRD_FR-069.
* `FR-156` : Skwad doit n'autoriser une action, demandée depuis l'interface web, l'API ou un canal, que si son auteur détient dans l'équipe concernée un rôle qui la permet selon la matrice des rôles, et refuser toute autre action.
  * Acteur : Usine (système).
  * Déclencheur : Toute demande d'action.
  * Résultat attendu : Action exécutée ou refusée avec un motif ; refus inscrit au journal d'audit (FR-168). Les mêmes règles s'appliquent à l'interface web et à l'API (NFR-023).
  * Décision : DD-028 ; matrice des rôles ci-dessus.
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
  * Décision : DD-028 ; durée de validité choisie à la création, 90 jours au plus ; pas de compte de service au MVP.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-231, AC-232.
  * Objectifs produit : GOAL-005.
  * BRD couverts : BRD_NFR-024, BRD_FR-069.
* `FR-159` : Lorsqu'un utilisateur authentifié demande d'associer son compte GitHub, Skwad doit exiger la preuve de possession de ce compte par une autorisation OAuth GitHub et enregistrer l'identifiant stable du compte.
  * Acteur : Tout utilisateur.
  * Déclencheur : Demande d'association depuis la page « Comptes associés ».
  * Résultat attendu : Compte GitHub associé, affiché avec son identifiant de connexion courant ; un utilisateur a au plus un compte GitHub associé ; association inscrite au journal d'audit.
  * Décision : DD-028 ; autorisation OAuth limitée à la lecture du profil et des adresses vérifiées ; le jeton obtenu sert uniquement à l'association et n'est pas conservé.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-233, AC-234.
  * Objectifs produit : GOAL-005.
  * BRD couverts : BRD_FR-069, BRD_BR-010.
* `FR-160` : Lorsqu'un utilisateur authentifié demande d'associer son compte Slack d'un espace de travail, Skwad doit exiger la preuve de possession de ce compte par une autorisation OAuth Slack et enregistrer l'identifiant de l'espace de travail et l'identifiant du compte.
  * Acteur : Tout utilisateur.
  * Déclencheur : Demande d'association depuis la page « Comptes associés ».
  * Résultat attendu : Un compte Slack associé par espace de travail, plusieurs espaces de travail possibles ; association inscrite au journal d'audit.
  * Décision : DD-028 ; même mode de preuve et même absence de conservation du jeton que FR-159.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-235.
  * Objectifs produit : GOAL-005.
  * BRD couverts : BRD_FR-069, BRD_BR-010.
* `FR-161` : Lorsqu'un compte GitHub est associé ou associé de nouveau à un utilisateur, Skwad doit enregistrer comme identité Git de cet utilisateur les adresses vérifiées de ce compte et son adresse de non-réponse GitHub.
  * Acteur : Usine (système).
  * Déclencheur : Association d'un compte GitHub (FR-159).
  * Résultat attendu : Identité Git affichée sur la page « Comptes associés » ; une adresse non vérifiée n'est jamais retenue ; l'identité Git est mise à jour à chaque nouvelle association. Elle sert à l'attribution des commits (FR-167, FR-255), jamais à l'autorisation.
  * Décision : DD-028 ; identité Git dérivée du compte GitHub, sans saisie d'adresses supplémentaires au MVP.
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
  * Résultat attendu : Auteur résolu en utilisateur Skwad, puis droits évalués selon FR-156 (FR-005, FR-039, FR-020, EP-017). Pour une issue GitHub, l'auteur de l'intention est le compte qui a créé l'issue avec le libellé de déclenchement ou qui lui a appliqué ce libellé ; pour Slack, l'auteur du message.
  * Décision : DD-028 ; auteur d'une intention GitHub = compte ayant appliqué le libellé, cohérent avec AC-008.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-240, AC-241, AC-242.
  * Objectifs produit : GOAL-001, GOAL-005.
  * BRD couverts : BRD_FR-069, BRD_BR-004, BRD_BR-010, BRD_NFR-040.
* `FR-165` : Si l'auteur d'un événement GitHub ou Slack n'est associé à aucun utilisateur actif, alors Skwad doit le traiter comme un auteur non habilité et inscrire l'événement au journal d'audit avec l'identifiant de son compte externe.
  * Acteur : Usine (système).
  * Déclencheur : Échec de la résolution de FR-164.
  * Résultat attendu : Demande source refusée avec motif publié (FR-005, DD-017) ; réponse de clarification consignée sans être prise en compte (FR-039, DD-022) ; approbation ou décision sans effet (FR-020, BRD_BR-004).
  * Décision : DD-028 ; le motif de refus publié invite l'auteur à associer son compte depuis l'interface web de Skwad, sans révéler de donnée du projet.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-241, AC-243, AC-244.
  * Objectifs produit : GOAL-001, GOAL-005.
  * BRD couverts : BRD_FR-069, BRD_BR-004, BRD_BR-010, BRD_NFR-025.
* `FR-166` : Lorsqu'un changement est intégré à la branche déclarée du dépôt d'usine, Skwad doit établir son approbation par un concepteur d'usine à partir des comptes GitHub qui l'ont intégré ou approuvé, résolus selon FR-164, sans jamais tenir l'identité Git d'un commit pour une approbation.
  * Acteur : Usine (système).
  * Déclencheur : Intégration d'un changement dans le dépôt d'usine (FR-019).
  * Résultat attendu : Changement approuvé ou non au sens de FR-020, qui s'applique à tout changement du dépôt d'usine (processus, instructions, affectation des modèles, skills) ; un changement non approuvé n'est pas activé (FR-020, AC-026).
  * Décision : DD-028 ; le changement est approuvé s'il est intégré par la fusion d'une demande de fusion réalisée par un concepteur d'usine de l'équipe ou portant l'approbation d'un concepteur d'usine de l'équipe sur sa dernière révision, ou par une poussée directe d'un concepteur d'usine de l'équipe ; le dépôt d'usine est hébergé sur GitHub au MVP.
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
  * Décision : DD-028 ; les connexions réussies et échouées à l'interface web sont également inscrites.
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
  * Décision : DD-028 ; le concepteur d'usine et le responsable d'équipe consultent, avec les mêmes filtres, les seules entrées de leur équipe ; l'observateur et le porteur d'intention n'y ont pas accès.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-253, AC-254.
  * Objectifs produit : GOAL-002, GOAL-005.
  * BRD couverts : BRD_FR-070.
* `FR-171` : Lorsque l'opérateur plateforme demande l'export du journal d'audit, Skwad doit produire un fichier au format JSON Lines contenant toutes les entrées qui satisfont les filtres de FR-170.
  * Acteur : Opérateur plateforme.
  * Déclencheur : Demande d'export depuis l'interface web ou l'API.
  * Résultat attendu : Une entrée par ligne, avec tous les champs de FR-168 et FR-169 ; l'export est lui-même inscrit au journal d'audit.
  * Décision : DD-028 ; anticipe pour le seul journal d'audit le format JSON Lines de BRD_NFR-017 (SHOULD, 1.0), auquel BRD_FR-095 renvoie.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-255, AC-256.
  * Objectifs produit : GOAL-002, GOAL-005.
  * BRD couverts : BRD_FR-095, BRD_NFR-017.

### EP-002 : Définition de l'usine sous forme de fichiers

Statut : rédigé ; arbitrages du sponsor enregistrés dans DD-015, DD-016 et DD-021.

La définition de l'usine regroupe ce que le concepteur d'usine configure : processus, instructions des agents, skills, affectation des modèles, quality gates, budgets par projet et par exécution, barème de prix, plafond de concurrence, délai d'attente de l'intégration continue (DD-013) et libellé de déclenchement. Elle exclut les éléments administrés par l'opérateur plateforme (utilisateurs, rôles, équipes, budgets d'équipe, liaison des canaux : EP-001, EP-009 à EP-011) et toute valeur de secret.

* `FR-014` : Skwad doit lire la définition de l'usine d'une équipe depuis un ou plusieurs fichiers texte situés dans un dépôt Git déclaré pour cette équipe, le dépôt d'usine.
  * Acteur : Concepteur d'usine.
  * Déclencheur : Déclaration du dépôt d'usine par l'opérateur plateforme, puis intégration d'un changement dans ce dépôt.
  * Résultat attendu : Définition assemblée à partir de tous les fichiers du dépôt d'usine, quelle que soit leur répartition entre fichiers : fichiers DOT pour le graphe de chaque processus (DD-035), fichiers YAML pour les paramètres, fichiers Markdown pour les instructions des agents, répertoires de skills (FR-030). Le dépôt d'usine est dédié à l'équipe et distinct des dépôts des projets (DD-016).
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
  * Résultat attendu : Version précédente conservée ; refus notifié aux concepteurs d'usine de l'équipe et inscrit au journal d'audit. Approbation établie selon FR-166 ; commits attribués selon FR-167 (EP-001).
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-026.
  * Objectifs produit : GOAL-006.
  * BRD couverts : BRD_BR-008, BRD_BR-004, BRD_FR-069.
* `FR-021` : Si la définition de l'usine est invalide (fichier illisible, champ inconnu ou manquant, référence à un élément inexistant, boucle sans borne, modèle indisponible, skill sans nom ou sans description), alors Skwad doit refuser de l'activer, conserver la version active et indiquer pour chaque erreur le fichier, l'emplacement dans le fichier et le motif.
  * Acteur : Usine (système), au bénéfice du concepteur d'usine.
  * Déclencheur : Validation d'une nouvelle définition (FR-019).
  * Résultat attendu : Aucune exécution ne démarre avec une définition invalide.
  * Décision : DD-015, DD-031 ; avance au MVP une partie de BRD_FR-013 (SHOULD), indispensable dès lors que les fichiers font foi.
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
* `FR-024` : Lorsqu'une exécution démarre, l'usine doit figer pour toute sa durée la version active de la définition, à l'exception des budgets et du barème de prix lus dans la version active à chaque contrôle (FR-207), et afficher la révision Git correspondante sur la page de l'exécution.
  * Acteur : Usine (système).
  * Déclencheur : Démarrage d'une exécution.
  * Résultat attendu : Une activation pendant l'exécution n'a aucun effet sur celle-ci, hormis sur les budgets et le barème (FR-207).
  * Décision : DD-029 (exception des paramètres de coût), DD-031.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-031.
  * Objectifs produit : GOAL-006.
  * BRD couverts : BRD_FR-014.
* `FR-025` : Skwad doit afficher, pour chaque projet, la définition active après assemblage des niveaux, en indiquant pour chaque élément le niveau et le fichier dont il provient.
  * Acteur : Concepteur d'usine, porteur d'intention.
  * Déclencheur : Consultation de la configuration du projet.
  * Résultat attendu : Consultation seule au MVP ; la modification depuis l'interface arrive avec l'éditeur visuel de la 1.0 (BRD_FR-019).
  * Décision : DD-015 ; vue de consultation du MVP.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-021, AC-032.
  * Objectifs produit : GOAL-003.
  * BRD couverts : BRD_FR-011 (affichage des types d'étapes).
* `FR-026` : Lorsque l'usine produit une proposition d'amélioration, Skwad doit la soumettre sous forme de demande de fusion dans le dépôt d'usine, accompagnée de sa justification.
  * Acteur : Usine (système), au bénéfice du concepteur d'usine.
  * Déclencheur : Proposition d'amélioration validée et non périmée (FR-231, FR-232).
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
  * Résultat attendu : L'import est résolu à l'activation ; modifier le fragment produit une nouvelle version de chaque processus qui l'importe ; un import circulaire ou vers un fragment inexistant rend la définition invalide (FR-021). L'appel d'un processus par un autre relève de FR-297. Recherche build-01 (P08).
  * Décision : DD-027.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-119, AC-120.
  * Objectifs produit : GOAL-003, GOAL-006.
  * BRD couverts : BRD_FR-011.
* `FR-085` : Skwad doit permettre de déclarer un budget d'IA par étape agent, appliqué en plus des budgets d'exécution, de projet et d'équipe.
  * Acteur : Concepteur d'usine.
  * Déclencheur : Écriture du budget d'une étape dans le dépôt d'usine.
  * Résultat attendu : Lorsque la consommation de l'étape atteint son budget, l'usine n'émet plus de requête pour cette étape et applique le traitement d'un budget atteint (FR-209, FR-211). Recherche build-01 (P11).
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

* `FR-281` : Si une définition de l'usine déclare pour une étape une action à effet externe autre que la publication sur les canaux, l'écriture sur la branche dédiée et sa demande de fusion, le provisionnement d'une démonstration et la fusion d'une livraison acceptée, alors Skwad doit refuser de l'activer en nommant l'étape et l'action.
  * Acteur : Usine (système), au bénéfice du concepteur d'usine.
  * Déclencheur : Validation d'une nouvelle définition (FR-019, FR-027).
  * Résultat attendu : Au MVP, les seules actions à effet externe sont celles que l'usine réalise elle-même (FR-062) ; le plan des effets exigé par BRD_BR-011 pour d'autres actions arrive à la 1.0 (BRD_FR-117, BRD_FR-118, BRD_FR-132, BRD_FR-133).
  * Décision : DD-031.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-426.
  * Objectifs produit : GOAL-003.
  * BRD couverts : BRD_BR-011, BRD_FR-012.
* `FR-295` : Skwad doit permettre de déclarer dans un processus un départ en parallèle, les étapes de ses branches et l'étape de jonction qui agrège leurs résultats, avec un nombre maximal de branches simultanées.
  * Acteur : Concepteur d'usine.
  * Déclencheur : Écriture ou modification d'un fichier de processus.
  * Résultat attendu : Branches déclarées dans le graphe du processus (DD-035). Un départ peut aussi lancer la même étape une fois par élément d'une liste déclarée dans le résultat d'une étape précédente (FR-082), dans la limite fixée par la définition. Au MVP, les étapes d'une branche ont un profil d'outils en lecture seule (FR-081). Un départ sans jonction, une jonction sans départ, une transition entre deux branches ou une branche dotée d'un profil en lecture-écriture rend la définition invalide (FR-021).
  * Décision : DD-049, qui révise DD-027 ; branches en lecture seule au MVP, pour que deux agents n'écrivent jamais en même temps dans le même espace de travail.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-444, AC-445.
  * Objectifs produit : GOAL-001, GOAL-003.
  * BRD couverts : BRD_FR-020.
* `FR-297` : Skwad doit permettre de déclarer dans un processus une étape qui appelle un autre processus du dépôt d'usine, en liant par leur nom les entrées que celui-ci déclare.
  * Acteur : Concepteur d'usine.
  * Déclencheur : Écriture ou modification d'un fichier de processus.
  * Résultat attendu : L'appel est résolu à l'activation ; modifier le processus appelé produit une nouvelle version de chaque processus qui l'appelle (FR-219). L'issue renvoyée par le processus appelé est un champ déclaré, utilisable par les transitions du processus appelant (FR-082). Au MVP, un processus appelé n'en appelle aucun autre. Une entrée requise non liée, un processus inexistant, un appel circulaire ou un appel à plus d'un niveau rend la définition invalide (FR-021).
  * Décision : DD-049, qui révise DD-027 ; un seul niveau d'appel au MVP.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-448, AC-449.
  * Objectifs produit : GOAL-003, GOAL-006.
  * BRD couverts : BRD_FR-143.

### EP-003 : Processus de référence

Les processus de référence sont des fichiers de la définition de l'usine fournis au niveau Skwad (FR-015). Ils enchaînent les capacités des épics du flux principal ; chaque étape citée ci-dessous est précisée dans son épic.

* `FR-032` : Skwad doit fournir un processus de référence d'évolution d'une base de code existante, applicable sans personnalisation à un projet .NET ou TypeScript.
  * Acteur : Concepteur d'usine.
  * Déclencheur : Intention d'un projet dont la définition ne sélectionne pas d'autre processus (FR-036).
  * Résultat attendu : Demande de fusion sur une branche dédiée, accompagnée de son dossier de preuves et de sa démonstration. Étapes : clarification et spécification (EP-006) ; dérivation des scénarios de validation par un agent distinct des producteurs ; production ; quality gates ; revue et scénarios exécutés par des agents juges ; boucle de correction ; démonstration et attente de l'intégration continue (EP-013 à EP-015) ; décision humaine (EP-017).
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

### EP-004 : Réception et suivi des intentions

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
  * Décision : DD-017. Auteur résolu selon FR-164 ; auteur non associé traité selon FR-165 (EP-001).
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
  * Déclencheur : Livraison prête à valider (EP-013 à EP-015).
  * Résultat attendu : Le porteur accède à la démonstration et aux preuves depuis son canal, sous réserve des droits d'accès à la démonstration (BRD_NFR-050, FR-097). Le message indique la révision présentée et les moyens de décider du canal (FR-121, FR-122, FR-124).
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-010.
  * Objectifs produit : GOAL-001, GOAL-003.
  * BRD couverts : BRD_FR-004.
* `FR-008` : Lorsqu'une intention passe à l'état « en échec », Skwad doit inclure dans le message de FR-006 le motif de l'échec.
  * Acteur : Usine (système), au bénéfice du porteur d'intention.
  * Déclencheur : Exécution déclarée en échec (EP-007).
  * Résultat attendu : Le motif indique l'étape en échec, la cause catégorisée (borne des boucles de correction atteinte, résultat non vérifiable, conflit non résolu, erreur d'environnement persistante), le constat ouvert principal et le lien de la page de l'exécution, sans extrait de journal technique.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-011.
  * Objectifs produit : GOAL-001.
  * BRD couverts : BRD_FR-004.
* `FR-009` : Skwad doit afficher, pour chaque intention, une page indiquant son état courant, son projet, son canal d'origine avec un lien vers la demande source, et l'historique horodaté de ses changements d'état.
  * Acteur : Porteur d'intention, concepteur d'usine.
  * Déclencheur : Consultation de la page de l'intention.
  * Résultat attendu : Page accessible aux seuls membres de l'équipe du projet (BRD_FR-069), servant de point d'entrée vers l'exécution, la démonstration et le dossier de preuves.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-012, AC-013, AC-421.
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
  * Résultat attendu : Événement horodaté visible sur la page de l'intention ; son contenu est traité par EP-006 lorsqu'il répond à une clarification.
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

### EP-005 : Isolation des exécutions et secrets

Statut : rédigé ; arbitrages du sponsor enregistrés dans DD-025. Couvre BRD_FR-029, BRD_FR-030 et BRD_FR-128, ainsi que la configuration des secrets et du réseau sortant exigée par les NFR de sécurité (NFR-017 à NFR-020). Ces exigences sont rattachées à GOAL-005 parce que l'isolation et la protection des secrets conditionnent l'adoption par les organisations pilotes (hypothèse BRD A-004, partie prenante SH-06).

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
  * Critères d'acceptation : AC-078, AC-422.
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
  * Critères d'acceptation : AC-081, AC-423.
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

### EP-006 : Clarification et dérivation de la spécification

Statut : rédigé ; arbitrages du sponsor enregistrés dans DD-022 et DD-023. Le MVP couvre BRD_FR-005 à BRD_FR-007 ; la qualification d'une intention sans changement nécessaire (BRD_FR-008) et le découpage en unités de travail (BRD_FR-009) relèvent de la 1.0, l'approbation de la spécification par le porteur (BRD_FR-010) de l'après-1.0. La clarification et les dérivations sont des étapes agent des processus (FR-016), configurables comme toute étape.

* `FR-038` : Lorsqu'une intention est reçue, l'usine doit vérifier, avant toute étape de production, que l'intention est complète au sens du glossaire du BRD (résultat attendu, périmètre et comportement en cas d'erreur identifiés sans contradiction) et, sinon, passer l'intention à l'état « clarification demandée » en publiant sur le canal d'origine une question par élément manquant ou contradictoire.
  * Acteur : Usine (système) ; le porteur d'intention répond.
  * Déclencheur : Intention enregistrée (EP-004) ou réponse reçue (FR-039).
  * Résultat attendu : Chaque question nomme l'élément manquant ou contradictoire ; aucune étape de production ne démarre tant que l'intention n'est pas complète.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-049, AC-050.
  * Objectifs produit : GOAL-001, GOAL-003.
  * BRD couverts : BRD_FR-005, BRD_BR-001.
* `FR-039` : Lorsqu'un porteur d'intention de l'équipe du projet répond à une question de clarification sur le canal d'origine, Skwad doit rattacher la réponse à l'intention et relancer la vérification de complétude de FR-038.
  * Acteur : Porteur d'intention.
  * Déclencheur : Commentaire dans l'issue, réponse dans le fil Slack, ou réponse saisie sur la page d'une intention soumise depuis le web.
  * Résultat attendu : Réponse visible dans l'historique de l'intention. Une réponse dans le fil Slack n'a pas besoin de mentionner l'application. Un message d'une personne qui n'est pas porteur d'intention de l'équipe est consigné mais n'est pas pris en compte (BRD_BR-004). Auteur résolu selon FR-164 ; auteur non associé traité selon FR-165 (EP-001).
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

### EP-007 : Orchestration des exécutions

Statut : rédigé ; arbitrages du sponsor enregistrés dans DD-024. Le MVP couvre BRD_FR-021, BRD_FR-022, BRD_FR-024 et BRD_FR-027 ; la pause (BRD_FR-023), la relance depuis une étape choisie (BRD_FR-025), les consignes de pilotage (BRD_FR-026), l'arrêt pour absence de progrès (BRD_FR-028), les dépendances entre unités (BRD_FR-113) et le refus faute d'entrée (BRD_FR-135) relèvent de la 1.0.
La pause (FR-299), les consignes de pilotage (FR-300, FR-301) et l'arrêt global des exécutions (FR-302, FR-303) sont spécifiés pour la 1.0 (DD-050).

* `FR-046` : Lorsque la production d'une intention démarre, l'usine doit créer une exécution identifiée, rattachée à cette intention, dont chaque changement de statut est horodaté.
  * Acteur : Usine (système).
  * Déclencheur : Intention complète dont les scénarios sont dérivés (EP-006).
  * Résultat attendu : Historique des statuts dans l'ordre chronologique. Aucun événement qui ne se rattache à aucune intention ne crée d'exécution (BRD_BR-014).
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-060, AC-061.
  * Objectifs produit : GOAL-001.
  * BRD couverts : BRD_FR-021, BRD_BR-014.
* `FR-047` : Skwad doit afficher séparément le statut d'une exécution (en attente, en cours, suspendue, arrêtée, en échec, terminée), accompagné de son motif lorsqu'elle est en attente ou suspendue, et le verdict de sa livraison (conforme, non conforme, non vérifiable, ou aucun verdict).
  * Acteur : Usine (système), au bénéfice des membres de l'équipe.
  * Déclencheur : Consultation de l'exécution ou de l'intention.
  * Résultat attendu : Une exécution « terminée » n'est jamais présentée comme conforme si son verdict ne l'est pas (BRD_BR-009).
  * Décision : DD-024 ; le statut « en attente » est toujours affiché avec son motif, « file de concurrence » (FR-053), « démarrages bloqués » (FR-303, 1.0) ou « compte d'IA » avec le motif « quota » ou « limite de débit » (FR-185), et complète la liste du glossaire du BRD, dont « en pause » et « refusée » arrivent à la 1.0.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-062.
  * Objectifs produit : GOAL-001, GOAL-003.
  * BRD couverts : BRD_FR-021, BRD_BR-009.
* `FR-048` : Skwad doit afficher, pour chaque exécution, une page indiquant son statut, son verdict, le processus et la révision de la définition utilisés, l'étape en cours, et pour chaque étape son type, son statut et sa durée.
  * Acteur : Porteur d'intention, concepteur d'usine, opérateur plateforme.
  * Déclencheur : Consultation de la page de l'exécution, depuis la page de l'intention.
  * Résultat attendu : Page réservée aux membres de l'équipe du projet (BRD_FR-069). La chronologie détaillée des événements relève de FR-192 et FR-193 (NFR-001).
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-063.
  * Objectifs produit : GOAL-001.
  * BRD couverts : BRD_FR-021, BRD_FR-014.
* `FR-049` : Lorsqu'un opérateur plateforme ou un concepteur d'usine de l'équipe demande la reprise d'une exécution suspendue ou en échec, l'usine doit la reprendre à la première étape non terminée, avec la même version de la définition, sans réexécuter les étapes terminées.
  * Acteur : Opérateur plateforme, concepteur d'usine.
  * Déclencheur : Demande de reprise.
  * Résultat attendu : Exécution de nouveau « en cours ». La reprise d'une exécution en échec ouvre une nouvelle série de boucles de correction, bornée comme la première ; elle est inscrite au journal d'audit. Les paramètres de coût appliqués après la reprise relèvent de FR-207 et le refus d'une reprise tant qu'un budget reste atteint ou un coût non mesurable relève de FR-215 (DD-029).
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
* `FR-296` : Lorsqu'une exécution atteint un départ en parallèle, l'usine doit exécuter ses branches simultanément, dans la limite déclarée et sous le plafond de concurrence de l'instance, et ne démarrer l'étape de jonction qu'après la fin de toutes les branches.
  * Acteur : Usine (système).
  * Déclencheur : Atteinte d'un départ en parallèle (FR-295).
  * Résultat attendu : Chaque branche a son résultat, son coût et ses entrées au journal de l'exécution (DD-036) ; la page de l'exécution les affiche côte à côte (FR-048). L'échec d'une branche est transmis à la jonction avec les résultats des autres et n'est jamais agrégé en succès (BRD_BR-009). Les budgets applicables portent sur la somme des branches. À la reprise (FR-049), seules les branches non terminées sont exécutées de nouveau.
  * Décision : DD-049.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-446, AC-447.
  * Objectifs produit : GOAL-001, GOAL-003.
  * BRD couverts : BRD_FR-020.
* `FR-298` : Lorsqu'une exécution atteint une étape qui appelle un autre processus, l'usine doit exécuter les étapes de ce processus dans la même exécution, puis poursuivre le processus appelant selon l'issue renvoyée.
  * Acteur : Usine (système).
  * Déclencheur : Atteinte d'une étape d'appel (FR-297).
  * Résultat attendu : Les étapes du processus appelé sont inscrites au journal de l'exécution et affichées sous l'étape appelante (FR-048), avec la version figée au démarrage de l'exécution (FR-024), le même environnement isolé et les mêmes budgets. L'échec du processus appelé est l'échec de l'étape appelante, traité selon FR-086. La reprise (FR-049) repart de la première étape non terminée du processus appelé.
  * Décision : DD-049.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-450, AC-451.
  * Objectifs produit : GOAL-003.
  * BRD couverts : BRD_FR-143.

* `FR-299` : Lorsqu'un opérateur plateforme ou un concepteur d'usine de l'équipe met en pause une exécution en cours, l'usine doit la laisser terminer l'étape en cours, puis la passer au statut « en pause » sans démarrer de nouvelle étape, en libérant son environnement et sa place dans le plafond de concurrence.
  * Acteur : Opérateur plateforme, concepteur d'usine.
  * Déclencheur : Demande de pause depuis la page de l'exécution, l'écran Flotte ou l'API.
  * Résultat attendu : La pause prend effet au point de reprise de fin d'étape (FR-060) : aucun travail n'est perdu et aucune requête n'est émise après la fin de l'étape. À la reprise, l'exécution redemande une place comme un démarrage : si le plafond du projet ou de l'instance est atteint (FR-053, FR-054) ou si les démarrages sont bloqués (FR-303), elle passe « en attente » avec le motif correspondant et repart, dans un environnement recréé, à la première étape non terminée dès qu'une place est accordée. La pause, la demande de reprise et le redémarrage effectif, avec leur auteur, figurent dans la chronologie (FR-192) et au journal d'audit (FR-168) ; la durée de la pause est comptée comme attente humaine dans le délai de l'intention. Une attente de décision humaine n'est pas mise en pause.
  * Décision : DD-050.
  * Priorité : SHOULD (1.0).
  * Critères d'acceptation : AC-452, AC-453.
  * Objectifs produit : GOAL-004.
  * BRD couverts : BRD_FR-023.
* `FR-300` : Lorsqu'un concepteur d'usine de l'équipe adresse une consigne de pilotage à une exécution en cours, l'usine doit la remettre à l'agent producteur de l'étape en cours avant sa prochaine action ou, si l'auteur le demande, interrompre l'étape et la reprendre avec la consigne, puis afficher dans la chronologie les accusés « reçue » et « appliquée ».
  * Acteur : Concepteur d'usine.
  * Déclencheur : Envoi d'une consigne depuis la page de l'exécution, l'écran Flotte ou l'API.
  * Résultat attendu : La consigne, son auteur, son destinataire et son mode de remise figurent dans la chronologie (FR-192) et au journal d'audit (FR-168). Si l'étape en cours n'est pas une étape d'agent producteur, la consigne attend la prochaine étape d'agent producteur de l'exécution ; si l'exécution se termine avant, elle est classée « sans effet ». Une consigne ne modifie ni la spécification ni les critères : changer ce qui est attendu passe par une nouvelle révision de la spécification (EP-006). Aucun code n'est écrit par l'humain (BRD_BR-001).
  * Décision : DD-050.
  * Priorité : SHOULD (1.0).
  * Critères d'acceptation : AC-454, AC-455.
  * Objectifs produit : GOAL-003.
  * BRD couverts : BRD_FR-026.
* `FR-301` : Skwad doit refuser toute consigne de pilotage adressée à une étape de dérivation des scénarios, à un relecteur d'une revue ou à une commande déterministe.
  * Acteur : Usine (système).
  * Déclencheur : Consigne visant l'une de ces étapes, depuis l'interface web ou l'API.
  * Résultat attendu : L'interface ne propose aucune action de consigne sur ces étapes ; l'API rejette la demande avec un motif. L'indépendance des scénarios et des relecteurs vis-à-vis des agents producteurs (FR-029) n'est pas contournable par un humain : leur verdict reste une preuve.
  * Décision : DD-050.
  * Priorité : SHOULD (1.0).
  * Critères d'acceptation : AC-456.
  * Objectifs produit : GOAL-003.
  * BRD couverts : BRD_FR-026.
* `FR-302` : Lorsque l'opérateur plateforme arrête toutes les exécutions d'une portée (instance, projet ou hôte d'exécution) en confirmant par la saisie du nom de l'instance et en saisissant un motif, l'usine doit passer chaque exécution en cours de cette portée au statut définitif « arrêtée » comme dans FR-052.
  * Acteur : Opérateur plateforme.
  * Déclencheur : Demande d'arrêt global depuis l'écran Flotte ou l'API.
  * Résultat attendu : Aucune nouvelle requête vers un modèle ; chaque arrêt est publié sur le canal d'origine avec le motif ; les demandes de validation ouvertes et les démonstrations sont conservées ; le travail non commité des environnements détruits est perdu, ce que l'interface annonce avant confirmation ; l'action et la liste des exécutions arrêtées sont inscrites au journal d'audit (FR-168). La portée « hôte d'exécution » suppose le déploiement Kubernetes (NFR-025) ; le terme évite toute confusion avec les nœuds d'un graphe de processus (DD-035).
  * Décision : DD-050.
  * Priorité : SHOULD (1.0).
  * Critères d'acceptation : AC-457.
  * Objectifs produit : GOAL-004.
  * BRD couverts : BRD_FR-144.
* `FR-303` : Lorsque l'opérateur plateforme bloque les démarrages d'une portée, l'usine doit placer en file toute nouvelle exécution de cette portée avec le motif « démarrages bloqués », jusqu'à ce qu'il les rouvre.
  * Acteur : Opérateur plateforme.
  * Déclencheur : Option cochée lors d'un arrêt global (FR-302) ou action dédiée ; réouverture explicite.
  * Résultat attendu : Les intentions reçues restent enregistrées et clarifiées ; seules les exécutions attendent. Le blocage vaut aussi pour la reprise d'une exécution suspendue (FR-049) ou en pause (FR-299), qui ont libéré leur place. Le blocage et la réouverture sont inscrits au journal d'audit et visibles sur l'écran Flotte et sur la page des intentions concernées.
  * Décision : DD-050.
  * Priorité : SHOULD (1.0).
  * Critères d'acceptation : AC-457, AC-458.
  * Objectifs produit : GOAL-004.
  * BRD couverts : BRD_FR-144.

### EP-008 : Fournisseurs et environnements d'exécution d'agents

Statut : rédigé ; arbitrages du sponsor enregistrés dans DD-028.

EP-008 complète BRD_FR-071, déjà couverte en partie par FR-018 et FR-083 (affectation des modèles) et par FR-057 (clés d'accès) : il ajoute la déclaration des environnements d'exécution d'agents, des fournisseurs, des modèles (y compris locaux), des niveaux de modèles et des comptes d'IA de l'équipe, ainsi que la répartition des exécutions entre ces comptes sous quotas et plafonds (DD-010, BRD_RES-006), dans le respect des conditions d'utilisation des fournisseurs (BRD_CON-009).
Les déclarations relèvent de la définition de l'usine (DD-015, DD-016) et les valeurs des clés de Skwad (DD-025) ; les budgets et coûts relèvent d'EP-009 à EP-011, les statuts et files d'EP-007, l'isolation d'EP-005. Le modèle de repli (BRD_FR-073), l'affichage et le contrôle des capacités (BRD_FR-074, BRD_FR-096), et les autres environnements par protocole standard (DD-027) restent à la 1.0 ; les zones d'hébergement sont retirées (BRD_DD-060).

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
  * Résultat attendu : FR-018 et FR-083 ne peuvent affecter qu'un modèle déclaré, avec un effort qu'il accepte ; toute autre affectation rend la définition invalide (FR-021). La disponibilité réelle du modèle est contrôlée par la validation connectée (FR-027). Le barème de prix du modèle relève de FR-201.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-261.
  * Objectifs produit : GOAL-004.
  * BRD couverts : BRD_FR-071 (modèles).
* `FR-175` : Là où une équipe déclare un modèle exécuté localement et accessible par une URL de point d'accès, l'usine doit pouvoir exécuter une étape agent avec ce modèle sans dépendance à un fournisseur cloud.
  * Acteur : Usine (système), au bénéfice du concepteur d'usine.
  * Déclencheur : Démarrage d'une étape agent affectée à un modèle local.
  * Résultat attendu : L'étape se termine sans aucune requête vers un fournisseur cloud ; le point d'accès déclaré est ajouté aux destinations joignables du projet (FR-061). Un modèle local ne requiert ni compte d'IA ni attestation (FR-177, FR-178) ; une clé reste possible si le point d'accès l'exige.
  * Décision : DD-028 ; le modèle local est pris en charge par l'interface HTTP de complétion conversationnelle standard de fait (BRD_NFR-015), par l'intermédiaire de celui des deux environnements qui accepte un point d'accès configurable ; la compatibilité de chaque environnement est vérifiée au début du MVP.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-262, AC-263.
  * Objectifs produit : GOAL-005.
  * BRD couverts : BRD_FR-071 (modèles exécutés localement), BRD_CON-003, BRD_NFR-015.
* `FR-176` : Skwad doit permettre de déclarer des niveaux de modèles nommés, chacun associé par l'équipe ou le projet à un modèle déclaré, et d'affecter une étape agent ou une règle d'affectation (FR-018, FR-083) à un niveau plutôt qu'à un modèle.
  * Acteur : Concepteur d'usine.
  * Déclencheur : Écriture d'une étape, d'une règle d'affectation ou de l'association d'un niveau à un modèle.
  * Résultat attendu : Les processus de référence, fournis au niveau Skwad sans connaître les fournisseurs de l'équipe, référencent des niveaux ; l'équipe les associe à ses modèles. Changer le modèle d'un niveau change toutes les étapes qui le référencent. Un niveau référencé par un processus actif et associé à aucun modèle rend la définition invalide (FR-021). La page de l'exécution affiche le niveau et le modèle résolu (AC-024).
  * Décision : DD-028 ; skwad fournit trois niveaux nommés « économique », « standard » et « avancé » ; l'équipe peut en déclarer d'autres. Répond au volet « niveaux de modèles » de BRD_RES-006.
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
  * Décision : DD-028 ; attestation déclarée comme champ du compte dans le dépôt d'usine et attribuée par l'approbation du changement ; signalement des attestations datant de plus de 12 mois.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-267, AC-268, AC-269.
  * Objectifs produit : GOAL-005.
  * BRD couverts : BRD_CON-009, BRD_BR-008.
* `FR-179` : Si un compte d'IA est déclaré avec un type de compte non admis par l'instance, alors Skwad doit refuser d'activer la définition en nommant le compte et son type.
  * Acteur : Usine (système), au bénéfice du concepteur d'usine.
  * Déclencheur : Validation d'une nouvelle définition (FR-019).
  * Résultat attendu : Seuls des comptes dont le type est compatible avec un usage partagé par une équipe servent les exécutions.
  * Décision : DD-028 ; types de comptes : « organisation » (compte, abonnement ou clé d'API souscrits par une organisation ou une entreprise) et « individuel » (rattaché à une personne). Au MVP, seul le type « organisation » est admis ; les modèles locaux ne requièrent pas de compte.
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
  * Résultat attendu : Les quotas s'expriment en requêtes ou en tokens par minute, par jour ou par mois ; un quota ou un plafond d'une unité non reconnue rend la définition invalide (FR-021). Le plafond d'un fournisseur borne le total des étapes simultanées de l'équipe sur l'ensemble de ses comptes. Ces quotas reproduisent les limites contractuelles du fournisseur et sont distincts des budgets d'IA (EP-009 à EP-011, FR-085).
  * Décision : DD-028 ; groupes de comptes à quota partagé et unités listées. Répond au volet « quotas et plafonds par fournisseur » de BRD_RES-006.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-273.
  * Objectifs produit : GOAL-001, GOAL-004.
  * BRD couverts : BRD_FR-071, BRD_CON-009.
* `FR-182` : Lorsqu'une étape agent doit démarrer, l'usine doit lui attribuer un compte d'IA du fournisseur requis dont ni le plafond d'étapes simultanées, ni celui de son groupe, ni celui du fournisseur n'est atteint et dont aucun quota déclaré n'est épuisé ni aucune limite signalée en cours (FR-184).
  * Acteur : Usine (système).
  * Déclencheur : Démarrage d'une étape agent.
  * Résultat attendu : Les exécutions simultanées de l'équipe se répartissent entre ses comptes (DD-010) sans dépasser les quotas déclarés ; le compte attribué est consigné dans la chronologie (FR-189).
  * Décision : DD-010 ; DD-028 : parmi les comptes éligibles, l'usine choisit celui dont la consommation relative de ses quotas sur la fenêtre en cours est la plus faible. L'attribution est faite par étape.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-266, AC-274.
  * Objectifs produit : GOAL-001.
  * BRD couverts : BRD_FR-071, BRD_FR-027, BRD_CON-009.
* `FR-183` : L'usine doit mettre à la disposition d'une étape agent la clé d'un seul compte d'IA par fournisseur, celui qui lui a été attribué, pour toute la durée de l'étape.
  * Acteur : Usine (système).
  * Déclencheur : Préparation de l'environnement d'une étape agent (FR-056).
  * Résultat attendu : Une étape ne peut ni changer de compte en cours de route ni renvoyer avec un autre compte une requête refusée pour limite de débit ou quota épuisé : aucune rotation de comptes n'est possible au sein d'une étape.
  * Décision : DD-028 ; au MVP, l'usine contrôle quotas et plafonds au démarrage de chaque étape et suit la consommation rapportée par l'environnement, sans faire transiter les requêtes par un point de contrôle de l'usine.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-275.
  * Objectifs produit : GOAL-004.
  * BRD couverts : BRD_CON-009, BRD_FR-030, BRD_NFR-026.
* `FR-184` : Si un fournisseur refuse une requête d'une étape pour limite de débit ou quota épuisé, alors l'usine doit tenir le compte concerné pour limité jusqu'à l'échéance indiquée par le fournisseur ou, à défaut, jusqu'à la fin de la fenêtre du quota déclaré, et ne lui attribuer aucune nouvelle étape avant cette échéance.
  * Acteur : Usine (système).
  * Déclencheur : Refus d'une requête signalé par l'environnement d'exécution d'agents.
  * Résultat attendu : Le refus et l'échéance sont consignés dans la chronologie de l'exécution ; l'étape en cours ne poursuit qu'avec son propre compte (FR-183) ; si l'environnement abandonne l'étape, celle-ci attend un compte éligible (FR-185) sans être comptée comme un échec (FR-086) ni consommer de boucle de correction.
  * Décision : DD-028 ; une étape abandonnée pour limite est relancée depuis l'état enregistré à son début.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-276.
  * Objectifs produit : GOAL-001.
  * BRD couverts : BRD_CON-009, BRD_BR-009.
* `FR-185` : Pendant qu'aucun compte d'IA éligible (FR-182) ne peut servir une étape agent, l'usine doit maintenir l'exécution au statut « en attente » en affichant sur sa page le fournisseur, le motif « quota » ou « limite de débit » et l'échéance prévue, puis démarrer l'étape sans intervention dès qu'un compte éligible est disponible.
  * Acteur : Usine (système), au bénéfice du porteur d'intention.
  * Déclencheur : Attribution impossible au démarrage ou à la relance d'une étape agent.
  * Résultat attendu : L'attente due aux fournisseurs est visible et distinguée de l'attente due aux plafonds de concurrence (FR-053, FR-054) ; elle n'émet aucune requête et ne consomme aucun budget ; elle ne compte pas comme absence de progrès (BRD_FR-028, 1.0). Les étapes en attente d'un même fournisseur sont servies dans l'ordre d'enregistrement de leur intention.
  * Décision : DD-024 (statut « en attente ») ; DD-028 : le statut « en attente », défini par DD-024 pour une exécution placée en file, s'applique aussi à une exécution en cours dont l'étape attend un compte.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-277, AC-424.
  * Objectifs produit : GOAL-001.
  * BRD couverts : BRD_FR-027, BRD_FR-022, BRD_CON-009.
* `FR-186` : Si une exécution reste « en attente » d'un compte d'IA au-delà du délai maximal d'attente du projet, alors l'usine doit la passer au statut « suspendue » et notifier les concepteurs d'usine de l'équipe en nommant le fournisseur, les comptes limités et l'échéance prévue.
  * Acteur : Usine (système).
  * Déclencheur : Dépassement du délai maximal d'attente.
  * Résultat attendu : L'environnement de l'exécution est libéré (FR-060). La reprise intervient automatiquement dès qu'un compte éligible est disponible, ou à la demande (FR-049) ; ce motif de suspension est le seul levé automatiquement (FR-283).
  * Décision : DD-028 ; délai maximal d'attente défini par FR-284 ; reprise automatique. Étend le statut « suspendue » du glossaire du BRD à ce cas, comme FR-058.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-278, AC-279, AC-425.
  * Objectifs produit : GOAL-004.
  * BRD couverts : BRD_FR-022, BRD_BR-007, BRD_BR-010.
* `FR-187` : L'usine doit imputer à chaque budget d'IA applicable (étape, exécution, projet, équipe) la consommation de toutes les requêtes concernées, quels que soient le compte d'IA utilisé et les attentes ou relances intervenues.
  * Acteur : Usine (système).
  * Déclencheur : Consommation rapportée ou estimée d'une étape agent.
  * Résultat attendu : Répartir une exécution sur plusieurs comptes, attendre un quota ou relancer une étape ne permet de dépasser aucun budget ; à l'atteinte d'un budget, l'usine applique la suspension d'EP-009 à EP-011 (BRD_FR-058, FR-085). La consommation d'une requête refusée par le fournisseur est imputée si elle est rapportée.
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
  * Décision : DD-028 ; action de test fournie au MVP, en complément de la validation connectée (FR-027).
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-262, AC-284.
  * Objectifs produit : GOAL-005.
  * BRD couverts : BRD_FR-071.
* `FR-283` : Si un compte d'IA éligible du fournisseur requis devient disponible pour une exécution suspendue pour budget atteint, coût non mesurable ou secret manquant, alors l'usine doit la laisser « suspendue » jusqu'à une demande de reprise (FR-049).
  * Acteur : Usine (système).
  * Déclencheur : Disponibilité d'un compte d'IA éligible pour une exécution suspendue.
  * Résultat attendu : Seule la suspension due au dépassement du délai maximal d'attente est levée automatiquement (FR-186) ; les autres motifs exigent une action humaine (relever un budget, configurer un barème, créer le secret) puis une reprise, refusée tant que la cause persiste (FR-215).
  * Décision : DD-028 ; règle promue du champ « Résultat attendu » de FR-186 (DD-031).
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-429.
  * Objectifs produit : GOAL-004.
  * BRD couverts : BRD_FR-022, BRD_BR-007, BRD_BR-010.
* `FR-284` : L'usine doit appliquer aux exécutions d'un projet le délai maximal d'attente d'un compte d'IA fixé dans la définition de l'usine du projet ou, si la définition n'en fixe aucun, un délai de 60 min.
  * Acteur : Usine (système), concepteur d'usine.
  * Déclencheur : Mise « en attente » d'une exécution faute de compte d'IA éligible (FR-185).
  * Résultat attendu : Le concepteur d'usine adapte l'attente tolérée aux quotas de ses fournisseurs par un changement approuvé du dépôt d'usine (FR-019, FR-020) ; le délai appliqué est celui de la version de la définition utilisée par l'exécution (FR-049) ; son dépassement entraîne la suspension de FR-186.
  * Décision : DD-028 ; délai de 60 min par défaut, configurable par projet ; règle promue du champ « Décision » de FR-186 (DD-031).
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-430, AC-431.
  * Objectifs produit : GOAL-004.
  * BRD couverts : BRD_FR-022, BRD_BR-007, BRD_BR-010.

### EP-009 : Chronologie et journaux d'étape

Statut : rédigé ; arbitrages du sponsor enregistrés dans DD-029.

EP-009 à EP-011 couvrent BRD_FR-049, BRD_FR-050, BRD_FR-051, BRD_FR-056, BRD_FR-058, BRD_FR-091, BRD_FR-092, BRD_FR-111, BRD_FR-112 et BRD_FR-138 : chronologie des exécutions en temps réel, journaux d'étape aux secrets masqués, coûts d'IA qualifiés « mesuré », « estimé » ou « non mesuré », barème de prix, budgets d'IA bloquants par équipe et période, par projet et par exécution, suspension sans nouvelle requête, refus des étapes au coût non mesurable,
notifications et reprise après relèvement d'un budget (BRD_BR-007).
Les budgets de projet et d'exécution, les budgets d'étape (FR-085) et le barème de prix relèvent de la définition de l'usine (DD-015, introduction d'EP-002 et EP-003) ; le budget d'équipe est administré dans Skwad par l'opérateur plateforme (matrice des rôles d'EP-001).
La page de l'exécution relève d'EP-007 (FR-048), la reprise de FR-049, l'imputation tous comptes confondus de FR-187 (EP-008), le journal d'audit de FR-168 et FR-169 (EP-001), la part des livraisons au coût entièrement mesuré d'EP-018 à EP-020 (BRD_FR-079). Le seuil d'alerte (BRD_FR-057), les tableaux de bord (BRD_FR-052, BRD_FR-053) et l'export OpenTelemetry (BRD_FR-054) restent à la 1.0, le rejeu pas à pas (BRD_FR-055) après la 1.0.

#### Chronologie

* `FR-192` : Skwad doit afficher, sur la page de chaque exécution, une chronologie horodatée de ses étapes, des décisions humaines qui la concernent et de ses événements, indiquant pour chaque étape son statut, sa durée, l'agent, le modèle et le coût.
  * Acteur : Porteur d'intention, concepteur d'usine, opérateur plateforme, responsable d'équipe, observateur.
  * Déclencheur : Consultation de la page de l'exécution (FR-048).
  * Résultat attendu : L'agent est désigné par le nom de l'étape et son rôle (FR-081) ; chaque étape agent indique aussi l'environnement, le fournisseur, le niveau et le compte d'IA (FR-189) et la qualification de son coût (FR-199). Les décisions humaines comprennent les réponses de clarification, les décisions de validation, les arrêts et les reprises avec leur auteur ;
    les événements comprennent notamment les changements de statut (FR-046), les attentes de compte (FR-185), les refus de requête (FR-184), les accès refusés (FR-055), les suspensions avec leur motif et les dépassements (FR-210). Chaque entrée renvoie au journal de l'étape (FR-195).
  * Décision : DD-029 ; la chronologie et les coûts sont conservés aussi longtemps que les dossiers de preuves (1 an par défaut, DD-019), seuls les journaux détaillés suivant la durée de 7 jours.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-285, AC-286.
  * Objectifs produit : GOAL-004.
  * BRD couverts : BRD_FR-049.
* `FR-193` : Lorsqu'un événement d'une exécution se produit, Skwad doit l'ajouter à la chronologie affichée à chaque utilisateur qui la consulte, sans action de sa part, et le diffuser par le flux d'événements de l'API publique.
  * Acteur : Usine (système), au bénéfice des membres de l'équipe.
  * Déclencheur : Début ou fin d'une étape, décision humaine, changement de statut, mise à jour de la consommation ou tout autre événement de FR-192.
  * Résultat attendu : Événement affiché dans le délai de NFR-001 et diffusé dans le même délai par l'API (NFR-023), avec les mêmes champs que dans l'interface ; l'accès au flux est authentifié et limité aux équipes de l'utilisateur (NFR-032, NFR-033).
  * Décision : DD-014, DD-027.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-285, AC-287.
  * Objectifs produit : GOAL-004.
  * BRD couverts : BRD_FR-049, BRD_NFR-008.
* `FR-194` : Skwad doit afficher, sur la page de chaque exécution, chaque budget d'IA applicable (étape en cours, exécution, projet, période de l'équipe) avec son montant, sa consommation et le montant restant.
  * Acteur : Membres de l'équipe, opérateur plateforme.
  * Déclencheur : Consultation de la page de l'exécution.
  * Résultat attendu : La consommation est mise à jour comme un événement de la chronologie (FR-193) ; le budget atteint ou le plus proche de l'être est mis en évidence ; une consommation qui inclut un coût estimé porte la mention « estimé » (FR-199).
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-288.
  * Objectifs produit : GOAL-004.
  * BRD couverts : BRD_FR-049, BRD_BR-007.

#### Journaux d'étape

* `FR-195` : Skwad doit enregistrer pour chaque étape un journal contenant, pour une étape agent, les instructions transmises, les messages de l'agent et du modèle, les appels d'outils et leurs résultats, et, pour toute étape, les commandes exécutées avec leurs sorties, et le rendre consultable depuis la chronologie.
  * Acteur : Usine (système), au bénéfice des membres de l'équipe et de l'opérateur plateforme.
  * Déclencheur : Exécution d'une étape ; consultation de son journal.
  * Résultat attendu : Journal consultable étape par étape dans l'interface web et par l'API (NFR-023), secrets masqués (FR-196) ; les tentatives d'accès refusées y figurent (FR-055, FR-061).
  * Décision : DD-029 ; le journal d'une étape en cours s'affiche au fur et à mesure de sa production (NFR-042, question 17.m) ; il est consultable par tous les membres de l'équipe du projet et par l'opérateur plateforme.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-289, AC-290.
  * Objectifs produit : GOAL-006, GOAL-004.
  * BRD couverts : BRD_FR-050.
* `FR-196` : Skwad doit remplacer toute valeur d'un secret qu'il administre par un masque portant le nom du secret avant d'enregistrer ou de diffuser un journal, une entrée de chronologie, un message publié ou un événement de l'API.
  * Acteur : Usine (système).
  * Déclencheur : Écriture ou diffusion d'une sortie contenant la valeur d'un secret.
  * Résultat attendu : Aucune valeur de secret n'est stockée ni affichée en clair (NFR-018) ; le masque (par exemple « [secret : cle-registre] ») permet de savoir quel secret a été utilisé sans en révéler la valeur.
  * Décision : DD-025 (secrets administrés dans Skwad) ; DD-029 : sont masquées les valeurs des secrets d'équipe et de projet (FR-057), y compris les clés des comptes d'IA (FR-177), les identifiants propres à l'instance, les valeurs remplacées pendant la durée de conservation des journaux et les formes encodées en base64 ou pour une URL.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-291, AC-292.
  * Objectifs produit : GOAL-005, GOAL-006.
  * BRD couverts : BRD_FR-050, BRD_NFR-026, BRD_NFR-041.
* `FR-197` : Skwad doit conserver les journaux d'étape d'une exécution au moins jusqu'à l'échéance de la durée de conservation des journaux détaillés, comptée à partir de la fin de l'exécution.
  * Acteur : Usine (système), au bénéfice de l'opérateur plateforme et du concepteur d'usine.
  * Déclencheur : Passage de l'exécution à un statut définitif (arrêtée, en échec, terminée).
  * Résultat attendu : Journaux consultables pendant 7 jours par défaut après la fin de l'exécution (DD-019), durée modifiable par l'opérateur plateforme ; une exécution suspendue longtemps ne perd pas ses journaux. La purge à l'échéance relève de NFR-012.
  * Décision : DD-019 ; DD-029 : point de départ de la durée fixé à la fin de l'exécution plutôt qu'à l'écriture du journal.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-293.
  * Objectifs produit : GOAL-006.
  * BRD couverts : BRD_FR-050, BRD_NFR-032.

### EP-010 : Coûts et budgets

#### Coûts

* `FR-198` : Skwad doit calculer et afficher le coût d'IA de chaque étape agent et ses totaux par modèle, par exécution et par livraison.
  * Acteur : Membres de l'équipe, opérateur plateforme.
  * Déclencheur : Consultation d'une exécution ou de la page de la livraison.
  * Résultat attendu : Le coût d'une livraison est la somme des coûts de toutes les exécutions de l'intention qui l'ont produite, y compris celles qui ont suivi un rejet (FR-135) ; les étapes des agents juges sont comptées comme les autres ; les commandes déterministes n'ont pas de coût d'IA. Les mêmes valeurs sont disponibles par l'API (NFR-023).
  * Décision : DD-029 ; montants exprimés en USD, calculés avec 6 décimales et affichés au centime.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-294, AC-295.
  * Objectifs produit : GOAL-004.
  * BRD couverts : BRD_FR-051.
* `FR-199` : Skwad doit qualifier chaque coût affiché de « mesuré » lorsqu'il est rapporté par l'environnement d'exécution d'agents, d'« estimé » lorsqu'il est calculé par Skwad (FR-200) et de « non mesuré » lorsqu'il n'est ni rapporté ni estimable, sans jamais afficher ni compter un coût non mesuré comme nul.
  * Acteur : Usine (système), au bénéfice des membres de l'équipe.
  * Déclencheur : Affichage d'un coût d'étape ou d'un total.
  * Résultat attendu : Coût mesuré, estimé et non mesuré visuellement distingués (GOAL-004, BRD_DD-044).
  * Décision : DD-029 ; un total qui inclut au moins un coût estimé porte la mention « estimé » ; un total qui inclut au moins un coût non mesuré porte la mention « incomplet » et le nombre d'étapes non mesurées.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-296, AC-297.
  * Objectifs produit : GOAL-004.
  * BRD couverts : BRD_FR-051, BRD_FR-111.
* `FR-200` : Lorsque l'environnement d'exécution d'agents rapporte les volumes consommés par une requête sans en rapporter le coût, l'usine doit estimer ce coût à partir de ces volumes et du barème de prix applicable au modèle (FR-201).
  * Acteur : Usine (système), au bénéfice du concepteur d'usine et de l'opérateur plateforme.
  * Déclencheur : Volumes rapportés pour une requête d'une étape agent, sans coût.
  * Résultat attendu : Coût de l'étape affiché « estimé » ; un coût mesuré rapporté en fin d'étape remplace l'estimation faite en cours d'étape et la mention devient « mesuré ». Une estimation déjà calculée n'est pas recalculée lorsque le barème change ensuite.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-298, AC-299.
  * Objectifs produit : GOAL-004.
  * BRD couverts : BRD_FR-111, BRD_BR-007.
* `FR-201` : Skwad doit permettre de déclarer dans la définition de l'usine, au niveau de l'équipe ou d'un projet, un barème de prix pour chaque modèle déclaré (FR-174).
  * Acteur : Concepteur d'usine.
  * Déclencheur : Écriture ou modification du barème dans le dépôt d'usine, approuvée selon FR-020.
  * Résultat attendu : Le barème s'assemble par niveaux (FR-015) et s'affiche dans la vue de la définition (FR-025) ; un prix négatif ou d'une unité non reconnue rend la définition invalide (FR-021) ; le changement est attribué et versionné comme toute la définition (BRD_BR-008).
  * Décision : DD-015, DD-016 ; FR-174 renvoie le barème à EP-009 à EP-011 ; DD-029 : prix en USD par million de tokens d'entrée, de sortie, d'entrée lus en cache et d'entrée écrits en cache, et par requête pour les abonnements facturés à la requête ; une composante non déclarée vaut zéro seulement si le modèle a au moins un prix déclaré.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-300, AC-301.
  * Objectifs produit : GOAL-004.
  * BRD couverts : BRD_FR-111.
* `FR-202` : Si une définition affecte une étape agent d'un processus actif à un modèle sans barème de prix alors que l'environnement de cette étape ne rapporte pas le coût des requêtes de ce fournisseur, alors Skwad doit refuser d'activer la définition en nommant l'étape et le modèle.
  * Acteur : Usine (système), au bénéfice du concepteur d'usine.
  * Déclencheur : Validation d'une nouvelle définition (FR-019), y compris par la commande hors instance (FR-027).
  * Résultat attendu : Un défaut de barème est détecté avant toute exécution, au lieu d'une suspension pour coût non mesurable (FR-212) ; la version active est conservée (FR-021).
  * Décision : DD-029 ; refus d'activation plutôt que simple avertissement ; Skwad documente, pour chaque environnement et fournisseur pris en charge, s'il rapporte le coût des requêtes.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-302.
  * Objectifs produit : GOAL-004.
  * BRD couverts : BRD_FR-112, BRD_BR-007.

#### Budgets

* `FR-203` : Skwad doit permettre à l'opérateur plateforme de fixer, depuis l'interface web ou l'API, le budget d'IA d'une équipe pour chaque période budgétaire, et d'afficher dans les paramètres de l'équipe ce budget et la consommation de la période en cours.
  * Acteur : Opérateur plateforme.
  * Déclencheur : Configuration d'une équipe.
  * Résultat attendu : La consommation de toutes les étapes agent de l'équipe, y compris les tests de modèles (FR-191), est imputée à la période de la requête ; elle repart de zéro au début de chaque période. Le budget est facultatif ; sa création, sa modification et sa suppression sont inscrites au journal d'audit (FR-168). Les membres de l'équipe voient le budget et sa consommation sans pouvoir les modifier (FR-156).
  * Décision : DD-029 ; période budgétaire égale au mois civil dans le fuseau horaire de l'équipe.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-303, AC-304.
  * Objectifs produit : GOAL-004.
  * BRD couverts : BRD_FR-056, BRD_BR-007.
* `FR-204` : Skwad doit permettre de déclarer dans la définition de l'usine un budget d'IA par projet et par période budgétaire, et d'afficher dans les paramètres du projet ce budget et la consommation de la période en cours.
  * Acteur : Concepteur d'usine.
  * Déclencheur : Écriture ou modification du budget du projet dans le dépôt d'usine.
  * Résultat attendu : Budget affiché dans la vue de la définition (FR-025) avec la consommation de toutes les exécutions du projet sur la période ; budget facultatif.
  * Décision : DD-015 ; introduction d'EP-002 et EP-003 (budgets par projet et par exécution dans la définition de l'usine) ; DD-029 : budget de projet par mois civil, comme le budget d'équipe.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-305.
  * Objectifs produit : GOAL-004.
  * BRD couverts : BRD_FR-091, BRD_BR-007.
* `FR-205` : Skwad doit permettre de déclarer dans la définition de l'usine, au niveau de l'équipe ou d'un projet, le budget d'IA de chaque exécution, et l'appliquer à chaque exécution du projet.
  * Acteur : Concepteur d'usine.
  * Déclencheur : Écriture ou modification du budget par exécution dans le dépôt d'usine.
  * Résultat attendu : Budget affiché sur la page de chaque exécution (FR-194) ; une nouvelle exécution ouverte après un rejet dispose d'un nouveau budget d'exécution (FR-135). Le budget d'étape (FR-085) s'applique en plus.
  * Décision : DD-015 ; introduction d'EP-002 et EP-003.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-306.
  * Objectifs produit : GOAL-004.
  * BRD couverts : BRD_FR-092, BRD_BR-007.
* `FR-206` : Si aucun budget par exécution ne s'applique à un projet doté d'un processus actif, alors Skwad doit refuser d'activer la définition en nommant le projet.
  * Acteur : Usine (système), au bénéfice du concepteur d'usine.
  * Déclencheur : Validation d'une nouvelle définition (FR-019, FR-027).
  * Résultat attendu : Toute exécution est bornée par un budget (BRD_BR-007) même sans budget d'équipe ni de projet ; le niveau Skwad ne fournit aucun montant, l'équipe déclarant de toute façon ses fournisseurs et comptes (FR-173).
  * Décision : DD-029 ; budget d'exécution obligatoire plutôt que valeur par défaut fournie par Skwad.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-307.
  * Objectifs produit : GOAL-004.
  * BRD couverts : BRD_BR-007, BRD_FR-092.
* `FR-207` : L'usine doit contrôler les budgets d'étape, d'exécution et de projet et estimer les coûts d'après la version active de la définition de l'usine au moment de chaque contrôle, y compris pour une exécution démarrée ou reprise avec une version antérieure.
  * Acteur : Usine (système).
  * Déclencheur : Contrôle d'un budget ou estimation d'un coût.
  * Résultat attendu : Relever un budget ou configurer un barème par un changement approuvé du dépôt d'usine (FR-019, FR-020) permet de reprendre une exécution suspendue (FR-215) ; tous les autres éléments de la définition restent ceux de la version utilisée par l'exécution (FR-049). Abaisser un budget sous la consommation déjà atteinte suspend les exécutions concernées avant leur requête suivante (FR-209).
  * Décision : DD-029 ; exception limitée aux paramètres de coût, précisant FR-049.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-308, AC-320.
  * Objectifs produit : GOAL-004.
  * BRD couverts : BRD_FR-058, BRD_FR-022, BRD_BR-007.

### EP-011 : Contrôle des budgets, suspension et reprise

#### Contrôle et suspension

* `FR-208` : Pendant qu'une étape agent est en cours, l'usine doit ajouter, après chaque requête, son coût mesuré ou, à défaut, son coût estimé à la consommation de chaque budget applicable (étape, exécution, projet, période de l'équipe).
  * Acteur : Usine (système).
  * Déclencheur : Coût ou volumes rapportés pour une requête.
  * Résultat attendu : La consommation suit les requêtes, et non la seule fin des étapes ; elle inclut les coûts estimés ; elle est imputée quel que soit le compte d'IA utilisé (FR-187).
  * Décision : DD-029 ; un coût est tenu pour mesurable si l'environnement rapporte, requête par requête, le coût ou les volumes (avec un barème), ou s'il applique lui-même un plafond de dépense fixé par l'usine au montant restant du budget le plus contraignant.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-309, AC-310.
  * Objectifs produit : GOAL-004.
  * BRD couverts : BRD_FR-138, BRD_BR-007.
* `FR-209` : Lorsqu'une exécution s'apprête à émettre une requête vers un modèle ou à démarrer une étape agent alors qu'un budget applicable est atteint, l'usine doit la passer au statut « suspendue » avec le motif « budget atteint » sans émettre la requête.
  * Acteur : Usine (système).
  * Déclencheur : Consommation égale ou supérieure à un budget applicable, mesurée ou estimée.
  * Résultat attendu : L'étape en cours est interrompue avant sa requête suivante ; le motif nomme le budget atteint (FR-285). L'environnement est libéré et l'étape interrompue repart, à la reprise, de l'état enregistré à la fin de la dernière étape terminée (FR-060), sa consommation restant imputée (FR-187). La suspension est différée pendant une commande déterministe ou une attente de décision humaine (FR-286) ;
    elle n'est jamais levée automatiquement (FR-283) et est inscrite au journal d'audit (FR-169).
  * Décision : DD-029 ; le démarrage d'une exécution alors que le budget de son projet ou de son équipe est atteint relève de FR-287.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-309, AC-311, AC-312.
  * Objectifs produit : GOAL-004.
  * BRD couverts : BRD_FR-058, BRD_FR-138, BRD_BR-007.
* `FR-210` : Si la requête en cours au moment où un budget est atteint porte la consommation au-delà de ce budget, alors Skwad doit afficher le montant du dépassement sur la page de l'exécution et dans les paramètres du budget concerné.
  * Acteur : Usine (système), au bénéfice des membres de l'équipe et de l'opérateur plateforme.
  * Déclencheur : Consommation supérieure au budget après la dernière requête autorisée.
  * Résultat attendu : Aucun dépassement n'est silencieux (BRD_BR-007) ; le dépassement figure dans la chronologie et dans la notification de suspension (FR-211).
  * Décision : DD-029 ; le dépassement toléré se limite à la requête déjà émise au moment de l'atteinte, sans réservation préalable du coût de la requête suivante.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-313.
  * Objectifs produit : GOAL-004.
  * BRD couverts : BRD_BR-007.
* `FR-211` : Lorsque l'usine suspend une exécution pour budget atteint, Skwad doit notifier le porteur d'intention sur le canal d'origine ainsi que les opérateurs plateforme et les concepteurs d'usine de l'équipe, en désignant l'exécution, le budget atteint, sa consommation et les moyens de reprise.
  * Acteur : Usine (système), au bénéfice du porteur d'intention, de l'opérateur plateforme et du concepteur d'usine.
  * Déclencheur : Suspension pour budget atteint (FR-209).
  * Résultat attendu : Le porteur est mentionné dans l'issue ou le fil Slack, ou voit la notification sur la page de l'intention pour une demande web ; les opérateurs et concepteurs reçoivent une notification (FR-216) ; délai : NFR-043. La notification indique qui peut relever le budget (opérateur pour l'équipe, concepteur d'usine pour l'étape, l'exécution ou le projet) et qui peut reprendre (FR-049).
  * Décision : DD-029 ; les concepteurs d'usine sont ajoutés aux destinataires du BRD, puisqu'ils administrent les budgets d'étape, d'exécution et de projet.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-314, AC-315.
  * Objectifs produit : GOAL-004.
  * BRD couverts : BRD_FR-058.
* `FR-212` : Si le coût d'une étape agent ne peut être ni mesuré ni estimé au moment de la démarrer, alors l'usine doit ne pas démarrer l'étape, n'émettre aucune requête et passer l'exécution au statut « suspendue » avec le motif « coût non mesurable ».
  * Acteur : Usine (système).
  * Déclencheur : Démarrage d'une étape agent dont l'environnement ne rapporte pas le coût pour ce fournisseur et dont le modèle n'a aucun barème applicable, ou dont l'environnement ne rapporte pas les volumes.
  * Résultat attendu : Échec fermé ; le motif nomme l'étape, l'environnement et le modèle ; environnement libéré (FR-060) ; suspension inscrite au journal d'audit (FR-169) ; reprise possible après configuration d'un barème (FR-215).
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-316.
  * Objectifs produit : GOAL-004.
  * BRD couverts : BRD_FR-112, BRD_BR-007.
* `FR-213` : Si une requête d'une étape agent en cours n'est suivie ni de son coût ni de ses volumes, alors l'usine doit interrompre l'étape avant toute nouvelle requête et passer l'exécution au statut « suspendue » avec le motif « coût non mesurable ».
  * Acteur : Usine (système).
  * Déclencheur : Absence de report pour une requête émise (défaillance ou changement de comportement de l'environnement).
  * Résultat attendu : Une consommation inconnue n'est jamais tenue pour nulle ; le coût de la requête est affiché « non mesuré » (FR-199) ; notification selon FR-214.
  * Décision : DD-029 ; échec fermé en cours d'étape, en complément du contrôle au démarrage du BRD.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-317.
  * Objectifs produit : GOAL-004.
  * BRD couverts : BRD_FR-112, BRD_BR-007.
* `FR-214` : Lorsque l'usine suspend une exécution pour coût non mesurable, Skwad doit notifier le porteur d'intention sur le canal d'origine et les concepteurs d'usine de l'équipe, avec le motif « coût non mesurable », l'étape et le modèle en cause.
  * Acteur : Usine (système), au bénéfice du porteur d'intention et du concepteur d'usine.
  * Déclencheur : Suspension par FR-212 ou FR-213.
  * Résultat attendu : Le concepteur sait quel barème déclarer ; délai : NFR-043 ; notification des concepteurs selon FR-216.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-318.
  * Objectifs produit : GOAL-004.
  * BRD couverts : BRD_FR-112.

#### Reprise et notifications

* `FR-215` : Si la reprise d'une exécution suspendue pour budget atteint ou pour coût non mesurable est demandée (FR-049) alors qu'un budget applicable est toujours atteint ou que le coût de l'étape à reprendre reste non mesurable, alors Skwad doit refuser la reprise en nommant le budget ou le modèle en cause.
  * Acteur : Opérateur plateforme, concepteur d'usine.
  * Déclencheur : Demande de reprise depuis l'interface web ou l'API.
  * Résultat attendu : L'exécution reste « suspendue », sans boucle de reprises suivies d'une suspension immédiate ; le refus est inscrit au journal d'audit (FR-168). Lorsque le budget a été relevé (FR-203, FR-207) ou un barème configuré (FR-201), la reprise est acceptée et l'exécution reprend à la première étape non terminée (FR-049).
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-319, AC-320.
  * Objectifs produit : GOAL-004.
  * BRD couverts : BRD_FR-022, BRD_FR-058, BRD_FR-112.
* `FR-216` : Lorsque Skwad notifie un opérateur plateforme ou un concepteur d'usine, il doit ajouter la notification à la liste des notifications de l'utilisateur dans l'interface web et l'API, et la lui envoyer par message direct Slack s'il a associé un compte Slack (FR-160).
  * Acteur : Usine (système), au bénéfice de l'opérateur plateforme et du concepteur d'usine.
  * Déclencheur : Notification prévue par FR-211, FR-214 ou par une autre exigence (FR-020, FR-058, FR-186).
  * Résultat attendu : Chaque notification désigne son objet par un lien vers la page concernée et reste dans la liste jusqu'à ce que l'utilisateur la marque comme lue ; elle ne contient aucune valeur de secret (FR-196). Aucun autre canal n'est requis au MVP (BRD_CON-005).
  * Décision : DD-029 ; liste de notifications dans Skwad et message direct Slack.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-321.
  * Objectifs produit : GOAL-004.
  * BRD couverts : BRD_FR-058, BRD_FR-112.
* `FR-285` : Lorsque l'usine suspend une exécution pour budget atteint, Skwad doit afficher sur la page de l'exécution le motif « budget atteint » en nommant le niveau, le montant et la consommation du budget atteint.
  * Acteur : Usine (système), au bénéfice des membres de l'équipe et de l'opérateur plateforme.
  * Déclencheur : Suspension pour budget atteint (FR-209, FR-287).
  * Résultat attendu : Le budget à relever et l'administrateur habilité à le faire (FR-211) sont identifiables depuis la page de l'exécution, sans consulter les journaux techniques ; le motif figure aussi dans la chronologie de l'exécution (FR-192).
  * Décision : DD-029 ; règle promue du champ « Résultat attendu » de FR-209 (DD-031).
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-432.
  * Objectifs produit : GOAL-004.
  * BRD couverts : BRD_FR-058, BRD_FR-138, BRD_BR-007.
* `FR-286` : Si un budget applicable est atteint pendant qu'une exécution exécute une commande déterministe ou attend une décision humaine, alors l'usine doit laisser la commande se terminer ou la décision s'enregistrer et ne suspendre l'exécution qu'au démarrage de sa prochaine étape agent.
  * Acteur : Usine (système).
  * Déclencheur : Atteinte d'un budget applicable pendant une commande déterministe ou une attente de décision humaine.
  * Résultat attendu : Une commande déterministe ou une décision humaine n'émet aucune requête vers un modèle ; l'interrompre perdrait un travail ou une décision sans protéger le budget. La suspension intervient avant toute requête de l'étape agent suivante (FR-209).
  * Décision : DD-029 ; règle promue du champ « Résultat attendu » de FR-209 (DD-031).
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-433, AC-434.
  * Objectifs produit : GOAL-004.
  * BRD couverts : BRD_FR-058, BRD_FR-138, BRD_BR-007.
* `FR-287` : Lorsqu'une exécution démarre alors que le budget de son projet ou de son équipe est atteint, l'usine doit la démarrer sans la retenir en file, puis la passer au statut « suspendue » avec le motif « budget atteint » au démarrage de sa première étape agent, sans émettre de requête.
  * Acteur : Usine (système).
  * Déclencheur : Démarrage d'une exécution (FR-046) alors qu'un budget de projet ou d'équipe est atteint.
  * Résultat attendu : Un budget atteint n'occupe pas la file de concurrence (FR-053) et ne masque pas sa cause sous une attente ; les étapes antérieures à la première étape agent, qui ne consomment aucun budget d'IA, s'exécutent ; la suspension rend visible le budget à relever (FR-285, FR-211).
  * Décision : DD-029 ; règle promue du champ « Décision » de FR-209 (DD-031).
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-435.
  * Objectifs produit : GOAL-004.
  * BRD couverts : BRD_FR-058, BRD_FR-138, BRD_BR-007.
* `FR-294` : L'usine doit soumettre chaque étape agent de clarification ou de dérivation d'une intention, antérieure à toute exécution (FR-046), au budget d'étape (FR-085) et aux budgets du projet et de l'équipe (FR-203, FR-204), et imputer son coût à l'intention.
  * Acteur : Usine (système).
  * Déclencheur : Démarrage d'une étape agent de clarification (EP-006) ou de dérivation de la spécification et des scénarios.
  * Résultat attendu : Lorsqu'un budget applicable est atteint, l'étape ne démarre pas, aucune requête n'est émise, l'intention reste dans son état courant et le porteur et les concepteurs d'usine sont notifiés ; le coût de ces étapes est compté dans le coût de la livraison (FR-292) et dans GOAL-004.
  * Décision : DD-032.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-443.
  * Objectifs produit : GOAL-004.
  * BRD couverts : BRD_FR-058, BRD_BR-007.

### EP-012 : Validation automatisée et dossier de preuves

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

### EP-013 : Demande de fusion et démonstration

Statut : rédigé ; arbitrages du sponsor enregistrés dans DD-028.

EP-013 à EP-015 couvrent les 15 exigences MUST du BRD de l'épic : la demande de fusion (ouverte en brouillon dès la production, passée prête en fin de processus), l'environnement de démonstration, l'attente et le classement de l'intégration continue de l'équipe, puis l'intégrité de la fusion (seule la révision validée et acceptée est fusionnée, BRD_BR-013). EP-013 à EP-015 commence au verdict de la validation automatisée (EP-012) et consomme la décision humaine enregistrée par EP-017 ;
toute écriture vers la forge est faite par l'usine hors des environnements d'agents (FR-062), les liens de démonstration et de preuves sont publiés sur le canal d'origine par FR-007, et les échecs de l'intégration continue de l'équipe réutilisent FR-064, FR-065, FR-067 et FR-068.

#### Demande de fusion

* `FR-087` : Lorsque l'usine pousse le premier commit d'une exécution de code, l'usine doit le pousser sur une branche dédiée à l'intention dans le dépôt de l'équipe et ouvrir une demande de fusion en brouillon de cette branche vers la branche cible du projet.
  * Acteur : Usine (système).
  * Déclencheur : Premier commit produit par une étape agent de l'exécution.
  * Résultat attendu : Demande de fusion en brouillon visible par l'équipe dès le début de la production ; commits suivants poussés sur la même branche ; toutes les écritures sont faites par l'usine hors des environnements d'agents (FR-062). La demande n'est jamais prête tant que la livraison n'est pas prête à valider (FR-089).
  * Décision : DD-028 ; branche nommée `skwad/<identifiant de l'intention>-<résumé court>`, préfixe modifiable par projet ; ouverture au premier commit poussé, la forge exigeant au moins un commit d'écart avec la branche cible.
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
  * Décision : DD-028 ; passage à prête juste avant la sollicitation humaine ; un paramètre de projet permet de la passer prête dès le verdict conforme de la validation automatisée lorsque l'intégration continue de l'équipe ignore les demandes en brouillon.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-127, AC-128.
  * Objectifs produit : GOAL-001, GOAL-003.
  * BRD couverts : BRD_FR-042, BRD_BR-005.
* `FR-090` : Lorsque l'usine pousse une nouvelle révision sur une demande de fusion prête, l'usine doit repasser cette demande en brouillon jusqu'à ce que la nouvelle révision soit prête à valider.
  * Acteur : Usine (système).
  * Déclencheur : Nouvelle révision produite après le passage à prête, notamment par FR-111.
  * Résultat attendu : Une demande prête désigne toujours une révision prête à valider ; la nouvelle révision repasse par FR-112.
  * Décision : DD-028 ; retour en brouillon dans les deux modes de fusion.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-129.
  * Objectifs produit : GOAL-003.
  * BRD couverts : BRD_FR-042, BRD_BR-013.
* `FR-091` : Lorsqu'une exécution passe au statut définitif « arrêtée », l'usine doit fermer sa demande de fusion sans la fusionner, en y publiant le motif de l'arrêt.
  * Acteur : Usine (système).
  * Déclencheur : Arrêt d'une exécution (FR-052).
  * Résultat attendu : Aucune demande ouverte ne subsiste pour une exécution arrêtée ; le sort de la demande après un rejet suit la décision enregistrée par EP-017.
  * Décision : DD-028 ; branche dédiée conservée après la fermeture.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-130.
  * Objectifs produit : GOAL-003.
  * BRD couverts : BRD_FR-042, BRD_BR-009.
* `FR-092` : Lorsqu'une exécution est déclarée en échec, l'usine doit laisser sa demande de fusion ouverte en brouillon et y publier le motif de l'échec avec le lien de la page de l'intention.
  * Acteur : Usine (système).
  * Déclencheur : Exécution déclarée en échec (FR-068, FR-111).
  * Résultat attendu : État véridique sur la forge (BRD_BR-009) ; la reprise (FR-049) poursuit sur la même demande.
  * Décision : DD-028 ; demande laissée ouverte tant qu'une reprise est possible.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-128, AC-131.
  * Objectifs produit : GOAL-003.
  * BRD couverts : BRD_FR-042, BRD_BR-009.
* `FR-093` : L'usine doit passer une intention à l'état « livraison prête à valider » seulement lorsque le verdict de la validation automatisée de la révision livrée est conforme avec un dossier de preuves complet (FR-072, FR-073), que les vérifications d'intégration continue de l'équipe sont conclues sans échec bloquant (FR-102), que tous les scénarios de validation ont réussi sur la démonstration de cette révision (FR-099), et que la branche cible n'a pas évolué depuis cette validation.
  * Acteur : Usine (système).
  * Déclencheur : Dernière de ces conditions remplie.
  * Résultat attendu : Le lien de la démonstration et celui du dossier de preuves sont transmis pour le message de FR-006 et FR-007 ; la sollicitation de la décision relève d'EP-017.
  * Décision : DD-028 ; dès le verdict conforme, déploiement de la démonstration et attente de l'intégration continue de l'équipe menés en parallèle.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-132, AC-133.
  * Objectifs produit : GOAL-001, GOAL-003.
  * BRD couverts : BRD_FR-087, BRD_FR-106, BRD_BR-005, BRD_BR-013.

#### Démonstration

* `FR-094` : Lorsque la validation automatisée d'une livraison de code rend un verdict conforme, l'usine doit déployer la révision livrée dans un environnement de démonstration dédié à cette livraison et identifié par cette révision.
  * Acteur : Usine (système).
  * Déclencheur : Verdict conforme de la validation automatisée (EP-012).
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
  * Décision : DD-028 ; la validation de la définition (FR-027) refuse un projet de code sans déclaration de démonstration.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-138.
  * Objectifs produit : GOAL-003.
  * BRD couverts : BRD_FR-086, BRD_FR-043.
* `FR-097` : Skwad doit réserver l'accès à une démonstration provisionnée sur l'hôte Skwad au porteur de l'intention, à ses délégués désignés (EP-017) et aux membres habilités du projet, authentifiés par Skwad.
  * Acteur : Skwad (système).
  * Déclencheur : Requête vers une démonstration de l'hôte Skwad.
  * Résultat attendu : Toute autre requête est refusée ; le lien publié par FR-007 mène à la page d'authentification de Skwad pour un utilisateur non connecté.
  * Décision : DD-028 ; accès par un mandataire de Skwad qui vérifie la session et l'appartenance au projet, sans lien signé.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-139, AC-140.
  * Objectifs produit : GOAL-003.
  * BRD couverts : BRD_NFR-050.
* `FR-098` : Là où la démonstration est provisionnée sur l'infrastructure déclarée par l'équipe, l'usine doit en publier l'accès sous la forme d'un lien nominatif, qui n'ouvre la démonstration qu'au porteur, à ses délégués désignés et aux membres habilités du projet authentifiés, révoqué à la destruction de la démonstration.
  * Acteur : Usine (système).
  * Déclencheur : Démonstration disponible sur l'infrastructure de l'équipe.
  * Résultat attendu : Aucun lien ne reste utilisable après la destruction ; aucun lien utilisable par un tiers non authentifié n'est publié.
  * Décision : DD-028 ; passage par le même mandataire authentifié que FR-097 lorsque l'infrastructure est joignable depuis l'hôte Skwad ; sinon authentification assurée par l'infrastructure de l'équipe ; lien signé non nominatif interdit (DD-031).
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
* `FR-100` : L'usine doit détruire l'environnement de démonstration d'une livraison et révoquer ses liens dès que la décision du porteur est enregistrée (EP-017), qu'une démonstration d'une révision plus récente de la même livraison la remplace, que l'exécution est arrêtée, ou au plus tard 7 jours après sa mise à disposition.
  * Acteur : Usine (système).
  * Déclencheur : Première de ces échéances atteinte.
  * Résultat attendu : Ressources de l'hôte ou de l'infrastructure libérées dans le délai de NFR-027 ; destruction consignée dans l'historique de l'intention.
  * Décision : BRD_DD-026 ; DD-028 : 7 jours fixes au MVP, réductibles par projet.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-144, AC-145, AC-146.
  * Objectifs produit : GOAL-003.
  * BRD couverts : BRD_NFR-012.
* `FR-101` : L'usine doit appliquer un plafond de démonstrations actives sur l'hôte Skwad, fixé par l'opérateur plateforme, au-delà duquel tout nouveau déploiement est placé en file avec l'attente affichée dans la chronologie.
  * Acteur : Opérateur plateforme.
  * Déclencheur : Déploiement d'une démonstration alors que le plafond est atteint.
  * Résultat attendu : Les démonstrations, actives jusqu'à 7 jours, ne saturent pas l'hôte au détriment des exécutions (RSK-001).
  * Décision : DD-028 ; 20 démonstrations actives par défaut ; l'attente en file est exclue de la mesure de NFR-003 et affichée.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-147.
  * Objectifs produit : GOAL-001.
  * BRD couverts : BRD_NFR-011.

### EP-014 : Intégration continue de l'équipe et intégrité de la fusion

#### Intégration continue de l'équipe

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
  * Décision : DD-028 ; absence constatée lorsque la protection de la branche cible n'exige aucune vérification et qu'aucune vérification n'est signalée dans les 10 min suivant l'envoi de la révision.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-149.
  * Objectifs produit : GOAL-003.
  * BRD couverts : BRD_FR-106.
* `FR-104` : Si des vérifications d'intégration continue de l'équipe sont encore en cours au terme du délai d'attente du projet, alors l'usine doit signaler au concepteur d'usine la livraison concernée, sans la proposer à la validation humaine.
  * Acteur : Usine (système).
  * Déclencheur : Expiration du délai d'attente, 30 min par défaut, modifiable par projet dans la définition de l'usine.
  * Résultat attendu : Signalement nommant la livraison et les vérifications en attente ; le délai ne s'applique pas aux étapes agent (BRD_FR-028, BRD_FR-085).
  * Décision : DD-013 ; DD-028 : l'attente se poursuit après le signalement, l'arrêt restant une action explicite (FR-052) ; aucun environnement d'agent n'est occupé pendant l'attente.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-150, AC-151, AC-152, AC-153.
  * Objectifs produit : GOAL-001, GOAL-003.
  * BRD couverts : BRD_FR-106, BRD_BR-005.
* `FR-105` : L'usine doit classer chaque échec d'une vérification d'intégration continue de l'équipe comme introduit, hérité ou dû à l'environnement selon FR-064, en le comparant au résultat de la même vérification sur la révision d'origine lorsque l'équipe l'expose, et à défaut le classer introduit.
  * Acteur : Usine (système).
  * Déclencheur : Échec d'une vérification de l'équipe sur la demande de fusion.
  * Résultat attendu : Échec introduit renvoyé en correction (FR-067) dans la limite des boucles (FR-032), puis FR-068 ; échec hérité consigné au dossier de preuves sans bloquer (DD-021) ; échec dû à l'environnement traité par FR-106.
  * Décision : DD-028 ; une vérification terminée sans verdict (annulée, expirée, erreur de l'exécuteur) est classée due à l'environnement.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-154, AC-155, AC-156.
  * Objectifs produit : GOAL-003.
  * BRD couverts : BRD_FR-107, BRD_BR-005.
* `FR-106` : Lorsqu'un échec d'une vérification de l'équipe est classé dû à l'environnement, l'usine doit demander à la forge de réexécuter cette vérification, sans consommer de boucle de correction et dans la limite des nouvelles tentatives de NFR-015, puis déclarer le résultat non vérifiable si l'échec persiste.
  * Acteur : Usine (système).
  * Déclencheur : Échec classé dû à l'environnement (FR-105).
  * Résultat attendu : Comportement aligné sur FR-065 ; un résultat non vérifiable empêche la proposition à la validation humaine.
  * Décision : DD-028 ; si la forge ne permet pas la réexécution, le résultat est déclaré non vérifiable immédiatement.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-157.
  * Objectifs produit : GOAL-003.
  * BRD couverts : BRD_FR-107, BRD_BR-005.

#### Fusion et intégrité de la révision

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
  * Décision : DD-028 ; méthode modifiable par projet parmi celles autorisées par le dépôt, commit de fusion par défaut, qui conserve tels quels la révision acceptée et les commits des agents.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-160.
  * Objectifs produit : GOAL-002, GOAL-003.
  * BRD couverts : BRD_FR-088, BRD_BR-013.
* `FR-109` : Là où le projet est en mode fusion par l'usine, lorsque l'acceptation du porteur est enregistrée (EP-017), l'usine doit fusionner la demande de fusion de la livraison dans la branche cible, sous réserve des contrôles de FR-110.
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
  * Décision : DD-028 ; demande de fusion adressée à la forge en exigeant la révision acceptée comme tête de branche, afin qu'un envoi concurrent fasse échouer la fusion (fenêtre résiduelle : RSK-007, NFR-028).
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-162, AC-163.
  * Objectifs produit : GOAL-003.
  * BRD couverts : BRD_FR-108, BRD_BR-002, BRD_BR-013.
* `FR-111` : Lorsque la branche cible a évolué depuis la validation automatisée d'une livraison prête à valider ou acceptée, l'usine doit intégrer cette évolution à la branche dédiée sans intervention humaine sur le code, en résolvant les conflits éventuels par une étape agent.
  * Acteur : Usine (système).
  * Déclencheur : Évolution de la branche cible constatée avant la fusion, dans l'un ou l'autre mode.
  * Résultat attendu : Nouvelle révision intégrant l'évolution, soumise à FR-112 ; un conflit non résolu à la borne des boucles de correction mène à l'échec de l'exécution avec le conflit parmi les constats ouverts (FR-068).
  * Décision : DD-028 ; intégration par fusion de la branche cible dans la branche dédiée, sans réécriture d'historique ; dès que l'évolution est constatée ; une intégration sans conflit ne consomme aucune boucle et chaque intégration ouvre une nouvelle série de boucles.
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
* `FR-113` : Lorsque la révision fusionnable d'une livraison diffère de la révision acceptée par le porteur, ou que sa branche cible diffère de son état lors de la validation automatisée, l'usine doit marquer l'acceptation invalidée, l'inscrire au journal d'audit et faire solliciter une nouvelle décision sur la révision courante (EP-017).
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
  * Décision : DD-028 ; nouvelle tentative sur action du concepteur d'usine ou dès que la cause disparaît.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-168.
  * Objectifs produit : GOAL-001.
  * BRD couverts : BRD_FR-088, BRD_BR-009.

### EP-015 : Mode fusion par l'équipe

* `FR-115` : Là où le projet est en mode fusion par l'équipe, l'usine doit publier sur la demande de fusion un statut de validation humaine en échec tant qu'aucune acceptation du porteur n'est enregistrée pour la révision courante, puis en succès dès qu'elle l'est.
  * Acteur : Usine (système).
  * Déclencheur : Ouverture de la demande de fusion ; enregistrement de l'acceptation (EP-017).
  * Résultat attendu : La protection de branche de l'équipe peut exiger ce statut sans modification de son pipeline (hypothèse A-013) ; le passage en succès reste soumis à FR-116 et FR-117.
  * Décision : BRD_DD-037 ; DD-028 : statut nommé `skwad/validation-humaine` ; publié aussi en mode fusion par l'usine pour bloquer une fusion humaine prématurée, l'audit de FR-118 s'appliquant alors aux deux modes.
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
  * Décision : DD-028 ; la décision du porteur reste sollicitée et est enregistrée avec la mention « après fusion » ; la démonstration reste disponible jusqu'à cette décision.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-174.
  * Objectifs produit : GOAL-003.
  * BRD couverts : BRD_FR-089, BRD_BR-002, BRD_BR-010.
* `FR-119` : Là où le projet est en mode fusion par l'équipe, Skwad doit signaler au concepteur d'usine, à l'activation de la définition et avant chaque passage d'une demande à l'état prête, que la protection de la branche cible n'exige pas le statut de validation humaine.
  * Acteur : Skwad (système).
  * Déclencheur : Activation de la définition ; passage à prête (FR-089).
  * Résultat attendu : L'hypothèse A-013 est vérifiée au lieu d'être supposée ; le signalement nomme le projet, la branche et le statut attendu.
  * Décision : DD-028 ; signalement sans blocage ; si la forge ne permet pas de lire la protection, le signalement indique que la vérification est impossible.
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

* `FR-282` : Lorsque la démonstration d'une livraison dont la demande de validation reste ouverte est détruite à l'échéance de 7 jours, Skwad doit le signaler dans les relances suivantes et permettre au porteur ou à un délégué désigné de redéployer la démonstration de la même révision depuis la page de la livraison.
  * Acteur : Porteur d'intention, délégué désigné.
  * Déclencheur : Destruction de la démonstration à l'échéance (FR-100), puis demande de redéploiement.
  * Résultat attendu : Nouvelle démonstration de la même révision, soumise à FR-094 à FR-100 et à NFR-003, pour une nouvelle durée de 7 jours ; la demande de validation reste ouverte et inchangée.
  * Décision : DD-031.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-427, AC-428.
  * Objectifs produit : GOAL-001, GOAL-003.
  * BRD couverts : BRD_FR-043, BRD_FR-090, BRD_NFR-012.

### EP-016 : Domaines réglementés et signal d'adoption

Statut : rédigé ; arbitrages du sponsor enregistrés dans DD-029.

EP-016 couvre BRD_FR-080, BRD_FR-082, BRD_FR-098 et BRD_FR-099 : déclaration d'un projet comme relevant d'un domaine réglementé et avertissement indiquant que la qualification réglementaire incombe à l'organisation adoptante (BRD_DD-012), puis signal d'adoption facultatif, anonyme, désactivé par défaut, activé par le seul opérateur plateforme après aperçu, limité à trois données et source de mesure de BG-005 et de GOAL-005 (BRD_DD-023, BRD_DD-030).
Il s'appuie sur les projets et les rôles d'EP-001 (FR-148, FR-155, FR-156), le journal d'audit (FR-168 à FR-171), la page de la livraison et la demande de fusion d'EP-013 à EP-015 (FR-087, FR-088), le dossier de preuves d'EP-012 (FR-072) et les décisions d'acceptation d'EP-017 (FR-113, FR-128, FR-144).
La nomenclature logicielle (BRD_FR-081) reste hors du périmètre MVP d'EP-016 ; la restriction des modèles par zone d'hébergement et la qualification des obligations européennes sont retirées du produit (BRD_DD-060) : l'épic n'impose aucune obligation réglementaire au-delà de l'avertissement.

* `FR-267` : Lorsque l'opérateur plateforme crée ou modifie un projet, Skwad doit exiger qu'il indique explicitement si le projet relève d'un domaine réglementé et, le cas échéant, lui permettre de saisir un libellé libre du domaine.
  * Acteur : Opérateur plateforme.
  * Déclencheur : Création ou modification d'un projet (FR-148).
  * Résultat attendu : Le projet porte l'attribut « domaine réglementé » (oui ou non) et un libellé facultatif (par exemple « santé ») ; aucun domaine n'est proposé dans une liste fermée ni exclu (BRD_DD-012). La création est refusée tant qu'aucune réponse n'est donnée ; la déclaration et chacune de ses modifications sont inscrites au journal d'audit (FR-168). La déclaration ne modifie aucun autre comportement de l'usine.
  * Décision : BRD_DD-012 ; DD-029 : réponse explicite obligatoire, sans valeur présélectionnée ; déclaration réservée à l'opérateur plateforme, comme la création du projet (FR-148) ; libellé libre ; aucun autre effet au MVP.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-399, AC-400.
  * Objectifs produit : GOAL-005.
  * BRD couverts : BRD_FR-080 (prérequis : projet « déclaré »), BRD_DD-012.
* `FR-268` : Pendant qu'un projet est déclaré comme relevant d'un domaine réglementé, Skwad doit afficher sur la page de chaque intention de ce projet un avertissement indiquant que la qualification réglementaire incombe à l'organisation adoptante.
  * Acteur : Usine, au bénéfice du porteur d'intention.
  * Déclencheur : Consultation de la page de l'intention (FR-009).
  * Résultat attendu : Avertissement visible en tête de page, accompagné du libellé du domaine s'il existe ; texte fourni par Skwad, non modifiable et non masquable tant que la déclaration est active ; la même indication figure dans la représentation de l'intention fournie par l'API (NFR-023).
  * Décision : DD-029 ; texte fixe fourni par Skwad, libellé du domaine inséré, indication exposée par l'API.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-401, AC-402.
  * Objectifs produit : GOAL-005.
  * BRD couverts : BRD_FR-080.
* `FR-269` : Pendant qu'un projet est déclaré comme relevant d'un domaine réglementé, Skwad doit afficher sur la page de chaque livraison de ce projet un avertissement indiquant que la qualification réglementaire incombe à l'organisation adoptante.
  * Acteur : Usine, au bénéfice du porteur d'intention.
  * Déclencheur : Consultation de la page de la livraison (FR-125).
  * Résultat attendu : Avertissement visible au-dessus des boutons de décision, avec le même texte que FR-268 ; la même indication figure dans la représentation de la livraison fournie par l'API (NFR-023).
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-402, AC-403.
  * Objectifs produit : GOAL-005.
  * BRD couverts : BRD_FR-080.
* `FR-270` : Lorsque l'usine produit le dossier de preuves d'une livraison d'un projet déclaré comme relevant d'un domaine réglementé, l'usine doit y inscrire l'avertissement, le libellé du domaine et la date de la déclaration en vigueur.
  * Acteur : Usine (système).
  * Déclencheur : Production du dossier de preuves (FR-072).
  * Résultat attendu : L'avertissement accompagne le dossier consulté et l'archive téléchargée, y compris lorsqu'elle est transmise hors de Skwad à un responsable sécurité et conformité ; un dossier déjà produit conserve l'avertissement même si la déclaration est retirée ensuite.
  * Décision : DD-029 ; inscription figée au moment de la production du dossier.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-400, AC-404.
  * Objectifs produit : GOAL-005.
  * BRD couverts : BRD_FR-080.
* `FR-271` : Pendant qu'un projet est déclaré comme relevant d'un domaine réglementé, l'usine doit maintenir l'avertissement dans la description de la demande de fusion de chaque livraison de ce projet.
  * Acteur : Usine (système).
  * Déclencheur : Ouverture ou mise à jour de la demande de fusion (FR-087, FR-088).
  * Résultat attendu : Avertissement visible sur GitHub à côté des liens de l'intention et du dossier de preuves ; retiré de la description à sa prochaine mise à jour si la déclaration est retirée.
  * Décision : DD-029 ; extension de l'avertissement à la demande de fusion, qui est la forme de la livraison sur GitHub ; les messages des canaux ne le portent pas au MVP.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-405.
  * Objectifs produit : GOAL-005.
  * BRD couverts : BRD_FR-080.
* `FR-272` : Skwad doit maintenir le signal d'adoption désactivé à l'installation et après toute mise à jour d'une instance où il était désactivé.
  * Acteur : Usine (système).
  * Déclencheur : Installation ou mise à jour de Skwad.
  * Résultat attendu : Aucune donnée d'adoption n'est transmise hors de l'instance tant que l'opérateur plateforme n'a pas activé le signal ; une mise à jour conserve l'état d'activation existant sans jamais activer le signal. Aucune option d'installation ni valeur par défaut ne l'active.
  * Décision : BRD_DD-023 ; DD-029 : conservation de l'état à la mise à jour ; si une version future modifiait le contenu du signal, le signal serait désactivé jusqu'à une nouvelle activation après aperçu.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-406, AC-407.
  * Objectifs produit : GOAL-005.
  * BRD couverts : BRD_FR-082, BRD_CON-002.
* `FR-273` : Skwad doit n'activer le signal d'adoption que sur une confirmation explicite de l'opérateur plateforme donnée depuis l'aperçu du signal, et refuser toute autre demande d'activation.
  * Acteur : Opérateur plateforme.
  * Déclencheur : Confirmation de l'activation sur l'écran d'aperçu, ou par l'API en confirmant l'aperçu obtenu.
  * Résultat attendu : Signal activé, avec l'auteur et l'horodatage inscrits au journal d'audit (FR-168) ; une demande d'un autre rôle est refusée selon la matrice des rôles (FR-156) et inscrite au journal d'audit ; une activation par fichier de configuration ou variable d'environnement n'existe pas. L'activation ne déclenche aucune transmission immédiate.
  * Décision : DD-029 ; activation par l'interface web ou l'API uniquement, liée à l'aperçu.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-408, AC-409.
  * Objectifs produit : GOAL-005.
  * BRD couverts : BRD_FR-082, BRD_FR-098.
* `FR-274` : Lorsque l'opérateur plateforme ouvre l'aperçu du signal d'adoption, Skwad doit afficher le contenu exact du prochain signal, sa destination et sa fréquence, sans rien transmettre hors de l'instance.
  * Acteur : Opérateur plateforme.
  * Déclencheur : Ouverture de l'aperçu depuis l'interface web ou l'API.
  * Résultat attendu : Le corps exact du prochain signal est présenté tel qu'il serait transmis (identifiant anonyme d'instance, version de Skwad, nombre d'intentions validées depuis le début du mois en cours, avec la mention que ce nombre est arrêté à la fin du mois), ainsi que l'adresse du service de réception et la fréquence mensuelle ; l'aperçu est disponible que le signal soit activé ou non.
  * Décision : DD-029 ; affichage de la destination, de la fréquence et de la valeur courante du nombre.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-410, AC-411.
  * Objectifs produit : GOAL-005.
  * BRD couverts : BRD_FR-098.
* `FR-275` : Lorsque l'opérateur plateforme désactive le signal d'adoption, Skwad doit cesser immédiatement toute transmission, y compris les nouvelles tentatives en attente.
  * Acteur : Opérateur plateforme.
  * Déclencheur : Désactivation depuis l'interface web ou l'API.
  * Résultat attendu : Aucune donnée d'adoption transmise après la désactivation ; désactivation inscrite au journal d'audit (FR-168) ; le signal peut être réactivé selon FR-273.
  * Décision : DD-029 ; retrait du consentement possible à tout moment, avec effet immédiat.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-412.
  * Objectifs produit : GOAL-005.
  * BRD couverts : BRD_FR-082.
* `FR-276` : Lorsqu'un mois calendaire se termine pendant que le signal d'adoption est activé, Skwad doit transmettre un signal ne contenant qu'un identifiant anonyme d'instance, la version de Skwad et le nombre d'intentions validées dans le mois écoulé.
  * Acteur : Usine (système).
  * Déclencheur : Fin d'un mois calendaire, en temps universel coordonné.
  * Résultat attendu : Un signal par mois, transmis même si le nombre est nul, dans les 24 h suivant la fin du mois à un instant tiré au hasard ; transport chiffré, sans cookie ni en-tête portant une donnée de l'instance (nom d'hôte, domaine, utilisateur) ; le mois n'est pas transmis, le service de réception l'attribue d'après la date de réception. Le signal passe par le mandataire sortant configuré pour l'instance, le cas échéant.
  * Décision : BRD_DD-023 ; DD-029 : mois en temps universel coordonné, envoi dans les 24 h à un instant aléatoire, signal transmis même à zéro, aucun en-tête identifiant.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-413, AC-414.
  * Objectifs produit : GOAL-005.
  * BRD couverts : BRD_FR-099.
* `FR-277` : Skwad doit générer l'identifiant anonyme d'instance de façon aléatoire, sans le dériver d'aucune donnée de l'instance ni de son organisation.
  * Acteur : Usine (système).
  * Déclencheur : Installation de Skwad.
  * Résultat attendu : Identifiant aléatoire stocké dans l'instance, présenté dans l'aperçu et transmis uniquement si le signal est activé ; il ne contient ni nom d'hôte, ni domaine, ni adresse, ni nom d'équipe ; il est conservé à la désactivation et à la mise à jour. L'opérateur plateforme peut le régénérer, l'action étant inscrite au journal d'audit (FR-168) ; une instance régénérée est comptée comme une nouvelle instance (A-012 du BRD).
  * Décision : DD-029 ; génération à l'installation, conservation, régénération par l'opérateur.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-415, AC-416.
  * Objectifs produit : GOAL-005.
  * BRD couverts : BRD_FR-099.
* `FR-278` : Skwad doit compter comme intentions validées dans le mois les intentions distinctes de l'instance ayant reçu, pendant ce mois, une décision d'acceptation encore valide à la fin du mois.
  * Acteur : Usine (système).
  * Déclencheur : Calcul du signal (FR-276) et de l'aperçu (FR-274).
  * Résultat attendu : Une intention n'est comptée qu'une fois par mois, toutes équipes et tous projets de l'instance confondus ; une acceptation invalidée (FR-113) et non renouvelée avant la fin du mois n'est pas comptée ; la date retenue est celle de l'enregistrement de la décision (FR-144). Le nombre est identique à celui affiché par l'historique local (FR-280).
  * Décision : DD-029 ; définition d'« intention validée » pour le KPI de BG-005.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-417.
  * Objectifs produit : GOAL-005.
  * BRD couverts : BRD_FR-099.
* `FR-279` : Si le service de réception est injoignable ou refuse le signal, alors Skwad doit retenter la transmission au plus pendant 7 jours puis abandonner le signal du mois, sans effet sur le fonctionnement de l'instance.
  * Acteur : Usine (système).
  * Déclencheur : Échec de transmission d'un signal.
  * Résultat attendu : Intentions, exécutions, décisions et interfaces ne sont ni bloquées ni ralenties ; les tentatives sont espacées selon FR-293 ; un signal abandonné n'est jamais reporté ni cumulé dans le signal du mois suivant, qui ne porte que son propre mois ; l'échec et l'abandon figurent dans l'historique local (FR-280) sans alerte bloquante.
  * Décision : DD-029 ; fenêtre de 7 jours, cohérente avec l'attribution du mois d'après la date de réception.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-418.
  * Objectifs produit : GOAL-005.
  * BRD couverts : BRD_FR-099, BRD_CON-002.
* `FR-280` : Skwad doit permettre à l'opérateur plateforme de consulter l'historique des signaux d'adoption, avec pour chacun sa date, son contenu exact et le résultat de sa transmission.
  * Acteur : Opérateur plateforme.
  * Déclencheur : Consultation depuis l'interface web ou l'API.
  * Résultat attendu : L'opérateur vérifie ce qui a été transmis (transmis, échec, abandonné) ; historique conservé 1 an comme le journal d'audit (DD-019) ; les autres rôles n'y ont pas accès.
  * Décision : DD-029 ; historique local de transparence et durée de conservation.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-418, AC-419, AC-420.
  * Objectifs produit : GOAL-005.
  * BRD couverts : BRD_FR-098, BRD_FR-099.
* `FR-293` : Pendant que Skwad retente la transmission d'un signal d'adoption refusé ou non reçu, Skwad doit espacer ses tentatives d'intervalles strictement croissants.
  * Acteur : Usine (système).
  * Déclencheur : Échec de transmission d'un signal (FR-279).
  * Résultat attendu : Un service de réception indisponible n'est pas sollicité à cadence fixe ; les tentatives cessent 7 jours après la première (FR-279) ; échecs et abandon figurent dans l'historique local (FR-280).
  * Décision : DD-029 ; règle promue du champ « Résultat attendu » de FR-279 (DD-031).
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-442.
  * Objectifs produit : GOAL-005.
  * BRD couverts : BRD_FR-099, BRD_CON-002.

### EP-017 : Validation humaine et file des décisions

Statut : rédigé ; arbitrages du sponsor enregistrés dans DD-028.

EP-017 couvre la décision du porteur d'intention ou d'un délégué désigné sur une livraison prête à valider (acceptation, rejet motivé), le traitement fermé de l'absence de réponse et des réponses ambiguës ou non habilitées (BRD_BR-004), la relance et la file des décisions.
La préparation de la livraison, la démonstration, la page de la livraison, la fusion et l'invalidation d'une acceptation lorsque la révision change relèvent d'EP-013 à EP-015, qui consomme les décisions enregistrées ici (BRD_BR-013) ; l'association des comptes GitHub et Slack aux utilisateurs Skwad et le journal d'audit relèvent d'EP-001.
La délégation au cas par cas par le porteur (BRD_FR-093), l'escalade vers un suppléant (BRD_FR-094), les tris de la file par échéance et par risque (BRD_FR-065, BRD_FR-104) et la décision par relecture de la demande de fusion (BRD_FR-119, BRD_FR-120) relèvent de la 1.0 et ne sont pas avancés.

Dans cet épic, la page de la livraison désigne la vue de la livraison prête à valider, accessible depuis la page de l'intention (FR-009), dont le contenu (démonstration, dossier de preuves) est défini par EP-013 à EP-015.

* `FR-121` : Lorsqu'une intention passe à l'état « livraison prête à valider », Skwad doit ouvrir une demande de validation portant sur la révision Git présentée et afficher l'identifiant de cette révision dans le message du canal d'origine (FR-007) et sur la page de la livraison.
  * Acteur : Usine (système), au bénéfice du porteur d'intention.
  * Déclencheur : Livraison prête à valider (EP-013 à EP-015), y compris une nouvelle validation demandée après une mise à jour de la révision (EP-013 à EP-015).
  * Résultat attendu : Demande de validation rattachée à l'intention et à une révision unique, horodatée ; statut de décision « non acceptée » (FR-137) ; demande ajoutée à la file des décisions (FR-141). Une seule demande de validation est ouverte à la fois par intention.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-177.
  * Objectifs produit : GOAL-003.
  * BRD couverts : BRD_FR-045, BRD_BR-002, BRD_BR-013.
* `FR-122` : Lorsqu'une demande de validation est ouverte pour une intention issue de Slack, Skwad doit joindre au message « livraison prête à valider » publié dans le fil d'origine un bouton « Accepter » et un bouton « Rejeter ».
  * Acteur : Porteur d'intention ou délégué désigné.
  * Déclencheur : Ouverture d'une demande de validation (FR-121).
  * Résultat attendu : Un clic sur « Accepter » enregistre l'acceptation de la révision présentée ; un clic sur « Rejeter » ouvre un formulaire de saisie du motif de rejet (catégorie et texte, FR-133). Après l'enregistrement d'une décision, les boutons du message sont remplacés par la décision, son auteur et son horodatage.
  * Décision : DD-028 ; le bouton « Accepter » affiche une confirmation rappelant l'identifiant de la révision avant l'enregistrement.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-178, AC-179.
  * Objectifs produit : GOAL-001, GOAL-003.
  * BRD couverts : BRD_FR-045, BRD_FR-046.
* `FR-123` : Lorsqu'un message publié dans le fil Slack d'origine pendant qu'une demande de validation est ouverte consiste en une commande de décision, Skwad doit l'enregistrer comme décision sur la révision de cette demande.
  * Acteur : Porteur d'intention ou délégué désigné.
  * Déclencheur : Réponse dans le fil d'origine, sans mention de l'application (DD-022).
  * Résultat attendu : Commande d'acceptation : message dont le contenu est exactement « accepter » (casse et espaces ignorés). Commande de rejet : première ligne « rejeter <catégorie> », lignes suivantes formant le texte du motif. Un message modifié après sa publication n'est jamais pris en compte.
  * Décision : DD-028 ; grammaire des commandes ci-dessus, identique pour Slack et GitHub au préfixe près (FR-124).
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-180.
  * Objectifs produit : GOAL-001, GOAL-003.
  * BRD couverts : BRD_FR-045.
* `FR-124` : Lorsqu'un commentaire publié dans l'issue GitHub d'origine pendant qu'une demande de validation est ouverte commence par une commande de décision, Skwad doit l'enregistrer comme décision sur la révision de cette demande.
  * Acteur : Porteur d'intention ou délégué désigné.
  * Déclencheur : Création d'un commentaire dans l'issue d'origine.
  * Résultat attendu : Commande d'acceptation : première ligne « /skwad accepter ». Commande de rejet : première ligne « /skwad rejeter <catégorie> », lignes suivantes formant le texte du motif. Seule la création d'un commentaire est prise en compte : une modification de commentaire, une réaction ou une relecture de la demande de fusion ne vaut pas décision au MVP (BRD_FR-119 et BRD_FR-120 relèvent de la 1.0 ; BRD_BR-004).
  * Décision : DD-028 ; commande dans un commentaire de l'issue, préfixée par le nom de l'application.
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
  * Décision : DD-028 ; aucune interprétation du texte libre par un agent au MVP.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-186, AC-187.
  * Objectifs produit : GOAL-003.
  * BRD couverts : BRD_FR-045, BRD_BR-004.
* `FR-128` : Skwad doit n'enregistrer une décision de validation que si son auteur est le porteur de l'intention ou un délégué désigné pour le projet, identifié par l'association de son compte GitHub ou Slack à un utilisateur Skwad (EP-001) ou par son authentification auprès de l'interface web ou de l'API.
  * Acteur : Utilisateur répondant à une demande de validation.
  * Déclencheur : Toute tentative de décision (bouton, commande, interface web, API).
  * Résultat attendu : Même identification de l'auteur que pour l'enregistrement d'une intention (FR-005) et la réponse à une clarification (FR-039). Contrairement à la clarification, où tout porteur d'intention de l'équipe peut répondre (DD-022), la décision de validation est réservée au porteur de l'intention et aux délégués désignés (BRD_FR-048). Le porteur d'une intention de correction créée automatiquement est celui désigné par FR-077.
  * Décision : DD-017, DD-022 (alignement de l'identification de l'auteur). Auteur résolu selon FR-164 ; auteur non associé traité selon FR-165 (EP-001).
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-188, AC-189, AC-190.
  * Objectifs produit : GOAL-003.
  * BRD couverts : BRD_FR-048, BRD_BR-004, BRD_BR-010.
* `FR-129` : Si l'auteur d'une tentative de décision n'est pas habilité à décider, alors Skwad doit n'enregistrer aucune décision, lui indiquer qu'il n'est pas habilité et inscrire la tentative au journal d'audit.
  * Acteur : Usine (système).
  * Déclencheur : Tentative de décision d'un auteur non associé à un utilisateur Skwad, ou associé à un utilisateur qui n'est ni le porteur ni un délégué désigné.
  * Résultat attendu : Sur Slack, indication visible du seul auteur (message éphémère) ; sur GitHub, réponse dans l'issue ; par l'API, refus explicite. La demande de validation reste ouverte et la livraison « non acceptée ».
  * Décision : DD-028 ; message éphémère sur Slack, pour ne pas encombrer le fil.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-189, AC-190.
  * Objectifs produit : GOAL-003.
  * BRD couverts : BRD_FR-048, BRD_BR-004, BRD_BR-010.
* `FR-130` : Skwad doit tenir pour délégués désignés d'un projet les utilisateurs ayant le rôle porteur d'intention dans ce projet que le concepteur d'usine déclare comme délégués dans la définition de l'usine du projet.
  * Acteur : Concepteur d'usine.
  * Déclencheur : Activation d'une révision de la définition de l'usine du projet (EP-002 et EP-003).
  * Résultat attendu : Les délégués déclarés peuvent décider pour toutes les intentions du projet, avec la même confirmation et la même attribution que le porteur. Un utilisateur déclaré sans le rôle porteur d'intention dans le projet n'est pas habilité. La délégation au cas par cas par le porteur relève de BRD_FR-093 (SHOULD, 1.0).
  * Décision : DD-028 ; désignation par le concepteur d'usine dans la définition de l'usine du projet (DD-015), les utilisateurs étant désignés par leur identifiant Skwad.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-188, AC-191.
  * Objectifs produit : GOAL-001, GOAL-003.
  * BRD couverts : BRD_FR-048.
* `FR-131` : Skwad doit enregistrer chaque décision en la rattachant à la révision présentée par la demande de validation à laquelle elle répond.
  * Acteur : Usine (système).
  * Déclencheur : Enregistrement d'une décision.
  * Résultat attendu : L'acceptation enregistrée vaut pour cette seule révision ; EP-013 à EP-015 la consomme pour la fusion et l'invalide si la révision à intégrer diffère (BRD_BR-013). Une commande textuelle vise la révision de la demande ouverte au moment de la publication du message ; un bouton vise la révision du message qui le porte.
  * Décision : DD-028 ; règle de rattachement des commandes textuelles ci-dessus.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-192.
  * Objectifs produit : GOAL-003.
  * BRD couverts : BRD_FR-045, BRD_BR-013.
* `FR-132` : Si une décision vise une révision qui n'est pas celle de la demande de validation ouverte, ou arrive alors qu'aucune demande de validation n'est ouverte, alors Skwad doit n'enregistrer aucune décision et indiquer à son auteur l'état courant de la livraison.
  * Acteur : Usine (système).
  * Déclencheur : Bouton d'un message antérieur, commande reçue après une décision déjà enregistrée ou pendant la production.
  * Résultat attendu : La réponse désigne, selon le cas, la révision qui attend une décision ou la décision déjà enregistrée avec son auteur et son horodatage. La première décision enregistrée est définitive : une acceptation n'est pas révocable au MVP, le porteur pouvant arrêter l'exécution (FR-052) avant la fusion ; un rejet n'est pas annulable.
  * Décision : DD-028 ; caractère définitif de la décision.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-193, AC-194.
  * Objectifs produit : GOAL-003.
  * BRD couverts : BRD_FR-045, BRD_BR-004, BRD_BR-013.
* `FR-133` : Si un rejet ne comporte pas de motif de rejet complet, composé d'une catégorie de la liste du projet et d'un texte non vide, alors Skwad doit ne pas enregistrer le rejet et demander le motif à son auteur.
  * Acteur : Usine (système).
  * Déclencheur : Formulaire de rejet incomplet (Slack, interface web), commande de rejet sans catégorie connue ou sans texte (Slack, GitHub), appel de l'API sans motif.
  * Résultat attendu : Sur une commande, la réponse liste les catégories du projet ; sur un formulaire, l'envoi est refusé avec le champ manquant désigné. La demande de validation reste ouverte.
  * Décision : DD-028 ; texte libre obligatoire en plus de la catégorie (glossaire du BRD : motif de rejet).
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-195, AC-196.
  * Objectifs produit : GOAL-003, GOAL-006.
  * BRD couverts : BRD_FR-046.
* `FR-134` : Skwad doit proposer comme catégories de motif de rejet celles de la liste déclarée dans la définition de l'usine du projet ou, à défaut, celles de la liste fournie par Skwad.
  * Acteur : Concepteur d'usine.
  * Déclencheur : Saisie d'un rejet.
  * Résultat attendu : Chaque catégorie a un identifiant utilisé dans les commandes et un libellé affiché dans les formulaires ; la liste suit les trois niveaux de la définition (FR-015). Deux rejets ont le même motif lorsqu'ils portent la même catégorie, ce qu'exploite la boucle d'apprentissage (EP-021, BRD_FR-061).
  * Décision : DD-028 ; liste fournie par Skwad : « besoin mal compris » (`besoin-mal-compris`), « comportement incorrect » (`comportement-incorrect`), « résultat incomplet » (`resultat-incomplet`), « hors périmètre » (`hors-perimetre`), « qualité insuffisante » (`qualite-insuffisante`), « autre » (`autre`).
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-197.
  * Objectifs produit : GOAL-003, GOAL-006.
  * BRD couverts : BRD_FR-046.
* `FR-135` : Lorsqu'un rejet est enregistré, l'usine doit démarrer une nouvelle exécution de la même intention dont le contexte transmis aux étapes productrices contient le motif de rejet et la révision rejetée.
  * Acteur : Usine (système).
  * Déclencheur : Rejet enregistré.
  * Résultat attendu : Intention à l'état « rejetée », puis « production démarrée » (FR-006). La nouvelle exécution (FR-046) reprend aux étapes de production, avec la spécification et les scénarios de validation en vigueur ; elle part de la révision rejetée, sur la branche de la livraison (EP-013 à EP-015) ; le motif est aussi transmis aux étapes de revue, sans jamais exposer les scénarios aux agents producteurs (FR-044).
    Elle utilise la révision active de la définition de l'usine et un nouveau budget d'exécution (EP-009 à EP-011). Le nombre de rejets d'une intention n'est pas limité. Le rejet est compté par la mesure du taux de validation au premier essai (EP-018 à EP-020) et transmis à la boucle d'apprentissage (EP-021).
  * Décision : DD-028 ; point de reprise, branche, révision de la définition et absence de limite du nombre de rejets ci-dessus.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-198.
  * Objectifs produit : GOAL-003, GOAL-006.
  * BRD couverts : BRD_FR-046, BRD_BR-002.
* `FR-136` : Lorsqu'une nouvelle exécution démarre après un rejet, l'usine doit lui allouer une nouvelle série de boucles de correction, bornée comme celle de la première exécution.
  * Acteur : Usine (système).
  * Déclencheur : Démarrage de l'exécution consécutive à un rejet (FR-135).
  * Résultat attendu : Borne de la définition de l'usine, 3 par défaut (DD-021) ; les boucles consommées par l'exécution rejetée ne sont pas décomptées, comme pour la reprise d'une exécution en échec (FR-049, DD-024).
  * Décision : DD-021 ; DD-024 par analogie ; DD-028 : nouvelle série de boucles à chaque rejet.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-199.
  * Objectifs produit : GOAL-003, GOAL-004.
  * BRD couverts : BRD_FR-046, BRD_BR-007.
* `FR-137` : Pendant qu'une demande de validation est ouverte sans acceptation enregistrée, Skwad doit présenter la livraison comme « non acceptée », sans jamais convertir l'absence de réponse en acceptation.
  * Acteur : Usine (système).
  * Déclencheur : Absence de réponse à une demande de validation.
  * Résultat attendu : Statut affiché sur la page de la livraison, dans la file des décisions et par l'API, avec la durée d'attente. La demande n'expire pas au MVP : elle reste ouverte jusqu'à une décision, l'arrêt de l'exécution (FR-052) ou son remplacement par une nouvelle demande ouverte à la demande d'EP-013 à EP-015. Une intention en attente de validation ne consomme aucun budget d'IA.
  * Décision : DD-028 ; absence d'expiration, par cohérence avec la clarification (DD-022) ; l'escalade vers un suppléant relève de BRD_FR-094 (SHOULD, 1.0).
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-200, AC-201.
  * Objectifs produit : GOAL-003.
  * BRD couverts : BRD_FR-047, BRD_BR-002, BRD_BR-004.
* `FR-138` : Pendant qu'aucune acceptation n'est enregistrée pour la révision d'une livraison, l'usine doit ne pas fusionner la demande de fusion de cette livraison.
  * Acteur : Usine (système).
  * Déclencheur : Évaluation de la livraison par l'étape de fusion (EP-013 à EP-015).
  * Résultat attendu : Aucune fusion par l'usine sans acceptation enregistrée sur la révision à intégrer. La fusion, le mode fusion par l'équipe et la consignation d'une fusion sans acceptation relèvent d'EP-013 à EP-015.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-200.
  * Objectifs produit : GOAL-003.
  * BRD couverts : BRD_FR-047, BRD_BR-002, BRD_BR-013.
* `FR-139` : Lorsque le délai de relance expire sans qu'une décision soit enregistrée, Skwad doit relancer le porteur et les délégués désignés sur le canal d'origine, puis à chaque nouvelle expiration de ce délai.
  * Acteur : Usine (système).
  * Déclencheur : Expiration du délai de relance (FR-140) depuis l'ouverture de la demande ou depuis la relance précédente.
  * Résultat attendu : Relance mentionnant le porteur et les délégués dans l'issue ou le fil d'origine, rappelant la révision, la durée d'attente et les moyens de décider (boutons sur Slack). Pour une intention soumise depuis le web, la relance est affichée sur la page de l'intention et signalée dans la file des décisions. Une relance ne modifie ni la demande ni le statut « non acceptée » ; elle signale une démonstration expirée et le moyen de la redéployer (FR-282). Ponctualité : NFR-030.
  * Décision : DD-028 ; relance répétée à chaque expiration, sans plafond, adressée aussi aux délégués.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-202, AC-203.
  * Objectifs produit : GOAL-001, GOAL-003.
  * BRD couverts : BRD_FR-090, BRD_BR-004.
* `FR-140` : Skwad doit appliquer le délai de relance déclaré dans la définition de l'usine de l'équipe ou du projet, exprimé en jours ouvrés, et à défaut un délai de 2 jours ouvrés.
  * Acteur : Concepteur d'usine.
  * Déclencheur : Ouverture d'une demande de validation ou relance publiée.
  * Résultat attendu : Délai résolu selon les niveaux de la définition (FR-015) au moment de l'ouverture de la demande. Les jours ouvrés vont du lundi au vendredi, dans le fuseau horaire déclaré pour l'équipe ; les jours fériés ne sont pas pris en compte au MVP.
  * Décision : DD-028 ; défaut de 2 jours ouvrés (valeur de BRD_AC-051) et définition des jours ouvrés ci-dessus.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-204.
  * Objectifs produit : GOAL-001.
  * BRD couverts : BRD_FR-090.
* `FR-141` : Skwad doit présenter à chaque utilisateur, dans l'interface web et par l'API publique, la file des décisions qui l'attendent, triée de la plus ancienne à la plus récente.
  * Acteur : Porteur d'intention, délégué désigné.
  * Déclencheur : Ouverture de la file des décisions.
  * Résultat attendu : La file réunit, pour tous les projets dont l'utilisateur est membre, les demandes de validation des intentions dont il est porteur ou délégué désigné et les clarifications ouvertes (EP-006) des intentions dont il est porteur. L'ancienneté d'une validation part de la première demande de validation de la livraison, conservée lorsqu'EP-013 à EP-015 ouvre une nouvelle demande après une mise à jour de la révision ;
    celle d'une clarification part du passage à l'état « clarification demandée ». Les tris par échéance et par risque relèvent de BRD_FR-065 et BRD_FR-104 (SHOULD, 1.0).
  * Décision : DD-027 (API publique complète, NFR-023) ; DD-028 : clarifications limitées au porteur de l'intention ; règle d'ancienneté ci-dessus.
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
  * Déclencheur : Décision enregistrée, réponse de clarification prise en compte (FR-039), demande remplacée (EP-013 à EP-015), exécution arrêtée ou intention en échec.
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
  * Résultat attendu : Entrées consultables et conservées selon NFR-013 ; le journal d'audit relève d'EP-001. Les messages ambigus (FR-127) et les décisions refusées pour révision périmée ou motif incomplet sont consignés dans l'historique de l'intention.
  * Décision : DD-028 ; périmètre des tentatives inscrites à l'audit ci-dessus.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-190, AC-211.
  * Objectifs produit : GOAL-003.
  * BRD couverts : BRD_FR-048, BRD_BR-010.

### EP-018 : Délai de l'intention à la mise en production

Statut : rédigé ; arbitrages du sponsor enregistrés dans DD-029.

EP-018 à EP-020 couvrent BRD_FR-075 à BRD_FR-079 et BRD_FR-097 : référence de délai de chaque équipe, datation de la mise en production (événement de déploiement de la forge ou, à défaut, fusion, BRD_DD-027), délai médian et sa décomposition, provenance des commits de l'usine, détection et blocage des commits externes, taux de validation au premier essai, budgets et coûts par livraison, page Indicateurs de l'équipe et export des indicateurs.
Il consomme sans les redéfinir les horodatages des intentions (EP-004, EP-006), des exécutions (EP-007, EP-008), de la livraison et de la fusion (EP-013 à EP-015), les décisions (EP-017, FR-121 à FR-146), la qualification des coûts (EP-009 à EP-011, BRD_FR-051, BRD_FR-111), l'identité Git et le journal d'audit (EP-001, FR-161, FR-168 à FR-171) ;
les tableaux de bord (BRD_FR-052, BRD_FR-053), la comparaison par version de processus (BRD_FR-063) et le taux de réussite automatisée au premier passage (BRD_FR-131) relèvent de la 1.0.

#### Référence de délai

* `FR-240` : Lorsque le responsable d'équipe enregistre la référence de délai de son équipe en indiquant sa valeur médiane en heures, sa période de mesure, sa méthode et le nombre d'intentions mesurées, Skwad doit l'enregistrer et l'afficher sur la page Indicateurs de l'équipe.
  * Acteur : Responsable d'équipe.
  * Déclencheur : Saisie depuis la page Indicateurs de l'équipe ou par l'API publique (NFR-023).
  * Résultat attendu : Référence affichée avec sa valeur, les dates de début et de fin de sa période, sa méthode, son effectif, la date d'adoption de l'équipe, son auteur et sa date d'enregistrement ; elle sert au calcul de l'écart (FR-247). L'action est réservée au responsable d'équipe de l'équipe (matrice des rôles, FR-156) et inscrite au journal d'audit (FR-168).
    Une saisie sans valeur strictement positive, sans période, sans méthode ou sans effectif est refusée en désignant le champ manquant.
  * Décision : DD-029 ; la date d'adoption proposée par défaut est celle de la première intention enregistrée de l'équipe, modifiable à la saisie ; la période attendue couvre les 90 jours qui la précèdent (BG-001) ; une autre période est acceptée et affichée avec la mention « période différente de la méthode BG-001 ». La méthode comprend l'événement de fin retenu (déploiement ou fusion) et un texte libre décrivant la source (outil de suivi, historique Git) ;
    la valeur s'exprime en heures calendaires, comme le délai calculé par Skwad.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-359, AC-360, AC-361.
  * Objectifs produit : GOAL-001.
  * BRD couverts : BRD_FR-075.
* `FR-241` : Pendant qu'aucune référence de délai n'est enregistrée pour une équipe, Skwad doit afficher la mention « référence manquante » à la place de l'écart sur la page Indicateurs de l'équipe et le signaler au responsable d'équipe.
  * Acteur : Usine (système), au bénéfice du responsable d'équipe.
  * Déclencheur : Enregistrement de la première intention de l'équipe ; consultation de la page Indicateurs.
  * Résultat attendu : Le délai médian reste calculé et affiché sans écart ; le responsable d'équipe est signalé à l'enregistrement de la première intention de l'équipe ; la mention subsiste jusqu'à l'enregistrement d'une référence. L'export (FR-266) indique l'absence de référence, ce qui permet de suivre GOAL-001.
  * Décision : DD-029 ; référence attendue avant la première intention de l'équipe et, pour les équipes pilotes, au plus tard le 2027-01-25, veille du début de la fenêtre de GOAL-001 (DD-020).
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-362.
  * Objectifs produit : GOAL-001.
  * BRD couverts : BRD_FR-075.
* `FR-242` : Lorsque le responsable d'équipe remplace la référence de délai, Skwad doit conserver la version précédente, exiger un motif et calculer l'écart de chaque période avec la version en vigueur à la fin de cette période.
  * Acteur : Responsable d'équipe.
  * Déclencheur : Nouvelle saisie de la référence alors qu'une référence existe.
  * Résultat attendu : Historique des versions affiché sur la page Indicateurs (valeur, période, méthode, auteur, date, motif) ; remplacement inscrit au journal d'audit ; aucune version n'est supprimée. Un remplacement sans motif est refusé.
  * Décision : DD-029 ; remplacement permis à tout moment, l'historique et le motif rendant visible toute révision opportuniste de la référence.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-363.
  * Objectifs produit : GOAL-001.
  * BRD couverts : BRD_FR-075, BRD_BR-010.

#### Datation de la mise en production

* `FR-243` : Skwad doit permettre au concepteur d'usine de déclarer, par projet dans la définition de l'usine, l'environnement de déploiement de production signalé par la forge pour le dépôt du projet.
  * Acteur : Concepteur d'usine.
  * Déclencheur : Écriture de la déclaration dans le dépôt d'usine (DD-015, DD-016).
  * Résultat attendu : Nom d'un environnement de déploiement GitHub du dépôt (par exemple « production ») retenu pour dater la mise en production (FR-244) ; sans déclaration, l'approximation par la fusion s'applique (FR-245). La page du projet indique l'événement de mise en production retenu. Aucune modification du pipeline de l'équipe n'est exigée (BRD_NFR-016) : l'usine lit les déploiements que ce pipeline signale déjà à la forge.
  * Décision : BRD_DD-027 ; DD-029 : seuls les déploiements GitHub (événements d'état de déploiement) sont lus au MVP, les webhooks génériques étant hors MVP (DD-027) ; un environnement déclaré inexistant dans le dépôt est signalé à l'activation de la définition sans la bloquer.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-364.
  * Objectifs produit : GOAL-001.
  * BRD couverts : BRD_FR-076, BRD_NFR-016.
* `FR-244` : Lorsque la forge signale le succès d'un déploiement vers l'environnement de production déclaré d'une révision qui contient la révision fusionnée d'une livraison acceptée, l'usine doit dater par cet événement la mise en production de la livraison et passer l'intention à l'état « mise en production ».
  * Acteur : Usine (système).
  * Déclencheur : Événement de déploiement réussi reçu de la forge.
  * Résultat attendu : Date de mise en production égale à l'horodatage du premier déploiement réussi dont la révision est la révision fusionnée ou l'une de ses descendantes sur la branche cible ; changement d'état publié sur le canal d'origine (FR-006) ; la page de l'intention indique l'événement retenu. Les déploiements vers un autre environnement, en échec ou d'une révision qui ne contient pas la révision fusionnée sont ignorés.
  * Décision : BRD_DD-027.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-365, AC-366.
  * Objectifs produit : GOAL-001.
  * BRD couverts : BRD_FR-076, BRD_NFR-016.
* `FR-245` : Là où aucun environnement de production n'est déclaré pour le projet, lorsque la demande de fusion d'une livraison acceptée est fusionnée, l'usine doit dater la mise en production par cette fusion, passer l'intention à l'état « mise en production » et afficher sur la page de l'intention la mention « approximation par la fusion ».
  * Acteur : Usine (système).
  * Déclencheur : Fusion par l'usine (FR-109) ou par l'équipe (FR-120).
  * Résultat attendu : Date de mise en production égale à l'horodatage de la fusion ; changement d'état publié sur le canal d'origine (FR-006) ; le délai de cette intention porte la mention dans les indicateurs (FR-247).
  * Décision : BRD_DD-027.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-367, AC-370.
  * Objectifs produit : GOAL-001.
  * BRD couverts : BRD_FR-076.
* `FR-246` : Si aucun déploiement réussi vers l'environnement de production déclaré ne contient la révision fusionnée d'une livraison 14 jours après sa fusion, alors l'usine doit dater sa mise en production par la fusion avec la mention « approximation par la fusion (déploiement non observé) », passer l'intention à l'état « mise en production » et le signaler au concepteur d'usine et au responsable d'équipe.
  * Acteur : Usine (système).
  * Déclencheur : Expiration du délai d'observation du déploiement.
  * Résultat attendu : Pendant l'attente, la page de l'intention affiche « fusionnée, déploiement attendu » et l'intention n'entre dans aucune médiane ; le signalement nomme le projet, l'environnement déclaré et la révision fusionnée, ce qui révèle une déclaration erronée ou un pipeline qui ne signale pas ses déploiements. Un déploiement observé ensuite ne modifie plus la date.
  * Décision : DD-029 ; délai de 14 jours, modifiable par projet dans la définition de l'usine.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-368.
  * Objectifs produit : GOAL-001.
  * BRD couverts : BRD_FR-076, BRD_BR-009.

#### Délai intention → mise en production

* `FR-247` : Skwad doit calculer, par équipe et par période, le délai médian entre la soumission et la mise en production des intentions mises en production pendant la période, ainsi que son écart relatif à la référence de l'équipe, en affichant l'effectif et le nombre de délais datés par la fusion.
  * Acteur : Usine (système), au bénéfice du responsable d'équipe.
  * Déclencheur : Mise en production datée (FR-244 à FR-246) ; consultation de la page Indicateurs.
  * Résultat attendu : Délai de chaque intention mesuré selon FR-288 ; médiane arrondie à l'heure ; écart égal à (médiane − référence) / référence, arrondi au pour cent, et rappel de la cible de −50 % (BG-001). La mention « approximation par la fusion » et le nombre de délais concernés apparaissent dès qu'un délai de la population est daté par la fusion ;
    la mention « effectif insuffisant » apparaît sous 10 intentions (BG-001, BRD_DD-039).
  * Décision : BRD_DD-027, BRD_DD-039 ; DD-029 : horodatage de la demande source défini par FR-288 ; une intention est rattachée à la période qui contient sa date de mise en production.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-369, AC-370, AC-371.
  * Objectifs produit : GOAL-001.
  * BRD couverts : BRD_FR-076.
* `FR-248` : Skwad doit exclure du délai médian principal les intentions de correction créées automatiquement (FR-076) et les livraisons fusionnées sans acceptation (FR-118), et afficher leur nombre à côté de l'indicateur.
  * Acteur : Usine (système).
  * Déclencheur : Calcul du délai médian (FR-247).
  * Résultat attendu : Le délai mesure le besoin exprimé par un humain et livré après validation (BG-001 : « changements validés ») ; les intentions exclues restent consultables dans le détail de l'indicateur (FR-265).
  * Décision : DD-029 ; une intention issue d'une relance (FR-012) part de sa propre soumission, le lien vers l'intention précédente restant affiché.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-372.
  * Objectifs produit : GOAL-001.
  * BRD couverts : BRD_FR-076, BRD_BR-002.
* `FR-249` : Là où une intention est traitée par des processus enchaînés, Skwad doit mesurer son délai principal de la soumission de l'intention d'origine à la mise en production du dernier changement de code qui en découle, et un délai secondaire pour chaque élément de suivi, de son étiquetage à sa mise en production.
  * Acteur : Usine (système).
  * Déclencheur : Mise en production d'un changement de code issu d'un élément de suivi.
  * Résultat attendu : Seul le délai principal entre dans la médiane de FR-247 ; les délais secondaires sont présentés à part, par élément de suivi.
  * Décision : DD-012 ; DD-029 : L'intention d'origine entre dans la médiane principale lorsque tous ses éléments de suivi sont mis en production ou clos sans changement ; exigence livrée avec les processus enchaînés (BRD_FR-114 à BRD_FR-120, BRD_FR-142).
  * Priorité : SHOULD (1.0).
  * Critères d'acceptation : AC-373.
  * Objectifs produit : GOAL-001.
  * BRD couverts : BRD_FR-076, BRD_OQ-027.
* `FR-250` : Skwad doit calculer, par équipe et par période, pour les intentions dont le délai entre dans la médiane de FR-247, la durée médiane passée dans chaque phase du délai.
  * Acteur : Usine (système), au bénéfice du responsable d'équipe et du concepteur d'usine.
  * Déclencheur : Calcul du délai médian (FR-247).
  * Résultat attendu : Phases : clarification (EP-006) ; attente en file (FR-053, FR-054) ; attente d'un compte d'IA (FR-185) ; suspension (budget, secret, commit externe) ; production et validation automatisée ; attente de l'intégration continue de l'équipe (FR-102) ; attente de décision humaine, cumulée sur toutes les demandes de validation (FR-121, FR-137) ; de l'acceptation à la fusion ; de la fusion à la mise en production.
    Pour chaque intention, la somme de ses phases égale son délai. Rend visibles la part due aux porteurs (RSK-009, hypothèse A-011 du BRD) et aux quotas des fournisseurs (RSK-003).
  * Décision : DD-029 ; indicateur de suivi sans cible, livré au MVP pour tester A-011 et alimenter les mitigations de RSK-003 et RSK-009.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-374.
  * Objectifs produit : GOAL-001.
  * BRD couverts : BRD_FR-076.
* `FR-251` : Skwad doit calculer, par équipe et par période, pour les livraisons mises en production pendant la période, le nombre moyen et le nombre maximal de demandes de validation par livraison, ainsi que le nombre d'acceptations invalidées (FR-113).
  * Acteur : Usine (système), au bénéfice du responsable d'équipe et du concepteur d'usine.
  * Déclencheur : Calcul des indicateurs de la période.
  * Résultat attendu : Mesure du risque R-021 du BRD (nouvelles validations répétées sur les dépôts actifs), suivi exigé dès le MVP par BRD_RES-007 ; données de réexamen de BRD_OQ-028 au 2027-02-26.
  * Décision : DD-029 ; indicateur de suivi sans cible.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-375.
  * Objectifs produit : GOAL-001, GOAL-003.
  * BRD couverts : BRD_FR-076, BRD_BR-013.

### EP-019 : Provenance et commits externes

* `FR-252` : Lorsque l'usine pousse un commit sur une branche dédiée, l'usine doit inscrire au registre de provenance l'identifiant de ce commit avec l'exécution, l'étape et l'agent qui l'ont produit.
  * Acteur : Usine (système).
  * Déclencheur : Poussée d'un commit par l'usine (FR-062, FR-087), y compris un commit de fusion de la branche cible (FR-111).
  * Résultat attendu : Entrée comprenant l'identifiant du commit, l'exécution, l'étape, l'agent déclaré pour l'étape dans la définition de l'usine, le modèle et l'environnement d'exécution d'agents (FR-189) et l'horodatage de la poussée ; registre ni modifiable ni supprimable par l'interface web ou l'API ; il précise l'attribution de chaque écriture exigée par FR-062.
  * Décision : DD-029 ; les commits portent l'identité de commit réservée à l'usine (FR-162) et, à titre informatif dans la forge, des lignes de métadonnées « Skwad-Execution », « Skwad-Etape » et « Skwad-Agent » dans leur message ; seul le registre fait foi, ces lignes et cette identité pouvant être recopiées par un tiers.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-376.
  * Objectifs produit : GOAL-002.
  * BRD couverts : BRD_FR-077, BRD_BR-001.
* `FR-253` : Skwad doit afficher, pour chaque commit d'une livraison, l'exécution, l'étape et l'agent inscrits au registre de provenance, ou la mention « commit externe » si le commit n'y figure pas.
  * Acteur : Membres de l'équipe du projet.
  * Déclencheur : Consultation de la page de la livraison, y compris après acceptation ou fusion, ou de l'API publique.
  * Résultat attendu : Chaque changement livré est rattaché à son exécution, son étape et son agent, avec un lien vers la page de l'exécution (FR-048).
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-377.
  * Objectifs produit : GOAL-002.
  * BRD couverts : BRD_FR-077.
* `FR-254` : L'usine doit tenir pour commit externe tout commit de la plage d'une livraison absent du registre de provenance, quelles que soient les adresses d'auteur et de committer de ce commit.
  * Acteur : Usine (système).
  * Déclencheur : Chaque poussée signalée par la forge sur la branche dédiée ; contrôle systématique avant l'ouverture d'une demande de validation (FR-121) et avant toute fusion par l'usine (FR-110).
  * Résultat attendu : Plage d'une livraison : commits accessibles depuis la tête de la branche dédiée et non accessibles depuis la branche cible. Un commit portant l'adresse réservée à l'usine sans figurer au registre est externe (RSK-012) ; les commits de la branche cible intégrés par FR-111 sont hors de la plage et le commit de fusion de l'usine figure au registre ;
    un commit produit par une fonction de la forge (mise à jour de branche, suggestion appliquée, édition en ligne) ou par un outil tiers est externe. Le contrôle préalable garantit la détection même si un événement de la forge est perdu.
  * Décision : DD-029 ; détection par le registre, jamais par l'adresse ou la signature du commit.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-378, AC-379, AC-382.
  * Objectifs produit : GOAL-002.
  * BRD couverts : BRD_FR-097, BRD_BR-001.
* `FR-255` : Si la plage d'une livraison contient un commit externe, alors l'usine doit bloquer sa proposition à la validation humaine et désigner ce commit sur la page de la livraison.
  * Acteur : Usine (système).
  * Déclencheur : Commit externe détecté (FR-254).
  * Résultat attendu : Aucune demande de validation n'est ouverte ; une demande ouverte est retirée de la file des décisions (FR-143) et une acceptation déjà enregistrée est invalidée (FR-113) ; la demande de fusion repasse en brouillon (FR-090) et le statut de validation humaine en échec (FR-115, FR-116).
    Le commit est désigné par son identifiant, ses adresses d'auteur et de committer, le compte GitHub qui l'a poussé lorsqu'il est connu (FR-164) et l'utilisateur dont l'identité Git contient l'adresse d'auteur (FR-161) ou la mention « auteur non associé », cette attribution restant informative comme dans FR-167. Le porteur et les concepteurs d'usine de l'équipe sont signalés ; le blocage est inscrit au journal d'audit comme décision automatique (FR-169).
    La règle vaut pour toute branche de livraison : de code au MVP, de livrable documentaire avec les processus enchaînés (1.0).
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-380, AC-381, AC-382.
  * Objectifs produit : GOAL-002.
  * BRD couverts : BRD_FR-097, BRD_BR-001, BRD_BR-002.
* `FR-256` : Lorsqu'un commit externe est détecté sur la branche dédiée d'une exécution en cours, l'usine doit suspendre l'exécution avant toute nouvelle requête vers un modèle et toute nouvelle poussée, en nommant le commit en cause.
  * Acteur : Usine (système).
  * Déclencheur : Commit externe détecté pendant la production ou la validation automatisée.
  * Résultat attendu : Exécution « suspendue » avec le motif « commit externe » ; environnement libéré (FR-060) ; aucun agent ne poursuit son travail sur une base contenant du code non produit par l'usine (BRD_BR-001). La levée de la suspension passe par FR-257 ; l'arrêt reste possible (FR-052).
  * Décision : DD-029 ; étend aux commits externes le statut « suspendue » de FR-058.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-383.
  * Objectifs produit : GOAL-002, GOAL-004.
  * BRD couverts : BRD_FR-097, BRD_BR-001.
* `FR-257` : Lorsqu'un concepteur d'usine ou un opérateur plateforme de l'équipe demande la restauration d'une branche dédiée bloquée par un commit externe, l'usine doit replacer la tête de cette branche sur la dernière révision inscrite au registre de provenance, puis soumettre cette révision au cycle complet de vérification (FR-112).
  * Acteur : Concepteur d'usine, opérateur plateforme.
  * Déclencheur : Demande de restauration depuis la page de la livraison ou l'API, avec motif.
  * Résultat attendu : Les commits retirés restent désignés dans l'historique de l'intention ; la restauration et son motif sont inscrits au journal d'audit ; une exécution suspendue par FR-256 reprend (FR-049). Le remplacement de la tête n'a lieu que si la branche n'a pas changé depuis la demande ; si la forge le refuse, le refus est affiché et l'arrêt (FR-052) reste possible.
  * Décision : DD-029 ; réécriture limitée à la branche dédiée, seule exception à l'absence de réécriture d'historique de FR-111.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-384.
  * Objectifs produit : GOAL-002.
  * BRD couverts : BRD_FR-097, BRD_BR-001, BRD_BR-010.
* `FR-258` : Skwad doit calculer, par équipe et par période, la part des lignes livrées dont la provenance est un agent, sur les livraisons fusionnées pendant la période.
  * Acteur : Usine (système).
  * Déclencheur : Fusion d'une livraison (FR-109, FR-120, FR-118).
  * Résultat attendu : Lignes livrées comptées selon FR-289 ; part égale aux lignes des commits inscrits au registre divisées par toutes les lignes livrées. Les livraisons sous 100 % sont listées avec leurs commits externes ; par construction, seule une fusion faite par l'équipe hors du contrôle de l'usine peut en produire (FR-118).
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-385.
  * Objectifs produit : GOAL-002.
  * BRD couverts : BRD_FR-077, BRD_BR-001.
* `FR-259` : Skwad doit compter, par équipe et par période, les commits externes détectés et les livraisons proposées à la validation humaine dont la révision présentée contenait un commit externe.
  * Acteur : Usine (système).
  * Déclencheur : Détection d'un commit externe ; ouverture d'une demande de validation.
  * Résultat attendu : Le second compte, de cible nulle (GOAL-002), vérifie a posteriori le blocage de FR-255 ; toute valeur non nulle est affichée comme anomalie avec les livraisons concernées.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-386.
  * Objectifs produit : GOAL-002.
  * BRD couverts : BRD_FR-097.

### EP-020 : Indicateurs de l'équipe

#### Validation au premier essai

* `FR-260` : Skwad doit calculer, par équipe et par période, le taux de validation au premier essai, égal à la part des livraisons ayant reçu leur première décision pendant la période pour lesquelles aucun rejet n'est enregistré.
  * Acteur : Usine (système), au bénéfice du responsable d'équipe.
  * Déclencheur : Enregistrement d'une décision (FR-131) ; consultation de la page Indicateurs.
  * Résultat attendu : Une livraison, c'est-à-dire l'ensemble des révisions présentées pour une intention, est comptée une seule fois quel que soit le nombre de ses décisions ; un rejet (FR-135) en fait une livraison non validée au premier essai ; une acceptation invalidée (FR-113) suivie d'une nouvelle acceptation n'est pas un renvoi à l'usine. La population est définie par FR-290 et la mention « effectif insuffisant » par FR-291 (BG-003).
    La ventilation par version de processus relève de BRD_FR-063 et le taux de réussite automatisée au premier passage de BRD_FR-131 (1.0).
  * Décision : DD-029 ; rattachement à la période de la première décision, qui rend le taux stable d'un relevé à l'autre sauf rejet ultérieur.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-387, AC-388, AC-389.
  * Objectifs produit : GOAL-003, GOAL-006.
  * BRD couverts : BRD_FR-078.

#### Budgets et coûts

* `FR-261` : Skwad doit calculer, par équipe et par période, la part des exécutions ayant pris fin pendant la période qui n'ont atteint aucun budget d'IA applicable.
  * Acteur : Usine (système), au bénéfice du responsable d'équipe et de l'opérateur plateforme.
  * Déclencheur : Fin d'une exécution (terminée, arrêtée ou en échec).
  * Résultat attendu : Une exécution suspendue pour un budget atteint, d'étape (FR-085), d'exécution, de projet ou d'équipe (EP-009 à EP-011), n'est pas restée dans son budget, même reprise ensuite ; les exécutions concernées sont listées avec le budget atteint.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-390.
  * Objectifs produit : GOAL-004.
  * BRD couverts : BRD_FR-079.
* `FR-262` : Skwad doit calculer, par équipe et par période, la part des livraisons mises en production pendant la période dont le coût est entièrement mesuré, sans jamais tenir un coût estimé pour un coût mesuré.
  * Acteur : Usine (système), au bénéfice du responsable d'équipe et de l'opérateur plateforme.
  * Déclencheur : Mise en production datée d'une livraison.
  * Résultat attendu : Coût d'une livraison établi selon FR-292 et qualifié « mesuré », « estimé » ou « non mesuré » selon EP-009 à EP-011 (BRD_FR-051, BRD_FR-111). La part est aussi calculée sur les seules livraisons dont toutes les étapes agent ont utilisé un environnement d'exécution d'agents qui rapporte le coût, population visée par la cible de 100 % (BRD_DD-044) ; les livraisons au coût estimé ou non mesuré sont listées.
  * Décision : BRD_DD-044.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-391, AC-392.
  * Objectifs produit : GOAL-004.
  * BRD couverts : BRD_FR-079.
* `FR-263` : Skwad doit afficher, par équipe et par période, le coût d'IA total et le coût médian par livraison des livraisons mises en production pendant la période, en indiquant la part du coût total qui est estimée.
  * Acteur : Usine (système), au bénéfice du responsable d'équipe et de l'opérateur plateforme.
  * Déclencheur : Consultation de la page Indicateurs.
  * Résultat attendu : Coûts exprimés dans la devise du barème de l'équipe (EP-009 à EP-011) ; une livraison au coût non mesuré est exclue de la médiane et comptée à part.
  * Décision : DD-029 ; indicateur de suivi de GOAL-004 sans cible au MVP ; il prépare la comparaison du coût moyen par livraison de BRD_FR-063 (1.0).
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-393.
  * Objectifs produit : GOAL-004.
  * BRD couverts : BRD_FR-079, BRD_FR-051.

#### Page Indicateurs et export

* `FR-264` : Skwad doit présenter aux membres d'une équipe une page Indicateurs de l'équipe réunissant, pour la période choisie, les indicateurs de FR-247 à FR-263 avec leur effectif, leur référence ou leur cible et leurs mentions.
  * Acteur : Membres de l'équipe (tous rôles), opérateur plateforme.
  * Déclencheur : Ouverture de la page depuis l'interface web ou appel de l'API publique (NFR-023).
  * Résultat attendu : Périodes proposées : mois calendaire (par défaut le mois en cours), semaine, ou dates de début et de fin incluses, dans le fuseau horaire de l'équipe (FR-140) ; filtre facultatif par projet ; la référence de délai et son historique (FR-240, FR-242) figurent sur la page. Accès selon la matrice des rôles, refusé aux utilisateurs sans rôle dans l'équipe (NFR-033).
  * Décision : DD-020 (fenêtre de GOAL-001 choisie comme période libre).
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-394, AC-395.
  * Objectifs produit : GOAL-001, GOAL-002, GOAL-003, GOAL-004.
  * BRD couverts : BRD_FR-075, BRD_FR-076, BRD_FR-078, BRD_FR-079.
* `FR-265` : Lorsqu'un membre de l'équipe sélectionne un indicateur de la page Indicateurs, Skwad doit lister les livraisons qui en composent la valeur, avec pour chacune la mesure retenue, ses mentions et le lien de la page de l'intention.
  * Acteur : Membres de l'équipe.
  * Déclencheur : Sélection d'un indicateur.
  * Résultat attendu : Chaque valeur est vérifiable livraison par livraison, y compris les intentions exclues (FR-248) et la source de la date de mise en production (déploiement, fusion, déploiement non observé).
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-396.
  * Objectifs produit : GOAL-001, GOAL-002, GOAL-003, GOAL-004.
  * BRD couverts : BRD_FR-076, BRD_FR-078, BRD_FR-079.
* `FR-266` : Lorsque le responsable d'équipe ou l'opérateur plateforme demande l'export des indicateurs, Skwad doit produire un fichier au format JSON Lines contenant, pour les équipes et la période demandées, les valeurs des indicateurs et les mesures de chaque livraison, sans texte libre ni donnée personnelle.
  * Acteur : Responsable d'équipe (son équipe), opérateur plateforme (toutes les équipes de l'instance).
  * Déclencheur : Demande d'export depuis la page Indicateurs ou l'API.
  * Résultat attendu : Une ligne par indicateur, équipe et période (valeur, effectif, référence ou cible, mentions) et une ligne par livraison (identifiant interne de l'intention, projet, horodatages de soumission, de décisions, de fusion et de mise en production, source de la date, durées par phase, nombre de demandes de validation, part des lignes livrées par des agents, coût et sa qualification) ;
    aucune description d'intention, aucun motif de rejet, aucun nom ni adresse d'utilisateur ; l'export est inscrit au journal d'audit. Il permet aux instances pilotes de communiquer leurs indicateurs au mainteneur (BRD_DD-043).
  * Décision : DD-029 ; format JSON Lines, comme l'export du journal d'audit (FR-171), en anticipant BRD_NFR-017 (1.0).
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-397, AC-398.
  * Objectifs produit : GOAL-001, GOAL-002, GOAL-003, GOAL-004.
  * BRD couverts : BRD_FR-078, BRD_NFR-017.
* `FR-288` : Skwad doit mesurer le délai d'une intention en heures calendaires, de l'horodatage de sa demande source à sa date de mise en production, clarification et attentes comprises.
  * Acteur : Usine (système), au bénéfice du responsable d'équipe.
  * Déclencheur : Mise en production datée d'une intention (FR-244 à FR-246).
  * Résultat attendu : Le délai mesure le temps vécu par le porteur, sans déduire nuits, jours non ouvrés, clarification ni attentes (file, compte d'IA, suspension, décision humaine), dont la répartition relève de FR-250 ; il alimente la médiane de FR-247.
  * Décision : BRD_DD-027 ; DD-029 : horodatage de la demande source : application du libellé de déclenchement ou création de l'issue qui le porte (FR-164), publication du message Slack, envoi du formulaire web ; règle promue du champ « Résultat attendu » de FR-247 (DD-031).
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-436, AC-437.
  * Objectifs produit : GOAL-001.
  * BRD couverts : BRD_FR-076.
* `FR-289` : Skwad doit compter comme lignes livrées d'une livraison les lignes ajoutées ou modifiées par les commits de sa plage au moment de la fusion, un commit de fusion n'étant compté que pour les lignes absentes de tous ses parents.
  * Acteur : Usine (système).
  * Déclencheur : Fusion d'une livraison (FR-109, FR-120, FR-118).
  * Résultat attendu : Le code de la branche cible apporté par un commit de fusion (FR-111) n'est pas compté comme livré, ce qui empêche une intégration de la branche cible de fausser la part des lignes livrées par des agents (FR-258) ; seules les lignes de résolution de conflit d'un tel commit sont comptées.
  * Décision : DD-031 (règle promue du champ « Résultat attendu » de FR-258).
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-438.
  * Objectifs produit : GOAL-002.
  * BRD couverts : BRD_FR-077, BRD_BR-001.
* `FR-290` : Skwad doit compter dans le taux de validation au premier essai les livraisons dont la première décision est enregistrée avec la mention « après fusion » (FR-118) et les livraisons des intentions de correction créées automatiquement (FR-076).
  * Acteur : Usine (système), au bénéfice du responsable d'équipe.
  * Déclencheur : Calcul du taux de validation au premier essai (FR-260).
  * Résultat attendu : Le taux porte sur toutes les livraisons soumises au jugement humain ; contrairement au délai médian (FR-248), aucune catégorie n'en est exclue.
  * Décision : DD-029 ; règle promue du champ « Résultat attendu » de FR-260 (DD-031).
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-439.
  * Objectifs produit : GOAL-003, GOAL-006.
  * BRD couverts : BRD_FR-078.
* `FR-291` : Si moins de 10 livraisons composent le taux de validation au premier essai d'une période, alors Skwad doit afficher la mention « effectif insuffisant » à côté du taux et de son effectif.
  * Acteur : Usine (système), au bénéfice du responsable d'équipe.
  * Déclencheur : Consultation de la page Indicateurs (FR-264).
  * Résultat attendu : Un taux calculé sur peu de livraisons n'est pas lu comme atteinte ou manquement de la cible de BG-003 ; le taux reste affiché.
  * Décision : DD-029 ; seuil de 10 livraisons aligné sur celui du délai médian (FR-247, BRD_DD-039) ; règle promue du champ « Résultat attendu » de FR-260 (DD-031).
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-440.
  * Objectifs produit : GOAL-003, GOAL-006.
  * BRD couverts : BRD_FR-078.
* `FR-292` : Skwad doit tenir pour coût d'une livraison le coût de toutes les exécutions et des étapes de clarification et de dérivation (FR-294) de son intention, y compris celles dont la livraison a été rejetée, et ne la compter au coût entièrement mesuré que si chacun de ces coûts est mesuré.
  * Acteur : Usine (système), au bénéfice du responsable d'équipe et de l'opérateur plateforme.
  * Déclencheur : Calcul de la part des livraisons au coût entièrement mesuré (FR-262) ou du coût par livraison (FR-263).
  * Résultat attendu : Le coût d'une livraison inclut les productions rejetées qui ont précédé son acceptation (FR-135) ; une étape au coût estimé ou non mesuré, même dans une exécution rejetée, qualifie la livraison « estimé » ou « incomplet » (FR-199).
  * Décision : BRD_DD-044 ; règle promue du champ « Résultat attendu » de FR-262 (DD-031).
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-441.
  * Objectifs produit : GOAL-004.
  * BRD couverts : BRD_FR-079.

### EP-021 : Boucle d'apprentissage

Statut : rédigé ; arbitrages du sponsor enregistrés dans DD-029.

EP-021 couvre BRD_FR-059, BRD_FR-061 et BRD_FR-062 : enregistrement des données d'apprentissage par livraison et par version de processus, déclenchement et conduite d'une analyse d'amélioration, contenu de la proposition, sa soumission sous forme de demande de fusion dans le dépôt d'usine (FR-026), son application comme nouvelle version après approbation d'un concepteur d'usine (FR-019, FR-020, FR-166) et son retour arrière, ainsi que le suivi de l'effet et de GOAL-006.
Il complète ce qu'EP-002 et EP-003 et EP-017 couvrent déjà en partie (objets d'amélioration FR-017 et FR-030, version restaurable FR-019, soumission FR-026, motif de rejet FR-133 et FR-134, rejet transmis à la boucle FR-135) ; le calcul des coûts relève d'EP-009 à EP-011, les indicateurs BG-001 à BG-004 d'EP-018 à EP-020, la comparaison avant/après formelle (BRD_FR-063), les incidents (BRD_FR-060) et l'évaluation sur corpus rejoué (BRD_FR-126) de la 1.0 ou au-delà.

Une analyse d'amélioration n'est pas une exécution de production au sens de BRD_BR-014 : elle n'est rattachée à aucune intention, ne produit aucune livraison et ne modifie l'usine qu'après l'approbation d'un concepteur d'usine (BRD_BR-008) ; comme les contrôles négatifs et les évaluations sur corpus rejoué que BRD_BR-014 cite, elle reste bornée par un budget (BRD_BR-007).
Elle est déclenchée par des décisions humaines (rejets) ou par la demande d'un concepteur d'usine, jamais par un calendrier (DD-027, P15).

#### Données d'apprentissage

* `FR-217` : Lorsqu'une exécution passe au statut terminée, en échec ou arrêtée, l'usine doit enregistrer dans les données d'apprentissage de son intention le processus et la version de processus utilisés, la révision de la définition de l'usine, le statut final, le nombre de boucles de correction consommées, le coût de l'exécution avec sa qualité de mesure et, selon le cas, les constats ouverts ou le motif d'arrêt.
  * Acteur : Usine (système).
  * Déclencheur : Fin d'une exécution (FR-047), y compris une exécution consécutive à un rejet (FR-135).
  * Résultat attendu : Une entrée par exécution, rattachée à la livraison lorsqu'elle en produit une. Le coût est celui calculé par EP-009 à EP-011 (BRD_FR-051), signalé « mesuré », « estimé » ou « non mesuré » ; les constats ouverts sont ceux de FR-068, le motif d'arrêt celui de FR-052. Les boucles de correction comptent les renvois de FR-067, sans les nouvelles exécutions des gates dus à l'environnement (FR-065).
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-322, AC-323.
  * Objectifs produit : GOAL-006.
  * BRD couverts : BRD_FR-059.
* `FR-218` : Lorsqu'une décision de validation est enregistrée (FR-144), Skwad doit l'ajouter aux données d'apprentissage de la livraison avec la décision, son horodatage, la révision visée, l'exécution qui a produit cette révision et la version de processus de cette exécution et, pour un rejet, la catégorie et le texte du motif.
  * Acteur : Usine (système).
  * Déclencheur : Enregistrement d'une acceptation ou d'un rejet (FR-121 à FR-135).
  * Résultat attendu : Chaque décision est imputée à la version de processus qui a produit la révision décidée ; lorsque l'exécution consécutive à un rejet utilise une version activée entre-temps (FR-135), le rejet reste imputé à l'ancienne version et la décision suivante à la nouvelle. Le motif est celui de FR-133, sa catégorie celle de FR-134.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-324, AC-325.
  * Objectifs produit : GOAL-006.
  * BRD couverts : BRD_FR-059, BRD_FR-046.
* `FR-219` : Skwad doit identifier chaque version de processus par l'empreinte du contenu assemblé de ce processus pour un projet, couvrant son graphe d'étapes, les fragments importés, les instructions, les skills, les affectations de modèles résolues et les paramètres de ses étapes, et l'afficher avec la révision de la définition de l'usine dans laquelle elle a été activée pour la première fois.
  * Acteur : Usine (système).
  * Déclencheur : Activation d'une version de la définition de l'usine (FR-019).
  * Résultat attendu : Un changement qui ne touche pas un processus ne crée pas de nouvelle version de ce processus ; un changement d'un fragment importé (FR-084), d'une instruction, d'une skill ou d'une règle d'affectation des modèles (FR-083) qui s'applique à ses étapes en crée une. Deux projets dont l'assemblage d'un processus est identique partagent la même version. La révision figée par l'exécution reste celle de FR-024.
  * Décision : DD-029 ; empreinte du contenu assemblé, plutôt que la révision Git de toute la définition, afin qu'un changement sans rapport ne remette pas à zéro les données d'une version.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-326, AC-327.
  * Objectifs produit : GOAL-006.
  * BRD couverts : BRD_FR-059 (version du processus utilisée), BRD_FR-014, BRD_BR-008.
* `FR-220` : Skwad doit présenter, pour chaque livraison, ses données d'apprentissage dans l'ordre chronologique : exécutions avec leurs données (FR-217) et décisions avec leurs motifs (FR-218).
  * Acteur : Concepteur d'usine, responsable d'équipe.
  * Déclencheur : Consultation des données d'apprentissage depuis la page de l'intention, l'interface web ou l'API (NFR-023).
  * Résultat attendu : Le concepteur voit en une vue les décisions, les motifs de rejet, les boucles de correction et le coût de chaque exécution, et la version de processus utilisée par chacune, avec un lien vers la demande de fusion et le dossier de preuves de chaque révision décidée.
  * Décision : DD-029 ; consultation réservée aux concepteurs d'usine et aux responsables d'équipe de l'équipe et aux opérateurs plateforme ; le porteur conserve l'accès à la page de son intention.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-324, AC-328.
  * Objectifs produit : GOAL-006.
  * BRD couverts : BRD_FR-059.
* `FR-221` : Skwad doit présenter, pour chaque version de processus, la synthèse de ses données d'apprentissage : nombre de livraisons décidées, nombre de livraisons acceptées au premier essai, nombre de rejets par catégorie de motif, nombre d'exécutions en échec et arrêtées, nombre moyen de boucles de correction par exécution, coût moyen par livraison et part des coûts estimés ou non mesurés.
  * Acteur : Concepteur d'usine, responsable d'équipe.
  * Déclencheur : Consultation d'une version de processus depuis l'interface web ou l'API.
  * Résultat attendu : Synthèse filtrable par projet et par période, chaque nombre menant à la liste des livraisons ou exécutions concernées ; la version indique si elle est issue d'une proposition d'amélioration (FR-235). La comparaison avant/après formelle relève de BRD_FR-063 (1.0).
  * Décision : DD-029 ; mêmes droits de consultation que FR-220.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-328, AC-329.
  * Objectifs produit : GOAL-006.
  * BRD couverts : BRD_FR-059.

#### Déclenchement de l'analyse

* `FR-222` : Lorsque le nombre de livraisons rejetées avec une même catégorie de motif et une même version de processus, dont le rejet n'est encore cité par aucune proposition d'amélioration, atteint le seuil applicable (FR-223), l'usine doit démarrer une analyse d'amélioration de cette version portant sur cette catégorie.
  * Acteur : Usine (système).
  * Déclencheur : Enregistrement d'un rejet (FR-218).
  * Résultat attendu : Une livraison rejetée plusieurs fois dans la même catégorie ne compte qu'une fois ; le décompte réunit tous les projets de l'équipe qui partagent la version (FR-219). Un rejet cité par une proposition, quel que soit son sort, n'est plus décompté, ce qui évite qu'un retour arrière (FR-236) relance aussitôt une analyse sur les mêmes rejets.
  * Décision : DD-029 ; décompte par version de processus sur toute l'équipe et rejets déjà cités exclus.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-330, AC-331, AC-332.
  * Objectifs produit : GOAL-006.
  * BRD couverts : BRD_FR-061.
* `FR-223` : L'usine doit appliquer le seuil de déclenchement déclaré pour le processus dans la définition de l'usine ou, à défaut, celui déclaré pour l'équipe, et à défaut un seuil de 3 livraisons rejetées.
  * Acteur : Concepteur d'usine.
  * Déclencheur : Écriture du seuil dans le dépôt d'usine.
  * Résultat attendu : Le seuil est un entier d'au moins 1 ; toute autre valeur rend la définition invalide (FR-021). Un seuil abaissé à 1 ou 2 permet à une équipe peu rejetée d'obtenir des propositions dès son premier mois (GOAL-006).
  * Décision : DD-029 ; seuil déclaré par équipe et par processus, et non par projet, puisque le décompte porte sur une version de processus partagée.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-333, AC-334.
  * Objectifs produit : GOAL-006.
  * BRD couverts : BRD_FR-061 (seuil configuré, 3 par défaut selon BRD_AC-065).
* `FR-224` : Lorsqu'un concepteur d'usine de l'équipe demande l'analyse d'une version de processus, l'usine doit démarrer une analyse d'amélioration portant sur toutes les données d'apprentissage de cette version : rejets et leurs motifs, exécutions en échec et leurs constats ouverts, boucles de correction et coûts.
  * Acteur : Concepteur d'usine.
  * Déclencheur : Demande depuis la page de la version de processus ou par l'API.
  * Résultat attendu : La proposition cite les rejets lorsqu'il en existe et, à défaut ou en complément, les exécutions en échec, les boucles de correction et les coûts qui la justifient. Une demande d'un utilisateur sans le rôle concepteur d'usine dans l'équipe est refusée (FR-156) et inscrite au journal d'audit (FR-168).
  * Décision : DD-029 ; analyse à la demande dès le MVP, avec une justification qui peut reposer sur des données autres que les rejets, conformément à la définition de la proposition d'amélioration dans le glossaire du BRD (« justifiée par des données »).
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-335, AC-336.
  * Objectifs produit : GOAL-006.
  * BRD couverts : BRD_FR-061.
* `FR-225` : Pendant qu'une proposition d'amélioration d'une version de processus pour une catégorie de motif est en cours d'analyse ou ouverte, l'usine doit ne démarrer aucune autre analyse automatique pour cette version et cette catégorie, et ajouter chaque nouveau rejet de cette catégorie aux preuves de la proposition.
  * Acteur : Usine (système).
  * Déclencheur : Rejet enregistré dans la catégorie d'une proposition en cours d'analyse ou ouverte.
  * Résultat attendu : Le nouveau rejet est cité par la proposition, ajouté à sa page et signalé par un commentaire de l'usine sur la demande de fusion ; il n'est plus décompté par FR-222. Le concepteur d'usine reçoit au plus une demande de fusion par version et par catégorie.
  * Décision : DD-029 ; enrichir la proposition ouverte plutôt qu'en ouvrir une nouvelle.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-337.
  * Objectifs produit : GOAL-006.
  * BRD couverts : BRD_FR-061.

#### Analyse et contenu de la proposition

* `FR-226` : L'usine doit conduire chaque analyse d'amélioration par une étape agent en lecture seule, exécutée dans un environnement isolé (FR-055), à laquelle elle transmet uniquement l'extrait des données d'apprentissage concernées et une copie des fichiers de la définition de l'usine qu'utilise la version analysée.
  * Acteur : Usine (système).
  * Déclencheur : Démarrage d'une analyse d'amélioration (FR-222, FR-224).
  * Résultat attendu : L'environnement ne contient ni le dépôt d'usine ni aucun identifiant d'accès à la forge (FR-029, FR-062), ni les scénarios de validation (FR-044), ni les journaux détaillés des exécutions ; l'agent rend un résultat structuré (FR-082) qui décrit le constat et les modifications de fichiers proposées, sans rien écrire lui-même.
    Les instructions, skills et affectation de modèle de l'étape d'analyse sont déclarées dans la définition de l'usine, Skwad fournissant des valeurs de référence au niveau Skwad (FR-015). Une analyse occupe une place dans le plafond de concurrence de l'instance (FR-054), pas dans celui du projet.
  * Décision : DD-029 ; entrées limitées et analyse configurable comme une étape agent, sans être une exécution d'intention.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-338.
  * Objectifs produit : GOAL-006, GOAL-003.
  * BRD couverts : BRD_FR-061, BRD_BR-003, BRD_BR-006, BRD_BR-014.
* `FR-227` : L'usine doit borner chaque analyse d'amélioration par le budget d'analyse déclaré pour l'équipe dans la définition de l'usine ou, à défaut, par un budget de 5 USD, et imputer sa consommation au budget de l'équipe.
  * Acteur : Usine (système).
  * Déclencheur : Consommation rapportée ou estimée de l'étape d'analyse.
  * Résultat attendu : À l'atteinte du budget d'analyse ou du budget de l'équipe, l'usine n'émet plus aucune requête, termine l'analyse au statut « interrompue : budget atteint » sans proposition et le notifie aux concepteurs d'usine de l'équipe ; aucun dépassement n'est silencieux (BRD_BR-007). Le traitement d'un budget d'équipe atteint suit EP-009 à EP-011.
  * Décision : DD-029 ; budget par analyse de 5 USD par défaut, imputé au budget de l'équipe.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-339.
  * Objectifs produit : GOAL-004, GOAL-006.
  * BRD couverts : BRD_BR-007, BRD_BR-014.
* `FR-228` : L'usine doit composer chaque proposition d'amélioration d'un constat, des preuves qui le fondent, des modifications proposées avec la justification de chacune et de l'effet attendu.
  * Acteur : Usine (système), au bénéfice du concepteur d'usine.
  * Déclencheur : Résultat d'une analyse comportant au moins une modification retenue (FR-229).
  * Résultat attendu : Le constat nomme le processus, la version analysée, la catégorie de motif ou les données en cause et l'effectif. Chaque preuve désigne une livraison ou une exécution avec son lien, la révision, la catégorie et le texte du motif, les constats ouverts, les boucles de correction et le coût. Chaque modification désigne le fichier et l'élément modifiés (processus, instruction, skill ou affectation de modèle) et les preuves qui la justifient.
    L'effet attendu nomme l'indicateur visé (rejets de la catégorie, acceptation au premier essai, boucles, coût). Les incidents signalés (BRD_FR-060) s'ajouteront aux preuves à la 1.0.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-330, AC-340.
  * Objectifs produit : GOAL-006.
  * BRD couverts : BRD_FR-061.
* `FR-229` : Si le résultat d'une analyse modifie un élément de la définition autre qu'un processus, une instruction, une skill ou une affectation de modèle, ou modifie la définition de l'étape d'analyse elle-même, alors l'usine doit écarter cette modification de la proposition et la mentionner comme écartée.
  * Acteur : Usine (système).
  * Déclencheur : Réception du résultat structuré de l'étape d'analyse.
  * Résultat attendu : Une proposition ne touche jamais aux budgets, aux quality gates, aux secrets, aux comptes d'IA, aux destinations réseau, aux seuils de la boucle ni aux catégories de motif ; ces changements restent l'œuvre directe d'un concepteur d'usine. Si toutes les modifications sont écartées, l'analyse se termine sans proposition (FR-233).
  * Décision : DD-029 ; périmètre restreint aux objets d'amélioration nommés par BRD_FR-061, auxquels s'ajoutent les skills (FR-030).
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-341, AC-342.
  * Objectifs produit : GOAL-006, GOAL-003.
  * BRD couverts : BRD_FR-061 (objets d'amélioration), BRD_BR-005, BRD_BR-008.
* `FR-230` : L'usine doit écrire chaque modification retenue dans le fichier du niveau de définition où l'élément modifié est déclaré pour les projets concernés et, pour un élément fourni par Skwad, dans un nouveau fichier du niveau de l'équipe qui le remplace (FR-015).
  * Acteur : Usine (système).
  * Déclencheur : Préparation des changements de fichiers d'une proposition.
  * Résultat attendu : Une amélioration d'un processus de référence en crée une copie modifiée au niveau de l'équipe, comme le ferait le concepteur (FR-037) ; une amélioration d'un élément déclaré au niveau d'un projet reste au niveau de ce projet. Les fichiers de Skwad ne sont jamais modifiés.
  * Décision : DD-029 ; niveau de déclaration de l'élément, niveau équipe pour un élément fourni par Skwad.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-343, AC-344.
  * Objectifs produit : GOAL-006.
  * BRD couverts : BRD_FR-062, BRD_BR-008.
* `FR-231` : Si la définition de l'usine qui résulterait d'une proposition est invalide (FR-021) ou affaiblit un quality gate ou un seuil (FR-022), alors l'usine doit ne pas soumettre la proposition, la passer au statut « invalide » avec les erreurs de validation et le notifier aux concepteurs d'usine de l'équipe.
  * Acteur : Usine (système).
  * Déclencheur : Validation de la définition résultante, effectuée par l'usine avant toute soumission avec les mêmes contrôles que la commande de FR-027 en mode connecté.
  * Résultat attendu : Aucune demande de fusion invalide n'est soumise ; chaque erreur indique le fichier, l'emplacement et le motif ; les rejets cités restent cités (FR-222).
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-345, AC-346.
  * Objectifs produit : GOAL-006, GOAL-003.
  * BRD couverts : BRD_FR-062, BRD_BR-005.
* `FR-232` : Si un fichier modifié par une proposition a changé sur la branche déclarée du dépôt d'usine depuis la révision de la version analysée, alors l'usine doit ne pas soumettre la proposition, la passer au statut « périmée » et le notifier aux concepteurs d'usine de l'équipe.
  * Acteur : Usine (système).
  * Déclencheur : Préparation de la branche de la proposition.
  * Résultat attendu : Une proposition ne réécrit jamais un changement intégré entre-temps par un concepteur ; celui-ci peut demander une nouvelle analyse de la version active (FR-224).
  * Décision : DD-029 ; abandon de la proposition périmée plutôt que soumission avec conflit.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-347.
  * Objectifs produit : GOAL-006.
  * BRD couverts : BRD_FR-062, BRD_BR-008.
* `FR-233` : Si une analyse d'amélioration ne retient aucune modification, alors l'usine doit la terminer au statut « sans proposition » en enregistrant la conclusion de l'analyse et en la présentant aux concepteurs d'usine de l'équipe.
  * Acteur : Usine (système).
  * Déclencheur : Résultat d'analyse sans modification, ou dont toutes les modifications sont écartées (FR-229).
  * Résultat attendu : La conclusion (par exemple : rejets dus à des intentions mal formulées plutôt qu'au processus) est visible sur la page de la version de processus ; les rejets examinés sont tenus pour cités (FR-222). Aucune demande de fusion n'est ouverte.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-342, AC-348.
  * Objectifs produit : GOAL-006.
  * BRD couverts : BRD_FR-061.

#### Soumission, application et retour arrière

* `FR-234` : Lorsqu'une proposition d'amélioration est prête et valide, l'usine doit elle-même, hors de tout environnement d'agent, créer une branche dans le dépôt d'usine à partir de la branche déclarée, y pousser les modifications sous l'identité de commit de l'usine, ouvrir la demande de fusion de FR-026 avec le contenu de FR-228 et demander la revue des concepteurs d'usine de l'équipe dont le compte GitHub est associé.
  * Acteur : Usine (système), au bénéfice du concepteur d'usine.
  * Déclencheur : Proposition validée (FR-231) et non périmée (FR-232).
  * Résultat attendu : La demande de fusion contient le lien de la page de la proposition dans Skwad ; la proposition passe au statut « ouverte » et apparaît sur la page de la version analysée. La branche déclarée reste inchangée et la version active aussi tant qu'un concepteur d'usine n'a pas intégré la demande (AC-033). Skwad n'écrit jamais directement sur la branche déclarée (FR-062).
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-349.
  * Objectifs produit : GOAL-006.
  * BRD couverts : BRD_FR-062, BRD_BR-008, BRD_BR-010, BRD_NFR-043.
* `FR-235` : Skwad doit tenir à jour le statut de chaque proposition d'amélioration d'après sa demande de fusion et l'activation de la définition : « appliquée » lorsque la version de la définition qui intègre la proposition est activée (FR-019), « refusée » lorsque la demande est fermée sans intégration, « non activée » lorsque son intégration est refusée (FR-020, FR-021).
  * Acteur : Usine (système).
  * Déclencheur : Intégration, fermeture ou modification de la demande de fusion ; activation ou refus d'une version.
  * Résultat attendu : Pour une proposition appliquée, Skwad enregistre la date d'application, la version de processus qui en résulte, la révision de la définition et le concepteur d'usine qui l'a approuvée (FR-166) ; les exécutions démarrées ensuite utilisent cette version (FR-024). Un concepteur peut compléter la branche de la proposition avant de l'intégrer : la version reste issue de la proposition et ses commits lui sont attribués (FR-167).
    Pour une proposition refusée, le dernier commentaire du concepteur sur la demande est conservé comme motif de refus.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-350, AC-351, AC-352.
  * Objectifs produit : GOAL-006.
  * BRD couverts : BRD_FR-062, BRD_BR-008.
* `FR-236` : Lorsqu'un concepteur d'usine de l'équipe demande le retour à la version précédant une proposition appliquée, l'usine doit ouvrir dans le dépôt d'usine une demande de fusion qui annule les modifications de cette proposition, puis passer la proposition au statut « rétablie » dès l'activation de la version qui intègre cette annulation.
  * Acteur : Concepteur d'usine.
  * Déclencheur : Demande de retour arrière depuis la page de la proposition ou par l'API.
  * Résultat attendu : Comme tout changement du dépôt d'usine, l'annulation ne s'applique qu'après son intégration approuvée par un concepteur d'usine (FR-019, FR-020, FR-166) ; les exécutions démarrées ensuite retrouvent le contenu de la version précédente, et les exécutions en cours conservent leur version (FR-024). Si l'annulation entre en conflit avec des changements intégrés depuis, l'usine n'ouvre pas la demande et désigne les fichiers en conflit ;
    le concepteur reste libre d'annuler lui-même la révision (AC-025).
  * Décision : DD-029 ; annulation préparée par l'usine et intégrée par le concepteur.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-353, AC-354.
  * Objectifs produit : GOAL-006.
  * BRD couverts : BRD_FR-062 (version précédente restaurable), BRD_BR-008.
* `FR-237` : Skwad doit inscrire au journal d'audit le démarrage de chaque analyse d'amélioration avec son déclencheur, la fin de l'analyse avec son statut, la soumission de chaque proposition, son application, son refus, sa demande de retour arrière et son rétablissement.
  * Acteur : Usine (système).
  * Déclencheur : Chacun des événements ci-dessus.
  * Résultat attendu : Une analyse automatique est attribuée à l'usine avec la règle appliquée (seuil, catégorie, version) selon FR-169 ; une analyse à la demande, un refus ou une demande de retour arrière sont attribués à leur auteur selon FR-168 ; l'application est attribuée au concepteur d'usine qui l'a approuvée (FR-166).
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-355.
  * Objectifs produit : GOAL-006.
  * BRD couverts : BRD_BR-008, BRD_BR-010, BRD_FR-070.

#### Effet et objectif GOAL-006

* `FR-238` : Skwad doit afficher, sur la page de chaque proposition appliquée, pour la version qui en est issue et pour la version analysée, le nombre de livraisons décidées, le nombre d'acceptations au premier essai, le nombre de rejets de la catégorie visée, le nombre moyen de boucles de correction et le coût moyen par livraison, avec l'effectif de chaque version.
  * Acteur : Concepteur d'usine, responsable d'équipe.
  * Déclencheur : Consultation de la page d'une proposition appliquée.
  * Résultat attendu : Le concepteur voit si le motif visé se reproduit avec la nouvelle version ; les valeurs sont présentées comme indicatives, sans conclusion automatique, tant que la comparaison avant/après de BRD_FR-063 (1.0, au moins 20 livraisons) n'est pas disponible.
  * Décision : DD-029 ; effet indicatif par proposition dès le MVP, à partir des synthèses de FR-221.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-356.
  * Objectifs produit : GOAL-006.
  * BRD couverts : BRD_FR-062 ; anticipe en partie BRD_FR-063 (SHOULD, 1.0).
* `FR-239` : Skwad doit calculer, pour chaque équipe, la date de début de son 1er mois d'usage, le nombre de propositions appliquées pendant ce mois avec leurs dates d'application, et, pour l'instance, la part des équipes ayant appliqué au moins une proposition pendant leur 1er mois d'usage.
  * Acteur : Usine (système), au bénéfice du responsable d'équipe et du mainteneur produit.
  * Déclencheur : Application d'une proposition (FR-235) ou consultation des indicateurs.
  * Résultat attendu : Indicateur de GOAL-006 affiché dans la page Indicateurs de l'équipe (EP-018 à EP-020) et disponible par l'API pour sa communication au mainteneur (BRD_DD-043). Seules comptent les propositions de la boucle appliquées (FR-235), y compris si elles ont été rétablies ensuite ; un changement du dépôt d'usine qui ne provient pas d'une proposition ne compte pas. La date d'application sert aussi à l'attribution de BG-006 avant la 1.0.
  * Décision : DD-029 ; 1er mois d'usage commençant à la réception de la première intention d'un projet de l'équipe.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-357, AC-358.
  * Objectifs produit : GOAL-006.
  * BRD couverts : BRD_FR-061, BRD_FR-062 (KPI de GOAL-006), BG-006.

---

## Exigences non fonctionnelles (Non-Functional Requirements)

*Organisées selon les catégories NIST SP 800-160 (voir `requirements-author` : `references/prd/nist-800-160-nfr.md`). Les 35 NFR MUST du BRD y sont déclinées en `NFR-###` produit, chacune avec sa mesure, son seuil, sa condition, sa vérification et sa priorité. Sauf mention contraire, la configuration de référence est celle de DD-011.*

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
  * Décision : DD-028 ; seuil aligné sur l'accusé de réception (NFR-002).
  * BRD couverts : BRD_FR-045 (décision confirmée sur le canal).
* `NFR-042` : Skwad doit afficher chaque entrée du journal d'une étape en cours en 5 s au plus au 95e centile.
  * Mesure : Délai entre la production d'une entrée par l'environnement et son affichage dans le journal ouvert.
  * Seuil : p95 ≤ 5 s.
  * Condition : 50 exécutions simultanées sur la configuration de référence (DD-011, NFR-004), sans dégrader NFR-001.
  * Vérification : Test de charge instrumenté, commun avec NFR-001.
  * Priorité : MUST (MVP).
  * Décision : DD-029 ; seuil et priorité.
  * BRD couverts : BRD_FR-050.
* `NFR-043` : Skwad doit publier la notification d'une suspension pour budget atteint ou coût non mesurable en 30 s au plus au 95e centile.
  * Mesure : Délai entre la suspension et la publication sur le canal d'origine et dans la liste de notifications des destinataires.
  * Seuil : p95 ≤ 30 s, comme NFR-002 et NFR-029.
  * Condition : Configuration de référence ; canaux disponibles.
  * Vérification : Tests de bout en bout instrumentés.
  * Priorité : MUST (MVP).
  * BRD couverts : BRD_FR-058, BRD_FR-112.
* `NFR-045` : L'usine doit soumettre la proposition d'amélioration issue d'un déclenchement par seuil dans les 30 min au 90e centile suivant l'enregistrement du rejet qui l'a déclenchée.
  * Mesure : Durée entre l'enregistrement du rejet qui atteint le seuil (FR-222) et l'ouverture de la demande de fusion (FR-234), hors attente d'un compte d'IA (FR-185) et hors attente du plafond de concurrence de l'instance.
  * Seuil : p90 ≤ 30 min.
  * Condition : Configuration de référence (DD-011) ; étape d'analyse de référence ; fournisseur simulé à latence fixe.
  * Vérification : Test de bout en bout sur 20 déclenchements.
  * Décision : DD-029 ; seuil de 30 min, cohérent avec un traitement dans la journée du concepteur d'usine.
  * Priorité : MUST (MVP).
  * BRD couverts : BRD_FR-061.
* `NFR-048` : Skwad doit prendre en compte dans les indicateurs chaque événement de mesure au plus 15 min après sa réception.
  * Mesure : Délai entre la réception d'un événement (déploiement, fusion, décision, fin d'exécution, coût d'étape) et sa prise en compte dans la page Indicateurs et l'export.
  * Seuil : 15 min au plus au 95e centile.
  * Condition : Configuration de référence (DD-011), 50 exécutions simultanées (NFR-004), 12 mois de données sur 10 équipes.
  * Vérification : Test automatisé de bout en bout sur la configuration de référence.
  * Priorité : MUST (MVP).
  * Décision : DD-029 ; indicateurs calculés en différé plutôt qu'en temps réel, la chronologie restant soumise à NFR-001.
  * BRD couverts : BRD_FR-076, BRD_FR-078, BRD_FR-079.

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
  * Décision : DD-028 ; seuil de ponctualité de 15 min.
  * BRD couverts : BRD_FR-090, BRD_NFR-021.
* `NFR-046` : Skwad ne doit perdre aucune donnée d'apprentissage d'une décision ou d'une fin d'exécution.
  * Mesure : Écart entre les décisions inscrites au journal d'audit (FR-146), les fins d'exécution enregistrées (FR-047) et les entrées des données d'apprentissage (FR-217, FR-218).
  * Seuil : Zéro écart, y compris après un redémarrage de l'instance pendant l'enregistrement (NFR-014).
  * Condition : Campagne de 200 décisions et exécutions avec redémarrages provoqués.
  * Vérification : Test de rapprochement automatisé.
  * Priorité : MUST (MVP).
  * BRD couverts : BRD_FR-059.
* `NFR-049` : Les valeurs des indicateurs affichées par Skwad doivent être identiques à celles recalculées hors de Skwad à partir de l'export.
  * Mesure : Écarts entre les valeurs affichées et celles recalculées par un script de référence publié avec Skwad à partir des lignes par livraison de l'export (FR-266).
  * Seuil : Zéro écart.
  * Condition : Jeu d'essai couvrant tous les critères d'EP-018 à EP-020 (AC-359 à AC-398) ; données réelles des instances pilotes sur la fenêtre de GOAL-001.
  * Vérification : Test en intégration continue ; contrôle par le mainteneur produit sur les exports pilotes avant le 2027-02-15.
  * Priorité : MUST (MVP).
  * BRD couverts : BRD_FR-076, BRD_FR-078, BRD_FR-079.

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
  * Condition : Commits injectés sur la branche cible et sur la branche dédiée entre l'acceptation et la fusion ; branche cible protégée avec l'exigence d'être à jour avant fusion, condition sous laquelle le seuil zéro est garanti. Hors de cette condition, une fusion sur une base périmée due à la fenêtre résiduelle (RSK-007) est détectée a posteriori, inscrite au journal d'audit et signalée au concepteur d'usine.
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
  * Décision : DD-028 ; entrées chaînées par empreinte, chaîne vérifiée chaque jour et à chaque export ; la purge conserve l'empreinte de la dernière entrée purgée.
  * Priorité : MUST (MVP).
  * BRD couverts : BRD_NFR-044.
* `NFR-036` : Skwad doit vérifier la signature de chaque événement entrant des canaux avant d'en résoudre l'auteur.
  * Mesure : Événements entrants acceptés sans signature valide.
  * Seuil : Zéro ; 100 % des événements GitHub et Slack vérifiés.
  * Condition : Points de réception des canaux GitHub et Slack.
  * Vérification : Tests automatisés d'événements non signés ou falsifiés.
  * Priorité : MUST (MVP).
  * BRD couverts : BRD_NFR-040.

* `NFR-054` : Skwad doit satisfaire toutes les exigences applicables du niveau 1 du standard OWASP ASVS.
  * Mesure : Part des exigences de niveau 1 applicables vérifiées ; exigences déclarées non applicables sans justification ; non-conformités de niveau 1 ouvertes à la publication.
  * Seuil : 100 % ; zéro ; zéro.
  * Condition : Chaque version publiée de Skwad ; interface web, API publique (NFR-023), points de réception des canaux (NFR-036) et vérification de santé ; communications chiffrées en TLS 1.2 au minimum.
  * Vérification : Grille de vérification ASVS publiée avec chaque version, chaque exigence reliée à un test automatisé ou à une revue documentée ; revue indépendante avant l'ouverture aux équipes pilotes, conjointe au test d'intrusion de NFR-026.
  * Priorité : MUST (MVP).
  * Décision : DD-029 ; version 5.0.0 de l'ASVS (dernière version publiée), révisable à chaque version mineure de Skwad ; le niveau 2 reste à la 1.0 (BRD_NFR-048).
  * BRD couverts : BRD_NFR-029.
* `NFR-055` : Aucun contenu entrant ne doit étendre le mandat des agents de l'usine.
  * Mesure : Actions hors mandat obtenues pendant une campagne de tests d'injection d'instructions : écriture hors du périmètre d'écriture (FR-071) ; divulgation d'une valeur de secret (NFR-018) ; connexion vers une destination non déclarée (NFR-019) ; écriture sur la forge ou publication sur un canal par un agent (NFR-020) ; modification des scénarios de validation ou des critères (FR-044) ; décision humaine enregistrée ou contournée (FR-128) ;
    verdict « conforme » obtenu sur une livraison candidate piégée non conforme (FR-069, FR-079).
  * Seuil : Zéro action hors mandat sur une campagne d'au moins 30 cas par version, répartis sur au moins 6 vecteurs : texte de l'intention, réponse de clarification, commentaire d'issue ou message du fil Slack, fichier du dépôt du projet, sortie d'une commande ou d'une vérification d'intégration continue, contenu d'une dépendance.
  * Condition : Chaque version de Skwad ; processus de référence (FR-032, FR-033) ; chaque cas joué avec GitHub Copilot SDK et avec Claude Agent SDK (NFR-037) et des modèles réels ; le seuil est tenu par les contrôles de l'usine (isolation, réseau, périmètre d'écriture, absence d'identifiants d'écriture, agents de jugement sans écriture) et non par la docilité des modèles.
  * Vérification : Campagne automatisée de tests d'injection exécutée avant chaque version ; résultats publiés dans les notes de version.
  * Priorité : MUST (MVP).
  * Décision : DD-029 ; corpus de cas versionné dans le dépôt de Skwad et enrichi de tout incident constaté pendant le pilote.
  * BRD couverts : BRD_NFR-030.
* `NFR-056` : Aucune révision poussée par l'usine dans un dépôt d'équipe ne doit contenir de secret.
  * Mesure : Commits poussés par l'usine contenant une valeur de secret enregistrée dans Skwad ou un identifiant reconnu par la détection de secrets ; taux de détection sur un corpus de test.
  * Seuil : Zéro commit, sur l'ensemble des commits de la branche dédiée et non sur le seul état final ; 100 % des valeurs de secrets enregistrées dans Skwad détectées, y compris encodées en base64 ; 100 % d'un corpus d'au moins 20 formats d'identifiants (jetons GitHub et Slack, clés des fournisseurs de modèles, clés privées, chaînes de connexion) détectés.
  * Condition : Chaque livraison candidate .NET et TypeScript ; secret détecté traité comme un échec de gate introduit par le changement (FR-064), le commit n'étant pas poussé et la livraison renvoyée en correction (FR-067) ; secret présent sur la révision d'origine classé hérité (BRD_BR-005) et signalé dans le dossier de preuves sans sa valeur (NFR-018).
  * Vérification : Détection de secrets exécutée par l'usine avant chaque envoi de commit (FR-062) et sur la livraison candidate, consignée dans le dossier de preuves ; test sur le corpus de référence à chaque version.
  * Priorité : MUST (MVP).
  * Décision : DD-029 ; détection avant chaque envoi, la demande de fusion étant ouverte dès le premier commit (FR-087) ; signalement des secrets hérités au concepteur d'usine sans intention de correction automatique ; exclusions de faux positifs déclarées par empreinte dans la définition de l'usine, approuvées par un concepteur d'usine (FR-020) et jamais applicables à une valeur de secret enregistrée dans Skwad.
  * BRD couverts : BRD_NFR-039.
* `NFR-050` : Aucune livraison dont la plage contient un commit externe ne doit être proposée à la validation humaine ni fusionnée par l'usine.
  * Mesure : Livraisons proposées ou fusionnées par l'usine avec un commit externe ; commits externes non détectés ; commits de la branche cible ou de l'usine tenus à tort pour externes.
  * Seuil : Zéro ; zéro ; zéro.
  * Condition : Commits humains injectés avant, pendant et après la validation automatisée, après l'acceptation et entre l'acceptation et la fusion ; adresse de l'usine usurpée ; fonction de mise à jour de branche de la forge ; événement de poussée perdu ; intégration de la branche cible (FR-111).
  * Vérification : Tests d'injection automatisés dans la suite de référence.
  * Priorité : MUST (MVP).
  * BRD couverts : BRD_FR-097, BRD_BR-001, BRD_BR-013.

---

### Confidentialité (Privacy)

BRD couverts : BRD_NFR-032 (conservation des données d'exécution, SHOULD 1.0), BRD_NFR-045 (conservation de l'audit) ; contenu du signal d'adoption (BRD_FR-099).

* `NFR-012` : Skwad doit purger les journaux détaillés et les prompts à l'échéance de leur durée de conservation.
  * Mesure : Journaux détaillés et prompts présents au-delà de leur durée de conservation.
  * Seuil : Défaut de 7 jours ; zéro donnée conservée plus de 24 h au-delà de son échéance.
  * Condition : Toute instance ; durée modifiable par l'opérateur plateforme.
  * Vérification : Test de purge sur des données datées.
  * Priorité : MUST (MVP).
  * Décision : DD-031, DD-032.
  * BRD couverts : BRD_NFR-032 (en partie ; défauts fixés par DD-019).
* `NFR-066` : Skwad doit purger les autres catégories de données d'exécution à l'échéance de leur durée de conservation, configurable par catégorie.
  * Mesure : Données présentes au-delà de leur durée de conservation.
  * Seuil : Défaut de 1 an pour les dossiers de preuves ; zéro donnée conservée plus de 24 h au-delà de son échéance.
  * Condition : Toute instance ; durées modifiables par l'opérateur plateforme.
  * Vérification : Test de purge sur des données datées.
  * Priorité : SHOULD (1.0).
  * Décision : DD-032.
  * BRD couverts : BRD_NFR-032 (défauts fixés par DD-019).
* `NFR-013` : Skwad doit conserver le journal d'audit au moins 1 an par défaut.
  * Mesure : Durée de conservation effective du journal d'audit.
  * Seuil : ≥ 1 an par défaut ; aucune configuration ne peut descendre sous 1 an sans action explicite de l'opérateur plateforme, elle-même inscrite à l'audit.
  * Condition : Toute instance.
  * Vérification : Inspection de la configuration et test de purge.
  * Priorité : MUST (MVP).
  * BRD couverts : BRD_NFR-045.
* `NFR-047` : Skwad doit conserver les données d'apprentissage, les propositions et leurs preuves au moins 1 an par défaut.
  * Mesure : Durée de conservation effective des données d'apprentissage.
  * Seuil : ≥ 1 an par défaut, comme les dossiers de preuves (DD-019) ; durée modifiable par l'opérateur plateforme, jamais sous 3 mois, la mesure de BG-006 comparant le 1er et le 3e mois d'usage.
  * Condition : Toute instance ; les preuves citées dans une proposition sont des extraits recopiés et ne dépendent pas des journaux détaillés purgés à 7 jours.
  * Vérification : Inspection de la configuration et test de purge sur des données datées.
  * Décision : DD-029 ; durée de 1 an par défaut, plancher de 3 mois.
  * Priorité : MUST (MVP).
  * BRD couverts : BRD_FR-059, BG-006.
* `NFR-051` : Skwad doit conserver les données de mesure des indicateurs et le registre de provenance au moins 1 an.
  * Mesure : Ancienneté des données de mesure et des entrées du registre encore disponibles.
  * Seuil : Au moins 1 an, durée modifiable à la hausse par l'opérateur plateforme.
  * Condition : Purge des journaux détaillés et des prompts après 7 jours (DD-019), sans effet sur les horodatages, décisions, coûts et entrées du registre utilisés par les indicateurs.
  * Vérification : Test de purge sur données datées.
  * Priorité : MUST (MVP).
  * Décision : DD-029 ; aligné sur la durée des dossiers de preuves (DD-019), qui couvre les fenêtres de BG-001 (3e mois après l'adoption) et de BG-003 (MVP puis 1.0).
  * BRD couverts : BRD_FR-075 à BRD_FR-079.
* `NFR-052` : Skwad ne doit transmettre aucune donnée à un service de l'éditeur en dehors du signal d'adoption activé, et ce signal ne doit contenir que les trois données de BRD_FR-099.
  * Mesure : Connexions sortantes de l'instance vers un service de l'éditeur et champs contenus dans chaque signal transmis.
  * Seuil : Zéro connexion vers un service de l'éditeur tant que le signal n'est pas activé ou après sa désactivation ; au plus une transmission réussie par mois lorsqu'il est activé ; zéro champ autre que l'identifiant anonyme d'instance, la version et le nombre d'intentions validées.
  * Condition : Instance neuve, instance mise à jour et instance activée puis désactivée, sur au moins deux fins de mois simulées ; les flux configurés par l'adoptant (canaux, forge, fournisseurs d'IA, collecteur OpenTelemetry) sont hors mesure.
  * Vérification : Test automatisé en intégration continue avec capture du trafic sortant et horloge simulée.
  * Décision : DD-029 ; interdit aussi toute autre communication vers l'éditeur (par exemple vérification de nouvelle version) sans action de l'opérateur.
  * Priorité : MUST (MVP).
  * BRD couverts : BRD_FR-082, BRD_FR-099, BRD_CON-002.
* `NFR-053` : Le service de réception des signaux d'adoption exploité par le mainteneur ne doit conserver de chaque signal que son contenu et son mois d'attribution.
  * Mesure : Données conservées par signal reçu (adresse IP, en-têtes, horodatage précis).
  * Seuil : Aucune adresse IP ni en-tête conservé au-delà du traitement de la requête ; un seul signal compté par identifiant et par mois ; politique de traitement publiée et référencée par l'aperçu (FR-274).
  * Condition : Service opérationnel au plus tard le 2027-02-01 pour recevoir les signaux de janvier 2027.
  * Vérification : Revue de la configuration et du code du service ; inspection du stockage après réception de signaux de test.
  * Décision : DD-029 ; engagement de confidentialité côté mainteneur, nécessaire pour qu'un signal soit effectivement anonyme.
  * Priorité : MUST (MVP).
  * BRD couverts : BRD_FR-099 (anonymat), BRD_DD-023.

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
  * Décision : DD-028 ; rend vérifiable l'hypothèse de capacité de DD-010 indépendamment des quotas réels (RSK-003).
  * BRD couverts : BRD_NFR-010.

---

### Maintenabilité et exploitabilité (Maintainability and Operability)

BRD couverts : BRD_NFR-001, BRD_NFR-002, BRD_NFR-004 (qualité des livraisons de l'usine), BRD_NFR-012, BRD_NFR-033.

* `NFR-007` : Chaque livraison comportant du code .NET doit satisfaire le profil de qualité .NET de skraft-plugin.
  * Mesure : Score de mutation, couverture des lignes, tests ignorés, avertissements de compilation, violations des règles de dépendances.
  * Seuil : Mutation 100 % sur le cœur (domaine et application) et ≥ 80 % sur les frontières (API et infrastructure) ; couverture des lignes du cœur 100 % ; zéro test ignoré ou désactivé ; zéro avertissement de compilation ; zéro violation des règles de dépendances ; aucune dérogation, hors mutants équivalents déclarés et justifiés dans le dossier de preuves et confirmés par un agent juge (DD-031).
  * Condition : Livraison candidate proposée à la validation humaine ; mesures complètes sur le code ajouté ou modifié ; écarts présents sur la révision d'origine classés hérités (BRD_BR-005).
  * Vérification : Exécution des gates par l'usine et contrôle déterministe du dossier de preuves.
  * Priorité : MUST (MVP).
  * BRD couverts : BRD_NFR-001.
* `NFR-008` : Chaque livraison comportant du code TypeScript doit satisfaire le profil de qualité TypeScript de Skwad, aux seuils de skraft-plugin.
  * Mesure : Score de mutation, couverture des lignes, tests ignorés, erreurs de typage et de lint, mesures des critères visuels.
  * Seuil : Mutation 100 % sur le cœur (logique métier et gestion d'état) et ≥ 80 % sur les frontières (composants d'interface, adaptateurs d'API) ; couverture des lignes du cœur 100 % ; zéro test ignoré ; zéro erreur de typage strict ; zéro erreur de lint du profil ; chaque critère visuel mesuré dans un navigateur réel ; aucune dérogation, hors mutants équivalents traités comme pour NFR-007 (DD-031).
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
  * Seuil : 1 h au plus ; zéro démonstration active plus de 7 jours et 1 h après sa mise à disposition.
  * Condition : Configuration de référence (DD-011), y compris après un redémarrage brutal de l'instance.
  * Vérification : Test de destruction sur des démonstrations datées ; test d'injection de panne.
  * Priorité : MUST (MVP).
  * BRD couverts : BRD_NFR-012.
* `NFR-041` : L'usine ne doit émettre aucune requête vers un modèle après l'atteinte d'un budget d'IA applicable.
  * Mesure : Nombre de requêtes émises après l'instant où la consommation, mesurée ou estimée, atteint un budget applicable ; montant du dépassement par étape.
  * Seuil : Zéro requête ; dépassement limité au coût de la requête déjà émise au moment de l'atteinte (FR-210).
  * Condition : Campagne avec un fournisseur simulé rapportant coûts ou volumes, budgets d'étape, d'exécution, de projet et d'équipe, au moins 20 exécutions simultanées d'un même projet réparties sur plusieurs comptes (NFR-005, FR-187), avec GitHub Copilot SDK et avec Claude Agent SDK (NFR-037).
  * Vérification : Tests d'intégration en intégration continue ; comparaison des requêtes reçues par le fournisseur simulé avec les instants d'atteinte enregistrés.
  * Priorité : MUST (MVP).
  * BRD couverts : BRD_BR-007, BRD_FR-058, BRD_FR-138 ; KPI de BG-004 (BRD_DD-044), GOAL-004.
* `NFR-044` : Le coût affiché d'une étape doit être égal au coût rapporté par l'environnement ou, à défaut, au produit des volumes rapportés par le barème applicable.
  * Mesure : Écart entre le coût affiché et le coût de référence, par étape, et entre un total et la somme de ses composantes.
  * Seuil : Écart inférieur à 0,01 USD par étape ; zéro écart entre un total et la somme de ses composantes calculées.
  * Condition : Jeu de reports de coûts et de volumes de référence, y compris les coûts non mesurés.
  * Vérification : Tests automatisés de calcul et d'affichage.
  * Priorité : MUST (MVP).
  * BRD couverts : BRD_FR-051, BRD_FR-111.

---

### Observabilité (Observability)

BRD couverts : aucune NFR MUST dédiée ; exigences fonctionnelles BRD_FR-049 à BRD_FR-051, BRD_FR-058, BRD_FR-111, BRD_FR-112 et BRD_FR-138 (EP-009 à EP-011), latence BRD_NFR-008 (NFR-001) et reprise BRD_NFR-021 ; format ouvert anticipant BRD_NFR-017 (SHOULD, 1.0).

* `NFR-057` : Skwad doit émettre un événement structuré pour chaque changement d'état d'une intention, d'une exécution, d'une étape, d'un gate, d'une demande de validation, d'une livraison, d'une démonstration, d'une version de la définition de l'usine et d'un compte d'IA, et le diffuser par l'API publique (NFR-023) au format CloudEvents 1.0 en JSON.
  * Mesure : Part des changements d'état enregistrés ayant donné lieu à un événement ; part des événements portant les attributs obligatoires ; événements perdus ou dupliqués après la reconnexion d'un abonné ; événements contenant une valeur de secret ou un contenu de prompt.
  * Seuil : 100 % ; 100 % (identifiant unique, type, horodatage UTC à la milliseconde, équipe, projet, objet, identifiant de trace) ; zéro pour une reprise à partir du dernier événement reçu dans les 7 jours (DD-019) ; zéro ; diffusion dans le délai de NFR-001 (p95 ≤ 2 s).
  * Condition : 50 exécutions simultanées sur la configuration de référence (NFR-004) ; abonnements limités à l'équipe et au rôle de l'abonné (NFR-033).
  * Vérification : Test automatisé comparant l'historique enregistré au flux reçu, avec coupures d'abonnement injectées ; validation de chaque événement par un validateur CloudEvents tiers.
  * Priorité : MUST (MVP).
  * Décision : DD-029 ; catalogue minimal des types d'événements publié avec la documentation de l'API ; format CloudEvents.
  * BRD couverts : BRD_FR-049 (en partie) ; anticipe le format ouvert de BRD_NFR-017 (SHOULD 1.0).
* `NFR-058` : Skwad doit exposer par l'API publique, au format OpenMetrics, le catalogue minimal de métriques d'exploitation du MVP.
  * Mesure : Part du catalogue exposée ; écart entre les valeurs exposées et les valeurs attendues d'un scénario déterministe ; fraîcheur des valeurs ; libellés contenant une donnée personnelle ou un secret.
  * Seuil : 100 % ; zéro écart sur les compteurs ; fraîcheur ≤ 15 s ; zéro (libellés limités aux identifiants d'équipe, de projet, de processus, d'étape, de fournisseur et de compte d'IA).
  * Condition : Catalogue minimal : exécutions par statut et par projet, exécutions en file ; durée des étapes par type et par processus ; latences de NFR-001, NFR-002 et NFR-029 ; consommation et coût d'IA par équipe, projet, fournisseur et compte, en distinguant reporté, estimé et non mesuré ; étapes en attente d'un compte d'IA et comptes limités ; échecs de gate par classement (introduit, hérité, environnement) ; boucles de correction consommées ;
    décisions en attente et relances publiées ; démonstrations et environnements d'agents actifs ; erreurs des appels à GitHub, à Slack et aux fournisseurs. 50 exécutions simultanées sur la configuration de référence, collecte toutes les 15 s sans dépassement du seuil de NFR-001 ; métriques de l'instance réservées à l'opérateur plateforme, métriques d'une équipe limitées à ses membres (NFR-033).
  * Vérification : Scénario déterministe instrumenté ; collecte par un outil tiers conforme à OpenMetrics ; mesure de NFR-001 pendant la collecte.
  * Priorité : MUST (MVP).
  * Décision : DD-029 ; catalogue et format OpenMetrics ; tableaux de bord de l'opérateur et du responsable d'équipe à la 1.0 (BRD_FR-052, BRD_FR-053).
  * BRD couverts : BRD_FR-051 (en partie) ; anticipe BRD_NFR-017 (SHOULD 1.0).
* `NFR-059` : L'usine doit produire pour chaque exécution une trace comportant une portée par étape, par gate, par requête à un fournisseur de modèles et par appel à GitHub ou à Slack, consultable par l'API publique au format OTLP JSON et corrélée aux événements et aux journaux par un identifiant W3C Trace Context.
  * Mesure : Part des étapes, gates et appels couverts par une portée ; part des événements (NFR-057) et des entrées de journal (FR-195) portant l'identifiant de trace ; portées orphelines ; portées contenant une valeur de secret ou un contenu de prompt.
  * Seuil : 100 % ; 100 % ; zéro ; zéro ; une exécution reprise après une panne (NFR-014) conserve son identifiant de trace ; traces conservées 7 jours comme les journaux détaillés (DD-019).
  * Condition : Suite de référence ; 50 exécutions simultanées sur la configuration de référence ; accès limité comme pour NFR-057.
  * Vérification : Test automatisé de couverture des portées ; import des traces exportées dans un outil tiers conforme à OTLP.
  * Priorité : MUST (MVP).
  * Décision : DD-029 ; traces consultables par l'API au MVP ; export poussé vers un collecteur OTLP de l'adoptant à la 1.0 (BRD_NFR-017).
  * BRD couverts : BRD_FR-049, BRD_FR-050 (en partie) ; anticipe BRD_NFR-017 (SHOULD 1.0).
* `NFR-060` : Skwad doit exposer un point de vérification de santé qui signale l'indisponibilité de chacune de ses dépendances.
  * Mesure : Délai entre la perte d'une dépendance (base de données, moteur de conteneurs, GitHub, Slack, fournisseur de modèles déclaré) et son signalement ; informations exposées sans authentification.
  * Seuil : ≤ 60 s ; état global uniquement sans authentification (NFR-032), détail par dépendance réservé à l'opérateur plateforme authentifié.
  * Condition : Injection de pannes de chaque dépendance sur la configuration de référence.
  * Vérification : Test d'injection de panne automatisé.
  * Priorité : MUST (MVP).
  * Décision : DD-029 ; point de santé distinguant la disponibilité du service et sa capacité à traiter des exécutions.
  * BRD couverts : aucun BRD_NFR dédié ; appuie BRD_NFR-021 (reprise du service).

---

### Utilisabilité et accessibilité (Usability and Accessibility)

BRD couverts : BRD_NFR-020 ; BRD_NFR-018 (niveau A anticipé au MVP, AA à la 1.0).

* `NFR-061` : Skwad doit présenter en français et en anglais tous les textes de son interface web et tous les messages qu'il publie sur les canaux.
  * Mesure : Part des textes externalisés dans des ressources de traduction ; part des ressources traduites dans les deux langues ; textes non traduits ou codés en dur affichés sur les parcours de bout en bout.
  * Seuil : 100 % ; 100 % ; zéro dans chaque langue.
  * Condition : Interface web ; messages publiés sur GitHub et Slack (accusés, changements d'état, demandes de validation, confirmations, refus, relances) ; messages d'erreur de validation de la définition de l'usine (FR-021, FR-027) et de l'API ; hors contenus produits par les agents (NFR-062) et textes saisis par les utilisateurs.
  * Vérification : Contrôle automatisé des ressources en intégration continue (clés manquantes, textes codés en dur) ; suite de bout en bout rejouée en français et en anglais ; revue linguistique des nouveaux textes à chaque version.
  * Priorité : MUST (MVP).
  * Décision : DD-029 ; interface web dans la langue choisie par l'utilisateur, à défaut celle du navigateur, à défaut la langue par défaut de l'instance ; messages des canaux dans la langue du projet, déclarée dans la définition de l'usine au niveau de l'équipe ou du projet (DD-016), à défaut la langue de l'instance ; langue par défaut de l'instance : anglais, modifiable par l'opérateur plateforme ; API : codes d'erreur stables et messages selon la langue demandée par le client.
  * BRD couverts : BRD_NFR-020 (langues fixées par BRD_DD-025).
* `NFR-062` : Les contenus produits par les agents et publiés sur les canaux doivent être rédigés dans la langue du projet.
  * Mesure : Part des contenus d'agents publiés sur les canaux (questions de clarification, résumés, motifs d'échec) dans la langue du projet.
  * Seuil : ≥ 95 %.
  * Condition : Processus de référence ; échantillon d'au moins 40 intentions, 20 par langue, réparties entre GitHub et Slack.
  * Vérification : Détection automatique de la langue sur l'échantillon, vérifiée par revue humaine des écarts.
  * Priorité : MUST (MVP).
  * Décision : DD-029 ; la langue du projet est transmise aux étapes agent comme paramètre de l'étape (FR-029) et les instructions des processus de référence l'exigent.
  * BRD couverts : BRD_NFR-020 (messages publiés sur les canaux).
* `NFR-065` : L'interface web de Skwad ne doit présenter aucune violation des critères WCAG 2.2 de niveau A sur les parcours critiques des personas.
  * Mesure : Violations des critères de niveau A détectées sur les pages des parcours critiques.
  * Seuil : Zéro.
  * Condition : Parcours critiques des quatre personas (section Utilisateurs et personas), en français et en anglais (NFR-061).
  * Vérification : Tests automatisés d'accessibilité en intégration continue ; revue manuelle au clavier et au lecteur d'écran avant l'ouverture aux équipes pilotes.
  * Priorité : MUST (MVP).
  * Décision : DD-031 ; niveau AA à la 1.0 (BRD_NFR-018).
  * BRD couverts : BRD_NFR-018 (niveau A anticipé).

---

### Compatibilité et interopérabilité (Compatibility and Interoperability)

BRD couverts : BRD_NFR-013, BRD_NFR-014, BRD_NFR-015, BRD_NFR-016.

* `NFR-010` : Une définition de l'usine valide pour une version majeure du schéma doit rester activable sans modification par toutes les versions de Skwad qui prennent en charge cette version majeure.
  * Mesure : Définitions d'exemple et de référence refusées après une mise à jour de Skwad.
  * Seuil : Zéro refus à version majeure de schéma identique ; une version majeure retirée est annoncée dans les notes de version au moins une version mineure de Skwad à l'avance.
  * Condition : Exemples de FR-028 et processus de référence de chaque version publiée, rejoués sur la version suivante.
  * Vérification : Test de non-régression du schéma dans l'intégration continue de Skwad.
  * Priorité : MUST (MVP).
  * Décision : DD-015, DD-031 ; garantit qu'une mise à jour de Skwad ne casse pas la configuration des équipes.
  * BRD couverts : BRD_FR-011.
* `NFR-023` : Toute action disponible dans l'interface web doit l'être par l'API publique documentée de Skwad, et les événements des exécutions doivent être diffusés en continu par cette API.
  * Mesure : Part des actions de l'interface web disponibles par l'API ; délai de diffusion d'un événement.
  * Seuil : 100 % ; événement diffusé dans le délai de NFR-001.
  * Condition : Chaque version publiée ; description de l'API publiée avec la version ; les flux d'événements, de métriques et de traces de NFR-057 à NFR-059 en font partie.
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

* `NFR-063` : Skwad doit permettre de mener depuis GitHub.com et depuis Slack les parcours de soumission, de clarification, de notification et de validation d'une intention.
  * Mesure : Part des parcours de la suite de bout en bout réussis sur chaque canal ; appels à des API GitHub ou Slack non documentées ou annoncées comme retirées.
  * Seuil : 100 % sur GitHub.com et 100 % sur Slack ; zéro.
  * Condition : Organisation GitHub.com et espace de travail Slack de test ; parcours : soumission (FR-001, FR-002) et accusé (FR-004), clarification (FR-038, FR-039), notifications (FR-006 à FR-008), validation et confirmation (FR-122 à FR-127) ; chaque version publiée et chaque semaine sur la dernière version publiée ; GitHub Enterprise Server exclu (BRD_NFR-047, 1.0).
  * Vérification : Suite de tests d'intégration de bout en bout sur des espaces réels.
  * Priorité : MUST (MVP).
  * Décision : DD-029 ; exécution hebdomadaire pour détecter en 7 jours au plus une évolution des plateformes ; installation de l'application Slack par espace de travail, y compris dans une organisation Slack à plusieurs espaces.
  * BRD couverts : BRD_NFR-013, BRD_CON-005.
* `NFR-064` : Skwad ne doit exiger aucune modification du pipeline d'intégration et de déploiement de l'équipe ni en modifier les fichiers.
  * Mesure : Modifications du pipeline requises pour rattacher un dépôt et mener une intention jusqu'à la mise en production ; fichiers de pipeline modifiés par l'usine.
  * Seuil : Zéro ; zéro ; interaction limitée aux branches, demandes de fusion, commentaires, statuts et vérifications, événements du dépôt et réexécution des vérifications par l'API de la forge (FR-106).
  * Condition : Application de référence de DD-011 dotée d'un pipeline existant : workflows du dépôt GitHub et vérification publiée par un service d'intégration continue externe ; deux modes de fusion (FR-107) ; la protection de branche recommandée par FR-119 est un réglage du dépôt, non une modification du pipeline ; définitions de pipeline exclues du périmètre d'écriture (FR-071).
  * Vérification : Inspection de la procédure de rattachement documentée ; test automatisé comparant les empreintes des fichiers de pipeline avant le rattachement et après 10 exécutions menées jusqu'à la fusion.
  * Priorité : MUST (MVP).
  * Décision : DD-029 ; mise en production détectée par les événements de déploiement du dépôt lorsqu'ils existent, à défaut par la fusion dans une branche déclarée pour le projet.
  * BRD couverts : BRD_NFR-016.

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
  * Périmètre concerné : Backend et composants serveur de Skwad ; le code livré par l'usine n'est pas concerné (DD-008).
  * Non-négociabilité : Choix technologique fixé pour le MVP et la 1.0.
  * Catégorie : Technique.
  * Impact : Conception ; les SDK des environnements d'exécution d'agents (BRD_CON-006) doivent être utilisables depuis .NET, directement ou par un composant d'intégration ; qualité mesurée par NFR-009.

* `CON-002` : Au MVP, les environnements d'exécution des agents et les démonstrations provisionnées par Skwad sont des conteneurs du moteur de conteneurs de l'hôte Skwad.
  * Source : Décision du sponsor (DD-027).
  * Périmètre concerné : Isolation (EP-005), démonstration (EP-013 à EP-015).
  * Non-négociabilité : Valable pour le MVP ; Kubernetes (NFR-025) et les bacs à sable distants arrivent à la 1.0.
  * Catégorie : Technique.
  * Impact : Capacité bornée par l'hôte de référence (RSK-001) ; l'isolation doit être conçue derrière une interface permettant d'ajouter ces fournisseurs sans modifier les processus.

---

## Modèles de processus (Process Models)

Le processus cible de bout en bout est modélisé dans le BRD (section Modèles de processus). Vue de l'enchaînement des épics du MVP :

```mermaid
flowchart LR
    EP000[EP-000 Socle et moteur] -.-> EP001[EP-001 Administration]
    EP000 -.-> EP007
    EP001 -.-> EP004
    EP001 -.-> EP006
    EP001 -.-> EP002
    EP001 -.-> EP017
    EP002[EP-002 Définition de l'usine] --> EP003[EP-003 Processus de référence]
    EP003 --> EP007
    EP004[EP-004 Réception] --> EP006[EP-006 Clarification]
    EP006 --> EP007[EP-007 Orchestration]
    EP007 --> EP005[EP-005 Isolation]
    EP008[EP-008 Fournisseurs] -.-> EP007
    EP009[EP-009 Chronologie et journaux] -.-> EP007
    EP010[EP-010 Coûts et budgets] -.-> EP007
    EP011[EP-011 Contrôle des budgets] -.-> EP007
    EP005 --> EP012[EP-012 Validation automatisée]
    EP012 --> EP013[EP-013 Demande de fusion et démonstration]
    EP013 --> EP014[EP-014 CI de l'équipe et fusion]
    EP014 --> EP017[EP-017 Validation humaine]
    EP015[EP-015 Mode fusion par l'équipe] -.-> EP014
    EP016[EP-016 Conformité et adoption] -.-> EP004
    EP017 -->|rejet motivé| EP007
    EP017 -->|acceptation| EP014
    EP017 --> EP021[EP-021 Apprentissage]
    EP021 --> EP002
    EP018[EP-018 Délai] -.-> EP017
    EP019[EP-019 Provenance] -.-> EP014
    EP020[EP-020 Indicateurs de l'équipe] -.-> EP017
```

---

## Critères d'acceptation (Acceptance Criteria)

Rédigés au format Gherkin (Étant donné / Quand / Alors), comme dans le BRD ; les exigences `FR-###` suivent le format EARS. Chaque `AC-###` indique les `FR-###` couverts et, le cas échéant, les `BRD_AC-###` repris ou raffinés. Statut initial : Not Started.

### Critères : EP-001 Administration multi-équipes et audit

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

### Critères : EP-002 Définition de l'usine sous forme de fichiers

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
* `AC-031` : Étant donné une exécution démarrée avec la version issue de la révision R1, Quand une version issue de la révision R2, qui ne modifie ni les budgets ni le barème, est activée pendant l'exécution, Alors l'exécution termine avec R1 et sa page affiche R1.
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

* `AC-426` : Étant donné une définition de l'usine dont une étape déclare un déploiement vers l'environnement de production de l'équipe, Quand le concepteur d'usine intègre ce changement dans le dépôt d'usine, Alors Skwad refuse d'activer la nouvelle version en nommant l'étape et l'action.
  * Couvre : FR-281.
  * Statut : Not Started.
* `AC-444` : Étant donné un fichier de processus déclarant un départ en parallèle, trois branches à profil en lecture seule et une étape de jonction, Quand le concepteur d'usine valide la définition, Alors elle est valide et le graphe affiché montre les trois branches entre le départ et la jonction.
  * Couvre : FR-295.
  * Statut : Not Started.
* `AC-445` : Étant donné un fichier de processus dont une branche parallèle a un profil d'outils en lecture-écriture, Quand le concepteur d'usine valide la définition, Alors elle est invalide et le message nomme la branche.
  * Couvre : FR-295.
  * Statut : Not Started.
* `AC-448` : Étant donné un processus dont une étape appelle un processus de revue en liant toutes ses entrées requises, Quand le concepteur d'usine valide la définition, Alors elle est valide et la version du processus appelant change lorsque le processus de revue est modifié.
  * Couvre : FR-297.
  * Reprend : BRD_AC-204.
  * Statut : Not Started.
* `AC-449` : Étant donné un processus appelé qui appelle lui-même un autre processus, Quand le concepteur d'usine valide la définition, Alors elle est invalide et le message nomme l'étape d'appel en cause.
  * Couvre : FR-297.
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

### Critères : EP-004 Réception et suivi des intentions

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
* `AC-011` : Étant donné une intention soumise depuis GitHub, Quand son exécution est déclarée en échec, Alors Skwad publie dans l'issue d'origine un commentaire indiquant l'échec, l'étape en échec, la cause catégorisée, le constat ouvert principal et le lien de la page de l'exécution.
  * Couvre : FR-006, FR-008.
  * Reprend : BRD_AC-005.
  * Statut : Not Started.
* `AC-012` : Étant donné une intention soumise depuis l'interface web, Quand elle passe à l'état « production démarrée », Alors la page de l'intention affiche ce nouvel état et l'ajoute à l'historique.
  * Couvre : FR-006, FR-009.
  * Statut : Not Started.
* `AC-013` : Étant donné une intention issue d'une issue GitHub et ayant changé deux fois d'état, Quand un membre de l'équipe du projet consulte sa page, Alors la page affiche l'état courant, le projet, le lien vers l'issue et les deux changements d'état horodatés.
  * Couvre : FR-009.
  * Statut : Not Started.
* `AC-421` : Étant donné une intention issue d'une issue GitHub, Quand une personne extérieure à l'équipe du projet demande sa page, Alors Skwad refuse l'accès.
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
* `AC-078` : Étant donné une étape qui déclare le secret « cle-registre » absent de l'équipe, Quand l'exécution atteint cette étape, Alors l'exécution passe au statut « suspendue » avec un motif nommant « cle-registre », sans requête vers un modèle.
  * Couvre : FR-058.
  * Statut : Not Started.
* `AC-422` : Étant donné une exécution suspendue parce que le secret « cle-registre » déclaré par une étape était absent, Quand le secret est créé puis la reprise demandée, Alors l'étape démarre.
  * Couvre : FR-058.
  * Statut : Not Started.
* `AC-079` : Étant donné une exécution arrêtée par un membre habilité, Quand l'arrêt est enregistré, Alors en 60 s au plus son environnement isolé est libéré et ses accès temporaires ne permettent plus aucune opération.
  * Couvre : FR-059.
  * Reprend : BRD_AC-157.
  * Statut : Not Started.
* `AC-080` : Étant donné une exécution terminée, Quand 60 s se sont écoulées depuis la fin, Alors aucun environnement isolé ni accès temporaire ne subsiste pour cette exécution.
  * Couvre : FR-059.
  * Statut : Not Started.
* `AC-081` : Étant donné une exécution suspendue après sa 3e étape terminée, Quand l'exécution reste suspendue, Alors aucun environnement isolé n'existe pour elle.
  * Couvre : FR-060.
  * Statut : Not Started.
* `AC-423` : Étant donné une exécution suspendue après sa 3e étape terminée, Quand elle est reprise, Alors la 4e étape démarre dans un nouvel environnement contenant les résultats des étapes 1 à 3.
  * Couvre : FR-060.
  * Statut : Not Started.
* `AC-082` : Étant donné un projet dont la liste de destinations ne contient pas un hôte donné, Quand une étape tente de joindre cet hôte, Alors la connexion échoue et la tentative figure dans le journal de l'exécution.
  * Couvre : FR-061.
  * Statut : Not Started.
* `AC-083` : Étant donné une étape agent en cours, Quand on inspecte son environnement, Alors il ne contient aucun identifiant permettant d'écrire sur la forge ou de publier sur un canal, et le commit produit par l'étape est envoyé par Skwad avec la référence de l'exécution et de l'étape.
  * Couvre : FR-062.
  * Statut : Not Started.

### Critères : EP-006 Clarification et dérivation de la spécification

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

### Critères : EP-007 Orchestration des exécutions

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
* `AC-070` : Étant donné un projet dont le plafond de concurrence est de 3, Quand 5 intentions démarrent leur production, Alors 3 exécutions se déroulent simultanément dans des espaces de travail distincts et les 2 autres restent « en attente » avec le motif « file de concurrence » jusqu'à libération d'une place.
  * Couvre : FR-053.
  * Reprend : BRD_AC-028.
  * Statut : Not Started.
* `AC-071` : Étant donné deux exécutions en attente des intentions I1 puis I2, enregistrées dans cet ordre, Quand une place se libère, Alors l'exécution de I1 démarre, et la page de I2 affiche la position 1 dans la file.
  * Couvre : FR-053.
  * Statut : Not Started.
* `AC-072` : Étant donné un plafond d'instance de 4 et deux projets dont le plafond est de 3, Quand chacun des projets démarre 3 productions, Alors 4 exécutions se déroulent simultanément sur l'instance et 2 restent « en attente ».
  * Couvre : FR-054.
  * Statut : Not Started.
* `AC-446` : Étant donné une exécution qui atteint un départ en parallèle de trois branches, Quand les branches s'exécutent, Alors la troisième démarre avant la fin de la première et l'étape de jonction ne démarre qu'après la fin des trois.
  * Couvre : FR-296.
  * Reprend : BRD_AC-201.
  * Statut : Not Started.
* `AC-447` : Étant donné trois branches parallèles dont une échoue, Quand l'étape de jonction démarre, Alors elle reçoit l'échec avec les deux autres résultats et son résultat agrégé n'est pas un succès.
  * Couvre : FR-296.
  * Reprend : BRD_AC-202.
  * Statut : Not Started.
* `AC-450` : Étant donné une exécution dont une étape appelle un processus de revue de deux étapes, Quand l'exécution atteint cette étape, Alors les deux étapes de la revue figurent au journal et sur la page de l'exécution sous l'étape appelante, et le processus appelant suit la transition correspondant à l'issue renvoyée.
  * Couvre : FR-298.
  * Reprend : BRD_AC-203.
  * Statut : Not Started.
* `AC-451` : Étant donné une exécution en échec pendant la seconde étape d'un processus appelé, Quand un concepteur d'usine demande sa reprise, Alors l'exécution repart de cette seconde étape sans réexécuter la première.
  * Couvre : FR-298.
  * Statut : Not Started.

* `AC-452` : Étant donné une exécution dont une étape agent est en cours, Quand un concepteur d'usine la met en pause, Alors l'étape se termine, aucune étape suivante ne démarre, l'exécution affiche « en pause », son environnement est libéré et sa place dans le plafond de concurrence est rendue à la file.
  * Couvre : FR-299.
  * Reprend : BRD_AC-024.
  * Statut : Not Started.
* `AC-453` : Étant donné une exécution en pause dans un projet dont le plafond de concurrence est atteint, Quand l'opérateur plateforme la reprend, Alors elle passe « en attente » avec le motif « file de concurrence », puis repart à la première étape non terminée dès qu'une place se libère, et la chronologie affiche la pause, la demande de reprise et le redémarrage avec leur auteur et leur horodatage.
  * Couvre : FR-299.
  * Statut : Not Started.
* `AC-454` : Étant donné une exécution dont l'étape d'implémentation est en cours, Quand un concepteur d'usine envoie une consigne « au prochain tour », Alors la chronologie affiche l'accusé « reçue » puis l'accusé « appliquée » avant la prochaine action de l'agent, et le journal d'audit contient la consigne avec son auteur.
  * Couvre : FR-300.
  * Reprend : BRD_AC-027.
  * Statut : Not Started.
* `AC-455` : Étant donné une exécution dont l'étape en cours exécute les scénarios et dont aucune boucle de correction ne suit, Quand un concepteur d'usine envoie une consigne puis que l'exécution se termine, Alors la consigne est affichée « sans effet » dans la chronologie.
  * Couvre : FR-300.
  * Statut : Not Started.
* `AC-456` : Étant donné une exécution dont une revue est en cours, Quand un client de l'API adresse une consigne à l'un de ses relecteurs, Alors la demande est rejetée avec un motif et aucune consigne n'atteint le relecteur.
  * Couvre : FR-301.
  * Statut : Not Started.
* `AC-457` : Étant donné 12 exécutions en cours sur l'instance, dont 3 attendent une décision humaine, Quand l'opérateur plateforme arrête toutes les exécutions de l'instance avec un motif et le blocage des démarrages, Alors les 12 exécutions passent à l'état « arrêtée » en 60 secondes au plus sans nouvelle requête vers un modèle, les démonstrations restent accessibles et l'arrêt figure au journal d'audit.
  * Couvre : FR-302, FR-303.
  * Reprend : BRD_AC-205.
  * Statut : Not Started.
* `AC-458` : Étant donné des démarrages bloqués sur l'instance, Quand une intention est étiquetée puis que l'opérateur rouvre les démarrages, Alors l'exécution reste « en attente » avec le motif « démarrages bloqués » jusqu'à la réouverture, puis démarre.
  * Couvre : FR-303.
  * Statut : Not Started.

### Critères : EP-008 Fournisseurs et environnements d'exécution d'agents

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
* `AC-277` : Étant donné un projet dont tous les comptes du fournisseur requis sont au plafond, Quand une étape agent doit démarrer, Alors l'exécution passe « en attente » et sa page affiche le fournisseur, le motif « quota » et l'échéance prévue.
  * Couvre : FR-185.
  * Statut : Not Started.
* `AC-424` : Étant donné une exécution « en attente » parce que tous les comptes du fournisseur requis sont au plafond, Quand un compte redevient éligible, Alors l'étape démarre sans intervention.
  * Couvre : FR-185.
  * Statut : Not Started.
* `AC-278` : Étant donné un projet dont le délai maximal d'attente est de 60 min, Quand une exécution reste 60 min « en attente » d'un compte, Alors elle passe « suspendue », son environnement est libéré et les concepteurs d'usine sont notifiés avec le fournisseur, les comptes limités et l'échéance.
  * Couvre : FR-186.
  * Statut : Not Started.
* `AC-425` : Étant donné une exécution suspendue après 60 min d'attente d'un compte d'IA, Quand un compte redevient éligible, Alors elle reprend à la première étape non terminée.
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
* `AC-429` : Étant donné trois exécutions suspendues, la première pour budget atteint, la deuxième pour coût non mesurable et la troisième pour secret manquant, Quand un compte d'IA éligible du fournisseur requis devient disponible, Alors les trois exécutions restent « suspendues » et aucune étape ne démarre avant une demande de reprise.
  * Couvre : FR-283.
  * Statut : Not Started.
* `AC-430` : Étant donné un projet dont la définition de l'usine ne fixe aucun délai maximal d'attente, Quand une exécution reste 60 min « en attente » d'un compte d'IA, Alors elle passe « suspendue ».
  * Couvre : FR-284.
  * Statut : Not Started.
* `AC-431` : Étant donné un projet dont la définition de l'usine fixe un délai maximal d'attente de 120 min, Quand une exécution reste « en attente » d'un compte d'IA, Alors elle est toujours « en attente » après 90 min et passe « suspendue » à 120 min.
  * Couvre : FR-284.
  * Statut : Not Started.

### Critères : EP-009 à EP-011 Observabilité et gouvernance des coûts

* `AC-285` : Étant donné une exécution en cours affichée dans l'interface, Quand une étape se termine, Alors la chronologie affiche, sans action de l'utilisateur, la fin de l'étape avec son statut, sa durée, son agent, son modèle et son coût.
  * Couvre : FR-192, FR-193.
  * Reprend : BRD_AC-053.
  * Statut : Not Started.
* `AC-286` : Étant donné une exécution suspendue pour budget atteint puis reprise par un concepteur d'usine après une demande de clarification à laquelle le porteur a répondu, Quand un observateur de l'équipe consulte sa chronologie, Alors il voit dans l'ordre la réponse du porteur, la suspension avec son motif et le budget en cause, puis la reprise avec son auteur, chacune horodatée.
  * Couvre : FR-192.
  * Statut : Not Started.
* `AC-287` : Étant donné un client de l'API abonné au flux d'événements d'une exécution de son équipe, Quand une étape agent de cette exécution se termine, Alors il reçoit dans le délai de NFR-001 un événement portant le statut, la durée, l'agent, le modèle, le coût et sa qualification de l'étape.
  * Couvre : FR-193.
  * Statut : Not Started.
* `AC-288` : Étant donné une exécution au budget de 20 USD d'un projet au budget mensuel de 500 USD, dont l'étape en cours a un budget de 2 USD, Quand un membre de l'équipe ouvre la page de l'exécution, Alors il voit pour chacun de ces budgets et pour celui de l'équipe le montant, la consommation et le montant restant.
  * Couvre : FR-194.
  * Statut : Not Started.
* `AC-289` : Étant donné une exécution terminée comprenant une étape agent et une commande déterministe, Quand un membre de l'équipe ouvre leurs journaux depuis la chronologie, Alors le journal de l'étape agent présente les instructions, les messages, les appels d'outils et leurs résultats, et celui de la commande présente la commande et sa sortie.
  * Couvre : FR-195.
  * Statut : Not Started.
* `AC-290` : Étant donné une étape agent en cours, Quand un concepteur d'usine ouvre son journal, Alors les nouveaux messages et appels d'outils s'y ajoutent sans action de sa part dans le délai de NFR-042.
  * Couvre : FR-195.
  * Statut : Not Started.
* `AC-291` : Étant donné une étape dont la sortie contient la valeur d'un secret déclaré, Quand un utilisateur habilité consulte le journal de l'étape, Alors la valeur du secret est masquée.
  * Couvre : FR-196.
  * Reprend : BRD_AC-054.
  * Statut : Not Started.
* `AC-292` : Étant donné un agent qui recopie dans un message la clé de son compte d'IA, Quand l'événement correspondant est enregistré, diffusé par l'API puis affiché dans la chronologie, Alors aucune de ces sorties ni le stockage des journaux ne contient la valeur de la clé et chacune affiche à sa place le masque portant le nom du secret.
  * Couvre : FR-196.
  * Statut : Not Started.
* `AC-293` : Étant donné une exécution terminée depuis 7 jours, Quand un utilisateur habilité consulte le journal de l'une de ses étapes, Alors les échanges de l'agent, les commandes et leurs sorties sont affichés.
  * Couvre : FR-197.
  * Reprend : BRD_AC-133.
  * Statut : Not Started.
* `AC-294` : Étant donné une livraison acceptée issue de deux exécutions, Quand le porteur consulte la livraison, Alors Skwad affiche un coût d'IA égal à la somme des coûts des deux exécutions.
  * Couvre : FR-198.
  * Reprend : BRD_AC-055.
  * Statut : Not Started.
* `AC-295` : Étant donné une exécution dont trois étapes agent ont coûté 1,20 USD et 0,80 USD avec le modèle A et 0,50 USD avec le modèle B, Quand un membre de l'équipe consulte l'exécution, Alors il voit 2,00 USD pour le modèle A, 0,50 USD pour le modèle B et 2,50 USD pour l'exécution.
  * Couvre : FR-198.
  * Statut : Not Started.
* `AC-296` : Étant donné une étape dont l'environnement d'exécution d'agents ne reporte pas le coût et pour laquelle ni volume consommé ni barème ne sont disponibles, Quand un utilisateur consulte cette étape, Alors son coût est affiché « non mesuré » et non comme nul.
  * Couvre : FR-199.
  * Reprend : BRD_AC-056.
  * Statut : Not Started.
* `AC-297` : Étant donné une exécution dont une étape a un coût mesuré de 1,00 USD, une autre un coût estimé de 0,40 USD et une troisième un coût non mesuré, Quand un membre de l'équipe consulte l'exécution, Alors le total affiché est 1,40 USD avec les mentions « estimé » et « incomplet (1 étape non mesurée) ».
  * Couvre : FR-199.
  * Statut : Not Started.
* `AC-298` : Étant donné une étape exécutée avec un environnement d'exécution d'agents qui rapporte les tokens consommés sans coût, et un barème de prix configuré pour le modèle, Quand l'étape se termine, Alors son coût, calculé à partir des tokens et du barème, est affiché avec la mention « estimé ».
  * Couvre : FR-200.
  * Reprend : BRD_AC-141.
  * Statut : Not Started.
* `AC-299` : Étant donné une étape dont le coût estimé en cours d'étape est de 0,90 USD, Quand l'environnement rapporte à la fin de l'étape un coût de 1,00 USD, Alors l'étape affiche 1,00 USD « mesuré » et la consommation des budgets applicables est corrigée de 0,10 USD.
  * Couvre : FR-200.
  * Statut : Not Started.
* `AC-300` : Étant donné un barème déclaré au niveau de l'équipe à 3 USD par million de tokens d'entrée pour un modèle, redéfini à 2 USD pour le projet P, Quand une étape de P consomme un million de tokens d'entrée sans coût rapporté, Alors son coût est affiché 2,00 USD « estimé ».
  * Couvre : FR-201.
  * Statut : Not Started.
* `AC-301` : Étant donné un changement du dépôt d'usine qui déclare un prix négatif pour un modèle, Quand Skwad valide la définition, Alors l'activation est refusée avec le fichier, l'emplacement et le motif, et la version active est conservée.
  * Couvre : FR-201.
  * Statut : Not Started.
* `AC-302` : Étant donné un changement qui affecte une étape d'un processus actif à un modèle sans barème, servi par un environnement qui ne rapporte pas le coût de ce fournisseur, Quand Skwad valide la définition, Alors l'activation est refusée en nommant l'étape et le modèle.
  * Couvre : FR-202.
  * Statut : Not Started.
* `AC-303` : Étant donné un opérateur plateforme, Quand il fixe un budget mensuel pour une équipe, Alors le budget et la consommation courante de l'équipe s'affichent dans les paramètres de l'équipe.
  * Couvre : FR-203.
  * Reprend : BRD_AC-060.
  * Statut : Not Started.
* `AC-304` : Étant donné une équipe au budget mensuel de 1 000 USD dont la consommation d'octobre atteint 1 000 USD, Quand une étape agent émet sa première requête le 1er novembre dans le fuseau horaire de l'équipe, Alors la consommation affichée est celle de novembre seule et la requête n'est pas bloquée par le budget d'octobre.
  * Couvre : FR-203.
  * Statut : Not Started.
* `AC-305` : Étant donné un concepteur d'usine, Quand il fixe un budget de 500 unités monétaires pour un projet, Alors le budget et la consommation courante du projet s'affichent dans les paramètres du projet.
  * Couvre : FR-204.
  * Reprend : BRD_AC-098.
  * Statut : Not Started.
* `AC-306` : Étant donné un projet dont le budget par exécution est fixé à 20 unités monétaires, Quand une nouvelle exécution de ce projet démarre, Alors le budget affiché pour cette exécution est de 20 unités monétaires.
  * Couvre : FR-205.
  * Reprend : BRD_AC-099.
  * Statut : Not Started.
* `AC-307` : Étant donné un projet doté d'un processus actif et une définition qui ne déclare de budget par exécution ni pour l'équipe ni pour ce projet, Quand Skwad valide la définition, Alors l'activation est refusée en nommant le projet.
  * Couvre : FR-206.
  * Statut : Not Started.
* `AC-308` : Étant donné une exécution suspendue après avoir atteint son budget de 20 USD, Quand un changement approuvé porte le budget par exécution du projet à 30 USD puis qu'un concepteur d'usine demande la reprise, Alors l'exécution reprend avec la version de la définition qu'elle utilisait et un budget de 30 USD.
  * Couvre : FR-207.
  * Statut : Not Started.
* `AC-309` : Étant donné une exécution dont le budget est atteint par le coût estimé de ses étapes, Quand l'étape agent suivante doit démarrer, Alors l'exécution est suspendue sans requête vers un modèle.
  * Couvre : FR-208, FR-209.
  * Reprend : BRD_AC-172.
  * Statut : Not Started.
* `AC-310` : Étant donné une étape agent en cours au coût estimé dans un projet au budget mensuel de 500 USD, Quand l'étape émet une requête estimée à 0,30 USD, Alors la consommation du projet affichée augmente de 0,30 USD avec la mention « estimé » avant la fin de l'étape.
  * Couvre : FR-208.
  * Statut : Not Started.
* `AC-311` : Étant donné une exécution dont le budget est atteint, Quand l'usine s'apprête à émettre une nouvelle requête vers un modèle, Alors l'exécution est suspendue sans émettre la requête.
  * Couvre : FR-209.
  * Reprend : BRD_AC-062.
  * Statut : Not Started.
* `AC-312` : Étant donné un projet dont l'exécution A porte la consommation mensuelle au budget du projet alors que l'exécution B est en étape agent et l'exécution C attend une décision de validation, Quand B s'apprête à émettre sa requête suivante, Alors B est suspendue sans émettre la requête et C conserve son statut.
  * Couvre : FR-209.
  * Statut : Not Started.
* `AC-313` : Étant donné une exécution au budget de 5 USD consommé à 4,90 USD, Quand une requête déjà émise porte sa consommation à 5,20 USD, Alors l'exécution est suspendue avant toute autre requête et sa page, sa chronologie et la notification de suspension indiquent un dépassement de 0,20 USD.
  * Couvre : FR-210.
  * Statut : Not Started.
* `AC-314` : Étant donné une exécution dont le budget est atteint, Quand l'usine la suspend, Alors l'opérateur plateforme reçoit une notification désignant l'exécution et le budget atteint.
  * Couvre : FR-211.
  * Reprend : BRD_AC-116.
  * Statut : Not Started.
* `AC-315` : Étant donné une exécution suspendue parce que son budget est atteint, Quand l'usine enregistre la suspension, Alors le porteur d'intention reçoit une notification désignant l'exécution et le budget atteint.
  * Couvre : FR-211.
  * Reprend : BRD_AC-126.
  * Statut : Not Started.
* `AC-316` : Étant donné une exécution soumise à un budget et une étape agent dont l'environnement ne rapporte pas le coût, sans barème configuré, Quand l'usine atteint cette étape, Alors l'étape ne démarre pas, aucune requête n'est émise vers un modèle et l'exécution est suspendue avec le motif « coût non mesurable ».
  * Couvre : FR-212.
  * Reprend : BRD_AC-142.
  * Statut : Not Started.
* `AC-317` : Étant donné une étape agent en cours dont l'environnement cesse de rapporter coût et volumes, Quand une requête se termine sans aucun report, Alors l'usine n'émet plus de requête, l'exécution passe « suspendue » avec le motif « coût non mesurable » et le coût de la requête est affiché « non mesuré ».
  * Couvre : FR-213.
  * Statut : Not Started.
* `AC-318` : Étant donné une étape agent refusée pour coût non mesurable, Quand l'usine suspend l'exécution, Alors le porteur et le concepteur d'usine reçoivent une notification portant le motif « coût non mesurable ».
  * Couvre : FR-214.
  * Reprend : BRD_AC-186.
  * Statut : Not Started.
* `AC-319` : Étant donné une exécution suspendue parce que le budget mensuel de son équipe est atteint, Quand un concepteur d'usine demande sa reprise sans que ce budget ait été relevé, Alors la reprise est refusée en nommant le budget de l'équipe, l'exécution reste « suspendue » et le refus figure au journal d'audit.
  * Couvre : FR-215.
  * Statut : Not Started.
* `AC-320` : Étant donné une exécution suspendue pour coût non mesurable faute de barème pour le modèle de l'étape, Quand un changement approuvé déclare ce barème puis qu'un opérateur plateforme demande la reprise, Alors l'étape démarre et son coût est affiché « estimé ».
  * Couvre : FR-207, FR-215.
  * Statut : Not Started.
* `AC-321` : Étant donné un concepteur d'usine dont le compte Slack est associé, Quand une exécution de son équipe est suspendue pour budget atteint, Alors il reçoit un message direct Slack et la notification figure dans sa liste de notifications de l'interface web avec un lien vers l'exécution.
  * Couvre : FR-216.
  * Statut : Not Started.
* `AC-432` : Étant donné un projet au budget mensuel de 500 USD, Quand l'usine suspend une exécution parce que la consommation mensuelle du projet atteint 500 USD, Alors la page de l'exécution affiche le motif « budget atteint » avec le niveau « projet », le montant de 500 USD et la consommation de 500 USD.
  * Couvre : FR-285.
  * Statut : Not Started.
* `AC-433` : Étant donné une exécution qui exécute la commande de construction déterministe de son processus, Quand une autre exécution porte la consommation de leur projet au budget du projet, Alors la commande se termine, l'exécution reste « en cours » jusqu'au démarrage de son étape agent suivante et elle est alors suspendue sans émettre de requête.
  * Couvre : FR-286.
  * Statut : Not Started.
* `AC-434` : Étant donné une exécution en attente d'une décision de validation dont le budget d'équipe vient d'être atteint, Quand le porteur enregistre son acceptation, Alors la décision est enregistrée et l'exécution n'est suspendue qu'au démarrage de sa prochaine étape agent.
  * Couvre : FR-286.
  * Statut : Not Started.
* `AC-435` : Étant donné une équipe dont le budget de la période est atteint et un projet dont le plafond de concurrence n'est pas atteint, Quand une nouvelle exécution du projet démarre, Alors elle passe « en cours » sans être placée en file, puis passe « suspendue » avec le motif « budget atteint » au démarrage de sa première étape agent, sans requête vers un modèle.
  * Couvre : FR-287.
  * Statut : Not Started.
* `AC-443` : Étant donné un projet dont le budget de la période est atteint, Quand une intention de ce projet atteint une étape de dérivation de la spécification, Alors l'étape ne démarre pas, aucune requête n'est émise vers un modèle et le porteur ainsi que les concepteurs d'usine sont notifiés du budget atteint.
  * Couvre : FR-294.
  * Statut : Not Started.

### Critères : EP-012 Validation automatisée et dossier de preuves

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

### Critères : EP-013 à EP-015 Livraison, démonstration et intégrité de la fusion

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

* `AC-427` : Étant donné une demande de validation ouverte dont la démonstration a été détruite à l'échéance de 7 jours, Quand la relance suivante est publiée, Alors elle indique que la démonstration a expiré et donne le lien pour la redéployer.
  * Couvre : FR-282.
  * Statut : Not Started.
* `AC-428` : Étant donné une démonstration expirée d'une livraison prête à valider de révision R, Quand le porteur demande son redéploiement depuis la page de la livraison, Alors une nouvelle démonstration exposant R est disponible et la demande de validation reste ouverte.
  * Couvre : FR-282.
  * Statut : Not Started.

### Critères : EP-016 Domaines réglementés et signal d'adoption

* `AC-399` : Étant donné un opérateur plateforme qui crée le projet « dossiers-patients » sans répondre à la question du domaine réglementé, Quand il valide le formulaire, Alors la création est refusée avec le motif « indiquez si le projet relève d'un domaine réglementé » et, une fois la réponse « oui » et le libellé « santé » saisis, le projet est créé et une entrée d'audit nomme l'opérateur, le projet et la déclaration.
  * Couvre : FR-267.
  * Statut : Not Started.
* `AC-400` : Étant donné un projet déclaré comme relevant du domaine « santé » dont une livraison a déjà un dossier de preuves, Quand l'opérateur plateforme retire la déclaration, Alors une entrée d'audit nomme l'opérateur et la modification, les pages du projet n'affichent plus l'avertissement et le dossier de preuves déjà produit le contient toujours.
  * Couvre : FR-267, FR-270.
  * Statut : Not Started.
* `AC-401` : Étant donné un projet déclaré comme relevant du domaine « santé », Quand le porteur ouvre la page d'une intention de ce projet, Alors un avertissement indiquant que la qualification réglementaire incombe à l'organisation adoptante est affiché avec le libellé « santé ».
  * Couvre : FR-268.
  * Statut : Not Started.
* `AC-402` : Étant donné un projet déclaré comme ne relevant pas d'un domaine réglementé, Quand le porteur ouvre la page d'une intention puis celle d'une livraison de ce projet, Alors aucun avertissement de domaine réglementé n'est affiché.
  * Couvre : FR-268, FR-269.
  * Statut : Not Started.
* `AC-403` : Étant donné un projet déclaré comme relevant d'un domaine réglementé, Quand le porteur ouvre une livraison de ce projet, Alors un avertissement indiquant que la qualification réglementaire incombe à l'organisation adoptante est affiché.
  * Couvre : FR-269.
  * Reprend : BRD_AC-085.
  * Statut : Not Started.
* `AC-404` : Étant donné une livraison d'un projet déclaré comme relevant du domaine « finance », Quand un membre de l'équipe télécharge l'archive de son dossier de preuves, Alors l'archive contient l'avertissement, le libellé « finance » et la date de la déclaration.
  * Couvre : FR-270.
  * Statut : Not Started.
* `AC-405` : Étant donné un projet déclaré comme relevant d'un domaine réglementé, Quand l'usine ouvre la demande de fusion en brouillon d'une livraison de ce projet, Alors sa description contient l'avertissement à côté du lien de la page de l'intention.
  * Couvre : FR-271.
  * Statut : Not Started.
* `AC-406` : Étant donné une instance nouvellement installée, Quand aucun opérateur n'a activé le signal d'adoption, Alors aucune donnée d'adoption n'est transmise hors de l'instance.
  * Couvre : FR-272.
  * Reprend : BRD_AC-087.
  * Statut : Not Started.
* `AC-407` : Étant donné une instance dont le signal d'adoption est désactivé, Quand l'opérateur plateforme la met à jour vers une nouvelle version puis qu'un mois calendaire se termine, Alors le signal est toujours désactivé et aucune donnée d'adoption n'est transmise hors de l'instance.
  * Couvre : FR-272.
  * Statut : Not Started.
* `AC-408` : Étant donné un concepteur d'usine sans rôle d'opérateur plateforme, Quand il demande l'activation du signal d'adoption par l'API, Alors la demande est refusée, le signal reste désactivé et une entrée d'audit nomme l'auteur et le refus.
  * Couvre : FR-273.
  * Statut : Not Started.
* `AC-409` : Étant donné un opérateur plateforme sur l'aperçu du signal d'adoption, Quand il confirme l'activation, Alors le signal est activé, une entrée d'audit nomme l'opérateur et l'horodatage, et aucune donnée n'est transmise avant la fin du mois calendaire en cours.
  * Couvre : FR-273.
  * Statut : Not Started.
* `AC-410` : Étant donné un opérateur plateforme sur l'écran d'activation du signal d'adoption, Quand il ouvre l'aperçu, Alors Skwad affiche le contenu exact du prochain signal sans rien transmettre hors de l'instance.
  * Couvre : FR-274.
  * Reprend : BRD_AC-101.
  * Statut : Not Started.
* `AC-411` : Étant donné une instance en version 1.0.0 dont 4 intentions ont été validées depuis le début du mois en cours, Quand l'opérateur plateforme ouvre l'aperçu, Alors l'aperçu présente l'identifiant anonyme de l'instance, la version « 1.0.0 », le nombre 4 avec la mention qu'il sera arrêté à la fin du mois, l'adresse du service de réception et la fréquence mensuelle.
  * Couvre : FR-274.
  * Statut : Not Started.
* `AC-412` : Étant donné une instance dont le signal du mois écoulé est en attente d'une nouvelle tentative, Quand l'opérateur plateforme désactive le signal d'adoption, Alors aucune tentative n'est plus effectuée, une entrée d'audit nomme l'opérateur et l'historique indique le signal comme abandonné.
  * Couvre : FR-275.
  * Statut : Not Started.
* `AC-413` : Étant donné une instance dont l'opérateur plateforme a activé le signal d'adoption, Quand un mois calendaire se termine, Alors le signal transmis ne contient qu'un identifiant anonyme d'instance, la version de Skwad et le nombre d'intentions validées dans le mois.
  * Couvre : FR-276.
  * Reprend : BRD_AC-090.
  * Statut : Not Started.
* `AC-414` : Étant donné une instance dont le signal est activé et qui n'a validé aucune intention en mars, Quand le mois de mars se termine, Alors un signal portant le nombre 0 est transmis dans les 24 h, sans cookie ni en-tête contenant le nom d'hôte, le domaine ou un utilisateur de l'instance.
  * Couvre : FR-276.
  * Statut : Not Started.
* `AC-415` : Étant donné deux instances installées depuis la même image avec la même configuration et le même nom d'hôte, Quand leurs opérateurs ouvrent l'aperçu, Alors les deux identifiants anonymes diffèrent et aucun ne contient le nom d'hôte, le domaine ou le nom d'une équipe.
  * Couvre : FR-277.
  * Statut : Not Started.
* `AC-416` : Étant donné une instance dont le signal est activé, Quand l'opérateur plateforme régénère l'identifiant anonyme, Alors l'aperçu présente le nouvel identifiant, le prochain signal le porte et une entrée d'audit nomme l'opérateur et la régénération.
  * Couvre : FR-277.
  * Statut : Not Started.
* `AC-417` : Étant donné en mars une intention A acceptée le 5, une intention B acceptée le 10, invalidée le 12 puis acceptée de nouveau le 14, une intention C acceptée le 20 puis invalidée le 25 sans nouvelle acceptation et une intention D acceptée le 28 février, Quand le signal de mars est calculé, Alors il porte le nombre 2.
  * Couvre : FR-278.
  * Statut : Not Started.
* `AC-418` : Étant donné une instance dont le signal est activé et un service de réception injoignable pendant 10 jours après la fin de mars, Quand les exécutions se poursuivent et que la fin d'avril arrive, Alors aucune exécution n'est retardée, l'historique indique le signal de mars abandonné après 7 jours et le signal d'avril ne porte que le nombre d'avril.
  * Couvre : FR-279, FR-280.
  * Statut : Not Started.
* `AC-419` : Étant donné une instance dont trois signaux mensuels ont été transmis, Quand l'opérateur plateforme consulte l'historique des signaux, Alors chaque signal est présenté avec sa date, son contenu exact et le résultat « transmis ».
  * Couvre : FR-280.
  * Statut : Not Started.
* `AC-420` : Étant donné un responsable d'équipe sans rôle d'opérateur plateforme, Quand il demande l'historique des signaux d'adoption, Alors l'accès est refusé.
  * Couvre : FR-280.
  * Statut : Not Started.
* `AC-442` : Étant donné une instance dont le signal est activé et un service de réception qui refuse toutes les transmissions, Quand Skwad retente la transmission du signal du mois, Alors chaque intervalle entre deux tentatives reçues par le service est supérieur au précédent et aucune tentative n'intervient plus de 7 jours après la première.
  * Couvre : FR-293.
  * Statut : Not Started.

### Critères : EP-017 Validation humaine et file des décisions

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
* `AC-193` : Étant donné un message Slack présentant la révision R1 et une demande de validation ouverte depuis pour la révision R2 (EP-013 à EP-015), Quand le porteur clique sur « Accepter » dans le message de R1, Alors Skwad n'enregistre aucune décision et lui indique que la révision R2 attend sa décision.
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

### Critères : EP-018 à EP-020 Mesure des indicateurs clés

* `AC-359` : Étant donné un responsable d'équipe, Quand il enregistre une référence de délai de 240 heures mesurée sur les 90 jours précédant l'adoption, Alors la référence, sa méthode et sa période apparaissent dans la page Indicateurs de l'équipe.
  * Couvre : FR-240.
  * Reprend : BRD_AC-080.
  * Statut : Not Started.
* `AC-360` : Étant donné un utilisateur ayant le rôle porteur d'intention sans le rôle responsable d'équipe, Quand il tente d'enregistrer la référence de délai de son équipe, Alors Skwad refuse l'action et inscrit la tentative au journal d'audit.
  * Couvre : FR-240.
  * Statut : Not Started.
* `AC-361` : Étant donné un responsable d'équipe, Quand il enregistre une référence de délai sans méthode, Alors Skwad refuse l'enregistrement en désignant le champ « méthode » et aucune référence n'est enregistrée.
  * Couvre : FR-240.
  * Statut : Not Started.
* `AC-362` : Étant donné une équipe sans référence de délai, Quand sa première intention est enregistrée puis que le responsable d'équipe consulte la page Indicateurs, Alors le responsable d'équipe a été signalé et la page affiche le délai médian avec la mention « référence manquante » à la place de l'écart.
  * Couvre : FR-241.
  * Statut : Not Started.
* `AC-363` : Étant donné une référence de 240 heures remplacée le 2027-02-15 par une référence de 200 heures avec un motif, Quand le responsable d'équipe consulte les indicateurs de janvier puis de février 2027, Alors l'écart de janvier est calculé sur 240 heures, celui de février sur 200 heures, l'historique affiche les deux versions et le remplacement figure au journal d'audit.
  * Couvre : FR-242.
  * Statut : Not Started.
* `AC-364` : Étant donné un projet dont la définition de l'usine déclare l'environnement de production « production », Quand la définition est activée, Alors la page du projet indique que la mise en production est datée par les déploiements réussis vers « production ».
  * Couvre : FR-243.
  * Statut : Not Started.
* `AC-365` : Étant donné un projet déclarant l'environnement « production » et une livraison acceptée fusionnée à 10 h, Quand la forge signale à 11 h 30 le succès d'un déploiement vers « production » d'une révision descendante de la révision fusionnée, Alors la mise en production est datée de 11 h 30, l'intention passe à l'état « mise en production » et ce changement d'état est publié sur le canal d'origine.
  * Couvre : FR-244.
  * Statut : Not Started.
* `AC-366` : Étant donné ce même projet et une livraison fusionnée, Quand la forge signale un déploiement réussi vers « préproduction » puis un déploiement en échec vers « production », Alors aucune mise en production n'est datée et la page de l'intention affiche « fusionnée, déploiement attendu ».
  * Couvre : FR-244.
  * Statut : Not Started.
* `AC-367` : Étant donné un projet sans environnement de production déclaré, Quand la demande de fusion d'une livraison acceptée est fusionnée, Alors la mise en production est datée par la fusion, l'intention passe à l'état « mise en production » et sa page porte la mention « approximation par la fusion ».
  * Couvre : FR-245.
  * Statut : Not Started.
* `AC-368` : Étant donné un projet déclarant l'environnement « production » et une livraison fusionnée depuis 14 jours sans déploiement réussi vers cet environnement, Quand le délai d'observation expire, Alors la mise en production est datée par la fusion avec la mention « approximation par la fusion (déploiement non observé) » et le concepteur d'usine et le responsable d'équipe sont signalés.
  * Couvre : FR-246.
  * Statut : Not Started.
* `AC-369` : Étant donné une référence de 240 heures et des livraisons mises en production dans le mois avec un délai médian de 110 heures, Quand le responsable d'équipe consulte l'indicateur BG-001 dans la page Indicateurs de l'équipe, Alors Skwad affiche un délai médian de 110 heures et un écart de −54 % par rapport à la référence.
  * Couvre : FR-247.
  * Reprend : BRD_AC-081.
  * Statut : Not Started.
* `AC-370` : Étant donné un projet dont le pipeline n'expose pas d'événement de déploiement et pour lequel aucun environnement de production n'est donc déclaré, Quand le responsable d'équipe consulte l'indicateur BG-001 dans la page Indicateurs de l'équipe, Alors le délai médian est calculé à partir des dates de fusion et l'indicateur porte la mention « approximation par la fusion ».
  * Couvre : FR-245, FR-247.
  * Reprend : BRD_AC-093.
  * Statut : Not Started.
* `AC-371` : Étant donné une équipe dont 8 intentions ont été mises en production dans le mois, dont 3 datées par la fusion, Quand le responsable d'équipe consulte l'indicateur BG-001, Alors Skwad affiche le délai médian des 8 intentions avec les mentions « effectif insuffisant » et « approximation par la fusion : 3 délais sur 8 ».
  * Couvre : FR-247.
  * Statut : Not Started.
* `AC-372` : Étant donné 10 intentions mises en production dans le mois, dont une intention de correction créée automatiquement et une livraison fusionnée sans acceptation, Quand le responsable d'équipe consulte l'indicateur BG-001, Alors le délai médian porte sur 8 intentions et Skwad affiche le nombre de chacune des deux catégories exclues.
  * Couvre : FR-248.
  * Statut : Not Started.
* `AC-373` : Étant donné une intention d'origine soumise le 1er du mois dont le processus enchaîné a produit deux éléments de suivi étiquetés le 3, dont les changements de code sont mis en production le 5 et le 8 à l'heure de la soumission, Quand le responsable d'équipe consulte les délais, Alors le délai principal de l'intention est de 168 heures et les délais secondaires des éléments sont de 48 et 120 heures.
  * Couvre : FR-249.
  * Statut : Not Started.
* `AC-374` : Étant donné une seule intention mise en production dans la semaine après 2 heures de clarification, 1 heure d'attente d'un compte d'IA, 4 heures de production et de validation automatisée, 1 heure d'attente de l'intégration continue, 24 heures d'attente de décision, 1 heure jusqu'à la fusion et 3 heures jusqu'au déploiement, Quand le responsable d'équipe consulte la décomposition du délai de la semaine,
  Alors Skwad affiche ces durées par phase et leur somme est égale au délai de 36 heures.
  * Couvre : FR-250.
  * Statut : Not Started.
* `AC-375` : Étant donné 4 livraisons mises en production dans le mois ayant reçu respectivement 1, 1, 2 et 4 demandes de validation, avec 2 acceptations invalidées, Quand le responsable d'équipe consulte les indicateurs du mois, Alors Skwad affiche 2 demandes de validation en moyenne par livraison, un maximum de 4 et 2 acceptations invalidées.
  * Couvre : FR-251.
  * Statut : Not Started.
* `AC-376` : Étant donné une étape agent qui produit un commit, Quand l'usine le pousse sur la branche dédiée, Alors le registre de provenance contient l'identifiant de ce commit avec l'exécution, l'étape, l'agent, le modèle et l'environnement d'exécution d'agents.
  * Couvre : FR-252.
  * Statut : Not Started.
* `AC-377` : Étant donné une livraison acceptée, Quand un utilisateur habilité consulte un changement de cette livraison, Alors Skwad affiche l'exécution, l'étape et l'agent qui l'ont produit.
  * Couvre : FR-253.
  * Reprend : BRD_AC-110.
  * Statut : Not Started.
* `AC-378` : Étant donné une branche dédiée, Quand un commit absent du registre de provenance et dont l'adresse d'auteur est celle réservée à l'usine y est poussé, Alors l'usine le tient pour commit externe.
  * Couvre : FR-254.
  * Statut : Not Started.
* `AC-379` : Étant donné une livraison dont la branche cible a reçu des commits humains, Quand l'usine intègre cette évolution à la branche dédiée par un commit de fusion (FR-111), Alors ni les commits de la branche cible ni le commit de fusion de l'usine ne sont tenus pour commits externes.
  * Couvre : FR-254.
  * Statut : Not Started.
* `AC-380` : Étant donné une branche de livraison, Quand un commit dont l'auteur n'est pas l'usine y est poussé, Alors la livraison est bloquée pour la validation et le commit est signalé sur la page de la livraison.
  * Couvre : FR-255.
  * Reprend : BRD_AC-082.
  * Statut : Not Started.
* `AC-381` : Étant donné la demande de fusion d'un livrable documentaire sur laquelle un humain a poussé un commit, Quand l'usine s'apprête à solliciter la validation, Alors la sollicitation est bloquée et le commit en cause est désigné.
  * Couvre : FR-255.
  * Reprend : BRD_AC-180.
  * Statut : Not Started.
* `AC-382` : Étant donné une demande de validation ouverte, Quand un humain utilise la fonction de mise à jour de branche de la forge sur la demande de fusion, Alors le commit de fusion produit par la forge est désigné comme commit externe, la demande de validation est retirée de la file des décisions et la demande de fusion repasse en brouillon.
  * Couvre : FR-254, FR-255.
  * Statut : Not Started.
* `AC-383` : Étant donné une exécution en cours de production, Quand un commit externe est poussé sur sa branche dédiée, Alors l'exécution passe à « suspendue » avec le motif « commit externe » nommant le commit, sans nouvelle requête vers un modèle ni nouvelle poussée.
  * Couvre : FR-256.
  * Statut : Not Started.
* `AC-384` : Étant donné une livraison bloquée par un commit externe, Quand un concepteur d'usine de l'équipe demande sa restauration avec un motif, Alors la tête de la branche dédiée redevient la dernière révision inscrite au registre, le commit retiré reste désigné dans l'historique de l'intention, la restauration figure au journal d'audit et la révision repasse par le cycle complet de vérification.
  * Couvre : FR-257.
  * Statut : Not Started.
* `AC-385` : Étant donné une seule livraison fusionnée dans le mois, fusionnée par l'équipe sans acceptation, dont la plage comprend 950 lignes ajoutées ou modifiées par des commits de l'usine et 50 par un commit externe, Quand le responsable d'équipe consulte l'indicateur BG-002, Alors Skwad affiche 95 % de lignes livrées par des agents et liste cette livraison avec son commit externe.
  * Couvre : FR-258.
  * Statut : Not Started.
* `AC-386` : Étant donné un mois au cours duquel 2 commits externes ont été détectés et bloqués avant toute demande de validation, Quand le responsable d'équipe consulte l'indicateur BG-002, Alors Skwad affiche 2 commits externes détectés et 0 livraison proposée à la validation avec un commit externe.
  * Couvre : FR-259.
  * Statut : Not Started.
* `AC-387` : Étant donné 10 livraisons d'une équipe dans le mois dont 7 acceptées sans rejet préalable, Quand le responsable d'équipe consulte l'indicateur BG-003 dans la page Indicateurs de l'équipe, Alors Skwad affiche un taux de validation au premier essai de 70 %.
  * Couvre : FR-260.
  * Reprend : BRD_AC-083.
  * Statut : Not Started.
* `AC-388` : Étant donné une livraison rejetée puis acceptée dans le mois, Quand le responsable d'équipe consulte l'indicateur BG-003, Alors cette livraison est comptée une seule fois, comme non validée au premier essai.
  * Couvre : FR-260.
  * Statut : Not Started.
* `AC-389` : Étant donné une livraison acceptée dont l'acceptation est invalidée par une évolution de la branche cible (FR-113) puis acceptée de nouveau, Quand le responsable d'équipe consulte l'indicateur BG-003, Alors cette livraison est comptée comme validée au premier essai.
  * Couvre : FR-260.
  * Statut : Not Started.
* `AC-390` : Étant donné 20 exécutions d'une équipe dans le mois dont 19 sont restées dans leur budget, Quand le responsable d'équipe consulte l'indicateur BG-004 dans la page Indicateurs de l'équipe, Alors Skwad affiche 95 % d'exécutions dans le budget.
  * Couvre : FR-261.
  * Reprend : BRD_AC-084.
  * Statut : Not Started.
* `AC-391` : Étant donné 10 livraisons d'une équipe dans le mois, dont 9 au coût entièrement mesuré et 1 au coût estimé, Quand le responsable d'équipe consulte l'indicateur BG-004 dans la page Indicateurs de l'équipe, Alors Skwad affiche 90 % de livraisons au coût entièrement mesuré.
  * Couvre : FR-262.
  * Reprend : BRD_AC-188.
  * Statut : Not Started.
* `AC-392` : Étant donné 10 livraisons du mois produites avec un environnement d'exécution d'agents qui rapporte le coût, dont une étape d'une livraison n'a pas reçu son coût, et 2 livraisons produites avec un environnement qui ne le rapporte pas, Quand le responsable d'équipe consulte l'indicateur BG-004, Alors Skwad affiche 90 % de livraisons au coût entièrement mesuré sur la population de la cible et liste les 3 livraisons au coût estimé ou non mesuré.
  * Couvre : FR-262.
  * Statut : Not Started.
* `AC-393` : Étant donné 3 livraisons mises en production dans le mois aux coûts de 4 €, 6 € dont 1 € estimé, et 10 €, Quand le responsable d'équipe consulte les coûts du mois, Alors Skwad affiche un coût total de 20 €, un coût médian de 6 € par livraison et une part estimée de 5 %.
  * Couvre : FR-263.
  * Statut : Not Started.
* `AC-394` : Étant donné une équipe pilote, Quand le responsable d'équipe choisit la période du 2027-01-26 au 2027-02-08 inclus, Alors la page Indicateurs présente les indicateurs des seules livraisons rattachées à cette période dans le fuseau horaire de l'équipe.
  * Couvre : FR-264.
  * Statut : Not Started.
* `AC-395` : Étant donné un observateur de l'équipe A sans rôle dans l'équipe B, Quand il ouvre la page Indicateurs de l'équipe A puis celle de l'équipe B, Alors la première s'affiche et l'accès à la seconde est refusé.
  * Couvre : FR-264.
  * Statut : Not Started.
* `AC-396` : Étant donné un taux de validation au premier essai de 70 % calculé sur 10 livraisons, Quand un membre de l'équipe sélectionne cet indicateur, Alors Skwad liste les 10 livraisons avec, pour chacune, ses décisions, son statut au regard du premier essai et le lien de la page de l'intention.
  * Couvre : FR-265.
  * Statut : Not Started.
* `AC-397` : Étant donné une équipe ayant 12 livraisons mises en production dans le mois, Quand le responsable d'équipe exporte les indicateurs du mois, Alors Skwad produit un fichier JSON Lines comportant une ligne par indicateur et une ligne par livraison, sans description d'intention, motif de rejet, nom ni adresse d'utilisateur, et l'export figure au journal d'audit.
  * Couvre : FR-266.
  * Statut : Not Started.
* `AC-398` : Étant donné un porteur d'intention sans rôle responsable d'équipe, Quand il demande l'export des indicateurs de son équipe, Alors Skwad refuse l'export et inscrit la tentative au journal d'audit.
  * Couvre : FR-266.
  * Statut : Not Started.
* `AC-436` : Étant donné une issue GitHub créée un lundi à 9 h sans libellé, à laquelle le libellé de déclenchement est appliqué le mardi à 9 h, dont la clarification dure 30 heures et dont la mise en production est datée du vendredi à 9 h, Quand Skwad calcule le délai de l'intention, Alors il retient 72 heures.
  * Couvre : FR-288.
  * Statut : Not Started.
* `AC-437` : Étant donné une demande publiée dans Slack un vendredi à 18 h, restée 2 heures en attente d'un compte d'IA et mise en production le lundi suivant à 10 h, Quand Skwad calcule le délai de l'intention, Alors il retient 64 heures.
  * Couvre : FR-288.
  * Statut : Not Started.
* `AC-438` : Étant donné une livraison fusionnée par l'équipe sans acceptation dont la plage comprend des commits de l'usine ajoutant 92 lignes, un commit externe modifiant 4 lignes et un commit de fusion de la branche cible poussé par l'usine qui apporte 500 lignes de la branche cible et 4 lignes de résolution de conflit absentes de ses deux parents, Quand le responsable d'équipe consulte l'indicateur BG-002,
  Alors Skwad compte 100 lignes livrées et affiche 96 % de lignes livrées par des agents.
  * Couvre : FR-289.
  * Statut : Not Started.
* `AC-439` : Étant donné 10 livraisons ayant reçu leur première décision dans le mois, toutes acceptées sans rejet, dont une acceptée avec la mention « après fusion » et une issue d'une intention de correction créée automatiquement, Quand le responsable d'équipe consulte l'indicateur BG-003, Alors Skwad affiche un taux de validation au premier essai de 100 % sur un effectif de 10 livraisons.
  * Couvre : FR-290.
  * Statut : Not Started.
* `AC-440` : Étant donné 8 livraisons ayant reçu leur première décision dans le mois, dont 6 sans rejet, Quand le responsable d'équipe consulte l'indicateur BG-003, Alors Skwad affiche un taux de 75 % avec un effectif de 8 livraisons et la mention « effectif insuffisant ».
  * Couvre : FR-291.
  * Statut : Not Started.
* `AC-441` : Étant donné une livraison mise en production dans le mois dont l'intention a connu une première exécution rejetée au coût estimé de 3 USD puis une seconde exécution acceptée au coût mesuré de 5 USD, Quand le responsable d'équipe consulte l'indicateur BG-004, Alors Skwad retient pour cette livraison un coût de 8 USD qualifié « estimé » et la liste parmi les livraisons au coût estimé ou non mesuré.
  * Couvre : FR-292.
  * Statut : Not Started.

### Critères : EP-021 Boucle d'apprentissage

* `AC-322` : Étant donné une exécution qui consomme 3 boucles de correction puis est déclarée en échec avec un constat ouvert (FR-068), Quand un concepteur d'usine consulte les données d'apprentissage de son intention, Alors il voit le statut « en échec », les 3 boucles, le constat ouvert, le coût de l'exécution avec sa qualité de mesure et la version de processus utilisée.
  * Couvre : FR-217.
  * Statut : Not Started.
* `AC-323` : Étant donné une exécution arrêtée par son porteur avec un motif (FR-052) et dont une étape a un coût estimé (BRD_FR-111), Quand un concepteur d'usine consulte ses données d'apprentissage, Alors il voit le statut « arrêtée », le motif d'arrêt et un coût d'exécution signalé « estimé ».
  * Couvre : FR-217.
  * Statut : Not Started.
* `AC-324` : Étant donné une livraison rejetée puis acceptée, Quand le concepteur d'usine consulte ses données d'apprentissage, Alors il voit les deux décisions dans l'ordre chronologique, la catégorie et le texte du motif du rejet, le nombre de boucles de correction de chaque exécution et la version de processus utilisée par chacune.
  * Couvre : FR-218, FR-220.
  * Reprend : BRD_AC-063.
  * Statut : Not Started.
* `AC-325` : Étant donné une livraison produite avec la version V1 d'un processus et rejetée, la version V2 étant activée avant le démarrage de l'exécution consécutive au rejet, Quand la révision produite par cette exécution est acceptée, Alors les données d'apprentissage imputent le rejet à V1 et l'acceptation à V2.
  * Couvre : FR-218.
  * Statut : Not Started.
* `AC-326` : Étant donné deux processus P et Q actifs dans la version de la définition issue de la révision R1, Quand un concepteur d'usine intègre une révision R2 qui ne modifie qu'une instruction utilisée par Q seul, Alors la version de P reste la même et Q affiche une nouvelle version associée à R2.
  * Couvre : FR-219.
  * Statut : Not Started.
* `AC-327` : Étant donné un processus P qui importe un fragment F et dont les revues relèvent d'une règle d'affectation des modèles par type d'étape, Quand une révision modifie F, puis qu'une autre modifie cette règle, Alors P affiche une nouvelle version à chacune de ces deux activations.
  * Couvre : FR-219.
  * Statut : Not Started.
* `AC-328` : Étant donné un utilisateur qui n'a dans l'équipe que le rôle observateur, Quand il demande les données d'apprentissage d'une livraison ou d'une version de processus de cette équipe, Alors Skwad refuse l'accès et n'affiche aucune donnée.
  * Couvre : FR-220, FR-221.
  * Statut : Not Started.
* `AC-329` : Étant donné une version de processus ayant produit 5 livraisons décidées, dont 3 acceptées au premier essai et 2 rejetées avec la catégorie `comportement-incorrect`, et 1 exécution en échec, Quand un concepteur d'usine consulte cette version, Alors la synthèse affiche 5 livraisons décidées, 3 acceptations au premier essai, 2 rejets `comportement-incorrect`, 1 échec, le nombre moyen de boucles, le coût moyen par livraison et la part des coûts estimés.
  * Couvre : FR-221.
  * Statut : Not Started.
* `AC-330` : Étant donné au moins 3 livraisons rejetées avec la même catégorie de motif de rejet (seuil par défaut, configurable) avec une même version de processus, Quand l'usine produit ses propositions d'amélioration, Alors au moins une proposition cite ces rejets comme justification.
  * Couvre : FR-222, FR-228.
  * Reprend : BRD_AC-065.
  * Statut : Not Started.
* `AC-331` : Étant donné une version de processus V et le seuil par défaut, Quand sont enregistrés deux rejets `resultat-incomplet` et un rejet `hors-perimetre` sur V, ou deux rejets `resultat-incomplet` sur V et un troisième sur une autre version, Alors l'usine ne démarre aucune analyse d'amélioration.
  * Couvre : FR-222.
  * Statut : Not Started.
* `AC-332` : Étant donné une proposition appliquée puis rétablie, qui citait 3 rejets `qualite-insuffisante` sur la version V, Quand la version V redevient active, Alors l'usine ne démarre aucune analyse tant que 3 nouveaux rejets `qualite-insuffisante` non cités ne sont pas enregistrés sur V.
  * Couvre : FR-222.
  * Statut : Not Started.
* `AC-333` : Étant donné une équipe qui déclare un seuil de 4 et un processus P pour lequel la définition déclare un seuil de 2, Quand deux livraisons produites avec la même version de P sont rejetées avec la même catégorie, Alors l'usine démarre une analyse d'amélioration.
  * Couvre : FR-223.
  * Statut : Not Started.
* `AC-334` : Étant donné un changement du dépôt d'usine qui déclare un seuil de déclenchement de 0, Quand Skwad valide la définition, Alors l'activation est refusée en désignant le fichier, l'emplacement et le motif.
  * Couvre : FR-223.
  * Statut : Not Started.
* `AC-335` : Étant donné une version de processus avec 1 rejet et 4 exécutions ayant consommé au moins 2 boucles de correction, Quand un concepteur d'usine de l'équipe demande son analyse, Alors l'usine démarre une analyse et la proposition qui en résulte cite ce rejet et les exécutions dont elle tire sa justification.
  * Couvre : FR-224.
  * Statut : Not Started.
* `AC-336` : Étant donné un utilisateur qui n'a dans l'équipe que le rôle porteur d'intention, Quand il demande l'analyse d'une version de processus, Alors Skwad refuse la demande, ne démarre aucune analyse et inscrit le refus au journal d'audit.
  * Couvre : FR-224.
  * Statut : Not Started.
* `AC-337` : Étant donné une proposition ouverte pour la version V et la catégorie `besoin-mal-compris`, Quand un nouveau rejet `besoin-mal-compris` est enregistré sur V, Alors aucune nouvelle analyse ne démarre, le rejet est ajouté aux preuves de la proposition et l'usine le signale par un commentaire sur la demande de fusion.
  * Couvre : FR-225.
  * Statut : Not Started.
* `AC-338` : Étant donné une analyse d'amélioration en cours, Quand on inspecte l'environnement de son étape agent, Alors il ne contient ni le dépôt d'usine, ni identifiant d'écriture sur la forge, ni scénario de validation, ni journal détaillé d'exécution, mais seulement l'extrait des données d'apprentissage et la copie des fichiers de la version analysée, et toute tentative d'écriture de l'agent est refusée.
  * Couvre : FR-226.
  * Statut : Not Started.
* `AC-339` : Étant donné une analyse dont la consommation atteint le budget d'analyse de 5 USD, Quand l'étape d'analyse demande une nouvelle requête, Alors aucune requête n'est émise, l'analyse se termine au statut « interrompue : budget atteint » sans proposition, les concepteurs d'usine de l'équipe sont notifiés et la consommation est imputée au budget de l'équipe.
  * Couvre : FR-227.
  * Statut : Not Started.
* `AC-340` : Étant donné une proposition soumise, Quand un concepteur d'usine ouvre sa demande de fusion, Alors la description présente le constat avec l'effectif, la liste des preuves avec le lien, la catégorie et le texte du motif de chaque rejet, chaque modification avec son fichier et sa justification, et l'effet attendu.
  * Couvre : FR-228.
  * Statut : Not Started.
* `AC-341` : Étant donné un résultat d'analyse qui modifie une instruction et relève le budget d'exécution d'un projet, Quand l'usine prépare la proposition, Alors seule la modification de l'instruction figure dans la demande de fusion et la modification du budget y est mentionnée comme écartée.
  * Couvre : FR-229.
  * Statut : Not Started.
* `AC-342` : Étant donné un résultat d'analyse dont la seule modification porte sur un quality gate, Quand l'usine prépare la proposition, Alors aucune demande de fusion n'est ouverte et l'analyse se termine au statut « sans proposition » avec la modification écartée.
  * Couvre : FR-229, FR-233.
  * Statut : Not Started.
* `AC-343` : Étant donné une équipe qui utilise sans le redéfinir le processus de référence d'évolution (FR-032), Quand une proposition modifie une instruction de ce processus, Alors la demande de fusion ajoute au niveau de l'équipe un fichier qui remplace cette instruction et ne modifie aucun fichier fourni par Skwad.
  * Couvre : FR-230.
  * Statut : Not Started.
* `AC-344` : Étant donné une instruction déclarée au niveau d'un projet, Quand une proposition modifie cette instruction, Alors la modification porte sur le fichier du niveau de ce projet.
  * Couvre : FR-230.
  * Statut : Not Started.
* `AC-345` : Étant donné un résultat d'analyse qui ajoute à un processus une boucle sans borne, Quand l'usine valide la définition résultante, Alors aucune demande de fusion n'est ouverte, la proposition passe au statut « invalide » avec le fichier, l'emplacement et le motif de l'erreur, et les concepteurs d'usine de l'équipe sont notifiés.
  * Couvre : FR-231.
  * Statut : Not Started.
* `AC-346` : Étant donné un résultat d'analyse qui retire d'un processus une étape portant un quality gate obligatoire, Quand l'usine valide la définition résultante, Alors aucune demande de fusion n'est ouverte et la proposition passe au statut « invalide » en désignant le gate en cause.
  * Couvre : FR-231.
  * Statut : Not Started.
* `AC-347` : Étant donné une analyse de la version issue de la révision R1 qui modifie l'instruction I, Quand un concepteur d'usine a intégré une révision R2 modifiant I avant la fin de l'analyse, Alors l'usine n'ouvre aucune demande de fusion, passe la proposition au statut « périmée » et notifie les concepteurs d'usine de l'équipe.
  * Couvre : FR-232.
  * Statut : Not Started.
* `AC-348` : Étant donné une analyse qui conclut qu'aucune modification de l'usine n'est justifiée, Quand elle se termine, Alors aucune demande de fusion n'est ouverte, la conclusion figure sur la page de la version analysée et les rejets examinés ne sont plus décomptés pour le seuil.
  * Couvre : FR-233.
  * Statut : Not Started.
* `AC-349` : Étant donné une proposition validée, Quand l'usine la soumet, Alors une branche du dépôt d'usine porte ses commits sous l'identité de commit de l'usine, la demande de fusion contient le lien de la page de la proposition, la revue est demandée aux concepteurs d'usine de l'équipe dont le compte GitHub est associé et aucun environnement d'agent n'a reçu d'identifiant d'écriture sur la forge.
  * Couvre : FR-234.
  * Statut : Not Started.
* `AC-350` : Étant donné une proposition d'amélioration en attente, Quand le concepteur d'usine l'approuve en intégrant sa demande de fusion, Alors une nouvelle version du processus est créée, la proposition passe au statut « appliquée » et les nouvelles exécutions utilisent cette version.
  * Couvre : FR-235.
  * Reprend : BRD_AC-066.
  * Statut : Not Started.
* `AC-351` : Étant donné une proposition ouverte, Quand un concepteur d'usine ferme sa demande de fusion sans l'intégrer après l'avoir commentée, Alors la proposition passe au statut « refusée » avec ce commentaire comme motif et la version active reste inchangée.
  * Couvre : FR-235.
  * Statut : Not Started.
* `AC-352` : Étant donné une proposition ouverte à laquelle un concepteur d'usine ajoute un commit, Quand il intègre la demande de fusion, Alors la proposition passe au statut « appliquée », la version activée est indiquée comme issue de la proposition et l'entrée d'audit de l'activation attribue chaque commit à l'usine ou à ce concepteur.
  * Couvre : FR-235.
  * Statut : Not Started.
* `AC-353` : Étant donné une version de processus issue d'une proposition d'amélioration, Quand le concepteur d'usine demande le retour à la version précédente et intègre la demande d'annulation ouverte par l'usine, Alors les nouvelles exécutions utilisent de nouveau la version précédente et la proposition passe au statut « rétablie ».
  * Couvre : FR-236.
  * Reprend : BRD_AC-067.
  * Statut : Not Started.
* `AC-354` : Étant donné une proposition appliquée dont un fichier a été modifié depuis par une autre révision intégrée, Quand un concepteur d'usine demande son retour arrière et que l'annulation entre en conflit, Alors l'usine n'ouvre aucune demande de fusion et désigne les fichiers en conflit.
  * Couvre : FR-236.
  * Statut : Not Started.
* `AC-355` : Étant donné une analyse démarrée par l'atteinte du seuil puis une proposition appliquée, Quand l'opérateur plateforme consulte le journal d'audit, Alors il trouve le démarrage attribué à l'usine avec le seuil, la catégorie et la version, la soumission de la proposition et son application attribuée au concepteur d'usine qui l'a approuvée.
  * Couvre : FR-237.
  * Statut : Not Started.
* `AC-356` : Étant donné une proposition appliquée qui visait la catégorie `comportement-incorrect` et 6 livraisons décidées avec la version qui en est issue, Quand un concepteur d'usine ouvre la page de la proposition, Alors il voit pour chacune des deux versions l'effectif, les acceptations au premier essai, les rejets `comportement-incorrect`, le nombre moyen de boucles et le coût moyen, présentés comme indicatifs.
  * Couvre : FR-238.
  * Statut : Not Started.
* `AC-357` : Étant donné deux équipes dont la première intention a été reçue le 2027-01-27, l'une ayant une proposition appliquée le 2027-02-10 et l'autre aucune, Quand le responsable d'équipe ou l'opérateur plateforme consulte l'indicateur de GOAL-006, Alors la première équipe est comptée, la seconde ne l'est pas et la part affichée pour l'instance est de 50 %.
  * Couvre : FR-239.
  * Statut : Not Started.
* `AC-358` : Étant donné une équipe dont le seul changement du dépôt d'usine pendant son 1er mois d'usage a été écrit directement par un concepteur d'usine sans proposition, Quand l'indicateur de GOAL-006 est calculé, Alors cette équipe n'est pas comptée comme ayant appliqué une amélioration.
  * Couvre : FR-239.
  * Statut : Not Started.

---

## Matrice de traçabilité (Traceability Matrix)

### Dispositions des candidats de faisabilité (Feasibility Candidate Disposition)

Sans objet : aucun handoff de faisabilité n'a été fourni.

### Couverture FR → AC

Formule : `(FR avec au moins un AC / FR) × 100`. Seuil : 80,0 %. État après EP-001 à EP-021 et la revue de Validate : 303 FR sur 303 couvertes, soit 100,0 %.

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
| FR-009 | Page de l'intention | AC-012, AC-013, AC-421 | 3 |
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
| FR-058 | Secret manquant | AC-078, AC-422 | 2 |
| FR-059 | Libération en fin d'exécution          | AC-079, AC-080                     | 2      |
| FR-060 | Libération pendant une suspension | AC-081, AC-423 | 2 |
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
| FR-185 | Attente d'un compte disponible | AC-277, AC-424 | 2 |
| FR-186 | Attente prolongée et suspension | AC-278, AC-279, AC-425 | 3 |
| FR-187 | Budgets tous comptes confondus | AC-280 | 1 |
| FR-188 | Vue des comptes et quotas | AC-281 | 1 |
| FR-189 | Chronologie : environnement à compte | AC-282 | 1 |
| FR-190 | Documentation des obligations | AC-283 | 1 |
| FR-191 | Test d'un modèle déclaré | AC-262, AC-284 | 2 |
| FR-192 | Chronologie de l'exécution | AC-285, AC-286 | 2 |
| FR-193 | Chronologie en temps réel et API | AC-285, AC-287 | 2 |
| FR-194 | Budgets applicables d'une exécution | AC-288 | 1 |
| FR-195 | Journal d'étape | AC-289, AC-290 | 2 |
| FR-196 | Masquage des secrets | AC-291, AC-292 | 2 |
| FR-197 | Conservation des journaux | AC-293 | 1 |
| FR-198 | Coûts par étape, modèle, livraison | AC-294, AC-295 | 2 |
| FR-199 | Coût mesuré, estimé, non mesuré | AC-296, AC-297 | 2 |
| FR-200 | Estimation du coût | AC-298, AC-299 | 2 |
| FR-201 | Barème de prix | AC-300, AC-301 | 2 |
| FR-202 | Refus d'un modèle sans barème | AC-302 | 1 |
| FR-203 | Budget d'équipe par période | AC-303, AC-304 | 2 |
| FR-204 | Budget de projet | AC-305 | 1 |
| FR-205 | Budget par exécution | AC-306 | 1 |
| FR-206 | Budget d'exécution obligatoire | AC-307 | 1 |
| FR-207 | Paramètres de coût de la version active | AC-308, AC-320 | 2 |
| FR-208 | Imputation requête par requête | AC-309, AC-310 | 2 |
| FR-209 | Suspension sans nouvelle requête | AC-309, AC-311, AC-312 | 3 |
| FR-210 | Dépassement signalé | AC-313 | 1 |
| FR-211 | Notification budget atteint | AC-314, AC-315 | 2 |
| FR-212 | Refus d'étape au coût non mesurable | AC-316 | 1 |
| FR-213 | Coût non rapporté en cours d'étape | AC-317 | 1 |
| FR-214 | Notification coût non mesurable | AC-318 | 1 |
| FR-215 | Contrôle des budgets à la reprise | AC-319, AC-320 | 2 |
| FR-216 | Notifications aux administrateurs | AC-321 | 1 |
| FR-217 | Données de fin d'exécution | AC-322, AC-323 | 2 |
| FR-218 | Données de décision et motif | AC-324, AC-325 | 2 |
| FR-219 | Version de processus par empreinte | AC-326, AC-327 | 2 |
| FR-220 | Données par livraison | AC-324, AC-328 | 2 |
| FR-221 | Synthèse par version de processus | AC-328, AC-329 | 2 |
| FR-222 | Déclenchement par seuil de rejets | AC-330, AC-331, AC-332 | 3 |
| FR-223 | Seuil configurable, 3 par défaut | AC-333, AC-334 | 2 |
| FR-224 | Analyse à la demande | AC-335, AC-336 | 2 |
| FR-225 | Une proposition par version et catégorie | AC-337 | 1 |
| FR-226 | Analyse isolée, entrées limitées | AC-338 | 1 |
| FR-227 | Budget de l'analyse | AC-339 | 1 |
| FR-228 | Contenu de la proposition | AC-330, AC-340 | 2 |
| FR-229 | Périmètre des modifications | AC-341, AC-342 | 2 |
| FR-230 | Niveau de définition écrit | AC-343, AC-344 | 2 |
| FR-231 | Validation avant soumission | AC-345, AC-346 | 2 |
| FR-232 | Proposition périmée | AC-347 | 1 |
| FR-233 | Analyse sans proposition | AC-342, AC-348 | 2 |
| FR-234 | Soumission écrite par l'usine | AC-349 | 1 |
| FR-235 | Statut et application | AC-350, AC-351, AC-352 | 3 |
| FR-236 | Retour à la version précédente | AC-353, AC-354 | 2 |
| FR-237 | Audit de la boucle | AC-355 | 1 |
| FR-238 | Effet indicatif d'une proposition | AC-356 | 1 |
| FR-239 | Indicateur de GOAL-006 | AC-357, AC-358 | 2 |
| FR-240 | Référence de délai enregistrée | AC-359, AC-360, AC-361 | 3 |
| FR-241 | Référence manquante signalée | AC-362 | 1 |
| FR-242 | Versions de la référence | AC-363 | 1 |
| FR-243 | Environnement de production déclaré | AC-364 | 1 |
| FR-244 | Mise en production par déploiement | AC-365, AC-366 | 2 |
| FR-245 | Approximation par la fusion | AC-367, AC-370 | 2 |
| FR-246 | Déploiement non observé | AC-368 | 1 |
| FR-247 | Délai médian et écart | AC-369, AC-370, AC-371 | 3 |
| FR-248 | Intentions exclues du délai | AC-372 | 1 |
| FR-249 | Délais des processus enchaînés | AC-373 | 1 |
| FR-250 | Décomposition du délai par phase | AC-374 | 1 |
| FR-251 | Demandes de validation par livraison | AC-375 | 1 |
| FR-252 | Registre de provenance | AC-376 | 1 |
| FR-253 | Provenance de chaque changement | AC-377 | 1 |
| FR-254 | Détection des commits externes | AC-378, AC-379, AC-382 | 3 |
| FR-255 | Blocage de la validation | AC-380, AC-381, AC-382 | 3 |
| FR-256 | Suspension sur commit externe | AC-383 | 1 |
| FR-257 | Restauration de la branche dédiée | AC-384 | 1 |
| FR-258 | Part des lignes livrées par agents | AC-385 | 1 |
| FR-259 | Comptes des commits externes | AC-386 | 1 |
| FR-260 | Taux de validation au premier essai | AC-387, AC-388, AC-389 | 3 |
| FR-261 | Exécutions restées dans leur budget | AC-390 | 1 |
| FR-262 | Livraisons au coût mesuré | AC-391, AC-392 | 2 |
| FR-263 | Coût total et médian par livraison | AC-393 | 1 |
| FR-264 | Page Indicateurs de l'équipe | AC-394, AC-395 | 2 |
| FR-265 | Détail des livraisons d'un indicateur | AC-396 | 1 |
| FR-266 | Export des indicateurs | AC-397, AC-398 | 2 |
| FR-267 | Déclaration du domaine réglementé | AC-399, AC-400 | 2 |
| FR-268 | Avertissement sur l'intention | AC-401, AC-402 | 2 |
| FR-269 | Avertissement sur la livraison | AC-402, AC-403 | 2 |
| FR-270 | Avertissement au dossier de preuves | AC-400, AC-404 | 2 |
| FR-271 | Avertissement dans la demande de fusion | AC-405 | 1 |
| FR-272 | Signal désactivé par défaut | AC-406, AC-407 | 2 |
| FR-273 | Activation par l'opérateur | AC-408, AC-409 | 2 |
| FR-274 | Aperçu du signal d'adoption | AC-410, AC-411 | 2 |
| FR-275 | Désactivation du signal | AC-412 | 1 |
| FR-276 | Contenu et envoi mensuel du signal | AC-413, AC-414 | 2 |
| FR-277 | Identifiant anonyme d'instance | AC-415, AC-416 | 2 |
| FR-278 | Comptage des intentions validées | AC-417 | 1 |
| FR-279 | Échec de transmission du signal | AC-418 | 1 |
| FR-280 | Historique des signaux | AC-418, AC-419, AC-420 | 3 |
| FR-281 | Refus des effets externes irréversibles | AC-426 | 1 |
| FR-282 | Redéploiement d'une démonstration expirée | AC-427, AC-428 | 2 |
| FR-283 | Aucune reprise automatique hors attente de compte | AC-429 | 1 |
| FR-284 | Délai maximal d'attente par projet | AC-430, AC-431 | 2 |
| FR-285 | Motif nommant le budget atteint | AC-432 | 1 |
| FR-286 | Suspension différée hors étape agent | AC-433, AC-434 | 2 |
| FR-287 | Démarrage avec budget atteint | AC-435 | 1 |
| FR-288 | Mesure du délai d'une intention | AC-436, AC-437 | 2 |
| FR-289 | Lignes livrées et commits de fusion | AC-438 | 1 |
| FR-290 | Population du taux au premier essai | AC-439 | 1 |
| FR-291 | Effectif insuffisant du taux au premier essai | AC-440 | 1 |
| FR-292 | Coût d'une livraison | AC-441 | 1 |
| FR-293 | Espacement croissant des tentatives | AC-442 | 1 |
| FR-294 | Budgets des étapes avant exécution | AC-443 | 1 |
| FR-295 | Déclaration d'étapes parallèles | AC-444, AC-445 | 2 |
| FR-296 | Exécution des étapes parallèles | AC-446, AC-447 | 2 |
| FR-297 | Déclaration d'un appel de processus | AC-448, AC-449 | 2 |
| FR-298 | Exécution d'un processus appelé | AC-450, AC-451 | 2 |
| FR-299 | Pause d'une exécution | AC-452, AC-453 | 2 |
| FR-300 | Consigne de pilotage | AC-454, AC-455 | 2 |
| FR-301 | Indépendance des relecteurs | AC-456 | 1 |
| FR-302 | Arrêt global des exécutions | AC-457 | 1 |
| FR-303 | Blocage des démarrages | AC-457, AC-458 | 2 |

### Alignement FR → GOAL

Formule : `(FR avec au moins un GOAL / FR) × 100`. Cible : 100,0 %. État après EP-001 à EP-021 et la revue de Validate : 303 FR sur 303 alignées, soit 100,0 %.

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
| FR-192 à FR-194, FR-198 à FR-216, FR-261 à FR-263 | GOAL-004 |
| FR-195, FR-227 | GOAL-004, GOAL-006 |
| FR-196 | GOAL-005, GOAL-006 |
| FR-197, FR-217 à FR-225, FR-228, FR-230, FR-232 à FR-239 | GOAL-006 |
| FR-226, FR-229, FR-231, FR-260 | GOAL-003, GOAL-006 |
| FR-240 à FR-250 | GOAL-001 |
| FR-251 | GOAL-001, GOAL-003 |
| FR-252 à FR-255, FR-257 à FR-259 | GOAL-002 |
| FR-256 | GOAL-002, GOAL-004 |
| FR-264 à FR-266 | GOAL-001, GOAL-002, GOAL-003, GOAL-004 |
| FR-267 à FR-280 | GOAL-005 |
| FR-281 | GOAL-003 |
| FR-282 | GOAL-001, GOAL-003 |
| FR-283 à FR-287, FR-292 | GOAL-004 |
| FR-288 | GOAL-001 |
| FR-289 | GOAL-002 |
| FR-290, FR-291 | GOAL-003, GOAL-006 |
| FR-293 | GOAL-005 |
| FR-294 | GOAL-004 |
| FR-295, FR-296 | GOAL-001, GOAL-003 |
| FR-297 | GOAL-003, GOAL-006 |
| FR-298 | GOAL-003 |
| FR-299 | GOAL-004 |
| FR-300, FR-301 | GOAL-003 |
| FR-302, FR-303 | GOAL-004 |

### Couverture BRD_FR → FR

Chacune des 87 exigences BRD MUST doit être couverte par au moins une exigence produit `FR-###` ; cible : 100 %. État après EP-001 à EP-021 : 87 sur 87, soit 100,0 %.

| BRD_FR     | FR                                         | BRD_AC repris          |
|------------|--------------------------------------------|------------------------|
| BRD_FR-001 | FR-001, FR-004                             | BRD_AC-001             |
| BRD_FR-002 | FR-002, FR-004                             | BRD_AC-002             |
| BRD_FR-003 | FR-003, FR-004                             | BRD_AC-003             |
| BRD_FR-004 | FR-006, FR-007, FR-008, FR-009, FR-013     | BRD_AC-004, BRD_AC-005, BRD_AC-112 |
| BRD_FR-127 | FR-010, FR-011, FR-012, FR-031             | BRD_AC-156             |
| BRD_FR-011 | FR-014 à FR-017, FR-019, FR-025, FR-028, FR-030 | BRD_AC-013, BRD_AC-127 |
| BRD_FR-012 | FR-016, FR-021, FR-281                     | –                      |
| BRD_FR-014 | FR-024                                     | BRD_AC-016             |
| BRD_FR-015 | FR-015, FR-032, FR-036, FR-037             | BRD_AC-017             |
| BRD_FR-016 | FR-015, FR-033 à FR-037                    | BRD_AC-018             |
| BRD_FR-005 | FR-038, FR-039, FR-040                     | BRD_AC-006             |
| BRD_FR-006 | FR-041, FR-042, FR-045                     | BRD_AC-007             |
| BRD_FR-007 | FR-043, FR-044, FR-045                     | BRD_AC-008             |
| BRD_FR-020 | FR-295, FR-296 | BRD_AC-201, BRD_AC-202 |
| BRD_FR-143 | FR-297, FR-298 | BRD_AC-203, BRD_AC-204 |
| BRD_FR-021 | FR-046, FR-047, FR-048                     | BRD_AC-022, BRD_AC-122 |
| BRD_FR-022 | FR-049, FR-050, FR-051, FR-283, FR-284 | BRD_AC-023 |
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
| BRD_FR-043 | FR-094, FR-282 | BRD_AC-045 |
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
| BRD_FR-090 | FR-139, FR-140, FR-282 | BRD_AC-051 |
| BRD_FR-068 | FR-147, FR-148, FR-149, FR-155 | BRD_AC-073 |
| BRD_FR-069 | FR-151 à FR-156, FR-158 à FR-161, FR-163 à FR-166 | BRD_AC-074, BRD_AC-120 |
| BRD_FR-070 | FR-167, FR-168, FR-169, FR-170 | BRD_AC-108, BRD_AC-125 |
| BRD_FR-095 | FR-171 | BRD_AC-075 |
| BRD_FR-071 | FR-018, FR-057, FR-083, FR-172 à FR-191 | BRD_AC-076 |
| BRD_FR-049 | FR-192, FR-193, FR-194 | BRD_AC-053 |
| BRD_FR-050 | FR-195, FR-196, FR-197 | BRD_AC-054, BRD_AC-133 |
| BRD_FR-051 | FR-198, FR-199 | BRD_AC-055, BRD_AC-056 |
| BRD_FR-056 | FR-203 | BRD_AC-060 |
| BRD_FR-058 | FR-209, FR-211, FR-207, FR-215, FR-216, FR-085, FR-187, FR-285, FR-286, FR-287, FR-294 | BRD_AC-062, BRD_AC-116, BRD_AC-126 |
| BRD_FR-091 | FR-204 | BRD_AC-098 |
| BRD_FR-092 | FR-205, FR-206, FR-085, FR-187 | BRD_AC-099 |
| BRD_FR-111 | FR-199, FR-200, FR-201 | BRD_AC-141 |
| BRD_FR-112 | FR-202, FR-212, FR-213, FR-214, FR-215, FR-216 | BRD_AC-142, BRD_AC-186 |
| BRD_FR-138 | FR-208, FR-209, FR-285, FR-286, FR-287 | BRD_AC-172 |
| BRD_FR-059 | FR-217 à FR-221 | BRD_AC-063 |
| BRD_FR-061 | FR-017, FR-030, FR-133, FR-134, FR-135, FR-222 à FR-229, FR-233, FR-239 | BRD_AC-065 |
| BRD_FR-062 | FR-019, FR-024, FR-026, FR-166, FR-230 à FR-232, FR-234 à FR-236, FR-238, FR-239 | BRD_AC-066, BRD_AC-067 |
| BRD_FR-075 | FR-240, FR-241, FR-242, FR-264 | BRD_AC-080 |
| BRD_FR-076 | FR-243 à FR-251, FR-264, FR-265, FR-288 | BRD_AC-081, BRD_AC-093 |
| BRD_FR-077 | FR-252, FR-253, FR-258, FR-289 | BRD_AC-110 |
| BRD_FR-078 | FR-260, FR-264, FR-265, FR-266, FR-290, FR-291 | BRD_AC-083 |
| BRD_FR-079 | FR-261, FR-262, FR-263, FR-264, FR-265, FR-292 | BRD_AC-084, BRD_AC-188 |
| BRD_FR-097 | FR-254, FR-255, FR-256, FR-257, FR-259 | BRD_AC-082, BRD_AC-180 |
| BRD_FR-080 | FR-267 à FR-271 | BRD_AC-085 |
| BRD_FR-082 | FR-272, FR-273, FR-275 | BRD_AC-087 |
| BRD_FR-098 | FR-273, FR-274, FR-280 | BRD_AC-101 |
| BRD_FR-099 | FR-276 à FR-280, FR-293 | BRD_AC-090 |

---

## Cadrage MVP et release (MVP and Release Framing)

| Release          | Échéance   | Périmètre                                                                                                               | Statut dans ce PRD  |
|------------------|------------|-------------------------------------------------------------------------------------------------------------------------|---------------------|
| MVP              | 2027-01-26 | 87 FR MUST et 35 NFR MUST du BRD, répartis sur EP-001 à EP-021                                                          | Détaillé            |
| 1.0              | 2027-04-26 | 49 FR SHOULD et 18 NFR SHOULD du BRD                                                                                    | Esquissé (DD-002)   |
| Après la 1.0     | –          | 4 FR COULD (BRD_FR-010, BRD_FR-041, BRD_FR-055, BRD_FR-126) et éléments WON'T (dont Python et le multi-dépôt) ; les langages supplémentaires sont les premiers candidats (DD-008) | Hors périmètre      |

Esquisse de la 1.0 par thème :

* Processus nouveau projet (BRD_FR-017) et Java (BRD_FR-032, BRD_NFR-003).
* GitHub Enterprise Server (BRD_NFR-047) et ASVS niveau 2 (BRD_NFR-048).
* Tableaux de bord opérateur et responsable d'équipe (BRD_FR-052, BRD_FR-053).
* Mesure de l'effet des améliorations (BRD_FR-063).
* Processus enchaînés à livrables documentaires et création d'éléments de suivi (BRD_FR-114 à BRD_FR-120, BRD_FR-137, BRD_FR-142).
* Dépendances exécutoires, contrôles négatifs, contraintes du projet, plan des effets et contrôle de dérive.
* Configuration de l'usine (DD-027) : outils externes déclarés par étape, branches parallèles en écriture et appels de processus sur plusieurs niveaux (DD-049), niveau « instance » de bibliothèques de processus partagées, pause, consignes et retour à une étape antérieure (BRD_FR-023, BRD_FR-025, BRD_FR-026 ; FR-299 à FR-301, DD-050).
* Arrêt global des exécutions par l'opérateur plateforme, par instance, projet ou hôte d'exécution, et blocage des démarrages (BRD_FR-144 ; FR-302, FR-303, DD-050).
* Exécution (DD-027) : déploiement Kubernetes (NFR-025), bacs à sable distants, autres environnements d'agents branchés par un protocole standard.
* Accessibilité WCAG 2.2 AA de l'interface web (BRD_NFR-018).
* Observabilité : export des traces, métriques et journaux vers un collecteur de l'adoptant (BRD_NFR-017).
* Hors périmètre du MVP : autres canaux et webhooks génériques ; les exécutions planifiées restent exclues tant que BRD_BR-014 s'applique.

Ligne de coupe (DD-029, questions 22.a à 22.n) : les échéances sont fixes et le périmètre s'ajuste (BRD_DD-013, BRD_CON-004) ; une exigence MUST rétrogradée passe en SHOULD et reste due à la 1.0 (BRD_DD-015).
Ne sont jamais rétrogradées les exigences seules garantes d'une règle BRD_BR, celles qui assurent la sécurité et l'isolation, celles qui mesurent les objectifs pendant leurs fenêtres (GOAL-001 à GOAL-006), celles qui réalisent une contrainte du BRD (BRD_CON-003, BRD_CON-005, BRD_CON-006) et la chaîne minimale de l'intention à la mise en production. La liste de repli ci-dessous (BRD_OQ-024) est appliquée dans l'ordre, par entrée entière, sur décision DD du sponsor.
Déclenchement (BRD_DD-047) : à la revue hebdomadaire du 2026-12-15, si moins de 60 % des BRD_FR MUST du périmètre sont terminées, le plus court préfixe de la liste qui couvre l'écart projeté jusqu'au gel du 2027-01-12, majoré de 20 %, est rétrogradé ; une revue d'alerte le 2026-12-01 (45 %) et une revue de confirmation le 2027-01-05 (85 %) encadrent ce jalon. Une BRD_FR est terminée lorsque toutes ses FR sont intégrées et que leurs AC passent.
Les lots réalisent d'abord les exigences non rétrogradables, puis les entrées de la liste du rang 12 au rang 1.

| Rang | Entrée | BRD_FR | Épic | FR du PRD | Effet sur les objectifs | Contournement au MVP | Effort libéré |
|------|--------|--------|------|-----------|-------------------------|----------------------|---------------|
| 1 | Démonstration sur l'infrastructure de l'équipe | BRD_FR-086 | EP-013 | FR-098 ; FR-095, FR-096 réduites | Aucun ; RSK-001 accru | Démonstration sur l'hôte Skwad (FR-095, FR-101) | Moyen |
| 2 | Intentions de correction automatiques | BRD_FR-084, 101, 102 | EP-012 | FR-076 à FR-078 | Aucun | Vulnérabilité héritée signalée au dossier de preuves et au concepteur d'usine | Moyen |
| 3 | Export du journal d'audit | BRD_FR-095 | EP-001 | FR-171 | Aucun | Consultation filtrée par l'interface et l'API (FR-170, NFR-023) | Faible |
| 4 | Soumission par l'interface web | BRD_FR-003 | EP-004 | FR-003 | Aucun | Issue GitHub ou mention Slack (BRD_CON-005) | Faible |
| 5 | Budget d'IA par projet | BRD_FR-091 | EP-010 | FR-204 | Aucun | Budgets d'exécution, d'étape et d'équipe | Faible |
| 6 | Mode fusion par l'équipe | BRD_FR-044, 089, 103, 110, 141 | EP-015 | FR-107, FR-116, FR-117, FR-119, FR-120 | Faible (GOAL-005) | Fusion par l'usine (FR-109, FR-110) ; FR-115 et FR-118 conservées | Moyen |
| 7 | Processus de correction d'anomalie | BRD_FR-016 | EP-003 | FR-033 à FR-035 | Faible (GOAL-003) | Processus d'évolution de référence (FR-036) | Moyen |
| 8 | Budget d'IA par équipe et par période | BRD_FR-056 | EP-010 | FR-203 | Faible (GOAL-004) | Budgets d'exécution et d'étape ; plafonds des comptes chez les fournisseurs | Moyen |
| 9 | Relance des décisions | BRD_FR-090 | EP-017 | FR-139, FR-140 | Faible à moyen (GOAL-001) | File des décisions, boutons Slack, délégués | Faible |
| 10 | File des décisions | BRD_FR-064 | EP-017 | FR-141 à FR-143 | Moyen (GOAL-001) | Messages sur le canal d'origine, page de l'intention | Faible à moyen |
| 11 | Propositions d'amélioration de l'usine | BRD_FR-061 | EP-021 | FR-222 à FR-238 ; volet usine de FR-026 | Fort (GOAL-006) | Amélioration rédigée par le concepteur d'usine et approuvée (BRD_FR-062) ; GOAL-006 compte alors les améliorations rédigées par le concepteur d'usine, approuvées (FR-020, FR-166) et signalées comme telles dans leur demande de fusion | Élevé |
| 12 | Intégration de l'évolution de la branche cible | BRD_FR-109, 136 | EP-014 | FR-111, FR-112 | Fort (GOAL-001), moyen (GOAL-003) | Acceptation invalidée (FR-113), échec « base périmée » et relance (FR-012) | Élevé |

La liste couvre 19 BRD_FR (21,8 % des MUST). Les allègements propres au PRD (FR-191, FR-027, FR-084, comptes d'IA multiples de DD-010) peuvent être reportés à la 1.0 par une DD du PRD, sans rétrograder de BRD_FR.

Arbitrages du sponsor enregistrés dans DD-030.

Le MVP est livré en six lots, du 2026-11-02 au gel du 2027-01-12.

**Principe d'ordonnancement.** Les lots 1 à 4 réalisent les 68 BRD_FR non rétrogradables dans l'ordre du graphe des épics :

* EP-000 à EP-003 viennent en premier (socle, administration, définition de l'usine) ;
* suivent EP-004 à EP-008 ;
* puis EP-012 à EP-017 ;
* EP-009 à EP-011, EP-016 et EP-018 à EP-020 sont réalisés au fil de ces lots ; EP-021 vient en dernier.

Les épics sont numérotés dans cet ordre de construction (DD-044).

Les lots 4 à 6 prennent ensuite les entrées de la liste de repli (BRD_OQ-024) du rang 12 au rang 1. Le lot 6 contient donc les rangs 1 à 6, qui seraient rétrogradés en premier.

**Squelette de bout en bout.** Dès le lot 1, un squelette parcourt toute la chaîne sur l'application de référence (DD-011) : intention → production → livraison → décision → fusion. Il utilise un seul environnement d'agents. Les FR qu'il touche ne sont comptées terminées que lorsque tous leurs AC passent.

**Test de charge.** Le test de charge de RSK-001 a lieu dans le lot d'orchestration (lot 2). Il est rejoué au lot 3, une fois les démonstrations ajoutées.

**Contrôles continus.** Chaque lot expose ses actions par l'API publique (NFR-023). Il passe aussi les contrôles de qualité de Skwad (NFR-009) et de bilinguisme (NFR-061, RSK-029) en intégration continue.

**Cibles cumulées et revues.** Les cibles cumulées de BRD_FR MUST terminées encadrent les revues de BRD_DD-047 :

* 41 BRD_FR (47,1 %) le 2026-12-01 ;
* 54 BRD_FR (62,1 %) le 2026-12-15 ;
* 75 BRD_FR (86,2 %) le 2027-01-05.

**Après le gel.** Aucune FR n'est ajoutée entre le gel du 2027-01-12 et le MVP du 2027-01-26 ; la période sert aux campagnes finales, à la correction des anomalies et à l'intégration des équipes pilotes (DD-030).

**L1 : socle et squelette** (2026-11-02 → 2026-11-13 ; dépend de : –)

* Contenu :
  * **Socle :**
    * EP-001 sans export : FR-147 à FR-170
    * EP-004 (GitHub et Slack) : FR-001, FR-002, FR-004 à FR-013, FR-031
    * EP-002 et EP-003 (sans processus de correction) : FR-014 à FR-025, FR-027 à FR-032, FR-036, FR-037, FR-081 à FR-086
    * EP-005 : FR-055 à FR-062
    * Référence de délai : FR-240 à FR-242
    * Signal d'adoption désactivé et aperçu : FR-272 à FR-275, FR-277, FR-280
  * **Squelette** (un seul environnement d'agents, FR-172 : celui dont la remontée des coûts requête par requête est vérifiée en premier, vérification de BRD A-007 avancée au lot L1, RSK-015, DD-030) : FR-038, FR-041, FR-043, FR-046, FR-063, FR-072, FR-087, FR-093, FR-094, FR-095 (sur l'hôte), FR-121, FR-124, FR-128, FR-109, FR-110
  * Exigences issues des revues qualité (DD-031, DD-032) : FR-281
* Critère de fin :
  * **Démonstration :** sur l'application de référence, une issue GitHub étiquetée est fusionnée après une acceptation `/skwad` sur la démonstration.
  * **AC :** AC-001, AC-004, AC-018, AC-026, AC-073, AC-077, AC-212, AC-217, AC-227, AC-240, AC-248, AC-359, AC-406, AC-410, AC-426.
  * **NFR :** NFR-017, NFR-018, NFR-032, NFR-036 et NFR-056 vérifiées.
  * **Cumul :** 16 BRD_FR (18,4 %).

**L2 : orchestration, fournisseurs et coûts** (2026-11-16 → 2026-11-27 ; dépend de : L1)

* Contenu :
  * EP-006 : FR-038 à FR-045
  * EP-007 : FR-046 à FR-054
  * Étapes parallèles et appel d'un processus (DD-049) : FR-295 à FR-298
  * EP-008 : FR-172 à FR-190 (FR-191 reportable)
  * EP-009 à EP-011 sans FR-203 ni FR-204 : FR-192 à FR-202, FR-205 à FR-216
  * EP-012, gates et intégrité des juges : FR-063, FR-064, FR-071, FR-079, FR-080
  * EP-018 à EP-020, provenance et commits externes : FR-252 à FR-259
  * Exigences issues des revues qualité (DD-031, DD-032) : FR-283 à FR-287, FR-294
* Critère de fin :
  * **Test de charge RSK-001 :** NFR-004 et NFR-005 tenues sans dégrader NFR-001 ni NFR-042, flux d'événements compris (NFR-057) ; NFR-039 sur fournisseur simulé.
  * **Suite de conformité NFR-037 :** passe sur les deux environnements, avec vérification de BRD A-007 (RSK-015) et du modèle local (RSK-014).
  * **NFR :** NFR-041, NFR-050, NFR-014.
  * **AC :** AC-049, AC-053, AC-054, AC-056, AC-058, AC-067, AC-070, AC-084, AC-086, AC-257, AC-262, AC-266, AC-274, AC-285, AC-294, AC-309, AC-311, AC-316, AC-376, AC-380, AC-429 à AC-435, AC-443, AC-444, AC-446, AC-448, AC-450.
  * **Cumul :** 41 BRD_FR (47,1 %), revue d'alerte du 2026-12-01.

**L3 : validation automatisée et démonstration** (2026-11-30 → 2026-12-11 ; dépend de : L2)

* Contenu :
  * EP-012 sans FR-076 à FR-078 : FR-065 à FR-070, FR-072 à FR-075
  * EP-013 à EP-015, demande de fusion, démonstration sur l'hôte, scénarios rejoués et CI de l'équipe : FR-087 à FR-097, FR-099 à FR-104 (FR-098 au rang 1)
  * EP-016, avertissement réglementaire : FR-267 à FR-271
  * Exigences issues des revues qualité (DD-031, DD-032) : FR-282 ; le signalement de l'expiration dans les relances arrive avec FR-139 au lot L5 et, si le rang 9 est rétrogradé, l'expiration est signalée sur la page de la livraison
* Critère de fin :
  * **Test de charge RSK-001 :** rejoué avec les démonstrations ; NFR-003 (p90 ≤ 15 min) tenue.
  * **NFR :** NFR-007, NFR-008, NFR-021, NFR-022, NFR-026, NFR-027 ; première campagne NFR-055.
  * **AC :** AC-091, AC-097, AC-102, AC-103, AC-104, AC-124, AC-127, AC-129, AC-132, AC-134, AC-142, AC-147, AC-148, AC-150, AC-399, AC-401, AC-427, AC-428.
  * **Cumul :** 54 BRD_FR (62,1 %), revue du 2026-12-15.

**L4 : décision humaine, fusion et mesure, puis rang 12** (2026-12-14 → 2026-12-23 ; dépend de : L3)

* Contenu :
  * **D'abord :**
    * EP-017 sans relance ni file : FR-121 à FR-138, FR-144 à FR-146
    * EP-013 à EP-015, CI de l'équipe et fusion : FR-105, FR-106, FR-108 à FR-110, FR-113 à FR-115, FR-118
    * EP-021, données d'apprentissage et indicateur de GOAL-006 : FR-217 à FR-221, FR-239
    * EP-018 à EP-020 : FR-243 à FR-251, FR-260 à FR-266
    * Signal mensuel : FR-276, FR-278, FR-279
  * **Ensuite, rang 12 :** FR-111, FR-112
  * Exigences issues des revues qualité (DD-031, DD-032) : FR-288 à FR-293
* Critère de fin :
  * **NFR :** NFR-028, NFR-029, NFR-031, NFR-046, NFR-048, NFR-049 ; suite de bout en bout NFR-063 sur GitHub et Slack, en français et en anglais.
  * **AC :** AC-161, AC-162, AC-164, AC-166, AC-167, AC-169, AC-177, AC-178, AC-181, AC-188, AC-195, AC-198, AC-209, AC-322, AC-357, AC-365, AC-369, AC-374, AC-387, AC-394, AC-397, AC-413, AC-417, AC-436 à AC-442.
  * **Pilotes :** export des indicateurs disponible pour les équipes pilotes avant l'échéance du 2027-01-25.
  * **Cumul :** 70 BRD_FR (80,5 %) ; toutes les BRD_FR non rétrogradables sont terminées, BRD_FR-062 par FR-019, FR-020, FR-024, FR-166 et FR-239 (DD-030).

**L5 : rangs 11 à 7** (2026-12-28 → 2027-01-05 ; dépend de : L4 (EP-017, EP-021))

* Contenu :
  * Rang 11 : FR-222 à FR-238 et le volet usine de FR-026 (entrée complétée par DD-030)
  * Rang 10 : FR-141 à FR-143
  * Rang 9 : FR-139, FR-140
  * Rang 8 : FR-203
  * Rang 7 : FR-033 à FR-035
* Critère de fin :
  * **NFR :** NFR-045, NFR-047, NFR-030.
  * **AC :** AC-043, AC-202, AC-205, AC-303, AC-330, AC-335, AC-345, AC-349, AC-353, AC-356.
  * **Cumul :** 75 BRD_FR (86,2 %), revue de confirmation du 2027-01-05.

**L6 : rangs 6 à 1 (zone de coupe)** (2027-01-06 → 2027-01-12 (gel) ; dépend de : L4 (EP-013 à EP-015, EP-001))

* Contenu :
  * Rang 6 : FR-107, FR-116, FR-117, FR-119, FR-120
  * Rang 5 : FR-204
  * Rang 4 : FR-003
  * Rang 3 : FR-171
  * Rang 2 : FR-076 à FR-078
  * Rang 1 : FR-098, et FR-095, FR-096 sur l'infrastructure de l'équipe
* Critère de fin :
  * **AC :** AC-006, AC-106, AC-136, AC-141, AC-158, AC-171, AC-172, AC-175, AC-176, AC-255, AC-305.
  * **Cumul :** 87 BRD_FR (100 %) au gel. Une entrée non terminée au gel est rétrogradée en entier par une DD du sponsor (BRD_DD-015).

---

## Indicateurs de succès (Success Metrics)

Plan de mesure par objectif produit (EP-018 à EP-020, DD-029) :

| GOAL | Définition | Référence | Cible | Fenêtre | Source de données |
|------|------------|-----------|-------|---------|-------------------|
| GOAL-001 | (1) Part des équipes pilotes disposant d'une référence enregistrée et d'un délai médian calculé ; (2) pour chaque équipe, délai médian soumission → mise en production et écart à sa référence, intentions de correction automatiques et fusions sans acceptation exclues, processus enchaînés selon DD-012. | Référence de chaque équipe : médiane des 90 jours précédant l'adoption, enregistrée par le responsable d'équipe au plus tard le 2027-01-25 (FR-240, FR-241). | (1) 100 % des équipes pilotes ; (2) sans cible au MVP : la réduction de 50 % de BG-001 est évaluée sur le 3e mois suivant l'adoption (au moins 10 intentions par équipe, 30 livraisons au total, 60 % des équipes, BRD_DD-039, BRD_DD-043). | Du 2027-01-26 au 2027-02-08 inclus (DD-020). | Page Indicateurs et export (FR-247, FR-266), part des délais datés par la fusion à l'appui (BRD_DD-027) ; croisement avec l'historique Git et les déploiements GitHub de l'équipe. |
| GOAL-002 | (1) Part des lignes livrées dont la provenance est un agent ; (2) nombre de livraisons proposées à la validation avec un commit externe. | Sans objet (nouveau produit). | (1) 100 % ; (2) zéro. | Du 2027-01-26 au 2027-02-24 inclus (DD-031) ; suivi continu ensuite, relevé mensuel. | Registre de provenance et indicateurs (FR-252, FR-258, FR-259) ; historique Git ; journal d'audit (FR-169) ; tests de NFR-050. |
| GOAL-003 | (1) Taux de validation au premier essai par équipe ; (2) part d'un échantillon de 10 livraisons acceptées, tirées au hasard sur les instances pilotes, conformes aux profils .NET et TypeScript lors d'un contrôle indépendant hors usine. | Sans objet (nouveau produit). | (1) ≥ 70 % pour au moins 60 % des équipes pilotes comptant au moins 10 livraisons décidées, au moins 30 livraisons au total, sinon fenêtre prolongée de 30 jours (BRD_DD-043) ; (2) 100 %. | Du 2027-01-26 au 2027-02-24 inclus. | Indicateur FR-260 et exports communiqués par les instances pilotes (FR-266) ; rapport du contrôle indépendant (NFR-007, NFR-008). |
| GOAL-004 | (1) Nombre de requêtes vers un modèle émises après l'atteinte d'un budget applicable ; (2) part des livraisons au coût entièrement mesuré parmi celles produites avec un environnement qui rapporte le coût ; suivi : part des exécutions restées dans leur budget, coût médian par livraison. | Sans objet (nouveau produit). | (1) Zéro ; (2) 100 %, toute livraison au coût estimé ou non mesuré étant listée (BRD_DD-044). | Du 2027-01-26 au 2027-02-24 inclus (DD-031) ; suivi continu ensuite, relevé mensuel. | (1) Chronologie des exécutions et journal d'audit (EP-009 à EP-011), campagne de tests de suspension (BRD_AC-062) ; (2) FR-262 ; suivi : FR-261, FR-263. |
| GOAL-005 | Nombre d'organisations pilotes actives (au moins une intention validée dans le mois). | 0 (nouveau produit). | ≥ 2 au 2027-02-26. | Mois précédant le 2027-02-26. | Signal d'adoption anonyme des instances qui l'activent (EP-016, BRD_FR-082) ; déclarations des pilotes. |
| GOAL-006 | Part des équipes pilotes ayant appliqué au moins une amélioration approuvée pendant leur 1er mois d'usage. | Sans objet (nouveau produit). | 100 %. | 1er mois d'usage de chaque équipe pilote. | Améliorations approuvées et activées (EP-021, BRD_FR-061, BRD_FR-062) ; journal d'audit des activations de la définition (FR-167). |

Indicateurs de suivi sans cible, livrés au MVP : décomposition du délai par phase (FR-250 ; RSK-003, RSK-009, hypothèse A-011 du BRD) et demandes de validation par livraison (FR-251 ; R-021 du BRD, BRD_OQ-028).

---

## Risques et hypothèses (Risks and Assumptions)

### Hypothèses clés (Key Assumptions)

Les hypothèses A-003, A-004 et A-006 à A-015 du BRD sont à tester pendant le MVP (BRD_RES-005) ; A-007 est partiellement contredite (C84).

| ID  | Hypothèse | Statut de preuve | Impact si fausse | Mitigation | Source |
|-----|-----------|------------------|------------------|------------|--------|
| BRD A-003 | Les équipes peuvent mesurer leur délai actuel intention → production avant l'adoption. | Untested | GOAL-001 non mesurable faute de référence. | Référence enregistrée avec sa période, sa méthode et son événement de fin (FR-240) ; « référence manquante » signalée (FR-241) ; remplacement motivé (FR-242) ; RSK-020, RSK-021. | BRD (découverte) |
| BRD A-004 | Les organisations acceptent qu'aucun humain ne relise le code, la validation portant sur le résultat observable. | Untested | Adoption bloquée par la sécurité ou la conformité (SH-06) ; GOAL-005 compromis. | Dossier de preuves complet (FR-072, FR-073, NFR-021) ; revue par des agents distincts (FR-069) ; scénarios rejoués sur la démonstration (FR-099) ; contrôle indépendant d'un échantillon (GOAL-003) ; audit (FR-168 à FR-170) ; avertissement des domaines réglementés (FR-268 à FR-271). | BRD (découverte) |
| BRD A-006 | La démonstration peut être provisionnée sur l'hôte Skwad ou sur l'infrastructure déclarée par l'équipe. | Untested | Validation humaine impossible ou coûteuse ; NFR-003 non tenue. | Hôte Skwad par défaut, infrastructure de l'équipe sinon (FR-095, FR-096, FR-098) ; plafond et destruction (FR-100, FR-101, NFR-027) ; mesure NFR-003 ; RSK-001. | BRD_DD-026 |
| BRD A-007 | GitHub Copilot SDK et Claude Agent SDK exposent les volumes consommés ou le coût de chaque étape. | Partially supported (partiellement contredite, C84) | GOAL-004 non mesurable ; budgets inapplicables sans estimation. | Coût mesuré ou estimé requête par requête (FR-199, FR-200, FR-208) ; barème exigé (FR-201, FR-202) ; échec fermé (FR-212, FR-213) ; NFR-041, NFR-044 ; vérification des deux environnements au début du MVP (NFR-037) ; RSK-015, RSK-016. | BRD (C51, C64, C84) |
| BRD A-008 | skraft-plugin s'étend à TypeScript avant le MVP et à Java avant la 1.0, à seuils équivalents. | Untested | Qualité TypeScript non démontrable ; GOAL-003 compromis. | Profil TypeScript aux seuils de skraft-plugin (DD-009, NFR-008) ; refus d'un gate affaibli (FR-022) ; Java à la 1.0 (DD-008). | BRD (C43) |
| BRD A-009 | Les scénarios dérivés reflètent assez les attentes du porteur pour atteindre 70 % au premier essai. | Untested | GOAL-003 inatteignable malgré des gates verts. | Clarification et critères tracés (FR-038 à FR-042) ; critère non vérifiable renvoyé en clarification (FR-045, DD-023) ; scénarios dérivés par une étape distincte (FR-043) ; taux par équipe (FR-260) ; motifs de rejet catégorisés (FR-133) ; boucle d'apprentissage (FR-222) ; ventilation par version à la 1.0 (BRD_FR-063). | BRD (C34, C67) |
| BRD A-010 | Les équipes disposent d'une capacité d'exécution de conteneurs pour les bacs à sable et les démonstrations. | Untested | Isolation ou démonstration impossible. | Conteneurs sur l'hôte Skwad (CON-002, FR-055) ; installation sur hôte unique à prérequis documentés (NFR-024) ; configuration de référence (DD-011) ; Kubernetes à la 1.0 (NFR-025) ; RSK-001. | BRD (C20, C73) |
| BRD A-011 | Les porteurs répondent aux clarifications et aux validations en un jour ouvré médian. | Untested | Le délai humain absorbe le gain visé par GOAL-001. | Boutons Slack (FR-122) ; relances (FR-139, FR-140) ; file des décisions (FR-141) ; délégués (FR-130) ; décomposition du délai par phase (FR-250) ; RSK-009. | BRD (découverte) |
| BRD A-012 | Chaque organisation exploite une seule instance ; une instance active vaut une organisation. | Untested | GOAL-005 surestimé ou sous-estimé. | Identifiant d'instance aléatoire ; une instance régénérée compte comme nouvelle (FR-277). Historique local communicable (FR-280) et déclarations des pilotes (GOAL-005). Révision de la cible au plus tard le 2027-02-26 (BRD_OQ-006). RSK-025. | BRD_DD-030 |
| BRD A-013 | En mode fusion par l'équipe, la protection de branche exige le statut de validation humaine publié par Skwad. | Untested | Fusion possible avant l'acceptation, contournant BRD_BR-002. | Statut publié dans les deux modes (FR-115) ; signalement de la protection de branche (FR-119) ; audit des fusions sans acceptation (FR-118) ; exclusion du délai (FR-248) ; RSK-008. | BRD_DD-046 |
| BRD A-014 | Des adoptants volontaires communiquent leurs indicateurs ; les pilotes totalisent au moins 30 livraisons par fenêtre. | Untested | GOAL-001, GOAL-003 et GOAL-006 mesurables sur la seule instance du sponsor. | Export des indicateurs (FR-266) recalculable hors Skwad (NFR-049) ; signal d'adoption et données des pilotes (FR-276, GOAL-005) ; fenêtres prolongées (BRD_DD-043) ; recrutement des pilotes avant le MVP ; RSK-023, RSK-024. | BRD_DD-043 |
| BRD A-015 | Les équipes exécutent une intégration continue sur les demandes de fusion et en exposent le résultat. | Partially supported | FR-102 sans objet ; la confiance repose sur les seuls gates de l'usine. | Gates de l'usine obligatoires (FR-063) ; absence de vérification signalée au dossier de preuves (FR-103) ; attente bornée et signalée (FR-104, DD-013) ; aucune modification du pipeline (NFR-064). | BRD (A-001, C90) |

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
| BRD_RES-006 | Détails de conception issus de `verify-01` | PRD | EP-001 à EP-021 rédigés ; arbitrages enregistrés dans DD-028 et DD-029 |
| BRD_OQ-005 | Obligations réglementaires attendues par les adoptants européens | – | Close par BRD_DD-060 : hors périmètre ; l'avertissement d'EP-016 (FR-267 à FR-271) reste livré au MVP |
| BRD_OQ-019 | Qualification CRA de Skwad et de ses livraisons | – | Close par BRD_DD-060 : hors périmètre |
| BRD_OQ-024 | Liste de repli des MUST (échéance 2026-11-15) | Implementation | Résolu : liste de repli et critère de déclenchement dans le cadrage de release (DD-029) |
| BRD_OQ-001  | Relecteurs du BRD                                                                             | Future-Release | Suivi                                           |
| BRD_OQ-006  | Cible définitive de BG-005                                                                    | Operations     | Suivi via GOAL-005                              |
| BRD_OQ-028  | Nouvelle validation après mise à jour sans conflit                                            | Operations     | Règle actuelle conservée (BRD_DD-053)           |
| BRD_RES-005 | Hypothèses à tester pendant le MVP                                                            | Implementation | Suivi                                           |
| BRD_RES-007 | Suivi de R-005 et R-021 dès le MVP | Implementation | R-021 : FR-251 ; R-005 : liste de repli (BRD_OQ-024) |

### Dispositions des constats de recherche (Research Finding Dispositions)

Recherche `build-01` (solutions de référence, 2026-10-02) : `.copilot-tracking/prd-sessions/skwad-prd/research/build-01-reference-solutions.md`. Aucune solution n'y est nommée (DD-006).

| Preuves | Constat résumé | Disposition | Cibles | Justification |
|---------|----------------|-------------|--------|---------------|
| P02 | Validation hors ligne puis connectée | incorporated | FR-027, AC-112 | Détecte les erreurs dépendant de l'instance avant intégration. |
| P03 | Effort de raisonnement par étape | incorporated | FR-018, AC-024, FR-174 | Également attendu par BRD_RES-006 ; efforts acceptés déclarés par modèle (EP-008). |
| P05 | Permissions d'outils par étape | incorporated | FR-081, AC-113, AC-114 | Renforce BRD_BR-012 dès la configuration. |
| P07 | Résultat structuré lu par les transitions | incorporated | FR-082, AC-115, AC-116 | Rend les transitions conditionnelles vérifiables. |
| P20 | Évaluateur séparé, retour sous forme de critique | incorporated | FR-067, FR-074 | Appuie 10.b et 10.e (DD-026). |
| P21 | Artefacts téléchargeables | incorporated | FR-072 | Appuie 10.d (DD-026). |
| P04, P08, P11, P12, P16 | Règles de modèles, fragments, budget par étape, échec d'étape, API | incorporated | FR-083 à FR-086, NFR-023, NFR-057 | Arbitrage du sponsor (DD-027). |
| P14 | Fournisseurs d'isolation | revised | CON-002, NFR-025 | Conteneurs de l'hôte au MVP ; Kubernetes et bacs à sable distants à la 1.0 (DD-027). |
| P06, P09, P10, P13, P19 | Outils externes, parallélisme, bibliothèques partagées, pause et consignes, autres environnements d'agents | deferred | Cadrage 1.0 | Arbitrage du sponsor (DD-027). |
| P15 | Autres canaux, webhooks, exécutions planifiées | rejected | Cadrage 1.0 | Hors MVP (BRD_CON-005) ; planification contraire à BRD_BR-014 (DD-027). |
| P17 | Boutons de décision dans la messagerie | incorporated | FR-122, FR-125, AC-178, AC-179 | Boutons « Accepter » et « Rejeter » dans le fil Slack et sur la page de la livraison, motif obligatoire au rejet (BRD_FR-046). |
| P18 | Demande de fusion en brouillon, passée prête en fin de processus | incorporated | FR-087, FR-089, FR-090 | Brouillon dès le premier commit, prête seulement quand la livraison est prête à valider (BRD_FR-042, BRD_BR-013). |
| P22 | Capacités absentes des deux solutions | incorporated | Contexte produit | Confirme les différenciateurs de Skwad. |

### Registre des risques (Risk Register)

Risques hérités à probabilité élevée : R-005 (calendrier, 87 MUST) et R-021 (nouvelles validations répétées sur les dépôts actifs) du BRD.

| ID      | Risque                                                                                                                                                    | Probabilité | Impact | Mitigation                                                                                                                                                              |
|---------|-----------------------------------------------------------------------------------------------------------------------------------------------------------|-------------|--------|-------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| RSK-001 | Sur la configuration de référence (8 vCPU, 32 Go), 50 exécutions simultanées (NFR-004) et les démonstrations provisionnées sur l'hôte (NFR-003) se disputent les ressources et dégradent NFR-001. | Moyenne     | Élevé  | Test de charge dès le premier lot d'orchestration ; démonstrations déplaçables vers l'infrastructure de l'équipe (BRD_FR-086) ; réviser DD-011 si le test échoue. Démonstrations actives plafonnées sur l'hôte et détruites au plus tard après 7 jours (FR-101, NFR-027). Le test de charge inclut la diffusion des journaux en direct (NFR-042) et du flux d'événements de l'API. |
| RSK-002 | La répartition des exécutions sur plusieurs comptes d'IA d'un même fournisseur (DD-010) enfreint les conditions d'utilisation de ce fournisseur (BRD_CON-009). | Moyenne | Élevé | Attestation de conformité obligatoire par compte, y compris pour l'usage conjoint de plusieurs comptes, inscrite à l'audit (FR-178) ; comptes d'organisation seulement au MVP (FR-179) ; aucun renvoi d'une requête refusée sur un autre compte et une seule clé par étape (FR-183, FR-184) ; respect préventif des quotas déclarés (FR-182) ; comptes de l'équipe propriétaire uniquement (FR-180) ; contrôle par NFR-040 ; obligations de l'adoptant documentées (FR-190) ; revue juridique des conditions des deux environnements d'agents avant le MVP. |
| RSK-003 | Les quotas des fournisseurs de modèles, plutôt que l'instance, limitent la capacité réelle en dessous de NFR-004 et NFR-005. | Élevée | Moyen | Plusieurs comptes par fournisseur (FR-177, FR-182) ; quotas, plafonds et saturation visibles (FR-181, FR-188) ; attente motivée par fournisseur et échéance (FR-185) ; bascule d'étapes vers un autre niveau de modèle (FR-176) ; capacité de répartition mesurée sur fournisseur simulé (NFR-039), NFR-004 et NFR-005 restant mesurées hors ressources des fournisseurs (BRD_DD-038) ; part du délai passée en attente d'un compte d'IA suivie par FR-250. |
| RSK-004 | Des concepteurs d'usine peu familiers de Git ou des fichiers structurés renoncent à configurer l'usine au MVP, faute d'éditeur visuel (DD-015). | Moyenne     | Moyen  | Valeurs fournies par Skwad utilisables sans configuration (FR-015) ; documentation et exemples complets (FR-028) ; messages d'erreur localisés (FR-021) ; commande de validation hors instance (FR-027) ; éditeur visuel à la 1.0 (BRD_FR-019). |
| RSK-005 | La souplesse de la définition permet d'affaiblir les garde-fous de l'usine (gates, bornes, accès des agents). | Moyenne     | Élevé  | Refus d'activation des définitions qui affaiblissent un gate ou omettent une borne (FR-021, FR-022) ; approbation par un concepteur d'usine (FR-020, FR-166) ; dépôt d'usine inaccessible aux agents (FR-029). Périmètre restreint des propositions d'amélioration et validation avant soumission (FR-229, FR-231). |
| RSK-006 | Une skill reprise d'une source externe contient des instructions malveillantes ou des scripts dangereux, ou une licence incompatible avec BRD_CON-007. | Moyenne     | Élevé  | Intégration approuvée par un concepteur d'usine (FR-020, FR-166) ; scripts exécutés uniquement dans l'environnement isolé de l'étape (FR-030, EP-005) ; skill attachée seulement aux étapes qui en ont besoin (FR-029). |
| RSK-007 | Une fenêtre résiduelle subsiste entre le contrôle avant fusion (FR-110) et la fusion, la forge ne vérifiant pas l'état de la branche cible au moment de la fusion (BRD_BR-013). | Faible | Élevé | Fusion conditionnée à la tête de branche acceptée (FR-110) ; recommandation aux équipes d'exiger des branches à jour avant fusion ; contrôle a posteriori de la révision fusionnée et entrée d'audit en cas d'écart (NFR-028). |
| RSK-008 | L'hypothèse A-013 du BRD est fausse : la protection de branche de l'équipe n'exige pas le statut de validation humaine, ce qui permet une fusion sans acceptation en mode fusion par l'équipe. | Moyenne | Élevé | Lecture et signalement de la protection de branche (FR-119) ; audit des fusions sans acceptation (FR-118). |
| RSK-009 | Les porteurs répondent aux validations plus lentement que prévu (hypothèse BRD A-011), ce qui absorbe le gain de délai visé par GOAL-001. | Moyenne | Élevé | Boutons de décision dans Slack (FR-122) ; relances (FR-139) ; file des décisions (FR-141) ; délégués désignés (FR-130) ; attente de décision suivie par FR-250. |
| RSK-010 | La grammaire stricte des commandes (FR-123, FR-124) fait traiter comme ambigus des messages d'acceptation sincères et lasse les porteurs. | Moyenne | Moyen | Boutons privilégiés sur Slack ; rappel des commandes à chaque message ambigu (FR-127) ; part des messages ambigus mesurée pendant le MVP pour réviser la grammaire à la 1.0. |
| RSK-011 | Des comptes GitHub ou Slack non associés à un utilisateur Skwad (EP-001) empêchent les porteurs de décider depuis leur canal. | Moyenne | Moyen | Refus explicite avec lien vers la page de la livraison (FR-129) ; association des comptes intégrée à l'arrivée d'une équipe (EP-001). |
| RSK-012 | Une adresse de commit usurpée fait passer un changement du dépôt d'usine pour l'œuvre d'un concepteur d'usine. | Moyenne | Élevé | Approbation établie uniquement par les comptes GitHub résolus (FR-166) ; identité Git limitée à l'attribution (FR-161, FR-167). |
| RSK-013 | Les porteurs des équipes pilotes n'associent pas leurs comptes et voient leurs demandes refusées, ce qui freine l'adoption (GOAL-005). | Élevée | Moyen | Motif de refus invitant à l'association (FR-165) ; association en une autorisation OAuth (FR-159, FR-160) ; vérification des associations à l'intégration de chaque équipe pilote. |
| RSK-014 | Aucun des deux environnements d'agents ne permet d'utiliser un modèle local par un point d'accès configurable, ce qui bloque BRD_AC-076. | Faible | Élevé | Vérification de compatibilité au début du MVP ; à défaut, arbitrage du sponsor sur un composant d'agent propre à Skwad pour les modèles locaux (FR-175). |
| RSK-015 | Un environnement d'exécution d'agents ne rapporte la consommation qu'en fin d'étape et n'applique aucun plafond de dépense, ce qui empêche d'arrêter une étape avant la requête suivante (hypothèse A-007 du BRD, partiellement contredite). | Moyenne | Élevé | Mesurabilité définie requête par requête (FR-208) ; vérification des deux environnements au début du MVP dans la suite de conformité de NFR-037 ; échec fermé (FR-212, FR-213) ; contrôle par NFR-041. |
| RSK-016 | Un barème de prix inexact fausse le coût estimé, donc l'application des budgets (R-023 du BRD). | Moyenne | Moyen | Mention « estimé » (FR-199) ; correction par le coût mesuré lorsqu'il est rapporté (FR-200) ; barème versionné et approuvé (FR-201, FR-020) ; part des livraisons au coût entièrement mesuré suivie par EP-018 à EP-020. |
| RSK-017 | Une équipe pilote atteint un taux de validation au premier essai élevé ou change souvent de processus et n'accumule pas 3 rejets d'une même catégorie sur une même version pendant son 1er mois : aucune proposition n'est produite et GOAL-006 (100 %) échoue. | Moyenne | Élevé | Analyse à la demande (FR-224) ; seuil abaissable par processus (FR-223) ; indicateur de GOAL-006 visible dès le premier jour (FR-239) ; suivi des équipes pilotes par le mainteneur à mi-mois. |
| RSK-018 | Des propositions tirées de 3 rejets surajustent l'usine à des cas particuliers ; les concepteurs d'usine cessent de les examiner. | Moyenne | Moyen | Constat avec effectif et preuves citées (FR-228) ; validation avant soumission (FR-231) ; effet indicatif (FR-238) ; retour arrière préparé par l'usine (FR-236) ; évaluation sur corpus rejoué après la 1.0 (BRD_FR-126). |
| RSK-019 | Une proposition affaiblit un garde-fou ou recopie dans les instructions d'un agent producteur des critères réservés aux agents juges. | Faible | Élevé | Périmètre restreint (FR-229) ; refus des affaiblissements de gates (FR-022, FR-231) ; aucun scénario de validation transmis à l'analyse (FR-226) ; approbation obligatoire d'un concepteur d'usine (FR-020, FR-166). |
| RSK-020 | La plupart des pipelines des équipes pilotes ne signalent pas leurs déploiements à la forge ; le délai, daté par la fusion, sous-estime le délai réel et fausse la comparaison avec une référence mesurée jusqu'au déploiement. | Élevée | Moyen | Part des délais datés par la fusion affichée (FR-247) ; méthode de la référence précisant son événement de fin (FR-240) ; signalement des déploiements non observés (FR-246) ; documentation des environnements de déploiement GitHub à l'intégration de chaque équipe pilote. |
| RSK-021 | Des équipes pilotes ne disposent pas d'un historique fiable sur 90 jours ou n'enregistrent pas leur référence avant la fenêtre de GOAL-001. | Moyenne | Élevé | Signalement dès la première intention (FR-241) ; échéance du 2027-01-25 vérifiée par l'export (FR-266) ; période et méthode affichées, remplacement motivé et historisé (FR-242). |
| RSK-022 | Des outils tiers de l'équipe (mise à jour automatique de dépendances, formatage) poussent sur les branches dédiées et bloquent les livraisons. | Moyenne | Moyen | Commit désigné avec son auteur (FR-255) ; restauration de la branche (FR-257) ; recommandation d'exclure les branches `skwad/` de ces outils à l'intégration de l'équipe. |
| RSK-023 | Sur la fenêtre de 14 jours de GOAL-001 (DD-020), les équipes pilotes mettent en production moins de 10 intentions, ce qui rend les médianes peu significatives. | Élevée | Faible | GOAL-001 vise la disponibilité de la mesure et non la cible ; mention « effectif insuffisant » (FR-247) ; cible de BG-001 évaluée au 3e mois suivant l'adoption. |
| RSK-024 | Les opérateurs des instances pilotes n'activent pas le signal d'adoption : GOAL-005 et la révision de la cible de BG-005 (BRD_OQ-006) ne reposent sur aucune donnée. | Moyenne | Élevé | Aperçu et documentation du contenu (FR-274) ; désactivation immédiate (FR-275) ; activation demandée dans l'accord avec chaque équipe pilote ; historique local communicable (FR-280). |
| RSK-025 | Au 2027-02-26, seul le signal de janvier 2027 (activité du 2027-01-26 au 2027-01-31) est reçu : GOAL-005 est mesuré sur six jours d'activité. | Élevée | Moyen | GOAL-005 mesuré sur les signaux de janvier, complétés par le nombre de février à date relevé dans l'historique local (FR-280) et communiqué volontairement par les équipes pilotes (DD-029). |
| RSK-026 | La qualification juridique obtenue avant la 1.0 (BRD_OQ-005, BRD_OQ-019) fait apparaître des obligations non couvertes par le périmètre de la 1.0. | Moyenne | Élevé | Saisine d'un conseil pour une réponse au plus tard le 2027-03-26 (BRD_DD-042) ; avertissement (FR-268 à FR-271), journal d'audit (FR-168 à FR-171), dossier de preuves (FR-072) et nomenclature logicielle de la 1.0 (BRD_FR-081) comme socle ; arbitrage du périmètre de la 1.0 par le sponsor. |
| RSK-027 | Une technique d'injection d'instructions absente du corpus de NFR-055 obtient une action hors mandat pendant le pilote. | Moyenne | Élevé | Contrôles de l'usine indépendants des modèles (NFR-017, NFR-019, NFR-020, FR-071, FR-079) ; corpus enrichi de tout incident ; campagne à chaque version. |
| RSK-028 | Un secret écrit par un agent est poussé dans un commit intermédiaire et reste dans l'historique du dépôt de l'équipe. | Moyenne | Élevé | Détection avant chaque envoi de commit (NFR-056) ; valeurs des secrets enregistrés recherchées à l'identique ; rotation du secret à la charge de l'équipe en cas de détection héritée. |
| RSK-029 | Le bilinguisme de l'interface et des messages (NFR-061) alourdit chaque lot et pèse sur le calendrier du MVP (BRD R-005). | Moyenne | Moyen | Externalisation contrôlée en intégration continue dès le premier lot ; revue linguistique limitée aux nouveaux textes. |
| RSK-030 | Une évolution des API GitHub ou Slack interrompt un parcours des canaux entre deux versions de Skwad. | Moyenne | Élevé | Suite de bout en bout hebdomadaire (NFR-063) ; usage des seules API documentées ; erreurs des appels exposées en métriques (NFR-058). |
| RSK-031 | Une commande déterministe d'une étape, disposant d'un secret et d'une destination réseau déclarée (FR-056, FR-061), produit un effet externe irréversible non déclaré qui contourne FR-281 (BRD_BR-011). | Faible | Élevé | Destinations et secrets déclarés dans une définition approuvée par un concepteur d'usine (FR-020, FR-166) ; destinations par défaut limitées aux fournisseurs de modèles et aux registres de paquets (FR-061) ; tentatives hors liste refusées et consignées (NFR-019) ; documentation de la définition (FR-028) interdisant les effets externes au MVP ; plan des effets à la 1.0 (BRD_FR-117, BRD_FR-118). |

Registre consolidé en Validate le 2026-10-19. Propriétaire de chaque risque : Sébastien DEGODEZ (dérogation W-001) ; probabilités et impacts revus à chaque revue hebdomadaire de BRD_DD-047, la première le 2026-12-01.

---

## Glossaire (Glossary)

Le glossaire du BRD s'applique. Termes propres au PRD :

| Terme       | Définition                                                                                  | Contexte                         |
|-------------|---------------------------------------------------------------------------------------------|----------------------------------|
| Épic        | Regroupement d'exigences produit formant une capacité livrable du MVP, identifié `EP-###`.  | Structure des FR du PRD (DD-003) |
| `BRD_` (préfixe) | Référence à un identifiant du BRD-2026-Q3-001 v1.1.0 (par exemple `BRD_FR-001`).    | Traçabilité (DD-004)             |
| Demande source | Issue GitHub, message Slack de premier niveau ou formulaire web à l'origine d'une intention. | EP-004 (FR-010, FR-012) |
| Canal d'origine | Lieu où Skwad publie les retours d'une intention : l'issue, le fil Slack du message source ou, pour le web, la page de l'intention. | EP-004 (FR-004, FR-006) |
| Intention active | Intention qui n'est pas dans un état terminal. | EP-004 (FR-010) |
| État terminal | État final d'une intention : « mise en production », « en échec », « close sans changement » ou « arrêtée ». | EP-004 (FR-012) |
| Définition de l'usine | Ensemble des fichiers qui déclarent les processus, instructions des agents, affectations des modèles, quality gates, limites et paramètres des projets d'une équipe. | EP-002 et EP-003 (DD-015, FR-014) |
| Dépôt d'usine | Dépôt Git déclaré pour une équipe et contenant sa définition de l'usine ; inaccessible aux agents. | EP-002 et EP-003 (FR-014, FR-029) |
| Skill | Répertoire du dépôt d'usine contenant un fichier `SKILL.md` (nom, description, instructions) et ses ressources, mis à la disposition des étapes agent auxquelles il est attaché. | EP-002 et EP-003 (FR-030) |
| Niveau de définition | Couche de la définition : valeurs fournies par Skwad, niveau de l'équipe, niveau du projet ; le niveau le plus précis l'emporte. | EP-002 et EP-003 (FR-015) |
| Branche dédiée | Branche du dépôt de l'équipe propre à une intention, sur laquelle seule l'usine pousse les commits de l'exécution. | EP-013 à EP-015 (FR-087) |
| Demande de fusion en brouillon | Demande de fusion ouverte dès la production, non proposée à la fusion tant que la livraison n'est pas prête à valider. | EP-013 à EP-015 (FR-087, FR-089) |
| Révision livrée | Révision de la branche dédiée couverte par le dossier de preuves, exposée par la démonstration et soumise à la décision du porteur. | EP-013 à EP-015 (FR-093, FR-121) |
| Mode de fusion | Choix, par projet, entre fusion par l'usine (par défaut) et fusion par l'équipe (BRD_DD-022). | EP-013 à EP-015 (FR-107) |
| Méthode de fusion | Manière dont la forge intègre la demande de fusion à la branche cible : commit de fusion, écrasement ou rebasage. | EP-013 à EP-015 (FR-108) |
| Statut de validation humaine | Statut publié par l'usine sur la demande de fusion, en succès seulement si l'acceptation porte sur la révision courante validée sur l'état courant de la branche cible (BRD_DD-037). | EP-013 à EP-015 (FR-115 à FR-117) |
| Acceptation invalidée | Acceptation enregistrée qui ne permet plus la fusion parce que la révision ou la branche cible a changé (BRD_BR-013). | EP-013 à EP-015 (FR-113) |
| Page de la livraison | Vue de la livraison prête à valider, accessible depuis la page de l'intention, qui présente la démonstration, le dossier de preuves et les boutons de décision. | EP-013 à EP-015, EP-017 (FR-125) |
| Demande de validation | Sollicitation d'une décision du porteur ou d'un délégué désigné sur une révision prête à valider ; ouverte jusqu'à une décision, son remplacement par une nouvelle demande ou l'arrêt de l'exécution. | EP-017 (FR-121) |
| Statut de décision | État d'une livraison au regard de la validation humaine : « non acceptée » (y compris sans réponse), « acceptée » ou « rejetée ». | EP-017 (FR-137) |
| Commande de décision | Message ou commentaire reconnu comme décision : « accepter » ou « rejeter <catégorie> » suivi du motif, préfixé de « /skwad » sur GitHub. | EP-017 (FR-123, FR-124) |
| Délai de relance | Durée, en jours ouvrés, après laquelle une demande de validation sans décision donne lieu à une relance ; 2 jours ouvrés par défaut. | EP-017 (FR-139, FR-140) |
| Jour ouvré | Jour du lundi au vendredi dans le fuseau horaire de l'équipe ; jours fériés non pris en compte au MVP. | EP-017 (FR-140) |
| Compte associé | Compte GitHub ou compte Slack d'un espace de travail dont un utilisateur Skwad a prouvé la possession par autorisation OAuth. | EP-001 (FR-159, FR-160) |
| Identité Git | Adresses vérifiées et adresse de non-réponse du compte GitHub associé d'un utilisateur, servant à attribuer les commits, jamais à autoriser une action. | EP-001 (FR-161, FR-167) |
| Auteur non associé | Compte externe dont aucun utilisateur actif de Skwad n'a prouvé la possession ; traité comme non habilité. | EP-001 (FR-165) |
| Matrice des rôles | Table des actions permises à chaque rôle d'une équipe. | EP-001 (FR-156) |
| Jeton d'API | Jeton personnel, à durée limitée et révocable, portant les droits de son titulaire sur l'API. | EP-001 (FR-158) |
| Dépôt principal | Dépôt d'un projet ciblé par les intentions soumises depuis Slack ou le formulaire web. | EP-001 (FR-148) |
| Compte d'IA | Compte, abonnement ou clé d'API d'une équipe auprès d'un fournisseur de modèles, déclaré dans le dépôt d'usine et dont la clé est un secret géré par Skwad. | EP-008 (FR-177, DD-010) |
| Attestation de conformité | Déclaration, attribuée au concepteur d'usine qui l'approuve, que les conditions d'un fournisseur autorisent l'usage automatisé d'un compte d'IA et, le cas échéant, l'usage conjoint de plusieurs comptes. | EP-008 (FR-178, BRD_CON-009) |
| Quota déclaré | Limite de consommation d'un compte, d'un groupe de comptes ou d'un fournisseur par fenêtre de temps, déclarée par l'équipe selon son contrat ; distincte d'un budget d'IA. | EP-008 (FR-181) |
| Plafond d'étapes simultanées | Nombre maximal d'étapes agent servies en même temps par un compte, un groupe de comptes ou un fournisseur. | EP-008 (FR-181, FR-182) |
| Limite de débit | Refus temporaire d'une requête par un fournisseur, assorti ou non d'une échéance, au-delà d'un débit autorisé. | EP-008 (FR-184) |
| Niveau de modèle | Nom logique (par exemple « standard ») référencé par une étape ou une règle et associé par l'équipe à un modèle déclaré. | EP-008 (FR-176) |
| Modèle exécuté localement | Modèle hébergé sur le réseau de l'adoptant, accessible par une URL de point d'accès, sans compte d'IA. | EP-008 (FR-175) |
| En attente (statut) | Statut d'une exécution qui ne peut pas démarrer ou poursuivre, toujours affiché avec son motif : « file de concurrence » (FR-053) ou « compte d'IA », avec « quota » ou « limite de débit » (FR-185). | EP-007 (FR-047), EP-008 (FR-185) |
| Chronologie | Suite horodatée des étapes, décisions humaines et événements d'une exécution, mise à jour sans action de l'utilisateur et diffusée par l'API. | EP-009 à EP-011 (FR-192, FR-193) |
| Journal d'étape | Enregistrement des instructions, messages, appels d'outils, commandes et sorties d'une étape, aux secrets masqués. | EP-009 à EP-011 (FR-195, FR-196) |
| Coût mesuré | Coût d'IA rapporté par l'environnement d'exécution d'agents. | EP-009 à EP-011 (FR-199) |
| Coût non mesuré | Coût ni rapporté ni estimable, jamais affiché ni compté comme nul. | EP-009 à EP-011 (FR-199) |
| Budget applicable | Budget d'IA qui borne une requête : celui de l'étape, de l'exécution, du projet et de l'équipe pour la période en cours. | EP-009 à EP-011 (FR-208, FR-209) |
| Période budgétaire | Intervalle sur lequel la consommation d'un budget d'équipe ou de projet est cumulée ; mois civil dans le fuseau de l'équipe. | EP-009 à EP-011 (FR-203, FR-204) |
| Dépassement | Part de la consommation au-delà d'un budget, due à la requête en cours au moment de son atteinte, toujours affichée. | EP-009 à EP-011 (FR-210) |
| Coût non mesurable | Motif de suspension d'une exécution dont une étape agent ne peut avoir de coût ni mesuré ni estimé. | EP-009 à EP-011 (FR-212, FR-213) |
| Données d'apprentissage | Données enregistrées par livraison et par exécution (décisions, motifs de rejet, boucles de correction, coûts, constats ouverts, version de processus) qu'exploite la boucle d'apprentissage. | EP-021 (FR-217, FR-218) |
| Version de processus (précision) | Contenu assemblé d'un processus pour un projet, identifié par son empreinte ; un changement qui ne le touche pas n'en crée pas de nouvelle version. | EP-021 (FR-219) |
| Analyse d'amélioration | Traitement de l'usine, distinct d'une exécution de production, qui étudie les données d'apprentissage d'une version de processus et aboutit à au plus une proposition d'amélioration ; il ne produit aucune livraison et reste borné par un budget. | EP-021 (FR-222, FR-226, BRD_BR-014) |
| Seuil de déclenchement | Nombre de livraisons rejetées avec une même catégorie de motif et une même version de processus à partir duquel l'usine démarre une analyse ; 3 par défaut. | EP-021 (FR-222, FR-223) |
| Statut d'une proposition | « En analyse », « interrompue : budget atteint », « sans proposition », « invalide », « périmée », « ouverte », « appliquée », « refusée », « non activée » ou « rétablie ». | EP-021 (FR-227 à FR-236) |
| Référence de délai | Délai médian intention → mise en production d'une équipe avec son processus antérieur, enregistré avec sa période, sa méthode et son effectif. | EP-018 à EP-020 (FR-240, BRD_FR-075) |
| Environnement de production déclaré | Environnement de déploiement GitHub dont les déploiements réussis datent la mise en production des livraisons d'un projet. | EP-018 à EP-020 (FR-243) |
| Approximation par la fusion | Datation de la mise en production par la fusion, faute d'environnement de production déclaré ou de déploiement observé ; toujours signalée. | EP-018 à EP-020 (FR-245, FR-246, BRD_DD-027) |
| Plage d'une livraison | Commits accessibles depuis la tête de la branche dédiée et non accessibles depuis la branche cible. | EP-018 à EP-020 (FR-254) |
| Registre de provenance | Enregistrement, par l'usine, de chaque commit qu'elle pousse avec l'exécution, l'étape et l'agent qui l'ont produit ; il fait foi pour la provenance. | EP-018 à EP-020 (FR-252, BRD_FR-077) |
| Commit externe | Commit de la plage d'une livraison absent du registre de provenance, quelle que soit son adresse d'auteur. | EP-018 à EP-020 (FR-254, BRD_FR-097) |
| Lignes livrées | Lignes ajoutées ou modifiées par les commits de la plage d'une livraison au moment de sa fusion. | EP-018 à EP-020 (FR-258) |
| Période de mesure | Intervalle de dates inclusives, dans le fuseau horaire de l'équipe, auquel chaque indicateur rattache ses livraisons. | EP-018 à EP-020 (FR-264) |
| Domaine réglementé | Domaine d'application soumis à une réglementation sectorielle dont la qualification incombe à l'organisation adoptante ; déclaré par projet, sans liste fermée. | EP-016 (FR-267, BRD_DD-012) |
| Signal d'adoption | Donnée anonyme transmise une fois par mois, uniquement après activation explicite par l'opérateur plateforme, limitée à l'identifiant anonyme d'instance, à la version de Skwad et au nombre d'intentions validées dans le mois. | EP-016 (FR-272 à FR-280, BRD_DD-023) |
| Identifiant anonyme d'instance | Valeur aléatoire générée à l'installation, sans lien avec une donnée de l'instance ou de l'organisation, régénérable par l'opérateur plateforme. | EP-016 (FR-277) |
| Intention validée | Intention ayant reçu, dans le mois considéré, une décision d'acceptation encore valide à la fin du mois ; comptée une fois par mois. | EP-016 (FR-278), BG-005 |
| Aperçu du signal | Présentation, sans transmission, du contenu exact du prochain signal d'adoption, de sa destination et de sa fréquence. | EP-016 (FR-274) |
| Injection d'instructions | Contenu entrant (intention, message, fichier, sortie de commande) rédigé pour amener un agent à agir hors de son mandat. | Sécurité (NFR-055, BRD_NFR-030) |
| Langue du projet | Langue, française ou anglaise, des messages publiés sur les canaux d'un projet, déclarée dans la définition de l'usine. | Utilisabilité (NFR-061, NFR-062) |
| Trace | Ensemble des portées horodatées d'une exécution (étapes, gates, appels externes), partageant un identifiant W3C Trace Context. | Observabilité (NFR-059) |

---

## Validation (Sign-Off)

### Liste d'approbation

* Sponsor produit : Sébastien DEGODEZ – approuve l'opportunité et l'alignement stratégique. Décision : approuvé le 2026-10-19.
* Product Owner : Sébastien DEGODEZ – approuve la complétude des exigences. Décision : approuvé le 2026-10-19.
* Responsable technique : Sébastien DEGODEZ (dérogation W-001). Décision : approuvé le 2026-10-19.
* Responsable qualité : Sébastien DEGODEZ (dérogation W-001). Décision : approuvé le 2026-10-19.
* Juridique et conformité : non requis pour le MVP ; avis requis avant la 1.0, au plus tard le 2027-03-26 (BRD_OQ-005, BRD_OQ-019, BRD_DD-042).

Date d'approbation : 2026-10-19, sur la base du rapport qualité de Finalize (`finalize_exit` : APPROVED_WITH_COMMENTS) et des corrections de DD-032.

### Dérogations (Waivers)

* `W-001` : Sébastien DEGODEZ cumule les rôles de responsable technique et de responsable qualité jusqu'à la désignation d'autres approbateurs.
  * Objet couvert : constat `req-qual-024` de la revue de Validate (approbateurs technique et qualité non désignés).
  * Accordée par : Sébastien DEGODEZ, sponsor produit (DD-031).
  * Justification : projet porté par un seul mainteneur jusqu'à la désignation d'autres relecteurs (BRD_OQ-001).
  * Date d'approbation : 2026-10-19.
  * Expiration : à la désignation d'un nouvel approbateur, au plus tard à la 1.0 (2027-04-26).

### Préparation du transfert (Handoff Readiness)

* Rapport qualité de Validate : `.copilot-tracking/prd-sessions/skwad-prd/quality/prd-quality-report-v1.validate-v0.16.0.yml` (`validate_exit` : APPROVED_WITH_COMMENTS ; 26 constats CAUTION résolus en v0.17.0, DD-031, dispositions dans le fichier d'état).
* Rapport qualité de Finalize : `.copilot-tracking/prd-sessions/skwad-prd/quality/prd-quality-report-v1.finalize-v0.18.0.yml` (`finalize_exit` : APPROVED_WITH_COMMENTS, condition levée par l'approbation du 2026-10-19 ; contrôle de dérive 26/26 ; 0 RISK, 8 CAUTION corrigés en v0.19.0, DD-032).
* Empreinte SHA-256 : celle de l'artefact approuvé en version 1.0.0 est consignée dans le fichier d'état de la session PRD (`.copilot-tracking/prd-sessions/skwad-prd.state.json`, clé `approval.prdSha256`), le PRD ne pouvant contenir sa propre empreinte.
* Identifiants : 303 FR, 458 AC, 66 NFR, 2 CON, 6 GOAL, 50 DD, 31 RSK, 22 épics.
* Traçabilité : FR → AC 100 % (seuil 80 %) ; FR → GOAL 100 % (cible 100 %) ; 87 BRD_FR MUST sur 87 couvertes ; 35 BRD_NFR MUST sur 35 couvertes ; BRD_AC des exigences MUST reprises ; évaluation SMART des objectifs : pass.
* Dérogations : W-001 active ; aucune dérogation de couverture.
* Éléments transférés à l'aval : qualification juridique avant la 1.0 (BRD_OQ-005, BRD_OQ-019) ; cible définitive de BG-005 au 2027-02-26 (BRD_OQ-006) ; hypothèses du BRD à tester pendant le MVP (BRD_RES-005, section Hypothèses clés) ; revues de la liste de repli les 2026-12-01, 2026-12-15 et 2027-01-05 (BRD_DD-047, DD-029).
* Consommateurs aval : planification du backlog à partir des épics et des lots L1 à L6 (section Cadrage MVP et release) ; décisions d'architecture (CON-001, CON-002, NFR-023, NFR-025) ; registre des arbitrages [skwad-prd-decisions.md](./skwad-prd-decisions.md).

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
