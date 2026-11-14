# Design de Skwad

Identité visuelle propre à Skwad et maquettes des écrans clés, base de l'interface web (React, servie par ASP.NET Core).

| Fichier | Contenu |
|---------|---------|
| [DESIGN.md](./DESIGN.md) | Système de design : jetons (thèmes clair et sombre), typographie, composants nommés comme les futurs composants React, règles et interdits |
| [design.json](./design.json) | Même système sous forme exploitable par un outil : jetons des deux thèmes, extraits de composants |
| [PRODUCT.md](./PRODUCT.md) | Contexte produit qui a guidé le design : personas, flux, engagements de marque |
| [maquettes/](./maquettes/) | Sources HTML/CSS des écrans et script d'assemblage |
| [captures/](./captures/) | Captures des écrans en thème clair et sombre (1440 px) |

## Le système en une ligne

La couleur dit qui agit : bleu pour les agents, sarcelle pour les contrôles déterministes, vert pour le réussi, ambre quand un humain est attendu, corail pour l'échec seulement. Le reste se tait en encre bleutée.

## Écrans

| Écran | Source | Exigences |
|-------|--------|-----------|
| Décisions (accueil) | `maquettes/src/index.html` | EP-017, EP-020 |
| Intention | `maquettes/src/intention.html` | EP-004, EP-006 |
| Exécution | `maquettes/src/execution.html` | EP-007, EP-009 à EP-011 ; pause et consignes FR-299 à FR-301 (1.0) |
| Livraison | `maquettes/src/livraison.html` | EP-012, EP-013, EP-017 |
| Flotte | `maquettes/src/flotte.html` | EP-007 ; arrêt global et vue par nœud FR-302, FR-303 (1.0) |

Les données affichées sont fictives ; chaque écran porte le badge « Données fictives ».

## Assembler les maquettes

```sh
cd docs/design/maquettes
python3 build.py        # écrit dist/*.html, pages autonomes (polices et pictogrammes inclus)
```

Ouvrir ensuite `dist/index.html` dans un navigateur. Le thème suit le réglage du système ; le bouton de la ligne d'en-tête le bascule.

## Polices

Archivo (variable, axes graisse et chasse) et Red Hat Mono, sous licence SIL Open Font License 1.1 ([licences](./maquettes/fonts/)).
