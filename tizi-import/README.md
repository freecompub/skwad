# Le backlog du MVP, passé par Tizi

Ce dossier et les trois dossiers `prd/`, `sad/` et `plan/` sont un **essai** : faire produire le
backlog du MVP de Skwad par [Tizi](https://github.com/freecompub/Tizi), un SDLC agentique, à partir
des documents que skraft a écrits dans `docs/project-planning/`.

**Ce n'est pas la planification officielle de Skwad.** Les documents de référence restent
`docs/project-planning/skwad-brd.md`, `skwad-prd.md`, `skwad-prd-decisions.md` et
`skwad-prd-domain-model.md`. Rien ici ne les modifie, ni ne prétend les remplacer.

## Ce qui a été fait, le 28 novembre 2026

| Étape | Entrée | Sortie |
|---|---|---|
| `import-prd.mjs` | `skwad-prd.md` (6 338 lignes) et les règles métier du BRD | `prd/skwad/` — 303 FR, 458 AC, 66 NFR, 50 décisions, 31 risques, 14 règles métier, figés en v1.1 avec leur handoff signé |
| `import-sad.mjs` | `skwad-prd-domain-model.md`, les NFR du PRD, `src/`, `docs/design/` | `sad/skwad/` — 11 contextes délimités, 27 éléments C4, 4 contrats (147 opérations), 16 entités, 66 réponses aux NFR, 22 ADR, 6 spikes, figés en v0.1 |
| `build-plan.mjs` | les deux handoffs | `plan/skwad/` — 94 stories, 450 exemples, 100 tâches, 6 itérations (les lots L1 à L6) |
| export GitHub | le plan | 94 issues (#1 à #94), 8 labels, le jalon `REL-MVP MVP` |

Les trois convertisseurs se relancent dans cet ordre, depuis la racine du dépôt :

```sh
node tizi-import/import-prd.mjs . .
node tizi-import/import-sad.mjs . .
node tizi-import/build-plan.mjs . .
```

## Comment relire

- `plan/skwad/plan.md` — le backlog entier, avec sa table de couverture et ses avertissements.
- `plan/skwad/stories/US-xxx.md` — une fiche par story, en forme consacrée (« En tant que…, je veux…,
  afin de… »), avec ses FR, son example mapping en Gherkin, et sa préparation calculée.
- `plan/skwad/import/pourquoi-des-epics.md` — les 22 résultats d'épic du PRD et l'infinitif que le
  convertisseur en tire pour le « afin de ». C'est la seule réécriture de l'import : à relire.
- `plan/skwad/tasks/TK-xxx.md` — la fiche de contexte d'une tâche, celle qu'un humain ou un agent lit
  pour la réaliser.
- `plan/skwad/exports/github/` — le plan d'opérations approuvé, son empreinte, et le journal de
  l'exécution qui a créé les 94 issues.
- **`*/import/notes-import*.md`** — à lire en premier : chaque rapprochement entre le modèle de skraft
  et celui de Tizi y est écrit, avec ce qu'il coûte.

## Ce que l'essai a appris, et qu'il faut savoir avant d'utiliser ces issues

1. **Aucune des 94 stories n'est « prête ».** La Definition of Ready de Tizi exige un example mapping
   mené avec le métier, le développement et le test. Les 450 exemples sont les critères d'acceptation
   du PRD, repris tels quels — pas le produit d'un atelier. `example_map.session.date` est resté vide
   à dessein : le remplir aurait fait passer 94 stories pour prêtes sur une formalité.
2. **EP-000 ne produit aucune story.** L'épic du socle ne porte aucune FR, par construction du PRD. Un
   découpage piloté par les FR le laisse donc hors du backlog, et avec lui les 16 NFR transverses qu'il
   devait vérifier. C'est l'essentiel des 29 vérifications de NFR qu'aucune tâche ne planifie
   (couverture 19/48, soit 39,6 %).
3. **265 collisions possibles entre tâches** : plusieurs tâches touchent le même composant sans
   dépendance déclarée entre elles. Ni le PRD ni le modèle de domaine ne déclarent ces dépendances.
4. **La forme de lecture des stories est un choix, et il a été fait** : `settings.story_format: phrase`,
   soit « En tant que…, je veux…, afin de… ». Le « afin de » demande un infinitif alors que le PRD écrit
   ses résultats d'épic à l'indicatif : le convertisseur les transforme par deux tables déclarées
   (8 sujets, 18 verbes), et un sujet ou un verbe hors de ces tables arrête le script plutôt que
   d'écrire du français faux. Le « je veux », lui, reste la clause de la première FR de la story — et
   une FR dit ce que le *système* doit faire : « je veux afficher une page » se lit comme un devoir du
   système, pas comme un souhait d'utilisateur. C'est le signe que ces stories sont dérivées
   d'exigences, pas rédigées comme des stories.
5. **Les tailles sont calculées, pas estimées** : 37 S, 62 M, 1 L, par `riskSize()` de Tizi, qui compte
   des facteurs de risque lus dans l'état. Les stories, elles, n'ont pas de taille — personne n'en
   déclare — d'où le label `taille:?` sur les issues.
6. **Trois manques que l'import ne pouvait pas combler**, et qui sont des manques des documents :
   aucune ADR vérifiable (22 décisions, zéro règle vérifiable et zéro moyen de confirmation), aucune
   analyse de menaces STRIDE, aucune tactique architecturale — les 66 réponses aux NFR disent comment
   on *vérifie* un seuil, jamais comment on le *tient*.
7. **Les deux documents amont sont des brouillons.** Le PRD est en `1.1.0-draft.10`, le BRD en
   `1.2.0-draft.4`. Tizi le dit à chaque étape (`S108`) : « intègre » veut dire « non altéré », pas
   « approuvé ». Aucune porte de Tizi n'a été franchie, et `phase_log` est vide partout.

## Ce qui reste ouvert

- La porte de sortie de Specify du PRD tient 9 conditions sur 13 ; celle de Schedule du plan, 6 sur 11.
  Les manques sont nommés par `node <tizi>/skills/plan-builder/scripts/status.mjs plan/skwad/state.yaml`.
- Les 100 tâches sont `proposé` : elles n'ont pas été exportées, parce que Tizi n'exporte que ce qui
  est validé. Les issues créées sont les 94 stories.
