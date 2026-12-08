# Import de la conception de skwad dans la forme d'état de Tizi

Construit le 2026-11-28 par `tizi-import/import-sad.mjs`, sur le PRD importé v1.1 (handoff `01dc76cc3b0d1b2c…`, statut amont : brouillon).

## Ce qui est entré

| Élément | Compte |
|---|---|
| Contextes délimités | 11 |
| Relations de carte | 6 |
| Éléments C4 | 27 (dont 4 conteneurs et 12 composants) |
| Relations C4 | 13 |
| Contrats | 4 (147 opérations) |
| Entités de données | 16 |
| Réponses aux NFR | 66 |
| Décisions d'architecture | 22 |
| Spikes | 6 |
| Moteurs architecturaux | 10 |
| Menaces (STRIDE) | 0 |

## Ce qui manque, et que l'import ne peut pas inventer

- **Aucune menace STRIDE** : skwad écrit des NFR de sécurité (chiffrement, isolation, habilitations) mais ne tient pas d'analyse de menaces par élément. La couverture sécurité de Tizi sera « non mesurée », pas « atteinte ».
- **Aucune ADR vérifiable** : 22 décisions transposées, zéro `rule` et zéro `confirmation`. Une décision sans règle vérifiable ne tient pas deux semaines de travail d'agents.
- **Aucune tactique architecturale** : les 66 réponses aux NFR disent comment on VÉRIFIE, jamais comment on TIENT le seuil. C'est le travail de conception qui reste à faire.
- **Aucun scénario de qualité** : les moteurs portent un seuil, pas un scénario (source, stimulus, environnement, artefact, réponse, mesure).

## Décisions de correspondance

- Contextes délimités : les 11 contextes de la table « Contextes : agrégats et langage », avec leur type (Cœur, Support, Générique), leurs agrégats, leur langage propre, et les commandes et événements que les tables du même document leur attribuent. Les épics de chaque contexte sont lus dans les étiquettes du diagramme de la carte. `invariants` reste vide : le document ne rattache aucune règle métier BR à un agrégat.
- Carte des contextes : les relations de la table « Relation / Sens / Motif ». Les motifs du document sont transposés dans l'énumération de Tizi — « Couche anticorruption » et « Adaptateur » vont tous deux sur `anticorruption_layer`, « Langage publié » sur `published_language`, « Noyau partagé » sur `shared_kernel`, « Client → fournisseur », « Amont → aval » et « Lecture seule » sur `customer_supplier`. Les relations dont un bout n'est pas un contexte nommé (systèmes externes) ne sont pas des relations de carte : elles sont des relations C4.
- Éléments C4 : 4 personas, 1 système interne, 6 systèmes externes nommés par les documents (GitHub, Slack, fournisseurs de modèles, environnements d'agents, OIDC, moteur de conteneurs), 4 conteneurs lus dans le dépôt et les NFR (interface web React, API et application .NET, moteur d'exécution, base de données déclarée par NFR-060), et 12 composants : un par contexte délimité, plus « Socle et plateforme ». DÉCISION : une FR est allouée au composant du contexte dont le modèle de domaine attribue l'épic ; un épic cité par deux contextes va à celui qui porte le plus de ses commandes. Les 73 FR d'épics qu'aucun contexte ne réclame vont au socle. Détail dans import/allocation-fr.yaml.
- Contrats : les 66 commandes et 24 requêtes du modèle de domaine deviennent les opérations de l'API publique, que NFR-023 rend obligatoire pour toute action de l'interface ; les 56 événements de domaine deviennent les opérations du flux CloudEvents de NFR-057 ; le contrat d'adaptateur de FR-172 et DD-034 fait le quatrième. Les FR d'une opération sont celles que la colonne « Effet » cite nommément — souvent aucune, et c'est alors vide plutôt que deviné.
- Entités de données : un agrégat, une entité, rattachée à son contexte et détenue par la base. DÉCISION : `classification` vaut `personnelle` pour Team, Project et User (ils portent les identités et les comptes associés, FR-159 et FR-160) et `interne` partout ailleurs — le document ne classe pas ses données. `retention` n'est renseignée que là où une décision la donne (journaux détaillés à 7 jours, DD-019).
- Réponses aux NFR : une par NFR du PRD (66), la méthode étant déduite du champ « Vérification » du document par un lexique (test de charge, injection de panne, analyse statique, revue, mesure instrumentée…), et l'étape de la mention d'intégration continue, d'exploitation ou d'échantillon. DÉCISION : à défaut de correspondance, la méthode est `fitness_function`. `tactics`, `drivers` et `elements` restent vides : la tactique architecturale qui répond à une NFR n'est écrite nulle part chez skwad, et c'est précisément ce qu'une conception ajoute.
- Décisions d'architecture : 22 décisions du PRD retenues sur un lexique technique (conteneur, SDK, adaptateur, schéma, API, événement, agrégat, base de données, .NET, TypeScript, parallèle, moteur…) et transposées en ADR. Quatre champs que Tizi réclame restent vides parce que le document ne les porte pas : `options` (au moins deux), `prevents`, `rule` et `confirmation`. Ce dernier trio est ce qui rend une ADR vérifiable : sans lui, une décision est une intention. C'est le vrai manque, et il se lira dans les constats.
- Spikes : trois vérifications que les documents nomment eux-mêmes comme devant précéder le reste (le report des coûts par les deux SDK, le test de charge de RSK-001, le modèle local), et les 3 points ouverts du modèle de domaine encore non tranchés. Ce sont les seuls `hypotheses` à `spike` : ce sont eux que le handoff transmet au plan.
- Moteurs architecturaux : un par famille de NFR, dont l'origine est la liste des NFR de la famille et dont la `measure` reprend leurs seuils. Les autres champs du scénario de qualité (source, stimulus, environnement, artefact, réponse) restent vides : skwad écrit ses NFR en exigences chiffrées, pas en scénarios de qualité. Un scénario inventé ici serait une invention pure.
