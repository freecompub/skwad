# Recherche verify-02 : relecture des solutions de référence (2026-11-14)

## Cadre

| Élément           | Valeur |
|-------------------|--------|
| Invocation        | `verify-02`, écart `GAP-V02` |
| Demande           | Sponsor, 2026-11-14 : vérifier la proposition de moteur d'exécution du PRD sur les solutions open source de référence, puis reporter les nouveaux constats dans le BRD et le PRD |
| Sources           | Documentation publique et code de trois solutions open source, dans leur état du 2026-11-13, relus le 2026-11-14 |
| Méthode           | Lecture seule ; aucune des trois solutions n'a été exécutée |
| Règle de citation | Aucune solution n'est nommée dans ce dépôt (BRD_DD-002, DD-006). Les sources nommées sont conservées hors dépôt, dans le dossier de session du sponsor |
| Non-objectifs     | Reprendre un élément tiers (code, schéma, texte, nom de champ) : interdit par BRD_CON-008 |

Désignations : **SR-A**, solution à processus décrits en YAML ; **SR-B**, solution à processus décrits sous forme de graphe textuel, distribuée en binaire unique ; **SR-C**, poste de travail agentique dont les processus sont des scripts exécutés par son moteur. SR-A et SR-B sont celles de `build-01`.

## Preuves

| ID   | Constat | SR-A | SR-B | SR-C |
|------|---------|------|------|------|
| C97  | Plafond de travail et de dépense par exécution, contrôlé avant chaque tentative ; un coût inconnu met l'exécution en échec. Non applicable aux processus à boucles ou à sous-exécutions. Aucun plafond par projet, par équipe ou par période trouvé | Oui | – | – |
| C98  | Chaîne livrée de files (réception et tri, découpage, construction, fusion). La fusion est automatique pour une demande dont la revue par agent conclut « prête » et dont l'intégration continue est verte, à travers une porte épinglée sur la révision relue. Un humain n'est sollicité que sur les cas incertains, une voie manuelle ou des chemins protégés. Aucune validation systématique du résultat observable, aucun environnement de démonstration | Oui | – | – |
| C99  | Deux rôles, administrateur et membre ; seul l'auteur d'une exécution ou un administrateur agit sur elle. La documentation décrit un outil conçu pour un développeur, sans isolement entre équipes | Oui | – | – |
| C100 | Adresse d'aperçu temporaire et signée d'un service lancé par l'agent dans son bac à sable, à la demande, pour un seul fournisseur de bac à sable distant ; sans lien avec une validation | – | Oui | – |
| C101 | Étapes parallèles avec jonction, et appel d'un processus par un autre | Oui | Oui | Oui |
| C102 | Point de reprise après chaque étape. SR-B : état dérivé d'un flux d'événements durable, lié à une révision du code enregistrée après chaque étape. SR-A : réutilisation des résultats d'étape enregistrés, une étape pouvant être déclarée toujours réexécutée. SR-C : résultats d'étape rejoués, un appel dont l'effet a pu avoir lieu n'étant pas rejoué sans accord | Oui | Oui | Oui |
| C103 | Lorsqu'un environnement d'agents exécute lui-même ses outils, les contrôles du moteur se limitent au refus avant exécution (SR-C) ou ne valent que pour un seul environnement (SR-A) ; la sortie structurée n'est imposée nativement que par certains environnements (SR-A, SR-B) | Oui | Oui | Oui |

## Comparaison avec le BRD 1.2.0-draft.2

* Lacunes à reformuler : budget bloquant par exécution (C97), cycle outillé jusqu'à la fusion (C98), rôles applicatifs (C99), environnement de démonstration (C100).
* Différenciateurs confirmés dans ce qui a été relu : validation humaine du résultat observable sur une démonstration par livraison, budgets par projet et par équipe, isolement entre équipes, boucle d'apprentissage, verdict réservé aux contrôles déterministes.
* Exigences à revoir : étapes parallèles (FR-020, COULD) et appel d'un processus par un autre (absent du BRD), offerts par les trois solutions (C101) et requis par l'enchaînement du référentiel de craft.
* Détails de conception transmis au PRD : C102, C103 (DD-035 à DD-038 et DD-048 du PRD).

## Limites

* Une capacité « non trouvée » n'est pas prouvée absente.
* Les constats de `discover-01` et de `verify-01` non relus ici gardent leur date d'origine.
