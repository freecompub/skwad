# Recherche build-01 : solutions de référence (PRD Build)

## Cadre

| Élément           | Valeur                                                                                                                                                                |
|-------------------|-----------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| Invocation        | `build-01`, tâche `skwad-prd-build-01`, écart `GAP-PRD-001-reference-solutions`                                                                                       |
| Demande           | Sponsor, 2026-10-02 : prendre deux solutions open source de référence comme base de comparaison et lever les doutes avec lui                                          |
| Usage             | Compléter et confronter les exigences produit des épics EP-001 à EP-006 et préparer EP-007 à EP-014                                                                   |
| Sources           | Dépôts publics et documentation officielle des deux solutions, consultés le 2026-10-02 (versions de septembre 2026)                                                   |
| Règle de citation | Aucune solution n'est nommée dans ce dépôt (BRD_DD-002, DD-006). Les sources nommées et leurs URL sont conservées hors dépôt, dans le dossier de session du sponsor |
| Non-objectifs     | Reprendre un élément tiers (code, schéma, texte, nom de champ) : interdit par BRD_CON-008. Valider un besoin utilisateur ou une exigence                               |

Désignations : **SR-A**, solution à processus décrits en YAML (graphe orienté acyclique de nœuds) ; **SR-B**, solution à processus décrits sous forme de graphe textuel, distribuée en binaire unique.

## Questions

* Q1 : Quelles capacités de configuration des processus les solutions de référence offrent-elles que le PRD ne couvre pas ?
* Q2 : Quelles capacités d'exécution, d'isolation, de validation et de livraison diffèrent du PRD ?
* Q3 : Les propositions ouvertes du PRD (questions 10.a à 10.f) trouvent-elles un appui ou une contradiction dans ces pratiques ?

## Preuves

| ID  | Constat                                                                                                                                                                                                                                                                              | SR-A  | SR-B  |
|-----|--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|-------|-------|
| P01 | Processus déclarés dans des fichiers d'un répertoire réservé du dépôt, avec superposition de niveaux (valeurs fournies, niveau global ou utilisateur, niveau dépôt) et une commande de validation                                                                                   | Oui   | Oui   |
| P02 | Validation en deux temps : contrôle hors ligne de la syntaxe et de la structure, puis contrôle en ligne des références (modèles, catalogues)                                                                                                                                         | –     | Oui   |
| P03 | Choix du fournisseur, du modèle et de l'effort de raisonnement par étape                                                                                                                                                                                                             | Oui   | Oui   |
| P04 | Règles d'affectation des modèles par sélecteurs (toutes les étapes, un type d'étape, une classe d'étapes, une étape nommée), la plus spécifique l'emportant                                                                                                                          | –     | Oui   |
| P05 | Permissions d'outils par étape (lecture seule, lecture-écriture, complète ; ou listes d'outils autorisés et interdits)                                                                                                                                                               | Oui   | Oui   |
| P06 | Serveurs d'outils externes (protocole de contexte de modèle) déclarés par étape                                                                                                                                                                                                      | Oui   | –     |
| P07 | Sortie structurée d'une étape (résultat et champs typés) lue par les conditions des transitions et par les étapes suivantes ; gabarits de variables dans les instructions                                                                                                           | Oui   | Oui   |
| P08 | Composition : import d'un fragment de processus ou appel d'un sous-processus                                                                                                                                                                                                         | Oui   | Oui   |
| P09 | Étapes parallèles avec agrégation, utilisées notamment pour une revue par plusieurs modèles                                                                                                                                                                                          | Oui   | Oui   |
| P10 | Bibliothèques de processus partageables, installées comme un niveau supplémentaire                                                                                                                                                                                                   | Oui   | –     |
| P11 | Budget de dépense déclaré par étape ; aucun plafond global par exécution, projet ou équipe                                                                                                                                                                                           | Oui   | –     |
| P12 | Routage d'un échec d'étape configurable (nouvelle tentative, détour vers une autre étape, fin) avec classes d'échec                                                                                                                                                                 | –     | Oui   |
| P13 | Pause, reprise, consigne envoyée à un agent en cours, retour à une étape antérieure (rembobinage, bifurcation)                                                                                                                                                                       | Part. | Oui   |
| P14 | Plusieurs fournisseurs d'isolation au choix : local, conteneur, bac à sable distant ; politique réseau par mode (tout, rien, liste d'adresses)                                                                                                                                      | Oui   | Oui   |
| P15 | Déclencheurs supplémentaires : autres forges et messageries, webhooks génériques, exécutions planifiées                                                                                                                                                                              | Oui   | Oui   |
| P16 | API publique complète avec flux d'événements en continu                                                                                                                                                                                                                              | Oui   | Oui   |
| P17 | Boutons de décision dans la messagerie (approuver, rejeter)                                                                                                                                                                                                                          | Oui   | Oui   |
| P18 | Demande de fusion ouverte en brouillon, passée « prête » en fin de processus ; fusion automatique optionnelle après les contrôles de la forge                                                                                                                                       | Oui   | Oui   |
| P19 | Environnements d'agents tiers branchables par un protocole standard d'agent                                                                                                                                                                                                         | Part. | Oui   |
| P20 | Séparation générateur et évaluateur, avec retour de l'évaluateur sous forme de critique notée et nombre de reprises borné                                                                                                                                                           | Oui   | Part. |
| P21 | Artefacts d'exécution collectés et téléchargeables                                                                                                                                                                                                                                   | Oui   | Oui   |
| P22 | Absents des deux solutions : boucle d'apprentissage, rôles et isolement multi-équipes, journal d'audit dédié, environnement de démonstration par livraison avec accès restreint, attente de l'intégration continue de l'équipe avant la validation humaine, classement des échecs hérités | –     | –     |

## Comparaison avec le PRD v0.11.0

* Déjà couverts : P01 (DD-015, DD-016, FR-014, FR-015, FR-027), P03 en partie (FR-018, sans l'effort de raisonnement), P14 pour le réseau (FR-061), P18 pour le brouillon (FR-068), P20 (FR-067), P21 (FR-072).
* Écarts sans doute : P02, P03 (effort), P05, P07. Ils précisent des exigences existantes sans contredire le BRD.
* Écarts à arbitrer par le sponsor : P04, P06, P08, P09, P10, P11, P12, P13, P14 (fournisseurs d'isolation), P15, P16, P19.
* Différenciateurs de Skwad confirmés : P22.

## Recommandations

* Intégrer P02, P03, P05 et P07 au PRD (EP-003).
* Soumettre les autres écarts au sponsor avec, pour chacun, l'effet sur la charge du MVP et la compatibilité avec le BRD. P15 (exécutions planifiées) se heurte à BRD_BR-014 ; P12 ne peut jamais conclure à un succès sur un échec (BRD_BR-009).
* Questions 10.a à 10.f : P20 appuie 10.b et 10.e ; P21 appuie 10.d ; aucune pratique observée n'appuie ni ne contredit 10.a, 10.c et 10.f.
