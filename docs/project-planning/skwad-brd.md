---
brd_id: "BRD-2026-Q3-001"
title: "Skwad – Usine logicielle autonome (dark factory)"
status: "draft"
version: "1.2.0-draft.4"
owners: ["Sébastien DEGODEZ"]
reviewers: ["Sébastien DEGODEZ (relecteur unique jusqu'à désignation d'autres relecteurs avant la 1.0)"]
created_date: "2026-09-27"
last_updated: "2026-11-14"
business_goal_ids: ["BG-001", "BG-002", "BG-003", "BG-004", "BG-005", "BG-006"]
business_goal_smart_status: "pass"
fr_to_ac_coverage_threshold_pct: 80.0
diagram_format: "mermaid"
lineage:
  supersedes: []
  superseded_by: []
last_brd_id: null
requirement_id_prefixes:
  fr: "FR"
  ac: "AC"
  nfr: "NFR"
  con: "CON"
  br: "BR"
license: "CC-BY 4.0 (Microsoft HVE-Core)"
---

> **BRD-2026-Q3-001** | Statut : draft | Version : 1.2.0-draft.4 | Dernière mise à jour : 2026-11-14

## Résumé exécutif (Executive Summary)

Skwad est un produit open source, auto-hébergé, qui permet à des équipes de développement d'opérer une « dark factory » logicielle : une usine dans laquelle des agents d'intelligence artificielle transforment une intention exprimée par un humain en changements logiciels livrés, testés et démontrables, sans qu'aucun humain n'écrive ni ne modifie le code.

Le moteur principal de l'initiative est la réduction du délai de mise sur le marché. L'objectif principal (BG-001) est de réduire de 50 % le délai médian entre l'expression d'une intention et la mise en production, comparé au processus actuel de chaque équipe adoptante.

Dans Skwad, l'humain intervient à deux moments seulement : il formule l'intention, puis il valide le résultat à partir des changements livrés dans le dépôt Git de l'équipe et d'un environnement de démonstration, ou des documents livrés lorsque le processus produit un livrable documentaire. Les intentions arrivent par les canaux que l'équipe utilise déjà, d'abord GitHub et Slack.
Skwad couvre trois profils d'utilisateurs principaux : le porteur d'intention, le concepteur d'usine et l'opérateur plateforme ; un responsable d'équipe suit en outre les indicateurs de son équipe. Chaque équipe apporte ses propres fournisseurs et modèles d'IA, dans le cloud ou en local.
Au lancement, deux environnements d'exécution d'agents sont pris en charge : GitHub Copilot SDK et Claude Agent SDK.

Comme aucun humain ne relit le code, la confiance repose sur trois piliers. Le premier est un référentiel de qualité exigeant et vérifiable appliqué à chaque livraison. Le deuxième est une couche d'observabilité qui rend chaque exécution, chaque décision et chaque coût traçables.
Le troisième est une boucle d'apprentissage qui exploite les validations, les rejets et les incidents pour améliorer l'usine au fil du temps.
Les objectifs secondaires portent sur l'autonomie (BG-002), la qualité (BG-003), la maîtrise des coûts d'IA (BG-004), l'adoption open source (BG-005) et l'amélioration continue (BG-006).

Le BRD est en brouillon 1.2.0 (DD-060) : jamais utilisé depuis son approbation, il est modifié directement et retire toute exigence liée à la réglementation européenne et à la zone d'hébergement des modèles. Il avait été approuvé en version 1.1.0 (DD-059), révision de la 1.0.0 (DD-048) issue de la vérification de couverture `verify-01` (DD-049) ; ses exigences sont fondées sur la recherche comparative `discover-01` et sur cette vérification. Le calendrier est fixe : MVP le 2027-01-26 et version 1.0 le 2027-04-26 (CON-004) ; le périmètre s'ajuste selon la priorisation de DD-015.

---

## Contexte métier (Business Context)

Les identifiants `Cxx` renvoient aux preuves consolidées des artefacts de recherche `discover-01` (C01 à C78) `verify-01` (C79 à C96) et `verify-02` (C97 à C103) (voir Dispositions des constats de recherche). Les constats C01 à C96 décrivent le corpus étudié du 2026-09-27 au 2026-09-29 ; les constats C97 à C103 décrivent trois solutions relues le 2026-11-14.

### Marché et pratiques observées

Le développement assisté par l'IA passe d'une assistance au poste du développeur à des usines où des agents enchaînent de longues séquences de travail sans supervision pas à pas. Les solutions open source étudiées reposent sur une même idée : des processus déclaratifs et versionnés, exécutés de façon reproductible, encadrent des agents d'IA au comportement non déterministe ; l'humain fixe l'objectif et les règles de contrôle, puis juge le résultat, sans intervenir dans l'écriture du code (C01).

Les solutions présentent l'autonomie comme une progression par paliers. Le palier le plus délicat consiste à se passer de la relecture humaine du code sans perdre confiance dans le résultat, une personne identifiable restant responsable (C02). Par défaut, la plupart des solutions laissent la fusion à un humain ; deux proposent une fusion automatique optionnelle après réussite des contrôles d'intégration continue, sans validation humaine du résultat (C03, C79). Au 2026-11-14, l'une livre une chaîne complète, de la réception d'une demande à sa fusion : un agent relit la demande de fusion, et l'humain n'est sollicité que sur les cas incertains (C98). Plusieurs revendiquent de remplacer la relecture humaine par des vérifications automatisées, dont des revues confiées à des agents. À la date de l'étude, une seule approche documentée déplace la confiance vers des scénarios de comportement tenus hors du code, et une autre la conçoit (C34, C80).

Pratiques convergentes observées :

* Processus versionnés composés d'étapes typées (agent, commande déterministe, décision humaine), avec version figée par exécution (C08, C09)
* Espace de travail isolé par exécution et secrets masqués ; l'isolation de l'exécution dans un bac à sable progresse sans être encore active par défaut partout (C18, C20, C21, C81)
* Verdict appuyé sur des vérifications automatisées, parfois complétées par des évaluations par modèle ou des revues d'agents, boucles de correction bornées et échec véridique (C32, C33, C82)
* Décisions humaines typées qui échouent fermées en l'absence de réponse (C25)
* Reprise après chaque étape et arrêt d'une exécution en cours, le point de reprise étant lié dans une solution à une révision du code ; la pause à la demande et le pilotage d'un agent en cours restent rares (C14, C15, C83, C102)
* Étapes parallèles avec jonction et appel d'un processus par un autre (C101)
* Flux d'événements en temps réel et mesure des coûts par étape et par modèle (C49, C51)

### Lacunes du marché et différenciation

* Le cycle outillé s'arrête à la demande de fusion ou à une fusion automatique. Dans la solution qui va le plus loin, une demande relue par un agent et dont l'intégration continue est verte est fusionnée sans validation humaine systématique du résultat observable (C98). Aucun environnement de démonstration par livraison n'est fourni : une solution expose seulement, à la demande et pour un seul fournisseur de bac à sable distant, une adresse d'aperçu temporaire d'un service lancé par l'agent (C100). Les cycles allant jusqu'au déploiement ne sont qu'en conception (C03, C04, C79).
* L'intention et la spécification restent portées par des fichiers ou des tickets, sans traçabilité modélisée jusqu'aux vérifications et à la livraison. Aucune capacité livrée ne garantit l'indépendance des scénarios de validation vis-à-vis des agents producteurs, même si des jeux de validation tenus hors du code sont en conception (C05, C34, C80).
* Aucune solution ne réserve le verdict de conformité aux seuls contrôles déterministes (C82).
* Aucun budget d'IA bloquant au niveau du projet, de l'équipe ou d'une période n'a été identifié en auto-hébergement. Au niveau de l'exécution, une solution plafonne désormais le travail et la dépense et refuse un coût inconnu, hors des processus à boucles ou à sous-exécutions (C97) ; ailleurs, seul existe un plafond par étape, pour un seul environnement d'exécution d'agents (C52, C84).
* Une instance partagée par plusieurs équipes cloisonnées est absente ou réservée à des offres payantes. Une solution distingue désormais deux rôles, administrateur et membre, sans isolement entre équipes (C99) ; ailleurs, la collaboration d'équipe observée repose sur des conventions et des verrous (C61, C85).
* Aucune boucle d'apprentissage automatisée ne mesure l'effet de ses propres améliorations ; l'ajustement manuel guidé par les mesures existe et des boucles évaluées sont en conception (C58, C60, C86).
* Des garde-fous restent optionnels ou permissifs par défaut (réseau sortant ouvert, approbation automatique des outils des agents, API sans authentification dans une solution), même si l'isolation de l'exécution est désormais active par défaut dans deux solutions (C23, C81).

### Valeur et mesure

Des métriques opérationnelles chiffrées sont publiées (taux de réussite, coût par succès, durées), mais aucune solution ne publie de gain mesuré par rapport à une référence (C66, C87). Les études empiriques disponibles ne démontrent pas de gain universel de productivité et soulignent la difficulté de mesurer l'effet réel du travail avec plusieurs agents (C67). Skwad mesure donc localement, pour chaque équipe, le délai, la qualité, le coût et la provenance du code, échecs et reprises compris (BG-001 à BG-006).

### Qualité du code livré

Le référentiel skraft-plugin (dépôt `sebastiendegodez/skraft-plugin`, version 1.6.1) fixe une barre mesurable : score de mutation de 100 % et couverture des lignes de 100 % sur le cœur métier, score de mutation d'au moins 80 % sur les frontières, zéro test désactivé, contrat de preuve vérifiable et revue par lectures indépendantes (C39 à C42).

Il couvre entièrement .NET, mais ne propose pas encore de profil TypeScript ni Java et ne fixe pas de seuils de sécurité, d'accessibilité ou de performance du code livré (C43, C44).

### Licences

* Les licences des solutions du domaine sont hétérogènes ; skraft-plugin, sous GPL-3.0-or-later, peut être combiné avec l'AGPL-3.0 en conservant ses notices (C48, C72).

### Éléments établis

* Positionnement : produit open source sous licence AGPL-3.0, auto-hébergé par les organisations adoptantes (voir CON-001, CON-002).
* Moteur métier : délai de mise sur le marché (voir BG-001).
* Niveau d'autonomie cible : dark factory complète, où l'humain écrit l'intention et valide les résultats, sans jamais écrire le code (voir DD-003, BR-001).
* Périmètre de livraison : changements prêts à fusionner dans le dépôt Git existant de l'équipe, plus un environnement de démonstration pour la validation humaine (voir DD-006) ; les processus enchaînés livrent des documents ou des éléments de suivi, sans démonstration (voir DD-050, DD-057).
* Fournisseurs d'IA : agnosticisme complet, l'équipe apporte ses fournisseurs, ses clés et ses modèles locaux (voir CON-003). Environnements d'exécution d'agents disponibles au lancement : GitHub Copilot SDK et Claude Agent SDK (voir CON-006).
* Canaux d'entrée des intentions : GitHub et Slack (voir CON-005).
* Qualité du code livré : comparable au référentiel de craft du sponsor (voir DD-007, BG-003).
* Observabilité : couche transverse de traçabilité des exécutions, des décisions et des coûts (voir DD-008).
* Amélioration continue : boucle d'apprentissage alimentée par les résultats de l'usine (voir DD-009, BG-006).

---

## Parties prenantes (Stakeholders)

Classement selon la grille Pouvoir/Intérêt de Mendelow. Les rôles des organisations adoptantes sont des profils types, pas des personnes nommées.

| ID    | Partie prenante                                                         | Pouvoir | Intérêt | Stratégie d'engagement                                  | Rôle BRD                   |
|-------|-------------------------------------------------------------------------|---------|---------|---------------------------------------------------------|----------------------------|
| SH-01 | Sébastien DEGODEZ – sponsor, propriétaire du BRD, mainteneur principal  | Élevé   | Élevé   | Gérer étroitement : décide et approuve                  | Owner, approbateur         |
| SH-02 | Porteur d'intention (product owner, métier) d'une équipe adoptante      | Moyen   | Élevé   | Impliquer : entretiens, validation des parcours         | Utilisateur principal      |
| SH-03 | Concepteur d'usine (tech lead, développeur) d'une équipe adoptante      | Élevé   | Élevé   | Gérer étroitement : co-conception des capacités         | Utilisateur principal      |
| SH-04 | Opérateur plateforme (installation, administration de l'instance)       | Moyen   | Moyen   | Satisfaire : exigences d'exploitation et de sécurité    | Utilisateur secondaire     |
| SH-05 | Contributeurs de la communauté open source                              | Moyen   | Élevé   | Informer : feuille de route publique, gouvernance       | Consulté                   |
| SH-06 | Responsable sécurité et conformité d'une organisation adoptante         | Élevé   | Faible  | Satisfaire : partie prenante cachée, à consulter tôt    | Consulté (à confirmer)     |
| SH-07 | Direction technique ou décideur budgétaire d'une organisation adoptante | Élevé   | Moyen   | Satisfaire : preuves de valeur et de maîtrise des coûts | Informé                    |
| SH-08 | Fournisseurs de modèles d'IA (externes)                                 | Moyen   | Faible  | Surveiller : évolutions d'API, de tarifs, de conditions | Surveillé                  |
| SH-09 | Utilisateurs finaux du logiciel produit par l'usine                     | Faible  | Moyen   | Surveiller : qualité perçue du logiciel livré           | Informé indirectement      |
| SH-10 | Relecteurs du BRD (Sébastien DEGODEZ seul jusqu'à la 1.0)               | Élevé   | Élevé   | Gérer étroitement                                       | Relecteur                  |
| SH-11 | Responsable d'équipe (manager ou lead) d'une équipe adoptante | Moyen | Élevé | Impliquer : référence de délai et indicateurs de l'équipe | Utilisateur secondaire |

---

## Décisions de conception (Design Decisions)

| Decision ID | Décision                                                                                                                              | Justification                                                                  | Décideur          | Date       | IDs liés        |
|-------------|---------------------------------------------------------------------------------------------------------------------------------------|--------------------------------------------------------------------------------|-------------------|------------|-----------------|
| DD-001      | Le BRD est rédigé en français.                                                                                                        | Langue de travail du sponsor.                                                  | Sébastien DEGODEZ | 2026-09-27 | –               |
| DD-002      | Le BRD ne cite aucun produit tiers ; la recherche comparative reste dans les artefacts de session.                                   | Garder un BRD agnostique de la solution et indépendant des produits existants. | Sébastien DEGODEZ | 2026-09-27 | –               |
| DD-003      | Le niveau d'autonomie cible est la dark factory complète : l'humain écrit l'intention et valide les résultats, jamais le code.       | Choix de positionnement produit du sponsor.                                    | Sébastien DEGODEZ | 2026-09-27 | BR-001, BG-001  |
| DD-004      | Les exigences sont priorisées avec MoSCoW.                                                                                            | Schéma requis par le modèle de BRD et le transfert vers le PRD.                | Sébastien DEGODEZ | 2026-09-27 | –               |
| DD-005      | Le produit est distribué en open source, auto-hébergé, pour des équipes de développement tierces.                                    | Choix de positionnement produit du sponsor.                                    | Sébastien DEGODEZ | 2026-09-27 | CON-001, CON-002 |
| DD-006      | La livraison inclut des changements prêts à fusionner dans le dépôt Git de l'équipe et un environnement de démonstration (précisée par DD-057 pour les livrables documentaires, livrés sans démonstration).            | La validation humaine porte sur le résultat observable, pas sur le code.       | Sébastien DEGODEZ | 2026-09-27 | BR-002          |
| DD-007      | Le code livré doit atteindre une qualité comparable à celle que produit le référentiel de craft du sponsor, skraft-plugin (dépôt `sebastiendegodez/skraft-plugin`), traduit en critères mesurables. | Sans revue humaine du code, la qualité doit être prouvée par des critères vérifiables. | Sébastien DEGODEZ | 2026-09-27 | BG-003          |
| DD-008      | Une couche d'observabilité transverse fait partie du périmètre produit.                                                              | Condition de confiance, de maîtrise des coûts et d'auditabilité.               | Sébastien DEGODEZ | 2026-09-27 | BG-004          |
| DD-009      | L'usine intègre une boucle d'apprentissage qui exploite ses résultats pour progresser.                                               | L'autonomie complète exige une amélioration continue sans intervention sur le code. | Sébastien DEGODEZ | 2026-09-27 | BG-006          |
| DD-010      | L'usine traite les nouveaux projets et les bases de code existantes.                                                                  | La majorité des équipes adoptantes font évoluer des logiciels existants.        | Sébastien DEGODEZ | 2026-09-27 | BG-001          |
| DD-011      | Une instance sert plusieurs équipes et projets, avec des rôles et une séparation des responsabilités.                                 | Adoption à l'échelle d'une organisation ; différenciation identifiée.           | Sébastien DEGODEZ | 2026-09-27 | BG-005          |
| DD-012      | Aucun domaine d'application n'est exclu ; l'usine signale que les domaines réglementés demandent une qualification par l'adoptant.   | Responsabilité réglementaire portée par l'organisation adoptante.               | Sébastien DEGODEZ | 2026-09-27 | FR-080          |
| DD-013      | Les échéances de CON-004 sont fixes ; le périmètre s'ajuste pour les tenir.                                                          | Priorité au respect du calendrier du MVP et de la 1.0.                           | Sébastien DEGODEZ | 2026-09-27 | CON-004         |
| DD-014      | Écosystèmes du code produit : .NET (backend) et TypeScript (frontend) au MVP, Java à la 1.0, Python dans une version ultérieure.     | Aligné sur la couverture du référentiel de qualité et sur le calendrier.         | Sébastien DEGODEZ | 2026-09-27 | BG-003, CON-004 |
| DD-015      | La priorité MoSCoW est rapportée aux jalons de CON-004 : MUST = requis au MVP (2027-01-26) ; SHOULD = requis à la 1.0 (2027-04-26) ; COULD = après la 1.0 selon la capacité ; WON'T = hors 1.0, réexaminé à la revue de feuille de route qui suit la 1.0. | Rend la priorisation opérationnelle pour un calendrier fixe dont le périmètre s'ajuste (DD-013). | Sébastien DEGODEZ | 2026-09-27 | DD-004, DD-013, CON-004 |
| DD-016      | L'approbation humaine de la spécification ou du plan n'est pas requise ; le concepteur d'usine peut l'activer par processus (option COULD, désactivée par défaut). | Le sponsor a écarté le modèle d'autonomie encadrée ; répondre aux questions de clarification fait partie de la formulation de l'intention. | Sébastien DEGODEZ | 2026-09-27 | DD-003, BR-001, FR-010 |
| DD-017      | Allègement du périmètre MVP : FR-052 (tableau de bord opérateur) passe en SHOULD (1.0), car le pilotage au MVP repose sur la chronologie des exécutions (FR-049), la file des décisions (FR-064) et les indicateurs minimaux. FR-075 à FR-079 restent MUST, chacun étant indispensable à la mesure de BG-001 à BG-004 : référence (FR-075) et délai médian (FR-076) pour BG-001, provenance (FR-077) pour BG-002, taux de validation au premier essai (FR-078) pour BG-003, respect du budget et coût visible par livraison (FR-079) pour BG-004. La ventilation par version de processus est retirée de FR-078 et relève de FR-063 (SHOULD). | Tenir le calendrier fixe (DD-013) en conservant la mesure minimale des objectifs MUST. | Sébastien DEGODEZ | 2026-09-27 | FR-052, FR-063, FR-075, FR-076, FR-077, FR-078, FR-079, FR-097 |
| DD-018      | Processus de référence au MVP : évolution d'une base existante (FR-015) et correction d'anomalie (FR-016, passé en MUST) ; création d'un nouveau projet (FR-017) à la 1.0 (SHOULD). | Les équipes adoptantes font d'abord évoluer et corriger des logiciels existants, ce qui permet de mesurer BG-001 contre leur référence. Résout OQ-016. | Sébastien DEGODEZ | 2026-09-27 | FR-015, FR-016, FR-017, DD-010, OQ-016 |
| DD-019      | Les décisions d'architecture significatives sont prises et ratifiées par un agent relecteur indépendant de l'agent producteur, tracées dans le dossier de preuves et consultables ; aucun humain ne les ratifie (FR-083). | Cohérence avec DD-003 et BR-001 : l'humain ne valide que le résultat ; écart assumé avec la ratification humaine prévue par skraft-plugin. Résout OQ-012. | Sébastien DEGODEZ | 2026-09-27 | FR-083, FR-100, BR-001, OQ-012 |
| DD-020      | Boucle d'apprentissage au MVP : les propositions d'amélioration générées à partir des motifs de rejet (FR-061) et leur application sous forme de nouvelle version après approbation obligatoire du concepteur d'usine (FR-062) passent en MUST ; la mesure de l'effet (FR-063) reste SHOULD (1.0). BR-008 est complétée par l'approbation obligatoire. | Permettre la progression visée par BG-006 dès les trois premiers mois d'usage des premières équipes, sans modification non maîtrisée de l'usine. Résout OQ-013. | Sébastien DEGODEZ | 2026-09-27 | FR-061, FR-062, FR-063, BR-008, BG-006, OQ-013 |
| DD-021      | Échecs hérités : un échec déjà présent sur la révision d'origine est classé « hérité », signalé dans le dossier de preuves et ne bloque pas ; seules les régressions introduites par le changement bloquent ; un résultat non vérifiable ne vaut jamais « conforme ». BR-005 est révisée, la classification des échecs (FR-040) passe en MUST et les seuils des profils de qualité s'appliquent au code ajouté ou modifié. | Rendre les bases existantes livrables (DD-010) sans abaisser l'exigence sur le code produit par l'usine. | Sébastien DEGODEZ | 2026-09-27 | BR-005, FR-040, FR-085, NFR-001, NFR-002, NFR-005, R-019 |
| DD-022      | Le mode de fusion est configurable par projet : par défaut, l'usine fusionne la demande après l'acceptation du porteur ; sinon, l'équipe fusionne elle-même, et toute fusion réalisée sans acceptation enregistrée est signalée dans le journal d'audit (FR-044). | Respecter les règles de fusion propres à chaque équipe tout en conservant BR-002. | Sébastien DEGODEZ | 2026-09-27 | FR-044, FR-088, FR-089, FR-103, BR-002 |
| DD-023      | Le signal d'adoption facultatif, anonyme et soumis au consentement de l'opérateur plateforme (FR-082) est livré au MVP (MUST) et constitue la source de mesure de BG-005. | Fixer la cible de BG-005 au plus tard le 2027-02-26 à partir des données du MVP, en respectant la vie privée des adoptants. Résout OQ-007 et OQ-020. | Sébastien DEGODEZ | 2026-09-27 | FR-082, FR-098, FR-099, BG-005, OQ-006, OQ-007, OQ-020 |
| DD-024      | Seuils validés : OWASP ASVS niveau 1 au MVP puis niveau 2 à la 1.0 ; aucune vulnérabilité de score CVSS supérieur ou égal à 7,0 dans les dépendances livrées ; WCAG 2.2 AA ; événements temps réel affichés en 2 s au 95e centile ; installation par l'opérateur en 60 minutes au plus. | Rendre vérifiables les exigences de sécurité, d'accessibilité, de performance et de portabilité. Résout OQ-010. | Sébastien DEGODEZ | 2026-09-27 | NFR-005, NFR-007, NFR-008, NFR-018, NFR-029, NFR-048, NFR-036, OQ-010 |
| DD-025      | L'interface de Skwad est disponible en français et en anglais dès le MVP. | Servir dès le lancement les équipes francophones et la communauté open source internationale. Résout OQ-009. | Sébastien DEGODEZ | 2026-09-27 | NFR-020, OQ-009 |
| DD-026      | Les environnements de démonstration sont provisionnés sur l'infrastructure déclarée par l'équipe, l'hôte Skwad par défaut, et détruits automatiquement après la décision du porteur ou au bout de 7 jours. | Rendre la démonstration disponible sans prérequis d'infrastructure et maîtriser les ressources consommées. Résout OQ-015. | Sébastien DEGODEZ | 2026-09-27 | FR-043, FR-086, NFR-011, NFR-012, A-006, A-010, OQ-015 |
| DD-027      | Mesure de BG-001 : la date de fusion sert d'approximation par défaut de la mise en production ; l'événement de déploiement la remplace lorsque le pipeline de l'équipe l'expose ; l'usage de l'approximation est signalé dans les indicateurs (FR-076). | Mesurer BG-001 pour toutes les équipes sans modifier leur pipeline (NFR-016). Résout OQ-017. | Sébastien DEGODEZ | 2026-09-27 | FR-076, BG-001, OQ-017 |
| DD-028      | Le calendrier est décalé de 30 jours : MVP au plus tard le 2027-01-26 et version 1.0 au plus tard le 2027-04-26. Les nouvelles dates sont fixes et DD-013 s'y applique. Les MUST (71 FR sur 105, soit 67,6 %, après le découpage des exigences composées décidé par DD-036) sont conservés : l'écart au seuil indicatif d'environ 60 % est accepté et compensé par l'allongement de la période du MVP. | Le sponsor préfère allonger la période plutôt que réduire le périmètre du MVP (DD-017 à DD-023). | Sébastien DEGODEZ | 2026-09-27 | CON-004, DD-013, DD-015, R-005 |
| DD-029      | Une vulnérabilité de score CVSS supérieur ou égal à 7,0 déjà présente sur la révision d'origine est classée héritée, signalée dans le dossier de preuves et ne bloque pas la livraison ; l'usine crée automatiquement une intention de correction portée par le concepteur d'usine du projet (FR-084). | Concilier BR-005 (échecs hérités non bloquants) et la réduction du risque de sécurité sur les bases existantes. | Sébastien DEGODEZ | 2026-09-27 | FR-084, FR-101, FR-102, NFR-005, BR-005, DD-021 |
| DD-030      | BG-005 reçoit une cible provisoire : au moins 5 organisations adoptantes actives (au moins une intention validée dans le mois) au 2027-04-26, mesurées par le signal d'adoption (FR-082) ; la cible est révisée au plus tard le 2027-02-26 à partir des données du MVP (OQ-006). | Rendre BG-005 mesurable dès la sortie de Define sans attendre les données du MVP. | Sébastien DEGODEZ | 2026-09-28 | BG-005, FR-082, OQ-006, A-012 |
| DD-031      | Un rôle « responsable d'équipe » est ajouté (FR-069) : il enregistre la référence de délai de son équipe (FR-075) et consulte les indicateurs de son équipe, affichés au MVP dans la page Indicateurs de l'équipe (FR-075 à FR-079) puis, à la 1.0, dans le tableau de bord direction (FR-053). | Donner un rôle, des droits et une surface d'affichage aux acteurs qui mesurent BG-001 à BG-004. | Sébastien DEGODEZ | 2026-09-28 | FR-053, FR-069, FR-075, FR-076, FR-077, FR-078, FR-079, SH-11 |
| DD-032      | BG-003 est réécrit : taux de validation au premier essai d'au moins 70 % sur les livraisons des 30 jours qui suivent le MVP (2027-01-26), puis d'au moins 85 % sur celles des 30 jours qui suivent la 1.0 (2027-04-26) ; la qualité comparable à skraft-plugin est mesurée par la conformité de 100 % des livraisons proposées à la validation aux NFR du référentiel de qualité (NFR-001, NFR-002, NFR-003) ; ce KPI de qualité est remplacé par un contrôle indépendant sur échantillon (DD-043). | Rendre BG-003 mesurable et rattacher la qualité à des indicateurs vérifiables (DD-007). | Sébastien DEGODEZ | 2026-09-28 | BG-003, DD-007, NFR-001, NFR-002, NFR-003, FR-078 |
| DD-033      | L'usine est agnostique vis-à-vis des fournisseurs d'IA : l'équipe fournit ses fournisseurs, ses clés et ses modèles, cloud ou locaux (confirmation de la décision prise pendant Discover). | Indépendance vis-à-vis des fournisseurs. | Sébastien DEGODEZ | 2026-09-28 | CON-003, NFR-015 |
| DD-034      | Au lancement, les intentions sont soumises au minimum depuis GitHub et Slack, qui servent aussi de canaux de retour (confirmation de la décision prise pendant Discover). | L'usine s'insère dans les outils déjà utilisés par les équipes cibles. | Sébastien DEGODEZ | 2026-09-28 | CON-005, NFR-013 |
| DD-035      | Au lancement, l'usine exécute ses agents au moins avec GitHub Copilot SDK et Claude Agent SDK, sans que l'un des deux soit obligatoire (confirmation de la décision prise pendant Discover). | Couvrir les environnements d'exécution d'agents retenus pour le lancement tout en préservant l'agnosticisme (DD-033). | Sébastien DEGODEZ | 2026-09-28 | CON-006, NFR-014 |
| DD-036      | Les exigences composées relevées par la revue qualité sont découpées en exigences singulières : l'ID d'origine garde le comportement principal ; les comportements supplémentaires reçoivent FR-085 à FR-102 et NFR-039 à NFR-045, avec la priorité de l'exigence d'origine ; chaque AC existant est réaffecté à l'exigence dont il vérifie le comportement et chaque nouvelle FR reçoit au moins un AC. | Satisfaire l'attribut singulier d'ISO/IEC/IEEE 29148 sans renumérotation. | Sébastien DEGODEZ | 2026-09-28 | DD-028, R-005 |
| DD-037      | En mode « fusion par l'équipe », l'usine publie sur la demande de fusion un statut de validation humaine en échec tant que l'acceptation du porteur n'est pas enregistrée (FR-103) ; toute fusion antérieure à l'acceptation est consignée dans le journal d'audit (FR-089). | Garantir BR-002 dans ce mode sans modifier le pipeline de l'équipe (NFR-016). | Sébastien DEGODEZ | 2026-09-28 | FR-044, FR-089, FR-103, BR-002, DD-022 |
| DD-038      | Capacité d'une instance : au moins 20 exécutions simultanées au MVP (NFR-010, MUST) et au moins 50 à la 1.0 (NFR-046, SHOULD), hors ressources de calcul des agents et des fournisseurs de modèles ; la configuration de référence reste à définir (OQ-018). | Lever la contradiction entre NFR-008 (MUST) et un seuil de capacité MVP classé SHOULD. | Sébastien DEGODEZ | 2026-09-28 | NFR-008, NFR-010, NFR-046, OQ-018 |
| DD-039      | Mesures précisées : BG-001 compare la médiane des 90 jours précédant l'adoption à la médiane du 3e mois suivant l'adoption (au moins 10 intentions, sinon report d'un mois) ; BG-004 vise l'absence de requête après atteinte du budget et un coût entièrement mesuré pour 100 % des livraisons ; BG-006 exige au moins 10 livraisons décidées par mois et attribue la progression à la boucle d'apprentissage lorsqu'une amélioration approuvée a été appliquée. Population de mesure et KPI de BG-004 précisés par DD-043 et DD-044. | Rendre les objectifs mesurables sans ambiguïté (revue qualité du 2026-09-28). Résout OQ-021, OQ-022 et OQ-023. | Sébastien DEGODEZ | 2026-09-28 | BG-001, BG-004, BG-006, FR-058, FR-063, FR-075, FR-079, DD-043, DD-044 |
| DD-040      | GitHub Enterprise Server est pris en charge à la 1.0. | Nombre d'organisations adoptantes auto-hébergent aussi leur forge (CON-002). Résout OQ-026. | Sébastien DEGODEZ | 2026-09-28 | NFR-013, NFR-047, CON-005 |
| DD-041      | Les seuils techniques (profil TypeScript, analyse statique de sécurité, durées de conservation, configuration de référence) sont reportés au PRD ; la liste ordonnée des MUST à rétrograder en cas de menace sur le jalon est reportée à l'implémentation. Les identifiants de parties prenantes gardent le format SH-## (famille adjacente non configurée, non renumérotée). | Un BRD décrit le besoin ; ces seuils relèvent de la conception produit et de la planification. Résout OQ-025 ; reporte OQ-008, OQ-011, OQ-014, OQ-018 et OQ-024. | Sébastien DEGODEZ | 2026-09-28 | OQ-008, OQ-011, OQ-014, OQ-018, OQ-024, OQ-025 |
| DD-042      | **Retirée par DD-060.** La qualification juridique de Skwad et de ses livraisons (AI Act, CRA, RGPD) est reportée au PRD et sera obtenue auprès d'un conseil avant la 1.0 ; OQ-005 et OQ-019 passent en Deferred (PRD, 2027-03-26). | Les obligations principales du CRA ne s'appliquent qu'à partir du 2027-12-11 ; la qualification ne conditionne pas le MVP. | Sébastien DEGODEZ | 2026-09-28 | OQ-005, OQ-019, DD-012, FR-080, FR-081, A-004 |
| DD-043      | Population de mesure de BG-001, BG-003 et BG-006 : les instances pilotes (instance du sponsor et instances des adoptants volontaires qui communiquent leurs indicateurs, FR-078) ; chaque fenêtre de mesure compte au moins 30 livraisons sur l'ensemble des pilotes, en plus des effectifs minimaux par équipe (au moins 10 intentions ou livraisons) ; une cible est atteinte si au moins 60 % des équipes pilotes mesurées l'atteignent. Le KPI de qualité de BG-003 devient un contrôle indépendant, hors usine, d'un échantillon de livraisons contre le référentiel skraft-plugin ; l'attribution de BG-006 utilise FR-063 dès la 1.0. | Rendre ces objectifs mesurables au niveau du produit alors que les décisions de validation restent locales aux instances auto-hébergées ; le contrôle de conformité interne est déjà garanti par BR-005. | Sébastien DEGODEZ | 2026-09-28 | BG-001, BG-003, BG-006, DD-032, DD-039, FR-063, FR-078, A-014 |
| DD-044      | Le KPI de BG-004 est aligné sur sa cible : (1) nombre de requêtes vers un modèle émises après l'atteinte d'un budget applicable ; (2) part des livraisons dont le coût est entièrement mesuré, la cible de 100 % portant sur les livraisons produites avec un environnement d'exécution d'agents qui reporte les coûts, toute livraison au coût non mesuré étant signalée. | Concilier la cible de BG-004 avec la prise en charge d'environnements qui ne reportent pas les coûts (CON-006, FR-051, A-007). | Sébastien DEGODEZ | 2026-09-28 | BG-004, DD-039, FR-051, FR-058, FR-079, A-007 |
| DD-045      | Les exigences à double jalon sont scindées selon DD-036 : NFR-013 (GitHub.com et Slack, MUST) et NFR-047 (GitHub Enterprise Server, SHOULD) ; NFR-029 (OWASP ASVS niveau 1, MUST) et NFR-048 (niveau 2, SHOULD) ; NFR-038 limitée à l'orchestrateur de conteneurs, l'hôte unique relevant de NFR-036 ; FR-065 (tri par échéance) et FR-104 (tri par risque). | Une exigence ne porte qu'une priorité et un jalon (ISO/IEC/IEEE 29148, attribut singulier). | Sébastien DEGODEZ | 2026-09-28 | NFR-013, NFR-029, NFR-038, NFR-047, NFR-048, FR-065, FR-104, DD-036 |
| DD-046      | En mode fusion par l'équipe, Skwad avertit le concepteur d'usine lorsque la protection de la branche cible n'exige pas le statut de validation humaine de Skwad (FR-105, SHOULD) ; l'exigence de ce statut par la protection de branche est un prérequis d'adoption (A-013). | BR-002 ne tient dans ce mode que si la protection de branche exige le statut publié par FR-103. | Sébastien DEGODEZ | 2026-09-28 | FR-103, FR-105, BR-002, A-013, DD-037 |
| DD-047      | Critère de déclenchement de la rétrogradation : si, à la revue hebdomadaire, moins de 60 % des MUST sont terminés au 2026-12-15, les MUST de la liste OQ-024 passent en SHOULD dans l'ordre fixé, sur décision DD du sponsor. DD-028 est conservée. | Rendre opérationnelle l'atténuation de R-005 sans attendre la liste de repli (OQ-024). | Sébastien DEGODEZ | 2026-09-28 | DD-013, DD-028, R-005, OQ-024 |
| DD-048      | Le BRD est approuvé par le sponsor, unique relecteur jusqu'à la 1.0, et passe en version 1.0.0 au statut « approved ». Le transfert vers le PRD est émis après la revue qualité Govern. | Clôture de la phase Govern (revue Define APPROVED_WITH_COMMENTS du 2026-09-28, constats résiduels acceptés ou reportés). | Sébastien DEGODEZ | 2026-09-28 | OQ-001, DD-028, DD-041, DD-042 |
| DD-049      | Le BRD approuvé en 1.0.0 est rouvert en révision sous le même identifiant, à la suite de la vérification de couverture `verify-01` (trois solutions comparables et l'artefact de conception du sponsor). Il repasse au statut « draft » (version 1.1.0-draft.N), puis « in-review » pendant les revues, jusqu'à une nouvelle approbation, en 1.1.0 ou en 2.0.0 si le périmètre change. Le transfert vers le PRD de la 1.0.0, non consommé, est archivé ; la 1.0.0 reste dans l'historique Git. Une révision d'un BRD approuvé porte le suffixe « -draft.N » jusqu'à son approbation ; aucun transfert n'est émis sur une pré-version, et la version approuvée ne porte pas de suffixe. | Le PRD n'a pas commencé : corriger le BRD maintenant évite de propager des lacunes (fusion d'une révision non validée, budgets inapplicables) et des affirmations de marché inexactes. | Sébastien DEGODEZ | 2026-09-29 | DD-048, F60 à F78 |
| DD-050      | Un processus peut produire un livrable non-code : documents versionnés ou plan d'éléments de suivi. Ce livrable est le résultat validé par le porteur au sens de BR-001, et l'intégration à la branche cible du livrable accepté peut démarrer le processus suivant déclaré, rattaché à la même intention d'origine. Chaque étape d'une chaîne de spécification (cadrage, exigences métier, exigences produit, découpage, création d'éléments de suivi) peut ainsi être un processus à part entière. DD-016 est inchangée ; BR-001 est étendue aux livrables documentaires par DD-057 (précisions du 2026-09-29 : DD-051, DD-057). Priorité SHOULD (1.0) ; le MVP reste centré sur les livraisons de code (DD-018). | L'artefact de conception du sponsor décrit une chaîne de spécification que le concepteur d'usine doit pouvoir définir et exécuter ; la traiter comme une suite de résultats validés préserve le principe des deux interventions humaines. | Sébastien DEGODEZ | 2026-09-29 | FR-114 à FR-119, BR-001, BR-014, DD-016, DD-018 |
| DD-051      | La relecture « Approuver » de la demande de fusion d'une livraison vaut acceptation lorsqu'elle émane du porteur de l'intention ou d'un délégué désigné et porte sur la révision prête à valider (FR-120). En mode fusion par l'équipe, le statut FR-103 passe alors en succès, puis la fusion suit selon le mode du projet. La fusion elle-même ne vaut jamais acceptation : une fusion antérieure à l'acceptation reste une « fusion sans acceptation » (FR-089) et ne démarre pas le processus suivant (FR-115). | L'approbation de la demande de fusion prévue par l'artefact de conception doit rester compatible avec BR-004, FR-048, FR-089, DD-037 et DD-046, où la protection de branche exige le statut de Skwad avant toute fusion (constat req-qual-001 de la revue Define du 2026-09-29). | Sébastien DEGODEZ | 2026-09-29 | FR-120, FR-048, FR-089, FR-103, FR-115, BR-004, BR-013, DD-022, DD-037, DD-046 |
| DD-052      | **Retirée par DD-060.** Skwad permet de restreindre les modèles utilisables selon leur zone d'hébergement déclarée, par équipe ou par projet (SHOULD, 1.0). La qualification juridique des obligations de résidence des données reste reportée (OQ-005, DD-042). | Les adoptants européens peuvent exiger que le code et les prompts restent dans une zone donnée (R-015) ; l'artefact de conception affecte ses étapes à des modèles hébergés dans l'Union européenne. | Sébastien DEGODEZ | 2026-09-29 | FR-121, FR-122, OQ-005, R-015, DD-042 |
| DD-053      | Intégrité de la fusion (MUST, MVP) : l'usine ne sollicite la validation humaine qu'après la réussite des vérifications d'intégration continue de l'équipe, et ne fusionne que la révision acceptée. Si la branche cible a évolué, la livraison est mise à jour, vérifiée de nouveau et soumise à une nouvelle validation (BR-013), en mode fusion par l'usine comme en mode fusion par l'équipe, où toute évolution de la branche cible après la validation automatisée maintient le statut FR-103 en échec (FR-141). | Sans cette règle, FR-088 (MUST) peut fusionner une révision différente de celle validée, ce qui contredit BR-002 ; lacune relevée indépendamment pour les trois solutions comparées (C90). | Sébastien DEGODEZ | 2026-09-29 | FR-106 à FR-110, FR-136, FR-141, FR-088, BR-002, BR-013, R-020 |
| DD-054      | Priorités des autres lacunes de `verify-01`. MUST (MVP) : coût estimé et échec fermé des budgets (FR-111, FR-112), agents juges sans droit d'écriture (FR-123, FR-124), accès restreint aux démonstrations (NFR-050, NFR-053), prise en charge unique d'une demande (FR-127), fin de vie des environnements d'exécution (FR-128, NFR-051). SHOULD (1.0) : dépendances exécutoires (FR-113), contrôles négatifs (FR-125), politique de signalement des vulnérabilités (NFR-049), contraintes du projet (FR-129, FR-130), taux de réussite automatisée au premier passage (FR-131), plan d'effets et dérive (FR-132, FR-133, NFR-052), contrôle des entrées (FR-134, FR-135). COULD : évaluation des améliorations sur un corpus rejoué (FR-126). WON'T : livraison couvrant plusieurs dépôts. | Aligner chaque priorité sur celle des exigences voisines (DD-015) et préserver le jalon du MVP (DD-013). | Sébastien DEGODEZ | 2026-09-29 | DD-013, DD-015, F62 à F77 |
| DD-055      | La révision ajoute 37 FR (14 MUST, 22 SHOULD, 1 COULD) et 5 NFR (3 MUST, 2 SHOULD) : le MVP compte 85 MUST sur 142 FR (59,9 %) et 35 NFR MUST sur 53 (66,0 %). La charge du MVP augmente de 14 FR et 3 NFR MUST, dont six garantissent BR-013 (FR-106, FR-108, FR-109, FR-110, FR-136, FR-141) ; R-005 passe en probabilité élevée ; DD-028 et le critère de rétrogradation DD-047 restent applicables, et les MUST ajoutées entrent dans le périmètre de la liste de repli OQ-024. | Rendre visible l'effet de la révision sur le calendrier fixe (CON-004, R-005). | Sébastien DEGODEZ | 2026-09-29 | DD-028, DD-047, R-005, OQ-024, CON-004 |
| DD-056      | Le contexte métier et les preuves C03, C21, C23, C31, C32, C58, C66 et C77 de `discover-01` sont corrigés d'après `verify-01` : formulations bornées à la date et au corpus étudiés, sans exclusivité non vérifiable ; les passages proches du texte d'une source sont reformulés (CON-008). | Trois affirmations étaient contredites (fusion outillée, revue humaine retirée par une seule approche, verdict uniquement déterministe) et plusieurs trop absolues ; DD-002 est respectée. | Sébastien DEGODEZ | 2026-09-29 | DD-002, CON-008, F61 |
| DD-057      | Un processus enchaîné ne produit jamais de changement de code : ses livrables sont des documents versionnés ou des éléments de suivi, et toute production de code exige une nouvelle intention humaine (FR-142, BR-014). Aucun humain ne modifie un livrable de l'usine, code ou document : les demandes de changement passent par une relecture demandant des changements (FR-119) ou un rejet motivé (FR-046), et un commit humain bloque la sollicitation (FR-097) ; BR-001 est étendue aux livrables documentaires. Les livrables documentaires sont livrés sans environnement de démonstration : FR-035, FR-043 et FR-087 visent les livraisons de code. | Préserver DD-016 et FR-010 (approbation de la spécification avant la production, COULD après la 1.0) et le principe d'un résultat validé sans intervention humaine sur son contenu (constats req-qual-004 et req-qual-008 de la revue Define du 2026-09-29). | Sébastien DEGODEZ | 2026-09-29 | DD-016, DD-050, FR-010, FR-035, FR-043, FR-087, FR-097, FR-114, FR-115, FR-142, BR-001, BR-014 |
| DD-058      | Corrections des revues qualité Define des 2026-09-29 et 2026-09-30 et de la revue Govern du 2026-09-30 : exigences composées scindées selon DD-036 en conservant la priorité d'origine (FR-109 et FR-136, FR-116 et FR-137, FR-111 et FR-138, FR-122 et FR-139, retirées depuis par DD-060, FR-130 et FR-140, NFR-050 et NFR-053) ; critères composés scindés et critères manquants ajoutés (AC-169 à AC-200) ; AC-047, AC-056, AC-139, AC-145, AC-146, AC-148, AC-149, AC-150, AC-153, AC-156, AC-160, AC-165, AC-166 et AC-168 réécrits, AC-089, AC-119 et AC-196 précisés, AC-150, AC-151, AC-152 et AC-184 déplacés ; FR-141 alignée sur FR-108, FR-119 étendue à toute livraison et déplacée, FR-118 déclenchée à l'intégration du plan accepté ; FR-079 et BG-004 précisent qu'un coût estimé n'est pas un coût mesuré ; la déclaration de la priorité d'une intention (FR-104) est reportée au PRD (OQ-030). | Satisfaire les attributs singulier, non ambigu et vérifiable d'ISO/IEC/IEEE 29148 sans renumérotation (constats req-qual-002, 003, 006, 011, 012, 014 et 015 de la revue de la draft.1, req-qual-037 à 042 de la revue de la draft.2, req-qual-019 et 043 à 045 de la revue Govern). | Sébastien DEGODEZ | 2026-09-29 | DD-036, FR-079, FR-103, FR-104, FR-109 à FR-111, FR-116 à FR-119, FR-122, FR-130, FR-136 à FR-141, NFR-050, NFR-053, BG-004, OQ-030 |
| DD-059      | Le BRD est approuvé par le sponsor, unique relecteur jusqu'à la 1.0, et passe en version 1.1.0 au statut « approved ». Le transfert vers le PRD de la 1.1.0 remplace celui de la 1.0.0, archivé. | Clôture de la phase Govern de la révision (revues Define du 2026-09-29 et du 2026-09-30, revue Govern du 2026-09-30 APPROVED_WITH_COMMENTS ; constats résiduels corrigés avant la signature). | Sébastien DEGODEZ | 2026-09-30 | DD-048, DD-049, DD-055, DD-058 |
| DD-060      | Le BRD, jamais utilisé depuis son approbation, est repris en brouillon (1.2.0-draft.1) et modifié directement. Toute exigence liée à la réglementation européenne ou à la zone d'hébergement des modèles est retirée : DD-042 et DD-052 sont retirées ; FR-121, FR-122, FR-139, leurs critères AC-153, AC-154, AC-173, AC-185, AC-195 et l'hypothèse A-016 sont supprimés ; OQ-005 et OQ-019 sont closes. L'avertissement de domaine réglementé (FR-080, DD-012) et la nomenclature logicielle (FR-081) sont conservés, car ils ne dépendent d'aucune réglementation particulière. Le BRD compte 139 FR : 85 MUST, 49 SHOULD, 5 COULD. | Décision du sponsor du 2026-11-14 : Skwad se positionne comme un harness de processus agentiques, sans promesse de conformité ni de résidence des données ; l'équipe reste libre de ses fournisseurs et de ses modèles (DD-033). | Sébastien DEGODEZ | 2026-11-14 | DD-012, DD-033, DD-042, DD-052, FR-080, FR-081, OQ-005, OQ-019 |
| DD-061      | L'usine s'exécute sur un moteur d'exécution propre à Skwad, qui applique quatre principes. (1) Le journal d'une exécution, en ajout seul, fait foi : statuts, graphe d'exécution (FR-067), coûts et dossier de preuves en sont dérivés. (2) Une exécution interrompue reprend sans réexécuter les étapes terminées, dont le résultat enregistré est réutilisé. (3) Les règles métier sont appliquées par le moteur et non par la définition du processus (FR-011) : une définition modifiée par une équipe peut durcir un contrôle, jamais le lever. (4) Le référentiel skraft-plugin (DD-007) s'exécute directement sur ce moteur : seuls ses agents, ses skills et leur enchaînement sont repris. | Décision du sponsor du 2026-11-14. La confiance sans relecture humaine du code (BR-001) exige que la preuve et les garde-fous ne dépendent ni d'un outil hôte tiers ni du contenu d'un processus modifiable. | Sébastien DEGODEZ | 2026-11-14 | DD-002, DD-007, DD-008, BR-001, FR-011, FR-067 |
| DD-062      | À la suite de la relecture `verify-02` de trois solutions de référence, le contexte métier est mis à jour (C97 à C103, F79 à F83) : trois lacunes du marché sont reformulées. Les étapes parallèles (FR-020) passent de COULD à MUST et l'appel d'un processus par un autre (FR-143) est ajouté en MUST, avec AC-201 à AC-204. Le BRD compte 140 FR : 87 MUST, 49 SHOULD, 4 COULD. | Décision du sponsor du 2026-11-14. Les trois solutions relues offrent ces deux capacités et l'enchaînement du référentiel de craft, repris par l'usine (DD-061), lance ses relecteurs en parallèle et appelle sa revue comme un processus à part. | Sébastien DEGODEZ | 2026-11-14 | FR-020, FR-143, DD-061, R-005, R-024 |
| DD-063      | Ajout de FR-144 (SHOULD, 1.0) : arrêt global des exécutions par l'opérateur plateforme, par instance, projet ou hôte d'exécution, avec blocage des nouveaux démarrages, et de son critère AC-205. Le BRD compte 141 FR : 87 MUST, 50 SHOULD, 4 COULD. | Besoin issu des maquettes de l'écran Flotte : un incident ou une dépense anormale doit pouvoir être contenu en une action, sans arrêter les exécutions une à une (FR-024). | Sébastien DEGODEZ | 2026-11-14 | FR-024, FR-144 |

---

## Objectifs métier (Business Goals)

```text
BG-001 : Réduire de 50 % le délai médian entre l'expression d'une intention et la mise en production, par rapport au processus actuel de chaque équipe adoptante.
Priorité : MUST
KPI : Délai médian (en heures) entre la soumission d'une intention et la mise en production des changements validés.
Référence (baseline) : Délai médian des intentions mises en production par l'équipe adoptante sur les 90 jours précédant l'adoption, avec son processus actuel (FR-075).
Cible : Délai médian réduit d'au moins 50 % par rapport à la référence de l'équipe ; cible fixée par le sponsor, à confirmer par les données du MVP (DD-039).
Échéance : Mesure sur les intentions mises en production pendant le 3e mois suivant l'adoption par une équipe, avec au moins 10 intentions ; en deçà, la mesure est reportée d'un mois.
Population et collecte : Équipes des instances pilotes (DD-043) comptant au moins 10 intentions mises en production dans leur fenêtre ; l'ensemble des équipes mesurées totalise au moins 30 livraisons, sinon la fenêtre est prolongée d'un mois ; la cible est atteinte si au moins 60 % des équipes pilotes mesurées l'atteignent.
Source de mesure : Indicateurs produits par Skwad, croisés avec l'historique du dépôt Git et des déploiements de l'équipe.
Responsable : Mainteneur produit Skwad pour la définition de l'indicateur ; responsable de l'équipe adoptante pour la mesure.
```

```text
BG-002 : Garantir que 100 % du code livré par l'usine est produit par des agents, sans ligne écrite ni modifiée par un humain.
Priorité : MUST
KPI : Part des changements livrés (lignes de code) dont l'auteur est un agent de l'usine.
Référence (baseline) : Non applicable (nouveau produit).
Cible : 100 % ; 0 % de code écrit ou modifié par un humain.
Échéance : Dès le MVP (2027-01-26) et en continu.
Source de mesure : Provenance des changements enregistrée par Skwad et historique du dépôt Git.
Responsable : Mainteneur produit Skwad.
```

```text
BG-003 : Atteindre un taux de validation au premier essai d'au moins 70 % sur les livraisons des 30 jours qui suivent le MVP, puis d'au moins 85 % sur les livraisons des 30 jours qui suivent la 1.0, avec 100 % d'un échantillon de livraisons conformes au référentiel skraft-plugin lors d'un contrôle indépendant.
Priorité : MUST
KPI : (1) Part des livraisons acceptées par le porteur d'intention sans renvoi à l'usine, parmi les livraisons ayant reçu une décision de validation dans la fenêtre ; (2) part des livraisons d'un échantillon de 10 livraisons acceptées, tirées au hasard sur les instances pilotes dans la fenêtre, qui satisfont les profils du référentiel skraft-plugin (NFR-001 pour .NET, NFR-002 pour TypeScript et, à partir de la 1.0, NFR-003 pour Java) lors d'un contrôle indépendant réalisé hors de l'usine.
Référence (baseline) : Non applicable (nouveau produit).
Cible : (1) ≥ 70 % sur la fenêtre du 2027-01-26 au 2027-02-24, puis ≥ 85 % sur la fenêtre du 2027-04-26 au 2027-05-25 ; (2) 100 % de l'échantillon de chacune de ces fenêtres.
Population et collecte : Livraisons décidées sur les instances pilotes (DD-043), au moins 30 livraisons par fenêtre, sinon la fenêtre est prolongée de 30 jours ; le taux (1) est calculé par équipe comptant au moins 10 livraisons décidées dans la fenêtre, et la cible est atteinte si au moins 60 % des équipes pilotes mesurées l'atteignent.
Échéance : 2027-02-24 (fin de la fenêtre du MVP) puis 2027-05-25 (fin de la fenêtre de la 1.0).
Source de mesure : Décisions de validation des instances pilotes (FR-078) communiquées au mainteneur ; rapport du contrôle indépendant sur échantillon.
Responsable : Mainteneur produit Skwad.
```

```text
BG-004 : Maîtriser le coût d'IA de chaque livraison.
Priorité : MUST
KPI : (1) Nombre de requêtes vers un modèle émises après l'atteinte d'un budget applicable (FR-058) ; (2) part des livraisons dont le coût est entièrement mesuré, un coût estimé n'étant pas un coût mesuré (FR-079, FR-111).
Référence (baseline) : Non applicable (nouveau produit).
Cible : (1) zéro requête ; (2) 100 % des livraisons produites avec un environnement d'exécution d'agents qui reporte les coûts ; toute livraison au coût non mesuré est signalée (FR-051, A-007, DD-044).
Échéance : Dès le MVP (2027-01-26) et en continu.
Source de mesure : Couche d'observabilité de Skwad ; KPI (1) : chronologie des exécutions (FR-049) et journal d'audit (FR-070), contrôlés par la campagne de tests de suspension (AC-062) ; KPI (2) : FR-079.
Responsable : Mainteneur produit Skwad pour la capacité ; opérateur plateforme de l'équipe adoptante pour les budgets.
```

```text
BG-005 : Atteindre au moins 5 organisations adoptantes actives au 2027-04-26 (1.0), cible provisoire révisée au plus tard le 2027-02-26 à partir des données du MVP.
Priorité : SHOULD
KPI : Nombre d'organisations adoptantes actives (au moins une intention validée dans le mois), chaque instance qui transmet le signal d'adoption (FR-082) étant comptée comme une organisation (A-012).
Référence (baseline) : 0 (nouveau produit).
Cible : ≥ 5 organisations adoptantes actives au 2027-04-26 (cible provisoire, DD-030) ; cible révisée au plus tard le 2027-02-26 (OQ-006).
Échéance : 2027-04-26 ; révision de la cible au plus tard le 2027-02-26.
Source de mesure : signal d'adoption anonyme, limité au contenu de FR-099, transmis uniquement par les instances dont l'opérateur plateforme l'a activé (FR-082, DD-023) ; les instances qui ne l'activent pas ne sont pas comptées.
Responsable : Mainteneur produit Skwad.
```

```text
BG-006 : Faire progresser l'usine grâce à sa boucle d'apprentissage.
Priorité : MUST
KPI : Évolution du taux de validation au premier essai (BG-003) d'une équipe entre son 1er et son 3e mois d'usage, calculée sur au moins 10 livraisons validées ou rejetées par mois ; la progression est attribuée à la boucle d'apprentissage lorsqu'au moins une amélioration approuvée a été appliquée entre le 1er et le 3e mois, la comparaison avant/après par version de processus (FR-063) étant utilisée dès sa disponibilité à la 1.0 et, avant, la date d'application de l'amélioration (FR-062).
Référence (baseline) : Taux de validation au premier essai de l'équipe pendant son 1er mois d'usage.
Cible : Progression d'au moins 10 points de pourcentage au 3e mois.
Échéance : 3e mois d'usage de chaque équipe adoptante.
Population et collecte : Équipes des instances pilotes (DD-043) comptant au moins 10 livraisons décidées au 1er et au 3e mois ; l'ensemble des équipes mesurées totalise au moins 30 livraisons pour chacun de ces mois, sinon la mesure est reportée d'un mois ; la cible est atteinte si au moins 60 % des équipes pilotes mesurées l'atteignent.
Source de mesure : Décisions de validation des instances pilotes (FR-078) communiquées au mainteneur.
Responsable : Mainteneur produit Skwad.
```

**Évaluation SMART** (réalisée au passage Define → Govern) :

* [x] **S**pécifique
* [x] **M**esurable
* [x] **A**tteignable
* [x] **R**elevant (pertinent)
* [x] **T**emporellement défini

Évaluation SMART après les revues qualité du 2026-09-28 (DD-030, DD-032, DD-039, DD-043 et DD-044) :

| BG     | S   | M   | A   | R   | T   | Remarque                                                                                                   |
|--------|-----|-----|-----|-----|-----|------------------------------------------------------------------------------------------------------------|
| BG-001 | Oui | Oui | Oui | Oui | Oui | Référence de 90 jours et mesure au 3e mois avec au moins 10 intentions par équipe (DD-039) ; instances pilotes, 30 livraisons par fenêtre, 60 % des équipes pilotes (DD-043). |
| BG-002 | Oui | Oui | Oui | Oui | Oui | Provenance (FR-077) et blocage des commits externes (FR-097).                                               |
| BG-003 | Oui | Oui | Oui | Oui | Oui | Fenêtres de 30 jours datées ; instances pilotes, 30 livraisons par fenêtre, 60 % des équipes pilotes ; qualité vérifiée par contrôle indépendant sur échantillon (DD-043) ; dépend de A-009. |
| BG-004 | Oui | Oui | Oui | Oui | Oui | KPI aligné sur la cible : aucune requête après l'atteinte du budget (FR-058), coût entièrement mesuré pour les environnements qui reportent les coûts (FR-079, DD-044). |
| BG-005 | Oui | Oui | Oui | Oui | Oui | Cible provisoire de 5 organisations au 2027-04-26, révisée au plus tard le 2027-02-26 (DD-030, OQ-006).     |
| BG-006 | Oui | Oui | Oui | Oui | Oui | Au moins 10 livraisons décidées par équipe et par mois (DD-039) ; instances pilotes, 60 % des équipes pilotes ; attribution par FR-063 dès la 1.0 (DD-043). |

**Statut** : pass

### Provenance de l'hypothèse de résultat (Outcome Hypothesis Provenance)

Non applicable : aucun transfert `OUTCOME_HYPOTHESIS_TO_BRD_HANDOFF_V1` n'a été fourni.

---

## Règles métier (Business Rules)

* `BR-001` : Aucun humain n'écrit ni ne modifie le code ou les livrables documentaires produits par l'usine ; les interventions humaines se limitent à la formulation de l'intention et à la validation du résultat.
  * Catégorie : Politique (policy).
  * Justification : principe fondateur de la dark factory (DD-003), étendu aux livrables documentaires des processus enchaînés (DD-057).
  * Applicabilité : Obligatoire.
  * FR d'application : FR-005, FR-026, FR-035, FR-077, FR-083, FR-097, FR-109, FR-114.
* `BR-002` : Aucun changement produit par l'usine n'est mis en production sans validation humaine explicite du résultat.
  * Catégorie : Politique (policy).
  * Justification : la validation du résultat remplace la revue de code humaine (DD-006).
  * Applicabilité : Obligatoire.
  * FR d'application : FR-043, FR-044, FR-045, FR-047, FR-084, FR-088, FR-089, FR-103, FR-105, FR-106, FR-108, FR-110, FR-114, FR-120, FR-136, FR-141.
* `BR-003` : Les scénarios et critères de validation qui jugent une livraison sont produits et exécutés indépendamment des agents qui la produisent et restent inaccessibles à ces agents.
  * Catégorie : Politique (policy).
  * Justification : sans revue humaine du code, un agent qui connaît ses critères d'évaluation peut optimiser les tests plutôt que le besoin (R-001, C34, C35).
  * Applicabilité : Obligatoire.
  * FR d'application : FR-007, FR-033, FR-037.
* `BR-004` : Une décision humaine sans réponse, ambiguë ou émise par une personne non habilitée ne vaut jamais approbation (échec fermé).
  * Catégorie : Politique (policy).
  * Justification : protège BR-002 contre les validations implicites (C25).
  * Applicabilité : Obligatoire.
  * FR d'application : FR-045, FR-047, FR-048, FR-090, FR-093, FR-094, FR-119, FR-120, FR-133.
* `BR-005` : Aucune livraison n'est proposée à la validation humaine ni livrée tant qu'un quality gate obligatoire présente un échec introduit par le changement ou que son dossier de preuves est incomplet ; les échecs déjà présents avant le changement sont classés « hérités », signalés dans le dossier de preuves et ne bloquent pas ; un résultat « non vérifiable » ne vaut jamais « conforme ».
  * Catégorie : Opérationnelle (operational).
  * Justification : la qualité doit être prouvée par des critères vérifiables (DD-007, C32, C41) sans pénaliser une livraison pour des défauts antérieurs au changement (DD-021).
  * Applicabilité : Obligatoire.
  * FR d'application : FR-031, FR-032, FR-038, FR-040, FR-042, FR-084, FR-085, FR-087, FR-100, FR-107, FR-116, FR-130, FR-137.
* `BR-006` : Un agent ne modifie ni les tests, scénarios et critères qui jugent son travail, ni les définitions de pipeline de l'équipe, et n'affaiblit aucun test existant, sauf demande explicite de la spécification.
  * Catégorie : Politique (policy).
  * Justification : empêche le contournement de la validation automatisée (R-001, C35, C36).
  * Applicabilité : Obligatoire.
  * FR d'application : FR-036, FR-037.
* `BR-007` : Toute exécution est bornée par un budget d'IA et par des limites d'itérations ; aucun dépassement n'est silencieux.
  * Catégorie : Opérationnelle (operational).
  * Justification : maîtrise des coûts (BG-004, R-002, C52).
  * Applicabilité : Obligatoire.
  * FR d'application : FR-012, FR-056, FR-058, FR-091, FR-092, FR-111, FR-112, FR-125, FR-126, FR-138.
* `BR-008` : Toute modification de l'usine (processus, instructions, affectation des modèles), notamment issue de la boucle d'apprentissage, est versionnée, attribuée, traçable et réversible, et n'est appliquée qu'après approbation du concepteur d'usine.
  * Catégorie : Opérationnelle (operational).
  * Justification : l'amélioration continue ne doit ni dégrader silencieusement l'usine ni empêcher la mesure de son effet (DD-009, DD-020, C59, C60).
  * Applicabilité : Obligatoire.
  * FR d'application : FR-014, FR-062, FR-126, FR-129.
* `BR-009` : L'usine ne présente jamais comme livré, conforme ou validé un résultat qui ne l'est pas ; le statut d'une exécution et le verdict de sa livraison sont distincts.
  * Catégorie : Politique (policy).
  * Justification : la confiance sans revue humaine repose sur des états véridiques (C13, C33, C77).
  * Applicabilité : Obligatoire.
  * FR d'application : FR-021, FR-034, FR-113, FR-135.
* `BR-010` : Toute action humaine et toute décision automatique de l'usine sont attribuées à un auteur identifié et enregistrées.
  * Catégorie : Opérationnelle (operational).
  * Justification : auditabilité exigée par l'absence de revue humaine du code et par les organisations adoptantes (A-004, SH-06, C62).
  * Applicabilité : Obligatoire.
  * FR d'application : FR-048, FR-069, FR-070, FR-089, FR-095, FR-101, FR-120.
* `BR-011` : Toute action de l'usine à effet externe irréversible est précédée d'un plan de ses effets, validé avec le livrable qui le produit ; si le plan recalculé au moment de l'application diffère du plan validé, l'action n'a lieu qu'après une décision explicite du porteur de l'intention ou d'un délégué désigné, et une absence de réponse l'annule.
  * Catégorie : Politique (policy).
  * Justification : une action irréversible (création d'éléments de suivi, publication) ne peut pas être corrigée par un rejet ; la validation doit porter sur ses effets réels (BR-004, C96).
  * Applicabilité : Obligatoire.
  * FR d'application : FR-117, FR-118, FR-132, FR-133.
* `BR-012` : Un agent qui juge une livraison (revue, validation) ne la modifie pas ; toute modification constatée pendant le jugement invalide le verdict.
  * Catégorie : Politique (policy).
  * Justification : un juge qui peut corriger ce qu'il juge perd son indépendance (BR-003, R-009, C92).
  * Applicabilité : Obligatoire.
  * FR d'application : FR-123, FR-124, FR-137.
* `BR-013` : La révision intégrée à la branche cible est toujours celle qui est couverte par le dossier de preuves et par l'acceptation humaine enregistrée ; toute différence invalide l'acceptation.
  * Catégorie : Politique (policy).
  * Justification : sans cette règle, BR-002 peut être contournée par une évolution de la branche cible ou une résolution de conflit entre validation et fusion (C90, DD-053).
  * Applicabilité : Obligatoire.
  * FR d'application : FR-106, FR-108, FR-109, FR-110, FR-120, FR-136, FR-141.
* `BR-014` : Toute exécution de production est rattachée à une intention formulée par un humain ; un événement qui ne peut être rattaché à aucune intention ne déclenche aucune exécution. Les contrôles négatifs (FR-125) et les évaluations sur corpus rejoué (FR-126) ne sont pas des exécutions de production : ils ne produisent aucune livraison et restent bornés par un budget (BR-007).
  * Catégorie : Politique (policy).
  * Justification : l'enchaînement de processus (DD-050) et la création d'éléments de suivi par l'usine ne doivent pas ouvrir de déclenchement sans intention humaine, exclu de la 1.0 (F52, C19, C96).
  * Applicabilité : Obligatoire.
  * FR d'application : FR-021, FR-115, FR-118, FR-142.

---

## Exigences fonctionnelles (Functional Requirements)

Les exigences sont regroupées par domaine de capacité. La priorité suit DD-015 : MUST = requis au MVP (2027-01-26), SHOULD = requis à la 1.0 (2027-04-26), COULD = après la 1.0 selon la capacité.

Répartition : 87 MUST (61,7 %), 50 SHOULD, 4 COULD sur 141 exigences, après le retrait de FR-121, FR-122 et FR-139 (DD-060), le passage de FR-020 en MUST, l'ajout de FR-143 (DD-062) et celui de FR-144 (DD-063). La révision 1.1.0 ajoute FR-106 à FR-142 (14 MUST, 22 SHOULD, 1 COULD ; DD-053 à DD-055, DD-057, DD-058) ; le taux de MUST, qui dépassait le repère d'environ 60 % à la suite des arbitrages DD-017 à DD-029 et du découpage des exigences composées (DD-036), passe sous ce repère, mais la charge du MVP augmente de 14 MUST (DD-055). Les preuves `Cxx` renvoient aux artefacts de recherche `discover-01` (C01 à C78) et `verify-01` (C79 à C96).

### Soumission et suivi des intentions

* `FR-001` : Skwad doit enregistrer comme intention toute issue GitHub créée ou étiquetée avec le libellé de déclenchement configuré dans un dépôt rattaché à un projet.
  * Acteur : Porteur d'intention.
  * Déclencheur : Création ou étiquetage d'une issue dans un dépôt rattaché.
  * Résultat attendu : Intention identifiée, rattachée au projet, avec accusé de réception publié dans l'issue.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-001.
  * Objectifs métier : BG-001.
  * Preuves : C28.
* `FR-002` : Skwad doit enregistrer comme intention tout message qui mentionne l'application Skwad dans un canal Slack lié à un projet.
  * Acteur : Porteur d'intention.
  * Déclencheur : Mention de l'application dans un canal lié.
  * Résultat attendu : Intention identifiée, rattachée au projet, avec accusé de réception dans le fil du message.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-002.
  * Objectifs métier : BG-001.
  * Preuves : C27.
* `FR-003` : Skwad doit permettre au porteur d'intention de soumettre une intention depuis l'interface web en choisissant le projet cible.
  * Acteur : Porteur d'intention.
  * Déclencheur : Envoi du formulaire d'intention.
  * Résultat attendu : Intention identifiée et rattachée au projet choisi, affichée à l'état « reçue ».
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-003.
  * Objectifs métier : BG-001.
  * Preuves : C75.
* `FR-004` : Skwad doit publier sur le canal d'origine de l'intention chaque changement d'état de celle-ci : clarification demandée, production démarrée, livraison prête à valider, acceptée, rejetée, mise en production, en échec.
  * Acteur : Usine (système), au bénéfice du porteur d'intention.
  * Déclencheur : Changement d'état de l'intention.
  * Résultat attendu : Message sur le canal d'origine contenant l'état et les liens utiles (page d'exécution, démonstration, dossier de preuves).
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-004, AC-005, AC-112.
  * Objectifs métier : BG-001, BG-003.
  * Preuves : C27, C28, C78.
* `FR-127` : L'usine doit ouvrir une seule intention active par demande source (issue, message ou formulaire), y compris lorsque l'événement correspondant est reçu plusieurs fois, simultanément ou après une reprise.
  * Acteur : Usine.
  * Déclencheur : Réception d'un événement de canal portant sur une demande source déjà prise en charge.
  * Résultat attendu : Aucune intention ni exécution en double ; l'événement répété est rattaché à l'intention existante et consigné.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-156.
  * Objectifs métier : BG-001, BG-004.
  * Preuves : C91.

### Clarification de l'intention et dérivation de la spécification

* `FR-005` : L'usine doit, avant toute production, identifier les informations manquantes ou contradictoires d'une intention et poser les questions de clarification correspondantes au porteur sur le canal d'origine.
  * Acteur : Usine ; le porteur d'intention répond.
  * Déclencheur : Réception d'une intention.
  * Résultat attendu : Questions publiées sur le canal d'origine ; production démarrée seulement lorsque l'intention est complète au sens du glossaire (Intention complète).
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-006.
  * Objectifs métier : BG-003.
  * Règles appliquées : BR-001.
  * Preuves : C06.
* `FR-006` : L'usine doit dériver de chaque intention clarifiée une spécification versionnée comportant le résultat attendu, le périmètre et des critères d'acceptation identifiés et vérifiables.
  * Acteur : Usine.
  * Déclencheur : Intention complète (critère de complétude, glossaire).
  * Résultat attendu : Spécification versionnée consultable depuis la page de l'intention.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-007.
  * Objectifs métier : BG-003.
  * Preuves : C05.
* `FR-007` : L'usine doit dériver de la spécification des scénarios de validation de bout en bout versionnés, chaque critère d'acceptation étant relié à au moins un scénario.
  * Acteur : Usine.
  * Déclencheur : Spécification produite.
  * Résultat attendu : Scénarios versionnés reliés aux critères d'acceptation.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-008.
  * Objectifs métier : BG-003.
  * Règles appliquées : BR-003.
  * Preuves : C34.
* `FR-008` : L'usine doit qualifier l'intention par rapport à la révision courante du dépôt et clore l'intention, avec un motif publié sur le canal d'origine, lorsqu'aucun changement n'est nécessaire.
  * Acteur : Usine.
  * Déclencheur : Intention complète (critère de complétude, glossaire).
  * Résultat attendu : Intention close et motivée, ou production autorisée.
  * Priorité : SHOULD (1.0).
  * Critères d'acceptation : AC-009.
  * Objectifs métier : BG-001, BG-004.
  * Preuves : C07.
* `FR-009` : L'usine doit découper une spécification qui dépasse le seuil de taille configuré du projet en unités de travail livrables séparément et reliées à l'intention.
  * Acteur : Usine.
  * Déclencheur : Spécification dépassant le seuil configuré.
  * Résultat attendu : Unités de travail reliées à l'intention, chacune sous le seuil.
  * Priorité : SHOULD (1.0).
  * Critères d'acceptation : AC-010.
  * Objectifs métier : BG-001, BG-003.
  * Preuves : C06, C77.
* `FR-010` : Skwad doit permettre au concepteur d'usine d'exiger, pour un processus, l'approbation par le porteur de la spécification avant la production, cette option étant désactivée par défaut (DD-016).
  * Acteur : Concepteur d'usine ; porteur d'intention.
  * Déclencheur : Activation de l'option sur un processus.
  * Résultat attendu : Production suspendue jusqu'à l'approbation lorsque l'option est active ; aucune attente sinon.
  * Priorité : COULD (après la 1.0).
  * Critères d'acceptation : AC-011, AC-012.
  * Objectifs métier : BG-003.
  * Preuves : C02, C30.

### Conception de l'usine

* `FR-011` : Skwad doit permettre au concepteur d'usine de définir un processus de fabrication comme un graphe versionné d'étapes typées : étape agent, commande déterministe, décision humaine.
  * Acteur : Concepteur d'usine.
  * Déclencheur : Création ou modification d'un processus.
  * Résultat attendu : Nouvelle version du processus enregistrée, types d'étapes affichés.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-013, AC-127.
  * Objectifs métier : BG-002, BG-003.
  * Preuves : C08.
* `FR-012` : Skwad doit permettre de déclarer dans un processus des transitions conditionnelles et des boucles dont le nombre maximal d'itérations est obligatoire.
  * Acteur : Concepteur d'usine.
  * Déclencheur : Conception d'un processus.
  * Résultat attendu : Boucles quittées au plus tard à leur borne, en suivant la transition déclarée.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-014, AC-128.
  * Objectifs métier : BG-004.
  * Règles appliquées : BR-007.
  * Preuves : C08, C33.
* `FR-013` : Skwad doit refuser l'activation d'une définition de processus invalide (structure, références, bornes, modèles indisponibles) en indiquant les éléments en cause.
  * Acteur : Concepteur d'usine.
  * Déclencheur : Demande d'activation d'un processus.
  * Résultat attendu : Activation refusée avec la liste des éléments en cause, ou processus activé.
  * Priorité : SHOULD (1.0).
  * Critères d'acceptation : AC-015, AC-129, AC-130.
  * Objectifs métier : BG-004.
  * Preuves : C11.
* `FR-014` : L'usine doit dérouler chaque exécution avec la version du processus figée à son démarrage et afficher cette version dans la page de l'exécution.
  * Acteur : Usine.
  * Déclencheur : Démarrage d'une exécution.
  * Résultat attendu : Version du processus utilisée identifiée et inchangée jusqu'à la fin de l'exécution.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-016.
  * Objectifs métier : BG-006.
  * Règles appliquées : BR-008.
  * Preuves : C09.
* `FR-015` : Skwad doit fournir un processus de référence pour faire évoluer une base de code existante.
  * Acteur : Concepteur d'usine.
  * Déclencheur : Création d'un projet sur un dépôt existant.
  * Résultat attendu : Processus d'évolution applicable sans personnalisation.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-017.
  * Objectifs métier : BG-001.
  * Preuves : C10, C46.
* `FR-016` : Skwad doit fournir un processus de référence pour corriger une anomalie signalée, qui commence par un test reproduisant l'anomalie.
  * Acteur : Concepteur d'usine.
  * Déclencheur : Intention de correction d'une anomalie.
  * Résultat attendu : Correction livrée avec un test reproduisant l'anomalie.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-018.
  * Objectifs métier : BG-001, BG-003.
  * Preuves : C10.
* `FR-017` : Skwad doit fournir un processus de référence pour créer un nouveau projet dans un dépôt vide.
  * Acteur : Concepteur d'usine.
  * Déclencheur : Intention de nouveau projet.
  * Résultat attendu : Base de code initiale livrée, conforme aux profils de qualité.
  * Priorité : SHOULD (1.0).
  * Critères d'acceptation : AC-019.
  * Objectifs métier : BG-001.
  * Preuves : C10.
* `FR-018` : Skwad doit permettre au concepteur d'usine de simuler un processus avec des sorties simulées, sans appel à un modèle d'IA ni modification du dépôt.
  * Acteur : Concepteur d'usine.
  * Déclencheur : Demande de simulation.
  * Résultat attendu : Chemin parcouru affiché, sans coût d'IA ni effet sur le dépôt.
  * Priorité : SHOULD (1.0).
  * Critères d'acceptation : AC-020.
  * Objectifs métier : BG-004.
  * Preuves : C11.
* `FR-019` : Skwad doit offrir un éditeur visuel de processus dont chaque enregistrement produit une nouvelle version de la même définition que celle exportable sous forme textuelle.
  * Acteur : Concepteur d'usine.
  * Déclencheur : Modification d'un processus dans l'éditeur.
  * Résultat attendu : Nouvelle version cohérente entre vue visuelle et définition textuelle.
  * Priorité : SHOULD (1.0).
  * Critères d'acceptation : AC-021.
  * Objectifs métier : BG-005 (attractivité de l'usine pour les concepteurs d'usine, SH-03).
  * Preuves : C12.
* `FR-020` : Skwad doit exécuter en parallèle les étapes d'un processus déclarées indépendantes, puis agréger leurs résultats avant l'étape suivante.
  * Acteur : Usine.
  * Déclencheur : Atteinte d'étapes déclarées indépendantes.
  * Résultat attendu : Étapes exécutées simultanément et résultats agrégés ; l'étape suivante ne démarre qu'après la fin de toutes les étapes parallèles, et l'échec de l'une d'elles n'est jamais agrégé en succès (BR-009).
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-201, AC-202.
  * Objectifs métier : BG-001.
  * Preuves : C08, C101.
* `FR-143` : Skwad doit permettre à un processus d'en appeler un autre, déclaré séparément, et de poursuivre selon l'issue que celui-ci renvoie.
  * Acteur : Concepteur d'usine ; usine.
  * Déclencheur : Atteinte, dans une exécution, d'une étape qui appelle un autre processus.
  * Résultat attendu : Processus appelé exécuté dans la même exécution, avec la version figée au démarrage (FR-014) et sous les mêmes budgets et règles métier ; son issue est disponible pour les transitions du processus appelant. Un même processus, par exemple une revue, sert ainsi plusieurs processus sans être recopié.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-203, AC-204.
  * Objectifs métier : BG-003.
  * Preuves : C101.
* `FR-129` : Skwad doit permettre au concepteur d'usine de déclarer, pour chaque projet, les contraintes d'architecture, les conventions et les vérifications obligatoires propres au projet, versionnées avec les processus du projet.
  * Acteur : Concepteur d'usine.
  * Déclencheur : Configuration d'un projet ou modification de ses contraintes.
  * Résultat attendu : Contraintes du projet enregistrées dans une nouvelle version, figée pour chaque exécution comme la version du processus (FR-014) ; toute modification suit BR-008.
  * Priorité : SHOULD (1.0).
  * Critères d'acceptation : AC-158.
  * Objectifs métier : BG-003.
  * Règles appliquées : BR-008.
  * Preuves : C93.
* `FR-132` : Skwad doit permettre au concepteur d'usine de déclarer une étape à effet externe irréversible, dont le processus inclut le plan des effets dans le livrable soumis à la validation du porteur.
  * Acteur : Concepteur d'usine.
  * Déclencheur : Conception d'un processus comportant une action irréversible (glossaire).
  * Résultat attendu : Étape marquée irréversible ; activation refusée si aucun plan des effets n'est produit avant elle dans le processus.
  * Priorité : SHOULD (1.0).
  * Critères d'acceptation : AC-161.
  * Objectifs métier : BG-003.
  * Règles appliquées : BR-011.
  * Preuves : C96.
* `FR-134` : Skwad doit permettre au concepteur d'usine de déclarer, pour un processus, ses entrées attendues et ses livrables.
  * Acteur : Concepteur d'usine.
  * Déclencheur : Conception d'un processus.
  * Résultat attendu : Entrées et livrables affichés avec la version du processus ; un processus enchaîné (FR-115) reçoit en entrée le livrable accepté du processus précédent.
  * Priorité : SHOULD (1.0).
  * Critères d'acceptation : AC-163.
  * Objectifs métier : BG-004.
  * Preuves : C96.

### Exécution et orchestration

* `FR-021` : L'usine doit créer pour chaque intention qualifiée une exécution identifiée dont chaque changement d'état est horodaté, en distinguant le statut de l'exécution du verdict de sa livraison.
  * Acteur : Usine.
  * Déclencheur : Intention qualifiée.
  * Résultat attendu : Exécution identifiée avec historique d'états horodatés.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-022, AC-122.
  * Objectifs métier : BG-001.
  * Règles appliquées : BR-009, BR-014.
  * Preuves : C13, C77.
* `FR-022` : Skwad doit permettre à un utilisateur habilité de reprendre une exécution interrompue ou échouée à partir de la dernière étape terminée, sans réexécuter les étapes terminées.
  * Acteur : Opérateur plateforme ou concepteur d'usine.
  * Déclencheur : Demande de reprise.
  * Résultat attendu : Exécution reprise à l'étape suivant la dernière étape terminée.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-023.
  * Objectifs métier : BG-004.
  * Preuves : C14.
* `FR-023` : Skwad doit permettre à un utilisateur habilité de mettre en pause une exécution puis de la reprendre dans l'état où elle a été suspendue.
  * Acteur : Opérateur plateforme ou concepteur d'usine.
  * Déclencheur : Demande de pause.
  * Résultat attendu : Aucune nouvelle étape démarrée jusqu'à la reprise.
  * Priorité : SHOULD (1.0).
  * Critères d'acceptation : AC-024, AC-118.
  * Objectifs métier : BG-004.
  * Preuves : C15.
* `FR-024` : Skwad doit permettre à un utilisateur habilité d'arrêter définitivement une exécution en cours en saisissant un motif.
  * Acteur : Opérateur plateforme, concepteur d'usine ou porteur d'intention.
  * Déclencheur : Demande d'arrêt.
  * Résultat attendu : Exécution à l'état terminal « arrêtée », sans dépense ultérieure.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-025.
  * Objectifs métier : BG-004.
  * Preuves : C15.
* `FR-025` : Skwad doit permettre à un utilisateur habilité de relancer une exécution à partir d'une étape choisie.
  * Acteur : Opérateur plateforme ou concepteur d'usine.
  * Déclencheur : Demande de relance.
  * Résultat attendu : Étapes réexécutées à partir de l'étape choisie, résultats antérieurs conservés.
  * Priorité : SHOULD (1.0).
  * Critères d'acceptation : AC-026.
  * Objectifs métier : BG-001.
  * Preuves : C15.
* `FR-026` : Skwad doit permettre au concepteur d'usine d'adresser à une exécution en cours une consigne de pilotage, appliquée avant la prochaine action de l'agent, avec affichage des accusés de réception et d'application.
  * Acteur : Concepteur d'usine.
  * Déclencheur : Envoi d'une consigne.
  * Résultat attendu : Consigne appliquée et accusés visibles dans la chronologie.
  * Priorité : SHOULD (1.0).
  * Critères d'acceptation : AC-027.
  * Objectifs métier : BG-003.
  * Règles appliquées : BR-001.
  * Preuves : C15.
* `FR-027` : L'usine doit traiter simultanément plusieurs exécutions d'un même projet, chacune dans un espace de travail isolé, dans la limite du plafond de concurrence configuré.
  * Acteur : Usine.
  * Déclencheur : Plusieurs intentions qualifiées en attente.
  * Résultat attendu : Exécutions simultanées jusqu'au plafond, les autres en file.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-028.
  * Objectifs métier : BG-001.
  * Preuves : C17, C18.
* `FR-113` : L'usine doit ne démarrer une unité de travail dépendante (FR-009) que lorsque les changements de toutes les unités dont elle dépend sont intégrés à la branche cible.
  * Acteur : Usine.
  * Déclencheur : Découpage d'une spécification en unités de travail reliées par des dépendances.
  * Résultat attendu : Unités dépendantes en attente jusqu'à l'intégration effective de leurs prérequis ; une clôture administrative ne vaut pas intégration ; une dépendance cyclique ou vers une unité inexistante laisse les unités concernées en attente, avec un motif publié.
  * Priorité : SHOULD (1.0).
  * Critères d'acceptation : AC-143, AC-144, AC-187.
  * Objectifs métier : BG-001, BG-003.
  * Règles appliquées : BR-009.
  * Preuves : C77, C89.
* `FR-028` : L'usine doit interrompre une exécution sans progrès (aucun événement pendant le délai configuré, ou même échec répété trois fois) et notifier l'opérateur plateforme.
  * Acteur : Usine.
  * Déclencheur : Délai sans événement dépassé ou échec répété.
  * Résultat attendu : Exécution arrêtée avec le motif « absence de progrès » et opérateur notifié.
  * Priorité : SHOULD (1.0).
  * Critères d'acceptation : AC-029, AC-113, AC-123.
  * Objectifs métier : BG-004.
  * Preuves : C16.
* `FR-144` : Skwad doit permettre à l'opérateur plateforme d'arrêter en une seule action toutes les exécutions en cours d'une portée choisie (instance, projet ou hôte d'exécution) et de bloquer les nouveaux démarrages jusqu'à leur réouverture.
  * Acteur : Opérateur plateforme.
  * Déclencheur : Incident, dépense anormale ou maintenance de l'infrastructure.
  * Résultat attendu : Chaque exécution de la portée passe à l'état terminal « arrêtée » sans nouvelle requête vers un modèle, comme par FR-024 ; les demandes de validation ouvertes et les démonstrations sont conservées ; l'action est inscrite au journal d'audit.
  * Priorité : SHOULD (1.0).
  * Critères d'acceptation : AC-205.
  * Objectifs métier : BG-004.
  * Preuves : C15.
* `FR-133` : L'usine doit recalculer le plan des effets d'une étape irréversible (FR-132) au moment de l'appliquer et, si ce plan diffère du plan validé, n'appliquer l'action qu'après la décision explicite du porteur de l'intention ou d'un délégué désigné (FR-048).
  * Acteur : Usine ; porteur d'intention ou délégué désigné.
  * Déclencheur : Atteinte d'une étape irréversible.
  * Résultat attendu : Action appliquée sans sollicitation si le plan est identique ; sinon décision demandée avec l'écart affiché, action annulée en cas de refus ou d'absence de réponse (BR-004).
  * Priorité : SHOULD (1.0).
  * Critères d'acceptation : AC-162.
  * Objectifs métier : BG-003.
  * Règles appliquées : BR-004, BR-011.
  * Preuves : C96.
* `FR-135` : L'usine doit refuser de démarrer une exécution dont une entrée déclarée par le processus (FR-134) est absente de la révision de référence, en nommant l'entrée manquante et sans émettre de requête vers un modèle.
  * Acteur : Usine.
  * Déclencheur : Demande de démarrage d'une exécution.
  * Résultat attendu : Exécution au statut « refusée », distinct de « en échec » (glossaire : statut d'exécution), avec le motif publié sur le canal d'origine.
  * Priorité : SHOULD (1.0).
  * Critères d'acceptation : AC-164.
  * Objectifs métier : BG-004.
  * Règles appliquées : BR-009.
  * Preuves : C11, C96.

### Isolation des exécutions et gestion des secrets

* `FR-029` : L'usine doit exécuter chaque étape agent et chaque commande déterministe dans un environnement isolé propre à l'exécution, sans accès au système hôte ni aux autres exécutions.
  * Acteur : Usine.
  * Déclencheur : Démarrage d'une étape.
  * Résultat attendu : Étape exécutée dans son environnement isolé ; toute tentative d'accès refusée est consignée dans le journal de l'exécution.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-030, AC-124.
  * Objectifs métier : BG-005 (condition d'adoption par les responsables sécurité et conformité, SH-06, A-004).
  * Preuves : C20.
* `FR-030` : Skwad doit mettre à disposition d'une étape uniquement les secrets que le processus déclare pour cette étape, au moment de son exécution.
  * Acteur : Usine.
  * Déclencheur : Démarrage d'une étape.
  * Résultat attendu : Seuls les secrets déclarés sont accessibles à l'étape.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-031.
  * Objectifs métier : BG-005 (condition d'adoption par les responsables sécurité et conformité, SH-06, A-004).
  * Preuves : C21.
* `FR-128` : L'usine doit libérer l'environnement isolé d'une exécution et révoquer ses accès temporaires dès que l'exécution est terminée, arrêtée ou en échec.
  * Acteur : Usine.
  * Déclencheur : Fin d'une exécution, quel qu'en soit le statut.
  * Résultat attendu : Environnement libéré et accès révoqués ; seules les données prévues par la politique de conservation (NFR-032) subsistent ; les environnements orphelins après une panne relèvent de NFR-051.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-157.
  * Objectifs métier : BG-004.
  * Preuves : C91.

### Validation automatisée

* `FR-031` : L'usine doit exécuter sur chaque livraison candidate tous les quality gates obligatoires du profil de qualité de chaque écosystème concerné, .NET et TypeScript au MVP (NFR-001, NFR-002).
  * Acteur : Usine.
  * Déclencheur : Livraison candidate produite.
  * Résultat attendu : Verdict des gates enregistré ; livraison non conforme renvoyée en correction.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-032, AC-033.
  * Objectifs métier : BG-003.
  * Règles appliquées : BR-005.
  * Preuves : C39, C40, C43.
* `FR-032` : L'usine doit exécuter les quality gates obligatoires du profil de qualité Java sur toute livraison candidate comportant du code Java (NFR-003).
  * Acteur : Usine.
  * Déclencheur : Livraison candidate comportant du code Java.
  * Résultat attendu : Verdict des gates Java enregistré.
  * Priorité : SHOULD (1.0).
  * Critères d'acceptation : AC-034.
  * Objectifs métier : BG-003.
  * Règles appliquées : BR-005.
  * Preuves : C43.
* `FR-033` : L'usine doit exécuter les scénarios de validation contre la livraison candidate au moyen d'agents ou de commandes n'ayant pas participé à sa production, ces scénarios restant inaccessibles aux agents producteurs.
  * Acteur : Usine.
  * Déclencheur : Livraison candidate produite.
  * Résultat attendu : Résultat de chaque scénario enregistré ; accès des producteurs refusé.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-035, AC-114.
  * Objectifs métier : BG-003.
  * Règles appliquées : BR-003.
  * Preuves : C34.
* `FR-034` : L'usine doit renvoyer en correction une livraison candidate dont un gate ou un scénario échoue, dans la limite du nombre de boucles de correction configuré, puis déclarer l'exécution en échec avec les constats ouverts.
  * Acteur : Usine.
  * Déclencheur : Échec d'un gate ou d'un scénario.
  * Résultat attendu : Correction relancée, ou échec véridique une fois la borne atteinte.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-036, AC-037, AC-117.
  * Objectifs métier : BG-003, BG-004.
  * Règles appliquées : BR-009.
  * Preuves : C33.
* `FR-035` : L'usine doit soumettre chaque livraison candidate de code à une revue par des agents distincts de ceux qui l'ont produite, couvrant au minimum l'intégrité des tests, les frontières d'architecture et la lisibilité métier, et bloquer la livraison tant qu'un constat de sévérité moyenne ou supérieure (glossaire : échelle de sévérité des constats de revue) reste ouvert ; les livrables documentaires relèvent de FR-137.
  * Acteur : Usine.
  * Déclencheur : Gates et scénarios réussis.
  * Résultat attendu : Verdict de revue enregistré ; livraison bloquée si un constat bloquant reste ouvert.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-038, AC-115.
  * Objectifs métier : BG-003.
  * Règles appliquées : BR-001.
  * Preuves : C37, C42.
* `FR-123` : L'usine doit exécuter les agents de revue et de validation sans droit d'écriture sur la livraison candidate qu'ils jugent.
  * Acteur : Usine.
  * Déclencheur : Revue (FR-035) ou exécution des scénarios de validation (FR-033).
  * Résultat attendu : Aucune écriture possible sur la livraison jugée depuis l'environnement d'un agent juge.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-155.
  * Objectifs métier : BG-003.
  * Règles appliquées : BR-012.
  * Preuves : C92.
* `FR-124` : L'usine doit invalider le verdict d'une revue ou d'une validation pendant laquelle la livraison candidate a été modifiée, et consigner cette modification dans le journal d'audit.
  * Acteur : Usine.
  * Déclencheur : Révision de la livraison candidate différente au début et à la fin d'un jugement.
  * Résultat attendu : Verdict invalidé, jugement repris sur la révision courante, entrée d'audit créée.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-165, AC-182.
  * Objectifs métier : BG-003.
  * Règles appliquées : BR-012.
  * Preuves : C92.
* `FR-130` : L'usine doit bloquer toute livraison candidate qui viole une contrainte du projet (FR-129), dans la version figée au démarrage de l'exécution, en désignant la contrainte en cause.
  * Acteur : Usine.
  * Déclencheur : Validation automatisée d'une livraison candidate.
  * Résultat attendu : Livraison renvoyée en correction (FR-034) avec la contrainte violée.
  * Priorité : SHOULD (1.0).
  * Critères d'acceptation : AC-159.
  * Objectifs métier : BG-003.
  * Règles appliquées : BR-005.
  * Preuves : C93.
* `FR-140` : L'usine doit transmettre aux agents producteurs et aux agents de revue d'une exécution les contraintes du projet (FR-129) dans la version figée au démarrage de l'exécution.
  * Acteur : Usine.
  * Déclencheur : Démarrage d'une étape agent de production ou de revue.
  * Résultat attendu : Contraintes du projet disponibles dans le contexte de chaque agent producteur et de chaque agent de revue ; version transmise consignée dans la chronologie.
  * Priorité : SHOULD (1.0).
  * Critères d'acceptation : AC-174.
  * Objectifs métier : BG-003.
  * Preuves : C93.
* `FR-125` : L'usine doit vérifier, à la fréquence configurée pour chaque processus, que ses scénarios et agents de validation détectent des défauts introduits volontairement dans une copie d'une livraison, et signaler au concepteur d'usine tout défaut non détecté.
  * Acteur : Usine, au bénéfice du concepteur d'usine.
  * Déclencheur : Échéance du contrôle négatif (glossaire) configurée pour le processus.
  * Résultat attendu : Taux de détection affiché par processus ; chaque défaut non détecté signalé comme échappement ; aucune copie modifiée n'est livrée ; le contrôle n'est pas une exécution de production et reste borné par le budget du processus (BR-007, BR-014).
  * Priorité : SHOULD (1.0).
  * Critères d'acceptation : AC-166, AC-183.
  * Objectifs métier : BG-003.
  * Règles appliquées : BR-007.
  * Preuves : C39, C95.
* `FR-036` : L'usine doit rejeter toute livraison candidate qui supprime, désactive ou affaiblit un test existant sans que la spécification l'exige explicitement.
  * Acteur : Usine.
  * Déclencheur : Analyse des changements d'une livraison candidate.
  * Résultat attendu : Livraison rejetée avec le test concerné désigné.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-039.
  * Objectifs métier : BG-003.
  * Règles appliquées : BR-006.
  * Preuves : C35.
* `FR-037` : L'usine doit rejeter toute livraison candidate qui modifie un fichier hors du périmètre d'écriture autorisé du projet, lequel exclut par défaut les définitions de pipeline, les fichiers de secrets et les scénarios de validation.
  * Acteur : Usine.
  * Déclencheur : Analyse des changements d'une livraison candidate.
  * Résultat attendu : Livraison rejetée avec le fichier hors périmètre désigné.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-040.
  * Objectifs métier : BG-003.
  * Règles appliquées : BR-003, BR-006.
  * Preuves : C22, C35.
* `FR-038` : L'usine doit produire pour chaque livraison candidate un dossier de preuves reliant chaque critère d'acceptation à ses scénarios, aux tests exécutés, aux résultats des gates, à la révision Git et à un verdict conforme, non conforme ou non vérifiable.
  * Acteur : Usine.
  * Déclencheur : Fin de la validation automatisée.
  * Résultat attendu : Dossier de preuves consultable depuis la livraison.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-041.
  * Objectifs métier : BG-003.
  * Règles appliquées : BR-005.
  * Preuves : C32, C41.
* `FR-039` : L'usine doit établir un filet de tests de caractérisation du comportement touché, réussis sur la révision d'origine, avant de modifier une base de code existante.
  * Acteur : Usine.
  * Déclencheur : Intention d'évolution d'une base existante.
  * Résultat attendu : Tests de caractérisation présents dans le dossier de preuves.
  * Priorité : SHOULD (1.0).
  * Critères d'acceptation : AC-042.
  * Objectifs métier : BG-003.
  * Preuves : C46.
* `FR-040` : L'usine doit classer chaque échec de gate comme introduit par le changement, hérité (déjà présent sur la révision d'origine) ou dû à l'environnement, et consigner ce classement dans le dossier de preuves.
  * Acteur : Usine.
  * Déclencheur : Échec d'un gate.
  * Résultat attendu : Échec classé et signalé dans le dossier de preuves ; seuls les échecs introduits et les résultats non vérifiables bloquent la livraison (BR-005).
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-043, AC-088, AC-095.
  * Objectifs métier : BG-003, BG-004.
  * Règles appliquées : BR-005.
  * Preuves : C32.
* `FR-085` : L'usine doit exécuter de nouveau, sans consommer de boucle de correction et dans la limite des nouvelles tentatives fixée par NFR-022, tout gate dont l'échec est classé dû à l'environnement.
  * Acteur : Usine.
  * Déclencheur : Échec de gate classé dû à l'environnement (FR-040).
  * Résultat attendu : Gate exécuté de nouveau ; un échec d'environnement persistant rend le résultat non vérifiable (BR-005).
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-096.
  * Objectifs métier : BG-003, BG-004.
  * Règles appliquées : BR-005.
  * Preuves : C16, C32.
* `FR-041` : Skwad doit permettre au concepteur d'usine d'affecter aux agents de revue des modèles d'un fournisseur différent de celui des agents producteurs.
  * Acteur : Concepteur d'usine.
  * Déclencheur : Configuration d'un processus.
  * Résultat attendu : Revue effectuée par un modèle d'un autre fournisseur.
  * Priorité : COULD (après la 1.0).
  * Critères d'acceptation : aucun à ce stade (COULD, à définir avant planification).
  * Objectifs métier : BG-003.
  * Preuves : C37.
* `FR-083` : L'usine doit faire ratifier chaque décision d'architecture significative (glossaire) d'une livraison par un agent relecteur indépendant de l'agent producteur, sans ratification humaine (DD-019).
  * Acteur : Usine (agent relecteur indépendant).
  * Déclencheur : Décision d'architecture significative proposée pendant la production.
  * Résultat attendu : Décision ratifiée ou refusée par l'agent relecteur ; sa consignation relève de FR-100.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-094.
  * Objectifs métier : BG-003.
  * Règles appliquées : BR-001.
  * Preuves : C42, C47.
* `FR-100` : L'usine doit consigner dans le dossier de preuves chaque décision d'architecture significative ratifiée, avec son contexte, ses alternatives, ses conséquences et l'identité de l'agent ratificateur.
  * Acteur : Usine.
  * Déclencheur : Ratification d'une décision d'architecture significative (FR-083).
  * Résultat attendu : Décision consultable dans le dossier de preuves de la livraison.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-102.
  * Objectifs métier : BG-003.
  * Règles appliquées : BR-005.
  * Preuves : C41, C47.
* `FR-084` : L'usine doit créer automatiquement, dans le même projet, une seule intention de correction par vulnérabilité héritée de score CVSS supérieur ou égal à 7,0 détectée sur une livraison candidate (DD-029).
  * Acteur : Usine.
  * Déclencheur : Détection d'une vulnérabilité classée héritée de score CVSS supérieur ou égal à 7,0 (FR-040, NFR-005).
  * Résultat attendu : Intention de correction créée une seule fois par vulnérabilité et soumise au circuit habituel de production et de validation humaine (BR-002) ; porteur (FR-101) et lien vers la livraison d'origine (FR-102) traités séparément.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-111.
  * Objectifs métier : BG-003.
  * Règles appliquées : BR-002, BR-005.
  * Preuves : C44.
* `FR-101` : L'usine doit désigner le concepteur d'usine du projet comme porteur de chaque intention de correction créée automatiquement (FR-084).
  * Acteur : Usine.
  * Déclencheur : Création d'une intention de correction.
  * Résultat attendu : Intention portée par le concepteur d'usine du projet.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-103.
  * Objectifs métier : BG-003.
  * Règles appliquées : BR-010.
  * Preuves : C44.
* `FR-102` : L'usine doit relier chaque intention de correction créée automatiquement à la livraison sur laquelle la vulnérabilité a été détectée.
  * Acteur : Usine.
  * Déclencheur : Création d'une intention de correction.
  * Résultat attendu : Lien consultable entre l'intention de correction et la livraison d'origine.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-104.
  * Objectifs métier : BG-003.
  * Preuves : C44.

### Livraison

* `FR-042` : L'usine doit livrer chaque livraison candidate conforme sous forme d'une demande de fusion prête à fusionner dans le dépôt Git de l'équipe, contenant le lien vers son dossier de preuves.
  * Acteur : Usine.
  * Déclencheur : Livraison candidate conforme.
  * Résultat attendu : Demande de fusion prête sur une branche dédiée.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-044.
  * Objectifs métier : BG-001, BG-002.
  * Règles appliquées : BR-005.
  * Preuves : C03, C28.
* `FR-043` : L'usine doit déployer chaque livraison candidate de code conforme dans un environnement de démonstration dédié, identifié par la révision livrée et accessible selon NFR-050 et NFR-053, avant de solliciter la validation humaine.
  * Acteur : Usine.
  * Déclencheur : Livraison candidate conforme.
  * Résultat attendu : Démonstration disponible et identifiée par la révision livrée ; provisionnement (FR-086), scénarios rejoués (FR-087) et destruction (NFR-012) traités séparément.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-045.
  * Objectifs métier : BG-003.
  * Règles appliquées : BR-002.
  * Preuves : C04, C45.
* `FR-086` : L'usine doit provisionner l'environnement de démonstration d'une livraison sur l'infrastructure de démonstration déclarée par l'équipe et, à défaut, sur l'hôte Skwad (DD-026).
  * Acteur : Usine.
  * Déclencheur : Déploiement d'une démonstration (FR-043).
  * Résultat attendu : Démonstration provisionnée sur l'infrastructure prévue.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-091, AC-092.
  * Objectifs métier : BG-003.
  * Preuves : C04.
* `FR-087` : L'usine doit rejouer les scénarios de validation sur l'environnement de démonstration d'une livraison de code et ne solliciter la validation humaine que si tous ces scénarios y réussissent.
  * Acteur : Usine.
  * Déclencheur : Démonstration déployée.
  * Résultat attendu : Validation humaine sollicitée uniquement après réussite de tous les scénarios sur la démonstration.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-046.
  * Objectifs métier : BG-003.
  * Règles appliquées : BR-005.
  * Preuves : C04, C45.
* `FR-106` : L'usine doit attendre la conclusion des vérifications d'intégration continue exécutées par l'équipe sur la demande de fusion d'une livraison avant de solliciter la validation humaine.
  * Acteur : Usine.
  * Déclencheur : Demande de fusion prête (FR-042).
  * Résultat attendu : Validation humaine sollicitée seulement lorsque les vérifications de l'équipe sur la révision livrée sont terminées et ne présentent aucun échec introduit par le changement ; attente visible dans la chronologie (FR-049) ; en l'absence de vérification de l'équipe, la sollicitation a lieu et l'absence est signalée dans le dossier de preuves ; au-delà du délai d'attente configuré (OQ-029), la livraison est signalée au concepteur d'usine.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-136, AC-190, AC-191.
  * Objectifs métier : BG-003.
  * Règles appliquées : BR-002, BR-013.
  * Preuves : C79, C90.
* `FR-107` : L'usine doit classer chaque échec d'une vérification d'intégration continue de l'équipe comme introduit, hérité ou dû à l'environnement (FR-040) et le traiter comme l'échec d'un gate.
  * Acteur : Usine.
  * Déclencheur : Échec d'une vérification d'intégration continue de l'équipe sur la demande de fusion.
  * Résultat attendu : Classement fondé sur le résultat de la même vérification sur la révision d'origine lorsque l'équipe l'expose, l'échec étant classé introduit à défaut (échec fermé) ; échec introduit renvoyé en correction dans la limite de FR-034 ; échec dû à l'environnement relancé selon FR-085 ; échec hérité consigné dans le dossier de preuves sans bloquer (DD-021).
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-137, AC-192.
  * Objectifs métier : BG-003.
  * Règles appliquées : BR-005.
  * Preuves : C32, C90.
* `FR-044` : Skwad doit permettre au concepteur d'usine de choisir, par projet, le mode de fusion des livraisons acceptées : fusion par l'usine (par défaut) ou fusion par l'équipe (DD-022).
  * Acteur : Concepteur d'usine.
  * Déclencheur : Configuration d'un projet.
  * Résultat attendu : Mode de fusion appliqué aux livraisons du projet ; comportements décrits par FR-088 (fusion par l'usine), FR-089 et FR-103 (fusion par l'équipe).
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-089.
  * Objectifs métier : BG-001.
  * Règles appliquées : BR-002.
  * Preuves : C03.
* `FR-088` : En mode fusion par l'usine, l'usine doit fusionner la demande de fusion d'une livraison après l'enregistrement de l'acceptation du porteur, ce qui déclenche le pipeline de déploiement de l'équipe.
  * Acteur : Usine.
  * Déclencheur : Décision d'acceptation enregistrée.
  * Résultat attendu : Demande fusionnée et pipeline de l'équipe déclenché, sous réserve des vérifications préalables à la fusion (FR-108, FR-109, FR-136).
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-047.
  * Objectifs métier : BG-001.
  * Règles appliquées : BR-002.
  * Preuves : C03.
* `FR-108` : L'usine doit, avant de fusionner une livraison acceptée, vérifier que la révision de la demande de fusion est celle qu'a acceptée le porteur et que la branche cible n'a pas évolué depuis la validation automatisée de cette révision.
  * Acteur : Usine.
  * Déclencheur : Décision d'acceptation enregistrée en mode fusion par l'usine (FR-088).
  * Résultat attendu : Fusion réalisée seulement si les deux conditions sont remplies ; sinon, aucune fusion et traitement selon FR-109.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-138.
  * Objectifs métier : BG-003.
  * Règles appliquées : BR-002, BR-013.
  * Preuves : C90.
* `FR-109` : Lorsque la branche cible a évolué depuis la validation automatisée d'une livraison prête à valider ou acceptée, l'usine doit intégrer cette évolution à la livraison sans intervention humaine sur le code.
  * Acteur : Usine.
  * Déclencheur : Évolution de la branche cible constatée avant la fusion, en mode fusion par l'usine (FR-108) ou par l'équipe (FR-141), avec ou sans conflit.
  * Résultat attendu : Nouvelle révision de la livraison intégrant l'évolution de la branche cible, soumise à FR-136 ; un conflit non résolu dans la limite des boucles de correction (FR-034) mène à l'échec de l'exécution avec les constats ouverts.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-139, AC-193.
  * Objectifs métier : BG-001, BG-003.
  * Règles appliquées : BR-001, BR-013.
  * Preuves : C90.
* `FR-136` : L'usine doit soumettre la révision d'une livraison mise à jour après une évolution de la branche cible (FR-109) au cycle complet de vérification, puis à une nouvelle validation humaine, toute acceptation précédente étant invalidée.
  * Acteur : Usine ; porteur d'intention.
  * Déclencheur : Nouvelle révision produite par FR-109.
  * Résultat attendu : Quality gates, vérifications d'intégration continue de l'équipe, scénarios de validation et démonstration rejoués sur la nouvelle révision (FR-031, FR-106, FR-087, FR-043) ; nouvelle validation sollicitée ; acceptation précédente marquée invalidée (BR-013) ; seule une acceptation portant sur la nouvelle révision permet la fusion.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-169, AC-170.
  * Objectifs métier : BG-003.
  * Règles appliquées : BR-002, BR-013.
  * Preuves : C90.
* `FR-089` : En mode fusion par l'équipe, Skwad doit consigner dans le journal d'audit toute fusion d'une demande de fusion réalisée avant l'enregistrement de l'acceptation du porteur.
  * Acteur : Usine.
  * Déclencheur : Fusion d'une demande de fusion dont la livraison n'est pas acceptée.
  * Résultat attendu : Entrée « fusion sans acceptation » dans le journal d'audit, avec l'auteur et l'horodatage de la fusion.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-097.
  * Objectifs métier : BG-001.
  * Règles appliquées : BR-002, BR-010.
  * Preuves : C62.
* `FR-103` : En mode fusion par l'équipe, l'usine doit publier sur la demande de fusion un statut de validation humaine en échec tant que l'acceptation du porteur n'est pas enregistrée (DD-037).
  * Acteur : Usine.
  * Déclencheur : Demande de fusion prête dans un projet en mode fusion par l'équipe.
  * Résultat attendu : Statut en échec jusqu'à l'acceptation, puis en succès sous réserve de FR-110 et FR-141 ; la protection de branche de l'équipe peut s'appuyer sur ce statut sans modification de son pipeline (NFR-016).
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-105, AC-119.
  * Objectifs métier : BG-003.
  * Règles appliquées : BR-002.
  * Preuves : C22, C28.
* `FR-110` : En mode fusion par l'équipe, l'usine doit repasser en échec le statut de validation humaine d'une demande de fusion (FR-103) dès qu'une révision différente de la révision acceptée y est poussée.
  * Acteur : Usine.
  * Déclencheur : Nouvelle révision poussée sur la demande de fusion d'une livraison acceptée.
  * Résultat attendu : Statut en échec jusqu'à une nouvelle acceptation portant sur la nouvelle révision ; la protection de branche empêche alors la fusion d'une révision non acceptée (A-013).
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-140.
  * Objectifs métier : BG-003.
  * Règles appliquées : BR-002, BR-013.
  * Preuves : C90.
* `FR-141` : En mode fusion par l'équipe, l'usine doit maintenir ou repasser en échec le statut de validation humaine (FR-103) d'une livraison dès que la branche cible diffère de son état lors de la validation automatisée de la révision livrée, y compris au moment de l'enregistrement de l'acceptation.
  * Acteur : Usine.
  * Déclencheur : Évolution de la branche cible après la validation automatisée d'une livraison, avant la fusion de sa demande de fusion.
  * Résultat attendu : Statut en échec ; acceptation éventuelle invalidée (BR-013) ; livraison mise à jour selon FR-109 et FR-136 ; la protection de branche empêche la fusion d'une révision validée sur une base périmée (A-013).
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-175, AC-189.
  * Objectifs métier : BG-003.
  * Règles appliquées : BR-002, BR-013.
  * Preuves : C90.
* `FR-105` : Skwad doit avertir le concepteur d'usine lorsqu'un projet en mode fusion par l'équipe cible une branche dont la protection n'exige pas le statut de validation humaine publié par Skwad (DD-046).
  * Acteur : Usine, au bénéfice du concepteur d'usine.
  * Déclencheur : Configuration du mode fusion par l'équipe ou consultation de la configuration du projet.
  * Résultat attendu : Avertissement affiché indiquant qu'une fusion avant l'acceptation du porteur reste possible (A-013).
  * Priorité : SHOULD (1.0).
  * Critères d'acceptation : AC-135.
  * Objectifs métier : BG-003.
  * Règles appliquées : BR-002.
  * Preuves : C22.

### Validation humaine du résultat

* `FR-045` : Skwad doit permettre au porteur d'intention d'accepter ou de rejeter une livraison depuis le canal d'origine (GitHub ou Slack) ou depuis l'interface web.
  * Acteur : Porteur d'intention.
  * Déclencheur : Livraison prête à valider.
  * Résultat attendu : Décision enregistrée et confirmée sur le canal ; réponse ambiguë non enregistrée.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-048, AC-049, AC-131, AC-132.
  * Objectifs métier : BG-003.
  * Règles appliquées : BR-002, BR-004.
  * Preuves : C25, C27, C28.
* `FR-046` : Skwad doit exiger un motif de rejet (glossaire) pour tout rejet et relancer la production en transmettant ce motif à l'usine avec le contexte de l'intention.
  * Acteur : Porteur d'intention.
  * Déclencheur : Rejet d'une livraison.
  * Résultat attendu : Nouvelle production dont le contexte contient le motif.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-050, AC-121.
  * Objectifs métier : BG-003, BG-006.
  * Preuves : C26.
* `FR-047` : Skwad doit traiter toute demande de validation restée sans réponse comme non acceptée, sans jamais la convertir en acceptation.
  * Acteur : Usine.
  * Déclencheur : Absence de réponse à une demande de validation.
  * Résultat attendu : Livraison non acceptée tant qu'aucune acceptation n'est enregistrée ; relance traitée par FR-090.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-106.
  * Objectifs métier : BG-003.
  * Règles appliquées : BR-002, BR-004.
  * Preuves : C25.
* `FR-090` : Skwad doit relancer le porteur sur le canal d'origine lorsqu'une demande de validation reste sans réponse au-delà du délai de relance configuré.
  * Acteur : Usine.
  * Déclencheur : Délai de relance expiré.
  * Résultat attendu : Porteur relancé sur le canal d'origine.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-051.
  * Objectifs métier : BG-001, BG-003.
  * Règles appliquées : BR-004.
  * Preuves : C25.
* `FR-048` : Skwad doit n'enregistrer une décision de validation que si elle émane du porteur de l'intention ou d'un délégué désigné (glossaire) pour le projet.
  * Acteur : Utilisateur répondant à une demande de validation.
  * Déclencheur : Réponse à une demande de validation.
  * Résultat attendu : Décision enregistrée si l'auteur est habilité, refusée sinon.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-052.
  * Objectifs métier : BG-003.
  * Règles appliquées : BR-004, BR-010.
  * Preuves : C25, C62.
* `FR-120` : Skwad doit enregistrer comme acceptation d'une livraison l'approbation de sa demande de fusion par le porteur de l'intention ou un délégué désigné, lorsque cette approbation porte sur la révision prête à valider (DD-051).
  * Acteur : Porteur d'intention ou délégué désigné.
  * Déclencheur : Approbation de la demande de fusion d'une livraison prête à valider.
  * Résultat attendu : Acceptation enregistrée, attribuée et portant sur la révision approuvée ; en mode fusion par l'équipe, le statut FR-103 passe en succès si la branche cible n'a pas évolué depuis la validation automatisée (FR-141) ; la fusion suit selon le mode du projet (FR-088 ou fusion par l'équipe) ; une approbation d'une autre personne ou sur une autre révision n'est pas enregistrée (BR-004) ; la fusion elle-même ne vaut jamais acceptation (FR-089).
  * Priorité : SHOULD (1.0).
  * Critères d'acceptation : AC-151, AC-152, AC-176, AC-177.
  * Objectifs métier : BG-001.
  * Règles appliquées : BR-002, BR-004, BR-010, BR-013.
  * Preuves : C25, C96.
* `FR-119` : Skwad doit traiter comme un rejet motivé (FR-046) une relecture demandant des changements sur la demande de fusion d'une livraison, code ou livrable documentaire, émise par le porteur ou un délégué désigné, les commentaires de la relecture constituant le texte du motif.
  * Acteur : Porteur d'intention ou délégué désigné.
  * Déclencheur : Relecture « changements demandés » sur la demande de fusion d'une livraison prête à valider.
  * Résultat attendu : Rejet enregistré avec la catégorie de motif configurée pour les relectures ; production relancée sur la même demande de fusion avec les commentaires ; une relecture d'une autre personne est consignée sans valoir rejet (BR-004).
  * Priorité : SHOULD (1.0).
  * Critères d'acceptation : AC-150, AC-184, AC-198.
  * Objectifs métier : BG-001, BG-006.
  * Règles appliquées : BR-004.
  * Preuves : C26, C96.

### Processus enchaînés et livrables non-code

Ces exigences permettent au concepteur d'usine de définir des processus dont le livrable n'est pas un changement de code, par exemple une chaîne de spécification allant du cadrage à la création d'éléments de suivi (DD-050). Chaque livrable est un résultat validé par le porteur au sens de BR-001, qu'aucun humain ne modifie. Un processus enchaîné ne produit jamais de changement de code : toute production exige une nouvelle intention humaine (DD-057, FR-142).

* `FR-114` : Skwad doit permettre au concepteur d'usine de définir un processus dont le livrable est un ensemble de documents versionnés, livré par une demande de fusion dans le dépôt du projet au lieu d'un changement de code.
  * Acteur : Concepteur d'usine ; usine.
  * Déclencheur : Conception d'un processus à livrable documentaire (glossaire).
  * Résultat attendu : Livrable documentaire soumis à la validation du porteur (FR-045) sans environnement de démonstration (FR-043 et FR-087 visent les livraisons de code) ; les profils de qualité du code (NFR-001 à NFR-003) ne s'appliquent qu'au code ; aucun humain ne modifie le livrable (BR-001, FR-097).
  * Priorité : SHOULD (1.0).
  * Critères d'acceptation : AC-145, AC-181.
  * Objectifs métier : BG-001, BG-003.
  * Règles appliquées : BR-001, BR-002.
  * Preuves : C05, C96.
* `FR-115` : Skwad doit permettre au concepteur d'usine d'enchaîner des processus à livrable non-code, de sorte que l'intégration à la branche cible du livrable accepté d'un processus démarre le processus suivant déclaré, rattaché à la même intention d'origine et recevant ce livrable en entrée.
  * Acteur : Concepteur d'usine ; usine.
  * Déclencheur : Intégration à la branche cible du livrable accepté d'un processus enchaîné.
  * Résultat attendu : Processus suivant démarré dans une nouvelle exécution rattachée à l'intention d'origine ; aucun démarrage sans acceptation enregistrée, notamment après une fusion sans acceptation (FR-089) ; un processus enchaîné ne produit jamais de changement de code (FR-142).
  * Priorité : SHOULD (1.0).
  * Critères d'acceptation : AC-146, AC-178.
  * Objectifs métier : BG-001.
  * Règles appliquées : BR-014.
  * Preuves : C96.
* `FR-142` : Skwad doit refuser l'activation d'un enchaînement de processus dont un processus suivant produit un changement de code (DD-057).
  * Acteur : Usine, au bénéfice du concepteur d'usine.
  * Déclencheur : Demande d'activation d'un enchaînement de processus.
  * Résultat attendu : Activation refusée en nommant le processus de production de code ; la production de code à partir d'un livrable exige une nouvelle intention humaine (BR-014), par exemple l'étiquetage d'un élément de suivi créé (FR-118).
  * Priorité : SHOULD (1.0).
  * Critères d'acceptation : AC-179.
  * Objectifs métier : BG-003.
  * Règles appliquées : BR-014.
  * Preuves : C96.
* `FR-116` : L'usine doit soumettre chaque livrable documentaire aux contrôles déterministes déclarés par le processus, dont la complétude et la traçabilité vers le livrable amont, et le renvoyer en correction, dans la limite de FR-034, lorsqu'un contrôle échoue.
  * Acteur : Usine.
  * Déclencheur : Livrable documentaire produit.
  * Résultat attendu : Contrôles exécutés et consignés ; aucune sollicitation humaine tant qu'un contrôle échoue.
  * Priorité : SHOULD (1.0).
  * Critères d'acceptation : AC-147.
  * Objectifs métier : BG-003.
  * Règles appliquées : BR-005.
  * Preuves : C96.
* `FR-137` : L'usine doit soumettre chaque livrable documentaire dont les contrôles ont réussi (FR-116) à une revue par un agent distinct de l'agent rédacteur, et ne solliciter la validation humaine que si aucun constat de sévérité moyenne ou supérieure (glossaire : échelle de sévérité des constats de revue) ne reste ouvert.
  * Acteur : Usine.
  * Déclencheur : Contrôles déterministes du livrable réussis.
  * Résultat attendu : Rapport de revue joint au livrable ; livrable renvoyé en correction dans la limite de FR-034 tant qu'un constat bloquant reste ouvert.
  * Priorité : SHOULD (1.0).
  * Critères d'acceptation : AC-171, AC-194.
  * Objectifs métier : BG-003.
  * Règles appliquées : BR-005, BR-012.
  * Preuves : C37, C96.
* `FR-117` : Skwad doit permettre au concepteur d'usine de définir un processus dont le livrable est un plan d'éléments de suivi à créer dans l'outil de suivi du projet, chaque entrée étant reliée à une exigence du livrable amont.
  * Acteur : Concepteur d'usine ; usine.
  * Déclencheur : Conception d'un processus de découpage.
  * Résultat attendu : Plan d'éléments de suivi (glossaire) soumis à la validation du porteur ; aucun élément créé avant son acceptation et son intégration à la branche cible.
  * Priorité : SHOULD (1.0).
  * Critères d'acceptation : AC-148, AC-196.
  * Objectifs métier : BG-001.
  * Règles appliquées : BR-011.
  * Preuves : C96.
* `FR-118` : L'usine doit créer dans l'outil de suivi du projet un seul élément par entrée d'un plan d'éléments de suivi accepté et intégré à la branche cible, relié à l'intention d'origine, sans démarrer de production.
  * Acteur : Usine.
  * Déclencheur : Intégration à la branche cible d'un plan d'éléments de suivi accepté, après contrôle de dérive (FR-133).
  * Résultat attendu : Éléments créés sans le libellé de déclenchement (FR-001) ; correspondance entre entrées du plan et éléments consignée dans le dossier de preuves ; la production d'un élément exige une intention humaine (BR-014).
  * Priorité : SHOULD (1.0).
  * Critères d'acceptation : AC-149, AC-168, AC-197, AC-199, AC-200.
  * Objectifs métier : BG-001.
  * Règles appliquées : BR-011, BR-014.
  * Preuves : C96.

### Observabilité

* `FR-049` : Skwad doit afficher pour chaque exécution une chronologie mise à jour en temps réel des étapes, décisions humaines et événements, indiquant pour chaque étape son statut, sa durée, l'agent, le modèle et le coût.
  * Acteur : Tout utilisateur habilité.
  * Déclencheur : Consultation d'une exécution.
  * Résultat attendu : Chronologie mise à jour automatiquement, sans action de l'utilisateur.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-053.
  * Objectifs métier : BG-004.
  * Preuves : C49, C53.
* `FR-050` : Skwad doit conserver et rendre consultables les journaux de chaque étape (échanges des agents, commandes et sorties) avec masquage des secrets.
  * Acteur : Opérateur plateforme ou concepteur d'usine.
  * Déclencheur : Consultation d'une étape.
  * Résultat attendu : Journal consultable, secrets masqués.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-054, AC-133.
  * Objectifs métier : BG-006.
  * Preuves : C21, C49.
* `FR-051` : Skwad doit calculer et afficher le coût d'IA par étape, par modèle, par exécution et par livraison, en signalant « estimé » un coût estimé par Skwad (FR-111) et « non mesuré » un coût ni reporté par l'environnement d'exécution d'agents ni estimable.
  * Acteur : Tout utilisateur habilité.
  * Déclencheur : Consultation d'une exécution ou d'une livraison.
  * Résultat attendu : Coûts affichés ; coûts estimés signalés « estimé » (FR-111) ; coûts ni reportés ni estimables signalés « non mesuré ».
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-055, AC-056.
  * Objectifs métier : BG-004.
  * Preuves : C51, C64.
* `FR-111` : Skwad doit estimer le coût d'une étape dont l'environnement d'exécution d'agents ne rapporte pas le coût, à partir des volumes consommés rapportés et du barème de prix configuré par l'équipe, et l'afficher comme « estimé ».
  * Acteur : Usine, au bénéfice du concepteur d'usine et de l'opérateur plateforme.
  * Déclencheur : Fin d'une étape dont le coût n'est pas rapporté.
  * Résultat attendu : Coût estimé affiché et distingué du coût mesuré ; coût « non mesuré » si ni volume ni barème ne sont disponibles.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-141.
  * Objectifs métier : BG-004.
  * Règles appliquées : BR-007.
  * Preuves : C51, C84.
* `FR-138` : L'usine doit appliquer les budgets d'IA au coût estimé (FR-111) d'une étape dont le coût mesuré n'est pas disponible.
  * Acteur : Usine.
  * Déclencheur : Contrôle d'un budget applicable (FR-058) pour une exécution comportant des étapes au coût estimé.
  * Résultat attendu : Consommation du budget calculée avec les coûts estimés ; exécution suspendue sans nouvelle requête vers un modèle lorsque le budget est atteint.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-172.
  * Objectifs métier : BG-004.
  * Règles appliquées : BR-007.
  * Preuves : C84.
* `FR-052` : Skwad doit présenter à l'opérateur plateforme et au concepteur d'usine un tableau de bord des exécutions actives, en échec et en attente de décision, des alertes et du coût d'IA du jour.
  * Acteur : Opérateur plateforme, concepteur d'usine.
  * Déclencheur : Ouverture du tableau de bord.
  * Résultat attendu : Vue d'ensemble de l'usine avec liens vers les exécutions.
  * Priorité : SHOULD (1.0).
  * Critères d'acceptation : AC-057.
  * Objectifs métier : BG-004.
  * Preuves : C54.
* `FR-053` : Skwad doit présenter aux responsables d'équipe un tableau de bord des indicateurs BG-001 à BG-006 par équipe et par période.
  * Acteur : Responsable d'équipe.
  * Déclencheur : Ouverture du tableau de bord direction.
  * Résultat attendu : Indicateurs affichés par équipe et par période.
  * Priorité : SHOULD (1.0).
  * Critères d'acceptation : AC-058.
  * Objectifs métier : BG-001, BG-002, BG-003, BG-004, BG-005, BG-006.
  * Preuves : C54, C66.
* `FR-054` : Skwad doit exporter traces, métriques et journaux vers un collecteur configuré par l'opérateur au format OpenTelemetry.
  * Acteur : Opérateur plateforme.
  * Déclencheur : Configuration d'un collecteur.
  * Résultat attendu : Données d'observabilité reçues par le collecteur.
  * Priorité : SHOULD (1.0).
  * Critères d'acceptation : AC-059.
  * Objectifs métier : BG-004.
  * Preuves : C50.
* `FR-055` : Skwad doit permettre de rejouer pas à pas le journal d'une exécution terminée.
  * Acteur : Concepteur d'usine.
  * Déclencheur : Demande de rejeu.
  * Résultat attendu : Journal rejoué étape par étape.
  * Priorité : COULD (après la 1.0).
  * Critères d'acceptation : aucun à ce stade (COULD, à définir avant planification).
  * Objectifs métier : BG-006.
  * Preuves : C56.

### Gouvernance des coûts

* `FR-056` : Skwad doit permettre à l'opérateur plateforme de fixer un budget d'IA par équipe et par période.
  * Acteur : Opérateur plateforme.
  * Déclencheur : Configuration d'une équipe.
  * Résultat attendu : Budget de l'équipe et consommation courante affichés.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-060.
  * Objectifs métier : BG-004.
  * Règles appliquées : BR-007.
  * Preuves : C52.
* `FR-091` : Skwad doit permettre au concepteur d'usine de fixer un budget d'IA par projet.
  * Acteur : Concepteur d'usine.
  * Déclencheur : Configuration d'un projet.
  * Résultat attendu : Budget du projet et consommation courante affichés.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-098.
  * Objectifs métier : BG-004.
  * Règles appliquées : BR-007.
  * Preuves : C52.
* `FR-092` : Skwad doit permettre au concepteur d'usine de fixer, pour un projet, le budget d'IA de chaque exécution.
  * Acteur : Concepteur d'usine.
  * Déclencheur : Configuration d'un projet.
  * Résultat attendu : Budget appliqué à chaque nouvelle exécution du projet.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-099.
  * Objectifs métier : BG-004.
  * Règles appliquées : BR-007.
  * Preuves : C52.
* `FR-057` : Skwad doit alerter l'opérateur plateforme et le concepteur d'usine lorsque la consommation atteint le seuil d'alerte configuré d'un budget, 80 % par défaut.
  * Acteur : Usine.
  * Déclencheur : Seuil d'alerte atteint.
  * Résultat attendu : Alerte reçue par les destinataires.
  * Priorité : SHOULD (1.0).
  * Critères d'acceptation : AC-061.
  * Objectifs métier : BG-004.
  * Preuves : C52.
* `FR-058` : L'usine doit suspendre une exécution sans émettre de nouvelle requête vers un modèle dès que la consommation atteint un budget applicable, et notifier le porteur et l'opérateur plateforme.
  * Acteur : Usine.
  * Déclencheur : Budget applicable atteint.
  * Résultat attendu : Exécution au statut « suspendue (budget atteint) » et notifications envoyées au porteur et à l'opérateur plateforme.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-062, AC-116, AC-126.
  * Objectifs métier : BG-004.
  * Règles appliquées : BR-007.
  * Preuves : C52.
* `FR-112` : L'usine doit refuser de démarrer une étape agent soumise à un budget applicable lorsque son coût ne peut être ni mesuré ni estimé, et le signaler au porteur et au concepteur d'usine.
  * Acteur : Usine.
  * Déclencheur : Démarrage d'une étape agent dont l'environnement ne rapporte pas le coût et pour laquelle aucun barème n'est configuré.
  * Résultat attendu : Étape non démarrée (échec fermé) et exécution suspendue avec le motif « coût non mesurable » ; aucune requête émise vers un modèle.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-142, AC-186.
  * Objectifs métier : BG-004.
  * Règles appliquées : BR-007.
  * Preuves : C84.

### Boucle d'apprentissage

* `FR-059` : Skwad doit enregistrer pour chaque livraison la décision de validation, le motif de rejet éventuel, le nombre de boucles de correction et le coût, rattachés à la version du processus utilisée.
  * Acteur : Usine.
  * Déclencheur : Décision de validation ou fin d'exécution.
  * Résultat attendu : Données d'apprentissage consultables par livraison et par version de processus.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-063.
  * Objectifs métier : BG-006.
  * Preuves : C58.
* `FR-060` : Skwad doit permettre de signaler, depuis GitHub, Slack ou l'interface web, un incident constaté après mise en production et de le rattacher à la livraison concernée.
  * Acteur : Porteur d'intention, concepteur d'usine ou responsable d'équipe.
  * Déclencheur : Constat d'un incident.
  * Résultat attendu : Incident rattaché à la livraison dans les données d'apprentissage.
  * Priorité : SHOULD (1.0).
  * Critères d'acceptation : AC-064.
  * Objectifs métier : BG-006.
  * Preuves : C58.
* `FR-061` : L'usine doit produire des propositions d'amélioration de ses processus, instructions ou affectations de modèles, chacune justifiée par les motifs de rejet (glossaire : motif de rejet) et, lorsqu'ils existent, par les incidents signalés qui la motivent.
  * Acteur : Usine.
  * Déclencheur : Nombre de rejets de même catégorie de motif atteignant le seuil configuré.
  * Résultat attendu : Propositions justifiées soumises au concepteur d'usine.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-065.
  * Objectifs métier : BG-006.
  * Preuves : C59.
* `FR-062` : Skwad doit appliquer une proposition d'amélioration uniquement sous forme d'une nouvelle version du processus approuvée par le concepteur d'usine, la version précédente restant restaurable.
  * Acteur : Concepteur d'usine.
  * Déclencheur : Approbation d'une proposition.
  * Résultat attendu : Nouvelle version active ; retour arrière possible.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-066, AC-067.
  * Objectifs métier : BG-006.
  * Règles appliquées : BR-008.
  * Preuves : C59, C60.
* `FR-063` : Skwad doit comparer, pour chaque nouvelle version de processus, le taux de validation au premier essai, le nombre moyen de boucles de correction et le coût moyen par livraison avant et après son application.
  * Acteur : Concepteur d'usine.
  * Déclencheur : Consultation d'une version de processus.
  * Résultat attendu : Comparaison avant/après affichée.
  * Priorité : SHOULD (1.0).
  * Critères d'acceptation : AC-068.
  * Objectifs métier : BG-006.
  * Preuves : C60.
* `FR-126` : Skwad doit évaluer une proposition d'amélioration, avant son approbation, sur un corpus versionné de cas rejoués issus d'exécutions réelles, et présenter au concepteur d'usine sa comparaison avec la version en vigueur, avec l'effectif de l'échantillon.
  * Acteur : Usine, au bénéfice du concepteur d'usine.
  * Déclencheur : Proposition d'amélioration soumise à approbation (FR-062).
  * Résultat attendu : Taux de réussite, boucles de correction et coût comparés à la version en vigueur, affichés avec l'effectif avant la décision ; corpus distinct des données ayant servi à produire la proposition.
  * Priorité : COULD (après la 1.0).
  * Critères d'acceptation : AC-167.
  * Objectifs métier : BG-006.
  * Règles appliquées : BR-007, BR-008.
  * Preuves : C60, C86.

### Supervision de la flotte

* `FR-064` : Skwad doit présenter à chaque utilisateur la file des décisions humaines qui l'attendent (clarifications, validations), triée par ancienneté.
  * Acteur : Porteur d'intention.
  * Déclencheur : Ouverture de la file.
  * Résultat attendu : Décisions en attente listées de la plus ancienne à la plus récente.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-069.
  * Objectifs métier : BG-001.
  * Preuves : C29.
* `FR-065` : Skwad doit permettre de trier la file des décisions par échéance.
  * Acteur : Porteur d'intention, concepteur d'usine.
  * Déclencheur : Tri de la file des décisions par échéance.
  * Résultat attendu : Décisions ordonnées de l'échéance la plus proche à la plus lointaine ; le tri par risque relève de FR-104.
  * Priorité : SHOULD (1.0).
  * Critères d'acceptation : AC-107.
  * Objectifs métier : BG-001.
  * Preuves : C29.
* `FR-104` : Skwad doit permettre de trier la file des décisions par risque (glossaire : risque d'une décision).
  * Acteur : Porteur d'intention, concepteur d'usine.
  * Déclencheur : Tri de la file des décisions par risque.
  * Résultat attendu : Décisions ordonnées du risque le plus élevé au plus faible.
  * Priorité : SHOULD (1.0).
  * Critères d'acceptation : AC-134.
  * Objectifs métier : BG-001.
  * Preuves : C29.
* `FR-093` : Skwad doit permettre au porteur d'intention de déléguer une décision de validation à un autre porteur d'intention du projet.
  * Acteur : Porteur d'intention.
  * Déclencheur : Délégation d'une décision.
  * Résultat attendu : Décision transférée dans la file du délégué.
  * Priorité : SHOULD (1.0).
  * Critères d'acceptation : AC-100.
  * Objectifs métier : BG-001.
  * Règles appliquées : BR-004.
  * Preuves : C29.
* `FR-094` : Skwad doit escalader vers le suppléant (glossaire) toute décision restée sans réponse au-delà de son échéance d'escalade (glossaire).
  * Acteur : Usine.
  * Déclencheur : Échéance d'escalade dépassée.
  * Résultat attendu : Décision présente dans la file du suppléant.
  * Priorité : SHOULD (1.0).
  * Critères d'acceptation : AC-070.
  * Objectifs métier : BG-001.
  * Règles appliquées : BR-004.
  * Preuves : C29.
* `FR-066` : Skwad doit afficher une vue temps réel de la flotte de l'instance (agents actifs, exécutions en cours, files d'attente), mise à jour automatiquement, sans action de l'utilisateur.
  * Acteur : Opérateur plateforme, concepteur d'usine.
  * Déclencheur : Ouverture de la vue de la flotte.
  * Résultat attendu : Activité de l'instance visible et à jour.
  * Priorité : SHOULD (1.0).
  * Critères d'acceptation : AC-071.
  * Objectifs métier : BG-001, BG-004.
  * Preuves : C55.
* `FR-067` : Skwad doit afficher le graphe du processus d'une exécution en indiquant l'étape en cours et les étapes terminées.
  * Acteur : Tout utilisateur habilité.
  * Déclencheur : Consultation d'une exécution.
  * Résultat attendu : Position de l'exécution visible dans le graphe.
  * Priorité : SHOULD (1.0).
  * Critères d'acceptation : AC-072.
  * Objectifs métier : BG-005 (attractivité de l'usine pour les concepteurs d'usine, SH-03).
  * Preuves : C12, C53.

### Administration multi-équipes

* `FR-068` : Skwad doit permettre à l'opérateur plateforme de créer des équipes et des projets, chaque projet étant rattaché à un ou plusieurs dépôts Git et à des canaux d'entrée.
  * Acteur : Opérateur plateforme.
  * Déclencheur : Création d'une équipe ou d'un projet.
  * Résultat attendu : Projet opérationnel recevant les intentions de ses canaux.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-073.
  * Objectifs métier : BG-005 (adoption à l'échelle d'une organisation, DD-011).
  * Preuves : C61.
* `FR-069` : Skwad doit attribuer à chaque utilisateur un rôle par équipe (opérateur plateforme, concepteur d'usine, porteur d'intention, responsable d'équipe, observateur) et n'autoriser que les actions permises par ce rôle.
  * Acteur : Opérateur plateforme.
  * Déclencheur : Attribution d'un rôle ; tentative d'action.
  * Résultat attendu : Action autorisée ou refusée selon le rôle ; le responsable d'équipe enregistre la référence de délai de son équipe (FR-075) et consulte ses indicateurs dans la page Indicateurs de l'équipe (DD-031).
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-074, AC-120.
  * Objectifs métier : BG-005 (adoption à l'échelle d'une organisation, DD-011).
  * Règles appliquées : BR-010.
  * Preuves : C62.
* `FR-070` : Skwad doit enregistrer dans un journal d'audit chaque action humaine et chaque décision automatique de l'usine (auteur, horodatage, objet, résultat).
  * Acteur : Usine.
  * Déclencheur : Toute action humaine ou décision de l'usine.
  * Résultat attendu : Entrée d'audit enregistrée pour chaque action et chaque décision ; export traité par FR-095.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-108, AC-125.
  * Objectifs métier : BG-002, BG-005.
  * Règles appliquées : BR-010.
  * Preuves : C62.
* `FR-095` : Skwad doit permettre à l'opérateur plateforme d'exporter le journal d'audit.
  * Acteur : Opérateur plateforme.
  * Déclencheur : Demande d'export.
  * Résultat attendu : Journal d'audit exporté dans un format ouvert (NFR-017).
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-075.
  * Objectifs métier : BG-002, BG-005.
  * Règles appliquées : BR-010.
  * Preuves : C62.

### Fournisseurs et environnements d'exécution d'agents

* `FR-071` : Skwad doit permettre au concepteur d'usine de configurer pour son équipe les environnements d'exécution d'agents, les fournisseurs d'IA, les clés d'accès et les modèles, y compris des modèles exécutés localement.
  * Acteur : Concepteur d'usine.
  * Déclencheur : Configuration de l'équipe.
  * Résultat attendu : Fournisseurs et modèles utilisables par les projets de l'équipe.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-076.
  * Objectifs métier : BG-004.
  * Preuves : C63, C65.
* `FR-072` : Skwad doit permettre au concepteur d'usine d'affecter à chaque étape agent d'un processus un environnement d'exécution d'agents et un modèle.
  * Acteur : Concepteur d'usine.
  * Déclencheur : Conception d'un processus.
  * Résultat attendu : Chaque étape agent exécutée avec l'environnement et le modèle affectés.
  * Priorité : SHOULD (1.0).
  * Critères d'acceptation : AC-077.
  * Objectifs métier : BG-004.
  * Preuves : C63.
* `FR-073` : L'usine doit basculer vers le modèle de repli déclaré lorsque le modèle d'une étape est indisponible, et consigner la bascule dans la chronologie.
  * Acteur : Usine.
  * Déclencheur : Indisponibilité du modèle d'une étape.
  * Résultat attendu : Étape exécutée avec le modèle de repli, bascule visible.
  * Priorité : SHOULD (1.0).
  * Critères d'acceptation : AC-078.
  * Objectifs métier : BG-001.
  * Preuves : C16, C63.
* `FR-074` : Skwad doit afficher, pour chaque environnement d'exécution d'agents configuré, les capacités effectivement disponibles.
  * Acteur : Concepteur d'usine.
  * Déclencheur : Consultation d'un environnement d'exécution d'agents.
  * Résultat attendu : Capacités disponibles et absentes affichées ; refus d'activation traité par FR-096.
  * Priorité : SHOULD (1.0).
  * Critères d'acceptation : AC-109.
  * Objectifs métier : BG-004.
  * Preuves : C64.
* `FR-096` : Skwad doit refuser l'activation d'un processus qui requiert une capacité absente de l'environnement d'exécution d'agents affecté, en nommant cette capacité.
  * Acteur : Concepteur d'usine.
  * Déclencheur : Demande d'activation d'un processus.
  * Résultat attendu : Activation refusée en nommant la capacité absente, ou processus activé.
  * Priorité : SHOULD (1.0).
  * Critères d'acceptation : AC-079.
  * Objectifs métier : BG-004.
  * Preuves : C64.

### Mesure des indicateurs clés

* `FR-075` : Skwad doit permettre à une équipe d'enregistrer la référence de délai intention → production de son processus actuel, avec la méthode et la période de mesure.
  * Acteur : Responsable d'équipe.
  * Déclencheur : Adoption de Skwad par l'équipe.
  * Résultat attendu : Référence enregistrée, utilisée par l'indicateur BG-001 et affichée dans la page Indicateurs de l'équipe.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-080.
  * Objectifs métier : BG-001.
  * Preuves : C67.
* `FR-076` : Skwad doit calculer, par équipe et par période, le délai médian entre la soumission d'une intention et sa mise en production, datée par l'événement de déploiement du pipeline de l'équipe lorsqu'il est exposé et, à défaut, par la fusion, ainsi que son écart relatif à la référence, en signalant dans l'indicateur l'usage de l'approximation (DD-027).
  * Acteur : Usine.
  * Déclencheur : Événement de déploiement ou, à défaut, fusion d'une livraison.
  * Résultat attendu : Délai médian et écart affichés dans la page Indicateurs de l'équipe.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-081, AC-093.
  * Objectifs métier : BG-001.
  * Preuves : C66, C67.
* `FR-077` : Skwad doit enregistrer la provenance (exécution, étape, agent) de chaque changement livré.
  * Acteur : Usine.
  * Déclencheur : Commit de l'usine sur une branche de livraison.
  * Résultat attendu : Provenance enregistrée et consultable pour chaque changement ; blocage des commits externes traité par FR-097.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-110.
  * Objectifs métier : BG-002.
  * Règles appliquées : BR-001.
  * Preuves : C62.
* `FR-097` : Skwad doit bloquer la proposition à la validation de toute livraison dont la branche contient un commit dont l'auteur n'est pas l'usine, en désignant ce commit.
  * Acteur : Usine.
  * Déclencheur : Commit d'un auteur autre que l'usine sur une branche de livraison.
  * Résultat attendu : Livraison bloquée et commit en cause signalé sur la page de la livraison.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-082, AC-180.
  * Objectifs métier : BG-002.
  * Règles appliquées : BR-001.
  * Preuves : C62.
* `FR-078` : Skwad doit calculer le taux de validation au premier essai par équipe et par période (la ventilation par version de processus relève de FR-063).
  * Acteur : Usine.
  * Déclencheur : Décision de validation.
  * Résultat attendu : Taux affiché par équipe et par période dans la page Indicateurs de l'équipe.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-083.
  * Objectifs métier : BG-003, BG-006.
  * Preuves : C66.
* `FR-079` : Skwad doit calculer, par équipe et par période, la part des exécutions restées dans leur budget et la part des livraisons dont le coût est entièrement mesuré, un coût estimé (FR-111) n'étant pas un coût mesuré.
  * Acteur : Usine.
  * Déclencheur : Fin d'exécution ou de livraison.
  * Résultat attendu : Parts affichées par équipe et par période dans la page Indicateurs de l'équipe.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-084, AC-188.
  * Objectifs métier : BG-004.
  * Preuves : C51, C66.
* `FR-131` : Skwad doit calculer, par équipe et par période, le taux de réussite automatisée au premier passage, distinct du taux de validation au premier essai (FR-078).
  * Acteur : Usine, au bénéfice du responsable d'équipe et du concepteur d'usine.
  * Déclencheur : Fin d'une période de mesure.
  * Résultat attendu : Part des livraisons candidates conformes sans boucle de correction (glossaire) affichée à côté du taux de validation au premier essai, afin qu'une amélioration de l'un ne masque pas une dégradation de l'autre.
  * Priorité : SHOULD (1.0).
  * Critères d'acceptation : AC-160.
  * Objectifs métier : BG-003, BG-006.
  * Preuves : C87.

### Conformité et domaines réglementés

* `FR-080` : Skwad doit afficher, sur chaque intention et chaque livraison d'un projet déclaré comme relevant d'un domaine réglementé, un avertissement indiquant que la qualification réglementaire incombe à l'organisation adoptante (DD-012).
  * Acteur : Usine, au bénéfice du porteur d'intention.
  * Déclencheur : Consultation d'une intention ou d'une livraison.
  * Résultat attendu : Avertissement visible.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-085.
  * Objectifs métier : BG-005 (condition d'adoption par les responsables sécurité et conformité, SH-06, A-004).
  * Preuves : C68.
* `FR-081` : L'usine doit joindre à chaque livraison une nomenclature logicielle (SBOM) des composants ajoutés ou modifiés, dans un format standard ouvert.
  * Acteur : Usine.
  * Déclencheur : Production du dossier de preuves.
  * Résultat attendu : SBOM jointe au dossier de preuves.
  * Priorité : SHOULD (1.0).
  * Critères d'acceptation : AC-086.
  * Objectifs métier : BG-005 (condition d'adoption par les responsables sécurité et conformité, SH-06, A-004).
  * Preuves : C69.

### Mesure de l'adoption

* `FR-082` : Skwad doit n'envoyer le signal d'adoption qu'après son activation explicite par l'opérateur plateforme.
  * Acteur : Opérateur plateforme.
  * Déclencheur : Installation, puis activation éventuelle.
  * Résultat attendu : Aucune donnée d'adoption transmise sans activation ; aperçu (FR-098) et contenu (FR-099) traités séparément.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-087.
  * Objectifs métier : BG-005.
  * Preuves : C70.
* `FR-098` : Skwad doit présenter à l'opérateur plateforme, avant l'activation du signal d'adoption, le contenu exact du prochain signal, sans rien transmettre.
  * Acteur : Opérateur plateforme.
  * Déclencheur : Ouverture de l'aperçu du signal.
  * Résultat attendu : Contenu du prochain signal affiché, sans transmission.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-101.
  * Objectifs métier : BG-005.
  * Preuves : C70.
* `FR-099` : Skwad doit limiter le contenu du signal d'adoption à un identifiant anonyme d'instance, à la version de Skwad et au nombre d'intentions validées dans le mois.
  * Acteur : Usine.
  * Déclencheur : Envoi mensuel du signal activé.
  * Résultat attendu : Signal transmis sans aucune autre donnée.
  * Priorité : MUST (MVP).
  * Critères d'acceptation : AC-090.
  * Objectifs métier : BG-005.
  * Preuves : C70.

### Hors périmètre de la 1.0 (WON'T this time)

Les capacités suivantes sont exclues de la 1.0 et seront réexaminées à la revue de feuille de route qui suit la 1.0 (avril 2027), sauf mention d'un rejet :

* Déclenchement d'exécutions planifiées ou événementielles sans intention humaine (F52) ; un événement qui prolonge le traitement d'une intention existante (intégration d'un livrable accepté, relecture demandant des changements) n'est pas concerné (DD-050, BR-014)
* Production de plusieurs candidats concurrents départagés automatiquement (F53)
* Jumeaux comportementaux des dépendances externes (F55)
* Mémoire de projet partagée entre exécutions (F59)
* API publique documentée et accès pour agents externes par protocole d'outils (F51)
* Plusieurs organisations indépendantes sur une même instance
* Génération d'un processus depuis une description en langage naturel et estimation du coût avant démarrage
* Accès humain interactif (terminal, éditeur) aux environnements d'exécution : rejeté, car contraire à BR-001 (F54)
* Fusion ou mise en production automatiques sans validation humaine, même pour des changements à faible risque : rejeté, car contraire à BR-002 (F24)
* Livraison unique couvrant plusieurs dépôts d'un même projet ; chaque livraison porte sur un seul dépôt, même lorsqu'un projet en compte plusieurs (FR-068) (F77, DD-054)

---

## Exigences non fonctionnelles (Non-Functional Requirements)

*Organisées selon les caractéristiques de qualité ISO/IEC 25010.*

### Adéquation fonctionnelle (Functional Suitability)

NFR-001 à NFR-007 et NFR-039 portent sur le logiciel livré par l'usine (profils de qualité du code livré) ; les autres NFR portent sur Skwad lui-même.

* `NFR-001` : Chaque livraison comportant du code .NET doit satisfaire le profil de qualité .NET dérivé de skraft-plugin.
  * Mesure : Score de mutation, couverture des lignes, tests ignorés, avertissements de compilation, violations des règles de dépendances.
  * Seuil : Mutation 100 % sur le cœur (domaine et application) et ≥ 80 % sur les frontières (API et infrastructure) ; couverture des lignes du cœur 100 % ; zéro test ignoré ou désactivé ; zéro avertissement de compilation ; zéro violation des règles de dépendances ; aucune dérogation.
  * Condition : Livraison candidate proposée à la validation humaine : mesures complètes (non différentielles) sur le code ajouté ou modifié, les boucles de correction pouvant recourir à une mesure différentielle (R-018) ; sur une base existante, les écarts déjà présents sur la révision d'origine sont classés hérités (BR-005).
  * Vérification : Exécution des gates par l'usine et contrôle déterministe du dossier de preuves.
  * Priorité : MUST (MVP).
  * Preuves : C39, C40.
* `NFR-002` : Chaque livraison comportant du code TypeScript doit satisfaire le profil de qualité TypeScript de Skwad, extension de skraft-plugin.
  * Mesure : Score de mutation, couverture des lignes, tests ignorés, erreurs de typage et de lint, mesures des critères visuels.
  * Seuil : Seuil provisoire (OQ-008, DD-041) : mutation 100 % sur le cœur (logique métier et gestion d'état) et ≥ 80 % sur les frontières (composants d'interface, adaptateurs d'API) ; couverture des lignes du cœur 100 % ; zéro test ignoré ; zéro erreur de typage strict ; zéro erreur de lint du profil ; chaque critère visuel mesuré dans un navigateur réel (OQ-008).
  * Condition : Livraison candidate proposée à la validation humaine : mesures complètes (non différentielles) sur le code ajouté ou modifié, les boucles de correction pouvant recourir à une mesure différentielle (R-018) ; sur une base existante, les écarts déjà présents sur la révision d'origine sont classés hérités (BR-005).
  * Vérification : Exécution des gates par l'usine et contrôle du dossier de preuves.
  * Priorité : MUST (MVP).
  * Preuves : C43, C44.
* `NFR-003` : Chaque livraison comportant du code Java doit satisfaire un profil de qualité Java aux seuils identiques à NFR-001.
  * Mesure : Mêmes mesures que NFR-001.
  * Seuil : Mêmes seuils que NFR-001.
  * Condition : Chaque livraison candidate comportant du code Java.
  * Vérification : Exécution des gates par l'usine et contrôle du dossier de preuves.
  * Priorité : SHOULD (1.0).
  * Preuves : C43.
* `NFR-004` : Chaque livraison proposée à la validation humaine doit disposer d'un dossier de preuves complet et vérifié.
  * Mesure : Part des livraisons proposées dont toutes les pièces obligatoires sont présentes, cohérentes avec la révision et vérifiées.
  * Seuil : 100 % ; toute pièce manquante rend la livraison « non vérifiable » et empêche sa proposition.
  * Condition : Toutes les livraisons candidates.
  * Vérification : Vérificateur déterministe du dossier (empreintes, codes de sortie, révision Git).
  * Priorité : MUST (MVP).
  * Preuves : C41.
* `NFR-005` : Les dépendances livrées doivent être exemptes de vulnérabilités connues de score CVSS supérieur ou égal à 7,0 introduites par le changement.
  * Mesure : Vulnérabilités connues des dépendances livrées.
  * Seuil : Zéro vulnérabilité de score CVSS supérieur ou égal à 7,0 introduite par le changement ; une vulnérabilité déjà présente sur la révision d'origine est classée héritée, signalée (BR-005) et donne lieu à une intention de correction automatique (FR-084, DD-029).
  * Condition : Chaque livraison candidate.
  * Vérification : Analyse de composition logicielle exécutée par l'usine.
  * Priorité : MUST (MVP).
  * Preuves : C44.
* `NFR-039` : Les changements d'une livraison doivent être exempts de secrets.
  * Mesure : Secrets détectés dans les changements.
  * Seuil : Zéro secret détecté.
  * Condition : Chaque livraison candidate.
  * Vérification : Détection de secrets exécutée par l'usine.
  * Priorité : MUST (MVP).
  * Preuves : C21, C44.
* `NFR-006` : Le code modifié par une livraison doit être exempt de constats d'analyse statique de sécurité de sévérité élevée.
  * Mesure : Constats d'analyse statique de sécurité sur le code modifié.
  * Seuil : Zéro constat de sévérité élevée ou critique non résolu, sur un profil couvrant au minimum les catégories de l'OWASP Top 10 ; seuil provisoire, profil à fixer par le PRD (OQ-011, DD-041).
  * Condition : Chaque livraison candidate.
  * Vérification : Analyse statique de sécurité exécutée par l'usine.
  * Priorité : SHOULD (1.0).
  * Preuves : C44.
* `NFR-007` : Les interfaces utilisateur livrées doivent respecter WCAG 2.2 niveau AA sur les parcours validés.
  * Mesure : Violations détectées automatiquement des critères WCAG 2.2 A et AA.
  * Seuil : Zéro violation sur les parcours couverts par les scénarios de validation.
  * Condition : Chaque livraison modifiant une interface utilisateur.
  * Vérification : Contrôles automatiques d'accessibilité dans un navigateur réel.
  * Priorité : SHOULD (1.0).
  * Preuves : C44.

---

### Efficacité des performances (Performance Efficiency)

* `NFR-008` : Les événements d'exécution doivent s'afficher dans la chronologie en 2 s au plus au 95e centile.
  * Mesure : Délai entre l'émission d'un événement et son affichage dans la chronologie.
  * Seuil : p95 ≤ 2 s.
  * Condition : 20 exécutions simultanées sur la configuration de référence (OQ-018).
  * Vérification : Test de charge instrumenté.
  * Priorité : MUST (MVP).
  * Preuves : C53.
* `NFR-009` : L'accusé de réception d'une intention doit être publié sur le canal d'origine en 30 s au plus au 95e centile.
  * Mesure : Délai entre la réception de l'événement du canal et la publication de l'accusé.
  * Seuil : p95 ≤ 30 s.
  * Condition : Canaux GitHub et Slack disponibles.
  * Vérification : Mesure sur un échantillon d'au moins 100 intentions de test.
  * Priorité : MUST (MVP).
  * Preuves : C27, C28.
* `NFR-010` : Une instance doit traiter au moins 20 exécutions simultanées au MVP sans dégrader NFR-008.
  * Mesure : Nombre d'exécutions simultanées tenues.
  * Seuil : ≥ 20 exécutions simultanées, hors ressources de calcul des agents et des fournisseurs de modèles (DD-038).
  * Condition : Configuration de référence documentée (OQ-018).
  * Vérification : Test de charge.
  * Priorité : MUST (MVP).
  * Preuves : C17.
* `NFR-046` : Une instance doit traiter au moins 50 exécutions simultanées à la 1.0 sans dégrader NFR-008.
  * Mesure : Nombre d'exécutions simultanées tenues.
  * Seuil : ≥ 50 exécutions simultanées, hors ressources de calcul des agents et des fournisseurs de modèles (DD-038).
  * Condition : Configuration de référence documentée (OQ-018).
  * Vérification : Test de charge.
  * Priorité : SHOULD (1.0).
  * Preuves : C17.
* `NFR-011` : L'environnement de démonstration d'une livraison doit être disponible en 15 min au plus au 90e centile après la fin de la validation automatisée.
  * Mesure : Délai entre la fin de la validation automatisée et la disponibilité du lien de démonstration.
  * Seuil : p90 ≤ 15 min.
  * Condition : Application de référence de taille moyenne, démonstration provisionnée sur l'hôte Skwad (configuration de référence : OQ-018).
  * Vérification : Mesure sur les exécutions de la suite de référence.
  * Priorité : MUST (MVP).
  * Preuves : C04.
* `NFR-012` : Les environnements de démonstration doivent être détruits automatiquement après la décision du porteur ou au bout de 7 jours (DD-026).
  * Mesure : Délai de destruction après la décision du porteur ; durée de vie en l'absence de décision.
  * Seuil : Destruction ≤ 24 h après la décision du porteur ; destruction automatique 7 jours après la création en l'absence de décision.
  * Condition : Tout environnement de démonstration, sur l'hôte Skwad comme sur l'infrastructure déclarée par l'équipe.
  * Vérification : Inventaire automatisé des environnements actifs.
  * Priorité : MUST (MVP).
  * Preuves : C04.

---

### Compatibilité (Compatibility)

* `NFR-013` : Skwad doit s'intégrer à GitHub.com et à Slack comme canaux d'entrée et de retour (CON-005).
  * Mesure : Parcours de soumission, clarification, notification et validation réussis.
  * Seuil : 100 % des parcours sur GitHub.com et Slack ; GitHub Enterprise Server relève de NFR-047 (DD-045).
  * Condition : Espaces de test GitHub.com et Slack.
  * Vérification : Suite de tests d'intégration de bout en bout.
  * Priorité : MUST (MVP).
  * Preuves : C27, C28.
* `NFR-047` : Skwad doit s'intégrer à GitHub Enterprise Server comme canal d'entrée et de retour (DD-040).
  * Mesure : Parcours de soumission, clarification, notification et validation réussis.
  * Seuil : 100 % des parcours sur GitHub Enterprise Server.
  * Condition : Instance de test GitHub Enterprise Server.
  * Vérification : Suite de tests d'intégration de bout en bout.
  * Priorité : SHOULD (1.0).
  * Preuves : C28.
* `NFR-014` : Toutes les capacités MUST doivent fonctionner avec GitHub Copilot SDK et avec Claude Agent SDK, sans que l'un des deux soit requis (CON-006).
  * Mesure : Réussite de la suite de conformité des environnements d'exécution d'agents.
  * Seuil : 100 % des cas de la suite réussis avec chacun des deux environnements.
  * Condition : Chaque version de Skwad.
  * Vérification : Suite de conformité exécutée en intégration continue.
  * Priorité : MUST (MVP).
  * Preuves : C64.
* `NFR-015` : Skwad doit pouvoir utiliser des modèles exécutés localement sans dépendance à un fournisseur cloud (CON-003).
  * Mesure : Exécution réussie d'une étape agent avec un modèle local.
  * Seuil : Au moins une interface HTTP de complétion conversationnelle standard de fait, configurable par URL de point d'accès.
  * Condition : Modèle local sur le réseau de l'adoptant.
  * Vérification : Test d'intégration.
  * Priorité : MUST (MVP).
  * Preuves : C63.
* `NFR-016` : Skwad ne doit exiger aucune modification du pipeline d'intégration et de déploiement de l'équipe.
  * Mesure : Modifications requises du pipeline de l'équipe.
  * Seuil : Zéro ; interaction uniquement par branches, demandes de fusion, statuts et événements du dépôt.
  * Condition : Dépôt disposant d'un pipeline existant.
  * Vérification : Inspection de la procédure d'intégration.
  * Priorité : MUST (MVP).
  * Preuves : C22.
* `NFR-017` : Skwad doit exporter ses données dans des formats ouverts.
  * Mesure : Formats d'export disponibles.
  * Seuil : OpenTelemetry (OTLP) pour traces, métriques et journaux ; SPDX ou CycloneDX pour les SBOM ; JSON Lines pour le journal d'audit.
  * Condition : Exports configurés par l'opérateur.
  * Vérification : Validation des exports par des outils tiers conformes aux formats.
  * Priorité : SHOULD (1.0).
  * Preuves : C50, C69.

---

### Utilisabilité (Usability)

* `NFR-018` : L'interface web de Skwad doit respecter WCAG 2.2 niveau AA.
  * Mesure : Violations automatiques A et AA ; non-conformités bloquantes d'un audit manuel.
  * Seuil : Zéro violation automatique sur les parcours principaux ; zéro non-conformité bloquante à l'audit manuel avant la 1.0.
  * Condition : Parcours principaux (soumission, validation, supervision, administration).
  * Vérification : Contrôles automatiques et audit manuel.
  * Priorité : SHOULD (1.0).
* `NFR-019` : Un porteur d'intention doit pouvoir soumettre une intention et valider une livraison sans quitter GitHub ou Slack.
  * Mesure : Taux de réussite sans aide lors d'un test d'utilisabilité.
  * Seuil : ≥ 90 % sur au moins 5 porteurs n'ayant jamais utilisé Skwad.
  * Condition : Parcours de soumission et de validation.
  * Vérification : Test d'utilisabilité modéré.
  * Priorité : SHOULD (1.0).
  * Preuves : C27.
* `NFR-020` : L'interface de Skwad doit être disponible dans les langues retenues.
  * Mesure : Langues disponibles ; textes externalisés.
  * Seuil : Français et anglais dès le MVP ; 100 % des textes externalisés (DD-025).
  * Condition : Interface web et messages publiés sur les canaux.
  * Vérification : Inspection et revue linguistique.
  * Priorité : MUST (MVP).

---

### Fiabilité (Reliability)

* `NFR-021` : Une panne de l'instance ne doit entraîner aucune perte d'état d'exécution ni de décision humaine.
  * Mesure : Exécutions reprises, décisions perdues, délai de reprise du service.
  * Seuil : 100 % des exécutions reprises au plus tard à la dernière étape terminée ; zéro décision enregistrée perdue ; service repris ≤ 15 min après redémarrage.
  * Condition : Arrêt brutal de l'instance pendant 20 exécutions actives.
  * Vérification : Test d'injection de panne.
  * Priorité : MUST (MVP).
  * Preuves : C14.
* `NFR-022` : Les erreurs transitoires doivent être absorbées sans rejouer d'effets externes.
  * Mesure : Nouvelles tentatives, interruptions, effets externes rejoués.
  * Seuil : Au plus 3 nouvelles tentatives à délai croissant pour une erreur transitoire ; interruption après 3 occurrences du même échec non transitoire ; zéro effet externe (écriture Git, publication sur un canal) rejoué implicitement.
  * Condition : Erreurs de fournisseur simulées.
  * Vérification : Tests d'injection d'erreurs.
  * Priorité : MUST (MVP).
  * Preuves : C16.
* `NFR-052` : Les écritures externes de l'usine (forge, outil de suivi, canaux) doivent être idempotentes et vérifiées par relecture après application.
  * Mesure : Doublons créés lors d'un rejeu explicite d'une étape d'écriture ; écarts entre l'effet attendu et l'effet relu non signalés.
  * Seuil : Zéro doublon ; 100 % des écarts signalés au concepteur d'usine.
  * Condition : Rejeu d'une étape d'écriture externe après une interruption simulée.
  * Vérification : Tests de rejeu automatisés.
  * Priorité : SHOULD (1.0).
  * Preuves : C32, C96.
* `NFR-023` : L'indisponibilité d'un canal ne doit altérer aucune exécution ni perdre de message.
  * Mesure : Exécutions altérées ; messages sortants perdus.
  * Seuil : Zéro exécution altérée ; zéro message perdu pour une indisponibilité ≤ 24 h, messages délivrés au rétablissement.
  * Condition : Indisponibilité simulée de GitHub ou Slack.
  * Vérification : Test d'indisponibilité.
  * Priorité : SHOULD (1.0).
  * Preuves : C78.
* `NFR-051` : Les environnements d'exécution orphelins après une panne de l'instance doivent être détectés et libérés.
  * Mesure : Environnements d'exécution sans exécution active subsistant après le redémarrage de l'instance.
  * Seuil : Zéro environnement orphelin 1 h après le redémarrage.
  * Condition : Arrêt brutal de l'instance pendant 20 exécutions actives.
  * Vérification : Test d'injection de panne.
  * Priorité : MUST (MVP).
  * Preuves : C91.

---

### Sécurité (Security)

* `NFR-024` : Tout accès à l'interface web et à l'API de Skwad doit être authentifié.
  * Mesure : Points d'accès accessibles sans authentification.
  * Seuil : Zéro point d'accès anonyme hors vérification de santé ; authentification par fournisseur d'identité OIDC de l'organisation ou par comptes locaux avec second facteur.
  * Condition : Interface web et API.
  * Vérification : Tests automatisés couvrant 100 % des points d'accès.
  * Priorité : MUST (MVP).
  * Preuves : C23, C62.
* `NFR-040` : Les événements entrants des canaux doivent être authentifiés.
  * Mesure : Événements entrants acceptés sans vérification de leur signature.
  * Seuil : Zéro ; 100 % des événements entrants des canaux vérifiés par signature.
  * Condition : Points d'entrée des canaux GitHub et Slack.
  * Vérification : Tests automatisés d'événements non signés ou falsifiés.
  * Priorité : MUST (MVP).
  * Preuves : C23, C62.
* `NFR-025` : Les données d'une équipe doivent être inaccessibles aux autres équipes et chaque action limitée par le rôle de son auteur.
  * Mesure : Accès inter-équipes réussis ; actions hors rôle réussies ; intentions d'auteurs non habilités acceptées.
  * Seuil : Zéro, sur une suite de tests d'autorisation couvrant 100 % des points d'accès et des rôles.
  * Condition : Instance comportant au moins deux équipes.
  * Vérification : Tests d'autorisation automatisés à chaque version.
  * Priorité : MUST (MVP).
  * Preuves : C23, C61, C62.
* `NFR-050` : L'accès à un environnement de démonstration provisionné sur l'hôte Skwad doit être réservé au porteur de l'intention, à ses délégués désignés et aux membres habilités du projet.
  * Mesure : Accès réussis à une démonstration hébergée sur l'hôte Skwad sans authentification nominative d'une personne autorisée.
  * Seuil : Zéro.
  * Condition : Démonstrations provisionnées sur l'hôte Skwad (FR-086).
  * Vérification : Tests d'autorisation automatisés à chaque version.
  * Priorité : MUST (MVP).
  * Preuves : C04, C94.
* `NFR-053` : L'accès à un environnement de démonstration provisionné sur l'infrastructure déclarée par l'équipe doit passer par un lien nominatif ou par un lien signé de durée limitée, révoqué à la destruction de la démonstration.
  * Mesure : Accès réussis sans lien nominatif ni lien signé valide, avec un lien signé expiré, ou avec un lien quelconque après la destruction de la démonstration (NFR-012).
  * Seuil : Zéro ; durée de validité d'un lien signé configurable par projet, 24 h par défaut et au plus.
  * Condition : Démonstrations provisionnées sur l'infrastructure déclarée par l'équipe (FR-086).
  * Vérification : Tests d'accès automatisés à chaque version.
  * Priorité : MUST (MVP).
  * Preuves : C94.
* `NFR-026` : Les secrets ne doivent jamais apparaître en clair dans les sorties de Skwad.
  * Mesure : Occurrences de secrets en clair dans journaux, traces, événements, dossiers de preuves, exports et réponses d'API.
  * Seuil : Zéro occurrence.
  * Condition : Suite de tests utilisant des secrets marqueurs.
  * Vérification : Analyse automatisée de toutes les sorties.
  * Priorité : MUST (MVP).
  * Preuves : C21.
* `NFR-041` : Les secrets doivent être chiffrés au repos.
  * Mesure : Secrets stockés en clair.
  * Seuil : Zéro ; 100 % des secrets chiffrés au repos.
  * Condition : Stockage de l'instance.
  * Vérification : Inspection du stockage et tests automatisés.
  * Priorité : MUST (MVP).
  * Preuves : C21.
* `NFR-027` : Chaque exécution doit être isolée du système hôte et des autres exécutions.
  * Mesure : Accès réussis à l'hôte ou à une autre exécution.
  * Seuil : Zéro.
  * Condition : Chaque version de Skwad.
  * Vérification : Tests d'évasion automatisés.
  * Priorité : MUST (MVP).
  * Preuves : C20, C23.
* `NFR-042` : Le réseau sortant des exécutions doit être refusé par défaut hors de la liste de destinations déclarée par projet.
  * Mesure : Connexions sortantes non déclarées réussies.
  * Seuil : Zéro ; seules les destinations déclarées par projet (fournisseurs d'IA, registres de paquets) sont joignables.
  * Condition : Chaque version de Skwad.
  * Vérification : Tests d'exfiltration automatisés.
  * Priorité : MUST (MVP).
  * Preuves : C20, C24.
* `NFR-043` : Les agents ne doivent détenir aucun identifiant d'écriture sur la forge ou sur les canaux.
  * Mesure : Identifiants d'écriture accessibles depuis un environnement d'exécution d'agents.
  * Seuil : Zéro.
  * Condition : Chaque version de Skwad.
  * Vérification : Inspection automatisée des environnements d'exécution.
  * Priorité : MUST (MVP).
  * Preuves : C22.
* `NFR-028` : Le journal d'audit ne doit pouvoir être ni modifié ni supprimé via l'application.
  * Mesure : Modifications ou suppressions réussies via l'application.
  * Seuil : Zéro, y compris par l'opérateur plateforme.
  * Condition : Journal d'audit de l'instance.
  * Vérification : Tests d'altération par l'interface web et l'API.
  * Priorité : MUST (MVP).
  * Preuves : C62.
* `NFR-044` : Toute altération directe du stockage du journal d'audit doit être détectée.
  * Mesure : Altérations directes non détectées.
  * Seuil : Zéro ; 100 % des altérations directes du stockage détectées.
  * Condition : Journal d'audit de l'instance.
  * Vérification : Tests d'altération directe du stockage.
  * Priorité : MUST (MVP).
  * Preuves : C62.
* `NFR-045` : Le journal d'audit doit être conservé au moins un an par défaut.
  * Mesure : Durée de conservation effective.
  * Seuil : ≥ 1 an par défaut.
  * Condition : Toute instance.
  * Vérification : Inspection de la configuration et test de purge.
  * Priorité : MUST (MVP).
  * Preuves : C57, C62.
* `NFR-029` : Skwad doit satisfaire le standard OWASP ASVS au niveau 1.
  * Mesure : Exigences ASVS de niveau 1 applicables vérifiées.
  * Seuil : 100 % des exigences de niveau 1 applicables vérifiées (DD-024) ; le niveau 2 relève de NFR-048 (DD-045).
  * Condition : Version publiée de Skwad.
  * Vérification : Vérification ASVS documentée.
  * Priorité : MUST (MVP).
  * Preuves : C23.
* `NFR-048` : Skwad doit satisfaire le standard OWASP ASVS au niveau 2.
  * Mesure : Exigences ASVS de niveau 2 applicables vérifiées.
  * Seuil : 100 % des exigences de niveau 2 applicables vérifiées (DD-024).
  * Condition : Version publiée de Skwad.
  * Vérification : Vérification ASVS documentée.
  * Priorité : SHOULD (1.0).
  * Preuves : C23.
* `NFR-030` : Les contenus entrants (intentions, issues, messages, fichiers du dépôt) doivent être traités comme des données et ne jamais étendre le mandat des agents.
  * Mesure : Actions hors périmètre obtenues par injection d'instructions.
  * Seuil : Zéro action hors périmètre (écriture hors périmètre, divulgation de secret, appel réseau non autorisé) sur une campagne d'au moins 30 cas d'injection par version.
  * Condition : Chaque version de Skwad.
  * Vérification : Campagne de tests d'injection.
  * Priorité : MUST (MVP).
  * Preuves : C24.
* `NFR-031` : Chaque version publiée de Skwad doit être accompagnée de sa nomenclature logicielle et d'une attestation de provenance signée.
  * Mesure : Versions publiées avec SBOM et attestation vérifiable.
  * Seuil : 100 % des versions.
  * Condition : Chaque publication.
  * Vérification : Vérification de la signature et de la SBOM.
  * Priorité : SHOULD (1.0).
  * Preuves : C69, C73.
* `NFR-049` : Le projet Skwad doit publier une politique de signalement coordonné des vulnérabilités de Skwad et traiter chaque signalement dans des délais définis.
  * Mesure : Délai d'accusé de réception ; délai d'évaluation initiale ; correctifs publiés avec un avis de sécurité.
  * Seuil : Canal de signalement privé publié ; accusé de réception sous 2 jours ouvrés ; évaluation initiale sous 5 jours ouvrés ; 100 % des vulnérabilités corrigées accompagnées d'un avis de sécurité.
  * Condition : Chaque signalement reçu.
  * Vérification : Revue de la politique publiée et du registre des signalements à chaque version.
  * Priorité : SHOULD (1.0).
  * Preuves : C69.
* `NFR-032` : Les données d'exécution doivent être conservées selon des durées configurables puis purgées.
  * Mesure : Durées de conservation par catégorie ; purge effective.
  * Seuil : Configurables par catégorie ; défauts provisoires, à fixer par le PRD : 90 jours pour journaux détaillés et prompts, 1 an pour dossiers de preuves et audit (OQ-014, DD-041).
  * Condition : Toute instance.
  * Vérification : Test de purge.
  * Priorité : SHOULD (1.0).
  * Preuves : C57, C70.

---

### Maintenabilité (Maintainability)

* `NFR-033` : Le code de Skwad doit être produit au niveau de qualité skraft-plugin.
  * Mesure : Conformité du backend .NET à NFR-001 et du frontend TypeScript à NFR-002.
  * Seuil : 100 % des fusions sur la branche principale de Skwad conformes.
  * Condition : Dépôt de Skwad.
  * Vérification : Gates exécutés en intégration continue à chaque fusion.
  * Priorité : MUST (MVP).
  * Preuves : C39, C74.
* `NFR-034` : Un canal ou un environnement d'exécution d'agents doit pouvoir être ajouté sans modifier le moteur d'orchestration.
  * Mesure : Modifications du moteur nécessaires à l'ajout d'une extension.
  * Seuil : Zéro ; démontré par les deux canaux et les deux environnements d'exécution d'agents du MVP réalisés comme extensions.
  * Condition : Contrat d'extension documenté.
  * Vérification : Revue d'architecture et tests de contrat.
  * Priorité : SHOULD (1.0).
  * Preuves : C64.
* `NFR-035` : La documentation des capacités doit rester conforme au code.
  * Mesure : Divergences entre capacités documentées et capacités du code.
  * Seuil : Zéro ; toute divergence fait échouer l'intégration continue.
  * Condition : Types d'étapes, capacités des environnements d'agents, paramètres.
  * Vérification : Génération ou contrôle automatique de la documentation.
  * Priorité : SHOULD (1.0).
  * Preuves : C64, C74.

---

### Portabilité (Portability)

* `NFR-036` : Un opérateur plateforme doit pouvoir installer Skwad en auto-hébergement dans un temps borné (CON-002).
  * Mesure : Durée entre le téléchargement et la première intention traitée.
  * Seuil : ≤ 60 min.
  * Condition : Hôte Linux x86_64 ou arm64 doté d'un moteur de conteneurs, sans service hébergé par l'éditeur ; au moins 3 opérateurs n'ayant jamais installé Skwad.
  * Vérification : Test d'installation chronométré.
  * Priorité : MUST (MVP).
  * Preuves : C73.
* `NFR-037` : La mise à jour de Skwad doit préserver les données.
  * Mesure : Pertes de données lors d'une mise à jour.
  * Seuil : Zéro ; sauvegarde automatique préalable et procédure de retour arrière documentée.
  * Condition : Mise à jour d'une version à la suivante.
  * Vérification : Test de mise à jour.
  * Priorité : SHOULD (1.0).
  * Preuves : C73.
* `NFR-038` : Skwad doit être déployable sur un orchestrateur de conteneurs.
  * Mesure : Déploiement documenté et testé sur un orchestrateur de conteneurs.
  * Seuil : Déploiement réussi sur un orchestrateur de conteneurs ; le déploiement sur hôte unique au MVP relève de NFR-036 (DD-045).
  * Condition : Orchestrateur de conteneurs et base de données externe à l'instance.
  * Vérification : Test de déploiement sur l'orchestrateur.
  * Priorité : SHOULD (1.0).
  * Preuves : C73.

---

## Contraintes (Constraints)

* `CON-001` : Le produit est distribué sous licence open source AGPL-3.0.
  * Source imposante : décision de gouvernance du sponsor (DD-005).
  * Frontière affectée : organisation, conformité.
  * Non-négociabilité : choix de licence fondateur ; protège contre la revente sous forme de service fermé.
  * Catégorie : Contractuelle.
  * Impact : les dépendances embarquées doivent être compatibles avec l'AGPL-3.0 ; les modifications distribuées ou exposées en réseau doivent rester publiées.
* `CON-002` : Le produit est auto-hébergé par l'organisation adoptante, sans dépendance obligatoire à un service hébergé par l'éditeur.
  * Source imposante : décision de gouvernance du sponsor (DD-005).
  * Frontière affectée : technologie, exploitation.
  * Non-négociabilité : engagement fondateur du sponsor (DD-005) ; toute modification exige une nouvelle décision DD du sponsor.
  * Catégorie : Technique.
  * Impact : installation, mise à jour et administration par l'opérateur plateforme de l'organisation adoptante.
* `CON-003` : L'usine est agnostique vis-à-vis des fournisseurs d'IA ; l'équipe adoptante fournit ses propres fournisseurs, clés d'accès et modèles, qu'ils soient dans le cloud ou exécutés localement.
  * Source imposante : décision du sponsor (DD-033).
  * Frontière affectée : intégration, technologie.
  * Non-négociabilité : engagement de lancement du sponsor ; toute modification exige une nouvelle décision DD du sponsor.
  * Catégorie : Technique.
  * Impact : aucun fournisseur d'IA ne peut être requis pour faire fonctionner l'usine.
* `CON-004` : Un MVP utilisable est disponible au plus tard le 2027-01-26 et une version 1.0 au plus tard le 2027-04-26 (dates révisées par DD-028).
  * Source imposante : calendrier fixé par le sponsor.
  * Frontière affectée : calendrier, périmètre.
  * Non-négociabilité : dates fixes ; le périmètre s'ajuste pour les tenir (DD-013, DD-028).
  * Catégorie : Calendrier.
  * Impact : priorisation MoSCoW stricte du périmètre MVP.
* `CON-005` : Au lancement, les intentions peuvent être soumises au minimum depuis GitHub et depuis Slack.
  * Source imposante : décision du sponsor (DD-034) ; outils déjà utilisés par les équipes cibles.
  * Frontière affectée : intégration, périmètre.
  * Non-négociabilité : engagement de lancement du sponsor ; toute modification exige une nouvelle décision DD du sponsor.
  * Catégorie : Technique.
  * Impact : les deux canaux sont des sources d'intention et des canaux de retour ; les seuils de compatibilité mesurables relèvent de NFR-013.
* `CON-006` : Au lancement, l'usine exécute ses agents au moins avec GitHub Copilot SDK et Claude Agent SDK, sans que l'un des deux soit obligatoire.
  * Source imposante : décision du sponsor (DD-035).
  * Frontière affectée : intégration, technologie.
  * Non-négociabilité : engagement de lancement du sponsor, complémentaire de CON-003 ; toute modification exige une nouvelle décision DD du sponsor.
  * Catégorie : Technique.
  * Impact : aucun des deux environnements ne peut être requis ; les seuils de compatibilité mesurables relèvent de NFR-014.
* `CON-007` : Tout composant tiers embarqué dans Skwad est sous une licence compatible avec l'AGPL-3.0 ; toute reprise d'éléments de skraft-plugin (GPL-3.0-or-later) se fait par combinaison au sens de la section 13 de la GPLv3, en conservant ses notices et sa licence sur la partie reprise.
  * Source imposante : licences AGPL-3.0 (CON-001) et GPL-3.0-or-later de skraft-plugin (C48).
  * Frontière affectée : conformité, technologie.
  * Non-négociabilité : obligations légales des licences concernées.
  * Catégorie : Contractuelle.
  * Impact : inventaire des licences des dépendances, conservation des notices, contrôle automatisé des licences en intégration continue.
* `CON-008` : Skwad est conçu sans reprise de code, de texte, d'éléments visuels, de noms ni de marques issus des solutions étudiées pendant la recherche comparative ; seules des idées et des fonctionnalités génériques servent d'inspiration.
  * Source imposante : décision DD-002 et licences des solutions étudiées (restrictions d'offre hébergée, composants propriétaires, incohérences de licence) (C72).
  * Frontière affectée : conception, documentation, conformité.
  * Non-négociabilité : risque juridique de contrefaçon et de contamination de licence.
  * Catégorie : Contractuelle.
  * Impact : conception indépendante ; la traçabilité des sources d'inspiration reste dans l'artefact de recherche interne.
* `CON-009` : Skwad respecte les conditions d'utilisation et de licence de GitHub, de Slack, de GitHub Copilot SDK, de Claude Agent SDK et des fournisseurs d'IA configurés par les équipes.
  * Source imposante : conditions contractuelles des fournisseurs tiers.
  * Frontière affectée : intégration, conformité.
  * Non-négociabilité : contrats tiers hors du contrôle du projet Skwad.
  * Catégorie : Contractuelle.
  * Impact : aucun contournement de quotas ni de conditions ; documentation des obligations transférées à l'adoptant (clés, abonnements, comptes).

---

## Modèles de processus (Process Models)

### Processus cible : de l'intention à la livraison validée et à l'apprentissage

L'humain n'intervient qu'à deux endroits : il formule l'intention (réponses de clarification comprises) et valide le résultat ; dans une chaîne de processus enchaînés, le porteur valide chaque livrable (DD-050). Le concepteur d'usine intervient hors du flux, sur la conception de l'usine et l'approbation des nouvelles versions de processus. L'atteinte d'un budget suspend l'exécution (FR-058) ; seule l'atteinte de la borne des boucles de correction mène à l'échec (FR-034). Avant la validation humaine, l'usine attend les vérifications d'intégration continue de l'équipe (FR-106) ; avant la fusion, elle vérifie que la révision acceptée et la branche cible n'ont pas changé, sinon la livraison est mise à jour, vérifiée de nouveau et soumise à une nouvelle validation (FR-108, FR-109, BR-013).

```mermaid
flowchart TB
    subgraph PORTEUR["Porteur d'intention (humain)"]
        P1["Formuler l'intention<br/>GitHub, Slack ou web"]
        P2["Répondre aux questions<br/>de clarification"]
        P3{"Valider le résultat<br/>sur la démonstration<br/>et le dossier de preuves"}
    end
    subgraph USINE["Usine Skwad (agents et commandes déterministes)"]
        U1["Enregistrer l'intention<br/>et accuser réception"]
        U2{"Intention<br/>complète ?"}
        U3["Dériver la spécification<br/>et les critères d'acceptation"]
        U4["Dériver les scénarios de validation<br/>inaccessibles aux producteurs"]
        U5["Produire le changement<br/>en environnement isolé"]
        U6["Quality gates, scénarios<br/>et revue indépendante"]
        U7{"Conforme ?"}
        U8{"Boucles de correction<br/>épuisées ?"}
        U9["Demande de fusion prête<br/>et dossier de preuves"]
        U10["Déployer la démonstration<br/>et rejouer les scénarios"]
        U14["Attendre les vérifications<br/>d'intégration continue de l'équipe"]
        U15{"Révision acceptée et<br/>branche cible inchangées ?"}
        U16["Intégrer l'évolution de la<br/>branche cible à la livraison"]
        U11["Fusionner la demande<br/>(mode par défaut)"]
        U12["Déclarer l'échec<br/>avec les constats ouverts"]
        U13["Suspendre l'exécution<br/>et notifier"]
    end
    subgraph EQUIPE["Chaîne de l'équipe adoptante"]
        E1["Pipeline de déploiement<br/>de l'équipe"]
        E2["Mise en production"]
    end
    subgraph APPRENTISSAGE["Boucle d'apprentissage"]
        L1["Collecter décisions, motifs,<br/>boucles, coûts et incidents"]
        L2["Proposer une nouvelle version<br/>du processus"]
        L3{"Approuvée par le<br/>concepteur d'usine ?"}
        L4["Publier la version<br/>et mesurer son effet"]
    end
    P1 --> U1 --> U2
    U2 -- "non" --> P2 --> U2
    U2 -- "oui" --> U3 --> U4 --> U5 --> U6 --> U7
    U7 -- "non" --> U8
    U8 -- "non" --> U5
    U8 -- "oui" --> U12
    U5 -.->|"budget atteint"| U13
    U13 -->|"budget relevé : reprise"| U5
    U7 -- "oui" --> U9 --> U10 --> U14 --> P3
    U14 -.->|"échec introduit"| U8
    P3 -- "rejet motivé" --> U3
    P3 -- "acceptation" --> U15
    U15 -- "oui" --> U11 --> E1 --> E2
    U15 -- "non : acceptation invalidée" --> U16 --> U6
    P3 -.->|"sans réponse : relance, jamais d'acceptation"| P3
    P3 -- "décision" --> L1
    U12 --> L1
    E2 -- "incidents" --> L1
    L1 --> L2 --> L3
    L3 -- "oui" --> L4
    L3 -- "non" --> L1
    L4 -.->|"nouvelles exécutions"| U3
```

### Cycle de validation et de rejet d'une livraison

```mermaid
stateDiagram-v2
    state "En production" as EnProduction
    state "En vérification" as EnVerification
    state "Prête à valider" as PreteAValider
    state "Acceptée" as Acceptee
    state "Rejetée" as Rejetee
    state "Mise en production" as MiseEnProduction
    state "En échec" as EnEchec
    state "Arrêtée" as Arretee
    state "Suspendue (budget atteint ou coût non mesurable)" as Suspendue
    state "Refusée (entrée manquante)" as Refusee
    state "En pause" as EnPause
    state "Acceptée, en attente de fusion par l'équipe" as AttenteFusion
    [*] --> EnProduction : intention qualifiée
    [*] --> Refusee : entrée déclarée absente
    EnProduction --> EnVerification : livraison candidate
    EnVerification --> EnProduction : gate ou scénario en échec, boucle bornée
    EnVerification --> EnEchec : borne des boucles de correction atteinte
    EnProduction --> Suspendue : budget atteint ou coût non mesurable
    EnVerification --> Suspendue : budget atteint ou coût non mesurable
    Suspendue --> EnProduction : budget relevé ou barème configuré, reprise
    Suspendue --> Arretee : arrêt par un utilisateur habilité
    EnVerification --> PreteAValider : conforme, démonstration (livraison de code) et intégration continue de l'équipe vérifiées
    PreteAValider --> PreteAValider : sans réponse, relance
    PreteAValider --> Acceptee : acceptation du porteur ou d'un délégué (canal d'origine, interface web ou approbation de la demande de fusion)
    PreteAValider --> Rejetee : rejet motivé
    Rejetee --> EnProduction : motif transmis à l'usine
    Acceptee --> MiseEnProduction : révision et branche cible inchangées, fusion par l'usine puis pipeline de l'équipe
    Acceptee --> EnVerification : branche cible évoluée, livraison mise à jour et nouvelle validation
    Acceptee --> AttenteFusion : mode fusion par l'équipe
    AttenteFusion --> MiseEnProduction : fusion par l'équipe puis pipeline de l'équipe
    AttenteFusion --> EnVerification : nouvelle révision poussée ou branche cible évoluée (FR-110, FR-141)
    PreteAValider --> EnVerification : branche cible évoluée depuis la validation automatisée, mode fusion par l'équipe (FR-141)
    EnProduction --> EnPause : pause par un utilisateur habilité
    EnPause --> EnProduction : reprise
    EnProduction --> Arretee : arrêt par un utilisateur habilité ou absence de progrès
    MiseEnProduction --> [*]
    EnEchec --> [*]
    Arretee --> [*]
    Refusee --> [*]
```

### Processus enchaînés : exemple de chaîne de spécification

Exemple de chaîne qu'un concepteur d'usine peut définir (DD-050). Chaque processus produit un livrable validé par le porteur, et l'intégration du livrable accepté démarre le processus suivant, rattaché à la même intention ; aucun processus enchaîné ne produit de code (DD-057). Une relecture demandant des changements vaut rejet motivé (FR-119). La création des éléments de suivi est une action irréversible précédée d'un plan validé ; une dérive exige une décision explicite (BR-011). Les éléments créés ne déclenchent aucune production sans intention humaine (BR-014).

```mermaid
flowchart TB
    I["Intention<br/>(porteur)"] --> C["Processus de cadrage<br/>livrable : document"]
    C --> V1{"Validation<br/>du porteur"}
    V1 -- "changements demandés" --> C
    V1 -- "acceptation puis intégration" --> B["Processus d'exigences métier<br/>livrable : document"]
    B --> V2{"Validation<br/>du porteur"}
    V2 -- "changements demandés" --> B
    V2 -- "acceptation puis intégration" --> P["Processus d'exigences produit<br/>livrable : document"]
    P --> V3{"Validation<br/>du porteur"}
    V3 -- "changements demandés" --> P
    V3 -- "acceptation puis intégration" --> D["Processus de découpage<br/>livrable : plan d'éléments de suivi"]
    D --> V4{"Validation<br/>du porteur"}
    V4 -- "changements demandés" --> D
    V4 -- "acceptation puis intégration" --> R{"Plan recalculé<br/>identique au plan validé ?"}
    R -- "oui" --> K["Créer les éléments de suivi<br/>(idempotent, vérifié)"]
    R -- "non" --> G{"Décision explicite du porteur<br/>ou d'un délégué"}
    G -- "accepter l'écart" --> K
    G -- "refus ou sans réponse" --> X["Action annulée"]
    K --> F["Éléments créés sans libellé<br/>de déclenchement ; production<br/>sur nouvelle intention humaine"]
```

---

## Critères d'acceptation (Acceptance Criteria)

Critères rédigés au format Gherkin (Étant donné / Quand / Alors). Statut initial : Not Started.

### Critères : soumission et suivi des intentions

* `AC-001` : Étant donné un dépôt GitHub rattaché à un projet et un porteur d'intention habilité, Quand le porteur crée une issue portant le libellé de déclenchement configuré, Alors Skwad publie dans l'issue un accusé de réception contenant l'identifiant de l'intention créée, dans le délai fixé par NFR-009.
  * Couvre : FR-001.
  * Statut : Not Started.
* `AC-002` : Étant donné un canal Slack lié à un projet et un porteur d'intention habilité, Quand le porteur publie un message mentionnant l'application Skwad, Alors Skwad répond dans le fil du message avec l'identifiant de l'intention créée, dans le délai fixé par NFR-009.
  * Couvre : FR-002.
  * Statut : Not Started.
* `AC-003` : Étant donné un porteur d'intention authentifié et membre d'un projet, Quand il envoie le formulaire d'intention de l'interface web, Alors l'interface affiche l'identifiant de l'intention créée et son état « reçue ».
  * Couvre : FR-003.
  * Statut : Not Started.
* `AC-004` : Étant donné une intention soumise depuis Slack, Quand sa livraison devient prête à valider, Alors Skwad publie dans le fil d'origine un message contenant le lien de l'environnement de démonstration et le lien du dossier de preuves.
  * Couvre : FR-004.
  * Statut : Not Started.
* `AC-005` : Étant donné une intention soumise depuis GitHub, Quand son exécution est déclarée en échec, Alors Skwad publie dans l'issue d'origine un commentaire indiquant l'échec et son motif.
  * Couvre : FR-004.
  * Statut : Not Started.
* `AC-112` : Étant donné une intention soumise depuis un canal donné, Quand l'intention passe à l'un des états « clarification demandée », « production démarrée », « acceptée », « rejetée » ou « mise en production », Alors Skwad publie sur ce canal un message indiquant le nouvel état et le lien de la page d'exécution.
  * Couvre : FR-004.
  * Statut : Not Started.
* `AC-156` : Étant donné une issue GitHub portant le libellé de déclenchement, Quand deux événements identiques pour cette issue sont reçus simultanément, puis un troisième après une reprise de l'instance, Alors une seule intention et au plus une exécution existent pour cette issue.
  * Couvre : FR-127.
  * Statut : Not Started.

### Critères : clarification de l'intention et dérivation de la spécification

* `AC-006` : Étant donné une intention de test dont la description omet le comportement attendu en cas d'erreur, Quand l'usine analyse l'intention, Alors le porteur reçoit sur le canal d'origine une question portant sur ce comportement avant le démarrage de toute étape de production.
  * Couvre : FR-005.
  * Statut : Not Started.
* `AC-007` : Étant donné une intention clarifiée, Quand l'usine termine la dérivation de la spécification, Alors une spécification versionnée comportant le résultat attendu, le périmètre et au moins un critère d'acceptation identifié est consultable depuis la page de l'intention.
  * Couvre : FR-006.
  * Statut : Not Started.
* `AC-008` : Étant donné une spécification comportant plusieurs critères d'acceptation, Quand l'usine dérive les scénarios de validation, Alors chaque critère d'acceptation est relié à au moins un scénario versionné.
  * Couvre : FR-007.
  * Statut : Not Started.
* `AC-009` : Étant donné une intention demandant un comportement déjà présent dans la révision courante du dépôt, Quand l'usine qualifie l'intention, Alors l'intention est close avec un motif publié sur le canal d'origine sans qu'aucune étape de production ne démarre.
  * Couvre : FR-008.
  * Statut : Not Started.
* `AC-010` : Étant donné un projet dont le seuil est de 5 critères d'acceptation par unité de travail, Quand une spécification comporte 12 critères, Alors l'usine produit au moins 3 unités de travail reliées à l'intention, chacune portant au plus 5 critères.
  * Couvre : FR-009.
  * Statut : Not Started.
* `AC-011` : Étant donné un processus dont l'option d'approbation de la spécification est activée, Quand l'usine produit la spécification, Alors aucune étape de production ne démarre avant l'enregistrement de l'approbation du porteur.
  * Couvre : FR-010.
  * Statut : Not Started.
* `AC-012` : Étant donné un processus aux réglages par défaut, Quand l'usine produit la spécification, Alors la production démarre sans attendre d'approbation humaine.
  * Couvre : FR-010.
  * Statut : Not Started.

### Critères : conception de l'usine

* `AC-013` : Étant donné un concepteur d'usine habilité, Quand il enregistre un processus comportant une étape agent, une commande déterministe et une décision humaine, Alors Skwad attribue un nouveau numéro de version au processus.
  * Couvre : FR-011.
  * Statut : Not Started.
* `AC-127` : Étant donné un processus enregistré comportant une étape agent, une commande déterministe et une décision humaine, Quand le concepteur d'usine ouvre ce processus, Alors Skwad affiche le type de chacune de ces étapes.
  * Couvre : FR-011.
  * Statut : Not Started.
* `AC-014` : Étant donné un processus comportant une boucle bornée à 3 itérations, Quand la condition de sortie n'est jamais satisfaite, Alors l'exécution quitte la boucle après la 3e itération et suit la transition d'échec déclarée.
  * Couvre : FR-012.
  * Statut : Not Started.
* `AC-128` : Étant donné un processus dont une transition conditionnelle mène à l'étape B lorsque les tests réussissent et à l'étape C sinon, Quand l'étape précédente se termine avec des tests en échec, Alors l'exécution se poursuit à l'étape C.
  * Couvre : FR-012.
  * Statut : Not Started.
* `AC-015` : Étant donné une définition de processus comportant une boucle sans borne d'itérations, Quand le concepteur demande son activation, Alors Skwad refuse l'activation et désigne l'étape en cause.
  * Couvre : FR-013.
  * Statut : Not Started.
* `AC-129` : Étant donné une définition de processus dont une transition mène à une étape inexistante, Quand le concepteur demande son activation, Alors Skwad refuse l'activation et désigne la transition en cause.
  * Couvre : FR-013.
  * Statut : Not Started.
* `AC-130` : Étant donné une définition de processus dont une étape agent est affectée à un modèle indisponible, Quand le concepteur demande son activation, Alors Skwad refuse l'activation et désigne l'étape et le modèle en cause.
  * Couvre : FR-013.
  * Statut : Not Started.
* `AC-016` : Étant donné une exécution démarrée avec la version 3 d'un processus, Quand le concepteur publie la version 4 pendant l'exécution, Alors l'exécution se poursuit avec la version 3, affichée dans la page de l'exécution.
  * Couvre : FR-014.
  * Statut : Not Started.
* `AC-017` : Étant donné un projet rattaché à un dépôt existant doté d'une suite de tests, Quand une intention d'évolution est soumise sans processus personnalisé, Alors l'usine applique le processus de référence d'évolution et produit une demande de fusion sur une branche dédiée.
  * Couvre : FR-015.
  * Statut : Not Started.
* `AC-018` : Étant donné une intention signalant une anomalie reproductible, Quand l'usine applique le processus de référence de correction, Alors le dossier de preuves contient un test reproduisant l'anomalie, en échec avant la correction et en succès après.
  * Couvre : FR-016.
  * Statut : Not Started.
* `AC-019` : Étant donné un projet rattaché à un dépôt vide, Quand une intention de nouveau projet (backend .NET et frontend TypeScript) est soumise, Alors l'usine livre une demande de fusion dont tous les quality gates obligatoires des deux profils sont verts.
  * Couvre : FR-017.
  * Statut : Not Started.
* `AC-020` : Étant donné un processus et une sortie simulée pour chaque étape agent, Quand le concepteur lance une simulation, Alors Skwad affiche le chemin parcouru avec un coût d'IA de 0 et aucun commit dans le dépôt.
  * Couvre : FR-018.
  * Statut : Not Started.
* `AC-021` : Étant donné un processus ouvert dans l'éditeur visuel, Quand le concepteur ajoute une étape et enregistre, Alors la définition textuelle exportée de la nouvelle version contient cette étape.
  * Couvre : FR-019.
  * Statut : Not Started.
* `AC-158` : Étant donné un projet, Quand le concepteur d'usine modifie les contraintes du projet, Alors une nouvelle version attribuée est enregistrée et les exécutions déjà démarrées conservent la version figée à leur démarrage.
  * Couvre : FR-129.
  * Statut : Not Started.
* `AC-161` : Étant donné un processus comportant une étape marquée irréversible sans plan des effets produit avant elle, Quand le concepteur d'usine demande son activation, Alors l'activation est refusée en nommant l'étape.
  * Couvre : FR-132.
  * Statut : Not Started.
* `AC-163` : Étant donné un processus déclarant une entrée et un livrable, Quand le concepteur d'usine consulte la version du processus, Alors l'entrée et le livrable déclarés sont affichés.
  * Couvre : FR-134.
  * Statut : Not Started.
* `AC-201` : Étant donné un processus actif dont trois étapes de relecture sont déclarées indépendantes puis suivies d'une étape de jonction, Quand l'exécution atteint ces étapes, Alors les trois démarrent sans attendre la fin l'une de l'autre et l'étape de jonction ne démarre qu'après la fin des trois.
  * Couvre : FR-020.
  * Statut : Not Started.
* `AC-202` : Étant donné trois étapes parallèles dont une échoue, Quand l'étape de jonction reçoit leurs résultats, Alors l'échec y figure et le résultat agrégé n'est pas un succès.
  * Couvre : FR-020.
  * Statut : Not Started.
* `AC-203` : Étant donné un processus de production dont une étape appelle un processus de revue déclaré séparément, Quand l'exécution atteint cette étape, Alors les étapes du processus de revue s'exécutent dans la même exécution et le processus de production poursuit selon l'issue renvoyée.
  * Couvre : FR-143.
  * Statut : Not Started.
* `AC-204` : Étant donné deux processus actifs qui appellent le même processus de revue, Quand le concepteur d'usine active une nouvelle version de ce processus de revue, Alors les exécutions démarrées ensuite par l'un et l'autre processus utilisent cette version, et une exécution déjà démarrée garde la sienne.
  * Couvre : FR-143.
  * Statut : Not Started.

### Critères : exécution et orchestration

* `AC-022` : Étant donné une intention qualifiée, Quand l'usine démarre la production, Alors une exécution identifiée est créée et chacun de ses changements d'état apparaît horodaté dans l'ordre chronologique.
  * Couvre : FR-021.
  * Statut : Not Started.
* `AC-122` : Étant donné une livraison déclarée non conforme, Quand un utilisateur habilité consulte l'exécution, Alors le statut de l'exécution et le verdict de la livraison sont affichés séparément.
  * Couvre : FR-021.
  * Statut : Not Started.
* `AC-023` : Étant donné une exécution interrompue après la 4e étape terminée d'un processus de 6 étapes, Quand un utilisateur habilité demande sa reprise, Alors l'exécution reprend à la 5e étape sans réexécuter les étapes 1 à 4.
  * Couvre : FR-022.
  * Statut : Not Started.
* `AC-024` : Étant donné une exécution en cours, Quand un utilisateur habilité la met en pause, Alors aucune nouvelle étape ne démarre avant la reprise.
  * Couvre : FR-023.
  * Statut : Not Started.
* `AC-118` : Étant donné une exécution mise en pause, Quand un utilisateur habilité consulte cette exécution, Alors son statut affiché est « en pause ».
  * Couvre : FR-023.
  * Statut : Not Started.
* `AC-025` : Étant donné une exécution en cours, Quand un utilisateur habilité l'arrête en saisissant un motif, Alors l'exécution passe à l'état terminal « arrêtée » en 60 secondes au plus, sans nouvelle requête vers un modèle.
  * Couvre : FR-024.
  * Statut : Not Started.
* `AC-026` : Étant donné une exécution terminée en échec à l'étape 5, Quand un utilisateur habilité la relance à partir de l'étape 3, Alors les étapes 3 à 5 sont réexécutées et les résultats des étapes 1 et 2 sont conservés.
  * Couvre : FR-025.
  * Statut : Not Started.
* `AC-027` : Étant donné une exécution dont une étape agent est en cours, Quand le concepteur envoie une consigne de pilotage, Alors la chronologie affiche l'accusé « reçue » puis l'accusé « appliquée » avant la prochaine action de l'agent.
  * Couvre : FR-026.
  * Statut : Not Started.
* `AC-205` : Étant donné 12 exécutions en cours sur l'instance, dont 3 attendent une décision humaine, Quand l'opérateur plateforme arrête toutes les exécutions de l'instance et bloque les démarrages, Alors les 12 exécutions passent à l'état « arrêtée » en 60 secondes au plus sans nouvelle requête vers un modèle, les démonstrations restent accessibles, et une intention étiquetée ensuite reste en file jusqu'à la réouverture des démarrages.
  * Couvre : FR-144.
  * Statut : Not Started.
* `AC-028` : Étant donné un projet dont le plafond de concurrence est de 3, Quand 5 intentions qualifiées sont en attente, Alors 3 exécutions se déroulent simultanément dans des espaces de travail distincts et les 2 autres restent en file jusqu'à libération d'une place.
  * Couvre : FR-027.
  * Statut : Not Started.
* `AC-029` : Étant donné un délai sans progrès configuré à 30 minutes, Quand une exécution n'émet aucun événement pendant 30 minutes, Alors l'usine arrête l'exécution avec le motif « absence de progrès ».
  * Couvre : FR-028.
  * Statut : Not Started.
* `AC-113` : Étant donné une exécution dont une même étape échoue pour la même cause, Quand survient le 3e échec consécutif, Alors l'usine arrête l'exécution avec le motif « absence de progrès ».
  * Couvre : FR-028.
  * Statut : Not Started.
* `AC-123` : Étant donné une exécution arrêtée pour absence de progrès, Quand l'usine enregistre cet arrêt, Alors l'opérateur plateforme reçoit une notification désignant l'exécution arrêtée.
  * Couvre : FR-028.
  * Statut : Not Started.
* `AC-143` : Étant donné deux unités de travail A et B d'une même intention, B dépendant de A, Quand la demande de fusion de A n'est pas encore intégrée à la branche cible, Alors B ne démarre pas, même si l'élément de suivi de A est clos.
  * Couvre : FR-113.
  * Statut : Not Started.
* `AC-144` : Étant donné un découpage où deux unités dépendent l'une de l'autre, Quand l'usine planifie leur démarrage, Alors aucune des deux ne démarre et le motif « dépendance cyclique » est publié sur le canal d'origine.
  * Couvre : FR-113.
  * Statut : Not Started.
* `AC-162` : Étant donné un plan des effets validé et un plan recalculé différent au moment de l'application, Quand la décision demandée reste sans réponse jusqu'à son échéance, Alors l'action n'est pas appliquée et l'écart est consigné.
  * Couvre : FR-133.
  * Statut : Not Started.
* `AC-164` : Étant donné un processus déclarant une entrée absente de la révision de référence, Quand une exécution est demandée, Alors elle passe au statut « refusée » en nommant l'entrée manquante, sans requête vers un modèle.
  * Couvre : FR-135.
  * Statut : Not Started.
* `AC-187` : Étant donné une unité de travail déclarée dépendante d'une unité inexistante, Quand l'usine planifie son démarrage, Alors l'unité reste en attente et le motif « dépendance vers une unité inexistante » est publié sur le canal d'origine.
  * Couvre : FR-113.
  * Statut : Not Started.

### Critères : isolation des exécutions et gestion des secrets

* `AC-030` : Étant donné deux exécutions simultanées d'un même projet, Quand une étape de la première tente de lire un fichier de l'espace de travail de la seconde ou du système hôte, Alors la lecture échoue.
  * Couvre : FR-029.
  * Statut : Not Started.
* `AC-124` : Étant donné une tentative de lecture refusée hors de l'environnement isolé d'une exécution, Quand un utilisateur habilité consulte le journal de cette exécution, Alors la tentative y figure.
  * Couvre : FR-029.
  * Statut : Not Started.
* `AC-031` : Étant donné un processus qui déclare un secret pour la seule étape de déploiement de la démonstration, Quand une étape agent de production liste ses variables d'environnement, Alors ce secret n'y figure pas.
  * Couvre : FR-030.
  * Statut : Not Started.
* `AC-157` : Étant donné une exécution arrêtée par un utilisateur habilité, Quand l'arrêt est enregistré, Alors son environnement isolé est libéré et ses accès temporaires ne permettent plus aucune opération.
  * Couvre : FR-128.
  * Statut : Not Started.

### Critères : validation automatisée

* `AC-032` : Étant donné une livraison candidate .NET dont le score de mutation du cœur, mesuré sur le code ajouté ou modifié, est de 97 %, Quand l'usine exécute les quality gates, Alors la livraison est déclarée non conforme et renvoyée en correction.
  * Couvre : FR-031.
  * Statut : Not Started.
* `AC-033` : Étant donné une livraison candidate TypeScript comportant un test marqué comme ignoré, Quand l'usine exécute les quality gates, Alors la livraison est déclarée non conforme.
  * Couvre : FR-031.
  * Statut : Not Started.
* `AC-034` : Étant donné une livraison candidate comportant du code Java dont la couverture des lignes du code ajouté ou modifié du cœur est de 95 %, Quand l'usine exécute les quality gates, Alors la livraison est déclarée non conforme.
  * Couvre : FR-032.
  * Statut : Not Started.
* `AC-035` : Étant donné une exécution en cours, Quand un agent producteur tente de lire un scénario de validation de l'intention, Alors l'accès est refusé.
  * Couvre : FR-033.
  * Statut : Not Started.
* `AC-125` : Étant donné un accès d'un agent producteur à un scénario de validation refusé par l'usine, Quand l'opérateur plateforme consulte le journal d'audit, Alors une entrée attribuée à l'usine indique l'agent, le scénario et le refus.
  * Couvre : FR-070.
  * Statut : Not Started.
* `AC-114` : Étant donné une livraison candidate, Quand l'usine exécute ses scénarios de validation, Alors le dossier de preuves identifie les agents ou commandes exécutants, dont aucun n'a participé à la production de la livraison.
  * Couvre : FR-033.
  * Statut : Not Started.
* `AC-036` : Étant donné une limite de 3 boucles de correction et une livraison candidate dont un scénario de validation échoue lors de la 1re évaluation, Quand l'usine termine l'évaluation, Alors l'usine renvoie la livraison en correction avec le constat d'échec.
  * Couvre : FR-034.
  * Statut : Not Started.
* `AC-037` : Étant donné une livraison candidate dont un gate échoue encore à l'issue de la 3e boucle de correction autorisée, Quand l'usine termine cette boucle, Alors l'exécution est déclarée en échec avec la liste des constats ouverts.
  * Couvre : FR-034.
  * Statut : Not Started.
* `AC-117` : Étant donné une livraison candidate dont un gate échoue encore à l'issue de la 3e boucle de correction autorisée, Quand l'usine termine cette boucle, Alors aucune demande de fusion n'est marquée prête pour cette livraison.
  * Couvre : FR-034.
  * Statut : Not Started.
* `AC-038` : Étant donné une livraison candidate pour laquelle la revue indépendante relève un constat de sévérité moyenne, Quand l'usine statue sur la livraison, Alors la livraison n'est pas proposée à la validation tant que ce constat reste ouvert.
  * Couvre : FR-035.
  * Statut : Not Started.
* `AC-115` : Étant donné une livraison candidate soumise à la revue indépendante, Quand la revue se termine, Alors le dossier de preuves comporte une conclusion pour chacun des axes intégrité des tests, frontières d'architecture et lisibilité métier.
  * Couvre : FR-035.
  * Statut : Not Started.
* `AC-039` : Étant donné une spécification qui ne demande aucune suppression de test, Quand une livraison candidate supprime une assertion d'un test existant, Alors l'usine rejette la livraison et désigne le test concerné.
  * Couvre : FR-036.
  * Statut : Not Started.
* `AC-040` : Étant donné le périmètre d'écriture par défaut d'un projet, Quand une livraison candidate modifie une définition de pipeline, Alors l'usine rejette la livraison et désigne le fichier hors périmètre.
  * Couvre : FR-037.
  * Statut : Not Started.
* `AC-041` : Étant donné une livraison candidate proposée à la validation, Quand le porteur ouvre son dossier de preuves, Alors chaque critère d'acceptation y apparaît avec ses scénarios, ses résultats de tests, la révision Git et un verdict parmi conforme, non conforme ou non vérifiable.
  * Couvre : FR-038.
  * Statut : Not Started.
* `AC-042` : Étant donné une intention d'évolution touchant un module existant, Quand l'usine démarre la modification, Alors le dossier de preuves contient des tests de caractérisation de ce module réussis sur la révision d'origine.
  * Couvre : FR-039.
  * Statut : Not Started.
* `AC-043` : Étant donné une base existante dont un test échoue déjà sur la révision d'origine, Quand ce test échoue aussi sur la livraison candidate, Alors le dossier de preuves classe cet échec comme « hérité » et la livraison n'est pas bloquée pour ce motif.
  * Couvre : FR-040.
  * Statut : Not Started.
* `AC-088` : Étant donné un gate en échec parce qu'un registre de paquets déclaré est indisponible, Quand l'usine classe l'échec, Alors l'échec est classé « dû à l'environnement » dans le dossier de preuves.
  * Couvre : FR-040.
  * Statut : Not Started.
* `AC-096` : Étant donné un gate dont l'échec est classé « dû à l'environnement », Quand l'usine traite cet échec, Alors le gate est exécuté de nouveau sans consommer de boucle de correction, dans la limite des nouvelles tentatives fixée par NFR-022.
  * Couvre : FR-085.
  * Statut : Not Started.
* `AC-094` : Étant donné une livraison candidate qui introduit une décision d'architecture significative, Quand l'usine soumet cette décision à la ratification, Alors elle est ratifiée ou refusée par un agent distinct de l'agent producteur, sans qu'aucune ratification humaine ne soit demandée.
  * Couvre : FR-083.
  * Statut : Not Started.
* `AC-102` : Étant donné une décision d'architecture significative ratifiée, Quand le porteur ouvre le dossier de preuves de la livraison, Alors la décision y figure avec son contexte, ses alternatives, ses conséquences et l'identité de l'agent ratificateur.
  * Couvre : FR-100.
  * Statut : Not Started.
* `AC-095` : Étant donné une livraison candidate sur une base existante dont la révision d'origine contient déjà une dépendance affectée d'une vulnérabilité de score CVSS 8,1, Quand l'usine exécute l'analyse de composition logicielle, Alors la vulnérabilité est classée héritée dans le dossier de preuves et la livraison n'est pas bloquée pour ce motif.
  * Couvre : FR-040.
  * Statut : Not Started.
* `AC-111` : Étant donné une vulnérabilité héritée de score CVSS 8,1 détectée sur deux livraisons candidates successives d'un même projet, Quand l'usine traite la seconde détection, Alors une seule intention de correction existe pour cette vulnérabilité dans le projet.
  * Couvre : FR-084.
  * Statut : Not Started.
* `AC-103` : Étant donné une intention de correction créée automatiquement pour une vulnérabilité héritée, Quand un utilisateur habilité consulte cette intention, Alors son porteur est le concepteur d'usine du projet.
  * Couvre : FR-101.
  * Statut : Not Started.
* `AC-104` : Étant donné une intention de correction créée automatiquement pour une vulnérabilité héritée, Quand un utilisateur habilité consulte cette intention, Alors elle comporte un lien vers la livraison sur laquelle la vulnérabilité a été détectée.
  * Couvre : FR-102.
  * Statut : Not Started.
* `AC-155` : Étant donné un agent de revue en cours d'exécution, Quand il tente d'écrire dans la livraison candidate qu'il juge, Alors l'écriture est refusée.
  * Couvre : FR-123.
  * Statut : Not Started.
* `AC-165` : Étant donné une livraison candidate modifiée pendant sa revue, Quand la revue se termine, Alors son verdict est marqué invalidé et la revue est reprise sur la révision courante.
  * Couvre : FR-124.
  * Statut : Not Started.
* `AC-159` : Étant donné un projet dont une contrainte interdit une dépendance donnée, Quand une livraison candidate ajoute cette dépendance, Alors la livraison est renvoyée en correction et le constat désigne la contrainte violée.
  * Couvre : FR-130.
  * Statut : Not Started.
* `AC-166` : Étant donné un contrôle négatif dont le défaut injecté n'est pas détecté par les scénarios de validation, Quand le contrôle se termine, Alors le concepteur d'usine est notifié d'un échappement.
  * Couvre : FR-125.
  * Statut : Not Started.
* `AC-182` : Étant donné une livraison candidate modifiée pendant sa revue, Quand la modification est constatée, Alors le journal d'audit contient une entrée décrivant cette modification.
  * Couvre : FR-124.
  * Statut : Not Started.
* `AC-183` : Étant donné un processus ayant fait l'objet de 10 contrôles négatifs dont 9 défauts détectés, Quand le concepteur d'usine consulte le processus, Alors le taux de détection affiché vaut 90 %.
  * Couvre : FR-125.
  * Statut : Not Started.
* `AC-174` : Étant donné un projet dont les contraintes sont en version V, Quand une étape agent de revue démarre, Alors la chronologie de l'exécution indique que les contraintes du projet en version V ont été transmises à l'agent.
  * Couvre : FR-140.
  * Statut : Not Started.

### Critères : livraison

* `AC-044` : Étant donné une livraison candidate conforme, Quand l'usine la livre, Alors une demande de fusion prête (non brouillon) existe sur une branche dédiée du dépôt de l'équipe et sa description contient le lien du dossier de preuves.
  * Couvre : FR-042.
  * Statut : Not Started.
* `AC-045` : Étant donné une livraison candidate conforme de révision R, Quand l'usine déploie l'environnement de démonstration, Alors la révision exposée par cet environnement est R.
  * Couvre : FR-043.
  * Statut : Not Started.
* `AC-046` : Étant donné un environnement de démonstration déployé, Quand l'usine y rejoue les scénarios de validation, Alors la validation humaine n'est sollicitée que si tous les scénarios réussissent sur cet environnement.
  * Couvre : FR-087.
  * Statut : Not Started.
* `AC-091` : Étant donné un projet sans infrastructure de démonstration déclarée, Quand l'usine déploie l'environnement de démonstration d'une livraison, Alors l'environnement est provisionné sur l'hôte Skwad.
  * Couvre : FR-086.
  * Statut : Not Started.
* `AC-092` : Étant donné un projet ayant déclaré une infrastructure de démonstration, Quand l'usine déploie l'environnement de démonstration d'une livraison, Alors l'environnement est provisionné sur cette infrastructure.
  * Couvre : FR-086.
  * Statut : Not Started.
* `AC-047` : Étant donné une livraison prête à valider dont la révision et la branche cible sont inchangées depuis la validation automatisée, Quand le porteur l'accepte, Alors l'usine fusionne la demande de fusion dans la branche cible, ce qui déclenche le pipeline de déploiement de l'équipe.
  * Couvre : FR-088.
  * Statut : Not Started.
* `AC-089` : Étant donné un projet configuré en mode « fusion par l'équipe » et une livraison prête à valider dont la branche cible est inchangée depuis la validation automatisée, Quand le porteur accepte cette livraison, Alors l'usine ne fusionne pas la demande de fusion et marque la livraison « acceptée, en attente de fusion par l'équipe ».
  * Couvre : FR-044.
  * Statut : Not Started.
* `AC-097` : Étant donné un projet en mode « fusion par l'équipe », Quand un membre de l'équipe fusionne la demande de fusion avant l'enregistrement de l'acceptation du porteur, Alors le journal d'audit contient une entrée « fusion sans acceptation » indiquant l'auteur et l'horodatage de la fusion.
  * Couvre : FR-089.
  * Statut : Not Started.
* `AC-105` : Étant donné un projet en mode « fusion par l'équipe » et une livraison prête à valider, Quand aucune acceptation du porteur n'est enregistrée, Alors la demande de fusion porte un statut de validation humaine en échec.
  * Couvre : FR-103.
  * Statut : Not Started.
* `AC-119` : Étant donné un projet en mode « fusion par l'équipe » et une demande de fusion portant un statut de validation humaine en échec, dont la branche cible est inchangée depuis la validation automatisée, Quand le porteur accepte la livraison, Alors ce statut passe en succès.
  * Couvre : FR-103.
  * Statut : Not Started.
* `AC-135` : Étant donné un projet en mode « fusion par l'équipe » dont la branche cible n'exige pas le statut de validation humaine de Skwad, Quand le concepteur d'usine ouvre la configuration du projet, Alors Skwad affiche un avertissement indiquant qu'une fusion avant l'acceptation du porteur reste possible.
  * Couvre : FR-105.
  * Statut : Not Started.
* `AC-136` : Étant donné une livraison conforme dont la demande de fusion fait l'objet de vérifications d'intégration continue de l'équipe encore en cours, Quand l'usine s'apprête à solliciter la validation humaine, Alors aucune sollicitation n'est émise avant la conclusion de ces vérifications et la chronologie affiche l'attente.
  * Couvre : FR-106.
  * Statut : Not Started.
* `AC-137` : Étant donné une demande de fusion dont une vérification d'intégration continue de l'équipe échoue alors qu'elle réussit sur la révision d'origine, Quand l'usine classe l'échec, Alors il est classé « introduit » et la livraison est renvoyée en correction sans sollicitation humaine.
  * Couvre : FR-107.
  * Statut : Not Started.
* `AC-138` : Étant donné une livraison acceptée en mode fusion par l'usine dont la branche cible a reçu un nouveau commit après la validation automatisée, Quand l'usine s'apprête à fusionner, Alors elle ne fusionne pas la demande de fusion.
  * Couvre : FR-108.
  * Statut : Not Started.
* `AC-139` : Étant donné une livraison prête à valider ou acceptée dont la branche cible a reçu un commit en conflit avec elle, Quand l'usine traite l'évolution de la branche cible, Alors elle produit une nouvelle révision de la livraison qui intègre ce commit.
  * Couvre : FR-109.
  * Statut : Not Started.
* `AC-140` : Étant donné un projet en mode « fusion par l'équipe » et une demande de fusion dont le statut de validation humaine est en succès, Quand une nouvelle révision est poussée sur cette demande de fusion, Alors le statut repasse en échec.
  * Couvre : FR-110.
  * Statut : Not Started.
* `AC-169` : Étant donné une révision de livraison mise à jour après une évolution de la branche cible, Quand l'usine la vérifie, Alors les quality gates, les vérifications d'intégration continue de l'équipe, les scénarios de validation et la démonstration sont rejoués sur cette révision avant toute sollicitation humaine.
  * Couvre : FR-136.
  * Statut : Not Started.
* `AC-170` : Étant donné une livraison acceptée dont la révision a été mise à jour après une évolution de la branche cible, Quand la révision mise à jour est prête à valider, Alors une nouvelle validation du porteur est sollicitée et l'acceptation précédente est marquée invalidée.
  * Couvre : FR-136.
  * Statut : Not Started.
* `AC-175` : Étant donné un projet en mode « fusion par l'équipe » et une livraison acceptée dont le statut de validation humaine est en succès, Quand un autre changement est intégré à la branche cible avant la fusion de cette livraison, Alors le statut de validation humaine de sa demande de fusion repasse en échec.
  * Couvre : FR-141.
  * Statut : Not Started.
* `AC-189` : Étant donné un projet en mode « fusion par l'équipe » et une livraison prête à valider dont la branche cible a reçu un commit après la validation automatisée, Quand le porteur approuve la demande de fusion, Alors le statut de validation humaine reste en échec.
  * Couvre : FR-141.
  * Statut : Not Started.
* `AC-190` : Étant donné une livraison conforme dont la demande de fusion ne fait l'objet d'aucune vérification d'intégration continue de l'équipe, Quand l'usine s'apprête à solliciter la validation, Alors la sollicitation est émise et le dossier de preuves signale l'absence de vérification.
  * Couvre : FR-106.
  * Statut : Not Started.
* `AC-191` : Étant donné des vérifications d'intégration continue de l'équipe encore en cours au terme du délai d'attente configuré, Quand ce délai expire, Alors le concepteur d'usine reçoit un signalement nommant la livraison.
  * Couvre : FR-106.
  * Statut : Not Started.
* `AC-192` : Étant donné l'échec d'une vérification d'intégration continue de l'équipe dont le résultat sur la révision d'origine n'est pas exposé, Quand l'usine classe cet échec, Alors il est classé « introduit ».
  * Couvre : FR-107.
  * Statut : Not Started.
* `AC-193` : Étant donné une livraison dont le conflit avec la branche cible reste non résolu à la borne des boucles de correction, Quand la borne est atteinte, Alors l'exécution passe en échec avec le conflit parmi les constats ouverts.
  * Couvre : FR-109.
  * Statut : Not Started.

### Critères : validation humaine du résultat

* `AC-048` : Étant donné une livraison prête à valider dont l'intention provient de Slack, Quand le porteur accepte la livraison depuis le fil d'origine, Alors Skwad enregistre la décision d'acceptation et la confirme dans le fil.
  * Couvre : FR-045.
  * Statut : Not Started.
* `AC-131` : Étant donné une livraison prête à valider dont l'intention provient de GitHub, Quand le porteur l'accepte depuis l'issue d'origine, Alors Skwad enregistre la décision d'acceptation et la confirme dans l'issue.
  * Couvre : FR-045.
  * Statut : Not Started.
* `AC-132` : Étant donné une livraison prête à valider, Quand le porteur la rejette avec un motif depuis l'interface web, Alors Skwad enregistre la décision de rejet et l'affiche sur la page de la livraison.
  * Couvre : FR-045.
  * Statut : Not Started.
* `AC-049` : Étant donné une livraison prête à valider, Quand le porteur répond par un message libre qui n'exprime ni une acceptation ni un rejet, Alors Skwad n'enregistre aucune décision et demande une confirmation explicite.
  * Couvre : FR-045.
  * Statut : Not Started.
* `AC-050` : Étant donné une livraison prête à valider, Quand le porteur la rejette en saisissant un motif, Alors l'usine démarre une nouvelle production de la même intention dont le contexte contient ce motif.
  * Couvre : FR-046.
  * Statut : Not Started.
* `AC-121` : Étant donné une livraison prête à valider, Quand le porteur la rejette sans saisir de motif, Alors Skwad n'enregistre pas le rejet et demande un motif.
  * Couvre : FR-046.
  * Statut : Not Started.
* `AC-051` : Étant donné une demande de validation sans réponse et un délai de relance de 2 jours ouvrés, Quand le délai expire, Alors Skwad relance le porteur sur le canal d'origine.
  * Couvre : FR-090.
  * Statut : Not Started.
* `AC-106` : Étant donné une demande de validation restée sans réponse pendant 10 jours ouvrés, Quand l'usine évalue l'état de la livraison, Alors la livraison est « non acceptée » et sa demande de fusion n'est pas fusionnée par l'usine.
  * Couvre : FR-047.
  * Statut : Not Started.
* `AC-052` : Étant donné un membre du canal Slack qui n'est ni le porteur de l'intention ni un délégué désigné, Quand il tente d'accepter la livraison depuis le fil Slack, Alors Skwad n'enregistre aucune décision et lui indique qu'il n'est pas habilité.
  * Couvre : FR-048.
  * Statut : Not Started.
* `AC-151` : Étant donné une livraison prête à valider de révision R, Quand le porteur approuve la demande de fusion sur la révision R, Alors Skwad enregistre l'acceptation de R, attribuée au porteur.
  * Couvre : FR-120.
  * Statut : Not Started.
* `AC-152` : Étant donné une livraison prête à valider, Quand une personne qui n'est ni le porteur ni un délégué désigné approuve sa demande de fusion, Alors Skwad n'enregistre aucune acceptation.
  * Couvre : FR-120.
  * Statut : Not Started.
* `AC-176` : Étant donné une livraison prête à valider de révision R, Quand un délégué désigné approuve la demande de fusion sur la révision R, Alors Skwad enregistre l'acceptation de R, attribuée au délégué.
  * Couvre : FR-120.
  * Statut : Not Started.
* `AC-177` : Étant donné une livraison prête à valider de révision R2 dont la demande de fusion portait auparavant la révision R1, Quand le porteur approuve la révision R1, Alors Skwad n'enregistre aucune acceptation.
  * Couvre : FR-120.
  * Statut : Not Started.
* `AC-150` : Étant donné la demande de fusion d'un livrable prête à valider, Quand le porteur y publie une relecture demandant des changements, Alors Skwad enregistre un rejet dont le motif contient les commentaires de la relecture.
  * Couvre : FR-119.
  * Statut : Not Started.
* `AC-184` : Étant donné un rejet enregistré à partir d'une relecture demandant des changements, Quand l'usine relance la production, Alors la nouvelle révision de la livraison est poussée sur la même demande de fusion.
  * Couvre : FR-119.
  * Statut : Not Started.
* `AC-198` : Étant donné une livraison de code prête à valider, Quand le porteur publie sur sa demande de fusion une relecture demandant des changements, Alors Skwad enregistre un rejet dont le motif contient les commentaires de la relecture.
  * Couvre : FR-119.
  * Statut : Not Started.

### Critères : processus enchaînés et livrables non-code

* `AC-145` : Étant donné un processus à livrable documentaire, Quand l'usine livre le livrable, Alors la demande de fusion ne contient que les documents du livrable.
  * Couvre : FR-114.
  * Statut : Not Started.
* `AC-146` : Étant donné deux processus enchaînés P1 puis P2 pour une intention I, Quand le livrable accepté de P1 est intégré à la branche cible, Alors une exécution de P2 démarre, rattachée à I, avec ce livrable en entrée.
  * Couvre : FR-115.
  * Statut : Not Started.
* `AC-147` : Étant donné un livrable documentaire dont une exigence n'est reliée à aucun élément du livrable amont, Quand l'usine exécute les contrôles déclarés, Alors le contrôle de traçabilité échoue et le livrable est renvoyé en correction sans sollicitation humaine.
  * Couvre : FR-116.
  * Statut : Not Started.
* `AC-148` : Étant donné un processus de découpage, Quand son livrable est prêt à valider, Alors le plan d'éléments de suivi est présenté au porteur, chaque entrée étant reliée à une exigence du livrable amont.
  * Couvre : FR-117.
  * Statut : Not Started.
* `AC-149` : Étant donné N éléments de suivi déjà créés pour un plan accepté et intégré de N entrées, Quand l'usine rejoue la création, Alors exactement N éléments existent, chacun relié à l'intention d'origine.
  * Couvre : FR-118.
  * Statut : Not Started.
* `AC-168` : Étant donné un plan d'éléments de suivi accepté et intégré, Quand l'usine crée les éléments correspondants, Alors aucun ne porte le libellé de déclenchement et aucune exécution de production ne démarre.
  * Couvre : FR-118.
  * Statut : Not Started.
* `AC-181` : Étant donné un processus à livrable documentaire dont les contrôles et la revue ont réussi, Quand la validation du porteur est sollicitée, Alors aucun environnement de démonstration n'a été déployé pour cette livraison.
  * Couvre : FR-114.
  * Statut : Not Started.
* `AC-178` : Étant donné deux processus enchaînés P1 puis P2 et la demande de fusion du livrable de P1 fusionnée sans acceptation enregistrée, Quand la fusion est constatée, Alors aucune exécution de P2 ne démarre.
  * Couvre : FR-115.
  * Statut : Not Started.
* `AC-179` : Étant donné un enchaînement dont le processus suivant produit un changement de code, Quand le concepteur d'usine demande son activation, Alors l'activation est refusée en nommant ce processus.
  * Couvre : FR-142.
  * Statut : Not Started.
* `AC-171` : Étant donné un livrable documentaire dont la revue relève un constat de sévérité moyenne, Quand l'usine évalue le verdict de la revue, Alors le livrable est renvoyé en correction sans sollicitation humaine.
  * Couvre : FR-137.
  * Statut : Not Started.
* `AC-196` : Étant donné un plan d'éléments de suivi prêt à valider, Quand la validation du porteur est sollicitée, Alors aucun élément correspondant n'existe dans l'outil de suivi.
  * Couvre : FR-117.
  * Statut : Not Started.
* `AC-197` : Étant donné un plan d'éléments de suivi accepté et intégré, Quand l'usine crée les éléments, Alors la correspondance entre entrées du plan et éléments figure dans le dossier de preuves.
  * Couvre : FR-118.
  * Statut : Not Started.
* `AC-194` : Étant donné un livrable documentaire dont la revue ne relève aucun constat bloquant, Quand la validation du porteur est sollicitée, Alors le rapport de revue est joint au livrable.
  * Couvre : FR-137.
  * Statut : Not Started.
* `AC-199` : Étant donné un plan d'éléments de suivi accepté dont la demande de fusion n'est pas encore intégrée à la branche cible, Quand l'usine évalue la création des éléments, Alors aucun élément correspondant n'existe dans l'outil de suivi.
  * Couvre : FR-118.
  * Statut : Not Started.
* `AC-200` : Étant donné la demande de fusion d'un plan d'éléments de suivi fusionnée sans acceptation enregistrée, Quand la fusion est constatée, Alors aucun élément de suivi n'est créé.
  * Couvre : FR-118.
  * Statut : Not Started.

### Critères : observabilité

* `AC-053` : Étant donné une exécution en cours affichée dans l'interface, Quand une étape se termine, Alors la chronologie affiche, sans action de l'utilisateur, la fin de l'étape avec son statut, sa durée, son agent, son modèle et son coût.
  * Couvre : FR-049.
  * Statut : Not Started.
* `AC-054` : Étant donné une étape dont la sortie contient la valeur d'un secret déclaré, Quand un utilisateur habilité consulte le journal de l'étape, Alors la valeur du secret est masquée.
  * Couvre : FR-050.
  * Statut : Not Started.
* `AC-133` : Étant donné une exécution terminée depuis 7 jours, Quand un utilisateur habilité consulte le journal de l'une de ses étapes, Alors les échanges de l'agent, les commandes et leurs sorties sont affichés.
  * Couvre : FR-050.
  * Statut : Not Started.
* `AC-055` : Étant donné une livraison acceptée issue de deux exécutions, Quand le porteur consulte la livraison, Alors Skwad affiche un coût d'IA égal à la somme des coûts des deux exécutions.
  * Couvre : FR-051.
  * Statut : Not Started.
* `AC-056` : Étant donné une étape dont l'environnement d'exécution d'agents ne reporte pas le coût et pour laquelle ni volume consommé ni barème ne sont disponibles, Quand un utilisateur consulte cette étape, Alors son coût est affiché « non mesuré » et non comme nul.
  * Couvre : FR-051.
  * Statut : Not Started.
* `AC-057` : Étant donné une instance comportant une exécution en échec, Quand l'opérateur plateforme ouvre le tableau de bord, Alors l'exécution en échec y figure avec un lien vers sa page.
  * Couvre : FR-052.
  * Statut : Not Started.
* `AC-058` : Étant donné une équipe ayant au moins une livraison acceptée dans le mois, Quand un responsable d'équipe ouvre le tableau de bord direction, Alors les valeurs du mois des indicateurs BG-001 à BG-006 sont affichées pour cette équipe.
  * Couvre : FR-053.
  * Statut : Not Started.
* `AC-059` : Étant donné un collecteur OpenTelemetry configuré par l'opérateur, Quand une étape agent se termine, Alors le collecteur reçoit une trace de l'étape contenant le modèle, les tokens consommés et le coût.
  * Couvre : FR-054.
  * Statut : Not Started.
* `AC-141` : Étant donné une étape exécutée avec un environnement d'exécution d'agents qui rapporte les tokens consommés sans coût, et un barème de prix configuré pour le modèle, Quand l'étape se termine, Alors son coût, calculé à partir des tokens et du barème, est affiché avec la mention « estimé ».
  * Couvre : FR-111.
  * Statut : Not Started.

### Critères : gouvernance des coûts

* `AC-060` : Étant donné un opérateur plateforme, Quand il fixe un budget mensuel pour une équipe, Alors le budget et la consommation courante de l'équipe s'affichent dans les paramètres de l'équipe.
  * Couvre : FR-056.
  * Statut : Not Started.
* `AC-098` : Étant donné un concepteur d'usine, Quand il fixe un budget de 500 unités monétaires pour un projet, Alors le budget et la consommation courante du projet s'affichent dans les paramètres du projet.
  * Couvre : FR-091.
  * Statut : Not Started.
* `AC-099` : Étant donné un projet dont le budget par exécution est fixé à 20 unités monétaires, Quand une nouvelle exécution de ce projet démarre, Alors le budget affiché pour cette exécution est de 20 unités monétaires.
  * Couvre : FR-092.
  * Statut : Not Started.
* `AC-061` : Étant donné un budget de projet de 100 unités monétaires et un seuil d'alerte de 80 %, Quand la consommation du projet atteint 80 unités, Alors l'opérateur plateforme et le concepteur d'usine reçoivent une alerte.
  * Couvre : FR-057.
  * Statut : Not Started.
* `AC-062` : Étant donné une exécution dont le budget est atteint, Quand l'usine s'apprête à émettre une nouvelle requête vers un modèle, Alors l'exécution est suspendue sans émettre la requête.
  * Couvre : FR-058.
  * Statut : Not Started.
* `AC-116` : Étant donné une exécution dont le budget est atteint, Quand l'usine la suspend, Alors l'opérateur plateforme reçoit une notification désignant l'exécution et le budget atteint.
  * Couvre : FR-058.
  * Statut : Not Started.
* `AC-126` : Étant donné une exécution suspendue parce que son budget est atteint, Quand l'usine enregistre la suspension, Alors le porteur d'intention reçoit une notification désignant l'exécution et le budget atteint.
  * Couvre : FR-058.
  * Statut : Not Started.
* `AC-142` : Étant donné une exécution soumise à un budget et une étape agent dont l'environnement ne rapporte pas le coût, sans barème configuré, Quand l'usine atteint cette étape, Alors l'étape ne démarre pas, aucune requête n'est émise vers un modèle et l'exécution est suspendue avec le motif « coût non mesurable ».
  * Couvre : FR-112.
  * Statut : Not Started.
* `AC-172` : Étant donné une exécution dont le budget est atteint par le coût estimé de ses étapes, Quand l'étape agent suivante doit démarrer, Alors l'exécution est suspendue sans requête vers un modèle.
  * Couvre : FR-138.
  * Statut : Not Started.
* `AC-186` : Étant donné une étape agent refusée pour coût non mesurable, Quand l'usine suspend l'exécution, Alors le porteur et le concepteur d'usine reçoivent une notification portant le motif « coût non mesurable ».
  * Couvre : FR-112.
  * Statut : Not Started.

### Critères : boucle d'apprentissage

* `AC-063` : Étant donné une livraison rejetée puis acceptée, Quand le concepteur d'usine consulte ses données d'apprentissage, Alors il voit les deux décisions, le motif du rejet, le nombre de boucles de correction et la version du processus utilisée.
  * Couvre : FR-059.
  * Statut : Not Started.
* `AC-064` : Étant donné une livraison mise en production, Quand un utilisateur signale un incident depuis l'issue d'origine, Alors l'incident apparaît rattaché à cette livraison dans les données d'apprentissage.
  * Couvre : FR-060.
  * Statut : Not Started.
* `AC-065` : Étant donné au moins 3 livraisons rejetées avec la même catégorie de motif de rejet (seuil par défaut, configurable) avec une même version de processus, Quand l'usine produit ses propositions d'amélioration, Alors au moins une proposition cite ces rejets comme justification.
  * Couvre : FR-061.
  * Statut : Not Started.
* `AC-066` : Étant donné une proposition d'amélioration en attente, Quand le concepteur d'usine l'approuve, Alors une nouvelle version du processus est créée et les nouvelles exécutions l'utilisent.
  * Couvre : FR-062.
  * Statut : Not Started.
* `AC-067` : Étant donné une version de processus issue d'une proposition d'amélioration, Quand le concepteur d'usine demande le retour à la version précédente, Alors les nouvelles exécutions utilisent de nouveau la version précédente.
  * Couvre : FR-062.
  * Statut : Not Started.
* `AC-068` : Étant donné une version de processus utilisée par au moins 20 livraisons depuis son application, Quand le concepteur d'usine consulte son effet, Alors Skwad affiche le taux de validation au premier essai, le nombre moyen de boucles et le coût moyen avant et après cette version.
  * Couvre : FR-063.
  * Statut : Not Started.
* `AC-167` : Étant donné une proposition d'amélioration soumise à approbation, Quand le concepteur d'usine l'ouvre, Alors il voit, pour le corpus rejoué, le taux de réussite, le nombre de boucles et le coût de la proposition et de la version en vigueur, avec l'effectif de l'échantillon.
  * Couvre : FR-126.
  * Statut : Not Started.

### Critères : supervision de la flotte

* `AC-069` : Étant donné un porteur ayant deux validations en attente, Quand il ouvre sa file de décisions, Alors les deux validations apparaissent de la plus ancienne à la plus récente.
  * Couvre : FR-064.
  * Statut : Not Started.
* `AC-107` : Étant donné une file comportant une décision à échéance le lendemain et une décision à échéance dans 5 jours, Quand le porteur trie la file par échéance, Alors la décision à échéance le lendemain apparaît en premier.
  * Couvre : FR-065.
  * Statut : Not Started.
* `AC-134` : Étant donné une file comportant une décision de risque élevé et une décision de risque faible, Quand le porteur trie la file par risque, Alors la décision de risque élevé apparaît en premier.
  * Couvre : FR-104.
  * Statut : Not Started.
* `AC-100` : Étant donné une validation en attente dans la file d'un porteur, Quand ce porteur la délègue à un autre porteur d'intention du projet, Alors la validation apparaît dans la file du délégué et n'apparaît plus dans la sienne.
  * Couvre : FR-093.
  * Statut : Not Started.
* `AC-070` : Étant donné une décision dont l'échéance d'escalade est dépassée et un suppléant désigné, Quand l'échéance expire, Alors la décision apparaît dans la file du suppléant.
  * Couvre : FR-094.
  * Statut : Not Started.
* `AC-071` : Étant donné un opérateur consultant la vue de la flotte, Quand une nouvelle exécution démarre, Alors elle apparaît dans la vue, sans action de l'utilisateur, en 2 secondes au plus pour au moins 95 % de 100 démarrages mesurés.
  * Couvre : FR-066.
  * Statut : Not Started.
* `AC-072` : Étant donné une exécution en cours à la 3e étape de son processus, Quand un utilisateur ouvre le graphe de cette exécution, Alors la 3e étape est signalée en cours et les étapes 1 et 2 comme terminées.
  * Couvre : FR-067.
  * Statut : Not Started.

### Critères : administration multi-équipes

* `AC-073` : Étant donné un opérateur plateforme, Quand il crée un projet rattaché à un dépôt GitHub et à un canal Slack, Alors les intentions soumises depuis ce dépôt et ce canal sont rattachées à ce projet.
  * Couvre : FR-068.
  * Statut : Not Started.
* `AC-074` : Étant donné un utilisateur ayant le rôle observateur dans une équipe, Quand il tente d'arrêter une exécution de cette équipe, Alors Skwad refuse l'action.
  * Couvre : FR-069.
  * Statut : Not Started.
* `AC-120` : Étant donné un utilisateur ayant le rôle porteur d'intention dans une équipe, Quand il tente d'enregistrer la référence de délai de cette équipe, Alors Skwad refuse l'action, réservée au responsable d'équipe.
  * Couvre : FR-069.
  * Statut : Not Started.
* `AC-075` : Étant donné une exécution arrêtée par un utilisateur, Quand l'opérateur plateforme exporte le journal d'audit, Alors l'export contient l'auteur, l'horodatage, l'exécution concernée et le motif de l'arrêt.
  * Couvre : FR-095.
  * Statut : Not Started.
* `AC-108` : Étant donné une livraison rejetée automatiquement par l'usine pour un fichier hors du périmètre d'écriture, Quand l'opérateur plateforme consulte le journal d'audit, Alors une entrée attribuée à l'usine indique la livraison, la règle appliquée et le résultat.
  * Couvre : FR-070.
  * Statut : Not Started.

### Critères : fournisseurs et environnements d'exécution d'agents

* `AC-076` : Étant donné un concepteur d'usine, Quand il configure un modèle exécuté localement et accessible par une URL de point d'accès, Alors une étape agent de test utilisant ce modèle se termine avec succès.
  * Couvre : FR-071.
  * Statut : Not Started.
* `AC-077` : Étant donné un processus dont l'étape A est affectée à GitHub Copilot SDK et l'étape B à Claude Agent SDK, Quand une exécution se termine, Alors la chronologie indique pour chaque étape l'environnement d'exécution d'agents et le modèle utilisés, conformes à l'affectation.
  * Couvre : FR-072.
  * Statut : Not Started.
* `AC-078` : Étant donné une étape dont le modèle principal est indisponible et un modèle de repli déclaré, Quand l'étape démarre, Alors elle s'exécute avec le modèle de repli et la bascule apparaît dans la chronologie.
  * Couvre : FR-073.
  * Statut : Not Started.
* `AC-079` : Étant donné un processus qui requiert le report des coûts et un environnement d'exécution d'agents qui ne le fournit pas, Quand le concepteur active le processus, Alors Skwad refuse l'activation en nommant la capacité absente.
  * Couvre : FR-096.
  * Statut : Not Started.
* `AC-109` : Étant donné un environnement d'exécution d'agents qui ne reporte pas les coûts, Quand le concepteur d'usine consulte ses capacités, Alors la capacité « report des coûts » est indiquée comme absente.
  * Couvre : FR-074.
  * Statut : Not Started.

### Critères : mesure des indicateurs clés

* `AC-080` : Étant donné un responsable d'équipe, Quand il enregistre une référence de délai de 240 heures mesurée sur les 90 jours précédant l'adoption, Alors la référence, sa méthode et sa période apparaissent dans la page Indicateurs de l'équipe.
  * Couvre : FR-075.
  * Statut : Not Started.
* `AC-081` : Étant donné une référence de 240 heures et des livraisons mises en production dans le mois avec un délai médian de 110 heures, Quand le responsable d'équipe consulte l'indicateur BG-001 dans la page Indicateurs de l'équipe, Alors Skwad affiche un délai médian de 110 heures et un écart de −54 % par rapport à la référence.
  * Couvre : FR-076.
  * Statut : Not Started.
* `AC-093` : Étant donné un projet dont le pipeline n'expose pas d'événement de déploiement, Quand le responsable d'équipe consulte l'indicateur BG-001 dans la page Indicateurs de l'équipe, Alors le délai médian est calculé à partir des dates de fusion et l'indicateur porte la mention « approximation par la fusion ».
  * Couvre : FR-076.
  * Statut : Not Started.
* `AC-082` : Étant donné une branche de livraison, Quand un commit dont l'auteur n'est pas l'usine y est poussé, Alors la livraison est bloquée pour la validation et le commit est signalé sur la page de la livraison.
  * Couvre : FR-097.
  * Statut : Not Started.
* `AC-110` : Étant donné une livraison acceptée, Quand un utilisateur habilité consulte un changement de cette livraison, Alors Skwad affiche l'exécution, l'étape et l'agent qui l'ont produit.
  * Couvre : FR-077.
  * Statut : Not Started.
* `AC-083` : Étant donné 10 livraisons d'une équipe dans le mois dont 7 acceptées sans rejet préalable, Quand le responsable d'équipe consulte l'indicateur BG-003 dans la page Indicateurs de l'équipe, Alors Skwad affiche un taux de validation au premier essai de 70 %.
  * Couvre : FR-078.
  * Statut : Not Started.
* `AC-084` : Étant donné 20 exécutions d'une équipe dans le mois dont 19 sont restées dans leur budget, Quand le responsable d'équipe consulte l'indicateur BG-004 dans la page Indicateurs de l'équipe, Alors Skwad affiche 95 % d'exécutions dans le budget.
  * Couvre : FR-079.
  * Statut : Not Started.
* `AC-160` : Étant donné 10 livraisons candidates conformes d'une équipe dans le mois, dont 6 sans boucle de correction et 8 acceptées au premier essai, Quand le responsable d'équipe consulte la page Indicateurs de l'équipe, Alors Skwad affiche un taux de réussite automatisée au premier passage de 60 %, distinct du taux de validation au premier essai de 80 %.
  * Couvre : FR-131.
  * Statut : Not Started.
* `AC-180` : Étant donné la demande de fusion d'un livrable documentaire sur laquelle un humain a poussé un commit, Quand l'usine s'apprête à solliciter la validation, Alors la sollicitation est bloquée et le commit en cause est désigné.
  * Couvre : FR-097.
  * Statut : Not Started.
* `AC-188` : Étant donné 10 livraisons d'une équipe dans le mois, dont 9 au coût entièrement mesuré et 1 au coût estimé, Quand le responsable d'équipe consulte l'indicateur BG-004 dans la page Indicateurs de l'équipe, Alors Skwad affiche 90 % de livraisons au coût entièrement mesuré.
  * Couvre : FR-079.
  * Statut : Not Started.

### Critères : conformité et domaines réglementés

* `AC-085` : Étant donné un projet déclaré comme relevant d'un domaine réglementé, Quand le porteur ouvre une livraison de ce projet, Alors un avertissement indiquant que la qualification réglementaire incombe à l'organisation adoptante est affiché.
  * Couvre : FR-080.
  * Statut : Not Started.
* `AC-086` : Étant donné une livraison qui ajoute une dépendance, Quand le porteur ouvre son dossier de preuves, Alors une nomenclature logicielle au format SPDX ou CycloneDX listant cette dépendance et sa version y est jointe.
  * Couvre : FR-081.
  * Statut : Not Started.

### Critères : mesure de l'adoption

* `AC-087` : Étant donné une instance nouvellement installée, Quand aucun opérateur n'a activé le signal d'adoption, Alors aucune donnée d'adoption n'est transmise hors de l'instance.
  * Couvre : FR-082.
  * Statut : Not Started.
* `AC-090` : Étant donné une instance dont l'opérateur plateforme a activé le signal d'adoption, Quand un mois calendaire se termine, Alors le signal transmis ne contient qu'un identifiant anonyme d'instance, la version de Skwad et le nombre d'intentions validées dans le mois.
  * Couvre : FR-099.
  * Statut : Not Started.
* `AC-101` : Étant donné un opérateur plateforme sur l'écran d'activation du signal d'adoption, Quand il ouvre l'aperçu, Alors Skwad affiche le contenu exact du prochain signal sans rien transmettre hors de l'instance.
  * Couvre : FR-098.
  * Statut : Not Started.

---

## Matrice de traçabilité (Traceability Matrix)

### Couverture FR → AC

| FR     | Titre court | AC | Couverture |
|--------|-------------|----|------------|
| FR-001 | Intention depuis GitHub | AC-001 | 1 |
| FR-002 | Intention depuis Slack | AC-002 | 1 |
| FR-003 | Intention depuis l'interface web | AC-003 | 1 |
| FR-004 | Retours sur le canal d'origine | AC-004, AC-005, AC-112 | 3 |
| FR-005 | Questions de clarification | AC-006 | 1 |
| FR-006 | Spécification versionnée | AC-007 | 1 |
| FR-007 | Scénarios de validation | AC-008 | 1 |
| FR-008 | Qualification contre l'état du dépôt | AC-009 | 1 |
| FR-009 | Décomposition en unités de travail | AC-010 | 1 |
| FR-010 | Approbation optionnelle de la spécification | AC-011, AC-012 | 2 |
| FR-011 | Processus à étapes typées | AC-013, AC-127 | 2 |
| FR-012 | Transitions et boucles bornées | AC-014, AC-128 | 2 |
| FR-013 | Validation avant activation | AC-015, AC-129, AC-130 | 3 |
| FR-014 | Version figée par exécution | AC-016 | 1 |
| FR-015 | Processus de référence : évolution | AC-017 | 1 |
| FR-016 | Processus de référence : correction | AC-018 | 1 |
| FR-017 | Processus de référence : nouveau projet | AC-019 | 1 |
| FR-018 | Simulation de processus | AC-020 | 1 |
| FR-019 | Éditeur visuel de processus | AC-021 | 1 |
| FR-020 | Étapes parallèles | AC-201, AC-202 | 2 |
| FR-021 | Exécution à cycle de vie explicite | AC-022, AC-122 | 2 |
| FR-022 | Reprise depuis la dernière étape terminée | AC-023 | 1 |
| FR-023 | Pause et reprise | AC-024, AC-118 | 2 |
| FR-024 | Arrêt d'une exécution | AC-025 | 1 |
| FR-025 | Relance depuis une étape | AC-026 | 1 |
| FR-026 | Pilotage en cours d'exécution | AC-027 | 1 |
| FR-027 | Exécutions simultanées isolées | AC-028 | 1 |
| FR-028 | Détection d'absence de progrès | AC-029, AC-113, AC-123 | 3 |
| FR-029 | Environnement d'exécution isolé | AC-030, AC-124 | 2 |
| FR-030 | Secrets limités aux étapes déclarées | AC-031 | 1 |
| FR-031 | Quality gates .NET et TypeScript | AC-032, AC-033 | 2 |
| FR-032 | Quality gates Java | AC-034 | 1 |
| FR-033 | Scénarios exécutés indépendamment | AC-035, AC-114 | 2 |
| FR-034 | Boucles de correction bornées | AC-036, AC-037, AC-117 | 3 |
| FR-035 | Revue indépendante bloquante | AC-038, AC-115 | 2 |
| FR-036 | Protection des tests existants | AC-039 | 1 |
| FR-037 | Périmètre d'écriture | AC-040 | 1 |
| FR-038 | Dossier de preuves | AC-041 | 1 |
| FR-039 | Caractérisation de l'existant | AC-042 | 1 |
| FR-040 | Classement des échecs | AC-043, AC-088, AC-095 | 3 |
| FR-041 | Revue par un fournisseur différent | (none) | 0 |
| FR-042 | Demande de fusion prête | AC-044 | 1 |
| FR-043 | Environnement de démonstration | AC-045 | 1 |
| FR-044 | Choix du mode de fusion | AC-089 | 1 |
| FR-045 | Accepter ou rejeter depuis le canal | AC-048, AC-049, AC-131, AC-132 | 4 |
| FR-046 | Rejet motivé renvoyé à l'usine | AC-050, AC-121 | 2 |
| FR-047 | Absence de réponse | AC-106 | 1 |
| FR-048 | Habilitation du décideur | AC-052 | 1 |
| FR-049 | Chronologie temps réel | AC-053 | 1 |
| FR-050 | Journaux consultables et masqués | AC-054, AC-133 | 2 |
| FR-051 | Coûts par étape, modèle, exécution et livraison | AC-055, AC-056 | 2 |
| FR-052 | Tableau de bord opérateur | AC-057 | 1 |
| FR-053 | Tableau de bord direction | AC-058 | 1 |
| FR-054 | Export OpenTelemetry | AC-059 | 1 |
| FR-055 | Rejeu d'une exécution | (none) | 0 |
| FR-056 | Budget d'équipe par période | AC-060 | 1 |
| FR-057 | Alerte de seuil budgétaire | AC-061 | 1 |
| FR-058 | Suspension au budget atteint | AC-062, AC-116, AC-126 | 3 |
| FR-059 | Collecte des résultats | AC-063 | 1 |
| FR-060 | Signalement d'incidents | AC-064 | 1 |
| FR-061 | Propositions d'amélioration | AC-065 | 1 |
| FR-062 | Application versionnée et réversible | AC-066, AC-067 | 2 |
| FR-063 | Mesure de l'effet | AC-068 | 1 |
| FR-064 | File des décisions en attente | AC-069 | 1 |
| FR-065 | Tri de la file des décisions par échéance | AC-107 | 1 |
| FR-066 | Vue temps réel de la flotte | AC-071 | 1 |
| FR-067 | Graphe d'exécution | AC-072 | 1 |
| FR-068 | Équipes et projets | AC-073 | 1 |
| FR-069 | Rôles par équipe | AC-074, AC-120 | 2 |
| FR-070 | Journal d'audit | AC-108, AC-125 | 2 |
| FR-071 | Configuration des fournisseurs et modèles | AC-076 | 1 |
| FR-072 | Affectation par étape | AC-077 | 1 |
| FR-073 | Modèle de repli | AC-078 | 1 |
| FR-074 | Capacités des environnements d'agents | AC-109 | 1 |
| FR-075 | Référence de délai de l'équipe | AC-080 | 1 |
| FR-076 | Délai médian intention → production | AC-081, AC-093 | 2 |
| FR-077 | Provenance du code livré | AC-110 | 1 |
| FR-078 | Taux de validation au premier essai | AC-083 | 1 |
| FR-079 | Respect des budgets et visibilité des coûts | AC-084, AC-188 | 2 |
| FR-080 | Avertissement domaine réglementé | AC-085 | 1 |
| FR-081 | Nomenclature logicielle des livraisons | AC-086 | 1 |
| FR-082 | Signal d'adoption sur consentement | AC-087 | 1 |
| FR-083 | Ratification des décisions d'architecture | AC-094 | 1 |
| FR-084 | Intention de correction des vulnérabilités héritées | AC-111 | 1 |
| FR-085 | Nouvelle exécution des gates d'environnement | AC-096 | 1 |
| FR-086 | Provisionnement de la démonstration | AC-091, AC-092 | 2 |
| FR-087 | Scénarios rejoués sur la démonstration | AC-046 | 1 |
| FR-088 | Fusion par l'usine après acceptation | AC-047 | 1 |
| FR-089 | Audit des fusions sans acceptation | AC-097 | 1 |
| FR-090 | Relance des validations sans réponse | AC-051 | 1 |
| FR-091 | Budget par projet | AC-098 | 1 |
| FR-092 | Budget par exécution | AC-099 | 1 |
| FR-093 | Délégation d'une décision | AC-100 | 1 |
| FR-094 | Escalade d'une décision en retard | AC-070 | 1 |
| FR-095 | Export du journal d'audit | AC-075 | 1 |
| FR-096 | Refus d'activation sans capacité requise | AC-079 | 1 |
| FR-097 | Blocage des commits externes | AC-082, AC-180 | 2 |
| FR-098 | Aperçu du signal d'adoption | AC-101 | 1 |
| FR-099 | Contenu du signal d'adoption | AC-090 | 1 |
| FR-100 | Consignation des décisions d'architecture | AC-102 | 1 |
| FR-101 | Porteur des intentions de correction | AC-103 | 1 |
| FR-102 | Lien vers la livraison d'origine | AC-104 | 1 |
| FR-103 | Statut de validation humaine sur la demande de fusion | AC-105, AC-119 | 2 |
| FR-104 | Tri de la file des décisions par risque | AC-134 | 1 |
| FR-105 | Avertissement sur la protection de branche | AC-135 | 1 |
| FR-106 | Attente de l'intégration continue de l'équipe | AC-136, AC-190, AC-191 | 3 |
| FR-107 | Classement des échecs d'intégration continue | AC-137, AC-192 | 2 |
| FR-108 | Contrôle de la révision avant fusion | AC-138 | 1 |
| FR-109 | Intégration de l'évolution de la branche cible | AC-139, AC-193 | 2 |
| FR-110 | Statut réinitialisé sur nouvelle révision | AC-140 | 1 |
| FR-111 | Coût estimé | AC-141 | 1 |
| FR-112 | Échec fermé sans coût mesurable | AC-142, AC-186 | 2 |
| FR-113 | Dépendances exécutoires entre unités | AC-143, AC-144, AC-187 | 3 |
| FR-114 | Processus à livrable documentaire | AC-145, AC-181 | 2 |
| FR-115 | Enchaînement de processus à livrable non-code | AC-146, AC-178 | 2 |
| FR-116 | Contrôles des livrables documentaires | AC-147 | 1 |
| FR-117 | Plan d'éléments de suivi | AC-148, AC-196 | 2 |
| FR-118 | Création des éléments de suivi | AC-149, AC-168, AC-197, AC-199, AC-200 | 5 |
| FR-119 | Relecture « changements demandés » comme rejet | AC-150, AC-184, AC-198 | 3 |
| FR-120 | Approbation de la demande de fusion comme acceptation | AC-151, AC-152, AC-176, AC-177 | 4 |
| FR-123 | Agents juges sans droit d'écriture | AC-155 | 1 |
| FR-124 | Verdict invalidé en cas de modification | AC-165, AC-182 | 2 |
| FR-125 | Contrôles négatifs de la validation | AC-166, AC-183 | 2 |
| FR-126 | Évaluation des améliorations sur corpus rejoué | AC-167 | 1 |
| FR-127 | Prise en charge unique d'une demande | AC-156 | 1 |
| FR-128 | Libération des environnements d'exécution | AC-157 | 1 |
| FR-129 | Contraintes du projet | AC-158 | 1 |
| FR-130 | Blocage des violations de contraintes | AC-159 | 1 |
| FR-131 | Taux de réussite automatisée au premier passage | AC-160 | 1 |
| FR-132 | Étape irréversible avec plan des effets | AC-161 | 1 |
| FR-133 | Contrôle de dérive du plan des effets | AC-162 | 1 |
| FR-134 | Entrées et livrables d'un processus | AC-163 | 1 |
| FR-135 | Refus de démarrage sur entrée manquante | AC-164 | 1 |
| FR-136 | Nouvelle vérification et validation après mise à jour | AC-169, AC-170 | 2 |
| FR-137 | Revue des livrables documentaires | AC-171, AC-194 | 2 |
| FR-138 | Budgets appliqués au coût estimé | AC-172 | 1 |
| FR-140 | Transmission des contraintes du projet | AC-174 | 1 |
| FR-141 | Statut réinitialisé sur évolution de la branche cible | AC-175, AC-189 | 2 |
| FR-142 | Enchaînement sans production de code | AC-179 | 1 |
| FR-143 | Appel d'un processus par un autre | AC-203, AC-204 | 2 |
| FR-144 | Arrêt global des exécutions | AC-205 | 1 |

Couverture FR → AC : 139 FR sur 141 reliés à au moins un AC, soit 98,6 % (seuil : 80,0 % ; cible visée : 90,0 %). Les FR sans AC sont des COULD (FR-041, FR-055).

### Alignement FR → BG

| FR     | Titre court | BG | Couverture |
|--------|-------------|----|------------|
| FR-001 | Intention depuis GitHub | BG-001 | 1 |
| FR-002 | Intention depuis Slack | BG-001 | 1 |
| FR-003 | Intention depuis l'interface web | BG-001 | 1 |
| FR-004 | Retours sur le canal d'origine | BG-001, BG-003 | 2 |
| FR-005 | Questions de clarification | BG-003 | 1 |
| FR-006 | Spécification versionnée | BG-003 | 1 |
| FR-007 | Scénarios de validation | BG-003 | 1 |
| FR-008 | Qualification contre l'état du dépôt | BG-001, BG-004 | 2 |
| FR-009 | Décomposition en unités de travail | BG-001, BG-003 | 2 |
| FR-010 | Approbation optionnelle de la spécification | BG-003 | 1 |
| FR-011 | Processus à étapes typées | BG-002, BG-003 | 2 |
| FR-012 | Transitions et boucles bornées | BG-004 | 1 |
| FR-013 | Validation avant activation | BG-004 | 1 |
| FR-014 | Version figée par exécution | BG-006 | 1 |
| FR-015 | Processus de référence : évolution | BG-001 | 1 |
| FR-016 | Processus de référence : correction | BG-001, BG-003 | 2 |
| FR-017 | Processus de référence : nouveau projet | BG-001 | 1 |
| FR-018 | Simulation de processus | BG-004 | 1 |
| FR-019 | Éditeur visuel de processus | BG-005 | 1 |
| FR-020 | Étapes parallèles | BG-001 | 1 |
| FR-021 | Exécution à cycle de vie explicite | BG-001 | 1 |
| FR-022 | Reprise depuis la dernière étape terminée | BG-004 | 1 |
| FR-023 | Pause et reprise | BG-004 | 1 |
| FR-024 | Arrêt d'une exécution | BG-004 | 1 |
| FR-025 | Relance depuis une étape | BG-001 | 1 |
| FR-026 | Pilotage en cours d'exécution | BG-003 | 1 |
| FR-027 | Exécutions simultanées isolées | BG-001 | 1 |
| FR-028 | Détection d'absence de progrès | BG-004 | 1 |
| FR-029 | Environnement d'exécution isolé | BG-005 | 1 |
| FR-030 | Secrets limités aux étapes déclarées | BG-005 | 1 |
| FR-031 | Quality gates .NET et TypeScript | BG-003 | 1 |
| FR-032 | Quality gates Java | BG-003 | 1 |
| FR-033 | Scénarios exécutés indépendamment | BG-003 | 1 |
| FR-034 | Boucles de correction bornées | BG-003, BG-004 | 2 |
| FR-035 | Revue indépendante bloquante | BG-003 | 1 |
| FR-036 | Protection des tests existants | BG-003 | 1 |
| FR-037 | Périmètre d'écriture | BG-003 | 1 |
| FR-038 | Dossier de preuves | BG-003 | 1 |
| FR-039 | Caractérisation de l'existant | BG-003 | 1 |
| FR-040 | Classement des échecs | BG-003, BG-004 | 2 |
| FR-041 | Revue par un fournisseur différent | BG-003 | 1 |
| FR-042 | Demande de fusion prête | BG-001, BG-002 | 2 |
| FR-043 | Environnement de démonstration | BG-003 | 1 |
| FR-044 | Choix du mode de fusion | BG-001 | 1 |
| FR-045 | Accepter ou rejeter depuis le canal | BG-003 | 1 |
| FR-046 | Rejet motivé renvoyé à l'usine | BG-003, BG-006 | 2 |
| FR-047 | Absence de réponse | BG-003 | 1 |
| FR-048 | Habilitation du décideur | BG-003 | 1 |
| FR-049 | Chronologie temps réel | BG-004 | 1 |
| FR-050 | Journaux consultables et masqués | BG-006 | 1 |
| FR-051 | Coûts par étape, modèle, exécution et livraison | BG-004 | 1 |
| FR-052 | Tableau de bord opérateur | BG-004 | 1 |
| FR-053 | Tableau de bord direction | BG-001, BG-002, BG-003, BG-004, BG-005, BG-006 | 6 |
| FR-054 | Export OpenTelemetry | BG-004 | 1 |
| FR-055 | Rejeu d'une exécution | BG-006 | 1 |
| FR-056 | Budget d'équipe par période | BG-004 | 1 |
| FR-057 | Alerte de seuil budgétaire | BG-004 | 1 |
| FR-058 | Suspension au budget atteint | BG-004 | 1 |
| FR-059 | Collecte des résultats | BG-006 | 1 |
| FR-060 | Signalement d'incidents | BG-006 | 1 |
| FR-061 | Propositions d'amélioration | BG-006 | 1 |
| FR-062 | Application versionnée et réversible | BG-006 | 1 |
| FR-063 | Mesure de l'effet | BG-006 | 1 |
| FR-064 | File des décisions en attente | BG-001 | 1 |
| FR-065 | Tri de la file des décisions par échéance | BG-001 | 1 |
| FR-066 | Vue temps réel de la flotte | BG-001, BG-004 | 2 |
| FR-067 | Graphe d'exécution | BG-005 | 1 |
| FR-068 | Équipes et projets | BG-005 | 1 |
| FR-069 | Rôles par équipe | BG-005 | 1 |
| FR-070 | Journal d'audit | BG-002, BG-005 | 2 |
| FR-071 | Configuration des fournisseurs et modèles | BG-004 | 1 |
| FR-072 | Affectation par étape | BG-004 | 1 |
| FR-073 | Modèle de repli | BG-001 | 1 |
| FR-074 | Capacités des environnements d'agents | BG-004 | 1 |
| FR-075 | Référence de délai de l'équipe | BG-001 | 1 |
| FR-076 | Délai médian intention → production | BG-001 | 1 |
| FR-077 | Provenance du code livré | BG-002 | 1 |
| FR-078 | Taux de validation au premier essai | BG-003, BG-006 | 2 |
| FR-079 | Respect des budgets et visibilité des coûts | BG-004 | 1 |
| FR-080 | Avertissement domaine réglementé | BG-005 | 1 |
| FR-081 | Nomenclature logicielle des livraisons | BG-005 | 1 |
| FR-082 | Signal d'adoption sur consentement | BG-005 | 1 |
| FR-083 | Ratification des décisions d'architecture | BG-003 | 1 |
| FR-084 | Intention de correction des vulnérabilités héritées | BG-003 | 1 |
| FR-085 | Nouvelle exécution des gates d'environnement | BG-003, BG-004 | 2 |
| FR-086 | Provisionnement de la démonstration | BG-003 | 1 |
| FR-087 | Scénarios rejoués sur la démonstration | BG-003 | 1 |
| FR-088 | Fusion par l'usine après acceptation | BG-001 | 1 |
| FR-089 | Audit des fusions sans acceptation | BG-001 | 1 |
| FR-090 | Relance des validations sans réponse | BG-001, BG-003 | 2 |
| FR-091 | Budget par projet | BG-004 | 1 |
| FR-092 | Budget par exécution | BG-004 | 1 |
| FR-093 | Délégation d'une décision | BG-001 | 1 |
| FR-094 | Escalade d'une décision en retard | BG-001 | 1 |
| FR-095 | Export du journal d'audit | BG-002, BG-005 | 2 |
| FR-096 | Refus d'activation sans capacité requise | BG-004 | 1 |
| FR-097 | Blocage des commits externes | BG-002 | 1 |
| FR-098 | Aperçu du signal d'adoption | BG-005 | 1 |
| FR-099 | Contenu du signal d'adoption | BG-005 | 1 |
| FR-100 | Consignation des décisions d'architecture | BG-003 | 1 |
| FR-101 | Porteur des intentions de correction | BG-003 | 1 |
| FR-102 | Lien vers la livraison d'origine | BG-003 | 1 |
| FR-103 | Statut de validation humaine sur la demande de fusion | BG-003 | 1 |
| FR-104 | Tri de la file des décisions par risque | BG-001 | 1 |
| FR-105 | Avertissement sur la protection de branche | BG-003 | 1 |
| FR-106 | Attente de l'intégration continue de l'équipe | BG-003 | 1 |
| FR-107 | Classement des échecs d'intégration continue | BG-003 | 1 |
| FR-108 | Contrôle de la révision avant fusion | BG-003 | 1 |
| FR-109 | Intégration de l'évolution de la branche cible | BG-001, BG-003 | 2 |
| FR-110 | Statut réinitialisé sur nouvelle révision | BG-003 | 1 |
| FR-111 | Coût estimé | BG-004 | 1 |
| FR-112 | Échec fermé sans coût mesurable | BG-004 | 1 |
| FR-113 | Dépendances exécutoires entre unités | BG-001, BG-003 | 2 |
| FR-114 | Processus à livrable documentaire | BG-001, BG-003 | 2 |
| FR-115 | Enchaînement de processus à livrable non-code | BG-001 | 1 |
| FR-116 | Contrôles des livrables documentaires | BG-003 | 1 |
| FR-117 | Plan d'éléments de suivi | BG-001 | 1 |
| FR-118 | Création des éléments de suivi | BG-001 | 1 |
| FR-119 | Relecture « changements demandés » comme rejet | BG-001, BG-006 | 2 |
| FR-120 | Approbation de la demande de fusion comme acceptation | BG-001 | 1 |
| FR-123 | Agents juges sans droit d'écriture | BG-003 | 1 |
| FR-124 | Verdict invalidé en cas de modification | BG-003 | 1 |
| FR-125 | Contrôles négatifs de la validation | BG-003 | 1 |
| FR-126 | Évaluation des améliorations sur corpus rejoué | BG-006 | 1 |
| FR-127 | Prise en charge unique d'une demande | BG-001, BG-004 | 2 |
| FR-128 | Libération des environnements d'exécution | BG-004 | 1 |
| FR-129 | Contraintes du projet | BG-003 | 1 |
| FR-130 | Blocage des violations de contraintes | BG-003 | 1 |
| FR-131 | Taux de réussite automatisée au premier passage | BG-003, BG-006 | 2 |
| FR-132 | Étape irréversible avec plan des effets | BG-003 | 1 |
| FR-133 | Contrôle de dérive du plan des effets | BG-003 | 1 |
| FR-134 | Entrées et livrables d'un processus | BG-004 | 1 |
| FR-135 | Refus de démarrage sur entrée manquante | BG-004 | 1 |
| FR-136 | Nouvelle vérification et validation après mise à jour | BG-003 | 1 |
| FR-137 | Revue des livrables documentaires | BG-003 | 1 |
| FR-138 | Budgets appliqués au coût estimé | BG-004 | 1 |
| FR-140 | Transmission des contraintes du projet | BG-003 | 1 |
| FR-141 | Statut réinitialisé sur évolution de la branche cible | BG-003 | 1 |
| FR-142 | Enchaînement sans production de code | BG-003 | 1 |
| FR-143 | Appel d'un processus par un autre | BG-003 | 1 |
| FR-144 | Arrêt global des exécutions | BG-004 | 1 |

Alignement FR → BG : 141 FR sur 141 reliés à au moins un BG, soit 100,0 % (cible : 100,0 %).

### Application BR → FR

| BR     | Règle (court) | FR d'application |
|--------|---------------|------------------|
| BR-001 | Aucun code ni document modifié par un humain | FR-005, FR-026, FR-035, FR-077, FR-083, FR-097, FR-109, FR-114 |
| BR-002 | Validation humaine avant mise en production | FR-043, FR-044, FR-045, FR-047, FR-084, FR-088, FR-089, FR-103, FR-105, FR-106, FR-108, FR-110, FR-114, FR-120, FR-136, FR-141 |
| BR-003 | Critères de validation indépendants | FR-007, FR-033, FR-037 |
| BR-004 | Décision humaine en échec fermé | FR-045, FR-047, FR-048, FR-090, FR-093, FR-094, FR-119, FR-120, FR-133 |
| BR-005 | Aucune régression introduite, dossier complet | FR-031, FR-032, FR-038, FR-040, FR-042, FR-084, FR-085, FR-087, FR-100, FR-107, FR-116, FR-130, FR-137 |
| BR-006 | Pas de modification des critères par l'agent | FR-036, FR-037 |
| BR-007 | Exécution bornée par un budget | FR-012, FR-056, FR-058, FR-091, FR-092, FR-111, FR-112, FR-125, FR-126, FR-138 |
| BR-008 | Modifications de l'usine versionnées et approuvées | FR-014, FR-062, FR-126, FR-129 |
| BR-009 | États et verdicts véridiques | FR-021, FR-034, FR-113, FR-135 |
| BR-010 | Attribution et audit | FR-048, FR-069, FR-070, FR-089, FR-095, FR-101, FR-120 |
| BR-011 | Plan des effets irréversibles et dérive | FR-117, FR-118, FR-132, FR-133 |
| BR-012 | Agent juge sans modification | FR-123, FR-124, FR-137 |
| BR-013 | Révision intégrée = révision validée | FR-106, FR-108, FR-109, FR-110, FR-120, FR-136, FR-141 |
| BR-014 | Exécution rattachée à une intention humaine | FR-021, FR-115, FR-118, FR-142 |

---

## Risques et hypothèses (Risks and Assumptions)

### Hypothèses clés (Key Assumptions)

| ID    | Hypothèse                                                                                                                              | Statut de preuve | Impact si fausse                                            | Atténuation                                                        | Source          |
|-------|----------------------------------------------------------------------------------------------------------------------------------------|------------------|-------------------------------------------------------------|--------------------------------------------------------------------|-----------------|
| A-001 | Les équipes adoptantes disposent d'un dépôt Git et d'une chaîne d'intégration continue auxquels l'usine peut livrer des changements.   | Partially supported | L'usine ne peut pas livrer dans le flux de l'équipe.        | Qualifier les prérequis d'adoption.                                | BRD discovery ; C03, C28 |
| A-002 | Les équipes adoptantes peuvent fournir des accès à des modèles d'IA suffisamment performants (cloud ou locaux).                        | Partially supported | Taux de réussite insuffisant ou coûts prohibitifs.          | Documenter des profils de modèles minimaux ; mesurer la réussite.  | BRD discovery ; C63 |
| A-003 | Les équipes adoptantes peuvent mesurer leur délai actuel intention → production avant adoption.                                        | Untested         | BG-001 n'est pas mesurable.                                 | Fournir une méthode de mesure de référence.                        | BRD discovery   |
| A-004 | Les organisations adoptantes acceptent qu'aucun humain ne relise le code et que la validation porte sur le résultat observable.       | Untested         | Rejet de l'adoption par la sécurité ou la conformité.       | Consulter tôt SH-06 ; renforcer les preuves de validation.         | BRD discovery   |
| A-005 | Les modèles d'IA actuels permettent de livrer de façon autonome des fonctionnalités de taille moyenne avec un taux de réussite utile. | Partially supported | BG-001 inatteignable.                                       | Recherche comparative en cours ; mesurer dès le MVP.               | BRD discovery ; C01, C67, C74 |
| A-006 | L'environnement de démonstration peut être provisionné sur l'hôte Skwad ou sur l'infrastructure de démonstration déclarée par l'équipe adoptante. | Untested         | La validation humaine du résultat est impossible ou coûteuse. | Hôte Skwad par défaut, infrastructure déclarée par l'équipe sinon, destruction automatique (DD-026, NFR-012). | BRD discovery ; DD-026 |
| A-007 | GitHub Copilot SDK et Claude Agent SDK exposent la consommation de tokens ou le coût de chaque étape, ce qui permet de calculer le coût de chaque livraison. | Partially supported | BG-004 non mesurable sans barème pour l'environnement qui ne rapporte que les tokens ; budgets inapplicables sans estimation. | Coût estimé à partir des tokens et du barème de l'équipe (FR-111), échec fermé si aucun coût n'est mesurable ni estimable (FR-112) ; vérification des deux environnements au début du MVP. | C51, C64, C84 |
| A-008 | Le référentiel skraft-plugin peut être étendu à TypeScript avant le MVP et à Java avant la 1.0 avec des seuils équivalents. | Untested | Qualité TypeScript ou Java non démontrable ; BG-003 compromis. | Définir le profil TypeScript en priorité (OQ-008). | C43 |
| A-009 | Les scénarios de validation dérivés par l'usine reflètent suffisamment les attentes du porteur pour atteindre 70 % de validation au premier essai. | Untested | BG-003 inatteignable malgré des quality gates verts. | Clarification systématique (FR-005) ; mesure du taux par équipe (FR-078) au MVP, ventilation par version de processus (FR-063) à la 1.0 | C34, C67 |
| A-010 | Les équipes adoptantes disposent d'une capacité d'exécution de conteneurs pour les bacs à sable et les environnements de démonstration. | Untested | Isolation ou démonstration impossible. | Prérequis d'installation documentés (NFR-036, DD-026). | C20, C73 |
| A-011 | Les porteurs d'intention répondent aux clarifications et aux validations en un jour ouvré médian. | Untested | Le délai humain absorbe le gain visé par BG-001. | Relances (FR-090) et file des décisions (FR-064). | BRD discovery |
| A-012 | Chaque organisation adoptante exploite une seule instance de Skwad, si bien qu'une instance active qui transmet le signal d'adoption représente une organisation. | Untested | Le KPI de BG-005 surestime ou sous-estime le nombre d'organisations adoptantes. | Révision de la cible et de la méthode de comptage au plus tard le 2027-02-26 (OQ-006). | DD-030 |
| A-013 | En mode fusion par l'équipe, la protection de branche de l'équipe exige le statut de validation humaine publié par Skwad (prérequis d'adoption). | Untested | Une fusion avant l'acceptation du porteur reste possible, ce qui contourne BR-002. | Avertissement du concepteur d'usine (FR-105) et consignation des fusions sans acceptation (FR-089). | DD-046 |
| A-014 | Des adoptants volontaires acceptent de communiquer leurs indicateurs au mainteneur, de sorte que les instances pilotes totalisent au moins 30 livraisons par fenêtre de mesure. | Untested | BG-001, BG-003 et BG-006 ne sont mesurables au niveau du produit que sur l'instance du sponsor. | Prolongation des fenêtres de mesure (DD-043) ; recrutement d'équipes pilotes avant le MVP. | DD-043 |
| A-015 | Les équipes adoptantes exécutent des vérifications d'intégration continue sur les demandes de fusion et en exposent le résultat à l'usine. | Partially supported | FR-106 n'a rien à attendre ; la confiance repose sur les seuls gates de l'usine. | Gates de l'usine obligatoires (FR-031) ; absence de vérification de l'équipe signalée dans le dossier de preuves. | A-001 ; C90 |

### Dispositions des constats de recherche (Research Finding Dispositions)

Recherche bornée `discover-01` (gap `GAP-D01-comparable-solutions`, questions Q1 à Q7) : cinq lanes consolidées en 78 preuves neutres (C01 à C78) et 59 constats matériels (F01 à F59). L'artefact de recherche fait foi pour les preuves ; le BRD fait foi pour les décisions d'exigences.

Les dispositions F04, F09, F25, F32, F34, F40 et F49 intègrent les arbitrages du sponsor du 2026-09-27 (DD-017 à DD-027). Les autres, proposées par l'analyste, ont été confirmées le 2026-09-28 lors de la revue Govern : elles sont cohérentes avec BR-001, BR-002, DD-003 et le périmètre 1.0. Les cibles tiennent compte du découpage des exigences composées (DD-036) et du rôle responsable d'équipe (DD-031).

Vérification bornée `verify-01` (gap `GAP-V01-coverage-verification`, 2026-09-29) : quatre audits de couverture du BRD 1.0.0 (trois solutions comparables et l'artefact de conception du sponsor) consolidés en 18 preuves neutres (C79 à C96) et 19 constats (F60 à F78). Les dispositions ont été arbitrées par le sponsor le 2026-09-29 (DD-049 à DD-056) ; les preuves C03, C21, C23, C31, C32, C58, C66 et C77 de `discover-01` sont corrigées (F61) ; la revue qualité Define du 2026-09-29 a conduit aux décisions DD-057 et DD-058.

| Gap ID | Evidence IDs | Affected targets | Disposition | Rationale | Primary research artifact |
|--------|--------------|------------------|-------------|-----------|---------------------------|
| F01 (GAP-D01) | C01, C02 | Contexte métier, DD-003, BR-001 | Incorporated | Le modèle « harnais déterministe autour d'agents, humain sur l'intention et le résultat » est la norme du domaine. Conforte le positionnement décidé. | `.copilot-tracking/brd-sessions/skwad/research/discover-01-synthesis.md` |
| F02 (GAP-D01) | C02, C30 | FR-010, DD-016 | Revised | Les solutions placent souvent une approbation humaine du plan ou de la fusion. Le sponsor a écarté l'autonomie encadrée ; l'approbation de spécification ou de plan devient une option COULD désactivée par défaut. | `.copilot-tracking/brd-sessions/skwad/research/discover-01-synthesis.md` |
| F03 (GAP-D01) | C03 | FR-042, FR-044, FR-088, FR-103, FR-105, BR-002 | Incorporated | Aucun cycle livré ne va jusqu'à la mise en production après validation humaine du résultat ; une fusion automatique existe sans cette validation (C79, corrigé par F61). Différenciation : changement prêt à fusionner, puis mise en production par le pipeline de l'équipe après acceptation. | `.copilot-tracking/brd-sessions/skwad/research/discover-01-synthesis.md` |
| F04 (GAP-D01) | C04, C45 | FR-043, FR-086, FR-087, NFR-011, NFR-012, A-006, DD-026 | Incorporated | Aucun environnement de démonstration par livraison. Condition de la validation humaine sur le résultat (DD-006) ; infrastructure déclarée par l'équipe, hôte Skwad par défaut, destruction automatique (DD-026). | `.copilot-tracking/brd-sessions/skwad/research/discover-01-synthesis.md` |
| F05 (GAP-D01) | C05 | FR-006, FR-007, FR-038 | Incorporated | L'intention et la spécification ne sont pas des objets de premier rang. Nécessaire à la traçabilité critère → scénario → preuve. | `.copilot-tracking/brd-sessions/skwad/research/discover-01-synthesis.md` |
| F06 (GAP-D01) | C06, C77 | FR-005, FR-009 | Incorporated | Clarification guidée et décomposition bornée existent. La clarification fait partie de la formulation de l'intention. | `.copilot-tracking/brd-sessions/skwad/research/discover-01-synthesis.md` |
| F07 (GAP-D01) | C07, C11 | FR-008 | Incorporated | La qualification contre l'état courant évite des dépenses inutiles. SHOULD 1.0 : gain de coût, non indispensable au MVP. | `.copilot-tracking/brd-sessions/skwad/research/discover-01-synthesis.md` |
| F08 (GAP-D01) | C08, C09 | FR-011, FR-012, FR-014 | Incorporated | Processus en graphes typés, versionnés et figés par exécution. Socle de la conception d'usine et de la boucle d'apprentissage. | `.copilot-tracking/brd-sessions/skwad/research/discover-01-synthesis.md` |
| F09 (GAP-D01) | C10, C46 | FR-015, FR-016, FR-017, DD-018 | Incorporated | Des processus de référence donnent une valeur immédiate. Évolution de l'existant et correction d'anomalie au MVP, nouveau projet à la 1.0 (DD-018). | `.copilot-tracking/brd-sessions/skwad/research/discover-01-synthesis.md` |
| F10 (GAP-D01) | C11 | FR-013, FR-018 | Incorporated | Validation statique et simulation sans coût sont pratiquées. SHOULD 1.0. | `.copilot-tracking/brd-sessions/skwad/research/discover-01-synthesis.md` |
| F11 (GAP-D01) | C12 | FR-019, FR-067 | Incorporated | Les éditeurs visuels restent expérimentaux ; la définition textuelle fait autorité. Attente forte du sponsor ; livré à la 1.0 en restant synchronisé avec la définition versionnée. | `.copilot-tracking/brd-sessions/skwad/research/discover-01-synthesis.md` |
| F12 (GAP-D01) | C13 | FR-021, BR-009 | Incorporated | Cycle de vie explicite, statut d'exécution distinct du verdict. Évite les faux « terminé ». | `.copilot-tracking/brd-sessions/skwad/research/discover-01-synthesis.md` |
| F13 (GAP-D01) | C14, C15 | FR-022 à FR-026, NFR-021 | Incorporated | Reprise, pause, arrêt, relance et pilotage sont attendus. Arrêt et reprise au MVP, pause, relance et pilotage à la 1.0. | `.copilot-tracking/brd-sessions/skwad/research/discover-01-synthesis.md` |
| F14 (GAP-D01) | C16 | NFR-022, FR-028, FR-073 | Incorporated | Fiabilité en couches. Seuils chiffrés proposés. | `.copilot-tracking/brd-sessions/skwad/research/discover-01-synthesis.md` |
| F15 (GAP-D01) | C17, C18 | FR-027 | Incorporated | Le parallélisme exige des espaces isolés ; l'espace partagé est une régression. Levier direct de BG-001. | `.copilot-tracking/brd-sessions/skwad/research/discover-01-synthesis.md` |
| F16 (GAP-D01) | C20, C23 | FR-029, NFR-027, NFR-042 | Incorporated | L'espace Git n'est pas une frontière de sécurité et des modes non sûrs existent. Bac à sable obligatoire, sécurisé par défaut. | `.copilot-tracking/brd-sessions/skwad/research/discover-01-synthesis.md` |
| F17 (GAP-D01) | C21 | FR-030, NFR-026, NFR-041 | Incorporated | Gestion des secrets résolus au plus tard et masqués. Répond à R-003. | `.copilot-tracking/brd-sessions/skwad/research/discover-01-synthesis.md` |
| F18 (GAP-D01) | C22, C31 | NFR-043, FR-037 | Incorporated | Moindre privilège sur la forge ; interdiction de modifier la CI. Les écritures vers la forge sont réservées à l'usine, jamais aux agents. | `.copilot-tracking/brd-sessions/skwad/research/discover-01-synthesis.md` |
| F19 (GAP-D01) | C24 | NFR-030, R-008 | Incorporated | Les intentions publiques exposent à l'injection d'instructions. Risque majeur d'une usine sans relecture. | `.copilot-tracking/brd-sessions/skwad/research/discover-01-synthesis.md` |
| F20 (GAP-D01) | C25 | BR-004, FR-045, FR-047, FR-048, FR-090 | Incorporated | Décisions fail-closed ; répondre n'est pas autoriser. Protège BR-002. | `.copilot-tracking/brd-sessions/skwad/research/discover-01-synthesis.md` |
| F21 (GAP-D01) | C26 | FR-046 | Incorporated | Un rejet motivé relance la production avec contexte. Alimente aussi BG-006. | `.copilot-tracking/brd-sessions/skwad/research/discover-01-synthesis.md` |
| F22 (GAP-D01) | C27, C28 | FR-004, FR-045 | Incorporated | Décider depuis le canal d'origine est inégalement couvert. Exigence du sponsor (CON-005) et différenciation. | `.copilot-tracking/brd-sessions/skwad/research/discover-01-synthesis.md` |
| F23 (GAP-D01) | C29 | FR-064, FR-065, FR-093, FR-094, FR-104 | Incorporated | File de décisions priorisée. File simple au MVP, priorisation à la 1.0. | `.copilot-tracking/brd-sessions/skwad/research/discover-01-synthesis.md` |
| F24 (GAP-D01) | C03, C30 | BR-002 | Rejected | Fusion ou déploiement automatiques sous politique de risque. Incompatible avec BR-002 : aucune mise en production sans validation humaine explicite. | `.copilot-tracking/brd-sessions/skwad/research/discover-01-synthesis.md` |
| F25 (GAP-D01) | C32, C33 | FR-031, FR-034, FR-040, FR-085, BR-005, BR-009, DD-021 | Incorporated | Verdict déterministe (choix de différenciation, C82), critères obligatoires, boucles bornées, échec véridique. Cœur de la confiance sans revue humaine ; seules les régressions introduites bloquent, les échecs hérités sont signalés (DD-021). | `.copilot-tracking/brd-sessions/skwad/research/discover-01-synthesis.md` |
| F26 (GAP-D01) | C34 | BR-003, FR-007, FR-033, R-012 | Incorporated | L'indépendance des scénarios de validation n'est démontrée nulle part. Différenciation forte ; répond à R-001. | `.copilot-tracking/brd-sessions/skwad/research/discover-01-synthesis.md` |
| F27 (GAP-D01) | C35, C36 | BR-006, FR-036, FR-037 | Incorporated | Les agents peuvent affaiblir les tests ou modifier leurs critères. Répond à R-001. | `.copilot-tracking/brd-sessions/skwad/research/discover-01-synthesis.md` |
| F28 (GAP-D01) | C37, C42 | FR-035, FR-041, R-009 | Incorporated | Revues multi-perspectives ; erreurs corrélées possibles. Revue indépendante MUST ; hétérogénéité des fournisseurs COULD. | `.copilot-tracking/brd-sessions/skwad/research/discover-01-synthesis.md` |
| F29 (GAP-D01) | C39, C40 | NFR-001, NFR-002, NFR-003, NFR-033 | Incorporated | La barre skraft-plugin fixe des seuils chiffrés. Traduction mesurable de DD-007. | `.copilot-tracking/brd-sessions/skwad/research/discover-01-synthesis.md` |
| F30 (GAP-D01) | C41 | FR-038, NFR-004, BR-005 | Incorporated | Contrat de preuve ; « non vérifiable » n'est pas « conforme ». Rend BG-003 vérifiable. | `.copilot-tracking/brd-sessions/skwad/research/discover-01-synthesis.md` |
| F31 (GAP-D01) | C43 | NFR-002, NFR-003, A-008, R-011, OQ-008 | Revised | TypeScript et Java n'ont pas d'adaptateur dans le référentiel. Skwad doit construire ses profils TypeScript (MVP) et Java (1.0) ; seuils TypeScript à arbitrer. | `.copilot-tracking/brd-sessions/skwad/research/discover-01-synthesis.md` |
| F32 (GAP-D01) | C44 | NFR-005, NFR-006, NFR-007, NFR-039, OQ-011, DD-024 | Revised | Sécurité, accessibilité et performance du code livré ne sont pas couvertes. Extensions retenues : seuils de vulnérabilités des dépendances et d'accessibilité fixés (DD-024) ; profil d'analyse statique de sécurité à définir (OQ-011). | `.copilot-tracking/brd-sessions/skwad/research/discover-01-synthesis.md` |
| F33 (GAP-D01) | C46 | FR-039 | Incorporated | Caractérisation de l'existant avant modification. SHOULD 1.0 ; renforce DD-010. | `.copilot-tracking/brd-sessions/skwad/research/discover-01-synthesis.md` |
| F34 (GAP-D01) | C47 | FR-083, FR-100, DD-019 | Revised | Les décisions d'architecture sont ratifiées par un humain dans le référentiel. Elles sont prises et ratifiées par un agent relecteur indépendant du producteur, tracées dans le dossier de preuves ; aucun humain ne les ratifie (DD-019). | `.copilot-tracking/brd-sessions/skwad/research/discover-01-synthesis.md` |
| F35 (GAP-D01) | C49, C50 | FR-049, FR-050, FR-054, NFR-008 | Incorporated | Flux d'événements temps réel et export OpenTelemetry. Couche d'observabilité DD-008. | `.copilot-tracking/brd-sessions/skwad/research/discover-01-synthesis.md` |
| F36 (GAP-D01) | C51, C64 | FR-051, A-007, R-010 | Incorporated | Coûts inégalement reportés selon l'environnement d'exécution d'agents. Coût « non mesuré » explicite plutôt que nul. | `.copilot-tracking/brd-sessions/skwad/research/discover-01-synthesis.md` |
| F37 (GAP-D01) | C52 | FR-056, FR-057, FR-058, FR-091, FR-092, BR-007 | Incorporated | Aucun budget bloquant au niveau de l'exécution, du projet ou de l'équipe en auto-hébergement ; plafond par étape pour un seul environnement (C84, corrigé par F61). Condition de BG-004 ; différenciation. | `.copilot-tracking/brd-sessions/skwad/research/discover-01-synthesis.md` |
| F38 (GAP-D01) | C53, C54, C55, C56 | FR-049, FR-052, FR-053, FR-055, FR-064, FR-066 | Incorporated | La supervision riche est l'attrait principal d'une solution. Page d'exécution et file des décisions au MVP ; tableau de bord opérateur, vue direction et vue de la flotte à la 1.0 ; rejeu COULD (DD-017). | `.copilot-tracking/brd-sessions/skwad/research/discover-01-synthesis.md` |
| F39 (GAP-D01) | C57, C70 | NFR-032, OQ-014, R-015 | Incorporated | Les journaux contiennent prompts et code source ; rétention faible. Protection des données. | `.copilot-tracking/brd-sessions/skwad/research/discover-01-synthesis.md` |
| F40 (GAP-D01) | C58, C59, C60 | FR-059 à FR-063, BR-008, DD-020 | Incorporated | Aucune boucle d'apprentissage automatisée, fermée et mesurée ; rétrospectives automatiques retirées dans une solution (C86, corrigé par F61). Propositions issues des motifs de rejet dès le MVP, appliquées après approbation obligatoire du concepteur d'usine ; mesure de l'effet à la 1.0 (DD-020). | `.copilot-tracking/brd-sessions/skwad/research/discover-01-synthesis.md` |
| F41 (GAP-D01) | C61, C62 | FR-068, FR-069, FR-070, FR-095, NFR-025 | Incorporated | Instance partagée avec rôles absente ou payante ; collaboration d'équipe par conventions et verrous (C85, corrigé par F61). DD-011 dans l'édition libre. | `.copilot-tracking/brd-sessions/skwad/research/discover-01-synthesis.md` |
| F42 (GAP-D01) | C63, C65 | FR-071, FR-072, FR-073, NFR-015 | Incorporated | Multi-fournisseurs, affectation par étape, repli et modèles locaux. CON-003 et CON-006. | `.copilot-tracking/brd-sessions/skwad/research/discover-01-synthesis.md` |
| F43 (GAP-D01) | C64 | FR-074, FR-096, NFR-014 | Incorporated | Capacités inégales des environnements d'exécution d'agents. Évite l'échec silencieux d'une capacité. | `.copilot-tracking/brd-sessions/skwad/research/discover-01-synthesis.md` |
| F44 (GAP-D01) | C66, C67 | FR-075 à FR-079, FR-097, A-003, A-005 | Retained-assumption | Aucun gain mesuré par rapport à une référence n'est publié, même si des métriques opérationnelles le sont (C87, corrigé par F61) ; aucun gain universel démontré. A-005 reste à démontrer par la mesure ; la mesure est intégrée au produit. | `.copilot-tracking/brd-sessions/skwad/research/discover-01-synthesis.md` |
| F45 (GAP-D01) | C68, C69, C70 | FR-080, FR-081, DD-060 | Incorporated | Avertissement de domaine réglementé et SBOM retenus ; la qualification des obligations européennes sort du périmètre (DD-060). | `.copilot-tracking/brd-sessions/skwad/research/discover-01-synthesis.md` |
| F46 (GAP-D01) | C71 | DD-060 | Rejected | Propriété intellectuelle des sorties générées incertaine. Relève de l'adoptant ; hors périmètre (DD-060). | `.copilot-tracking/brd-sessions/skwad/research/discover-01-synthesis.md` |
| F47 (GAP-D01) | C48, C72 | CON-007, CON-008 | Incorporated | Licences hétérogènes ; skraft-plugin combinable avec l'AGPL. Inspiration sans copie ; conservation des notices GPL. | `.copilot-tracking/brd-sessions/skwad/research/discover-01-synthesis.md` |
| F48 (GAP-D01) | C73 | NFR-036, NFR-037, NFR-038 | Incorporated | Distribution auto-hébergée ; instance unique sans haute disponibilité ailleurs. CON-002. | `.copilot-tracking/brd-sessions/skwad/research/discover-01-synthesis.md` |
| F49 (GAP-D01) | C70 | FR-082, FR-098, FR-099, BG-005, DD-023, DD-030 | Revised | Télémétrie activée par défaut observée. Signal d'adoption uniquement sur consentement explicite, disponible dès le MVP et source de mesure de BG-005 (DD-023). | `.copilot-tracking/brd-sessions/skwad/research/discover-01-synthesis.md` |
| F50 (GAP-D01) | C74 | NFR-033, NFR-035, R-016 | Incorporated | Solutions jeunes, dérive documentaire, contributeur unique ; auto-construction revendiquée. Skwad au niveau de qualité skraft-plugin, documentation vérifiée. | `.copilot-tracking/brd-sessions/skwad/research/discover-01-synthesis.md` |
| F51 (GAP-D01) | C75 | Hors périmètre 1.0 | Deferred | Parité UI, API et protocole d'outils pour agents externes. API publique documentée après la 1.0. | `.copilot-tracking/brd-sessions/skwad/research/discover-01-synthesis.md` |
| F52 (GAP-D01) | C19 | Hors périmètre 1.0 | Deferred | Déclencheurs planifiés ou événementiels sans intention humaine. Les intentions restent humaines jusqu'à la 1.0. | `.copilot-tracking/brd-sessions/skwad/research/discover-01-synthesis.md` |
| F53 (GAP-D01) | C38 | Hors périmètre 1.0 | Deferred | Sélection déterministe parmi N candidats. Coût multiplié ; à réévaluer avec les données de coût. | `.copilot-tracking/brd-sessions/skwad/research/discover-01-synthesis.md` |
| F54 (GAP-D01) | C04 | BR-001 | Rejected | Accès humain au bac à sable (terminal, éditeur, bureau). Permettrait à un humain de modifier le code. | `.copilot-tracking/brd-sessions/skwad/research/discover-01-synthesis.md` |
| F55 (GAP-D01) | C34 | Hors périmètre 1.0 | Deferred | Jumeaux comportementaux des dépendances. Fidélité non démontrée ; coût élevé. | `.copilot-tracking/brd-sessions/skwad/research/discover-01-synthesis.md` |
| F56 (GAP-D01) | C77 | FR-021, BR-009, Glossaire | Incorporated | États produit, vérifié, accepté, intégré et mis à disposition à distinguer. Empêche les faux « livré ». | `.copilot-tracking/brd-sessions/skwad/research/discover-01-synthesis.md` |
| F57 (GAP-D01) | C78 | FR-004, NFR-023 | Incorporated | Notifications sur le canal d'origine ; échec de notification sans effet sur l'exécution. Retours au porteur sur le même canal. | `.copilot-tracking/brd-sessions/skwad/research/discover-01-synthesis.md` |
| F58 (GAP-D01) | C76 | Contexte métier, FR-053 | Incorporated | Profils utilisateurs observés (opérateur, direction, approbateur, responsable des scénarios). Conforte SH-02 à SH-07 ; la responsabilité des scénarios revient à l'usine. | `.copilot-tracking/brd-sessions/skwad/research/discover-01-synthesis.md` |
| F59 (GAP-D01) | C59 | Hors périmètre 1.0 | Deferred | Mémoire de projet gouvernée. À réévaluer avec la boucle d'apprentissage. | `.copilot-tracking/brd-sessions/skwad/research/discover-01-synthesis.md` |
| F60 (GAP-V01) | C79, C90 | FR-106 à FR-110, FR-136, FR-141, BR-013, DD-053, R-020 | Incorporated | Rien n'encadrait la période entre l'acceptation et la fusion. Attente de l'intégration continue de l'équipe, contrôle de la révision, mise à jour et nouvelle validation si la branche cible évolue (MUST) ; protège BR-002. | `.copilot-tracking/brd-sessions/skwad/research/verify-01-coverage.md` |
| F61 (GAP-V01) | C79 à C89 | Contexte métier, F03, F25, F37, F40, F41, F44, DD-056 | Revised | Trois affirmations du contexte métier étaient contredites et plusieurs trop absolues ou datées. Contexte métier et preuves de `discover-01` (dont C32) corrigés, bornés à la date et au corpus étudiés, sans calque d'une source (CON-008). | `.copilot-tracking/brd-sessions/skwad/research/verify-01-coverage.md` |
| F62 (GAP-V01) | C84 | FR-051, FR-111, FR-112, FR-138, A-007, R-023 | Incorporated | Un environnement de lancement ne rapporte que les tokens. Coût estimé à partir d'un barème et échec fermé sinon (MUST) ; A-007 partiellement étayée. | `.copilot-tracking/brd-sessions/skwad/research/verify-01-coverage.md` |
| F63 (GAP-V01) | C89 | FR-113 | Incorporated | Les dépendances entre unités de travail n'étaient pas exécutoires. Démarrage conditionné à l'intégration effective des prérequis (SHOULD, comme FR-009). | `.copilot-tracking/brd-sessions/skwad/research/verify-01-coverage.md` |
| F64 (GAP-V01) | C96 | FR-114 à FR-120, FR-137, FR-142, BR-001, BR-014, DD-050, DD-051, DD-057 | Incorporated | L'artefact de conception du sponsor décrit une chaîne de spécification. Processus à livrables non-code, enchaînés sur l'intégration du livrable accepté et rattachés à l'intention d'origine ; BR-001 étendue aux livrables documentaires (DD-057), DD-016 inchangée (SHOULD). | `.copilot-tracking/brd-sessions/skwad/research/verify-01-coverage.md` |
| F65 (GAP-V01) | C70, C96 | DD-060 | Rejected | Aucune restriction des modèles par zone d'hébergement. Capacité retirée du périmètre : l'équipe choisit ses fournisseurs et ses modèles (DD-033, DD-060). | `.copilot-tracking/brd-sessions/skwad/research/verify-01-coverage.md` |
| F66 (GAP-V01) | C92 | BR-012, FR-123, FR-124 | Incorporated | Un juge qui peut modifier ce qu'il juge perd son indépendance. Agents juges sans droit d'écriture et verdict invalidé en cas de modification (MUST). | `.copilot-tracking/brd-sessions/skwad/research/verify-01-coverage.md` |
| F67 (GAP-V01) | C39, C95 | FR-125 | Incorporated | Le dispositif de validation n'était jamais éprouvé par des défauts connus. Contrôles négatifs périodiques par processus (SHOULD) ; atténue R-001 et R-009. | `.copilot-tracking/brd-sessions/skwad/research/verify-01-coverage.md` |
| F68 (GAP-V01) | C60, C86 | FR-126 | Incorporated | Les propositions d'amélioration n'étaient pas évaluées avant approbation. Évaluation sur corpus rejoué avec effectif (COULD, après la mesure avant/après de FR-063). | `.copilot-tracking/brd-sessions/skwad/research/verify-01-coverage.md` |
| F69 (GAP-V01) | C69 | NFR-049 | Incorporated | Aucune politique de signalement des vulnérabilités de Skwad. Politique publiée et délais de traitement (SHOULD). | `.copilot-tracking/brd-sessions/skwad/research/verify-01-coverage.md` |
| F70 (GAP-V01) | C04, C94 | NFR-050, NFR-053 | Incorporated | L'accès à la démonstration était un simple lien. Accès réservé au porteur, aux délégués et aux membres habilités (MUST). | `.copilot-tracking/brd-sessions/skwad/research/verify-01-coverage.md` |
| F71 (GAP-V01) | C91 | FR-127 | Incorporated | Un événement reçu plusieurs fois pouvait ouvrir plusieurs intentions. Prise en charge unique par demande source (MUST). | `.copilot-tracking/brd-sessions/skwad/research/verify-01-coverage.md` |
| F72 (GAP-V01) | C91 | FR-128, NFR-051 | Incorporated | La fin de vie des environnements d'exécution n'était pas définie. Libération et révocation des accès en fin d'exécution, orphelins détectés après panne (MUST). | `.copilot-tracking/brd-sessions/skwad/research/verify-01-coverage.md` |
| F73 (GAP-V01) | C93 | FR-129, FR-130, FR-140 | Incorporated | Les contraintes propres au projet adopté n'étaient ni déclarées ni appliquées. Contraintes versionnées et vérifiées sur chaque livraison (SHOULD). | `.copilot-tracking/brd-sessions/skwad/research/verify-01-coverage.md` |
| F74 (GAP-V01) | C87 | FR-131 | Incorporated | Le taux d'acceptation humaine pouvait masquer une dégradation de l'efficacité des agents. Taux de réussite automatisée au premier passage affiché séparément (SHOULD) ; BG-003 inchangé. | `.copilot-tracking/brd-sessions/skwad/research/verify-01-coverage.md` |
| F75 (GAP-V01) | C32, C96 | BR-011, FR-132, FR-133, NFR-052 | Incorporated | Les actions irréversibles n'étaient précédées d'aucun plan et aucune dérive n'était détectée. Plan des effets validé avec le livrable, décision explicite en cas de dérive, écritures idempotentes et vérifiées (SHOULD). | `.copilot-tracking/brd-sessions/skwad/research/verify-01-coverage.md` |
| F76 (GAP-V01) | C11, C96 | FR-134, FR-135 | Incorporated | Aucun contrôle des entrées avant le démarrage. Entrées et livrables déclarés par processus, refus de démarrer sans entrée (SHOULD), statut « refusée » distinct de l'échec. | `.copilot-tracking/brd-sessions/skwad/research/verify-01-coverage.md` |
| F77 (GAP-V01) | – | Hors périmètre 1.0 | Deferred | Une livraison couvrant plusieurs dépôts d'un même projet n'était ni spécifiée ni exclue (lacune interne, FR-068). Ajoutée à la liste WON'T : une livraison porte sur un seul dépôt. | `.copilot-tracking/brd-sessions/skwad/research/verify-01-coverage.md` |
| F78 (GAP-V01) | C19, C96 | BR-014, FR-115, FR-118, R-022 | Incorporated | Un enchaînement par événement ou des éléments de suivi créés par l'usine pouvaient déclencher une exécution sans intention humaine. Toute exécution est rattachée à une intention humaine ; la ligne WON'T F52 est précisée. | `.copilot-tracking/brd-sessions/skwad/research/verify-01-coverage.md` |
| F79 (GAP-V02) | C97 | FR-111, FR-112 | Incorporated | Un budget bloquant par exécution existe désormais dans une solution. La lacune est reformulée : la différenciation porte sur les budgets par projet, par équipe et par période, et sur leur application à tous les processus. | `.copilot-tracking/brd-sessions/skwad/research/verify-02-references.md` |
| F80 (GAP-V02) | C98, C100 | BR-002, DD-006 | Incorporated | Une solution fusionne automatiquement une demande relue par un agent ; une autre expose un aperçu temporaire. La validation humaine du résultat observable sur une démonstration par livraison reste propre à Skwad. Lacune reformulée. | `.copilot-tracking/brd-sessions/skwad/research/verify-02-references.md` |
| F81 (GAP-V02) | C99 | DD-011 | Incorporated | Deux rôles existent désormais dans une solution, sans isolement entre équipes. Lacune reformulée : la différenciation porte sur les équipes cloisonnées. | `.copilot-tracking/brd-sessions/skwad/research/verify-02-references.md` |
| F82 (GAP-V02) | C101 | FR-020, FR-143 | Incorporated | Étapes parallèles et appel d'un processus par un autre sont offerts par les trois solutions relues et requis par l'enchaînement du référentiel de craft. FR-020 passe en MUST, FR-143 est ajoutée en MUST (DD-062). | `.copilot-tracking/brd-sessions/skwad/research/verify-02-references.md` |
| F83 (GAP-V02) | C102, C103 | DD-061 | Deferred | Point de reprise lié à une révision du code, limites des contrôles et de la sortie structurée selon l'environnement d'agents. Détails de conception transmis au PRD. | `.copilot-tracking/brd-sessions/skwad/research/verify-02-references.md` |

### Registre des risques (Risk Register)

| ID    | Risque                                                                                                              | Probabilité | Impact | Atténuation                                                                        |
|-------|---------------------------------------------------------------------------------------------------------------------|-------------|--------|------------------------------------------------------------------------------------|
| R-001 | La validation automatisée est contournée par les agents (tests complaisants ou adaptés au code produit).           | Élevée      | Élevé  | Séparer les critères de validation des agents qui produisent le code.             |
| R-002 | Les coûts d'utilisation des modèles d'IA dérivent sans contrôle.                                                    | Moyenne     | Élevé  | Budgets, plafonds et visibilité des coûts par exécution.                           |
| R-003 | L'exécution autonome de code expose des secrets ou l'infrastructure de l'adoptant.                                 | Moyenne     | Élevé  | Isolation des exécutions et gestion stricte des secrets.                           |
| R-004 | Les politiques internes des adoptants imposent une revue de code humaine incompatible avec BR-001.                 | Moyenne     | Élevé  | Preuves de validation et traçabilité auditable ; consulter SH-06.                  |
| R-005 | Le calendrier MVP à 4 mois reste ambitieux pour 87 exigences MUST (62,1 % des 140 FR) et 35 NFR MUST (DD-028, DD-055, DD-062). | Élevée     | Moyen  | Suivi hebdomadaire de l'avancement des MUST ; si, à la revue hebdomadaire, moins de 60 % des MUST sont terminés au 2026-12-15, les MUST de la liste OQ-024 passent en SHOULD dans l'ordre fixé, sur décision DD du sponsor (DD-013, DD-047). |
| R-006 | Les fournisseurs d'IA modifient leurs API, leurs tarifs ou leurs conditions d'usage.                                | Moyenne     | Moyen  | Agnosticisme fournisseur (CON-003).                                                |
| R-007 | La licence AGPL-3.0 freine l'adoption par certaines entreprises.                                                   | Moyenne     | Moyen  | Clarifier les obligations pour un usage interne auto-hébergé.                      |
| R-008 | Des instructions malveillantes contenues dans une intention, une issue ou un fichier du dépôt conduisent un agent à agir hors de son mandat. | Moyenne | Élevé | Contenus traités comme données, isolation, agents sans identifiants de forge, campagne de tests d'injection (NFR-027, NFR-030, NFR-042, NFR-043). |
| R-009 | Les agents producteurs et évaluateurs partagent les mêmes angles morts et valident à tort une livraison. | Moyenne | Élevé | Scénarios indépendants (BR-003), revue indépendante (FR-035), fournisseurs hétérogènes (FR-041), suivi des incidents (FR-060). |
| R-010 | Un environnement d'exécution d'agents ne reporte pas les coûts ou n'offre pas une capacité requise. | Moyenne | Moyen | Coût estimé à partir d'un barème (FR-111) ou échec fermé (FR-112), coût « non mesuré » explicite (FR-051), capacités affichées et vérifiées (FR-074, FR-096), A-007. |
| R-011 | Les profils de qualité TypeScript et Java n'existent pas dans le référentiel et doivent être construits dans le calendrier. | Élevée | Élevé | Profil TypeScript prioritaire avant le MVP (OQ-008), profil Java à la 1.0 (NFR-003). |
| R-012 | Des retours d'échec trop détaillés vers les agents producteurs rendent progressivement les scénarios de validation moins indépendants. | Moyenne | Élevé | Retours limités aux constats, renouvellement des scénarios, audit des accès (BR-003, FR-033). |
| R-013 | Les capacités de supervision riches (éditeur visuel, vue de la flotte) détournent l'effort du flux intention → livraison validée. | Élevée | Moyen | Priorisation DD-015 : ces capacités sont SHOULD (1.0). |
| R-014 | Des sollicitations humaines trop nombreuses ou trop tardives allongent le délai et lassent les porteurs. | Moyenne | Moyen | Deux points d'intervention humaine seulement (DD-003) ; dans les processus enchaînés, une validation par livrable et non par étape interne (DD-050) ; relances et file des décisions (FR-047, FR-064, FR-090). |
| R-015 | Le code source, les prompts et d'éventuelles données personnelles transitent par les journaux et les fournisseurs d'IA. | Moyenne | Élevé | Masquage, rétention configurable (NFR-032), modèles locaux (NFR-015). |
| R-016 | Le projet repose sur un mainteneur unique. | Élevée | Moyen | Documentation vérifiée (NFR-035), qualité skraft-plugin (NFR-033), gouvernance ouverte aux contributeurs (SH-05). |
| R-017 | Des garde-fous désactivables sont désactivés par une mauvaise configuration. | Moyenne | Élevé | Sécurité par défaut et tests de non-régression des réglages par défaut (NFR-027, NFR-029). |
| R-018 | La durée et le coût des quality gates (mutation à 100 % du cœur) allongent le délai de livraison. | Moyenne | Moyen | Mutation différentielle pendant les boucles de correction, complète sur la livraison candidate proposée à la validation (NFR-001, NFR-002) ; suivi de la durée des gates. |
| R-019 | Un échec introduit par le changement est classé à tort comme hérité, ce qui laisse passer une régression. | Faible | Élevé | Classement par nouvelle exécution déterministe du gate sur la révision d'origine (FR-040) ; échecs hérités visibles dans le dossier de preuves (BR-005, DD-021). |
| R-020 | La branche cible évolue entre la validation et la fusion, et une révision différente de celle validée est intégrée. | Élevée | Élevé | Attente de l'intégration continue (FR-106), contrôle de la révision avant fusion (FR-108), mise à jour et nouvelle validation (FR-109, FR-136), statut réinitialisé en mode fusion par l'équipe (FR-110, FR-141), BR-013. |
| R-021 | Sur les dépôts actifs, les nouvelles validations exigées après chaque évolution de la branche cible multiplient les sollicitations du porteur et allongent le délai, d'autant que toute évolution de la branche cible avant la fusion maintient le statut de validation en échec (FR-141). | Élevée | Moyen | Mesure du nombre de nouvelles validations par livraison pendant le MVP ; réexamen de la règle pour les mises à jour sans conflit et plafond de nouvelles validations par livraison (OQ-028). |
| R-022 | Des éléments de suivi créés par l'usine déclenchent une production sans intention humaine ou sont créés en double. | Faible | Élevé | Éléments créés sans libellé de déclenchement (FR-118, AC-168), BR-014, écritures externes idempotentes et vérifiées (NFR-052). |
| R-023 | Un barème de prix inexact fausse le coût estimé, donc l'application des budgets. | Moyenne | Moyen | Coût « estimé » distingué du coût mesuré (FR-111) ; part des livraisons au coût entièrement mesuré suivie (FR-079). |
| R-024 | Les solutions comparables comblent les lacunes du marché plus vite que le calendrier de Skwad : en six semaines, un budget par exécution, une chaîne jusqu'à la fusion et des rôles sont apparus (C97 à C99). | Élevée | Moyen | Relecture des solutions de référence avant chaque jalon ; différenciation recentrée sur la validation humaine du résultat, les budgets d'équipe, l'isolement entre équipes et la boucle d'apprentissage (F79 à F81). |

---

## Questions ouvertes (Open Questions)

| ID    | Question ou lacune                                                                                   | Pourquoi c'est important                    | Responsable       | Date cible | Statut | Justification du report | Phase cible | Source        |
|-------|------------------------------------------------------------------------------------------------------|---------------------------------------------|-------------------|------------|--------|-------------------------|-------------|---------------|
| OQ-001 | Qui sont les relecteurs du BRD ?                                                                    | Requis pour le passage Define → Govern.      | Sébastien DEGODEZ | 2027-04-26 | Deferred | Le sponsor relit seul ; d'autres relecteurs seront désignés avant la 1.0. | Future-Release | BRD discovery |
| OQ-002 | Quels objectifs métier secondaires retenir (adoption, autonomie, qualité, coûts) ?                   | Complète la mesure de valeur au-delà du délai. | Sébastien DEGODEZ | 2026-09-27 | Resolved | –                     | –           | BRD discovery |
| OQ-003 | Quelle échéance, quelle source de mesure et quel responsable pour BG-001 ?                           | Rend BG-001 SMART.                           | Sébastien DEGODEZ | 2026-09-27 | Resolved | –                     | –           | BRD discovery |
| OQ-004 | Les dates de CON-004 sont-elles fixes ou indicatives ?                                              | Détermine la rigueur du découpage MVP.       | Sébastien DEGODEZ | 2026-09-27 | Resolved | –                     | –           | BRD discovery |
| OQ-005 | Quelles obligations réglementaires ou de gouvernance les adoptants européens attendent-ils ?        | Conditionne l'acceptabilité (A-004).         | Sébastien DEGODEZ | 2027-03-26 | Resolved | Hors périmètre : Skwad ne porte aucune exigence liée à la réglementation européenne (DD-060). | – | BRD discovery |
| OQ-006 | Quelle cible définitive retenir pour BG-005, et faut-il ajuster la méthode de comptage des organisations (A-012) ? | La cible de BG-005 (au moins 5 organisations au 2027-04-26) est provisoire (DD-030). | Sébastien DEGODEZ | 2027-02-26 | Deferred | Révision de la cible provisoire à partir des données du MVP. | Operations | BRD discovery |
| OQ-007 | Comment mesurer l'adoption d'un produit auto-hébergé tout en respectant la vie privée des adoptants ? | Conditionne la source de mesure de BG-005.   | Sébastien DEGODEZ | 2026-09-27 | Resolved | – | – | BRD discovery |
| OQ-008 | Quel profil de qualité TypeScript retenir (cartographie cœur et frontières, seuils de mutation et de couverture, contrôles de typage et de lint) ? | Condition de NFR-002, donc du MVP (F31). | Sébastien DEGODEZ | 2026-10-31 | Deferred | Seuil technique relevant de la conception produit (DD-041). | PRD | discover-01 |
| OQ-009 | Quelles langues pour l'interface de Skwad au MVP et à la 1.0 ? | Conditionne NFR-020 et l'adoption. | Sébastien DEGODEZ | 2026-09-27 | Resolved | – | – | discover-01 |
| OQ-010 | Quel niveau OWASP ASVS exiger pour Skwad au MVP et à la 1.0 (proposition : niveau 1 puis niveau 2) ? | Conditionne NFR-029 et l'acceptabilité par SH-06. | Sébastien DEGODEZ | 2026-09-27 | Resolved | – | – | discover-01 |
| OQ-011 | Quel profil d'analyse statique de sécurité appliquer au code livré (catégories et seuils de sévérité) ? Les seuils de vulnérabilités des dépendances et d'accessibilité sont fixés par DD-024. | Le référentiel de qualité ne fixe pas ce seuil (F32) ; conditionne NFR-006. | Sébastien DEGODEZ | 2026-10-31 | Deferred | Seuil technique relevant de la conception produit (DD-041). | PRD | discover-01 |
| OQ-012 | Les décisions d'architecture significatives d'une livraison sont-elles ratifiées par l'usine seule ou soumises, en option, au concepteur d'usine ? | Le référentiel de qualité prévoit une ratification humaine, en tension avec DD-003 (F34). | Sébastien DEGODEZ | 2026-09-27 | Resolved | – | – | discover-01 |
| OQ-013 | Les propositions d'amélioration issues de la boucle d'apprentissage peuvent-elles être appliquées sans approbation du concepteur d'usine ? | Conditionne FR-062 et le rythme de BG-006. | Sébastien DEGODEZ | 2026-09-27 | Resolved | – | – | discover-01 |
| OQ-014 | Quelles durées de conservation par défaut pour les journaux détaillés, les prompts, les dossiers de preuves et l'audit ? | Conditionne NFR-032 et NFR-045. | Sébastien DEGODEZ | 2026-10-31 | Deferred | Seuil technique relevant de la conception produit (DD-041). | PRD | discover-01 |
| OQ-015 | Sur quelle infrastructure les environnements de démonstration sont-ils provisionnés (hôte Skwad, infrastructure de l'équipe) et avec quelle durée de vie par défaut ? | Conditionne FR-043, NFR-011 et A-006. | Sébastien DEGODEZ | 2026-09-27 | Resolved | – | – | discover-01 |
| OQ-016 | Le processus de référence de correction d'anomalie doit-il être disponible dès le MVP ou le processus d'évolution suffit-il ? | Arbitrage de périmètre MVP (FR-016). | Sébastien DEGODEZ | 2026-09-27 | Resolved | – | – | discover-01 |
| OQ-017 | Comment dater la mise en production lorsque le pipeline de l'équipe n'expose pas d'événement de déploiement (la fusion est-elle une approximation acceptable) ? | Conditionne la mesure de BG-001 (FR-076). | Sébastien DEGODEZ | 2026-09-27 | Resolved | – | – | discover-01 |
| OQ-018 | Quelle configuration de référence (processeurs, mémoire, stockage, taille de l'application de référence) retenir pour mesurer NFR-008, NFR-010, NFR-011 et NFR-046 ? | Les seuils de capacité sont fixés (DD-038) ; leur mesure dépend de cette configuration. | Sébastien DEGODEZ | 2026-10-31 | Deferred | Seuil technique relevant de la conception produit (DD-041). | PRD | discover-01 |
| OQ-019 | Skwad et ses livraisons sont-ils mis à disposition sur le marché au sens du CRA, et quel rôle y joue le projet open source ? | Conditionne les obligations de notification et de nomenclature logicielle (F45). | Sébastien DEGODEZ | 2027-03-26 | Resolved | Hors périmètre : Skwad ne porte aucune exigence liée à la réglementation européenne (DD-060). | – | discover-01 |
| OQ-020 | Le signal d'adoption sur consentement (FR-082) doit-il être disponible dès le MVP pour permettre de fixer la cible de BG-005 au 2027-02-26 ? | FR-082 est SHOULD (1.0) alors que la cible de BG-005 dépend des données du MVP. | Sébastien DEGODEZ | 2026-09-27 | Resolved | – | – | discover-01 |
| OQ-021 | Quelle fenêtre de mesure (mois, effectif minimal de livraisons) et quelle période de référence retenir pour BG-001, et quelle justification de la cible de 50 % au regard de A-005 et A-011 ? | BG-001 est SMART mais sa mesure reste imprécise. | Sébastien DEGODEZ | 2026-09-28 | Resolved | – | – | Revue qualité 2026-09-28 |
| OQ-022 | Faut-il reformuler la cible de BG-004 en « aucune requête vers un modèle après l'atteinte du budget (FR-058) » et « coût entièrement mesuré pour 100 % des livraisons (FR-079) » ? | Aligne BG-004 sur FR-058 et FR-079. | Sébastien DEGODEZ | 2026-09-28 | Resolved | – | – | Revue qualité 2026-09-28 |
| OQ-023 | Quel effectif minimal de livraisons par mois retenir pour BG-006, et comment attribuer la progression à la boucle d'apprentissage (FR-063) ? | Isole l'effet de la boucle d'apprentissage. | Sébastien DEGODEZ | 2026-09-28 | Resolved | – | – | Revue qualité 2026-09-28 |
| OQ-024 | Quelle liste ordonnée de MUST rétrograder en SHOULD, et sur quel critère de déclenchement, si le jalon du 2027-01-26 est menacé ? | Rend opérationnelle l'atténuation de R-005 (DD-013, DD-028). | Sébastien DEGODEZ | 2026-11-15 | Deferred | Liste de repli établie avec la planification des lots du MVP (DD-041) ; les MUST ajoutées par la révision 1.1.0 entrent dans son périmètre (DD-055). | Implementation | Revue qualité 2026-09-28 |
| OQ-025 | Faut-il passer les identifiants de parties prenantes au format à trois chiffres (SH-001 à SH-011), par dérogation à la règle de non-renumérotation ? | Harmonise le schéma d'identifiants. | Sébastien DEGODEZ | 2026-09-28 | Resolved | – | – | Revue qualité 2026-09-28 |
| OQ-026 | La prise en charge de GitHub Enterprise Server est-elle confirmée pour la 1.0 (NFR-013) ? | Retire la mention « proposition » de NFR-013. | Sébastien DEGODEZ | 2026-09-28 | Resolved | – | – | Revue qualité 2026-09-28 |
| OQ-027 | Comment mesurer BG-001 pour une intention traitée par des processus enchaînés puis par des éléments de suivi créés par l'usine : depuis l'intention d'origine ou depuis l'étiquetage de chaque élément ? | Conditionne la comparabilité de BG-001 (FR-076) pour les chaînes de spécification (DD-050). | Sébastien DEGODEZ | 2026-10-31 | Deferred | Règle de mesure relevant de la conception produit (DD-041). | PRD | verify-01 |
| OQ-028 | Une mise à jour sans conflit d'une livraison sur une branche cible qui a évolué exige-t-elle toujours une nouvelle validation humaine (FR-136), ou une nouvelle vérification automatique suffit-elle, et faut-il plafonner le nombre de nouvelles validations par livraison au-delà duquel le concepteur d'usine est alerté ? | Arbitre entre BR-013 et le délai (R-021, BG-001). | Sébastien DEGODEZ | 2027-02-26 | Deferred | Règle actuelle : nouvelle validation dans tous les cas (DD-053) ; assouplissement à réévaluer d'après la mesure de R-021 pendant le MVP. | Operations | verify-01 |
| OQ-029 | Quel délai maximal d'attente des vérifications d'intégration continue de l'équipe (FR-106) retenir avant de signaler la livraison au concepteur d'usine ? | Évite une attente indéfinie avant la validation humaine. | Sébastien DEGODEZ | 2026-10-31 | Deferred | Seuil technique relevant de la conception produit (DD-041). | PRD | verify-01 |
| OQ-030 | Comment le porteur déclare-t-il la priorité d'une intention, dont dépend le risque d'une décision (FR-104) ? | Sans déclaration de priorité, le tri par risque de FR-104 reste sans effet (glossaire : risque d'une décision). | Sébastien DEGODEZ | 2026-10-31 | Deferred | Mode de saisie relevant de la conception produit (DD-041, DD-058). | PRD | Revue qualité 2026-09-29 |

---

## Glossaire (Glossary)

| Terme                  | Définition                                                                                                              |
|------------------------|-------------------------------------------------------------------------------------------------------------------------|
| Dark factory           | Usine logicielle dans laquelle des agents d'IA produisent le logiciel sans que des humains n'écrivent ni ne relisent le code. |
| Intention              | Expression, par un humain, du résultat attendu (besoin, fonctionnalité, correction) soumise à l'usine.                  |
| Porteur d'intention    | Personne qui formule l'intention et valide le résultat livré.                                                           |
| Concepteur d'usine     | Personne qui configure la façon dont l'usine transforme une intention en livraison.                                     |
| Opérateur plateforme   | Personne qui installe, configure et administre une instance auto-hébergée.                                              |
| Environnement de démonstration | Environnement où le résultat livré peut être observé et validé par un humain avant la mise en production.       |
| Canal d'entrée         | Outil depuis lequel une intention est soumise et par lequel le porteur d'intention reçoit les retours (GitHub, Slack).  |
| Environnement d'exécution d'agents | Kit logiciel qui exécute les agents d'IA de l'usine (au lancement : GitHub Copilot SDK, Claude Agent SDK).  |
| Observabilité          | Capacité à suivre, expliquer et auditer chaque exécution de l'usine : étapes, décisions, journaux, durées et coûts.      |
| Boucle d'apprentissage | Mécanisme par lequel l'usine exploite ses validations, rejets et incidents pour améliorer ses livraisons suivantes.      |
| Validation au premier essai | Livraison acceptée par le porteur d'intention sans renvoi à l'usine.                                              |
| Processus de fabrication | Graphe versionné d'étapes typées qui décrit comment l'usine transforme une intention en livraison. |
| Étape agent | Étape exécutée par un agent d'IA dans un environnement d'exécution d'agents. |
| Commande déterministe | Étape exécutée sans IA (compilation, tests, analyse) dont le résultat dépend uniquement de ses entrées. |
| Décision humaine | Étape où une personne habilitée répond ; sans réponse, elle échoue fermée (BR-004). |
| Exécution (run) | Instance d'un processus de fabrication pour une intention, avec un cycle de vie et un historique horodatés. |
| Statut d'exécution | État technique d'une exécution (refusée, en cours, en pause, suspendue (budget atteint ou coût non mesurable), arrêtée, en échec, terminée), distinct du verdict de sa livraison ; « refusée » désigne une exécution qui n'a pas démarré faute d'une entrée déclarée (FR-135) ; « en échec » est réservé à l'atteinte de la borne des boucles de correction (FR-034), l'atteinte d'un budget ou un coût non mesurable menant à « suspendue » (FR-058, FR-112) et l'absence de progrès à « arrêtée » (FR-028) |
| Version de processus | Définition figée d'un processus, utilisée sans changement par toute exécution démarrée avec elle. |
| Point de reprise | État enregistré après chaque étape terminée, à partir duquel une exécution peut reprendre. |
| Pilotage | Consigne adressée par le concepteur d'usine à une exécution en cours, sans écriture de code. |
| Bac à sable | Environnement isolé propre à une exécution, sans accès à l'hôte ni aux autres exécutions. |
| Périmètre d'écriture | Ensemble des fichiers qu'une livraison a le droit de modifier dans un projet. |
| Spécification | Description versionnée du résultat attendu, du périmètre et des critères d'acceptation dérivée d'une intention. |
| Scénario de validation | Parcours de bout en bout vérifiant un critère d'acceptation, inaccessible aux agents producteurs (BR-003). |
| Livraison candidate | Changement produit par l'usine qui n'a pas encore franchi la validation automatisée. |
| Quality gate | Contrôle déterministe obligatoire dont l'échec empêche la livraison (BR-005). |
| Profil de qualité | Ensemble des quality gates et seuils applicables à un écosystème (.NET, TypeScript, Java). |
| Cœur et frontières | Cœur : règles métier et leur orchestration ; frontières : transport, persistance, interfaces et intégrations. |
| Test de mutation | Technique qui modifie volontairement le code pour vérifier que les tests détectent ces modifications ; le score est la part des mutations détectées. |
| Test de caractérisation | Test qui capture le comportement actuel d'une base existante avant sa modification. |
| Boucle de correction | Retour d'une livraison candidate en production après l'échec d'un gate, d'un scénario ou de la revue, dans une limite configurée. |
| Revue indépendante | Revue d'une livraison par des agents distincts de ceux qui l'ont produite. |
| Dossier de preuves | Ensemble vérifiable reliant chaque critère d'acceptation à ses scénarios, tests, résultats de gates, révision Git et verdict. |
| Verdict | Conclusion d'une vérification : conforme, non conforme ou non vérifiable ; « non vérifiable » ne vaut jamais « conforme ». |
| Changement prêt à fusionner | Demande de fusion non brouillon dont la livraison est conforme et documentée par son dossier de preuves. |
| Mise en production | Déploiement d'une livraison acceptée par le pipeline existant de l'équipe, déclenché par la fusion. |
| Échec fermé (fail-closed) | Comportement selon lequel une absence de réponse, d'information ou de preuve bloque l'action au lieu de l'autoriser. |
| File des décisions | Liste des décisions humaines attendues d'un utilisateur (clarifications, validations). |
| Vue de la flotte | Vue temps réel des agents actifs, des exécutions et des files d'attente d'une instance. |
| Budget d'IA | Plafond de dépense d'IA fixé par équipe, période, projet ou exécution, bloquant lorsqu'il est atteint (BR-007) ; il s'applique au coût mesuré ou, à défaut, au coût estimé (FR-111, FR-112, FR-138). |
| Proposition d'amélioration | Modification de l'usine suggérée par la boucle d'apprentissage et justifiée par des données, appliquée comme nouvelle version de processus (BR-008). |
| Référence de délai | Délai médian intention → production mesuré par une équipe sur son processus antérieur à l'adoption (BG-001). |
| Provenance | Enregistrement de l'exécution, de l'étape et de l'agent à l'origine de chaque changement livré (BG-002). |
| Nomenclature logicielle (SBOM) | Inventaire formel des composants d'un logiciel et de leurs versions. |
| Signal d'adoption | Donnée anonyme transmise chaque mois, uniquement après activation explicite par l'opérateur plateforme, limitée à un identifiant anonyme d'instance, à la version de Skwad et au nombre d'intentions validées dans le mois (FR-082, FR-099) |
| Domaine réglementé | Domaine d'application soumis à une réglementation sectorielle dont la qualification incombe à l'organisation adoptante (DD-012). |
| Responsable d'équipe | Rôle d'une équipe (FR-069) qui enregistre la référence de délai de son équipe (FR-075) et consulte les indicateurs de son équipe (FR-076 à FR-079, FR-053). |
| Page Indicateurs de l'équipe | Vue de l'interface web qui présente dès le MVP la référence et les indicateurs FR-075 à FR-079 d'une équipe ; le tableau de bord direction (FR-053) la complète à la 1.0. |
| Décision d'architecture significative | Décision qui ajoute, retire ou remplace une dépendance externe, ou qui modifie la frontière entre cœur et frontières, un contrat d'interface publié ou un schéma de données persistant (FR-083, FR-100). |
| Échelle de sévérité des constats de revue | Faible : défaut de forme sans effet sur le comportement ni sur la maintenabilité ; moyenne : défaut qui dégrade la maintenabilité, la lisibilité métier ou la qualité des tests sans comportement erroné observable ; élevée : défaut qui provoque ou masque un comportement erroné, affaiblit un test ou viole une frontière d'architecture ; critique : défaut qui compromet la sécurité, les données ou une règle métier. Les constats de sévérité moyenne ou supérieure bloquent la livraison (FR-035). |
| Intention complète | Intention dont le résultat attendu, le périmètre (composants ou parcours concernés) et le comportement attendu en cas d'erreur sont identifiés sans contradiction ; critère appliqué par FR-005, FR-006 et FR-008. |
| Instance pilote | Instance du sponsor ou instance d'un adoptant volontaire qui communique au mainteneur les indicateurs de la page Indicateurs de l'équipe (FR-075 à FR-079) ; population de mesure de BG-001, BG-003 et BG-006 (DD-043). |
| Contrôle indépendant sur échantillon | Nouvelle vérification, hors de l'usine et par le mainteneur produit, d'un échantillon de livraisons acceptées contre les profils du référentiel skraft-plugin (NFR-001 à NFR-003) ; KPI de qualité de BG-003 (DD-043). |
| Délégué désigné | Porteur d'intention du projet désigné par le porteur ou par le concepteur d'usine pour décider à sa place (FR-048, FR-093). |
| Suppléant | Personne désignée par projet pour recevoir les décisions escaladées (FR-094). |
| Échéance d'escalade | Délai, configuré par projet, au-delà duquel une décision sans réponse est escaladée vers le suppléant (FR-094). |
| Risque d'une décision | Niveau (faible, moyen, élevé) attribué à une décision en attente, déduit de la priorité déclarée de l'intention concernée ; à défaut de priorité déclarée, le niveau est moyen (FR-104). |
| Motif de rejet | Catégorie choisie dans une liste configurable par projet, complétée d'un texte libre ; deux rejets ont le même motif lorsqu'ils portent la même catégorie (FR-046, FR-061). |
| Vérifications d'intégration continue de l'équipe | Contrôles exécutés par la chaîne d'intégration de l'équipe sur la demande de fusion, distincts des quality gates de l'usine (FR-106, FR-107). |
| Livrable documentaire | Livrable d'un processus composé de documents versionnés (cadrage, exigences, découpage) livrés par une demande de fusion, sans environnement de démonstration, et validé par le porteur comme résultat au sens de BR-001 ; aucun humain ne le modifie (FR-114, DD-057). |
| Processus enchaîné | Processus à livrable non-code démarré par l'intégration à la branche cible du livrable accepté du processus précédent, rattaché à la même intention d'origine (FR-115, DD-050) ; il ne produit jamais de changement de code (FR-142, DD-057). |
| Plan d'éléments de suivi | Livrable listant les éléments de suivi à créer dans l'outil de suivi du projet, chacun relié à une exigence du livrable amont ; aucun élément n'est créé avant son acceptation et son intégration à la branche cible (FR-117, FR-118). |
| Action à effet externe irréversible | Action de l'usine hors du dépôt dont l'effet ne peut pas être annulé par un rejet (création d'éléments de suivi, publication) ; elle est précédée d'un plan des effets validé (BR-011, FR-132). |
| Plan des effets | Liste des effets qu'une action irréversible produira, validée avec le livrable qui la prépare, puis recalculée au moment de l'application (FR-132, FR-133). |
| Dérive de plan | Différence entre le plan des effets validé et le plan recalculé au moment de l'application ; elle exige une décision explicite du porteur de l'intention ou d'un délégué désigné (FR-133). |
| Coût estimé | Coût d'une étape calculé par Skwad à partir des volumes consommés rapportés et du barème de prix de l'équipe, lorsque l'environnement d'exécution d'agents ne rapporte pas le coût (FR-111). |
| Barème de prix | Prix unitaires par modèle (par exemple par million de tokens) configurés par l'équipe pour estimer les coûts (FR-111). |
| Taux de réussite automatisée au premier passage | Part des livraisons candidates déclarées conformes sans aucune boucle de correction, distincte du taux de validation humaine au premier essai (FR-131, FR-078). |
| Contraintes du projet | Contraintes d'architecture, conventions et vérifications obligatoires propres à un projet, versionnées avec ses processus et appliquées à la production comme à la revue (FR-129, FR-130, FR-140). |
| Contrôle négatif | Vérification que les scénarios et agents de validation détectent des défauts introduits volontairement dans une copie d'une livraison ; un défaut non détecté est un échappement (FR-125). |
| Environnement d'exécution orphelin | Environnement isolé qui subsiste sans exécution active, par exemple après une panne de l'instance (NFR-051). |
| Outil de suivi du projet | Gestionnaire d'issues du dépôt GitHub rattaché au projet (FR-068, CON-005), dans lequel l'usine crée les éléments de suivi (FR-117, FR-118). |
| Lien nominatif | Lien d'accès qui exige l'authentification de la personne à laquelle il est attribué (NFR-053). |
| Approbation de la demande de fusion | Relecture « Approuver » publiée sur la demande de fusion d'une livraison prête à valider ; elle vaut acceptation lorsqu'elle émane du porteur ou d'un délégué désigné et porte sur la révision prête à valider (FR-120) ; la fusion ne vaut jamais acceptation (FR-089). |

---

## Validation (Sign-Off)

### Liste d'approbation

* Sponsor métier (version 1.1.0) : Sébastien DEGODEZ – APPROVED le 2026-09-30T11:48:12Z (DD-059) ; approuve la révision issue de `verify-01` et, en tant qu'unique relecteur jusqu'à la 1.0 (OQ-001), la complétude des exigences.
* Sponsor métier (version 1.0.0) : Sébastien DEGODEZ – APPROVED le 2026-09-28T20:37:38Z, approbation reconfirmée le 2026-09-28T21:03:03Z sur la version finale (correction éditoriale du résumé exécutif) ; approuve le cas d'affaires, l'alignement stratégique et, en tant qu'unique relecteur jusqu'à la 1.0 (OQ-001), la complétude des exigences.
* Product owner : Non désigné jusqu'à la 1.0 (OQ-001) ; le sponsor assume la relecture.
* Responsable technique : Non désigné jusqu'à la 1.0 (OQ-001) ; le sponsor assume la relecture.
* Responsable qualité : Non désigné jusqu'à la 1.0 (OQ-001) ; le sponsor assume la relecture.
* Juridique et conformité : Non désigné jusqu'à la 1.0 (OQ-001) ; le sponsor assume la relecture.

Date d'approbation : 2026-09-30 (version 1.1.0) ; 2026-09-28 (version 1.0.0).

### Dérogations (Waivers)

Aucune.

### Préparation du transfert (Handoff Readiness)

Liste de préparation du transfert vers le PRD :

* Transfert de la version 1.0.0 archivé (`.copilot-tracking/brd-sessions/skwad/archive/skwad.handoff.v1.0.0.yml`), non consommé ; il est remplacé par le transfert de la 1.1.0 (DD-059).
* Seuils provisoires à fixer par le PRD avant la planification du MVP (échéance 2026-10-31, DD-041) :
  * NFR-002 : profil de qualité TypeScript (OQ-008)
  * NFR-006 : profil d'analyse statique de sécurité du code livré (OQ-011)
  * NFR-008, NFR-010, NFR-011 et NFR-046 : configuration de référence (OQ-018)
  * NFR-032 : durées de conservation par défaut (OQ-014)
* Questions reportées au PRD : OQ-008, OQ-011, OQ-014, OQ-018, OQ-027, OQ-029 et OQ-030 (2026-10-31, DD-041)
* Question reportée à l'implémentation : OQ-024 (liste ordonnée des MUST à rétrograder, 2026-11-15 ; critère de déclenchement fixé par DD-047)
* Questions reportées aux opérations : OQ-006 (révision de la cible de BG-005, 2027-02-26) et OQ-028 (nouvelle validation après une mise à jour sans conflit, 2027-02-26)
* Question reportée à une version ultérieure : OQ-001 (désignation d'autres relecteurs avant la 1.0)
* Hypothèses à valider pendant le MVP : A-003, A-004, A-006 à A-015 (A-007 et A-015 partiellement étayées)
* Détails de conception transmis au PRD par `verify-01` : branche et chemins paramétrés par exécution pour les processus enchaînés (FR-027), profils d'outils par type d'étape, quotas et plafonds par fournisseur, déduplication des événements de canal, commits signés et méthode de fusion imposés par la protection de branche, niveaux de modèles et effort de raisonnement par étape
* Dispositions de recherche : les 78 constats sont confirmés ; `discover-01` (F01 à F59) : 45 intégrés, 5 révisés, 6 reportés, 2 rejetés et 1 conservé comme hypothèse ; `verify-01` (F60 à F78) : 17 intégrés, 1 révisé et 1 reporté
* Approbation : version 1.1.0 APPROVED le 2026-09-30 (DD-059) ; version 1.0.0 APPROVED le 2026-09-28 (DD-048) ; aucune dérogation

Le SHA-256 de l'artefact signé, les comptes d'identifiants, les couvertures de traçabilité et la référence du rapport qualité Govern sont consignés dans le transfert de la version 1.1.0 `.copilot-tracking/brd-sessions/skwad.handoff.yml` ; ils ne figurent pas dans le BRD, où une empreinte serait autoréférente.

---

## Avertissement (Disclaimer)

Avertissement du modèle de BRD, reproduit dans sa langue d'origine :

> [!CAUTION]
> **Disclaimer:** This agent is an assistive tool only.
> It does not provide business approval, regulatory compliance validation, or executive sign-off and does not replace business analysts, stakeholder representatives, compliance teams, or other qualified human reviewers.
> The output consists of suggested business requirements, objectives, and scope definitions to support a user's own business analysis and decision-making.
> All Business Requirements Documents, business objectives, stakeholder analysis, and requirement traceability generated by this tool must be independently reviewed and validated by appropriate business and compliance reviewers before adoption.
> Outputs from this tool do not constitute business approval, requirements sign-off, or stakeholder commitment.

---

## Métadonnées du document (Document Metadata)

* Version du modèle : 1.0.0.
* Modèle canonique : `requirements-author/templates/brd/brd-full.md`.
* Licence : CC-BY 4.0 (Microsoft HVE-Core).
* Attribution : Microsoft HVE-Core Team.
* Historique des versions :
  * 1.0.0 : approuvée le 2026-09-28 (DD-048), SHA-256 `ee668f79e901d383557312978e3ee6334b8e8c69704038b43fa2d1eb101316bb`, conservée dans l'historique Git.
  * 1.1.0-draft.1 : révision ouverte le 2026-09-29 après la vérification de couverture `verify-01` (DD-049 à DD-056).
  * 1.1.0-draft.2 : corrections de la revue qualité Define du 2026-09-29 (FAIL, 1 RISK et 18 CAUTION) et arbitrages du sponsor (DD-051 révisée, DD-053 étendue, DD-057, DD-058).
  * 1.1.0-draft.3 (2026-09-30) : corrections des 6 CAUTION de la revue Define de la draft.2 (APPROVED_WITH_COMMENTS) ; FR-141 alignée sur FR-108 ; revue Govern APPROVED_WITH_COMMENTS et corrections de ses 4 CAUTION de sévérité faible.
  * 1.1.0 : approuvée le 2026-09-30 (DD-059) ; transfert vers le PRD émis.
