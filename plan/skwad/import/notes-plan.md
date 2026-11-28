# Backlog de skwad construit par Tizi

Construit le 2026-11-28 par `tizi-import/build-plan.mjs`, sur le handoff du PRD v1.1 et celui de la conception v0.1.

## Ce que contient le plan

| Élément | Compte |
|---|---|
| Stories | 94 |
| Exemples (critères d'acceptation repris) | 450 |
| Tâches | 100 (dont 6 spikes) |
| Itérations | 6 |
| FR du MVP couvertes | 297 sur 297 |

### Tâches par lot

| Itération | Lot | Tâches |
|---|---|---|
| IT-1 | socle et squelette | 35 |
| IT-2 | orchestration, fournisseurs et coûts | 30 |
| IT-3 | validation automatisée et démonstration | 9 |
| IT-4 | décision humaine, fusion et mesure, puis rang 12 | 17 |
| IT-5 | rangs 11 à 7 | 6 |
| IT-6 | rangs 6 à 1 (zone de coupe) | 3 |

### Tailles calculées

| S | M | L | XL |
|---|---|---|---|
| 37 | 62 | 1 | 0 |

Toutes les FR du MVP sont portées par une story.


## Décisions de correspondance

- Forme des stories : `story_format: phrase` — « En tant que …, je veux …, afin de … » —, demandée par l'utilisateur. Le `pourquoi` est le résultat de l'épic tel que le PRD l'écrit, mis à l'infinitif que « afin de » exige : son sujet est retiré et son premier verbe conjugué, par deux tables déclarées dans le convertisseur (8 sujets, 18 verbes). Un sujet ou un verbe hors de ces tables arrête le script au lieu d'écrire du français faux. Le résultat original de chaque épic est en regard dans import/pourquoi-des-epics.md.
- Limite à connaître sur le `quoi` : c'est la clause de la première FR de la story, et une FR dit ce que le SYSTÈME doit faire. « Skwad doit permettre à l'opérateur plateforme de créer un compte » devient « créer un compte » — le vouloir de la personne —, mais « Skwad doit afficher une page » reste « afficher une page », qui se lit comme un devoir du système et non comme un souhait d'utilisateur. Le réécrire story par story serait réécrire le document : c'est le signe que ces stories sont dérivées d'exigences système, pas rédigées comme des stories.
- Stories : 94, découpées épic par épic. Le fil traceur que le PRD propose pour chaque épic devient sa première story (13 épics en nomment un) ; les sous-sections `####` du PRD servent de groupes, et chaque groupe est tranché à 4 FR au plus, comme le PRD le demande. 7 stories portent le squelette de bout en bout du lot L1.
- Example mapping : les règles d'une story sont ses FR (jamais une règle inventée ici), et ses exemples sont les critères d'acceptation du PRD, repris tels quels avec leur identifiant (450 exemples). DÉCISION, et c'est la limite du procédé : `example_map.session.date` reste VIDE. Aucun atelier n'a eu lieu, donc aucune story n'est « prête » au sens calculé de Tizi. Remplir cette date ferait passer 94 stories pour prêtes sur une formalité.
- Tâches : une tâche de développement par story, plus 6 spikes transmis par le handoff de la conception. Les éléments touchés viennent de l'allocation des FR aux composants, les opérations de contrat des FR citées par chaque opération, et les vérifications de NFR de la table « NFR par épic » du PRD, portées par le fil traceur de l'épic.
- Tailles : calculées par `riskSize()` de Tizi — 37 S, 62 M, 1 L, 0 XL. Personne ne déclare de taille chez skwad ; celles-ci sont donc un calcul, pas une estimation d'équipe.
- Itérations : les six lots du PRD, SANS DATE. DD-042 du PRD le dit explicitement — « seul l'ordre des lots est repris : leurs dates sont indicatives et les jalons du backlog n'ont pas d'échéance ». Les dates de L1 et L2 sont d'ailleurs déjà passées. `capacity: 0` : aucune capacité d'équipe n'est déclarée dans les documents.
- Affectation : toutes les tâches sont `humain`. Les confier à un agent est une décision d'équipe, et Tizi la refuserait de toute façon sur une story non prête (S45).
