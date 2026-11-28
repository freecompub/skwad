# Import du PRD de skwad dans la forme d'état de Tizi

Converti le 2026-11-28 par `tizi-import/import-prd.mjs` depuis `PRD-2026-Q3-001 v1.1.0-draft.10` (statut amont : draft).
Empreinte du document source : `07185d1cd1c870d4…`

## Ce qui est entré

| Élément | Compte |
|---|---|
| Parties prenantes | 11 (dont 2 à `interrogée`) |
| Règles métier (BR du BRD) | 14 |
| Objectifs produit | 6 |
| Personas | 4 |
| Parcours | 4 (25 étapes) |
| Activités de story map | 5 (22 tâches = les épics) |
| Releases | 2 |
| Exigences fonctionnelles | 303 (dont 297 au MVP) |
| Critères d'acceptation | 458 (dont 188 classés erreur) |
| Exigences non fonctionnelles | 66 |
| Contraintes | 2 |
| Décisions de conception | 50 |
| Indicateurs | 6 |
| Hypothèses | 12 |
| Risques | 31 |
| Termes de glossaire | 66 |

## Ce que le passage d'un modèle à l'autre coûte

- **5 FR sans aucun critère d'acceptation** dans l'état, dont **5 qui en citent pourtant** dans le document : leurs AC déclarent couvrir une autre FR, et Tizi n'attache un AC qu'à une seule FR. FR-004, FR-007, FR-008, FR-129, FR-138
- **0 AC** rattachés à une FR absente de l'état.
- **147 FR Must du MVP sans scénario d'erreur** d'après le classement déduit — à lire comme indicatif (voir `import/ac-kind.yaml`).
- Traçabilité BRD (BRD_FR, BRD_NFR, BRD_BR) : hors état, dans `import/tracabilite-brd.yaml`.

## Décisions de correspondance

- Parties prenantes : 11 entrées de la table du BRD. Le `status` est lu dans la colonne « Rôle BRD » — « Consulté » vaut `interrogée`, « Consulté (à confirmer) » non. La stratégie d'engagement (« Impliquer : entretiens ») est un plan, pas une preuve d'écoute : elle ne met personne à `interrogée`. Les entrées que le BRD déclare « profils types, pas des personnes nommées » portent `profil_type` et ni effectif ni `represents` : elles SONT le groupe, elles ne parlent pas en son nom.
- Règles métier : BR-001 à BR-014 lues dans le BRD (le PRD les nomme « invariants hérités que toute exigence doit préserver »). `kind: comportement` pour toutes — le BRD ne distingue pas définition et comportement. `enforcement: stricte` vient de « Applicabilité : Obligatoire ». `status: proposé` et non `validé` : aucune baseline Tizi ne les porte, le BRD est en brouillon.
- Story map : les activités sont les cinq groupes d'épics que le PRD nomme dans « Principe d'ordonnancement » (socle / réception-orchestration / validation-fusion / observabilité-coûts / apprentissage). DÉCISION : EP-016 et EP-019, que le document cite dans deux groupes, sont rattachés à celui de leur rang. Les tâches de la story map sont les 22 épics, un pour un, avec l'identifiant et le titre du PRD.
- Exigences fonctionnelles : une entrée par `FR-###` des 22 sections d'épic. `pattern` est déduit de la forme de l'énoncé (« Lorsque… » = event, « Si… » = unwanted, « Skwad doit… » = ubiquitous) — DÉCISION, c'est la seule déduction de l'import sur les FR. `actor` est le persona nommé dans « Acteur » quand il en nomme un (les FR dont l'acteur est « Usine (système) » restent sans acteur). `origin` est la décision citée par la FR, sinon SRC-001 (le BRD).
- Traçabilité BRD perdue en route : Tizi n'a pas de champ pour un identifiant amont étranger (BRD_FR, BRD_NFR). Les « BRD couverts » de chaque FR sont donc écrits dans import/tracabilite-brd.yaml, hors de l'état. Aucune règle de Tizi ne les lira — c'est un trou réel du passage d'un modèle à l'autre, pas une absence du document.
- Critères d'acceptation : une entrée par `AC-###`, découpée sur « Étant donné / Quand / Alors ». DÉCISION, et la plus discutable de l'import : `kind` (nominal ou erreur) n'existe pas chez skwad ; il est déduit du « Alors » par un lexique de refus (refuse, rejette, aucun, échec, bloque, suspend…). S07 et la métrique `must_error` reposent dessus : à lire comme indicatif, pas comme un constat. Le classement complet est dans import/ac-kind.yaml, relisible ligne par ligne.
- Un AC de skwad peut couvrir plusieurs FR, et une FR cite ses AC de son côté : le lien est bilatéral et multiple. Chez Tizi un AC appartient à UNE FR (`fr:`). L'import prend la première FR de « Couvre » et laisse le reste dans import/tracabilite-ac.yaml. Le compte des FR qui perdent ainsi leur seul AC est dans le rapport ci-dessous.
- Exigences non fonctionnelles : 10 familles du PRD rangées dans la taxonomie de Tizi (12 catégories). Deux rapprochements à signaler : « Scalabilité et élasticité » va dans `performance` (Tizi n'a pas de catégorie scalabilité) et « Maintenabilité et exploitabilité » va dans `maintenabilite` alors que Tizi distingue `exploitabilite`. Les NFR qui parlent d'accessibilité (WCAG, RGAA) sortent d'`utilisabilite` pour `accessibilite`. `measurement` concatène « Vérification » et « Condition ».
- Décisions de conception : la table du PRD donne la décision, sa justification, son décideur et sa date. `question` et `options` restent vides : skraft n'enregistre pas la question posée ni les options écartées. Deux champs que Tizi réclame (au moins deux options) et que le document ne porte pas — c'est une absence réelle, pas un défaut d'import.
- Hypothèses : les 13 hypothèses clés du BRD reprises par le PRD, avec leur statut de preuve. `kind` est mis à `faisabilite` pour toutes — DÉCISION : le document ne classe pas ses hypothèses selon les quatre familles de Tizi (valeur, usage, viabilité, faisabilité), et les deviner une par une serait inventer. `risk: fort` de même : le document donne « Impact si fausse » en texte, pas une échelle. Ces deux champs sont à reprendre à la main s'ils doivent compter.
- Risques : les 31 entrées du « Registre des risques » du PRD. Les échelles sont transposées telles quelles (Élevée/Moyenne/Faible vers forte/moyenne/faible pour la probabilité, Élevé/Moyen/Faible vers fort/moyen/faible pour l'impact) ; la mitigation devient `response`.
- Statut des éléments : `validé`. DÉCISION, et la plus lourde de l'import — `build-handoff.mjs` ne transmet que les éléments `validé` (lib/common.mjs : `validated`), donc tout en `proposé` aurait donné un handoff vide et un plan sans rien à planifier. Un élément importé n'est pas une proposition d'agent : c'est ce que le document écrit et que son auteur porte. Ce qu'aucune baseline ne couvre est dit ailleurs, et au bon endroit : `governance.status: brouillon`, qui part dans le handoff (`source.status`) et que plan-builder relève à l'ingestion.
