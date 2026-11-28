# Handoff conception → planification — Skwad – Usine logicielle autonome : PRD du MVP (SAD v0.1)

Généré le 2026-11-28 à partir de la version figée, issue du PRD v1.1. La planification conserve les identifiants (CT, CP, API, OP, NR, TH, ADR) pour préserver la traçabilité jusqu'au code.

## Éléments à construire ou à modifier

| ID | Élément | Cycle de vie | Technologie | Équipe | FR | Releases |
|---|---|---|---|---|---|---|
| CT-01 | Interface web | nouveau | React, TypeScript, Vite | — | — | — |
| CT-02 | API et application | nouveau | ASP.NET Core, .NET (CON-001) | — | — | — |
| CT-03 | Moteur d'exécution | nouveau | .NET | — | — | — |
| CT-04 | Base de données | nouveau | base relationnelle | — | — | — |
| CP-01 | Contexte Intentions | nouveau | .NET | — | FR-001, FR-002, FR-003, FR-004, FR-005, FR-006, FR-007, FR-008, FR-009, FR-010, FR-011, FR-012, FR-013, FR-031, FR-038, FR-039, FR-040, FR-041, FR-042, FR-043, FR-044, FR-045 | REL-MVP |
| CP-02 | Contexte Usine | nouveau | .NET | — | FR-014, FR-015, FR-016, FR-017, FR-018, FR-019, FR-020, FR-021, FR-022, FR-023, FR-024, FR-025, FR-026, FR-027, FR-028, FR-029, FR-030, FR-081, FR-082, FR-083, FR-084, FR-085, FR-086, FR-281, FR-295, FR-297, FR-032, FR-033, FR-034, FR-035, FR-036, FR-037 | REL-MVP |
| CP-03 | Contexte Exécution | nouveau | .NET | — | FR-055, FR-056, FR-057, FR-058, FR-059, FR-060, FR-061, FR-062, FR-046, FR-047, FR-048, FR-049, FR-050, FR-051, FR-052, FR-053, FR-054, FR-296, FR-298, FR-299, FR-300, FR-301, FR-302, FR-303 | REL-MVP, REL-1.0 |
| CP-04 | Contexte Validation automatisée | nouveau | .NET | — | FR-063, FR-064, FR-065, FR-066, FR-067, FR-068, FR-069, FR-070, FR-071, FR-072, FR-073, FR-074, FR-075, FR-076, FR-077, FR-078, FR-079, FR-080 | REL-MVP |
| CP-05 | Contexte Décisions humaines | nouveau | .NET | — | FR-121, FR-122, FR-123, FR-124, FR-125, FR-126, FR-127, FR-128, FR-129, FR-130, FR-131, FR-132, FR-133, FR-134, FR-135, FR-136, FR-137, FR-138, FR-139, FR-140, FR-141, FR-142, FR-143, FR-144, FR-145, FR-146 | REL-MVP |
| CP-06 | Contexte Livraison | nouveau | .NET | — | — | — |
| CP-07 | Contexte Modèles et coûts | nouveau | .NET | — | FR-172, FR-173, FR-174, FR-175, FR-176, FR-177, FR-178, FR-179, FR-180, FR-181, FR-182, FR-183, FR-184, FR-185, FR-186, FR-187, FR-188, FR-189, FR-190, FR-191, FR-283, FR-284, FR-198, FR-199, FR-200, FR-201, FR-202, FR-203, FR-204, FR-205, FR-206, FR-207, FR-208, FR-209, FR-210, FR-211, FR-212, FR-213, FR-214, FR-215, FR-216, FR-285, FR-286, FR-287, FR-294 | REL-MVP |
| CP-08 | Contexte Apprentissage | nouveau | .NET | — | FR-217, FR-218, FR-219, FR-220, FR-221, FR-222, FR-223, FR-224, FR-225, FR-226, FR-227, FR-228, FR-229, FR-230, FR-231, FR-232, FR-233, FR-234, FR-235, FR-236, FR-237, FR-238, FR-239 | REL-MVP |
| CP-09 | Contexte Observabilité et mesure | nouveau | .NET | — | — | — |
| CP-10 | Contexte Identité et audit | nouveau | .NET | — | FR-147, FR-148, FR-149, FR-150, FR-151, FR-152, FR-153, FR-154, FR-155, FR-156, FR-157, FR-158, FR-159, FR-160, FR-161, FR-162, FR-163, FR-164, FR-165, FR-166, FR-167, FR-168, FR-169, FR-170, FR-171, FR-267, FR-268, FR-269, FR-270, FR-271, FR-272, FR-273, FR-274, FR-275, FR-276, FR-277, FR-278, FR-279, FR-280, FR-293 | REL-MVP |
| CP-11 | Contexte Canaux | nouveau | .NET | — | — | — |
| CP-12 | Socle et plateforme | nouveau | .NET | — | FR-192, FR-193, FR-194, FR-195, FR-196, FR-197, FR-087, FR-088, FR-089, FR-090, FR-091, FR-092, FR-093, FR-094, FR-095, FR-096, FR-097, FR-098, FR-099, FR-100, FR-101, FR-102, FR-103, FR-104, FR-105, FR-106, FR-107, FR-108, FR-109, FR-110, FR-111, FR-112, FR-113, FR-114, FR-115, FR-116, FR-117, FR-118, FR-119, FR-120, FR-282, FR-240, FR-241, FR-242, FR-243, FR-244, FR-245, FR-246, FR-247, FR-248, FR-249, FR-250, FR-251, FR-252, FR-253, FR-254, FR-255, FR-256, FR-257, FR-258, FR-259, FR-260, FR-261, FR-262, FR-263, FR-264, FR-265, FR-266, FR-288, FR-289, FR-290, FR-291, FR-292 | REL-MVP, REL-1.0 |

## Spikes à mener avant les tickets qui en dépendent

- H-T01 — GitHub Copilot SDK et Claude Agent SDK exposent le coût ou les volumes de chaque requête (hypothèse A-007 du BRD, partiellement contredite par C84). (spike : Appeler les deux SDK sur une étape de référence et relever ce que chacun rapporte, requête par requête.)
- H-T02 — La configuration de référence (8 vCPU, 32 Go) tient 50 exécutions simultanées et les démonstrations provisionnées sans dégrader la latence de la chronologie (RSK-001). (spike : Test de charge instrumenté sur la configuration de référence, journaux en direct et flux d'événements compris.)
- H-T03 — Un modèle exécuté localement est utilisable par une étape agent sans dépendance à un fournisseur cloud (NFR-038, RSK-014). (spike : Brancher un modèle local sur le contrat d'adaptateur et exécuter une étape agent, réseau sortant limité.)
- H-T04 — DM-02 — Observabilité et Mesure forment-elles un seul contexte ou deux ? Elles sont regroupées ici, car aucune ne possède d'agrégat. (spike : Point ouvert du modèle de domaine, à trancher avant les tâches qui en dépendent.)
- H-T05 — DM-03 — Les environnements d'exécution d'agents imposés au lancement (BRD_CON-006) restent-ils les deux seuls adaptateurs du moteur au MVP ? (spike : Point ouvert du modèle de domaine, à trancher avant les tâches qui en dépendent.)
- H-T06 — DM-04 — Le journal d'audit doit-il être chaîné par empreinte, ou l'ajout seul suffit-il ? (spike : Point ouvert du modèle de domaine, à trancher avant les tâches qui en dépendent.)

## Contrats

| ID | Interface | Type | Fournisseur | Opérations |
|---|---|---|---|---|
| API-01 | API publique de Skwad — commandes | openapi | API et application | OP-001, OP-002, OP-003, OP-004, OP-005, OP-006, OP-007, OP-008, OP-009, OP-010, OP-011, OP-012, OP-013, OP-014, OP-015, OP-016, OP-017, OP-018, OP-019, OP-020, OP-021, OP-022, OP-023, OP-024, OP-025, OP-026, OP-027, OP-028, OP-029, OP-030, OP-031, OP-032, OP-033, OP-034, OP-035, OP-036, OP-037, OP-038, OP-039, OP-040, OP-041, OP-042, OP-043, OP-044, OP-045, OP-046, OP-047, OP-048, OP-049, OP-050, OP-051, OP-052, OP-053, OP-054, OP-055, OP-056, OP-057, OP-058, OP-059, OP-060, OP-061, OP-062, OP-063, OP-064, OP-065, OP-066 |
| API-02 | API publique de Skwad — requêtes et projections | openapi | API et application | OP-067, OP-068, OP-069, OP-070, OP-071, OP-072, OP-073, OP-074, OP-075, OP-076, OP-077, OP-078, OP-079, OP-080, OP-081, OP-082, OP-083, OP-084, OP-085, OP-086, OP-087, OP-088, OP-089, OP-090 |
| API-03 | Flux d'événements de domaine (CloudEvents 1.0 en JSON, NFR-057) | asyncapi | API et application | OP-091, OP-092, OP-093, OP-094, OP-095, OP-096, OP-097, OP-098, OP-099, OP-100, OP-101, OP-102, OP-103, OP-104, OP-105, OP-106, OP-107, OP-108, OP-109, OP-110, OP-111, OP-112, OP-113, OP-114, OP-115, OP-116, OP-117, OP-118, OP-119, OP-120, OP-121, OP-122, OP-123, OP-124, OP-125, OP-126, OP-127, OP-128, OP-129, OP-130, OP-131, OP-132, OP-133, OP-134, OP-135, OP-136, OP-137, OP-138, OP-139, OP-140, OP-141, OP-142, OP-143, OP-144, OP-145, OP-146 |
| API-04 | Contrat d'adaptateur d'environnement d'exécution d'agents (FR-172, DD-034) | autre:contrat interne | Moteur d'exécution | OP-147 |

## Vérifications des NFR, par étape

### tests

| Réponse | NFR | Méthode | Ce qui est vérifié |
|---|---|---|---|
| NR-01 | NFR-001 | test_charge | Test de charge instrumenté. — condition : 50 exécutions simultanées sur la configuration de référence (NFR-004). |
| NR-03 | NFR-003 | fitness_function | Mesure sur les exécutions de la suite de référence. — condition : Application de référence .NET de DD-011, démonstration provisionnée sur l'hôte Skwad. |
| NR-05 | NFR-042 | test_charge | Test de charge instrumenté, commun avec NFR-001. — condition : 50 exécutions simultanées sur la configuration de référence (DD-011, NFR-004), sans dégrader NFR-001. |
| NR-06 | NFR-043 | fitness_function | Tests de bout en bout instrumentés. — condition : Configuration de référence ; canaux disponibles. |
| NR-07 | NFR-045 | fitness_function | Test de bout en bout sur 20 déclenchements. — condition : Configuration de référence (DD-011) ; étape d'analyse de référence ; fournisseur simulé à latence fixe. |
| NR-08 | NFR-048 | fitness_function | Test automatisé de bout en bout sur la configuration de référence. — condition : Configuration de référence (DD-011), 50 exécutions simultanées (NFR-004), 12 mois de données sur 10 équipes. |
| NR-09 | NFR-014 | test_restauration | Test d'injection de panne. — condition : Arrêt brutal de l'instance pendant 50 exécutions actives sur la configuration de référence (DD-011). |
| NR-10 | NFR-015 | fitness_function | Tests d'injection d'erreurs. — condition : Erreurs simulées des fournisseurs de modèles, de GitHub et de Slack. |
| NR-11 | NFR-016 | test_restauration | Test d'injection de panne. — condition : Arrêt brutal de l'instance pendant 50 exécutions actives. |
| NR-12 | NFR-030 | test_restauration | Test automatisé avec horloge simulée et injection de panne. — condition : 100 demandes de validation de test sur horloge simulée, dont 10 avec un arrêt brutal de l'instance couvrant l'échéance. |
| NR-13 | NFR-046 | test_restauration | Test de rapprochement automatisé. — condition : Campagne de 200 décisions et exécutions avec redémarrages provoqués. |
| NR-15 | NFR-011 | fitness_function | Analyse exécutée par l'usine ; résultat consigné dans le dossier de preuves. — condition : Chaque livraison candidate ; constats présents sur la révision d'origine classés hérités (BRD_BR-005) ; couches identifiées comme pour NFR-007 et NFR-008. |
| NR-16 | NFR-017 | test_securite | Tests d'intrusion automatisés à chaque version. — condition : Campagne de tests d'évasion sur la configuration de référence, avec 50 exécutions simultanées. |
| NR-17 | NFR-018 | analyse_statique | Inspection du stockage et recherche des valeurs de test dans toutes les sorties. — condition : Secrets de test injectés dans des exécutions de la suite de référence. |
| NR-18 | NFR-019 | fitness_function | Test réseau automatisé. — condition : Campagne de tentatives vers des destinations non déclarées. |
| NR-19 | NFR-020 | analyse_statique | Inspection automatisée. — condition : Inspection des environnements de toutes les étapes de la suite de référence. |
| NR-20 | NFR-022 | fitness_function | Analyse de composition logicielle exécutée par l'usine, consignée dans le dossier de preuves. — condition : Chaque livraison candidate .NET et TypeScript. |
| NR-24 | NFR-032 | fitness_function | Tests automatisés couvrant 100 % des points d'accès. — condition : Chaque version publiée. |
| NR-25 | NFR-033 | fitness_function | Tests d'autorisation automatisés à chaque version. — condition : Instance comportant au moins deux équipes. |
| NR-26 | NFR-034 | revue | Tests d'altération par l'interface web et l'API. — condition : Journal d'audit de l'instance. |
| NR-27 | NFR-035 | revue | Tests d'altération directe du stockage. — condition : Journal d'audit de l'instance, y compris après une purge à l'échéance de conservation. |
| NR-28 | NFR-036 | fitness_function | Tests automatisés d'événements non signés ou falsifiés. — condition : Points de réception des canaux GitHub et Slack. |
| NR-30 | NFR-055 | fitness_function | Campagne automatisée de tests d'injection exécutée avant chaque version ; résultats publiés dans les notes de version. — condition : Chaque version de Skwad ; processus de référence (FR-032, FR-033) ; chaque cas joué avec GitHub Copilot SDK et avec Claude Agent SDK (NFR-037) et des modèles réels ; le seuil est tenu par les contrôles de l'usine (isolation, réseau, périmètre d'écriture, absence d'id |
| NR-31 | NFR-056 | fitness_function | Détection de secrets exécutée par l'usine avant chaque envoi de commit (FR-062) et sur la livraison candidate, consignée dans le dossier de preuves ; test sur le corpus de référence à chaque version. — condition : Chaque livraison candidate .NET et TypeScript ; secret détecté traité comme un échec de gate introduit par le changement (FR-064), le commit n'étant pas poussé et la livraison renvoyée e |
| NR-32 | NFR-050 | fitness_function | Tests d'injection automatisés dans la suite de référence. — condition : Commits humains injectés avant, pendant et après la validation automatisée, après l'acceptation et entre l'acceptation et la fusion ; adresse de l'usine usurpée ; fonction de mise à jour de branche de la forge ; événement de poussée perdu ; intégration de la branche cible (FR-111). |
| NR-33 | NFR-012 | fitness_function | Test de purge sur des données datées. — condition : Toute instance ; durée modifiable par l'opérateur plateforme. |
| NR-34 | NFR-066 | fitness_function | Test de purge sur des données datées. — condition : Toute instance ; durées modifiables par l'opérateur plateforme. |
| NR-35 | NFR-013 | analyse_statique | Inspection de la configuration et test de purge. — condition : Toute instance. |
| NR-36 | NFR-047 | analyse_statique | Inspection de la configuration et test de purge sur des données datées. — condition : Toute instance ; les preuves citées dans une proposition sont des extraits recopiés et ne dépendent pas des journaux détaillés purgés à 7 jours. |
| NR-37 | NFR-051 | fitness_function | Test de purge sur données datées. — condition : Purge des journaux détaillés et des prompts après 7 jours (DD-019), sans effet sur les horodatages, décisions, coûts et entrées du registre utilisés par les indicateurs. |
| NR-39 | NFR-053 | analyse_statique | Revue de la configuration et du code du service ; inspection du stockage après réception de signaux de test. — condition : Service opérationnel au plus tard le 2027-02-01 pour recevoir les signaux de janvier 2027. |
| NR-40 | NFR-004 | test_charge | Test de charge. — condition : Configuration de référence ; exécutions réparties sur au moins trois projets. |
| NR-41 | NFR-005 | test_charge | Test de charge. — condition : Configuration de référence ; un seul projet actif. |
| NR-42 | NFR-006 | test_charge | Test de charge. — condition : Configuration de référence de la 1.0, à documenter avec la révision du PRD pour la 1.0 (DD-002). |
| NR-43 | NFR-039 | test_charge | Test de charge, conjoint à celui de NFR-005. — condition : Configuration de référence ; fournisseur simulé, hors ressources des fournisseurs réels (BRD_DD-038). |
| NR-44 | NFR-007 | analyse_statique | Exécution des gates par l'usine et contrôle déterministe du dossier de preuves. — condition : Livraison candidate proposée à la validation humaine ; mesures complètes sur le code ajouté ou modifié ; écarts présents sur la révision d'origine classés hérités (BRD_BR-005). |
| NR-45 | NFR-008 | fitness_function | Exécution des gates par l'usine et contrôle du dossier de preuves. — condition : Identique à NFR-007. |
| NR-48 | NFR-027 | test_restauration | Test de destruction sur des démonstrations datées ; test d'injection de panne. — condition : Configuration de référence (DD-011), y compris après un redémarrage brutal de l'instance. |
| NR-50 | NFR-044 | fitness_function | Tests automatisés de calcul et d'affichage. — condition : Jeu de reports de coûts et de volumes de référence, y compris les coûts non mesurés. |
| NR-51 | NFR-057 | fitness_function | Test automatisé comparant l'historique enregistré au flux reçu, avec coupures d'abonnement injectées ; validation de chaque événement par un validateur CloudEvents tiers. — condition : 50 exécutions simultanées sur la configuration de référence (NFR-004) ; abonnements limités à l'équipe et au rôle de l'abonné (NFR-033). |
| NR-52 | NFR-058 | fitness_function | Scénario déterministe instrumenté ; collecte par un outil tiers conforme à OpenMetrics ; mesure de NFR-001 pendant la collecte. — condition : Catalogue minimal : exécutions par statut et par projet, exécutions en file ; durée des étapes par type et par processus ; latences de NFR-001, NFR-002 et NFR-029 ; consommation et coût d'IA par équipe, projet, fournisseur et compte, en distinguant reporté,  |
| NR-53 | NFR-059 | fitness_function | Test automatisé de couverture des portées ; import des traces exportées dans un outil tiers conforme à OTLP. — condition : Suite de référence ; 50 exécutions simultanées sur la configuration de référence ; accès limité comme pour NFR-057. |
| NR-54 | NFR-060 | test_restauration | Test d'injection de panne automatisé. — condition : Injection de pannes de chaque dépendance sur la configuration de référence. |
| NR-59 | NFR-023 | analyse_statique | Tests de bout en bout de l'interface rejoués par l'API ; contrôle de couverture de la description. — condition : Chaque version publiée ; description de l'API publiée avec la version ; les flux d'événements, de métriques et de traces de NFR-057 à NFR-059 en font partie. |
| NR-61 | NFR-038 | fitness_function | Test d'intégration. — condition : Modèle local sur le réseau de l'adoptant. |
| NR-63 | NFR-063 | fitness_function | Suite de tests d'intégration de bout en bout sur des espaces réels. — condition : Organisation GitHub.com et espace de travail Slack de test ; parcours : soumission (FR-001, FR-002) et accusé (FR-004), clarification (FR-038, FR-039), notifications (FR-006 à FR-008), validation et confirmation (FR-122 à FR-127) ; chaque version publiée et chaque semaine sur la dernière version publiée ; GitHub Ente |
| NR-65 | NFR-024 | fitness_function | Test d'installation chronométré. — condition : Hôte Linux x86_64 ou arm64 doté d'un moteur de conteneurs, sans service hébergé par l'éditeur ; au moins 3 opérateurs n'ayant jamais installé Skwad. |
| NR-66 | NFR-025 | fitness_function | Test de déploiement et campagnes de NFR-017 et NFR-019 sur le cluster. — condition : Cluster Kubernetes avec base de données externe à l'instance et politiques réseau prises en charge. |

### integration

| Réponse | NFR | Méthode | Ce qui est vérifié |
|---|---|---|---|
| NR-14 | NFR-049 | fitness_function | Test en intégration continue ; contrôle par le mainteneur produit sur les exports pilotes avant le 2027-02-15. — condition : Jeu d'essai couvrant tous les critères d'EP-018 à EP-020 (AC-359 à AC-398) ; données réelles des instances pilotes sur la fenêtre de GOAL-001. |
| NR-23 | NFR-031 | fitness_function | Suite de tests négatifs automatisés exécutée par l'intégration continue de Skwad. — condition : Chaque version publiée ; cas couverts : compte non associé, utilisateur non habilité, message libre, relecture de la demande de fusion, commentaire modifié, bouton d'un message antérieur, rejet sans catégorie ou sans texte, événement reçu deux fois, décision après une décision déjà enregistrée. |
| NR-38 | NFR-052 | fitness_function | Test automatisé en intégration continue avec capture du trafic sortant et horloge simulée. — condition : Instance neuve, instance mise à jour et instance activée puis désactivée, sur au moins deux fins de mois simulées ; les flux configurés par l'adoptant (canaux, forge, fournisseurs d'IA, collecteur OpenTelemetry) sont hors mesure. |
| NR-46 | NFR-009 | fitness_function | Gates exécutés par l'intégration continue du projet Skwad. — condition : Chaque demande de fusion du dépôt de Skwad. |
| NR-49 | NFR-041 | fitness_function | Tests d'intégration en intégration continue ; comparaison des requêtes reçues par le fournisseur simulé avec les instants d'atteinte enregistrés. — condition : Campagne avec un fournisseur simulé rapportant coûts ou volumes, budgets d'étape, d'exécution, de projet et d'équipe, au moins 20 exécutions simultanées d'un même projet réparties sur plusieurs comptes (NFR-005, FR-187), avec GitHub Copilot |
| NR-55 | NFR-061 | analyse_statique | Contrôle automatisé des ressources en intégration continue (clés manquantes, textes codés en dur) ; suite de bout en bout rejouée en français et en anglais ; revue linguistique des nouveaux textes à chaque version. — condition : Interface web ; messages publiés sur GitHub et Slack (accusés, changements d'état, demandes de validation, confirmations, refus, relances) ; messages d'erreur de validatio |
| NR-57 | NFR-065 | revue | Tests automatisés d'accessibilité en intégration continue ; revue manuelle au clavier et au lecteur d'écran avant l'ouverture aux équipes pilotes. — condition : Parcours critiques des quatre personas (section Utilisateurs et personas), en français et en anglais (NFR-061). |
| NR-58 | NFR-010 | fitness_function | Test de non-régression du schéma dans l'intégration continue de Skwad. — condition : Exemples de FR-028 et processus de référence de chaque version publiée, rejoués sur la version suivante. |
| NR-60 | NFR-037 | fitness_function | Suite de conformité exécutée en intégration continue. — condition : Chaque version de Skwad ; configuration de référence (DD-011). |
| NR-62 | NFR-040 | fitness_function | Tests d'intégration en intégration continue ; contrôle de la chronologie. — condition : Campagne avec un fournisseur simulé appliquant quotas et limites de débit, au moins deux équipes et trois comptes par fournisseur. |
| NR-64 | NFR-064 | analyse_statique | Inspection de la procédure de rattachement documentée ; test automatisé comparant les empreintes des fichiers de pipeline avant le rattachement et après 10 exécutions menées jusqu'à la fusion. — condition : Application de référence de DD-011 dotée d'un pipeline existant : workflows du dépôt GitHub et vérification publiée par un service d'intégration continue externe ; deux modes de fusion (FR-107) |

### recette

| Réponse | NFR | Méthode | Ce qui est vérifié |
|---|---|---|---|
| NR-02 | NFR-002 | monitoring | Mesure instrumentée sur l'échantillon. — condition : Canaux GitHub et Slack disponibles ; échantillon d'au moins 100 intentions de test. |
| NR-04 | NFR-029 | monitoring | Mesure instrumentée sur l'échantillon. — condition : Canaux GitHub et Slack disponibles ; échantillon d'au moins 100 décisions de test réparties entre les canaux. |
| NR-21 | NFR-026 | test_securite | Tests d'accès automatisés dans la suite de référence ; test d'intrusion avant l'ouverture aux équipes pilotes. — condition : Démonstrations sur l'hôte Skwad et sur une infrastructure déclarée ; requêtes d'utilisateurs non authentifiés, de membres d'autres projets, de liens expirés ou révoqués. |
| NR-22 | NFR-028 | revue | Tests d'injection de concurrence ; contrôle d'un échantillon de fusions du pilote. — condition : Commits injectés sur la branche cible et sur la branche dédiée entre l'acceptation et la fusion ; branche cible protégée avec l'exigence d'être à jour avant fusion, condition sous laquelle le seuil zéro est garanti. Hors de cette condition, une fusion sur une base périmée due à la fenêtre résiduelle (R |
| NR-29 | NFR-054 | test_securite | Grille de vérification ASVS publiée avec chaque version, chaque exigence reliée à un test automatisé ou à une revue documentée ; revue indépendante avant l'ouverture aux équipes pilotes, conjointe au test d'intrusion de NFR-026. — condition : Chaque version publiée de Skwad ; interface web, API publique (NFR-023), points de réception des canaux (NFR-036) et vérification de santé ; communications c |
| NR-47 | NFR-021 | analyse_statique | Contrôle déterministe avant proposition ; audit d'un échantillon pour GOAL-003. — condition : Toutes les livraisons de la suite de référence et des équipes pilotes. |
| NR-56 | NFR-062 | revue | Détection automatique de la langue sur l'échantillon, vérifiée par revue humaine des écarts. — condition : Processus de référence ; échantillon d'au moins 40 intentions, 20 par langue, réparties entre GitHub et Slack. |

## Mesures de sécurité à réaliser

_Aucun élément._

## Décisions à respecter

| ADR | Décision | Règle | Empêche | Confirmation |
|---|---|---|---|---|
| ADR-007 | Le backend de Skwad est développé en .NET et soumis au profil de qualité .NET de skraft-plugin. | — | — | — |
| ADR-008 | Au MVP, l'usine prend en charge le code .NET et TypeScript ; Java suit à la 1.0 ; les autres langages sont pri | — | — | — |
| ADR-009 | Le profil TypeScript reprend tous les seuils de skraft-plugin ; les seuils provisoires de BRD_NFR-002 devienne | — | — | — |
| ADR-011 | Configuration de référence des mesures : hôte Skwad de 8 vCPU, 32 Go de RAM et 256 Go de SSD ; application de  | — | — | — |
| ADR-015 | La définition de l'usine (processus, instructions des agents, affectation des modèles, quality gates, limites  | — | — | — |
| ADR-019 | Conservation par défaut : 7 jours pour les journaux détaillés et les prompts ; 1 an pour les dossiers de preuv | — | — | — |
| ADR-027 | Arbitrages des écarts relevés par la recherche `build-01` et des questions 10.a, 10.c, 10.f. Au MVP : règles d | — | — | — |
| ADR-029 | Arbitrages d'EP-009 à EP-011, EP-021, EP-018 à EP-020, EP-016, des NFR restantes et de la liste de repli : rec | — | — | — |
| ADR-034 | Skwad exécute les processus avec son propre moteur d'exécution, développé en .NET (CON-001). Le moteur possède | — | — | — |
| ADR-035 | Le graphe d'un processus (FR-016) est déclaré dans un fichier DOT : la forme d'un nœud donne son type (départ, | — | — | — |
| ADR-036 | Le journal d'une exécution est en ajout seul et fait foi ; la base de données n'en est qu'une projection pour  | — | — | — |
| ADR-037 | Les garanties sont portées par le moteur, pas par le graphe. Chaque action d'un agent traverse, dans cet ordre | — | — | — |
| ADR-038 | Le résultat de chaque étape agent est contraint par un schéma déclaré (FR-082) et validé par le moteur, que l' | — | — | — |
| ADR-039 | Le référentiel skraft-plugin s'exécute nativement sur le moteur : ses agents, ses skills et leur enchaînement  | — | — | — |
| ADR-040 | Le découpage du MVP en contextes bornés, avec leurs agrégats, commandes, requêtes et événements, est tenu dans | — | — | — |
| ADR-042 | Un épic EP-000 « Socle de la plateforme et moteur d'exécution » est créé et construit avant tous les autres :  | — | — | — |
| ADR-043 | Chaque NFR du PRD est rattachée à un seul épic, celui dont les stories la vérifient ; les NFR transverses (qua | — | — | — |
| ADR-046 | Dans EP-008, le contrat d'adaptateur d'un environnement d'exécution d'agents (DD-034) est la première story ;  | — | — | — |
| ADR-047 | Toute vue de visualisation de Skwad (graphe d'un processus, graphe et chronologie d'une exécution, file des dé | — | — | — |
| ADR-048 | DD-035 à DD-038 sont précisées après relecture, le 2026-11-14, de la documentation et du code publics de trois | — | — | — |
| ADR-049 | Les étapes parallèles et l'appel d'un processus par un autre sont livrés au MVP (FR-295 à FR-298, AC-444 à AC- | — | — | — |
| ADR-050 | La pause (FR-299), les consignes de pilotage (FR-300, FR-301) et l'arrêt global des exécutions avec blocage de | — | — | — |

## Points de vigilance

### Risques

_Aucun élément._

### Zones d'ombre assumées

_Aucun élément._

## Couverture

| Métrique | Couverts | Taux | Seuil | Statut |
|---|---|---|---|---|
| FR allouées à un conteneur ou composant | 303/303 | 100 % | 100 % | atteint |
| NFR avec une réponse de conception | 66/66 | 100 % | 100 % | atteint |
| Moteurs servis par un ADR accepté ou une réponse | 1/10 | 10 % | 100 % | **non atteint** |

Empreinte SHA-256 de handoff.yaml : `0ed61f41892cab181f318ded6a69787602671b31b27bcf49b1d810fafe5af7d1`. L'étape suivante la vérifie avec verify-handoff.mjs avant d'ingérer.
