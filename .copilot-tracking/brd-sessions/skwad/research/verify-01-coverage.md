---
title: "Skwad – verify-01 – Vérification de couverture du BRD et preuves complémentaires"
description: "Artefact de recherche : preuves consolidées C79–C96 et constats F60–F78 issus de la vérification de couverture du BRD Skwad 1.0.0"
---

## Métadonnées

| Champ | Valeur |
|---|---|
| Invocation | `verify-01` (révision Define du BRD `BRD-2026-Q3-001`, Skwad) |
| Gap traité | `GAP-V01-coverage-verification` : prise en compte, par le BRD 1.0.0, des solutions comparables et de l'artefact de conception du sponsor |
| Date de synthèse | 2026-09-29 |
| Auteur | Analyste-rédacteur délégué du BRD Builder |
| Méthode | Quatre audits indépendants (un par source), chacun inventoriant les concepts de la source et les classant couvert, partiel, exclu, non couvert, en conflit ou hors sujet ; les lacunes majeures ont été revérifiées dans le BRD |
| Statut | Version neutre ; les rapports détaillés, qui nomment les sources, sont conservés hors dépôt par le sponsor |
| Règle de citation | Aucune solution concurrente n'est nommée (DD-002) ; le BRD cite les preuves `Cxx` |

### Périmètre

* Trois solutions comparables d'usine logicielle autonome, open source ou gratuites, consultées du 2026-09-28 au 2026-09-29 : site public, documentation complète et dépôts, y compris feuilles de route et demandes ouvertes.
* L'artefact de conception du sponsor décrivant une chaîne de processus de spécification (cadrage, exigences métier, exigences produit, découpage, création d'éléments de suivi), version 0.2.

### Décompte des audits

| Source | Éléments inventoriés | Couverts ou exclus délibérément | Partiels ou non couverts | En conflit |
|---|---:|---:|---:|---:|
| Solution comparable A | 100 | 73 | 24 | – |
| Solution comparable B | 152 | 116 | 24 | – |
| Solution comparable C | 133 | 91 | 34 | – |
| Artefact de conception du sponsor | 72 | 18 | 43 | 8 |

### Limites

* Les capacités des solutions sont établies à partir de leur documentation ; aucune n'a été exécutée.
* Plusieurs constats portent sur des feuilles de route ou des conceptions en cours ; ils sont signalés comme tels.
* Une contradiction observée dans une solution ne réfute pas un constat portant sur l'ensemble du corpus ; elle le rend trop absolu.

## Table de correspondance des preuves consolidées

| ID | Constat neutre |
|---|---|
| C79 | Deux solutions proposent une fusion automatique optionnelle, désactivée par défaut, déléguée à la forge après réussite des contrôles d'intégration continue requis ; une troisième conçoit un cycle continu allant jusqu'à la fusion et au déploiement, avec vérification sur une cible démarrée et jeu de validation retenu. Aucune ne soumet la fusion à une validation humaine du résultat observable. |
| C80 | Plusieurs solutions revendiquent le remplacement de la relecture humaine ligne à ligne par des vérifications automatisées (tests, analyseurs, évaluations par modèle, revues par des agents). La conservation de scénarios hors de portée de l'agent producteur n'est garantie par aucune capacité livrée : elle est laissée à l'appelant ou en conception. |
| C81 | L'isolation d'exécution par conteneur est active par défaut dans deux solutions, avec chemins protégés et commandes interdites dans l'une ; dans une troisième, les dépôts de code s'exécutent sur l'hôte avec une simple isolation par branche. Les défauts permissifs observés portent sur le réseau sortant, l'approbation automatique des outils des agents, le routage des échecs et l'absence d'authentification de l'API. |
| C82 | Dans au moins une solution, le verdict peut reposer sur un jugement par modèle, un consensus d'agents ou un échec promu en succès ; aucune solution ne réserve le verdict de conformité aux seuls contrôles déterministes. |
| C83 | L'arrêt et la reprise d'une exécution sont convergents ; la pause à la demande et le pilotage d'un agent en cours restent rares. |
| C84 | Un plafond de dépense bloquant n'existe que par étape et pour un seul environnement d'exécution d'agents ; aucun plafond au niveau de l'exécution, du projet ou de l'équipe n'est livré. L'un des deux environnements d'exécution d'agents retenus au lancement de Skwad ne rapporte que les volumes de tokens consommés, sans coût ni plafond. |
| C85 | La collaboration d'équipe observée, gratuite, repose sur un propriétaire par lot de travail, des verrous et des conventions, sans rôles applicatifs ; aucune instance partagée par plusieurs équipes avec rôles n'est livrée. |
| C86 | Les rétrospectives automatiques ont été retirées d'une solution ; l'amélioration observée est manuelle (analyse, ajustement des consignes, nouvelle mesure) ; des boucles « proposer, appliquer, évaluer sur un corpus de référence, conserver ou annuler » sont en conception, avec effectif d'échantillon et comparaison à une référence. |
| C87 | Des métriques opérationnelles chiffrées sont publiées (taux de réussite, taux de premier passage, coût moyen par succès, durée et coût d'une démonstration, part des tokens consommée par la revue) ; aucune ne constitue un gain mesuré par rapport à une référence. |
| C88 | Les secrets sont conservés en clair au repos dans au moins une solution. |
| C89 | Les dépendances entre unités sont ordonnancées automatiquement au sein d'un lot de travail dans une solution, mais pas entre lots ; une clôture administrative peut tromper l'ordonnanceur. |
| C90 | Trois lacunes de fin de cycle ressortent des trois solutions : l'attente des vérifications d'intégration continue de l'équipe avant la sollicitation humaine et la fusion (une solution ne passe la demande de fusion en « prête » que sur intégration continue verte), la gestion de l'évolution de la branche cible et des conflits entre validation et fusion, et la revalidation du résultat combiné. |
| C91 | L'unicité du traitement d'une demande (verrou, déduplication des événements rejoués), le nettoyage des environnements d'exécution en fin de vie et la détection des environnements orphelins après une panne sont pratiqués. |
| C92 | Les agents de revue disposent d'un profil d'outils en lecture seule dans une solution ; des profils d'outils par type d'étape sont pratiqués ; une revue qui modifie ce qu'elle juge perd son indépendance. |
| C93 | Les contraintes d'architecture, conventions et vérifications propres au projet sont déclarées une fois et appliquées à la production comme à la revue. |
| C94 | La prévisualisation d'un environnement d'exécution observée est accessible par une URL signée de durée limitée, pour un seul fournisseur de bacs à sable ; aucun contrôle d'accès nominatif n'est décrit. |
| C95 | (Inférence d'analyste) Un dispositif de validation qui n'est jamais éprouvé par des défauts connus peut valider à tort sans que personne ne le remarque ; les tests de mutation appliquent déjà ce principe au code (C39) ; des évaluations reproductibles avec effectif et référence sont en conception dans une solution. |
| C96 | L'artefact de conception du sponsor décrit une chaîne de processus indépendants et exécutables seuls : un processus par étape, un contrat d'entrées, de livrables et de déclencheurs, un refus de démarrer lorsqu'une entrée manque, un enchaînement par l'acceptation (fusion) du livrable précédent, une relecture « changements demandés » qui relance le même processus en révision avec les commentaires, des boucles bornées, des vérificateurs déterministes, une critique indépendante confiée à un autre profil de modèle, des profils de modèles hébergés dans l'Union européenne, un plan à blanc des éléments de suivi relu avec le découpage, une création idempotente, une détection de dérive entre plan approuvé et plan recalculé, une décision humaine limitée aux actions irréversibles et une vérification après création. |

## Constats matériels

| ID | Preuves | Constat | Disposition proposée |
|---|---|---|---|
| F60 | C79, C90 | Rien n'est prévu entre l'acceptation et la fusion : ni attente de l'intégration continue de l'équipe, ni traitement de l'évolution de la branche cible ; l'usine pourrait fusionner une révision différente de celle validée (BR-002). | Incorporated (MUST) |
| F61 | C79 à C89 | Le contexte métier contient trois affirmations contredites (cycle arrêté à la demande de fusion, une seule approche retirant la revue humaine, verdict uniquement déterministe présenté comme pratique commune) et plusieurs affirmations trop absolues ou datées ; deux passages sont proches du texte d'une source. | Revised |
| F62 | C84 | Les budgets bloquants deviennent inapplicables lorsqu'un environnement d'exécution d'agents ne rapporte pas le coût ; A-007 est partiellement contredite. | Incorporated (MUST) |
| F63 | C89 | Les dépendances entre unités de travail ne sont pas exécutoires. | Incorporated (SHOULD) |
| F64 | C96 | Les processus à livrables non-code (documents, plan d'éléments de suivi), leur enchaînement et leur validation ne sont ni décrits ni exclus. | Incorporated (SHOULD) |
| F65 | C96 | Aucune exigence ne restreint les modèles par zone d'hébergement. | Incorporated (SHOULD) |
| F66 | C92 | Rien n'interdit aux agents de revue et de validation de modifier la livraison qu'ils jugent. | Incorporated (MUST) |
| F67 | C95 | Aucun contrôle négatif ne prouve que le dispositif de validation détecte des défauts. | Incorporated (SHOULD) |
| F68 | C86 | Les propositions d'amélioration ne sont pas évaluées sur un corpus avant leur approbation. | Incorporated (COULD) |
| F69 | C69 | Aucune politique de signalement des vulnérabilités de Skwad lui-même n'est exigée. | Incorporated (SHOULD) |
| F70 | C94 | L'accès à l'environnement de démonstration n'est pas restreint (« par un lien »). | Incorporated (MUST) |
| F71 | C91 | L'unicité de la prise en charge d'une demande n'est pas garantie en cas d'événements simultanés ou rejoués. | Incorporated (MUST) |
| F72 | C91 | La fin de vie des environnements d'exécution des agents n'est pas définie. | Incorporated (MUST) |
| F73 | C93 | Les contraintes propres au projet adopté ne sont ni déclarées ni appliquées. | Incorporated (SHOULD) |
| F74 | C87 | Le taux de réussite automatisée au premier passage n'est pas distingué du taux d'acceptation humaine. | Incorporated (SHOULD) |
| F75 | C32, C96 | Les actions à effet externe irréversible ne sont précédées d'aucun plan et aucune dérive n'est détectée ; les écritures externes ne sont ni idempotentes ni vérifiées. | Incorporated (SHOULD) |
| F76 | C11, C96 | Aucun contrôle des entrées d'un processus n'a lieu avant le démarrage. | Incorporated (SHOULD) |
| F77 | – | Une livraison couvrant plusieurs dépôts d'un même projet n'est ni spécifiée ni exclue (lacune interne : FR-068 autorise plusieurs dépôts par projet). | Deferred (WON'T) |
| F78 | C19, C96 | Une exécution déclenchée par un événement du dépôt pourrait ne se rattacher à aucune intention humaine, et des éléments de suivi créés par l'usine pourraient déclencher une production. | Incorporated |

Les dispositions confirmées, leurs cibles et leurs justifications font foi dans le BRD, section « Dispositions des constats de recherche ».

## Corrections apportées à `discover-01`

Les preuves C03, C21, C23, C31, C32, C58, C66 et C77 de `discover-01` ont été corrigées le 2026-09-29 d'après C79, C81, C82, C84, C86, C87, C88 et C89 ; leur formulation antérieure est conservée dans la section « Correctifs » de `discover-01-synthesis.md`.
