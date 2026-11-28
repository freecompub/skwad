# Plan — Skwad – Usine logicielle autonome : PRD du MVP

**Version** : 0.1 — **Statut** : brouillon — **Release** : REL-MVP — **Cadence** : sprint — **PRD** : v1.1 — **Conception** : v0.1

> **Copie de travail** — régénérée depuis `state.yaml` et `refs.yaml` le 2026-11-28, et réécrite à chaque génération. Ne la modifie pas directement : toute correction passe par l'état. Les versions figées, s'il y en a, sont dans `versions/`.

## En bref

| Stories | Prêtes | Tâches | Dont agent | Spikes ouverts | Questions ouvertes |
|---|---|---|---|---|---|
| 94 | 0 | 94 | 0 | 6 | 2 |

## 1. Story map de REL-MVP

| Activité | Tâche de la story map | Stories |
|---|---|---|
| ACT-01 Socle, administration et définition de l'usine | T-000 EP-000 Socle de la plateforme et moteur d'exécution | **aucune story** |
| ACT-01 Socle, administration et définition de l'usine | T-001 EP-001 Administration multi-équipes et audit | US-001 — non prête ; US-002 — non prête ; US-003 — non prête ; US-004 — non prête ; US-005 — non prête ; US-006 — non prête ; US-007 — non prête |
| ACT-01 Socle, administration et définition de l'usine | T-002 EP-002 Définition de l'usine sous forme de fichiers | US-008 — non prête ; US-009 — non prête ; US-010 — non prête ; US-011 — non prête ; US-012 — non prête ; US-013 — non prête ; US-014 — non prête |
| ACT-01 Socle, administration et définition de l'usine | T-003 EP-003 Processus de référence | US-015 — non prête ; US-016 — non prête |
| ACT-02 Réception, clarification et orchestration | T-004 EP-004 Réception et suivi des intentions | US-017 — non prête ; US-018 — non prête ; US-019 — non prête ; US-020 — non prête ; US-021 — non prête |
| ACT-02 Réception, clarification et orchestration | T-005 EP-005 Isolation des exécutions et secrets | US-022 — non prête ; US-023 — non prête |
| ACT-02 Réception, clarification et orchestration | T-006 EP-006 Clarification et dérivation de la spécification | US-024 (squelette) — non prête ; US-025 — non prête ; US-026 — non prête |
| ACT-02 Réception, clarification et orchestration | T-007 EP-007 Orchestration des exécutions | US-027 (squelette) — non prête ; US-028 — non prête ; US-029 — non prête ; US-030 — non prête |
| ACT-02 Réception, clarification et orchestration | T-008 EP-008 Fournisseurs et environnements d'exécution d'agents | US-031 (squelette) — non prête ; US-032 — non prête ; US-033 — non prête ; US-034 — non prête ; US-035 — non prête ; US-036 — non prête ; US-037 — non prête |
| ACT-03 Validation, livraison et fusion | T-012 EP-012 Validation automatisée et dossier de preuves | US-048 (squelette) — non prête ; US-049 — non prête ; US-050 — non prête ; US-051 — non prête ; US-052 — non prête |
| ACT-03 Validation, livraison et fusion | T-013 EP-013 Demande de fusion et démonstration | US-053 (squelette) — non prête ; US-054 — non prête ; US-055 — non prête ; US-056 — non prête ; US-057 — non prête |
| ACT-03 Validation, livraison et fusion | T-014 EP-014 Intégration continue de l'équipe et intégrité de la fusion | US-058 (squelette) — non prête ; US-059 — non prête ; US-060 — non prête ; US-061 — non prête ; US-062 — non prête |
| ACT-03 Validation, livraison et fusion | T-015 EP-015 Mode fusion par l'équipe | US-063 — non prête ; US-064 — non prête |
| ACT-03 Validation, livraison et fusion | T-016 EP-016 Domaines réglementés et signal d'adoption | US-065 — non prête ; US-066 — non prête ; US-067 — non prête ; US-068 — non prête ; US-069 — non prête |
| ACT-03 Validation, livraison et fusion | T-017 EP-017 Validation humaine et file des décisions | US-070 (squelette) — non prête ; US-071 — non prête ; US-072 — non prête ; US-073 — non prête ; US-074 — non prête ; US-075 — non prête ; US-076 — non prête |
| ACT-04 Observabilité, coûts et indicateurs | T-009 EP-009 Chronologie et journaux d'étape | US-038 — non prête ; US-039 — non prête |
| ACT-04 Observabilité, coûts et indicateurs | T-010 EP-010 Coûts et budgets | US-040 — non prête ; US-041 — non prête ; US-042 — non prête ; US-043 — non prête |
| ACT-04 Observabilité, coûts et indicateurs | T-011 EP-011 Contrôle des budgets, suspension et reprise | US-044 — non prête ; US-045 — non prête ; US-046 — non prête ; US-047 — non prête |
| ACT-04 Observabilité, coûts et indicateurs | T-018 EP-018 Délai de l'intention à la mise en production | US-077 — non prête ; US-078 — non prête ; US-079 — non prête ; US-080 — non prête |
| ACT-04 Observabilité, coûts et indicateurs | T-019 EP-019 Provenance et commits externes | US-081 — non prête ; US-082 — non prête ; US-083 — non prête |
| ACT-04 Observabilité, coûts et indicateurs | T-020 EP-020 Indicateurs de l'équipe | US-084 — non prête ; US-085 — non prête ; US-086 — non prête ; US-087 — non prête |
| ACT-05 Boucle d'apprentissage | T-021 EP-021 Boucle d'apprentissage | US-088 — non prête ; US-089 — non prête ; US-090 — non prête ; US-091 — non prête ; US-092 — non prête ; US-093 — non prête ; US-094 — non prête |

## 2. Préparation des stories (Definition of Ready calculée)

| Story | Titre | Voie | FR ou origine | Temps | Taille | Règles | Exemples | Prête | Ce qui manque |
|---|---|---|---|---|---|---|---|---|---|
| [US-001](stories/US-001.md) | EP-001 — enregistrer l'équipe, sans membre ni projet, et lire sa définition de l'usine depuis ce | standard | FR-147, FR-148, FR-149, FR-150 | ouverture | — | 4 | 7 | non | example mapping non fait |
| [US-002](stories/US-002.md) | EP-001 — permettre à l'opérateur plateforme de créer un compte local nominatif, dont le titulaire | standard | FR-151, FR-152, FR-153, FR-154 | ouverture | — | 4 | 6 | non | example mapping non fait |
| [US-003](stories/US-003.md) | EP-001 — conférer le rôle opérateur plateforme au niveau de l'instance, ce rôle valant pour toutes | standard | FR-155, FR-156, FR-157, FR-158 | ouverture | — | 4 | 9 | non | example mapping non fait |
| [US-004](stories/US-004.md) | EP-001 — exiger la preuve de possession de ce compte par une autorisation OAuth GitHub et | standard | FR-159, FR-160, FR-161, FR-162 | ouverture | — | 4 | 6 | non | example mapping non fait |
| [US-005](stories/US-005.md) | EP-001 — permettre à un utilisateur de dissocier ses propres comptes externes, et à l'opérateur | standard | FR-163, FR-164, FR-165, FR-166 | ouverture | — | 4 | 8 | non | example mapping non fait |
| [US-006](stories/US-006.md) | EP-001 — attribuer, dans l'entrée d'audit correspondante, chaque commit intégré à l'utilisateur | standard | FR-167, FR-168, FR-169, FR-170 | ouverture | — | 4 | 7 | non | example mapping non fait |
| [US-007](stories/US-007.md) | EP-001 — produire un fichier au format JSON Lines contenant toutes les entrées qui satisfont les | standard | FR-171 | fin | — | 1 | 2 | non | example mapping non fait |
| [US-008](stories/US-008.md) | EP-002 — fil traceur : lire la définition de l'usine d'une équipe depuis un ou plusieurs fichiers | standard | FR-014, FR-016 | ouverture | — | 2 | 3 | non | example mapping non fait |
| [US-009](stories/US-009.md) | EP-002 — assembler la définition applicable à un projet par niveaux successifs : valeurs fournies | standard | FR-015, FR-017, FR-018, FR-019 | ouverture | — | 4 | 5 | non | example mapping non fait |
| [US-010](stories/US-010.md) | EP-002 — un changement intégré au dépôt d'usine n'a pas été approuvé par un utilisateur ayant le | standard | FR-020, FR-021, FR-022, FR-023 | ouverture | — | 4 | 6 | non | example mapping non fait |
| [US-011](stories/US-011.md) | EP-002 — une exécution démarre, l'usine doit figer pour toute sa durée la version active de la | standard | FR-024, FR-025, FR-026, FR-027 | ouverture | — | 4 | 5 | non | example mapping non fait |
| [US-012](stories/US-012.md) | EP-002 — publier la documentation de chaque type de fichier et de chaque champ de la définition de | standard | FR-028, FR-029, FR-030, FR-081 | ouverture | — | 4 | 6 | non | example mapping non fait |
| [US-013](stories/US-013.md) | EP-002 — permettre de déclarer, pour chaque étape, la structure de son résultat (issue et champs | standard | FR-082, FR-083, FR-084, FR-085 | ouverture | — | 4 | 7 | non | example mapping non fait |
| [US-014](stories/US-014.md) | EP-002 — permettre de déclarer, pour chaque étape, le traitement de son échec : un nombre borné de | standard | FR-086, FR-281, FR-295, FR-297 | ouverture | — | 4 | 7 | non | example mapping non fait |
| [US-015](stories/US-015.md) | EP-003 — fournir un processus de référence d'évolution d'une base de code existante, applicable | standard | FR-032, FR-033, FR-034, FR-035 | ouverture | — | 4 | 5 | non | example mapping non fait |
| [US-016](stories/US-016.md) | EP-003 — sélectionner le processus d'une intention selon les règles de sélection déclarées dans la | standard | FR-036, FR-037 | ouverture | — | 2 | 3 | non | example mapping non fait |
| [US-017](stories/US-017.md) | EP-004 — fil traceur : enregistrer une intention rattachée à ce projet et à cette issue | standard | FR-001 | ouverture | — | 1 | 3 | non | example mapping non fait |
| [US-018](stories/US-018.md) | EP-004 — enregistrer une intention rattachée à ce projet et à ce message | standard | FR-002, FR-003, FR-004, FR-005 | ouverture | — | 4 | 5 | non | example mapping non fait ; 1 règle(s) sans exemple |
| [US-019](stories/US-019.md) | EP-004 — publier sur son canal d'origine un message indiquant le nouvel état et le lien de la page | standard | FR-006, FR-007, FR-008, FR-009 | ouverture | — | 4 | 6 | non | example mapping non fait ; 2 règle(s) sans exemple |
| [US-020](stories/US-020.md) | EP-004 — maintenir au plus une intention active par demande source, y compris lorsque l'événement | standard | FR-010, FR-011, FR-012, FR-013 | ouverture | — | 4 | 4 | non | example mapping non fait |
| [US-021](stories/US-021.md) | EP-004 — consigner cet événement dans l'historique de l'intention sans modifier l'état de | standard | FR-031 | ouverture | — | 1 | 1 | non | example mapping non fait |
| [US-022](stories/US-022.md) | EP-005 — exécuter chaque étape agent et chaque commande déterministe dans un environnement isolé | standard | FR-055, FR-056, FR-057, FR-058 | ouverture | — | 4 | 7 | non | example mapping non fait |
| [US-023](stories/US-023.md) | EP-005 — une exécution passe au statut terminée, arrêtée ou en échec, l'usine doit libérer son | standard | FR-059, FR-060, FR-061, FR-062 | ouverture | — | 4 | 6 | non | example mapping non fait |
| [US-024](stories/US-024.md) | EP-006 — fil traceur : une intention est reçue, l'usine doit vérifier, avant toute étape de | standard | FR-038, FR-041, FR-043 | ouverture | — | 3 | 4 | non | example mapping non fait |
| [US-025](stories/US-025.md) | EP-006 — rattacher la réponse à l'intention et relancer la vérification de complétude de FR-038 | standard | FR-039, FR-040, FR-042, FR-044 | milieu | — | 4 | 6 | non | example mapping non fait |
| [US-026](stories/US-026.md) | EP-006 — un critère d'acceptation ne peut être relié à aucun scénario de validation exécutable | standard | FR-045 | milieu | — | 1 | 1 | non | example mapping non fait |
| [US-027](stories/US-027.md) | EP-007 — fil traceur : la production d'une intention démarre, l'usine doit créer une exécution | standard | FR-046 | ouverture | — | 1 | 2 | non | example mapping non fait |
| [US-028](stories/US-028.md) | EP-007 — afficher séparément le statut d'une exécution (en attente, en cours, suspendue, arrêtée | standard | FR-047, FR-048, FR-049, FR-050 | milieu | — | 4 | 5 | non | example mapping non fait |
| [US-029](stories/US-029.md) | EP-007 — l'instance redémarre, l'usine doit reprendre automatiquement chaque exécution qui était | standard | FR-051, FR-052, FR-053, FR-054 | milieu | — | 4 | 6 | non | example mapping non fait |
| [US-030](stories/US-030.md) | EP-007 — une exécution atteint un départ en parallèle, l'usine doit exécuter ses branches | standard | FR-296, FR-298 | milieu | — | 2 | 4 | non | example mapping non fait |
| [US-031](stories/US-031.md) | EP-008 — fil traceur : pouvoir exécuter toute étape agent avec GitHub Copilot SDK ou avec Claude | standard | FR-172 | ouverture | — | 1 | 2 | non | example mapping non fait |
| [US-032](stories/US-032.md) | EP-008 — permettre de déclarer dans la définition de l'usine, au niveau de l'équipe ou d'un | standard | FR-173, FR-174, FR-175, FR-176 | milieu | — | 4 | 7 | non | example mapping non fait |
| [US-033](stories/US-033.md) | EP-008 — permettre de déclarer, pour un fournisseur, un ou plusieurs comptes d'IA de l'équipe ou | standard | FR-177, FR-178, FR-179, FR-180 | milieu | — | 4 | 7 | non | example mapping non fait |
| [US-034](stories/US-034.md) | EP-008 — permettre de déclarer, pour chaque compte d'IA, pour un groupe de comptes qui partagent | standard | FR-181, FR-182, FR-183, FR-184 | milieu | — | 4 | 4 | non | example mapping non fait |
| [US-035](stories/US-035.md) | EP-008 — Pendant qu'aucun compte d'IA éligible (FR-182) ne peut servir une étape agent, l'usine | standard | FR-185, FR-186, FR-187, FR-188 | milieu | — | 4 | 7 | non | example mapping non fait |
| [US-036](stories/US-036.md) | EP-008 — consigner dans la chronologie de l'exécution, pour chaque étape agent, l'environnement | standard | FR-189, FR-190, FR-191, FR-283 | milieu | — | 4 | 4 | non | example mapping non fait |
| [US-037](stories/US-037.md) | EP-008 — appliquer aux exécutions d'un projet le délai maximal d'attente d'un compte d'IA fixé | standard | FR-284 | milieu | — | 1 | 2 | non | example mapping non fait |
| [US-038](stories/US-038.md) | EP-009 — Chronologie : afficher, sur la page de chaque exécution, une chronologie horodatée de ses | standard | FR-192, FR-193, FR-194 | milieu | — | 3 | 4 | non | example mapping non fait |
| [US-039](stories/US-039.md) | EP-009 — Journaux d'étape : enregistrer pour chaque étape un journal contenant, pour une étape | standard | FR-195, FR-196, FR-197 | milieu | — | 3 | 5 | non | example mapping non fait |
| [US-040](stories/US-040.md) | EP-010 — Coûts : calculer et afficher le coût d'IA de chaque étape agent et ses totaux par modèle | standard | FR-198, FR-199, FR-200, FR-201 | milieu | — | 4 | 8 | non | example mapping non fait |
| [US-041](stories/US-041.md) | EP-010 — Coûts : une définition affecte une étape agent d'un processus actif à un modèle sans | standard | FR-202 | milieu | — | 1 | 1 | non | example mapping non fait |
| [US-042](stories/US-042.md) | EP-010 — Budgets : permettre à l'opérateur plateforme de fixer, depuis l'interface web ou l'API, le | standard | FR-203, FR-204, FR-205, FR-206 | milieu | — | 4 | 5 | non | example mapping non fait |
| [US-043](stories/US-043.md) | EP-010 — Budgets : contrôler les budgets d'étape, d'exécution et de projet et estimer les coûts | standard | FR-207 | milieu | — | 1 | 2 | non | example mapping non fait |
| [US-044](stories/US-044.md) | EP-011 — Contrôle et suspension : Pendant qu'une étape agent est en cours, l'usine doit ajouter | standard | FR-208, FR-209, FR-210, FR-211 | milieu | — | 4 | 7 | non | example mapping non fait |
| [US-045](stories/US-045.md) | EP-011 — Contrôle et suspension : le coût d'une étape agent ne peut être ni mesuré ni estimé au | standard | FR-212, FR-213, FR-214 | milieu | — | 3 | 3 | non | example mapping non fait |
| [US-046](stories/US-046.md) | EP-011 — Reprise et notifications : la reprise d'une exécution suspendue pour budget atteint ou | standard | FR-215, FR-216, FR-285, FR-286 | milieu | — | 4 | 5 | non | example mapping non fait |
| [US-047](stories/US-047.md) | EP-011 — Reprise et notifications : une exécution démarre alors que le budget de son projet ou de | standard | FR-287, FR-294 | milieu | — | 2 | 2 | non | example mapping non fait |
| [US-048](stories/US-048.md) | EP-012 — fil traceur : exécuter sur chaque livraison candidate tous les quality gates obligatoires | standard | FR-063, FR-072 | ouverture | — | 2 | 3 | non | example mapping non fait |
| [US-049](stories/US-049.md) | EP-012 — classer chaque échec de gate comme introduit par le changement, hérité ou dû à | standard | FR-064, FR-065, FR-066, FR-067 | milieu | — | 4 | 9 | non | example mapping non fait |
| [US-050](stories/US-050.md) | EP-012 — un échec bloquant persiste à l'issue de la dernière boucle de correction autorisée, alors | standard | FR-068, FR-069, FR-070, FR-071 | milieu | — | 4 | 7 | non | example mapping non fait |
| [US-051](stories/US-051.md) | EP-012 — une pièce attendue du dossier de preuves manque, alors l'usine doit déclarer la livraison | standard | FR-073, FR-074, FR-075, FR-076 | milieu | — | 4 | 4 | non | example mapping non fait |
| [US-052](stories/US-052.md) | EP-012 — désigner comme porteur de chaque intention de correction créée automatiquement le | standard | FR-077, FR-078, FR-079, FR-080 | milieu | — | 4 | 5 | non | example mapping non fait |
| [US-053](stories/US-053.md) | EP-013 — fil traceur : l'usine pousse le premier commit d'une exécution de code, l'usine doit le | standard | FR-087, FR-093, FR-095 | ouverture | — | 3 | 6 | non | example mapping non fait |
| [US-054](stories/US-054.md) | EP-013 — Demande de fusion : maintenir dans la description de la demande de fusion le lien de la | standard | FR-088, FR-089, FR-090, FR-091 | milieu | — | 4 | 5 | non | example mapping non fait |
| [US-055](stories/US-055.md) | EP-013 — Demande de fusion : une exécution est déclarée en échec, l'usine doit laisser sa demande | standard | FR-092 | milieu | — | 1 | 1 | non | example mapping non fait |
| [US-056](stories/US-056.md) | EP-013 — Démonstration : la validation automatisée d'une livraison de code rend un verdict | standard | FR-094, FR-096, FR-097, FR-098 | ouverture | — | 4 | 6 | non | example mapping non fait |
| [US-057](stories/US-057.md) | EP-013 — Démonstration : rejouer les scénarios de validation sur l'environnement de démonstration | standard | FR-099, FR-100, FR-101 | milieu | — | 3 | 6 | non | example mapping non fait |
| [US-058](stories/US-058.md) | EP-014 — fil traceur : Là où le projet est en mode fusion par l'usine, lorsque l'acceptation du | standard | FR-109, FR-110 | ouverture | — | 2 | 3 | non | example mapping non fait |
| [US-059](stories/US-059.md) | EP-014 — Intégration continue de l'équipe : attendre la conclusion des vérifications d'intégration | standard | FR-102, FR-103, FR-104, FR-105 | milieu | — | 4 | 9 | non | example mapping non fait |
| [US-060](stories/US-060.md) | EP-014 — Intégration continue de l'équipe : un échec d'une vérification de l'équipe est classé dû à | standard | FR-106 | milieu | — | 1 | 1 | non | example mapping non fait |
| [US-061](stories/US-061.md) | EP-014 — Fusion et intégrité de la révision : permettre au concepteur d'usine de choisir, par | standard | FR-107, FR-108, FR-111, FR-112 | fin | — | 4 | 6 | non | example mapping non fait |
| [US-062](stories/US-062.md) | EP-014 — Fusion et intégrité de la révision : la révision fusionnable d'une livraison diffère de la | standard | FR-113, FR-114 | milieu | — | 2 | 2 | non | example mapping non fait |
| [US-063](stories/US-063.md) | EP-015 — Là où le projet est en mode fusion par l'équipe, l'usine doit publier sur la demande de | standard | FR-115, FR-116, FR-117, FR-118 | milieu | — | 4 | 6 | non | example mapping non fait |
| [US-064](stories/US-064.md) | EP-015 — signaler au concepteur d'usine, à l'activation de la définition et avant chaque passage | standard | FR-119, FR-120, FR-282 | fin | — | 3 | 4 | non | example mapping non fait |
| [US-065](stories/US-065.md) | EP-016 — fil traceur : maintenir le signal d'adoption désactivé à l'installation et après toute | standard | FR-272, FR-275 | ouverture | — | 2 | 3 | non | example mapping non fait |
| [US-066](stories/US-066.md) | EP-016 — exiger qu'il indique explicitement si le projet relève d'un domaine réglementé et, le cas | standard | FR-267, FR-268, FR-269, FR-270 | milieu | — | 4 | 6 | non | example mapping non fait |
| [US-067](stories/US-067.md) | EP-016 — Pendant qu'un projet est déclaré comme relevant d'un domaine réglementé, l'usine doit | standard | FR-271, FR-273, FR-274, FR-276 | milieu | — | 4 | 7 | non | example mapping non fait |
| [US-068](stories/US-068.md) | EP-016 — générer l'identifiant anonyme d'instance de façon aléatoire, sans le dériver d'aucune | standard | FR-277, FR-278, FR-279, FR-280 | ouverture | — | 4 | 6 | non | example mapping non fait |
| [US-069](stories/US-069.md) | EP-016 — espacer ses tentatives d'intervalles strictement croissants | standard | FR-293 | milieu | — | 1 | 1 | non | example mapping non fait |
| [US-070](stories/US-070.md) | EP-017 — fil traceur : ouvrir une demande de validation portant sur la révision Git présentée et | standard | FR-121, FR-124, FR-128 | ouverture | — | 3 | 6 | non | example mapping non fait |
| [US-071](stories/US-071.md) | EP-017 — joindre au message « livraison prête à valider » publié dans le fil d'origine un bouton « | standard | FR-122, FR-123, FR-125, FR-126 | milieu | — | 4 | 6 | non | example mapping non fait |
| [US-072](stories/US-072.md) | EP-017 — le porteur ou un délégué désigné publie sur le canal d'origine, pendant qu'une demande de | standard | FR-127, FR-129, FR-130, FR-131 | milieu | — | 4 | 4 | non | example mapping non fait ; 1 règle(s) sans exemple |
| [US-073](stories/US-073.md) | EP-017 — une décision vise une révision qui n'est pas celle de la demande de validation ouverte | standard | FR-132, FR-133, FR-134, FR-135 | milieu | — | 4 | 6 | non | example mapping non fait |
| [US-074](stories/US-074.md) | EP-017 — une nouvelle exécution démarre après un rejet, l'usine doit lui allouer une nouvelle | standard | FR-136, FR-137, FR-138, FR-139 | milieu | — | 4 | 5 | non | example mapping non fait ; 1 règle(s) sans exemple |
| [US-075](stories/US-075.md) | EP-017 — appliquer le délai de relance déclaré dans la définition de l'usine de l'équipe ou du | standard | FR-140, FR-141, FR-142, FR-143 | fin | — | 4 | 5 | non | example mapping non fait |
| [US-076](stories/US-076.md) | EP-017 — l'enregistrer de façon durable avant d'en publier la confirmation ou d'en déclencher les | standard | FR-144, FR-145, FR-146 | milieu | — | 3 | 3 | non | example mapping non fait |
| [US-077](stories/US-077.md) | EP-018 — fil traceur : l'enregistrer et l'afficher sur la page Indicateurs de l'équipe | standard | FR-240, FR-242 | ouverture | — | 2 | 4 | non | example mapping non fait |
| [US-078](stories/US-078.md) | EP-018 — Référence de délai : afficher la mention « référence manquante » à la place de l'écart sur | standard | FR-241 | ouverture | — | 1 | 1 | non | example mapping non fait |
| [US-079](stories/US-079.md) | EP-018 — Datation de la mise en production : permettre au concepteur d'usine de déclarer, par | standard | FR-243, FR-244, FR-245, FR-246 | milieu | — | 4 | 6 | non | example mapping non fait |
| [US-080](stories/US-080.md) | EP-018 — Délai intention → mise en production : calculer, par équipe et par période, le délai | standard | FR-247, FR-248, FR-250, FR-251 | milieu | — | 4 | 5 | non | example mapping non fait |
| [US-081](stories/US-081.md) | EP-019 — fil traceur : l'usine pousse un commit sur une branche dédiée, l'usine doit inscrire au | standard | FR-252, FR-259 | milieu | — | 2 | 2 | non | example mapping non fait |
| [US-082](stories/US-082.md) | EP-019 — afficher, pour chaque commit d'une livraison, l'exécution, l'étape et l'agent inscrits au | standard | FR-253, FR-254, FR-255, FR-256 | milieu | — | 4 | 7 | non | example mapping non fait |
| [US-083](stories/US-083.md) | EP-019 — un concepteur d'usine ou un opérateur plateforme de l'équipe demande la restauration | standard | FR-257, FR-258 | milieu | — | 2 | 2 | non | example mapping non fait |
| [US-084](stories/US-084.md) | EP-020 — Validation au premier essai : calculer, par équipe et par période, le taux de validation | standard | FR-260 | milieu | — | 1 | 3 | non | example mapping non fait |
| [US-085](stories/US-085.md) | EP-020 — Budgets et coûts : calculer, par équipe et par période, la part des exécutions ayant pris | standard | FR-261, FR-262, FR-263 | milieu | — | 3 | 4 | non | example mapping non fait |
| [US-086](stories/US-086.md) | EP-020 — Page Indicateurs et export : présenter aux membres d'une équipe une page Indicateurs de | standard | FR-264, FR-265, FR-266, FR-288 | milieu | — | 4 | 7 | non | example mapping non fait |
| [US-087](stories/US-087.md) | EP-020 — Page Indicateurs et export : compter comme lignes livrées d'une livraison les lignes | standard | FR-289, FR-290, FR-291, FR-292 | milieu | — | 4 | 4 | non | example mapping non fait |
| [US-088](stories/US-088.md) | EP-021 — fil traceur : une exécution passe au statut terminée, en échec ou arrêtée, l'usine doit | standard | FR-217, FR-221 | milieu | — | 2 | 3 | non | example mapping non fait |
| [US-089](stories/US-089.md) | EP-021 — Données d'apprentissage : l'ajouter aux données d'apprentissage de la livraison avec la | standard | FR-218, FR-219, FR-220 | milieu | — | 3 | 5 | non | example mapping non fait |
| [US-090](stories/US-090.md) | EP-021 — Déclenchement de l'analyse : le nombre de livraisons rejetées avec une même catégorie de | standard | FR-222, FR-223, FR-224, FR-225 | fin | — | 4 | 8 | non | example mapping non fait |
| [US-091](stories/US-091.md) | EP-021 — Analyse et contenu de la proposition : conduire chaque analyse d'amélioration par une | standard | FR-226, FR-227, FR-228, FR-229 | fin | — | 4 | 5 | non | example mapping non fait |
| [US-092](stories/US-092.md) | EP-021 — Analyse et contenu de la proposition : écrire chaque modification retenue dans le fichier | standard | FR-230, FR-231, FR-232, FR-233 | fin | — | 4 | 6 | non | example mapping non fait |
| [US-093](stories/US-093.md) | EP-021 — Soumission, application et retour arrière : une proposition d'amélioration est prête et | standard | FR-234, FR-235, FR-236, FR-237 | fin | — | 4 | 7 | non | example mapping non fait |
| [US-094](stories/US-094.md) | EP-021 — Effet et objectif GOAL-006 : afficher, sur la page de chaque proposition appliquée, pour | standard | FR-238, FR-239 | fin | — | 2 | 3 | non | example mapping non fait |

## 3. Tâches

_Quand les agents réalisent les tâches, la taille mesure le risque (allers-retours, attention humaine), pas l'effort de codage. Le risque est calculé depuis les données de la tâche ; l'attention prévue est en minutes de validation, de réponses et de revue humaines._

| Tâche | Type | Titre | Story | Éléments | Taille | Risque calculé | Attention prévue | Affectation | Dépend de | Itération | Statut |
|---|---|---|---|---|---|---|---|---|---|---|---|
| [TK-001](tasks/TK-001.md) *(proposé)* | dev | EP-001 — enregistrer l'équipe, sans membre ni projet, et lire sa définition de l'usine depuis ce | US-001 | Contexte Identité et audit | M | M | 70 min | humain | — | IT-1 | proposé |
| [TK-002](tasks/TK-002.md) *(proposé)* | dev | EP-001 — permettre à l'opérateur plateforme de créer un compte local nominatif, dont le titulaire | US-002 | Contexte Identité et audit | M | M | 70 min | humain | — | IT-1 | proposé |
| [TK-003](tasks/TK-003.md) *(proposé)* | dev | EP-001 — conférer le rôle opérateur plateforme au niveau de l'instance, ce rôle valant pour toutes | US-003 | Contexte Identité et audit | M | M | 70 min | humain | — | IT-1 | proposé |
| [TK-004](tasks/TK-004.md) *(proposé)* | dev | EP-001 — exiger la preuve de possession de ce compte par une autorisation OAuth GitHub et | US-004 | Contexte Identité et audit | M | M | 70 min | humain | — | IT-1 | proposé |
| [TK-005](tasks/TK-005.md) *(proposé)* | dev | EP-001 — permettre à un utilisateur de dissocier ses propres comptes externes, et à l'opérateur | US-005 | Contexte Identité et audit | M | M | 70 min | humain | — | IT-1 | proposé |
| [TK-006](tasks/TK-006.md) *(proposé)* | dev | EP-001 — attribuer, dans l'entrée d'audit correspondante, chaque commit intégré à l'utilisateur | US-006 | Contexte Identité et audit | M | M | 70 min | humain | — | IT-1 | proposé |
| [TK-007](tasks/TK-007.md) *(proposé)* | dev | EP-001 — produire un fichier au format JSON Lines contenant toutes les entrées qui satisfont les | US-007 | Contexte Identité et audit | S | S | 45 min | humain | — | IT-6 | proposé |
| [TK-008](tasks/TK-008.md) *(proposé)* | dev | EP-002 — Fil traceur : lire la définition de l'usine d'une équipe depuis un ou plusieurs fichiers | US-008 | Contexte Usine | S | S | 45 min | humain | — | IT-1 | proposé |
| [TK-009](tasks/TK-009.md) *(proposé)* | dev | EP-002 — assembler la définition applicable à un projet par niveaux successifs : valeurs fournies | US-009 | Contexte Usine | M | M | 70 min | humain | — | IT-1 | proposé |
| [TK-010](tasks/TK-010.md) *(proposé)* | dev | EP-002 — un changement intégré au dépôt d'usine n'a pas été approuvé par un utilisateur ayant le | US-010 | Contexte Usine | M | M | 70 min | humain | — | IT-1 | proposé |
| [TK-011](tasks/TK-011.md) *(proposé)* | dev | EP-002 — une exécution démarre, l'usine doit figer pour toute sa durée la version active de la | US-011 | Contexte Usine | M | M | 70 min | humain | — | IT-1 | proposé |
| [TK-012](tasks/TK-012.md) *(proposé)* | dev | EP-002 — publier la documentation de chaque type de fichier et de chaque champ de la définition de | US-012 | Contexte Usine | M | M | 70 min | humain | — | IT-1 | proposé |
| [TK-013](tasks/TK-013.md) *(proposé)* | dev | EP-002 — permettre de déclarer, pour chaque étape, la structure de son résultat (issue et champs | US-013 | Contexte Usine | M | M | 70 min | humain | — | IT-1 | proposé |
| [TK-014](tasks/TK-014.md) *(proposé)* | dev | EP-002 — permettre de déclarer, pour chaque étape, le traitement de son échec : un nombre borné de | US-014 | Contexte Usine | M | M | 70 min | humain | — | IT-1 | proposé |
| [TK-015](tasks/TK-015.md) *(proposé)* | dev | EP-003 — fournir un processus de référence d'évolution d'une base de code existante, applicable | US-015 | Contexte Usine | M | M | 70 min | humain | — | IT-1 | proposé |
| [TK-016](tasks/TK-016.md) *(proposé)* | dev | EP-003 — sélectionner le processus d'une intention selon les règles de sélection déclarées dans la | US-016 | Contexte Usine | S | S | 45 min | humain | — | IT-1 | proposé |
| [TK-017](tasks/TK-017.md) *(proposé)* | dev | EP-004 — Fil traceur : enregistrer une intention rattachée à ce projet et à cette issue | US-017 | Contexte Intentions | S | S | 45 min | humain | — | IT-1 | proposé |
| [TK-018](tasks/TK-018.md) *(proposé)* | dev | EP-004 — enregistrer une intention rattachée à ce projet et à ce message | US-018 | Contexte Intentions | M | M | 70 min | humain | — | IT-1 | proposé |
| [TK-019](tasks/TK-019.md) *(proposé)* | dev | EP-004 — publier sur son canal d'origine un message indiquant le nouvel état et le lien de la page | US-019 | Contexte Intentions | M | M | 70 min | humain | — | IT-1 | proposé |
| [TK-020](tasks/TK-020.md) *(proposé)* | dev | EP-004 — maintenir au plus une intention active par demande source, y compris lorsque l'événement | US-020 | Contexte Intentions | M | M | 70 min | humain | — | IT-1 | proposé |
| [TK-021](tasks/TK-021.md) *(proposé)* | dev | EP-004 — consigner cet événement dans l'historique de l'intention sans modifier l'état de | US-021 | Contexte Intentions | S | S | 45 min | humain | — | IT-1 | proposé |
| [TK-022](tasks/TK-022.md) *(proposé)* | dev | EP-005 — exécuter chaque étape agent et chaque commande déterministe dans un environnement isolé | US-022 | Contexte Exécution | M | M | 70 min | humain | — | IT-1 | proposé |
| [TK-023](tasks/TK-023.md) *(proposé)* | dev | EP-005 — une exécution passe au statut terminée, arrêtée ou en échec, l'usine doit libérer son | US-023 | Contexte Exécution | M | M | 70 min | humain | — | IT-1 | proposé |
| [TK-024](tasks/TK-024.md) *(proposé)* | dev | EP-006 — Fil traceur : une intention est reçue, l'usine doit vérifier, avant toute étape de | US-024 | Contexte Intentions | S | S | 45 min | humain | — | IT-1 | proposé |
| [TK-025](tasks/TK-025.md) *(proposé)* | dev | EP-006 — rattacher la réponse à l'intention et relancer la vérification de complétude de FR-038 | US-025 | Contexte Intentions | M | M | 70 min | humain | — | IT-2 | proposé |
| [TK-026](tasks/TK-026.md) *(proposé)* | dev | EP-006 — un critère d'acceptation ne peut être relié à aucun scénario de validation exécutable | US-026 | Contexte Intentions | S | S | 45 min | humain | — | IT-2 | proposé |
| [TK-027](tasks/TK-027.md) *(proposé)* | dev | EP-007 — Fil traceur : la production d'une intention démarre, l'usine doit créer une exécution | US-027 | Contexte Exécution | S | S | 45 min | humain | — | IT-1 | proposé |
| [TK-028](tasks/TK-028.md) *(proposé)* | dev | EP-007 — afficher séparément le statut d'une exécution (en attente, en cours, suspendue, arrêtée | US-028 | Contexte Exécution | M | M | 70 min | humain | — | IT-2 | proposé |
| [TK-029](tasks/TK-029.md) *(proposé)* | dev | EP-007 — l'instance redémarre, l'usine doit reprendre automatiquement chaque exécution qui était | US-029 | Contexte Exécution | L | L | 95 min | humain | — | IT-2 | proposé |
| [TK-030](tasks/TK-030.md) *(proposé)* | dev | EP-007 — une exécution atteint un départ en parallèle, l'usine doit exécuter ses branches | US-030 | Contexte Exécution | S | S | 45 min | humain | — | IT-2 | proposé |
| [TK-031](tasks/TK-031.md) *(proposé)* | dev | EP-008 — Fil traceur : pouvoir exécuter toute étape agent avec GitHub Copilot SDK ou avec Claude | US-031 | Contexte Modèles et coûts | M | M | 70 min | humain | — | IT-1 | proposé |
| [TK-032](tasks/TK-032.md) *(proposé)* | dev | EP-008 — permettre de déclarer dans la définition de l'usine, au niveau de l'équipe ou d'un | US-032 | Contexte Modèles et coûts | M | M | 70 min | humain | — | IT-2 | proposé |
| [TK-033](tasks/TK-033.md) *(proposé)* | dev | EP-008 — permettre de déclarer, pour un fournisseur, un ou plusieurs comptes d'IA de l'équipe ou | US-033 | Contexte Modèles et coûts | M | M | 70 min | humain | — | IT-2 | proposé |
| [TK-034](tasks/TK-034.md) *(proposé)* | dev | EP-008 — permettre de déclarer, pour chaque compte d'IA, pour un groupe de comptes qui partagent | US-034 | Contexte Modèles et coûts | M | M | 70 min | humain | — | IT-2 | proposé |
| [TK-035](tasks/TK-035.md) *(proposé)* | dev | EP-008 — Pendant qu'aucun compte d'IA éligible (FR-182) ne peut servir une étape agent, l'usine | US-035 | Contexte Modèles et coûts | M | M | 70 min | humain | — | IT-2 | proposé |
| [TK-036](tasks/TK-036.md) *(proposé)* | dev | EP-008 — consigner dans la chronologie de l'exécution, pour chaque étape agent, l'environnement | US-036 | Contexte Modèles et coûts | M | M | 70 min | humain | — | IT-2 | proposé |
| [TK-037](tasks/TK-037.md) *(proposé)* | dev | EP-008 — appliquer aux exécutions d'un projet le délai maximal d'attente d'un compte d'IA fixé | US-037 | Contexte Modèles et coûts | S | S | 45 min | humain | — | IT-2 | proposé |
| [TK-038](tasks/TK-038.md) *(proposé)* | dev | EP-009 — Chronologie : afficher, sur la page de chaque exécution, une chronologie horodatée de ses | US-038 | Socle et plateforme | S | S | 45 min | humain | — | IT-2 | proposé |
| [TK-039](tasks/TK-039.md) *(proposé)* | dev | EP-009 — Journaux d'étape : enregistrer pour chaque étape un journal contenant, pour une étape | US-039 | Socle et plateforme | S | S | 45 min | humain | — | IT-2 | proposé |
| [TK-040](tasks/TK-040.md) *(proposé)* | dev | EP-010 — Coûts : calculer et afficher le coût d'IA de chaque étape agent et ses totaux par modèle | US-040 | Contexte Modèles et coûts | M | M | 70 min | humain | — | IT-2 | proposé |
| [TK-041](tasks/TK-041.md) *(proposé)* | dev | EP-010 — Coûts : une définition affecte une étape agent d'un processus actif à un modèle sans | US-041 | Contexte Modèles et coûts | S | S | 45 min | humain | — | IT-2 | proposé |
| [TK-042](tasks/TK-042.md) *(proposé)* | dev | EP-010 — Budgets : permettre à l'opérateur plateforme de fixer, depuis l'interface web ou l'API, le | US-042 | Contexte Modèles et coûts | M | M | 70 min | humain | — | IT-2 | proposé |
| [TK-043](tasks/TK-043.md) *(proposé)* | dev | EP-010 — Budgets : contrôler les budgets d'étape, d'exécution et de projet et estimer les coûts | US-043 | Contexte Modèles et coûts | S | S | 45 min | humain | — | IT-2 | proposé |
| [TK-044](tasks/TK-044.md) *(proposé)* | dev | EP-011 — Contrôle et suspension : Pendant qu'une étape agent est en cours, l'usine doit ajouter | US-044 | Contexte Modèles et coûts | M | M | 70 min | humain | — | IT-2 | proposé |
| [TK-045](tasks/TK-045.md) *(proposé)* | dev | EP-011 — Contrôle et suspension : le coût d'une étape agent ne peut être ni mesuré ni estimé au | US-045 | Contexte Modèles et coûts | S | S | 45 min | humain | — | IT-2 | proposé |
| [TK-046](tasks/TK-046.md) *(proposé)* | dev | EP-011 — Reprise et notifications : la reprise d'une exécution suspendue pour budget atteint ou | US-046 | Contexte Modèles et coûts | M | M | 70 min | humain | — | IT-2 | proposé |
| [TK-047](tasks/TK-047.md) *(proposé)* | dev | EP-011 — Reprise et notifications : une exécution démarre alors que le budget de son projet ou de | US-047 | Contexte Modèles et coûts | S | S | 45 min | humain | — | IT-2 | proposé |
| [TK-048](tasks/TK-048.md) *(proposé)* | dev | EP-012 — Fil traceur : exécuter sur chaque livraison candidate tous les quality gates obligatoires | US-048 | Contexte Validation automatisée | S | S | 45 min | humain | — | IT-1 | proposé |
| [TK-049](tasks/TK-049.md) *(proposé)* | dev | EP-012 — classer chaque échec de gate comme introduit par le changement, hérité ou dû à | US-049 | Contexte Validation automatisée | M | M | 70 min | humain | — | IT-2 | proposé |
| [TK-050](tasks/TK-050.md) *(proposé)* | dev | EP-012 — un échec bloquant persiste à l'issue de la dernière boucle de correction autorisée, alors | US-050 | Contexte Validation automatisée | M | M | 70 min | humain | — | IT-3 | proposé |
| [TK-051](tasks/TK-051.md) *(proposé)* | dev | EP-012 — une pièce attendue du dossier de preuves manque, alors l'usine doit déclarer la livraison | US-051 | Contexte Validation automatisée | M | M | 70 min | humain | — | IT-3 | proposé |
| [TK-052](tasks/TK-052.md) *(proposé)* | dev | EP-012 — désigner comme porteur de chaque intention de correction créée automatiquement le | US-052 | Contexte Validation automatisée | M | M | 70 min | humain | — | IT-3 | proposé |
| [TK-053](tasks/TK-053.md) *(proposé)* | dev | EP-013 — Fil traceur : l'usine pousse le premier commit d'une exécution de code, l'usine doit le | US-053 | Socle et plateforme | S | S | 45 min | humain | — | IT-1 | proposé |
| [TK-054](tasks/TK-054.md) *(proposé)* | dev | EP-013 — Demande de fusion : maintenir dans la description de la demande de fusion le lien de la | US-054 | Socle et plateforme | M | M | 70 min | humain | — | IT-3 | proposé |
| [TK-055](tasks/TK-055.md) *(proposé)* | dev | EP-013 — Demande de fusion : une exécution est déclarée en échec, l'usine doit laisser sa demande | US-055 | Socle et plateforme | S | S | 45 min | humain | — | IT-3 | proposé |
| [TK-056](tasks/TK-056.md) *(proposé)* | dev | EP-013 — Démonstration : la validation automatisée d'une livraison de code rend un verdict | US-056 | Socle et plateforme | M | M | 70 min | humain | — | IT-1 | proposé |
| [TK-057](tasks/TK-057.md) *(proposé)* | dev | EP-013 — Démonstration : rejouer les scénarios de validation sur l'environnement de démonstration | US-057 | Socle et plateforme | S | S | 45 min | humain | — | IT-3 | proposé |
| [TK-058](tasks/TK-058.md) *(proposé)* | dev | EP-014 — Fil traceur : Là où le projet est en mode fusion par l'usine, lorsque l'acceptation du | US-058 | Socle et plateforme | S | S | 45 min | humain | — | IT-1 | proposé |
| [TK-059](tasks/TK-059.md) *(proposé)* | dev | EP-014 — Intégration continue de l'équipe : attendre la conclusion des vérifications d'intégration | US-059 | Socle et plateforme | M | M | 70 min | humain | — | IT-3 | proposé |
| [TK-060](tasks/TK-060.md) *(proposé)* | dev | EP-014 — Intégration continue de l'équipe : un échec d'une vérification de l'équipe est classé dû à | US-060 | Socle et plateforme | S | S | 45 min | humain | — | IT-4 | proposé |
| [TK-061](tasks/TK-061.md) *(proposé)* | dev | EP-014 — Fusion et intégrité de la révision : permettre au concepteur d'usine de choisir, par | US-061 | Socle et plateforme | M | M | 70 min | humain | — | IT-6 | proposé |
| [TK-062](tasks/TK-062.md) *(proposé)* | dev | EP-014 — Fusion et intégrité de la révision : la révision fusionnable d'une livraison diffère de la | US-062 | Socle et plateforme | S | S | 45 min | humain | — | IT-4 | proposé |
| [TK-063](tasks/TK-063.md) *(proposé)* | dev | EP-015 — Là où le projet est en mode fusion par l'équipe, l'usine doit publier sur la demande de | US-063 | Socle et plateforme | M | M | 70 min | humain | — | IT-4 | proposé |
| [TK-064](tasks/TK-064.md) *(proposé)* | dev | EP-015 — signaler au concepteur d'usine, à l'activation de la définition et avant chaque passage | US-064 | Socle et plateforme | S | S | 45 min | humain | — | IT-6 | proposé |
| [TK-065](tasks/TK-065.md) *(proposé)* | dev | EP-016 — Fil traceur : maintenir le signal d'adoption désactivé à l'installation et après toute | US-065 | Contexte Identité et audit | S | S | 45 min | humain | — | IT-1 | proposé |
| [TK-066](tasks/TK-066.md) *(proposé)* | dev | EP-016 — exiger qu'il indique explicitement si le projet relève d'un domaine réglementé et, le cas | US-066 | Contexte Identité et audit | M | M | 70 min | humain | — | IT-3 | proposé |
| [TK-067](tasks/TK-067.md) *(proposé)* | dev | EP-016 — Pendant qu'un projet est déclaré comme relevant d'un domaine réglementé, l'usine doit | US-067 | Contexte Identité et audit | M | M | 70 min | humain | — | IT-3 | proposé |
| [TK-068](tasks/TK-068.md) *(proposé)* | dev | EP-016 — générer l'identifiant anonyme d'instance de façon aléatoire, sans le dériver d'aucune | US-068 | Contexte Identité et audit | M | M | 70 min | humain | — | IT-1 | proposé |
| [TK-069](tasks/TK-069.md) *(proposé)* | dev | EP-016 — espacer ses tentatives d'intervalles strictement croissants | US-069 | Contexte Identité et audit | S | S | 45 min | humain | — | IT-4 | proposé |
| [TK-070](tasks/TK-070.md) *(proposé)* | dev | EP-017 — Fil traceur : ouvrir une demande de validation portant sur la révision Git présentée et | US-070 | Contexte Décisions humaines | S | S | 45 min | humain | — | IT-1 | proposé |
| [TK-071](tasks/TK-071.md) *(proposé)* | dev | EP-017 — joindre au message « livraison prête à valider » publié dans le fil d'origine un bouton « | US-071 | Contexte Décisions humaines | M | M | 70 min | humain | — | IT-4 | proposé |
| [TK-072](tasks/TK-072.md) *(proposé)* | dev | EP-017 — le porteur ou un délégué désigné publie sur le canal d'origine, pendant qu'une demande de | US-072 | Contexte Décisions humaines | M | M | 70 min | humain | — | IT-4 | proposé |
| [TK-073](tasks/TK-073.md) *(proposé)* | dev | EP-017 — une décision vise une révision qui n'est pas celle de la demande de validation ouverte | US-073 | Contexte Décisions humaines | M | M | 70 min | humain | — | IT-4 | proposé |
| [TK-074](tasks/TK-074.md) *(proposé)* | dev | EP-017 — une nouvelle exécution démarre après un rejet, l'usine doit lui allouer une nouvelle | US-074 | Contexte Décisions humaines | M | M | 70 min | humain | — | IT-4 | proposé |
| [TK-075](tasks/TK-075.md) *(proposé)* | dev | EP-017 — appliquer le délai de relance déclaré dans la définition de l'usine de l'équipe ou du | US-075 | Contexte Décisions humaines | M | M | 70 min | humain | — | IT-5 | proposé |
| [TK-076](tasks/TK-076.md) *(proposé)* | dev | EP-017 — l'enregistrer de façon durable avant d'en publier la confirmation ou d'en déclencher les | US-076 | Contexte Décisions humaines | S | S | 45 min | humain | — | IT-4 | proposé |
| [TK-077](tasks/TK-077.md) *(proposé)* | dev | EP-018 — Fil traceur : l'enregistrer et l'afficher sur la page Indicateurs de l'équipe | US-077 | Socle et plateforme | S | S | 45 min | humain | — | IT-1 | proposé |
| [TK-078](tasks/TK-078.md) *(proposé)* | dev | EP-018 — Référence de délai : afficher la mention « référence manquante » à la place de l'écart sur | US-078 | Socle et plateforme | S | S | 45 min | humain | — | IT-1 | proposé |
| [TK-079](tasks/TK-079.md) *(proposé)* | dev | EP-018 — Datation de la mise en production : permettre au concepteur d'usine de déclarer, par | US-079 | Socle et plateforme | M | M | 70 min | humain | — | IT-4 | proposé |
| [TK-080](tasks/TK-080.md) *(proposé)* | dev | EP-018 — Délai intention → mise en production : calculer, par équipe et par période, le délai | US-080 | Socle et plateforme | M | M | 70 min | humain | — | IT-4 | proposé |
| [TK-081](tasks/TK-081.md) *(proposé)* | dev | EP-019 — Fil traceur : l'usine pousse un commit sur une branche dédiée, l'usine doit inscrire au | US-081 | Socle et plateforme | S | S | 45 min | humain | — | IT-2 | proposé |
| [TK-082](tasks/TK-082.md) *(proposé)* | dev | EP-019 — afficher, pour chaque commit d'une livraison, l'exécution, l'étape et l'agent inscrits au | US-082 | Socle et plateforme | M | M | 70 min | humain | — | IT-2 | proposé |
| [TK-083](tasks/TK-083.md) *(proposé)* | dev | EP-019 — un concepteur d'usine ou un opérateur plateforme de l'équipe demande la restauration | US-083 | Socle et plateforme | S | S | 45 min | humain | — | IT-2 | proposé |
| [TK-084](tasks/TK-084.md) *(proposé)* | dev | EP-020 — Validation au premier essai : calculer, par équipe et par période, le taux de validation | US-084 | Socle et plateforme | S | S | 45 min | humain | — | IT-4 | proposé |
| [TK-085](tasks/TK-085.md) *(proposé)* | dev | EP-020 — Budgets et coûts : calculer, par équipe et par période, la part des exécutions ayant pris | US-085 | Socle et plateforme | S | S | 45 min | humain | — | IT-4 | proposé |
| [TK-086](tasks/TK-086.md) *(proposé)* | dev | EP-020 — Page Indicateurs et export : présenter aux membres d'une équipe une page Indicateurs de | US-086 | Socle et plateforme | M | M | 70 min | humain | — | IT-4 | proposé |
| [TK-087](tasks/TK-087.md) *(proposé)* | dev | EP-020 — Page Indicateurs et export : compter comme lignes livrées d'une livraison les lignes | US-087 | Socle et plateforme | M | M | 70 min | humain | — | IT-4 | proposé |
| [TK-088](tasks/TK-088.md) *(proposé)* | dev | EP-021 — Fil traceur : une exécution passe au statut terminée, en échec ou arrêtée, l'usine doit | US-088 | Contexte Apprentissage | S | S | 45 min | humain | — | IT-4 | proposé |
| [TK-089](tasks/TK-089.md) *(proposé)* | dev | EP-021 — Données d'apprentissage : l'ajouter aux données d'apprentissage de la livraison avec la | US-089 | Contexte Apprentissage | S | S | 45 min | humain | — | IT-4 | proposé |
| [TK-090](tasks/TK-090.md) *(proposé)* | dev | EP-021 — Déclenchement de l'analyse : le nombre de livraisons rejetées avec une même catégorie de | US-090 | Contexte Apprentissage | M | M | 70 min | humain | — | IT-5 | proposé |
| [TK-091](tasks/TK-091.md) *(proposé)* | dev | EP-021 — Analyse et contenu de la proposition : conduire chaque analyse d'amélioration par une | US-091 | Contexte Apprentissage | M | M | 70 min | humain | — | IT-5 | proposé |
| [TK-092](tasks/TK-092.md) *(proposé)* | dev | EP-021 — Analyse et contenu de la proposition : écrire chaque modification retenue dans le fichier | US-092 | Contexte Apprentissage | M | M | 70 min | humain | — | IT-5 | proposé |
| [TK-093](tasks/TK-093.md) *(proposé)* | dev | EP-021 — Soumission, application et retour arrière : une proposition d'amélioration est prête et | US-093 | Contexte Apprentissage | M | M | 70 min | humain | — | IT-5 | proposé |
| [TK-094](tasks/TK-094.md) *(proposé)* | dev | EP-021 — Effet et objectif GOAL-006 : afficher, sur la page de chaque proposition appliquée, pour | US-094 | Contexte Apprentissage | S | S | 45 min | humain | — | IT-5 | proposé |
| [TK-095](tasks/TK-095.md) *(proposé)* | spike | GitHub Copilot SDK et Claude Agent SDK exposent le coût ou les volumes de chaque requête (hypothèse A-007 du B | spike H-T01 | — | M | M | 70 min | humain | — | IT-1 | proposé |
| [TK-096](tasks/TK-096.md) *(proposé)* | spike | La configuration de référence (8 vCPU, 32 Go) tient 50 exécutions simultanées et les démonstrations provisionn | spike H-T02 | — | M | M | 70 min | humain | — | IT-2 | proposé |
| [TK-097](tasks/TK-097.md) *(proposé)* | spike | Un modèle exécuté localement est utilisable par une étape agent sans dépendance à un fournisseur cloud (NFR-03 | spike H-T03 | — | M | M | 70 min | humain | — | IT-2 | proposé |
| [TK-098](tasks/TK-098.md) *(proposé)* | spike | DM-02 — Observabilité et Mesure forment-elles un seul contexte ou deux ? Elles sont regroupées ici, car aucune | spike H-T04 | — | M | M | 70 min | humain | — | IT-2 | proposé |
| [TK-099](tasks/TK-099.md) *(proposé)* | spike | DM-03 — Les environnements d'exécution d'agents imposés au lancement (BRD_CON-006) restent-ils les deux seuls  | spike H-T05 | — | M | M | 70 min | humain | — | IT-2 | proposé |
| [TK-100](tasks/TK-100.md) *(proposé)* | spike | DM-04 — Le journal d'audit doit-il être chaîné par empreinte, ou l'ajout seul suffit-il ? | spike H-T06 | — | M | M | 70 min | humain | — | IT-2 | proposé |

## 4. Dépendances

_Aucune dépendance déclarée._

## 5. Itérations

### IT-1 *(proposé)* — L1 — socle et squelette

Du — au — · Charge 57 / capacité — · Engagement : **non déclaré** · Statut : proposé

- TK-001 (M, humain) — EP-001 — enregistrer l'équipe, sans membre ni projet, et lire sa définition de l'usine depuis ce
- TK-002 (M, humain) — EP-001 — permettre à l'opérateur plateforme de créer un compte local nominatif, dont le titulaire
- TK-003 (M, humain) — EP-001 — conférer le rôle opérateur plateforme au niveau de l'instance, ce rôle valant pour toutes
- TK-004 (M, humain) — EP-001 — exiger la preuve de possession de ce compte par une autorisation OAuth GitHub et
- TK-005 (M, humain) — EP-001 — permettre à un utilisateur de dissocier ses propres comptes externes, et à l'opérateur
- TK-006 (M, humain) — EP-001 — attribuer, dans l'entrée d'audit correspondante, chaque commit intégré à l'utilisateur
- TK-008 (S, humain) — EP-002 — Fil traceur : lire la définition de l'usine d'une équipe depuis un ou plusieurs fichiers
- TK-009 (M, humain) — EP-002 — assembler la définition applicable à un projet par niveaux successifs : valeurs fournies
- TK-010 (M, humain) — EP-002 — un changement intégré au dépôt d'usine n'a pas été approuvé par un utilisateur ayant le
- TK-011 (M, humain) — EP-002 — une exécution démarre, l'usine doit figer pour toute sa durée la version active de la
- TK-012 (M, humain) — EP-002 — publier la documentation de chaque type de fichier et de chaque champ de la définition de
- TK-013 (M, humain) — EP-002 — permettre de déclarer, pour chaque étape, la structure de son résultat (issue et champs
- TK-014 (M, humain) — EP-002 — permettre de déclarer, pour chaque étape, le traitement de son échec : un nombre borné de
- TK-015 (M, humain) — EP-003 — fournir un processus de référence d'évolution d'une base de code existante, applicable
- TK-016 (S, humain) — EP-003 — sélectionner le processus d'une intention selon les règles de sélection déclarées dans la
- TK-017 (S, humain) — EP-004 — Fil traceur : enregistrer une intention rattachée à ce projet et à cette issue
- TK-018 (M, humain) — EP-004 — enregistrer une intention rattachée à ce projet et à ce message
- TK-019 (M, humain) — EP-004 — publier sur son canal d'origine un message indiquant le nouvel état et le lien de la page
- TK-020 (M, humain) — EP-004 — maintenir au plus une intention active par demande source, y compris lorsque l'événement
- TK-021 (S, humain) — EP-004 — consigner cet événement dans l'historique de l'intention sans modifier l'état de
- TK-022 (M, humain) — EP-005 — exécuter chaque étape agent et chaque commande déterministe dans un environnement isolé
- TK-023 (M, humain) — EP-005 — une exécution passe au statut terminée, arrêtée ou en échec, l'usine doit libérer son
- TK-024 (S, humain) — EP-006 — Fil traceur : une intention est reçue, l'usine doit vérifier, avant toute étape de
- TK-027 (S, humain) — EP-007 — Fil traceur : la production d'une intention démarre, l'usine doit créer une exécution
- TK-031 (M, humain) — EP-008 — Fil traceur : pouvoir exécuter toute étape agent avec GitHub Copilot SDK ou avec Claude
- TK-048 (S, humain) — EP-012 — Fil traceur : exécuter sur chaque livraison candidate tous les quality gates obligatoires
- TK-053 (S, humain) — EP-013 — Fil traceur : l'usine pousse le premier commit d'une exécution de code, l'usine doit le
- TK-056 (M, humain) — EP-013 — Démonstration : la validation automatisée d'une livraison de code rend un verdict
- TK-058 (S, humain) — EP-014 — Fil traceur : Là où le projet est en mode fusion par l'usine, lorsque l'acceptation du
- TK-065 (S, humain) — EP-016 — Fil traceur : maintenir le signal d'adoption désactivé à l'installation et après toute
- TK-068 (M, humain) — EP-016 — générer l'identifiant anonyme d'instance de façon aléatoire, sans le dériver d'aucune
- TK-070 (S, humain) — EP-017 — Fil traceur : ouvrir une demande de validation portant sur la révision Git présentée et
- TK-077 (S, humain) — EP-018 — Fil traceur : l'enregistrer et l'afficher sur la page Indicateurs de l'équipe
- TK-078 (S, humain) — EP-018 — Référence de délai : afficher la mention « référence manquante » à la place de l'écart sur
- TK-095 (M, humain) — GitHub Copilot SDK et Claude Agent SDK exposent le coût ou les volumes de chaque requête (hypothèse A-007 du B

### IT-2 *(proposé)* — L2 — orchestration, fournisseurs et coûts

Du — au — · Charge 50 / capacité — · Engagement : **non déclaré** · Statut : proposé

- TK-025 (M, humain) — EP-006 — rattacher la réponse à l'intention et relancer la vérification de complétude de FR-038
- TK-026 (S, humain) — EP-006 — un critère d'acceptation ne peut être relié à aucun scénario de validation exécutable
- TK-028 (M, humain) — EP-007 — afficher séparément le statut d'une exécution (en attente, en cours, suspendue, arrêtée
- TK-029 (L, humain) — EP-007 — l'instance redémarre, l'usine doit reprendre automatiquement chaque exécution qui était
- TK-030 (S, humain) — EP-007 — une exécution atteint un départ en parallèle, l'usine doit exécuter ses branches
- TK-032 (M, humain) — EP-008 — permettre de déclarer dans la définition de l'usine, au niveau de l'équipe ou d'un
- TK-033 (M, humain) — EP-008 — permettre de déclarer, pour un fournisseur, un ou plusieurs comptes d'IA de l'équipe ou
- TK-034 (M, humain) — EP-008 — permettre de déclarer, pour chaque compte d'IA, pour un groupe de comptes qui partagent
- TK-035 (M, humain) — EP-008 — Pendant qu'aucun compte d'IA éligible (FR-182) ne peut servir une étape agent, l'usine
- TK-036 (M, humain) — EP-008 — consigner dans la chronologie de l'exécution, pour chaque étape agent, l'environnement
- TK-037 (S, humain) — EP-008 — appliquer aux exécutions d'un projet le délai maximal d'attente d'un compte d'IA fixé
- TK-038 (S, humain) — EP-009 — Chronologie : afficher, sur la page de chaque exécution, une chronologie horodatée de ses
- TK-039 (S, humain) — EP-009 — Journaux d'étape : enregistrer pour chaque étape un journal contenant, pour une étape
- TK-040 (M, humain) — EP-010 — Coûts : calculer et afficher le coût d'IA de chaque étape agent et ses totaux par modèle
- TK-041 (S, humain) — EP-010 — Coûts : une définition affecte une étape agent d'un processus actif à un modèle sans
- TK-042 (M, humain) — EP-010 — Budgets : permettre à l'opérateur plateforme de fixer, depuis l'interface web ou l'API, le
- TK-043 (S, humain) — EP-010 — Budgets : contrôler les budgets d'étape, d'exécution et de projet et estimer les coûts
- TK-044 (M, humain) — EP-011 — Contrôle et suspension : Pendant qu'une étape agent est en cours, l'usine doit ajouter
- TK-045 (S, humain) — EP-011 — Contrôle et suspension : le coût d'une étape agent ne peut être ni mesuré ni estimé au
- TK-046 (M, humain) — EP-011 — Reprise et notifications : la reprise d'une exécution suspendue pour budget atteint ou
- TK-047 (S, humain) — EP-011 — Reprise et notifications : une exécution démarre alors que le budget de son projet ou de
- TK-049 (M, humain) — EP-012 — classer chaque échec de gate comme introduit par le changement, hérité ou dû à
- TK-081 (S, humain) — EP-019 — Fil traceur : l'usine pousse un commit sur une branche dédiée, l'usine doit inscrire au
- TK-082 (M, humain) — EP-019 — afficher, pour chaque commit d'une livraison, l'exécution, l'étape et l'agent inscrits au
- TK-083 (S, humain) — EP-019 — un concepteur d'usine ou un opérateur plateforme de l'équipe demande la restauration
- TK-096 (M, humain) — La configuration de référence (8 vCPU, 32 Go) tient 50 exécutions simultanées et les démonstrations provisionn
- TK-097 (M, humain) — Un modèle exécuté localement est utilisable par une étape agent sans dépendance à un fournisseur cloud (NFR-03
- TK-098 (M, humain) — DM-02 — Observabilité et Mesure forment-elles un seul contexte ou deux ? Elles sont regroupées ici, car aucune
- TK-099 (M, humain) — DM-03 — Les environnements d'exécution d'agents imposés au lancement (BRD_CON-006) restent-ils les deux seuls 
- TK-100 (M, humain) — DM-04 — Le journal d'audit doit-il être chaîné par empreinte, ou l'ajout seul suffit-il ?

### IT-3 *(proposé)* — L3 — validation automatisée et démonstration

Du — au — · Charge 16 / capacité — · Engagement : **non déclaré** · Statut : proposé

- TK-050 (M, humain) — EP-012 — un échec bloquant persiste à l'issue de la dernière boucle de correction autorisée, alors
- TK-051 (M, humain) — EP-012 — une pièce attendue du dossier de preuves manque, alors l'usine doit déclarer la livraison
- TK-052 (M, humain) — EP-012 — désigner comme porteur de chaque intention de correction créée automatiquement le
- TK-054 (M, humain) — EP-013 — Demande de fusion : maintenir dans la description de la demande de fusion le lien de la
- TK-055 (S, humain) — EP-013 — Demande de fusion : une exécution est déclarée en échec, l'usine doit laisser sa demande
- TK-057 (S, humain) — EP-013 — Démonstration : rejouer les scénarios de validation sur l'environnement de démonstration
- TK-059 (M, humain) — EP-014 — Intégration continue de l'équipe : attendre la conclusion des vérifications d'intégration
- TK-066 (M, humain) — EP-016 — exiger qu'il indique explicitement si le projet relève d'un domaine réglementé et, le cas
- TK-067 (M, humain) — EP-016 — Pendant qu'un projet est déclaré comme relevant d'un domaine réglementé, l'usine doit

### IT-4 *(proposé)* — L4 — décision humaine, fusion et mesure, puis rang 12

Du — au — · Charge 26 / capacité — · Engagement : **non déclaré** · Statut : proposé

- TK-060 (S, humain) — EP-014 — Intégration continue de l'équipe : un échec d'une vérification de l'équipe est classé dû à
- TK-062 (S, humain) — EP-014 — Fusion et intégrité de la révision : la révision fusionnable d'une livraison diffère de la
- TK-063 (M, humain) — EP-015 — Là où le projet est en mode fusion par l'équipe, l'usine doit publier sur la demande de
- TK-069 (S, humain) — EP-016 — espacer ses tentatives d'intervalles strictement croissants
- TK-071 (M, humain) — EP-017 — joindre au message « livraison prête à valider » publié dans le fil d'origine un bouton «
- TK-072 (M, humain) — EP-017 — le porteur ou un délégué désigné publie sur le canal d'origine, pendant qu'une demande de
- TK-073 (M, humain) — EP-017 — une décision vise une révision qui n'est pas celle de la demande de validation ouverte
- TK-074 (M, humain) — EP-017 — une nouvelle exécution démarre après un rejet, l'usine doit lui allouer une nouvelle
- TK-076 (S, humain) — EP-017 — l'enregistrer de façon durable avant d'en publier la confirmation ou d'en déclencher les
- TK-079 (M, humain) — EP-018 — Datation de la mise en production : permettre au concepteur d'usine de déclarer, par
- TK-080 (M, humain) — EP-018 — Délai intention → mise en production : calculer, par équipe et par période, le délai
- TK-084 (S, humain) — EP-020 — Validation au premier essai : calculer, par équipe et par période, le taux de validation
- TK-085 (S, humain) — EP-020 — Budgets et coûts : calculer, par équipe et par période, la part des exécutions ayant pris
- TK-086 (M, humain) — EP-020 — Page Indicateurs et export : présenter aux membres d'une équipe une page Indicateurs de
- TK-087 (M, humain) — EP-020 — Page Indicateurs et export : compter comme lignes livrées d'une livraison les lignes
- TK-088 (S, humain) — EP-021 — Fil traceur : une exécution passe au statut terminée, en échec ou arrêtée, l'usine doit
- TK-089 (S, humain) — EP-021 — Données d'apprentissage : l'ajouter aux données d'apprentissage de la livraison avec la

### IT-5 *(proposé)* — L5 — rangs 11 à 7

Du — au — · Charge 11 / capacité — · Engagement : **non déclaré** · Statut : proposé

- TK-075 (M, humain) — EP-017 — appliquer le délai de relance déclaré dans la définition de l'usine de l'équipe ou du
- TK-090 (M, humain) — EP-021 — Déclenchement de l'analyse : le nombre de livraisons rejetées avec une même catégorie de
- TK-091 (M, humain) — EP-021 — Analyse et contenu de la proposition : conduire chaque analyse d'amélioration par une
- TK-092 (M, humain) — EP-021 — Analyse et contenu de la proposition : écrire chaque modification retenue dans le fichier
- TK-093 (M, humain) — EP-021 — Soumission, application et retour arrière : une proposition d'amélioration est prête et
- TK-094 (S, humain) — EP-021 — Effet et objectif GOAL-006 : afficher, sur la page de chaque proposition appliquée, pour

### IT-6 *(proposé)* — L6 — rangs 6 à 1 (zone de coupe)

Du — au — · Charge 4 / capacité — · Engagement : **non déclaré** · Statut : proposé

- TK-007 (S, humain) — EP-001 — produire un fichier au format JSON Lines contenant toutes les entrées qui satisfont les
- TK-061 (M, humain) — EP-014 — Fusion et intégrité de la révision : permettre au concepteur d'usine de choisir, par
- TK-064 (S, humain) — EP-015 — signaler au concepteur d'usine, à l'activation de la définition et avant chaque passage

## 6. Couverture de la conception

| Élément amont | Nature | Tâche |
|---|---|---|
| NR-01 | vérification NFR-001 (test_charge) | **non planifiée** |
| NR-03 | vérification NFR-003 (fitness_function) | TK-053 |
| NR-05 | vérification NFR-042 (test_charge) | **non planifiée** |
| NR-06 | vérification NFR-043 (fitness_function) | **non planifiée** |
| NR-07 | vérification NFR-045 (fitness_function) | TK-088 |
| NR-08 | vérification NFR-048 (fitness_function) | **non planifiée** |
| NR-09 | vérification NFR-014 (test_restauration) | **non planifiée** |
| NR-10 | vérification NFR-015 (fitness_function) | **non planifiée** |
| NR-11 | vérification NFR-016 (test_restauration) | TK-027 |
| NR-12 | vérification NFR-030 (test_restauration) | TK-070 |
| NR-13 | vérification NFR-046 (test_restauration) | TK-088 |
| NR-15 | vérification NFR-011 (fitness_function) | TK-048 |
| NR-16 | vérification NFR-017 (test_securite) | **non planifiée** |
| NR-17 | vérification NFR-018 (analyse_statique) | **non planifiée** |
| NR-18 | vérification NFR-019 (fitness_function) | **non planifiée** |
| NR-19 | vérification NFR-020 (analyse_statique) | **non planifiée** |
| NR-20 | vérification NFR-022 (fitness_function) | TK-048 |
| NR-24 | vérification NFR-032 (fitness_function) | **non planifiée** |
| NR-25 | vérification NFR-033 (fitness_function) | **non planifiée** |
| NR-26 | vérification NFR-034 (revue) | **non planifiée** |
| NR-27 | vérification NFR-035 (revue) | **non planifiée** |
| NR-28 | vérification NFR-036 (fitness_function) | TK-017 |
| NR-30 | vérification NFR-055 (fitness_function) | TK-024 |
| NR-31 | vérification NFR-056 (fitness_function) | **non planifiée** |
| NR-32 | vérification NFR-050 (fitness_function) | TK-081 |
| NR-33 | vérification NFR-012 (fitness_function) | **non planifiée** |
| NR-34 | vérification NFR-066 (fitness_function) | **non planifiée** |
| NR-35 | vérification NFR-013 (analyse_statique) | **non planifiée** |
| NR-36 | vérification NFR-047 (analyse_statique) | TK-088 |
| NR-37 | vérification NFR-051 (fitness_function) | **non planifiée** |
| NR-39 | vérification NFR-053 (analyse_statique) | TK-065 |
| NR-40 | vérification NFR-004 (test_charge) | **non planifiée** |
| NR-41 | vérification NFR-005 (test_charge) | TK-027 |
| NR-42 | vérification NFR-006 (test_charge) | **non planifiée** |
| NR-43 | vérification NFR-039 (test_charge) | TK-031 |
| NR-44 | vérification NFR-007 (analyse_statique) | TK-048 |
| NR-45 | vérification NFR-008 (fitness_function) | TK-048 |
| NR-48 | vérification NFR-027 (test_restauration) | TK-053 |
| NR-50 | vérification NFR-044 (fitness_function) | **non planifiée** |
| NR-51 | vérification NFR-057 (fitness_function) | **non planifiée** |
| NR-52 | vérification NFR-058 (fitness_function) | **non planifiée** |
| NR-53 | vérification NFR-059 (fitness_function) | **non planifiée** |
| NR-54 | vérification NFR-060 (test_restauration) | **non planifiée** |
| NR-59 | vérification NFR-023 (analyse_statique) | **non planifiée** |
| NR-61 | vérification NFR-038 (fitness_function) | TK-031 |
| NR-63 | vérification NFR-063 (fitness_function) | TK-017 |
| NR-65 | vérification NFR-024 (fitness_function) | **non planifiée** |
| NR-66 | vérification NFR-025 (fitness_function) | **non planifiée** |
| H-T01 | spike | TK-095 |
| H-T02 | spike | TK-096 |
| H-T03 | spike | TK-097 |
| H-T04 | spike | TK-098 |
| H-T05 | spike | TK-099 |
| H-T06 | spike | TK-100 |

## 6 bis. Releases : maturité et outcomes

_Aucun suivi de release enregistré._

## 7. Zones d'ombre et risques

| ID | Type | Question | Story | Adressée à | Bloquante |
|---|---|---|---|---|---|
| ZO-001 | conflit_amont | À quel niveau la story map doit-elle porter l'épic ? Le PRD exige « un épic du PRD donne un épic du backlog, avec le même identifiant et le même titre » (préparation du découpage, DD-041), mais ce backlog met les 22 épics au niveau des TÂCHES de story map (T-001 à T-021) et les 5 groupes d'ordonnancement du PRD au niveau des ACTIVITÉS. Or l'export de Tizi ne sort que l'activité (label `activite:<ACT>` sur GitHub, Epic sur Jira) : les 22 épics ne sortent donc nulle part, et ce sont eux que l'équipe nomme. Trois issues : (1) refaire le découpage avec l'épic comme activité et la sous-section `####` du PRD comme tâche — la story map vit dans le PRD, donc cascade PRD v1.2, conception, plan, issues ; (2) faire sortir aussi la tâche de story map en label, ce qui demande un changement de Tizi (`plan-operations.mjs`) ; (3) assumer que l'épic ne se lise que dans le titre de chaque issue. | — | SH-01 | oui |
| ZO-002 | mesure_non_planifiee | 29 vérifications de NFR de l'étape « tests » ne sont planifiées dans aucune tâche (couverture 19/48, soit 39,6 %). La cause est structurelle : EP-000 porte 16 NFR transverses et AUCUNE FR, par construction du PRD — un découpage piloté par les FR ne lui donne donc aucune story, et rien ne vérifie ce qu'il devait vérifier. Faut-il une story de socle sans FR (ce que Tizi refuse : « une story repose sur au moins une FR »), des FR pour EP-000 dans le PRD, ou des tâches de vérification rattachées aux stories qui touchent les éléments concernés ? | — | SH-01 | non |

_Aucun élément._

## 8. Definition of Ready et Definition of Done

**Definition of Ready**

- La story est rattachée à une tâche de la story map et à au moins une FR.
- L'example mapping a eu lieu avec le métier, le développement et le test.
- Chaque règle a au moins un exemple ; aucune question n'est ouverte.
- Les spikes dont elle dépend sont terminés.

**Definition of Done**

- Le code est revu et fusionné par une PR qui cite la tâche.
- Les exemples de la story passent en test automatisé.
- Les vérifications de NFR prévues à l'étape « tests » pour les éléments touchés passent.
- Les ADR concernés sont respectés (moyen de confirmation appliqué).
- La documentation touchée est à jour ; le changement est déployable.

## Couverture

| Métrique | Couverts | Taux | Seuil | Statut |
|---|---|---|---|---|
| FR de la release couvertes par une story | 297/297 | 100 % | 100 % | atteint |
| Mesures de sécurité planifiées | 0/0 | — | 100 % | _non mesuré_ |
| Vérifications de NFR (étape tests) planifiées | 19/48 | 39.6 % | 100 % | **non atteint** (manquent : NR-01, NR-05, NR-06, NR-08, NR-09, NR-10, NR-16, NR-17, NR-18, NR-19, NR-24, NR-25, NR-26, NR-27, NR-31, NR-33, NR-34, NR-35, NR-37, NR-40, NR-42, NR-50, NR-51, NR-52, NR-53, NR-54, NR-59, NR-65, NR-66) |
| Stories prêtes | 0/94 | 0 % | — | _indicatif_ |

## Annexe — Points de vérification

_Vérification de forme non bloquante (catalogue `lib/rules.mjs`). Elle ne remplace pas le contrôle formel._

| Élément | Règle | Avertissement |
|---|---|---|
| US-007 | L07 | « JSON » décrit l'implémentation : reformuler en comportement observable (le choix relève de la conception) |
| US-011 | L07 | « page » décrit l'implémentation : reformuler en comportement observable (le choix relève de la conception) |
| US-019 | L07 | « page » décrit l'implémentation : reformuler en comportement observable (le choix relève de la conception) |
| US-032 | L01 | terme non mesurable « le cas échéant » : remplacer par un comportement observable ou une valeur cible |
| US-034 | L07 | « fenêtre » décrit l'implémentation : reformuler en comportement observable (le choix relève de la conception) |
| US-035 | L07 | « page » décrit l'implémentation : reformuler en comportement observable (le choix relève de la conception) |
| US-038 | L07 | « page » décrit l'implémentation : reformuler en comportement observable (le choix relève de la conception) |
| US-042 | L07 | « API » décrit l'implémentation : reformuler en comportement observable (le choix relève de la conception) |
| US-054 | L07 | « page » décrit l'implémentation : reformuler en comportement observable (le choix relève de la conception) |
| US-055 | L07 | « page » décrit l'implémentation : reformuler en comportement observable (le choix relève de la conception) |
| US-066 | L01 | terme non mesurable « le cas échéant » : remplacer par un comportement observable ou une valeur cible |
| US-070 | L07 | « page » décrit l'implémentation : reformuler en comportement observable (le choix relève de la conception) |
| US-071 | L07 | « bouton » décrit l'implémentation : reformuler en comportement observable (le choix relève de la conception) |
| US-077 | L07 | « page » décrit l'implémentation : reformuler en comportement observable (le choix relève de la conception) |
| US-078 | L07 | « page » décrit l'implémentation : reformuler en comportement observable (le choix relève de la conception) |
| US-086 | L07 | « Page » décrit l'implémentation : reformuler en comportement observable (le choix relève de la conception) |
| US-087 | L07 | « Page » décrit l'implémentation : reformuler en comportement observable (le choix relève de la conception) |
| US-094 | L07 | « page » décrit l'implémentation : reformuler en comportement observable (le choix relève de la conception) |
| EX-002 | L07 | « API » décrit l'implémentation : reformuler en comportement observable (le choix relève de la conception) |
| EX-006 | L07 | « page » décrit l'implémentation : reformuler en comportement observable (le choix relève de la conception) |
| EX-008 | L07 | « page » décrit l'implémentation : reformuler en comportement observable (le choix relève de la conception) |
| EX-011 | L07 | « API » décrit l'implémentation : reformuler en comportement observable (le choix relève de la conception) |
| EX-018 | L07 | « API » décrit l'implémentation : reformuler en comportement observable (le choix relève de la conception) |
| EX-020 | L07 | « API » décrit l'implémentation : reformuler en comportement observable (le choix relève de la conception) |
| EX-021 | L07 | « API » décrit l'implémentation : reformuler en comportement observable (le choix relève de la conception) |
| EX-022 | L07 | « API » décrit l'implémentation : reformuler en comportement observable (le choix relève de la conception) |
| EX-023 | L07 | « page » décrit l'implémentation : reformuler en comportement observable (le choix relève de la conception) |
| EX-030 | L07 | « page » décrit l'implémentation : reformuler en comportement observable (le choix relève de la conception) |
| EX-045 | L07 | « JSON » décrit l'implémentation : reformuler en comportement observable (le choix relève de la conception) |
| EX-052 | L07 | « page » décrit l'implémentation : reformuler en comportement observable (le choix relève de la conception) |
| EX-060 | L07 | « page » décrit l'implémentation : reformuler en comportement observable (le choix relève de la conception) |
| EX-068 | L07 | « page » décrit l'implémentation : reformuler en comportement observable (le choix relève de la conception) |
| EX-091 | L07 | « page » décrit l'implémentation : reformuler en comportement observable (le choix relève de la conception) |
| EX-093 | L07 | « page » décrit l'implémentation : reformuler en comportement observable (le choix relève de la conception) |
| EX-096 | L07 | « page » décrit l'implémentation : reformuler en comportement observable (le choix relève de la conception) |
| EX-098 | L07 | « page » décrit l'implémentation : reformuler en comportement observable (le choix relève de la conception) |
| EX-101 | L07 | « page » décrit l'implémentation : reformuler en comportement observable (le choix relève de la conception) |
| EX-103 | L07 | « page » décrit l'implémentation : reformuler en comportement observable (le choix relève de la conception) |
| EX-104 | L07 | « page » décrit l'implémentation : reformuler en comportement observable (le choix relève de la conception) |
| EX-105 | L07 | « page » décrit l'implémentation : reformuler en comportement observable (le choix relève de la conception) |
| EX-106 | L07 | « page » décrit l'implémentation : reformuler en comportement observable (le choix relève de la conception) |
| EX-109 | L07 | « page » décrit l'implémentation : reformuler en comportement observable (le choix relève de la conception) |
| EX-110 | L07 | « page » décrit l'implémentation : reformuler en comportement observable (le choix relève de la conception) |
| EX-127 | L07 | « page » décrit l'implémentation : reformuler en comportement observable (le choix relève de la conception) |
| EX-133 | L07 | « Excel » décrit l'implémentation : reformuler en comportement observable (le choix relève de la conception) |
| EX-139 | L07 | « page » décrit l'implémentation : reformuler en comportement observable (le choix relève de la conception) |
| EX-147 | L07 | « page » décrit l'implémentation : reformuler en comportement observable (le choix relève de la conception) |
| EX-151 | L07 | « page » décrit l'implémentation : reformuler en comportement observable (le choix relève de la conception) |
| EX-160 | L07 | « page » décrit l'implémentation : reformuler en comportement observable (le choix relève de la conception) |
| EX-169 | L07 | « fenêtre » décrit l'implémentation : reformuler en comportement observable (le choix relève de la conception) |
| EX-173 | L07 | « page » décrit l'implémentation : reformuler en comportement observable (le choix relève de la conception) |
| EX-179 | L07 | « page » décrit l'implémentation : reformuler en comportement observable (le choix relève de la conception) |
| EX-188 | L07 | « API » décrit l'implémentation : reformuler en comportement observable (le choix relève de la conception) |
| EX-189 | L07 | « page » décrit l'implémentation : reformuler en comportement observable (le choix relève de la conception) |
| EX-193 | L07 | « API » décrit l'implémentation : reformuler en comportement observable (le choix relève de la conception) |
| EX-215 | L07 | « page » décrit l'implémentation : reformuler en comportement observable (le choix relève de la conception) |
| EX-223 | L07 | « page » décrit l'implémentation : reformuler en comportement observable (le choix relève de la conception) |
| EX-247 | L07 | « page » décrit l'implémentation : reformuler en comportement observable (le choix relève de la conception) |
| EX-262 | L07 | « page » décrit l'implémentation : reformuler en comportement observable (le choix relève de la conception) |
| EX-267 | L07 | « page » décrit l'implémentation : reformuler en comportement observable (le choix relève de la conception) |
| EX-269 | L07 | « page » décrit l'implémentation : reformuler en comportement observable (le choix relève de la conception) |
| EX-300 | L07 | « page » décrit l'implémentation : reformuler en comportement observable (le choix relève de la conception) |
| EX-310 | L07 | « page » décrit l'implémentation : reformuler en comportement observable (le choix relève de la conception) |
| EX-315 | L07 | « pages » décrit l'implémentation : reformuler en comportement observable (le choix relève de la conception) |
| EX-316 | L07 | « page » décrit l'implémentation : reformuler en comportement observable (le choix relève de la conception) |
| EX-317 | L07 | « page » décrit l'implémentation : reformuler en comportement observable (le choix relève de la conception) |
| EX-320 | L07 | « page » décrit l'implémentation : reformuler en comportement observable (le choix relève de la conception) |
| EX-321 | L07 | « API » décrit l'implémentation : reformuler en comportement observable (le choix relève de la conception) |
| EX-323 | L07 | « écran » décrit l'implémentation : reformuler en comportement observable (le choix relève de la conception) |
| EX-334 | L07 | « page » décrit l'implémentation : reformuler en comportement observable (le choix relève de la conception) |
| EX-337 | L07 | « clique » décrit l'implémentation : reformuler en comportement observable (le choix relève de la conception) |
| EX-340 | L07 | « cliquant » décrit l'implémentation : reformuler en comportement observable (le choix relève de la conception) |
| EX-341 | L07 | « clique » décrit l'implémentation : reformuler en comportement observable (le choix relève de la conception) |
| EX-343 | L07 | « page » décrit l'implémentation : reformuler en comportement observable (le choix relève de la conception) |
| EX-344 | L07 | « API » décrit l'implémentation : reformuler en comportement observable (le choix relève de la conception) |
| EX-345 | L07 | « page » décrit l'implémentation : reformuler en comportement observable (le choix relève de la conception) |
| EX-348 | L07 | « API » décrit l'implémentation : reformuler en comportement observable (le choix relève de la conception) |
| EX-349 | L07 | « page » décrit l'implémentation : reformuler en comportement observable (le choix relève de la conception) |
| EX-350 | L07 | « clique » décrit l'implémentation : reformuler en comportement observable (le choix relève de la conception) |
| EX-351 | L07 | « clique » décrit l'implémentation : reformuler en comportement observable (le choix relève de la conception) |
| EX-354 | L07 | « clique » décrit l'implémentation : reformuler en comportement observable (le choix relève de la conception) |
| EX-358 | L07 | « clique » décrit l'implémentation : reformuler en comportement observable (le choix relève de la conception) |
| EX-363 | L07 | « API » décrit l'implémentation : reformuler en comportement observable (le choix relève de la conception) |
| EX-364 | L07 | « page » décrit l'implémentation : reformuler en comportement observable (le choix relève de la conception) |
| EX-369 | L07 | « page » décrit l'implémentation : reformuler en comportement observable (le choix relève de la conception) |
| EX-373 | L07 | « page » décrit l'implémentation : reformuler en comportement observable (le choix relève de la conception) |
| EX-374 | L07 | « page » décrit l'implémentation : reformuler en comportement observable (le choix relève de la conception) |
| EX-376 | L07 | « page » décrit l'implémentation : reformuler en comportement observable (le choix relève de la conception) |
| EX-377 | L07 | « page » décrit l'implémentation : reformuler en comportement observable (le choix relève de la conception) |
| EX-378 | L07 | « page » décrit l'implémentation : reformuler en comportement observable (le choix relève de la conception) |
| EX-380 | L07 | « page » décrit l'implémentation : reformuler en comportement observable (le choix relève de la conception) |
| EX-391 | L07 | « page » décrit l'implémentation : reformuler en comportement observable (le choix relève de la conception) |
| EX-396 | L07 | « page » décrit l'implémentation : reformuler en comportement observable (le choix relève de la conception) |
| EX-399 | L07 | « page » décrit l'implémentation : reformuler en comportement observable (le choix relève de la conception) |
| EX-400 | L07 | « page » décrit l'implémentation : reformuler en comportement observable (le choix relève de la conception) |
| EX-403 | L07 | « page » décrit l'implémentation : reformuler en comportement observable (le choix relève de la conception) |
| EX-404 | L07 | « page » décrit l'implémentation : reformuler en comportement observable (le choix relève de la conception) |
| EX-405 | L07 | « page » décrit l'implémentation : reformuler en comportement observable (le choix relève de la conception) |
| EX-406 | L07 | « JSON » décrit l'implémentation : reformuler en comportement observable (le choix relève de la conception) |
| EX-440 | L07 | « page » décrit l'implémentation : reformuler en comportement observable (le choix relève de la conception) |
| EX-441 | L07 | « page » décrit l'implémentation : reformuler en comportement observable (le choix relève de la conception) |
| EX-448 | L07 | « page » décrit l'implémentation : reformuler en comportement observable (le choix relève de la conception) |
| TK-001 | S40 | planifiée alors que sa story US-001 n'est pas prête |
| TK-002 | S40 | planifiée alors que sa story US-002 n'est pas prête |
| TK-003 | S40 | planifiée alors que sa story US-003 n'est pas prête |
| TK-004 | S40 | planifiée alors que sa story US-004 n'est pas prête |
| TK-005 | S40 | planifiée alors que sa story US-005 n'est pas prête |
| TK-006 | S40 | planifiée alors que sa story US-006 n'est pas prête |
| TK-007 | S40 | planifiée alors que sa story US-007 n'est pas prête |
| TK-008 | S40 | planifiée alors que sa story US-008 n'est pas prête |
| TK-009 | S40 | planifiée alors que sa story US-009 n'est pas prête |
| TK-010 | S40 | planifiée alors que sa story US-010 n'est pas prête |
| TK-011 | S40 | planifiée alors que sa story US-011 n'est pas prête |
| TK-012 | S40 | planifiée alors que sa story US-012 n'est pas prête |
| TK-013 | S40 | planifiée alors que sa story US-013 n'est pas prête |
| TK-014 | S40 | planifiée alors que sa story US-014 n'est pas prête |
| TK-015 | S40 | planifiée alors que sa story US-015 n'est pas prête |
| TK-016 | S40 | planifiée alors que sa story US-016 n'est pas prête |
| TK-017 | S40 | planifiée alors que sa story US-017 n'est pas prête |
| TK-018 | S40 | planifiée alors que sa story US-018 n'est pas prête |
| TK-019 | S40 | planifiée alors que sa story US-019 n'est pas prête |
| TK-020 | S40 | planifiée alors que sa story US-020 n'est pas prête |
| TK-021 | S40 | planifiée alors que sa story US-021 n'est pas prête |
| TK-022 | S40 | planifiée alors que sa story US-022 n'est pas prête |
| TK-023 | S40 | planifiée alors que sa story US-023 n'est pas prête |
| TK-024 | S40 | planifiée alors que sa story US-024 n'est pas prête |
| TK-025 | S40 | planifiée alors que sa story US-025 n'est pas prête |
| TK-026 | S40 | planifiée alors que sa story US-026 n'est pas prête |
| TK-027 | S40 | planifiée alors que sa story US-027 n'est pas prête |
| TK-028 | S40 | planifiée alors que sa story US-028 n'est pas prête |
| TK-029 | S40 | planifiée alors que sa story US-029 n'est pas prête |
| TK-030 | S40 | planifiée alors que sa story US-030 n'est pas prête |
| TK-031 | S40 | planifiée alors que sa story US-031 n'est pas prête |
| TK-032 | S40 | planifiée alors que sa story US-032 n'est pas prête |
| TK-033 | S40 | planifiée alors que sa story US-033 n'est pas prête |
| TK-034 | S40 | planifiée alors que sa story US-034 n'est pas prête |
| TK-035 | S40 | planifiée alors que sa story US-035 n'est pas prête |
| TK-036 | S40 | planifiée alors que sa story US-036 n'est pas prête |
| TK-037 | S40 | planifiée alors que sa story US-037 n'est pas prête |
| TK-038 | S40 | planifiée alors que sa story US-038 n'est pas prête |
| TK-039 | S40 | planifiée alors que sa story US-039 n'est pas prête |
| TK-040 | S40 | planifiée alors que sa story US-040 n'est pas prête |
| TK-041 | S40 | planifiée alors que sa story US-041 n'est pas prête |
| TK-042 | S40 | planifiée alors que sa story US-042 n'est pas prête |
| TK-043 | S40 | planifiée alors que sa story US-043 n'est pas prête |
| TK-044 | S40 | planifiée alors que sa story US-044 n'est pas prête |
| TK-045 | S40 | planifiée alors que sa story US-045 n'est pas prête |
| TK-046 | S40 | planifiée alors que sa story US-046 n'est pas prête |
| TK-047 | S40 | planifiée alors que sa story US-047 n'est pas prête |
| TK-048 | S40 | planifiée alors que sa story US-048 n'est pas prête |
| TK-049 | S40 | planifiée alors que sa story US-049 n'est pas prête |
| TK-050 | S40 | planifiée alors que sa story US-050 n'est pas prête |
| TK-051 | S40 | planifiée alors que sa story US-051 n'est pas prête |
| TK-052 | S40 | planifiée alors que sa story US-052 n'est pas prête |
| TK-053 | S40 | planifiée alors que sa story US-053 n'est pas prête |
| TK-054 | S40 | planifiée alors que sa story US-054 n'est pas prête |
| TK-055 | S40 | planifiée alors que sa story US-055 n'est pas prête |
| TK-056 | S40 | planifiée alors que sa story US-056 n'est pas prête |
| TK-057 | S40 | planifiée alors que sa story US-057 n'est pas prête |
| TK-058 | S40 | planifiée alors que sa story US-058 n'est pas prête |
| TK-059 | S40 | planifiée alors que sa story US-059 n'est pas prête |
| TK-060 | S40 | planifiée alors que sa story US-060 n'est pas prête |
| TK-061 | S40 | planifiée alors que sa story US-061 n'est pas prête |
| TK-062 | S40 | planifiée alors que sa story US-062 n'est pas prête |
| TK-063 | S40 | planifiée alors que sa story US-063 n'est pas prête |
| TK-064 | S40 | planifiée alors que sa story US-064 n'est pas prête |
| TK-065 | S40 | planifiée alors que sa story US-065 n'est pas prête |
| TK-066 | S40 | planifiée alors que sa story US-066 n'est pas prête |
| TK-067 | S40 | planifiée alors que sa story US-067 n'est pas prête |
| TK-068 | S40 | planifiée alors que sa story US-068 n'est pas prête |
| TK-069 | S40 | planifiée alors que sa story US-069 n'est pas prête |
| TK-070 | S40 | planifiée alors que sa story US-070 n'est pas prête |
| TK-071 | S40 | planifiée alors que sa story US-071 n'est pas prête |
| TK-072 | S40 | planifiée alors que sa story US-072 n'est pas prête |
| TK-073 | S40 | planifiée alors que sa story US-073 n'est pas prête |
| TK-074 | S40 | planifiée alors que sa story US-074 n'est pas prête |
| TK-075 | S40 | planifiée alors que sa story US-075 n'est pas prête |
| TK-076 | S40 | planifiée alors que sa story US-076 n'est pas prête |
| TK-077 | S40 | planifiée alors que sa story US-077 n'est pas prête |
| TK-078 | S40 | planifiée alors que sa story US-078 n'est pas prête |
| TK-079 | S40 | planifiée alors que sa story US-079 n'est pas prête |
| TK-080 | S40 | planifiée alors que sa story US-080 n'est pas prête |
| TK-081 | S40 | planifiée alors que sa story US-081 n'est pas prête |
| TK-082 | S40 | planifiée alors que sa story US-082 n'est pas prête |
| TK-083 | S40 | planifiée alors que sa story US-083 n'est pas prête |
| TK-084 | S40 | planifiée alors que sa story US-084 n'est pas prête |
| TK-085 | S40 | planifiée alors que sa story US-085 n'est pas prête |
| TK-086 | S40 | planifiée alors que sa story US-086 n'est pas prête |
| TK-087 | S40 | planifiée alors que sa story US-087 n'est pas prête |
| TK-088 | S40 | planifiée alors que sa story US-088 n'est pas prête |
| TK-089 | S40 | planifiée alors que sa story US-089 n'est pas prête |
| TK-090 | S40 | planifiée alors que sa story US-090 n'est pas prête |
| TK-091 | S40 | planifiée alors que sa story US-091 n'est pas prête |
| TK-092 | S40 | planifiée alors que sa story US-092 n'est pas prête |
| TK-093 | S40 | planifiée alors que sa story US-093 n'est pas prête |
| TK-094 | S40 | planifiée alors que sa story US-094 n'est pas prête |
| TK-001,TK-002 | S72 | collision possible : TK-001 et TK-002 touchent CP-10 sans dépendance entre elles ; les ordonner (depends_on) ou les fusionner |
| TK-001,TK-003 | S72 | collision possible : TK-001 et TK-003 touchent CP-10 sans dépendance entre elles ; les ordonner (depends_on) ou les fusionner |
| TK-001,TK-004 | S72 | collision possible : TK-001 et TK-004 touchent CP-10 sans dépendance entre elles ; les ordonner (depends_on) ou les fusionner |
| TK-001,TK-005 | S72 | collision possible : TK-001 et TK-005 touchent CP-10 sans dépendance entre elles ; les ordonner (depends_on) ou les fusionner |
| TK-001,TK-006 | S72 | collision possible : TK-001 et TK-006 touchent CP-10 sans dépendance entre elles ; les ordonner (depends_on) ou les fusionner |
| TK-001,TK-065 | S72 | collision possible : TK-001 et TK-065 touchent CP-10 sans dépendance entre elles ; les ordonner (depends_on) ou les fusionner |
| TK-001,TK-068 | S72 | collision possible : TK-001 et TK-068 touchent CP-10 sans dépendance entre elles ; les ordonner (depends_on) ou les fusionner |
| TK-002,TK-003 | S72 | collision possible : TK-002 et TK-003 touchent CP-10 sans dépendance entre elles ; les ordonner (depends_on) ou les fusionner |
| TK-002,TK-004 | S72 | collision possible : TK-002 et TK-004 touchent CP-10 sans dépendance entre elles ; les ordonner (depends_on) ou les fusionner |
| TK-002,TK-005 | S72 | collision possible : TK-002 et TK-005 touchent CP-10 sans dépendance entre elles ; les ordonner (depends_on) ou les fusionner |
| TK-002,TK-006 | S72 | collision possible : TK-002 et TK-006 touchent CP-10 sans dépendance entre elles ; les ordonner (depends_on) ou les fusionner |
| TK-002,TK-065 | S72 | collision possible : TK-002 et TK-065 touchent CP-10 sans dépendance entre elles ; les ordonner (depends_on) ou les fusionner |
| TK-002,TK-068 | S72 | collision possible : TK-002 et TK-068 touchent CP-10 sans dépendance entre elles ; les ordonner (depends_on) ou les fusionner |
| TK-003,TK-004 | S72 | collision possible : TK-003 et TK-004 touchent CP-10 sans dépendance entre elles ; les ordonner (depends_on) ou les fusionner |
| TK-003,TK-005 | S72 | collision possible : TK-003 et TK-005 touchent CP-10 sans dépendance entre elles ; les ordonner (depends_on) ou les fusionner |
| TK-003,TK-006 | S72 | collision possible : TK-003 et TK-006 touchent CP-10 sans dépendance entre elles ; les ordonner (depends_on) ou les fusionner |
| TK-003,TK-065 | S72 | collision possible : TK-003 et TK-065 touchent CP-10 sans dépendance entre elles ; les ordonner (depends_on) ou les fusionner |
| TK-003,TK-068 | S72 | collision possible : TK-003 et TK-068 touchent CP-10 sans dépendance entre elles ; les ordonner (depends_on) ou les fusionner |
| TK-004,TK-005 | S72 | collision possible : TK-004 et TK-005 touchent CP-10 sans dépendance entre elles ; les ordonner (depends_on) ou les fusionner |
| TK-004,TK-006 | S72 | collision possible : TK-004 et TK-006 touchent CP-10 sans dépendance entre elles ; les ordonner (depends_on) ou les fusionner |
| TK-004,TK-065 | S72 | collision possible : TK-004 et TK-065 touchent CP-10 sans dépendance entre elles ; les ordonner (depends_on) ou les fusionner |
| TK-004,TK-068 | S72 | collision possible : TK-004 et TK-068 touchent CP-10 sans dépendance entre elles ; les ordonner (depends_on) ou les fusionner |
| TK-005,TK-006 | S72 | collision possible : TK-005 et TK-006 touchent CP-10 sans dépendance entre elles ; les ordonner (depends_on) ou les fusionner |
| TK-005,TK-065 | S72 | collision possible : TK-005 et TK-065 touchent CP-10 sans dépendance entre elles ; les ordonner (depends_on) ou les fusionner |
| TK-005,TK-068 | S72 | collision possible : TK-005 et TK-068 touchent CP-10 sans dépendance entre elles ; les ordonner (depends_on) ou les fusionner |
| TK-006,TK-065 | S72 | collision possible : TK-006 et TK-065 touchent CP-10 sans dépendance entre elles ; les ordonner (depends_on) ou les fusionner |
| TK-006,TK-068 | S72 | collision possible : TK-006 et TK-068 touchent CP-10 sans dépendance entre elles ; les ordonner (depends_on) ou les fusionner |
| TK-008,TK-009 | S72 | collision possible : TK-008 et TK-009 touchent CP-02 sans dépendance entre elles ; les ordonner (depends_on) ou les fusionner |
| TK-008,TK-010 | S72 | collision possible : TK-008 et TK-010 touchent CP-02 sans dépendance entre elles ; les ordonner (depends_on) ou les fusionner |
| TK-008,TK-011 | S72 | collision possible : TK-008 et TK-011 touchent CP-02 sans dépendance entre elles ; les ordonner (depends_on) ou les fusionner |
| TK-008,TK-012 | S72 | collision possible : TK-008 et TK-012 touchent CP-02 sans dépendance entre elles ; les ordonner (depends_on) ou les fusionner |
| TK-008,TK-013 | S72 | collision possible : TK-008 et TK-013 touchent CP-02 sans dépendance entre elles ; les ordonner (depends_on) ou les fusionner |
| TK-008,TK-014 | S72 | collision possible : TK-008 et TK-014 touchent CP-02 sans dépendance entre elles ; les ordonner (depends_on) ou les fusionner |
| TK-008,TK-015 | S72 | collision possible : TK-008 et TK-015 touchent CP-02 sans dépendance entre elles ; les ordonner (depends_on) ou les fusionner |
| TK-008,TK-016 | S72 | collision possible : TK-008 et TK-016 touchent CP-02 sans dépendance entre elles ; les ordonner (depends_on) ou les fusionner |
| TK-009,TK-010 | S72 | collision possible : TK-009 et TK-010 touchent CP-02 sans dépendance entre elles ; les ordonner (depends_on) ou les fusionner |
| TK-009,TK-011 | S72 | collision possible : TK-009 et TK-011 touchent CP-02 sans dépendance entre elles ; les ordonner (depends_on) ou les fusionner |
| TK-009,TK-012 | S72 | collision possible : TK-009 et TK-012 touchent CP-02 sans dépendance entre elles ; les ordonner (depends_on) ou les fusionner |
| TK-009,TK-013 | S72 | collision possible : TK-009 et TK-013 touchent CP-02 sans dépendance entre elles ; les ordonner (depends_on) ou les fusionner |
| TK-009,TK-014 | S72 | collision possible : TK-009 et TK-014 touchent CP-02 sans dépendance entre elles ; les ordonner (depends_on) ou les fusionner |
| TK-009,TK-015 | S72 | collision possible : TK-009 et TK-015 touchent CP-02 sans dépendance entre elles ; les ordonner (depends_on) ou les fusionner |
| TK-009,TK-016 | S72 | collision possible : TK-009 et TK-016 touchent CP-02 sans dépendance entre elles ; les ordonner (depends_on) ou les fusionner |
| TK-010,TK-011 | S72 | collision possible : TK-010 et TK-011 touchent CP-02 sans dépendance entre elles ; les ordonner (depends_on) ou les fusionner |
| TK-010,TK-012 | S72 | collision possible : TK-010 et TK-012 touchent CP-02 sans dépendance entre elles ; les ordonner (depends_on) ou les fusionner |
| TK-010,TK-013 | S72 | collision possible : TK-010 et TK-013 touchent CP-02 sans dépendance entre elles ; les ordonner (depends_on) ou les fusionner |
| TK-010,TK-014 | S72 | collision possible : TK-010 et TK-014 touchent CP-02 sans dépendance entre elles ; les ordonner (depends_on) ou les fusionner |
| TK-010,TK-015 | S72 | collision possible : TK-010 et TK-015 touchent CP-02 sans dépendance entre elles ; les ordonner (depends_on) ou les fusionner |
| TK-010,TK-016 | S72 | collision possible : TK-010 et TK-016 touchent CP-02 sans dépendance entre elles ; les ordonner (depends_on) ou les fusionner |
| TK-011,TK-012 | S72 | collision possible : TK-011 et TK-012 touchent CP-02 sans dépendance entre elles ; les ordonner (depends_on) ou les fusionner |
| TK-011,TK-013 | S72 | collision possible : TK-011 et TK-013 touchent CP-02 sans dépendance entre elles ; les ordonner (depends_on) ou les fusionner |
| TK-011,TK-014 | S72 | collision possible : TK-011 et TK-014 touchent CP-02 sans dépendance entre elles ; les ordonner (depends_on) ou les fusionner |
| TK-011,TK-015 | S72 | collision possible : TK-011 et TK-015 touchent CP-02 sans dépendance entre elles ; les ordonner (depends_on) ou les fusionner |
| TK-011,TK-016 | S72 | collision possible : TK-011 et TK-016 touchent CP-02 sans dépendance entre elles ; les ordonner (depends_on) ou les fusionner |
| TK-012,TK-013 | S72 | collision possible : TK-012 et TK-013 touchent CP-02 sans dépendance entre elles ; les ordonner (depends_on) ou les fusionner |
| TK-012,TK-014 | S72 | collision possible : TK-012 et TK-014 touchent CP-02 sans dépendance entre elles ; les ordonner (depends_on) ou les fusionner |
| TK-012,TK-015 | S72 | collision possible : TK-012 et TK-015 touchent CP-02 sans dépendance entre elles ; les ordonner (depends_on) ou les fusionner |
| TK-012,TK-016 | S72 | collision possible : TK-012 et TK-016 touchent CP-02 sans dépendance entre elles ; les ordonner (depends_on) ou les fusionner |
| TK-013,TK-014 | S72 | collision possible : TK-013 et TK-014 touchent CP-02 sans dépendance entre elles ; les ordonner (depends_on) ou les fusionner |
| TK-013,TK-015 | S72 | collision possible : TK-013 et TK-015 touchent CP-02 sans dépendance entre elles ; les ordonner (depends_on) ou les fusionner |
| TK-013,TK-016 | S72 | collision possible : TK-013 et TK-016 touchent CP-02 sans dépendance entre elles ; les ordonner (depends_on) ou les fusionner |
| TK-014,TK-015 | S72 | collision possible : TK-014 et TK-015 touchent CP-02 sans dépendance entre elles ; les ordonner (depends_on) ou les fusionner |
| TK-014,TK-016 | S72 | collision possible : TK-014 et TK-016 touchent CP-02 sans dépendance entre elles ; les ordonner (depends_on) ou les fusionner |
| TK-015,TK-016 | S72 | collision possible : TK-015 et TK-016 touchent CP-02 sans dépendance entre elles ; les ordonner (depends_on) ou les fusionner |
| TK-017,TK-018 | S72 | collision possible : TK-017 et TK-018 touchent CP-01 sans dépendance entre elles ; les ordonner (depends_on) ou les fusionner |
| TK-017,TK-019 | S72 | collision possible : TK-017 et TK-019 touchent CP-01 sans dépendance entre elles ; les ordonner (depends_on) ou les fusionner |
| TK-017,TK-020 | S72 | collision possible : TK-017 et TK-020 touchent CP-01 sans dépendance entre elles ; les ordonner (depends_on) ou les fusionner |
| TK-017,TK-021 | S72 | collision possible : TK-017 et TK-021 touchent CP-01 sans dépendance entre elles ; les ordonner (depends_on) ou les fusionner |
| TK-017,TK-024 | S72 | collision possible : TK-017 et TK-024 touchent CP-01 sans dépendance entre elles ; les ordonner (depends_on) ou les fusionner |
| TK-018,TK-019 | S72 | collision possible : TK-018 et TK-019 touchent CP-01 sans dépendance entre elles ; les ordonner (depends_on) ou les fusionner |
| TK-018,TK-020 | S72 | collision possible : TK-018 et TK-020 touchent CP-01 sans dépendance entre elles ; les ordonner (depends_on) ou les fusionner |
| TK-018,TK-021 | S72 | collision possible : TK-018 et TK-021 touchent CP-01 sans dépendance entre elles ; les ordonner (depends_on) ou les fusionner |
| TK-018,TK-024 | S72 | collision possible : TK-018 et TK-024 touchent CP-01 sans dépendance entre elles ; les ordonner (depends_on) ou les fusionner |
| TK-019,TK-020 | S72 | collision possible : TK-019 et TK-020 touchent CP-01 sans dépendance entre elles ; les ordonner (depends_on) ou les fusionner |
| TK-019,TK-021 | S72 | collision possible : TK-019 et TK-021 touchent CP-01 sans dépendance entre elles ; les ordonner (depends_on) ou les fusionner |
| TK-019,TK-024 | S72 | collision possible : TK-019 et TK-024 touchent CP-01 sans dépendance entre elles ; les ordonner (depends_on) ou les fusionner |
| TK-020,TK-021 | S72 | collision possible : TK-020 et TK-021 touchent CP-01 sans dépendance entre elles ; les ordonner (depends_on) ou les fusionner |
| TK-020,TK-024 | S72 | collision possible : TK-020 et TK-024 touchent CP-01 sans dépendance entre elles ; les ordonner (depends_on) ou les fusionner |
| TK-021,TK-024 | S72 | collision possible : TK-021 et TK-024 touchent CP-01 sans dépendance entre elles ; les ordonner (depends_on) ou les fusionner |
| TK-022,TK-023 | S72 | collision possible : TK-022 et TK-023 touchent CP-03 sans dépendance entre elles ; les ordonner (depends_on) ou les fusionner |
| TK-022,TK-027 | S72 | collision possible : TK-022 et TK-027 touchent CP-03 sans dépendance entre elles ; les ordonner (depends_on) ou les fusionner |
| TK-023,TK-027 | S72 | collision possible : TK-023 et TK-027 touchent CP-03 sans dépendance entre elles ; les ordonner (depends_on) ou les fusionner |
| TK-025,TK-026 | S72 | collision possible : TK-025 et TK-026 touchent CP-01 sans dépendance entre elles ; les ordonner (depends_on) ou les fusionner |
| TK-028,TK-029 | S72 | collision possible : TK-028 et TK-029 touchent CP-03 sans dépendance entre elles ; les ordonner (depends_on) ou les fusionner |
| TK-028,TK-030 | S72 | collision possible : TK-028 et TK-030 touchent CP-03 sans dépendance entre elles ; les ordonner (depends_on) ou les fusionner |
| TK-029,TK-030 | S72 | collision possible : TK-029 et TK-030 touchent CP-03 sans dépendance entre elles ; les ordonner (depends_on) ou les fusionner |
| TK-032,TK-033 | S72 | collision possible : TK-032 et TK-033 touchent CP-07 sans dépendance entre elles ; les ordonner (depends_on) ou les fusionner |
| TK-032,TK-034 | S72 | collision possible : TK-032 et TK-034 touchent CP-07 sans dépendance entre elles ; les ordonner (depends_on) ou les fusionner |
| TK-032,TK-035 | S72 | collision possible : TK-032 et TK-035 touchent CP-07 sans dépendance entre elles ; les ordonner (depends_on) ou les fusionner |
| TK-032,TK-036 | S72 | collision possible : TK-032 et TK-036 touchent CP-07 sans dépendance entre elles ; les ordonner (depends_on) ou les fusionner |
| TK-032,TK-037 | S72 | collision possible : TK-032 et TK-037 touchent CP-07 sans dépendance entre elles ; les ordonner (depends_on) ou les fusionner |
| TK-032,TK-040 | S72 | collision possible : TK-032 et TK-040 touchent CP-07 sans dépendance entre elles ; les ordonner (depends_on) ou les fusionner |
| TK-032,TK-041 | S72 | collision possible : TK-032 et TK-041 touchent CP-07 sans dépendance entre elles ; les ordonner (depends_on) ou les fusionner |
| TK-032,TK-042 | S72 | collision possible : TK-032 et TK-042 touchent CP-07 sans dépendance entre elles ; les ordonner (depends_on) ou les fusionner |
| TK-032,TK-043 | S72 | collision possible : TK-032 et TK-043 touchent CP-07 sans dépendance entre elles ; les ordonner (depends_on) ou les fusionner |
| TK-032,TK-044 | S72 | collision possible : TK-032 et TK-044 touchent CP-07 sans dépendance entre elles ; les ordonner (depends_on) ou les fusionner |
| TK-032,TK-045 | S72 | collision possible : TK-032 et TK-045 touchent CP-07 sans dépendance entre elles ; les ordonner (depends_on) ou les fusionner |
| TK-032,TK-046 | S72 | collision possible : TK-032 et TK-046 touchent CP-07 sans dépendance entre elles ; les ordonner (depends_on) ou les fusionner |
| TK-032,TK-047 | S72 | collision possible : TK-032 et TK-047 touchent CP-07 sans dépendance entre elles ; les ordonner (depends_on) ou les fusionner |
| TK-033,TK-034 | S72 | collision possible : TK-033 et TK-034 touchent CP-07 sans dépendance entre elles ; les ordonner (depends_on) ou les fusionner |
| TK-033,TK-035 | S72 | collision possible : TK-033 et TK-035 touchent CP-07 sans dépendance entre elles ; les ordonner (depends_on) ou les fusionner |
| TK-033,TK-036 | S72 | collision possible : TK-033 et TK-036 touchent CP-07 sans dépendance entre elles ; les ordonner (depends_on) ou les fusionner |
| TK-033,TK-037 | S72 | collision possible : TK-033 et TK-037 touchent CP-07 sans dépendance entre elles ; les ordonner (depends_on) ou les fusionner |
| TK-033,TK-040 | S72 | collision possible : TK-033 et TK-040 touchent CP-07 sans dépendance entre elles ; les ordonner (depends_on) ou les fusionner |
| TK-033,TK-041 | S72 | collision possible : TK-033 et TK-041 touchent CP-07 sans dépendance entre elles ; les ordonner (depends_on) ou les fusionner |
| TK-033,TK-042 | S72 | collision possible : TK-033 et TK-042 touchent CP-07 sans dépendance entre elles ; les ordonner (depends_on) ou les fusionner |
| TK-033,TK-043 | S72 | collision possible : TK-033 et TK-043 touchent CP-07 sans dépendance entre elles ; les ordonner (depends_on) ou les fusionner |
| TK-033,TK-044 | S72 | collision possible : TK-033 et TK-044 touchent CP-07 sans dépendance entre elles ; les ordonner (depends_on) ou les fusionner |
| TK-033,TK-045 | S72 | collision possible : TK-033 et TK-045 touchent CP-07 sans dépendance entre elles ; les ordonner (depends_on) ou les fusionner |
| TK-033,TK-046 | S72 | collision possible : TK-033 et TK-046 touchent CP-07 sans dépendance entre elles ; les ordonner (depends_on) ou les fusionner |
| TK-033,TK-047 | S72 | collision possible : TK-033 et TK-047 touchent CP-07 sans dépendance entre elles ; les ordonner (depends_on) ou les fusionner |
| TK-034,TK-035 | S72 | collision possible : TK-034 et TK-035 touchent CP-07 sans dépendance entre elles ; les ordonner (depends_on) ou les fusionner |
| TK-034,TK-036 | S72 | collision possible : TK-034 et TK-036 touchent CP-07 sans dépendance entre elles ; les ordonner (depends_on) ou les fusionner |
| TK-034,TK-037 | S72 | collision possible : TK-034 et TK-037 touchent CP-07 sans dépendance entre elles ; les ordonner (depends_on) ou les fusionner |
| TK-034,TK-040 | S72 | collision possible : TK-034 et TK-040 touchent CP-07 sans dépendance entre elles ; les ordonner (depends_on) ou les fusionner |
| TK-034,TK-041 | S72 | collision possible : TK-034 et TK-041 touchent CP-07 sans dépendance entre elles ; les ordonner (depends_on) ou les fusionner |
| TK-034,TK-042 | S72 | collision possible : TK-034 et TK-042 touchent CP-07 sans dépendance entre elles ; les ordonner (depends_on) ou les fusionner |
| TK-034,TK-043 | S72 | collision possible : TK-034 et TK-043 touchent CP-07 sans dépendance entre elles ; les ordonner (depends_on) ou les fusionner |
| TK-034,TK-044 | S72 | collision possible : TK-034 et TK-044 touchent CP-07 sans dépendance entre elles ; les ordonner (depends_on) ou les fusionner |
| TK-034,TK-045 | S72 | collision possible : TK-034 et TK-045 touchent CP-07 sans dépendance entre elles ; les ordonner (depends_on) ou les fusionner |
| TK-034,TK-046 | S72 | collision possible : TK-034 et TK-046 touchent CP-07 sans dépendance entre elles ; les ordonner (depends_on) ou les fusionner |
| TK-034,TK-047 | S72 | collision possible : TK-034 et TK-047 touchent CP-07 sans dépendance entre elles ; les ordonner (depends_on) ou les fusionner |
| TK-035,TK-036 | S72 | collision possible : TK-035 et TK-036 touchent CP-07 sans dépendance entre elles ; les ordonner (depends_on) ou les fusionner |
| TK-035,TK-037 | S72 | collision possible : TK-035 et TK-037 touchent CP-07 sans dépendance entre elles ; les ordonner (depends_on) ou les fusionner |
| TK-035,TK-040 | S72 | collision possible : TK-035 et TK-040 touchent CP-07 sans dépendance entre elles ; les ordonner (depends_on) ou les fusionner |
| TK-035,TK-041 | S72 | collision possible : TK-035 et TK-041 touchent CP-07 sans dépendance entre elles ; les ordonner (depends_on) ou les fusionner |
| TK-035,TK-042 | S72 | collision possible : TK-035 et TK-042 touchent CP-07 sans dépendance entre elles ; les ordonner (depends_on) ou les fusionner |
| TK-035,TK-043 | S72 | collision possible : TK-035 et TK-043 touchent CP-07 sans dépendance entre elles ; les ordonner (depends_on) ou les fusionner |
| TK-035,TK-044 | S72 | collision possible : TK-035 et TK-044 touchent CP-07 sans dépendance entre elles ; les ordonner (depends_on) ou les fusionner |
| TK-035,TK-045 | S72 | collision possible : TK-035 et TK-045 touchent CP-07 sans dépendance entre elles ; les ordonner (depends_on) ou les fusionner |
| TK-035,TK-046 | S72 | collision possible : TK-035 et TK-046 touchent CP-07 sans dépendance entre elles ; les ordonner (depends_on) ou les fusionner |
| TK-035,TK-047 | S72 | collision possible : TK-035 et TK-047 touchent CP-07 sans dépendance entre elles ; les ordonner (depends_on) ou les fusionner |
| TK-036,TK-037 | S72 | collision possible : TK-036 et TK-037 touchent CP-07 sans dépendance entre elles ; les ordonner (depends_on) ou les fusionner |
| TK-036,TK-040 | S72 | collision possible : TK-036 et TK-040 touchent CP-07 sans dépendance entre elles ; les ordonner (depends_on) ou les fusionner |
| TK-036,TK-041 | S72 | collision possible : TK-036 et TK-041 touchent CP-07 sans dépendance entre elles ; les ordonner (depends_on) ou les fusionner |
| TK-036,TK-042 | S72 | collision possible : TK-036 et TK-042 touchent CP-07 sans dépendance entre elles ; les ordonner (depends_on) ou les fusionner |
| TK-036,TK-043 | S72 | collision possible : TK-036 et TK-043 touchent CP-07 sans dépendance entre elles ; les ordonner (depends_on) ou les fusionner |
| TK-036,TK-044 | S72 | collision possible : TK-036 et TK-044 touchent CP-07 sans dépendance entre elles ; les ordonner (depends_on) ou les fusionner |
| TK-036,TK-045 | S72 | collision possible : TK-036 et TK-045 touchent CP-07 sans dépendance entre elles ; les ordonner (depends_on) ou les fusionner |
| TK-036,TK-046 | S72 | collision possible : TK-036 et TK-046 touchent CP-07 sans dépendance entre elles ; les ordonner (depends_on) ou les fusionner |
| TK-036,TK-047 | S72 | collision possible : TK-036 et TK-047 touchent CP-07 sans dépendance entre elles ; les ordonner (depends_on) ou les fusionner |
| TK-037,TK-040 | S72 | collision possible : TK-037 et TK-040 touchent CP-07 sans dépendance entre elles ; les ordonner (depends_on) ou les fusionner |
| TK-037,TK-041 | S72 | collision possible : TK-037 et TK-041 touchent CP-07 sans dépendance entre elles ; les ordonner (depends_on) ou les fusionner |
| TK-037,TK-042 | S72 | collision possible : TK-037 et TK-042 touchent CP-07 sans dépendance entre elles ; les ordonner (depends_on) ou les fusionner |
| TK-037,TK-043 | S72 | collision possible : TK-037 et TK-043 touchent CP-07 sans dépendance entre elles ; les ordonner (depends_on) ou les fusionner |
| TK-037,TK-044 | S72 | collision possible : TK-037 et TK-044 touchent CP-07 sans dépendance entre elles ; les ordonner (depends_on) ou les fusionner |
| TK-037,TK-045 | S72 | collision possible : TK-037 et TK-045 touchent CP-07 sans dépendance entre elles ; les ordonner (depends_on) ou les fusionner |
| TK-037,TK-046 | S72 | collision possible : TK-037 et TK-046 touchent CP-07 sans dépendance entre elles ; les ordonner (depends_on) ou les fusionner |
| TK-037,TK-047 | S72 | collision possible : TK-037 et TK-047 touchent CP-07 sans dépendance entre elles ; les ordonner (depends_on) ou les fusionner |
| TK-038,TK-039 | S72 | collision possible : TK-038 et TK-039 touchent CP-12 sans dépendance entre elles ; les ordonner (depends_on) ou les fusionner |
| TK-038,TK-081 | S72 | collision possible : TK-038 et TK-081 touchent CP-12 sans dépendance entre elles ; les ordonner (depends_on) ou les fusionner |
| TK-038,TK-082 | S72 | collision possible : TK-038 et TK-082 touchent CP-12 sans dépendance entre elles ; les ordonner (depends_on) ou les fusionner |
| TK-038,TK-083 | S72 | collision possible : TK-038 et TK-083 touchent CP-12 sans dépendance entre elles ; les ordonner (depends_on) ou les fusionner |
| TK-039,TK-081 | S72 | collision possible : TK-039 et TK-081 touchent CP-12 sans dépendance entre elles ; les ordonner (depends_on) ou les fusionner |
| TK-039,TK-082 | S72 | collision possible : TK-039 et TK-082 touchent CP-12 sans dépendance entre elles ; les ordonner (depends_on) ou les fusionner |
| TK-039,TK-083 | S72 | collision possible : TK-039 et TK-083 touchent CP-12 sans dépendance entre elles ; les ordonner (depends_on) ou les fusionner |
| TK-040,TK-041 | S72 | collision possible : TK-040 et TK-041 touchent CP-07 sans dépendance entre elles ; les ordonner (depends_on) ou les fusionner |
| TK-040,TK-042 | S72 | collision possible : TK-040 et TK-042 touchent CP-07 sans dépendance entre elles ; les ordonner (depends_on) ou les fusionner |
| TK-040,TK-043 | S72 | collision possible : TK-040 et TK-043 touchent CP-07 sans dépendance entre elles ; les ordonner (depends_on) ou les fusionner |
| TK-040,TK-044 | S72 | collision possible : TK-040 et TK-044 touchent CP-07 sans dépendance entre elles ; les ordonner (depends_on) ou les fusionner |
| TK-040,TK-045 | S72 | collision possible : TK-040 et TK-045 touchent CP-07 sans dépendance entre elles ; les ordonner (depends_on) ou les fusionner |
| TK-040,TK-046 | S72 | collision possible : TK-040 et TK-046 touchent CP-07 sans dépendance entre elles ; les ordonner (depends_on) ou les fusionner |
| TK-040,TK-047 | S72 | collision possible : TK-040 et TK-047 touchent CP-07 sans dépendance entre elles ; les ordonner (depends_on) ou les fusionner |
| TK-041,TK-042 | S72 | collision possible : TK-041 et TK-042 touchent CP-07 sans dépendance entre elles ; les ordonner (depends_on) ou les fusionner |
| TK-041,TK-043 | S72 | collision possible : TK-041 et TK-043 touchent CP-07 sans dépendance entre elles ; les ordonner (depends_on) ou les fusionner |
| TK-041,TK-044 | S72 | collision possible : TK-041 et TK-044 touchent CP-07 sans dépendance entre elles ; les ordonner (depends_on) ou les fusionner |
| TK-041,TK-045 | S72 | collision possible : TK-041 et TK-045 touchent CP-07 sans dépendance entre elles ; les ordonner (depends_on) ou les fusionner |
| TK-041,TK-046 | S72 | collision possible : TK-041 et TK-046 touchent CP-07 sans dépendance entre elles ; les ordonner (depends_on) ou les fusionner |
| TK-041,TK-047 | S72 | collision possible : TK-041 et TK-047 touchent CP-07 sans dépendance entre elles ; les ordonner (depends_on) ou les fusionner |
| TK-042,TK-043 | S72 | collision possible : TK-042 et TK-043 touchent CP-07 sans dépendance entre elles ; les ordonner (depends_on) ou les fusionner |
| TK-042,TK-044 | S72 | collision possible : TK-042 et TK-044 touchent CP-07 sans dépendance entre elles ; les ordonner (depends_on) ou les fusionner |
| TK-042,TK-045 | S72 | collision possible : TK-042 et TK-045 touchent CP-07 sans dépendance entre elles ; les ordonner (depends_on) ou les fusionner |
| TK-042,TK-046 | S72 | collision possible : TK-042 et TK-046 touchent CP-07 sans dépendance entre elles ; les ordonner (depends_on) ou les fusionner |
| TK-042,TK-047 | S72 | collision possible : TK-042 et TK-047 touchent CP-07 sans dépendance entre elles ; les ordonner (depends_on) ou les fusionner |
| TK-043,TK-044 | S72 | collision possible : TK-043 et TK-044 touchent CP-07 sans dépendance entre elles ; les ordonner (depends_on) ou les fusionner |
| TK-043,TK-045 | S72 | collision possible : TK-043 et TK-045 touchent CP-07 sans dépendance entre elles ; les ordonner (depends_on) ou les fusionner |
| TK-043,TK-046 | S72 | collision possible : TK-043 et TK-046 touchent CP-07 sans dépendance entre elles ; les ordonner (depends_on) ou les fusionner |
| TK-043,TK-047 | S72 | collision possible : TK-043 et TK-047 touchent CP-07 sans dépendance entre elles ; les ordonner (depends_on) ou les fusionner |
| TK-044,TK-045 | S72 | collision possible : TK-044 et TK-045 touchent CP-07 sans dépendance entre elles ; les ordonner (depends_on) ou les fusionner |
| TK-044,TK-046 | S72 | collision possible : TK-044 et TK-046 touchent CP-07 sans dépendance entre elles ; les ordonner (depends_on) ou les fusionner |
| TK-044,TK-047 | S72 | collision possible : TK-044 et TK-047 touchent CP-07 sans dépendance entre elles ; les ordonner (depends_on) ou les fusionner |
| TK-045,TK-046 | S72 | collision possible : TK-045 et TK-046 touchent CP-07 sans dépendance entre elles ; les ordonner (depends_on) ou les fusionner |
| TK-045,TK-047 | S72 | collision possible : TK-045 et TK-047 touchent CP-07 sans dépendance entre elles ; les ordonner (depends_on) ou les fusionner |
| TK-046,TK-047 | S72 | collision possible : TK-046 et TK-047 touchent CP-07 sans dépendance entre elles ; les ordonner (depends_on) ou les fusionner |
| TK-050,TK-051 | S72 | collision possible : TK-050 et TK-051 touchent CP-04 sans dépendance entre elles ; les ordonner (depends_on) ou les fusionner |
| TK-050,TK-052 | S72 | collision possible : TK-050 et TK-052 touchent CP-04 sans dépendance entre elles ; les ordonner (depends_on) ou les fusionner |
| TK-051,TK-052 | S72 | collision possible : TK-051 et TK-052 touchent CP-04 sans dépendance entre elles ; les ordonner (depends_on) ou les fusionner |
| TK-053,TK-056 | S72 | collision possible : TK-053 et TK-056 touchent CP-12 sans dépendance entre elles ; les ordonner (depends_on) ou les fusionner |
| TK-053,TK-058 | S72 | collision possible : TK-053 et TK-058 touchent CP-12 sans dépendance entre elles ; les ordonner (depends_on) ou les fusionner |
| TK-053,TK-077 | S72 | collision possible : TK-053 et TK-077 touchent CP-12 sans dépendance entre elles ; les ordonner (depends_on) ou les fusionner |
| TK-053,TK-078 | S72 | collision possible : TK-053 et TK-078 touchent CP-12 sans dépendance entre elles ; les ordonner (depends_on) ou les fusionner |
| TK-054,TK-055 | S72 | collision possible : TK-054 et TK-055 touchent CP-12 sans dépendance entre elles ; les ordonner (depends_on) ou les fusionner |
| TK-054,TK-057 | S72 | collision possible : TK-054 et TK-057 touchent CP-12 sans dépendance entre elles ; les ordonner (depends_on) ou les fusionner |
| TK-054,TK-059 | S72 | collision possible : TK-054 et TK-059 touchent CP-12 sans dépendance entre elles ; les ordonner (depends_on) ou les fusionner |
| TK-055,TK-057 | S72 | collision possible : TK-055 et TK-057 touchent CP-12 sans dépendance entre elles ; les ordonner (depends_on) ou les fusionner |
| TK-055,TK-059 | S72 | collision possible : TK-055 et TK-059 touchent CP-12 sans dépendance entre elles ; les ordonner (depends_on) ou les fusionner |
| TK-056,TK-058 | S72 | collision possible : TK-056 et TK-058 touchent CP-12 sans dépendance entre elles ; les ordonner (depends_on) ou les fusionner |
| TK-056,TK-077 | S72 | collision possible : TK-056 et TK-077 touchent CP-12 sans dépendance entre elles ; les ordonner (depends_on) ou les fusionner |
| TK-056,TK-078 | S72 | collision possible : TK-056 et TK-078 touchent CP-12 sans dépendance entre elles ; les ordonner (depends_on) ou les fusionner |
| TK-057,TK-059 | S72 | collision possible : TK-057 et TK-059 touchent CP-12 sans dépendance entre elles ; les ordonner (depends_on) ou les fusionner |
| TK-058,TK-077 | S72 | collision possible : TK-058 et TK-077 touchent CP-12 sans dépendance entre elles ; les ordonner (depends_on) ou les fusionner |
| TK-058,TK-078 | S72 | collision possible : TK-058 et TK-078 touchent CP-12 sans dépendance entre elles ; les ordonner (depends_on) ou les fusionner |
| TK-060,TK-062 | S72 | collision possible : TK-060 et TK-062 touchent CP-12 sans dépendance entre elles ; les ordonner (depends_on) ou les fusionner |
| TK-060,TK-063 | S72 | collision possible : TK-060 et TK-063 touchent CP-12 sans dépendance entre elles ; les ordonner (depends_on) ou les fusionner |
| TK-060,TK-079 | S72 | collision possible : TK-060 et TK-079 touchent CP-12 sans dépendance entre elles ; les ordonner (depends_on) ou les fusionner |
| TK-060,TK-080 | S72 | collision possible : TK-060 et TK-080 touchent CP-12 sans dépendance entre elles ; les ordonner (depends_on) ou les fusionner |
| TK-060,TK-084 | S72 | collision possible : TK-060 et TK-084 touchent CP-12 sans dépendance entre elles ; les ordonner (depends_on) ou les fusionner |
| TK-060,TK-085 | S72 | collision possible : TK-060 et TK-085 touchent CP-12 sans dépendance entre elles ; les ordonner (depends_on) ou les fusionner |
| TK-060,TK-086 | S72 | collision possible : TK-060 et TK-086 touchent CP-12 sans dépendance entre elles ; les ordonner (depends_on) ou les fusionner |
| TK-060,TK-087 | S72 | collision possible : TK-060 et TK-087 touchent CP-12 sans dépendance entre elles ; les ordonner (depends_on) ou les fusionner |
| TK-061,TK-064 | S72 | collision possible : TK-061 et TK-064 touchent CP-12 sans dépendance entre elles ; les ordonner (depends_on) ou les fusionner |
| TK-062,TK-063 | S72 | collision possible : TK-062 et TK-063 touchent CP-12 sans dépendance entre elles ; les ordonner (depends_on) ou les fusionner |
| TK-062,TK-079 | S72 | collision possible : TK-062 et TK-079 touchent CP-12 sans dépendance entre elles ; les ordonner (depends_on) ou les fusionner |
| TK-062,TK-080 | S72 | collision possible : TK-062 et TK-080 touchent CP-12 sans dépendance entre elles ; les ordonner (depends_on) ou les fusionner |
| TK-062,TK-084 | S72 | collision possible : TK-062 et TK-084 touchent CP-12 sans dépendance entre elles ; les ordonner (depends_on) ou les fusionner |
| TK-062,TK-085 | S72 | collision possible : TK-062 et TK-085 touchent CP-12 sans dépendance entre elles ; les ordonner (depends_on) ou les fusionner |
| TK-062,TK-086 | S72 | collision possible : TK-062 et TK-086 touchent CP-12 sans dépendance entre elles ; les ordonner (depends_on) ou les fusionner |
| TK-062,TK-087 | S72 | collision possible : TK-062 et TK-087 touchent CP-12 sans dépendance entre elles ; les ordonner (depends_on) ou les fusionner |
| TK-063,TK-079 | S72 | collision possible : TK-063 et TK-079 touchent CP-12 sans dépendance entre elles ; les ordonner (depends_on) ou les fusionner |
| TK-063,TK-080 | S72 | collision possible : TK-063 et TK-080 touchent CP-12 sans dépendance entre elles ; les ordonner (depends_on) ou les fusionner |
| TK-063,TK-084 | S72 | collision possible : TK-063 et TK-084 touchent CP-12 sans dépendance entre elles ; les ordonner (depends_on) ou les fusionner |
| TK-063,TK-085 | S72 | collision possible : TK-063 et TK-085 touchent CP-12 sans dépendance entre elles ; les ordonner (depends_on) ou les fusionner |
| TK-063,TK-086 | S72 | collision possible : TK-063 et TK-086 touchent CP-12 sans dépendance entre elles ; les ordonner (depends_on) ou les fusionner |
| TK-063,TK-087 | S72 | collision possible : TK-063 et TK-087 touchent CP-12 sans dépendance entre elles ; les ordonner (depends_on) ou les fusionner |
| TK-065,TK-068 | S72 | collision possible : TK-065 et TK-068 touchent CP-10 sans dépendance entre elles ; les ordonner (depends_on) ou les fusionner |
| TK-066,TK-067 | S72 | collision possible : TK-066 et TK-067 touchent CP-10 sans dépendance entre elles ; les ordonner (depends_on) ou les fusionner |
| TK-071,TK-072 | S72 | collision possible : TK-071 et TK-072 touchent CP-05 sans dépendance entre elles ; les ordonner (depends_on) ou les fusionner |
| TK-071,TK-073 | S72 | collision possible : TK-071 et TK-073 touchent CP-05 sans dépendance entre elles ; les ordonner (depends_on) ou les fusionner |
| TK-071,TK-074 | S72 | collision possible : TK-071 et TK-074 touchent CP-05 sans dépendance entre elles ; les ordonner (depends_on) ou les fusionner |
| TK-071,TK-076 | S72 | collision possible : TK-071 et TK-076 touchent CP-05 sans dépendance entre elles ; les ordonner (depends_on) ou les fusionner |
| TK-072,TK-073 | S72 | collision possible : TK-072 et TK-073 touchent CP-05 sans dépendance entre elles ; les ordonner (depends_on) ou les fusionner |
| TK-072,TK-074 | S72 | collision possible : TK-072 et TK-074 touchent CP-05 sans dépendance entre elles ; les ordonner (depends_on) ou les fusionner |
| TK-072,TK-076 | S72 | collision possible : TK-072 et TK-076 touchent CP-05 sans dépendance entre elles ; les ordonner (depends_on) ou les fusionner |
| TK-073,TK-074 | S72 | collision possible : TK-073 et TK-074 touchent CP-05 sans dépendance entre elles ; les ordonner (depends_on) ou les fusionner |
| TK-073,TK-076 | S72 | collision possible : TK-073 et TK-076 touchent CP-05 sans dépendance entre elles ; les ordonner (depends_on) ou les fusionner |
| TK-074,TK-076 | S72 | collision possible : TK-074 et TK-076 touchent CP-05 sans dépendance entre elles ; les ordonner (depends_on) ou les fusionner |
| TK-077,TK-078 | S72 | collision possible : TK-077 et TK-078 touchent CP-12 sans dépendance entre elles ; les ordonner (depends_on) ou les fusionner |
| TK-079,TK-080 | S72 | collision possible : TK-079 et TK-080 touchent CP-12 sans dépendance entre elles ; les ordonner (depends_on) ou les fusionner |
| TK-079,TK-084 | S72 | collision possible : TK-079 et TK-084 touchent CP-12 sans dépendance entre elles ; les ordonner (depends_on) ou les fusionner |
| TK-079,TK-085 | S72 | collision possible : TK-079 et TK-085 touchent CP-12 sans dépendance entre elles ; les ordonner (depends_on) ou les fusionner |
| TK-079,TK-086 | S72 | collision possible : TK-079 et TK-086 touchent CP-12 sans dépendance entre elles ; les ordonner (depends_on) ou les fusionner |
| TK-079,TK-087 | S72 | collision possible : TK-079 et TK-087 touchent CP-12 sans dépendance entre elles ; les ordonner (depends_on) ou les fusionner |
| TK-080,TK-084 | S72 | collision possible : TK-080 et TK-084 touchent CP-12 sans dépendance entre elles ; les ordonner (depends_on) ou les fusionner |
| TK-080,TK-085 | S72 | collision possible : TK-080 et TK-085 touchent CP-12 sans dépendance entre elles ; les ordonner (depends_on) ou les fusionner |
| TK-080,TK-086 | S72 | collision possible : TK-080 et TK-086 touchent CP-12 sans dépendance entre elles ; les ordonner (depends_on) ou les fusionner |
| TK-080,TK-087 | S72 | collision possible : TK-080 et TK-087 touchent CP-12 sans dépendance entre elles ; les ordonner (depends_on) ou les fusionner |
| TK-081,TK-082 | S72 | collision possible : TK-081 et TK-082 touchent CP-12 sans dépendance entre elles ; les ordonner (depends_on) ou les fusionner |
| TK-081,TK-083 | S72 | collision possible : TK-081 et TK-083 touchent CP-12 sans dépendance entre elles ; les ordonner (depends_on) ou les fusionner |
| TK-082,TK-083 | S72 | collision possible : TK-082 et TK-083 touchent CP-12 sans dépendance entre elles ; les ordonner (depends_on) ou les fusionner |
| TK-084,TK-085 | S72 | collision possible : TK-084 et TK-085 touchent CP-12 sans dépendance entre elles ; les ordonner (depends_on) ou les fusionner |
| TK-084,TK-086 | S72 | collision possible : TK-084 et TK-086 touchent CP-12 sans dépendance entre elles ; les ordonner (depends_on) ou les fusionner |
| TK-084,TK-087 | S72 | collision possible : TK-084 et TK-087 touchent CP-12 sans dépendance entre elles ; les ordonner (depends_on) ou les fusionner |
| TK-085,TK-086 | S72 | collision possible : TK-085 et TK-086 touchent CP-12 sans dépendance entre elles ; les ordonner (depends_on) ou les fusionner |
| TK-085,TK-087 | S72 | collision possible : TK-085 et TK-087 touchent CP-12 sans dépendance entre elles ; les ordonner (depends_on) ou les fusionner |
| TK-086,TK-087 | S72 | collision possible : TK-086 et TK-087 touchent CP-12 sans dépendance entre elles ; les ordonner (depends_on) ou les fusionner |
| TK-088,TK-089 | S72 | collision possible : TK-088 et TK-089 touchent CP-08 sans dépendance entre elles ; les ordonner (depends_on) ou les fusionner |
| TK-090,TK-091 | S72 | collision possible : TK-090 et TK-091 touchent CP-08 sans dépendance entre elles ; les ordonner (depends_on) ou les fusionner |
| TK-090,TK-092 | S72 | collision possible : TK-090 et TK-092 touchent CP-08 sans dépendance entre elles ; les ordonner (depends_on) ou les fusionner |
| TK-090,TK-093 | S72 | collision possible : TK-090 et TK-093 touchent CP-08 sans dépendance entre elles ; les ordonner (depends_on) ou les fusionner |
| TK-090,TK-094 | S72 | collision possible : TK-090 et TK-094 touchent CP-08 sans dépendance entre elles ; les ordonner (depends_on) ou les fusionner |
| TK-091,TK-092 | S72 | collision possible : TK-091 et TK-092 touchent CP-08 sans dépendance entre elles ; les ordonner (depends_on) ou les fusionner |
| TK-091,TK-093 | S72 | collision possible : TK-091 et TK-093 touchent CP-08 sans dépendance entre elles ; les ordonner (depends_on) ou les fusionner |
| TK-091,TK-094 | S72 | collision possible : TK-091 et TK-094 touchent CP-08 sans dépendance entre elles ; les ordonner (depends_on) ou les fusionner |
| TK-092,TK-093 | S72 | collision possible : TK-092 et TK-093 touchent CP-08 sans dépendance entre elles ; les ordonner (depends_on) ou les fusionner |
| TK-092,TK-094 | S72 | collision possible : TK-092 et TK-094 touchent CP-08 sans dépendance entre elles ; les ordonner (depends_on) ou les fusionner |
| TK-093,TK-094 | S72 | collision possible : TK-093 et TK-094 touchent CP-08 sans dépendance entre elles ; les ordonner (depends_on) ou les fusionner |
| IT-1 | S48 | itération sans capacité définie |
| IT-2 | S48 | itération sans capacité définie |
| IT-3 | S48 | itération sans capacité définie |
| IT-4 | S48 | itération sans capacité définie |
| IT-5 | S48 | itération sans capacité définie |
| IT-6 | S48 | itération sans capacité définie |
| NR-01 | S51 | vérification de NFR prévue en tests, planifiée dans aucune tâche |
| NR-05 | S51 | vérification de NFR prévue en tests, planifiée dans aucune tâche |
| NR-06 | S51 | vérification de NFR prévue en tests, planifiée dans aucune tâche |
| NR-08 | S51 | vérification de NFR prévue en tests, planifiée dans aucune tâche |
| NR-09 | S51 | vérification de NFR prévue en tests, planifiée dans aucune tâche |
| NR-10 | S51 | vérification de NFR prévue en tests, planifiée dans aucune tâche |
| NR-16 | S51 | vérification de NFR prévue en tests, planifiée dans aucune tâche |
| NR-17 | S51 | vérification de NFR prévue en tests, planifiée dans aucune tâche |
| NR-18 | S51 | vérification de NFR prévue en tests, planifiée dans aucune tâche |
| NR-19 | S51 | vérification de NFR prévue en tests, planifiée dans aucune tâche |
| NR-24 | S51 | vérification de NFR prévue en tests, planifiée dans aucune tâche |
| NR-25 | S51 | vérification de NFR prévue en tests, planifiée dans aucune tâche |
| NR-26 | S51 | vérification de NFR prévue en tests, planifiée dans aucune tâche |
| NR-27 | S51 | vérification de NFR prévue en tests, planifiée dans aucune tâche |
| NR-31 | S51 | vérification de NFR prévue en tests, planifiée dans aucune tâche |
| NR-33 | S51 | vérification de NFR prévue en tests, planifiée dans aucune tâche |
| NR-34 | S51 | vérification de NFR prévue en tests, planifiée dans aucune tâche |
| NR-35 | S51 | vérification de NFR prévue en tests, planifiée dans aucune tâche |
| NR-37 | S51 | vérification de NFR prévue en tests, planifiée dans aucune tâche |
| NR-40 | S51 | vérification de NFR prévue en tests, planifiée dans aucune tâche |
| NR-42 | S51 | vérification de NFR prévue en tests, planifiée dans aucune tâche |
| NR-50 | S51 | vérification de NFR prévue en tests, planifiée dans aucune tâche |
| NR-51 | S51 | vérification de NFR prévue en tests, planifiée dans aucune tâche |
| NR-52 | S51 | vérification de NFR prévue en tests, planifiée dans aucune tâche |
| NR-53 | S51 | vérification de NFR prévue en tests, planifiée dans aucune tâche |
| NR-54 | S51 | vérification de NFR prévue en tests, planifiée dans aucune tâche |
| NR-59 | S51 | vérification de NFR prévue en tests, planifiée dans aucune tâche |
| NR-65 | S51 | vérification de NFR prévue en tests, planifiée dans aucune tâche |
| NR-66 | S51 | vérification de NFR prévue en tests, planifiée dans aucune tâche |

---

## Relecture humaine

> Ce plan a été produit avec l'assistance d'une IA, à partir de l'état de session et des sources citées. Il ne remplace ni les entretiens, ni l'observation, ni le jugement des personnes concernées. Il doit être relu par les personnes désignées ; seules les approbations déclarées et enregistrées dans l'état font foi, et aucune n'est déduite de la présence de ce document.
