---
name: Skwad
description: "Signalétique d'usine logicielle : on voit qui agit, agent ou humain, et combien de temps chacun a pris. Deux thèmes, clair et sombre, en encre bleutée."
colors:
  bg: "#f4f7fb"
  canvas: "#ffffff"
  surface: "#eef3f9"
  raised: "#e3ebf5"
  border: "#cbd6e5"
  border-strong: "#8d9db5"
  text: "#0b1220"
  text-2: "#2e3d58"
  muted: "#56657f"
  action: "#1f5bc8"
  action-hover: "#17479e"
  on-action: "#ffffff"
  selected: "#dcebfa"
  on-status: "#ffffff"
  agent: "#4a7fe0"
  agent-2: "#b9cff5"
  agent-tint: "#e3ecfb"
  agent-text: "#1d4faf"
  control: "#1c9a8a"
  control-2: "#a7dcd4"
  control-tint: "#ddf3ef"
  control-text: "#0f6b60"
  done: "#2e9e5b"
  done-tint: "#e2f3e9"
  done-text: "#17733f"
  human: "#e9a23b"
  human-hover: "#d98f22"
  human-2: "#f0cf8f"
  human-tint: "#faefd4"
  human-text: "#875b00"
  fail: "#c9372b"
  fail-tint: "#fbe8e6"
  fail-text: "#b23026"
  log-bg: "#0b1220"
  log-text: "#dce5f2"
typography:
  headline:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "28px"
    fontWeight: 650
    lineHeight: 1.12
    letterSpacing: "-0.012em"
    fontVariation: "'wdth' 108"
  decision:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "20px"
    fontWeight: 650
    fontVariation: "'wdth' 106"
  title:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "18px"
    fontWeight: 650
    fontVariation: "'wdth' 104"
  brand:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "20px"
    fontWeight: 700
    letterSpacing: "-0.01em"
    fontVariation: "'wdth' 110"
  label-heading:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "14px"
    fontWeight: 680
    fontVariation: "'wdth' 105"
  body:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "15px"
    fontWeight: 400
    lineHeight: 1.45
    fontVariation: "'wdth' 100"
  data:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "14.5px"
    fontWeight: 400
    lineHeight: 1.45
    fontFeature: "'tnum' 1"
    fontVariation: "'wdth' 90"
  meta:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "13px"
    fontWeight: 400
    lineHeight: 1.4
  label:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "12.5px"
    fontWeight: 620
    lineHeight: "18px"
    fontVariation: "'wdth' 96"
  mono:
    fontFamily: "Red Hat Mono, ui-monospace, monospace"
    fontSize: "0.86em"
    fontWeight: 400
    letterSpacing: "0em"
rounded:
  base: "2px"
  kbd: "3px"
  count: "10px"
  avatar: "50%"
spacing:
  s1: "4px"
  s2: "8px"
  s3: "12px"
  s4: "16px"
  s5: "24px"
  s6: "32px"
  s7: "48px"
  rail: "216px"
  side: "320px"
components:
  button-primary:
    backgroundColor: "{colors.action}"
    textColor: "{colors.on-action}"
    rounded: "{rounded.base}"
    padding: "0 14px"
    height: "36px"
  button-primary-hover:
    backgroundColor: "{colors.action-hover}"
    textColor: "{colors.on-action}"
  button-human:
    backgroundColor: "{colors.human}"
    textColor: "{colors.text}"
    rounded: "{rounded.base}"
    padding: "0 14px"
    height: "36px"
  button-human-hover:
    backgroundColor: "{colors.human-hover}"
  button-ghost:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.text}"
    rounded: "{rounded.base}"
    padding: "0 14px"
    height: "36px"
  button-ghost-hover:
    backgroundColor: "{colors.raised}"
    textColor: "{colors.text}"
  button-sm:
    padding: "0 10px"
    height: "30px"
  status-human:
    backgroundColor: "{colors.human-tint}"
    textColor: "{colors.human-text}"
    typography: "{typography.label}"
    rounded: "{rounded.base}"
    padding: "2px 8px 2px 6px"
  status-agent:
    backgroundColor: "{colors.agent-tint}"
    textColor: "{colors.agent-text}"
    typography: "{typography.label}"
    rounded: "{rounded.base}"
    padding: "2px 8px 2px 6px"
  status-check:
    backgroundColor: "{colors.control-tint}"
    textColor: "{colors.control-text}"
    typography: "{typography.label}"
    rounded: "{rounded.base}"
    padding: "2px 8px 2px 6px"
  status-done:
    backgroundColor: "{colors.done-tint}"
    textColor: "{colors.done-text}"
    typography: "{typography.label}"
    rounded: "{rounded.base}"
    padding: "2px 8px 2px 6px"
  status-fail:
    backgroundColor: "{colors.fail-tint}"
    textColor: "{colors.fail-text}"
    typography: "{typography.label}"
    rounded: "{rounded.base}"
    padding: "2px 8px 2px 6px"
  status-idle:
    backgroundColor: "{colors.raised}"
    textColor: "{colors.text-2}"
    typography: "{typography.label}"
    rounded: "{rounded.base}"
    padding: "2px 8px 2px 6px"
  rail:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.text}"
    width: "{spacing.rail}"
  rail-item:
    textColor: "{colors.text-2}"
    padding: "9px 16px"
  rail-item-hover:
    backgroundColor: "{colors.raised}"
    textColor: "{colors.text}"
  rail-item-active:
    backgroundColor: "{colors.selected}"
    textColor: "{colors.text}"
    padding: "9px 16px"
  nav-count:
    backgroundColor: "{colors.human}"
    textColor: "{colors.text}"
    rounded: "{rounded.count}"
    height: "20px"
  theme-toggle:
    textColor: "{colors.text-2}"
    rounded: "{rounded.base}"
    padding: "5px 8px"
  theme-toggle-hover:
    backgroundColor: "{colors.raised}"
    textColor: "{colors.text}"
  fil-track:
    backgroundColor: "{colors.border}"
    height: "18px"
  mini-fil:
    backgroundColor: "{colors.border}"
    height: "8px"
  decision-zone:
    backgroundColor: "{colors.canvas}"
  decision-head:
    backgroundColor: "{colors.human-tint}"
    textColor: "{colors.text}"
    typography: "{typography.decision}"
    padding: "24px"
  meter-bar:
    backgroundColor: "{colors.raised}"
    height: "6px"
  meter-fill:
    backgroundColor: "{colors.muted}"
  meter-fill-warn:
    backgroundColor: "{colors.text}"
  side-panel:
    backgroundColor: "{colors.surface}"
    width: "{spacing.side}"
    padding: "16px 16px 24px"
  field:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.text}"
    rounded: "{rounded.base}"
    padding: "8px 10px"
  chip-selected:
    backgroundColor: "{colors.selected}"
    textColor: "{colors.text}"
    rounded: "{rounded.base}"
    padding: "6px 10px"
  log:
    backgroundColor: "{colors.log-bg}"
    textColor: "{colors.log-text}"
    typography: "{typography.mono}"
    rounded: "{rounded.base}"
    padding: "10px 12px"
  fictive-badge:
    textColor: "{colors.text-2}"
    rounded: "{rounded.base}"
    padding: "1px 6px"
---

# Design System: Skwad

## Overview

**Creative North Star: "La signalétique de l'usine"**

Skwad emprunte la grammaire des grands systèmes de signalétique (aplats, pictogrammes pleins sur une grille à 45° et 90°, une grotesque dont la chasse suit le rôle) et l'applique à une usine logicielle. L'interface ne décore rien. Elle répond à une seule question, à chaque endroit de l'écran : qui agit en ce moment, un agent ou un humain, et combien de temps chacun a pris.

La couleur porte ce sens et rien d'autre. Le chrome (rail, ligne d'en-tête, colonnes, tableaux) se tait dans des neutres d'encre bleutée, en thème clair comme en thème sombre ; les couleurs d'acteur ne sortent que sur les états, les segments du Fil, les nœuds de chronologie et la zone de décision. Bleu pour l'agent, sarcelle pour le contrôle déterministe, vert pour ce qui est réussi, ambre pour l'humain attendu, corail pour l'échec. La densité est celle d'un outil de travail professionnel (tableaux serrés, chiffres tabulaires, chronologies compactes), tenue calme par la retenue de la couleur plutôt que par le vide.

La signature est le Fil : une bande où chaque phase occupe une largeur strictement proportionnelle à sa durée réelle. Il rend visible, sans légende savante, que l'essentiel du délai est souvent l'attente humaine. Le système refuse le tableau de bord à tuiles et le noir-néon des outils d'IA : le thème sombre est une encre bleu nuit désaturée, pas un noir constellé d'accents lumineux.

**Key Characteristics:**
- Deux thèmes complets, clair et sombre, sur les mêmes noms de jetons sémantiques ; le sombre suit `prefers-color-scheme` par défaut.
- Chrome neutre en encre bleutée, jamais de noir pur, dans les deux thèmes.
- Couleur par acteur : bleu = agent, sarcelle = contrôle, vert = réussi, ambre = humain attendu, corail = échec seulement.
- Grotesque variable Archivo dont la chasse varie avec mesure : légèrement élargie pour nommer (104–110 %), resserrée pour compter (85–92 %).
- Pictogrammes pleins à 45°/90° : tête ronde = humain, tête carrée = agent.
- Plat : aucune ombre portée ; profondeur par aplats tonals et filets d'1 px.
- Le Fil, proportionnel aux minutes réelles, comme élément de lecture principal.

## Colors

Des neutres d'encre bleutée qui se taisent, et cinq couleurs d'acteur qui parlent, chacune déclinée en plein, en fond pâle et en texte lisible sur ce fond.

Le frontmatter porte le thème clair (`:root`, « clair »), qui est normatif. Le thème sombre (« sombre », `[data-theme="dark"]`) redéfinit les mêmes jetons ; ses valeurs sont listées dans chaque rôle ci-dessous et dans [`design.json`](./design.json) (`extensions.themes.dark`). Aucun composant ne référence une valeur de thème : il référence le jeton.

### Primary
- **Bleu d'action** (action ; sombre #5b9bf8): action primaire du système, liens, anneau de focus, contour de l'étape en cours dans la chronologie, pictogramme de l'entrée active du rail, bordure des champs actifs et des choix cochés.
- **Bleu d'action appuyé** (action-hover ; sombre #86b6fa): survol des liens et du bouton primaire. En sombre il s'éclaircit au lieu de foncer.
- **Texte sur action** (on-action ; sombre #06101f): libellé du bouton primaire.
- **Sélection** (selected ; sombre #0f2a47): fond de l'entrée active du rail, des choix cochés et de la sélection de texte.

### Agent
- **Bleu agent** (agent ; sombre #4c86e8): tout travail d'agent : segments du Fil, nœud de chronologie agent, marqueur carré de la pastille, pictogrammes des juges, cases de capacité occupées.
- **Bleu agent voilé** (agent-2 ; sombre #1e3d6e), **Bleu agent pâle** (agent-tint ; sombre #10294a), **Bleu agent texte** (agent-text ; sombre #8db8fa): intermédiaire, fond et texte de la pastille agent.

### Control
- **Sarcelle de contrôle** (control ; sombre #2fb5a3): contrôles déterministes (quality gates, scénarios, CI) en cours ou évalués : segments du Fil, nœud de chronologie contrôle, marqueur losange.
- **Sarcelle voilée** (control-2 ; sombre #164a45), **Sarcelle pâle** (control-tint ; sombre #0d2b29), **Sarcelle texte** (control-text ; sombre #5ed6c5): intermédiaire, fond et texte de la pastille « Vérification ».

### Done
- **Vert de réussite** (done ; sombre #3fb872), **Vert pâle** (done-tint ; sombre #0f2b1f), **Vert texte** (done-text ; sombre #5bd08b): ce qui est passé, vérifié, livré. Marqueur coche et pastilles « Vérifié », « Passé ». Le vert ne désigne pas un acteur, il désigne une issue.

### Human
- **Ambre d'attente** (human ; sombre #f5b83d): l'humain. En plein il signale qu'une décision humaine est attendue : bouton d'action humaine, compteur du rail, segments d'attente du Fil, nœud humain rond, pictogramme de la zone de décision, point de la pastille. Il marque aussi l'identité de l'utilisateur (avatar) et le cercle du logo. Le texte posé sur l'ambre plein est toujours l'encre la plus sombre (#0b1220), dans les deux thèmes.
- **Ambre appuyé** (human-hover ; sombre #f8c862): survol du bouton humain.
- **Ambre voilé** (human-2 ; sombre #6b4e12): filet de la zone de décision et de son bandeau, soulignement des mots cités de l'humain.
- **Ambre pâle** (human-tint ; sombre #33260a): bandeau de la zone de décision, fond de la pastille « Attend votre décision », surlignage des extraits qui fondent les critères.
- **Ambre texte** (human-text ; sombre #f5c35e): texte sur ambre pâle, appels de citation, durées d'attente anormalement longues, avertissement d'irréversibilité.

### Failure
- **Corail d'échec** (fail ; sombre #ff6b5b), **Corail pâle** (fail-tint ; sombre #3b1a17), **Corail texte** (fail-text ; sombre #ff8a7d): une étape a échoué, une borne est atteinte, un champ obligatoire est vide. Rien d'autre.

### Neutral
- **Fond** (bg ; sombre #070b14): fond de document le plus profond, réservé.
- **Toile** (canvas ; sombre #0b1220): fond de la zone de travail, des champs, des boutons fantômes et de la zone de décision.
- **Surface** (surface ; sombre #101a2c): rail, colonne latérale, survol des lignes de tableau, encarts de détail, bloc démonstration, bandeau du Fil d'accueil.
- **Relief** (raised ; sombre #16233a): survol du rail, des fantômes et du bouton de thème, fond des jauges et de la pastille en attente.
- **Filet** (border ; sombre #22324f): filets de lignes, contours internes, fond des segments du Fil non qualifiés, ligne de chronologie.
- **Filet appuyé** (border-strong ; sombre #3d5276): bordures de champs, de boutons fantômes et de choix, en-têtes de tableau, segments en file, queue « à venir ».
- **Texte** (text ; sombre #e6edf7): texte principal, remplissage des jauges en alerte.
- **Texte second** (text-2 ; sombre #b4c2da): texte secondaire, métadonnées, entrées du rail au repos.
- **Atténué** (muted ; sombre #8a9ab8): placeholders, pictogrammes du rail au repos, remplissage normal et repère des 80 % des jauges.
- **Texte sur état** (on-status ; sombre #06101f): pictogramme dans les nœuds pleins agent, contrôle et échec.
- **Journal** (log-bg ; sombre #070b14) et **Texte de journal** (log-text ; sombre #dce5f2): le journal en direct reste sombre dans les deux thèmes.

### Named Rules
**The Actor Colour Rule.** La couleur dit qui agit ou ce qui en est issu : bleu pour l'agent, sarcelle pour le contrôle déterministe, vert pour le réussi, ambre pour l'humain attendu, corail pour l'échec. Une couleur ne change jamais de camp : un agent n'est jamais ambre, une attente humaine n'est jamais bleue.

**The Quiet Chrome Rule.** Le chrome est neutre. Rail, ligne d'en-tête, colonnes et tableaux n'ont pas de couleur pleine ; la seule couleur de navigation est le pictogramme de l'entrée active, en bleu d'action, sur fond de sélection.

**The Red Is Failure Rule.** Le corail n'apparaît que pour un échec constaté. Une action destructive mais légitime (« Arrêter l'exécution », « Rejeter ») reste un bouton fantôme neutre.

**The Ink Not Amber Rule.** Une alerte de budget n'est pas une attente humaine : elle passe par le poids du texte (remplissage en couleur de texte pleine, chiffre en 700, mention « seuil d'alerte franchi »), jamais par l'ambre.

**The Two Themes Rule.** Toute couleur passe par un jeton défini dans les deux thèmes. On n'introduit pas de couleur qui n'existe qu'en clair ; en sombre, les pleins s'éclaircissent et les pâles deviennent des fonds profonds de la même teinte.

**The No Black Rule.** Le noir pur n'existe pas. L'encre la plus sombre est une encre bleutée (text en clair, bg en sombre).

## Typography

**Display Font:** Archivo variable (axe de chasse 62–125 %, graisses 100–900), repli system-ui
**Body Font:** Archivo variable
**Label/Mono Font:** Red Hat Mono (400, 500), repli ui-monospace

**Character:** Une seule grotesque dont la chasse varie avec le rôle, avec retenue : à peine élargie pour nommer (104–110 %), resserrée pour compter (tableaux à 90 %, phases, juges et identifiants à 85–92 %). La mono n'intervient que pour ce qui est littéralement une chaîne machine.

### Hierarchy
- **Headline** (650, 28px, 1.12, chasse 108 %, -0.012em): titre de page (h1) ; 22px sous 760px.
- **Decision** (650, 20px, chasse 106 %): titre de la zone de décision ; 19px sous 760px.
- **Title** (650, 18px, chasse 104 %): titres de section, suivis d'un complément en 13px 500 à chasse normale.
- **Brand** (700, 20px, chasse 110 %, -0.01em): nom Skwad dans le rail.
- **Label heading** (680, 13.5–14px, chasse 105 %): titres du Fil et de la colonne latérale.
- **Body** (400, 15px, 1.45, chasse 100 %): texte courant ; lignes limitées à 64–72ch.
- **Data** (400, 14.5px, chasse 90 %, chiffres tabulaires): tableaux, durées, coûts, compteurs.
- **Meta** (400, 13px): sous-titres de lignes, métadonnées de chronologie, notes.
- **Label** (620, 12.5px, chasse 96 %): pastilles d'état, en-têtes de colonnes.
- **Mono** (400, 0.86em): révisions, branches, identifiants de modèle et de compte, journaux (12.5px, 1.6).

### Named Rules
**The Width Carries Role Rule.** La chasse est un signal discret : on élargit un peu pour nommer, on resserre pour compter. Un titre n'est jamais à chasse étroite, un tableau jamais à chasse large, et aucun titre ne dépasse 110 %.

**The Mono Is Machine Rule.** Red Hat Mono est réservée aux hachages, branches, identifiants techniques et journaux. Jamais pour un titre, un chiffre métier ou un montant.

**The French Spacing Rule.** En français, une espace fine insécable (U+202F) précède « ; : ? ! » et le guillemet fermant, et suit le guillemet ouvrant. Durées écrites « 2 j 4 h », « 1 h 34 » ; montants « 6,84 $ » ; toujours en chiffres tabulaires.

**Réserve i18n.** Deux libellés français sont générés par la feuille de style (`content`) et non par le gabarit : « · en cours » après la phase active du Fil, et « · seuil d'alerte franchi » sur une jauge en alerte. Ils échappent à la traduction et à l'espace fine du build ; en React, ils doivent devenir du texte rendu par le composant.

## Layout

Coquille en deux colonnes : un rail de 216px (collant, pleine hauteur, panneau surface séparé de la toile par un filet d'1px) et une zone de travail sur toile. La zone de travail s'ouvre sur une ligne d'en-tête de 44px (fil d'Ariane, badge « Données fictives », bouton de thème, recherche avec raccourci « / »), puis une page plafonnée à 1320px avec des marges de 24/32/48px.

L'ordre de lecture est constant : titre et état, puis le Fil en pleine largeur, puis la zone de décision quand l'humain est attendu, puis deux colonnes : contenu principal (spécification, chronologie, preuves) et colonne latérale de 320px sur surface, collante, pour budgets, références et contexte. Les sections s'espacent de 32px ; l'échelle est 4 / 8 / 12 / 16 / 24 / 32 / 48px.

Sous 1100px, la colonne latérale passe sous le contenu. Sous 760px, le rail devient une barre horizontale défilante en tête (équipe et pied masqués), la recherche disparaît, le bouton de thème ne garde que son pictogramme, les tableaux se recomposent en lignes empilées (libellé de colonne injecté devant chaque valeur), les actions de décision passent en grille de deux boutons de 44px, et la queue « à venir » du Fil se réduit à 40px.

## Elevation & Depth

Le système est plat dans les deux thèmes. Aucune ombre portée. La profondeur vient de trois moyens : les aplats tonals (bg, canvas, surface, raised, du plus profond au plus relevé), les filets d'1px (bordures, ou ombres internes d'1px qui tracent un contour sans épaisseur), et les fonds pâles d'acteur (bandeau ambre pâle de la zone de décision).

### Shadow Vocabulary
- **Filet interne** (`box-shadow: inset 0 0 0 1px var(--border)`): contour de l'encart équipe, des jauges, des cases de capacité vides, du bouton de thème, du journal.
- **Contour de décision** (`box-shadow: inset 0 0 0 1px var(--human-2)`): bordure de la zone de décision.
- **Focus de champ** (`box-shadow: 0 0 0 1px var(--action)` avec bordure action): champ et recherche actifs.
- **Soulignement de citation** (`box-shadow: 0 1px 0 var(--human-2)`): sous les extraits des mots de l'humain.

### Named Rules
**The Flat Signage Rule.** Rien ne flotte. Une surface se distingue par son aplat ou par un filet d'1px, jamais par une ombre portée ni par un flou.

## Shapes

Angles presque vifs : 2px partout (boutons, pastilles, champs, journaux, badge, bouton de thème). Les seules formes rondes ont un sens : le compteur du rail (10px), l'avatar et le nœud humain de la chronologie (cercle), le point de la pastille humaine. Le carré appartient à l'agent, le losange (carré à 45°) au contrôle, la coche au réussi.

Les pictogrammes sont des aplats pleins sur une grille de 24, aux seuls angles 0°, 45° et 90°, colorés par `currentColor`. Deux silhouettes fondent la famille : figure à tête ronde = humain, figure à tête carrée = agent. Le logo reprend cette opposition (cercle ambre, carrés en couleur de texte).

### Named Rules
**The Round Head Rule.** Le rond désigne l'humain, le carré l'agent, dans les pictogrammes, les marqueurs d'état et les nœuds de chronologie. On ne dessine jamais d'agent rond ni d'humain carré.

**The 45° Grid Rule.** Tout nouveau pictogramme se trace en aplat sur la grille de 24 avec des obliques à 45° uniquement. Pas de courbes libres hors des têtes et des cercles, pas de trait, pas de police d'icônes.

## Components

Noms alignés sur les composants React visés.

### Buttons (Button)
- **Shape:** angles à peine adoucis (2px), hauteur 36px (30px en `sm`, 40–44px tactile), libellé 620 14px, pictogramme 16px.
- **Primary:** bleu d'action, texte on-action ; survol action-hover. Pour les actions du système : « Nouvelle intention », « Rejeter et relancer ».
- **Human:** ambre plein, texte encre la plus sombre en 700 ; survol ambre appuyé. Pour l'action que seul l'humain peut faire (« Éprouver la démo », « Accepter »).
- **Ghost:** toile, bordure border-strong, texte principal ; survol relief et bordure atténuée. C'est la forme d'« Arrêter l'exécution » et de « Rejeter ».
- **Hover / Focus / Active:** transitions de 0.15s sur fond et bordure ; anneau de focus action 2px décalé de 2px ; enfoncement d'1px à l'appui ; désactivé à 45 % d'opacité.

### StatusPill
- **Style:** pastille 12.5px 620 à chasse 96 %, fond pâle et texte de la même famille, précédée d'un marqueur de 8px dont la forme dit l'acteur : point rond ambre (humain), carré bleu (agent), losange sarcelle (contrôle), coche verte (réussi), carré corail (échec), carré cerné d'atténué sur relief (en attente).
- **State:** variantes `human`, `agent`, `check`, `done`, `fail`, `idle`.

### Fil (signature)
- Bande de 18px, segments séparés de 2px, largeur de chaque segment strictement proportionnelle à ses minutes réelles (minimum 3px pour rester visible). Couleur par acteur : bleu (agent), sarcelle (contrôle), ambre (attente humaine), corail (échec), filet appuyé (en file), filet (non qualifié).
- La phase en cours porte une hachure blanche translucide à 45° animée (1.2s, linéaire, en boucle), coupée par `prefers-reduced-motion`.
- Ce qui n'a pas encore eu lieu sort de la bande mesurée : une queue « à venir » de 72px en pointillés border-strong, sans largeur proportionnelle.
- En tête : titre, total écoulé avec la part d'attente humaine, légende. Dessous, la liste des phases (pictogramme coloré par acteur, nom, durée) ; la phase en cours est suffixée « en cours », une attente humaine en cours passe sa durée en ambre texte, les phases à venir passent en atténué.
- Le Fil porte `role="img"` et une étiquette qui énonce les durées.

### MiniFil
- Version de 8px pour les lignes de tableau, mêmes règles de proportion et de hachure ; la queue à venir est une case de 14px cernée de border-strong.

### DecisionZone
- Bloc sur toile contouré d'un filet ambre voilé. En tête, un bandeau ambre pâle (24px de marge interne) fermé par un filet ambre voilé : pictogramme humain ambre à 40px, titre en style decision (20px, chasse 106 %), texte second, et les actions à droite : fantôme « Rejeter » puis humain ambre « Accepter ».
- Dessous, le bloc démonstration (surface, pictogramme et lien en bleu d'action, durée de vie) puis les panneaux qui s'ouvrent : confirmation d'un acte irréversible (avertissement ambre texte, révision en mono) ou formulaire de motif.
- Les panneaux s'ouvrent par une montée de 4px en 0.32s, courbe `cubic-bezier(.16, 1, .3, 1)`, et reçoivent le focus.

### Meter
- Libellé à gauche, « consommé / plafond » à droite en chiffres tabulaires ; barre de 6px sur relief à filet interne ; remplissage atténué ; repère vertical d'1px à 80 %.
- **Warn:** remplissage en couleur de texte pleine, chiffre en 700, mention « seuil d'alerte franchi ». Pas d'ambre.

### Chronology / Event
- Grille heure (64px) · nœud (52px) · corps · coût et durée à droite. Ligne verticale de 2px en filet qui relie les nœuds de 26px : carré bleu agent, carré sarcelle (contrôle), cercle ambre à pictogramme encre (humain), carré corail (échec), toile cernée de filet appuyé (à venir). Les nœuds pleins portent leur pictogramme en on-status. L'étape en cours est cernée de bleu d'action, décalée de 2px.
- Le corps contient titre + pastille, métadonnées en 13px, encart de détail sur surface, et le journal en direct (Log) : mono 12.5px sur log-bg, horodatage gris bleuté, PASS vert clair, échec corail clair, secrets masqués en ambre clair, 200px de haut défilants, `role="log"`.

### CriteriaList / Quote
- La demande de l'humain est citée avec un filet border-strong d'1px à gauche et une attribution (pictogramme humain, auteur, source, date). Les extraits qui fondent un critère sont surlignés en ambre pâle, soulignés d'ambre voilé, avec un appel en mono ambre texte.
- Chaque critère : identifiant étroit (85 %), énoncé, puis « issu de vos mots » entre guillemets français sur ambre pâle. Un critère écarté est barré en texte second.

### JudgeList
- Liste à filets : pictogramme agent bleu 22px, nom du juge (650, chasse 92 %), constat en 14px, pastille de verdict à droite.

### Rail (navigation)
- Panneau surface de 216px, calme : logo et nom (Brand), équipe dans un encart toile à filet interne, entrées en texte second 560 14.5px avec pictogramme atténué de 20px. Survol relief et texte principal ; page active sur fond de sélection, 650, pictogramme en bleu d'action. Le compteur des décisions en attente est une pastille ambre à texte encre. Pied : avatar ambre et rôle. Sous 760px, barre horizontale défilante.

### ThemeToggle
- Bouton de la ligne d'en-tête : pictogramme demi-disque 16px et libellé 13px en texte second (« Thème sombre » / « Thème clair »), filet interne, 2px ; survol relief. Il bascule `data-theme` sur la racine, mémorise le choix dans `localStorage` (`skwad-theme`) et expose `aria-pressed`. Sans choix mémorisé, le thème suit `prefers-color-scheme`, appliqué par un script en tête de document avant le premier rendu.

### Flotte (FleetBoard, CapacitySlots, FleetRow, ActivityStrip)
- Écran « Flotte » : toutes les exécutions de l'instance en direct, groupées par qui a la main (agents au travail, contrôles en cours, attendent un humain, en file). Un point bleu d'action statique et la mention « en direct » signalent la mise à jour continue ; pas de pulsation.
- **CapacitySlots** : une case par conteneur d'exécution de l'instance (50), colorée par acteur, cases libres cernées de filet ; les exécutions en file sont des cases atténuées séparées du plafond par un espace. Répartition par projet en dessous, sur le plafond de 20.
- **FleetRow** : nœud d'acteur (carré agent, carré sarcelle, cercle ambre) · titre de l'intention et identifiants · étape courante en 600 suivie de la dernière ligne du journal en mono tronquée · ActivityStrip · durée et modèle · coût sur plafond avec mini-jauge · action (Arrêter en fantôme icône, Ouvrir, Reprendre en primaire pour une exécution suspendue).
- **ActivityStrip** : 30 barres d'une minute ; pleine hauteur et couleur d'acteur quand il y a eu activité, trait de 4px en filet sinon ; la minute courante clignote doucement (coupé par reduced-motion).
- Une exécution suspendue pour budget atteint attend un concepteur d'usine : elle est dans « Attendent un humain », en ambre, jamais en corail.

### StopAll et vue par nœud
- **StopAll** : bouton fantôme « Tout arrêter » dans l'en-tête de la Flotte, réservé à l'opérateur plateforme. Il ouvre un panneau sur surface cerné de filet appuyé : avertissement (conteneurs détruits, travail non commité perdu, validations et démonstrations conservées, audit), portée (instance, projet, nœud), saisie du nom de l'instance pour confirmer, case « bloquer les nouveaux démarrages ». Le bouton de confirmation est en encre pleine (`btn--ink`), désactivé tant que le nom n'est pas saisi : un arrêt n'est pas un échec, il ne prend pas le corail.
- **Vue par nœud (1.0, Kubernetes)** : choix « Par acteur / Par nœud » dans l'en-tête ; chaque ligne porte son nœud en mono ; la colonne latérale liste les nœuds avec leurs cases de capacité colorées par acteur, leur pool et leurs événements (drainage prévu). Au MVP, un seul nœud : l'hôte Skwad.

### Steer (intervenir sur un agent en cours)
- Bouton fantôme icône « bulle de consigne » sur chaque ligne d'agent de la Flotte, et bouton « Intervenir » dans l'en-tête d'une exécution. Il ouvre, sous la ligne ou sous l'en-tête, un panneau ambre pâle cerné d'ambre voilé : destinataire (« Consigne pour l'agent d'implémentation d'EXE-391 »), zone de texte, moment de remise (« À son prochain tour » par défaut, ou « Interrompre et reprendre l'étape »), puis « Envoyer la consigne » en bouton humain.
- Toute consigne devient un événement humain de la chronologie (nœud rond ambre, pictogramme bulle, auteur, destinataire, texte cité) et une entrée du journal d'audit.

**The Independent Judges Rule.** Seuls les agents producteurs (implémentation, boucles de correction) reçoivent une consigne. Les contrôles déterministes, la dérivation des scénarios et les agents juges n'ont jamais de bouton d'intervention : leur indépendance est la preuve. Une consigne ne modifie jamais les critères ; changer ce qui est attendu passe par une nouvelle révision de la spécification.

### Tables
- Chasse 90 %, 14.5px ; en-têtes 12.5px 620 en texte second sur filet appuyé ; lignes de 11px de marge verticale sur filet, survol surface. Colonnes numériques alignées à droite en chiffres tabulaires. Titre de ligne en lien texte 620 (bleu d'action au survol), sous-ligne 13px avec identifiants mono.

### Inputs / Fields
- **Style:** bordure border-strong, toile, 2px, 8×10px ; libellé 620 14px, aide en 13px texte second.
- **Focus:** bordure action plus anneau d'1px action.
- **Error:** bordure corail, message corail texte 560 13px précédé du pictogramme d'avertissement.
- **Chips (choix):** cases 2px bordure border-strong ; sélection en bordure action sur fond de sélection.

### Données fictives
- Toute maquette ou démonstration nourrie de données synthétiques porte, dans la ligne d'en-tête, le badge « Données fictives » (12px, texte second, bordure border-strong, 2px).

## Do's and Don'ts

### Do:
- **Do** passer chaque couleur par un jeton sémantique défini en clair et en sombre (bg, canvas, surface, raised, border, text, action, agent, control, done, human, fail…).
- **Do** colorer chaque état et chaque segment selon l'acteur : bleu pour l'agent, sarcelle pour le contrôle déterministe, vert pour le réussi, ambre pour l'humain attendu, corail pour l'échec.
- **Do** garder le chrome neutre : rail sur surface, entrée active sur sélection avec pictogramme en bleu d'action.
- **Do** dessiner le Fil strictement proportionnel aux minutes réelles, hachurer à 45° la phase en cours et mettre ce qui est à venir dans une queue pointillée hors de la bande mesurée.
- **Do** signaler un budget en alerte par le poids du texte (remplissage en couleur de texte, chiffre en 700), avec le repère des 80 %.
- **Do** laisser « Arrêter l'exécution » et « Rejeter » en boutons fantômes ; le corail reste à l'échec.
- **Do** utiliser Archivo légèrement élargie (104–110 %) pour les titres et resserrée (85–92 %) pour les données, Red Hat Mono seulement pour hachages, branches et journaux.
- **Do** dessiner tout nouveau pictogramme en aplat sur grille de 24 à 45°/90°, tête ronde pour l'humain, tête carrée pour l'agent.
- **Do** afficher « Données fictives » dès qu'une donnée est synthétique.
- **Do** appliquer l'espace fine insécable française et les chiffres tabulaires à toutes les durées et à tous les montants.

### Don't:
- **Don't** utiliser du noir pur (#000), ni en clair ni en sombre : l'encre la plus sombre est bleutée.
- **Don't** écrire une couleur littérale dans un composant ou n'en définir qu'une version claire.
- **Don't** colorer le rail, la ligne d'en-tête ou un fond de chrome avec une couleur d'acteur.
- **Don't** utiliser l'ambre pour autre chose que l'humain (son attente, ses mots, son identité), ni le corail pour une action qui n'est pas un échec.
- **Don't** confondre contrôle et réussite : un contrôle en cours est sarcelle, un résultat passé est vert.
- **Don't** placer un surtitre (eyebrow, kicker) au-dessus d'un h1 ou d'un titre de section.
- **Don't** poser de bande latérale colorée épaisse sur une carte, une alerte ou une ligne ; le filet d'1px de la citation est un filet typographique, pas un accent.
- **Don't** composer de tableau de bord en tuiles de chiffres clés ; les indicateurs vivent dans le Fil, les jauges et les tableaux, là où l'on agit.
- **Don't** mettre de dégradé sur du texte ni de dégradé décoratif ; les seuls dégradés sont les arrêts nets (séparation rail-toile, hachure du Fil).
- **Don't** ajouter d'ombre portée, de flou ou de verre dépoli.
- **Don't** utiliser une police d'icônes ou des glyphes en guise de pictogrammes.
