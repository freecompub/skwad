# PRD — Skwad – Usine logicielle autonome : PRD du MVP

**Version** : 1.1 — **Statut** : brouillon — **Mode** : autonome

> **Copie de travail** — régénérée depuis `state.yaml` le 2026-11-28, et réécrite à chaque génération. Ne la modifie pas directement : toute correction passe par l'état. Les versions figées, s'il y en a, sont dans `versions/`.

## Statut du document

| Section | Statut |
|---|---|
| Contexte et vision | proposé |
| Objectifs produit | proposé |
| Personas et parcours | proposé |
| Releases et MVP | proposé |
| Exigences fonctionnelles | proposé |
| Exigences non fonctionnelles | proposé |
| Contraintes et décisions | proposé |
| Métriques | proposé |
| Hypothèses et risques | proposé |
| Glossaire | proposé |

## 1. Contexte et vision

**Problème** : Skwad est un produit open source (AGPL-3.0), auto-hébergé, qui permet à une équipe de développement d'opérer une « dark factory » logicielle : des agents d'IA transforment une intention exprimée par un humain en changements livrés, testés et démontrables, sans qu'aucun humain n'écrive ni ne modifie le code. L'humain formule l'intention, puis valide le résultat observable (BRD_DD-003, BRD_BR-001).

**Vision** : Skwad est un produit open source (AGPL-3.0), auto-hébergé, qui permet à une équipe de développement d'opérer une « dark factory » logicielle : des agents d'IA transforment une intention exprimée par un humain en changements livrés, testés et démontrables, sans qu'aucun humain n'écrive ni ne modifie le code. L'humain formule l'intention, puis valide le résultat observable (BRD_DD-003, BRD_BR-001).

## 2. Objectifs produit

| ID | Objectif | KPI | Actuel → cible | Horizon |
|---|---|---|---|---|
| GOAL-001 | Mesurer, pour chaque équipe pilote, le délai médian entre la soumission d'une intention et sa mise en production, comparé à la référence de l'équipe, afin de confirmer ou réviser la cible de réduction de 50 %. | Part des équipes pilotes disposant d'une référence enregistrée et d'un délai médian calculé (BRD_FR-075, BRD_FR-076). Cible : 100 % des équipes pilotes. Pour les processus enchaînés, le délai principal part de l'intention d'origine et un délai secondaire est calculé par élément de suivi (DD-012). Fenêtre : du 2027-01-26 au 2027-02-08 inclus (DD-020). | — → 100 % des équipes pilotes | du 2027-01-26 au 2027-02-08 inclus (DD-020) |
| GOAL-002 | Garantir que 100 % des changements livrés du 2027-01-26 au 2027-02-24 inclus sont produits par des agents. | Part des lignes livrées dont la provenance est un agent (BRD_FR-077) ; nombre de livraisons proposées à la validation avec un commit externe (FR-254, BRD_FR-097). Cible : 100 % ; zéro. Fenêtre : du 2027-01-26 au 2027-02-24 inclus (DD-031). | — → 100 % ; zéro | du 2027-01-26 au 2027-02-24 inclus (DD-031) |
| GOAL-003 | Atteindre un taux de validation au premier essai d'au moins 70 % sur la fenêtre du 2027-01-26 au 2027-02-24, avec 100 % d'un échantillon de 10 livraisons conformes aux profils .NET et TypeScript lors d'un contrôle indépendant. | Taux de validation au premier essai (BRD_FR-078) ; conformité de l'échantillon (BRD_NFR-001, BRD_NFR-002). | — → — | — |
| GOAL-004 | N'émettre aucune requête vers un modèle après l'atteinte d'un budget applicable et produire au coût entièrement mesuré 100 % des livraisons issues d'un environnement qui rapporte le coût, du 2027-01-26 au 2027-02-24 inclus. | Nombre de requêtes émises après l'atteinte d'un budget applicable (cible : zéro) ; part des livraisons au coût entièrement mesuré, toute livraison au coût estimé étant signalée (BRD_FR-051, BRD_FR-079, BRD_FR-111). Fenêtre : du 2027-01-26 au 2027-02-24 inclus (DD-031). | — → — | du 2027-01-26 au 2027-02-24 inclus (DD-031) |
| GOAL-005 | Compter au moins 2 organisations pilotes actives au 2027-02-26, afin de réviser la cible d'adoption de la 1.0. | Nombre d'organisations pilotes actives (au moins une intention validée dans le mois), comptées selon la méthode de BG-005. Cible : ≥ 2 au 2027-02-26 (BRD_OQ-006, hypothèse A-014 du BRD). Source : signaux d'adoption de janvier 2027, complétés par le nombre de février à date relevé dans l'historique local (FR-280) et communiqué volontairement par les équipes pilotes (DD-029). | — → ≥ 2 au 2027-02-26 (BRD_OQ-006, hypothèse A-014 du BRD) | — |
| GOAL-006 | Rendre opérationnelle la première boucle d'apprentissage pour chaque équipe pilote. | Part des équipes pilotes ayant appliqué au moins une amélioration approuvée (BRD_FR-061, BRD_FR-062) pendant leur 1er mois d'usage, compté depuis la première intention d'un projet de l'équipe (DD-029). Cible : 100 %. **Évaluation SMART** (Validate, 2026-10-19, après DD-031) : \| Objectif \| Spécifique \| Mesurable \| Atteignable \| Relevant \| Temporellement borné \| Commentaire \| \|----------\|------------\|-----------\|-------------\|----------\|----------------------\|-------------\| \| GOAL-001 \| Oui \| Oui \| Oui \| Oui \| Oui \| Disponibilité de la mesure ; fenêtre du 2027-01-26 au 2027-02-08 (DD-020). \| \| GOAL-002 \| Oui \| Oui \| Oui \| Oui \| Oui \| Fenêtre du 2027-01-26 au 2027-02-24 (DD-031) ; commit externe défini par FR-254. \| \| GOAL-003 \| Oui \| Oui \| Oui \| Oui \| Oui \| Seuil de 70 % et échantillon de 10 livraisons, fenêtre du 2027-01-26 au 2027-02-24. \| \| GOAL-004 \| Oui \| Oui \| Oui \| Oui \| Oui \| Deux cibles chiffrées, fenêtre du 2027-01-26 au 2027-02-24 (DD-031). \| \| GOAL-005 \| Oui \| Oui \| Oui \| Oui \| Oui \| Au moins 2 organisations au 2027-02-26 ; source fixée par DD-029. \| \| GOAL-006 \| Oui \| Oui \| Oui \| Oui \| Oui \| 1er mois d'usage compté depuis la première intention (DD-029). \| **Statut** : pass. --- | — → 100 % | — |

## 3. Personas et parcours

### PER-01 — Porteur d'intention

**Rôle** : Porteur d'intention · **Résultat recherché** : Livraison acceptée au premier essai, observable en démonstration

**Jobs-to-be-done**

- Exprimer un besoin depuis son canal habituel
- juger le résultat livré sans lire le code

**Irritants**

- Délais de livraison
- allers-retours de clarification
- résultat non démontrable

**Fondé sur** : SH-02, SRC-001

### PER-02 — Concepteur d'usine

**Rôle** : Concepteur d'usine · **Résultat recherché** : Processus fiables, livraisons conformes au référentiel, coûts bornés

**Jobs-to-be-done**

- Concevoir et faire évoluer les processus de fabrication
- garantir la qualité sans relecture

**Irritants**

- Absence de preuve de qualité
- coûts d'IA imprévisibles
- agents non maîtrisés

**Fondé sur** : SH-03, SRC-001

### PER-03 — Opérateur plateforme

**Rôle** : Opérateur plateforme · **Résultat recherché** : Instance installée en temps borné, isolée, auditable

**Jobs-to-be-done**

- Installer, administrer et sécuriser l'instance
- gérer équipes, budgets et audit

**Irritants**

- Installation complexe
- isolation insuffisante
- absence d'audit exploitable

**Fondé sur** : SH-04, SRC-001

### PER-04 — Responsable d'équipe

**Rôle** : Responsable d'équipe · **Résultat recherché** : Indicateurs BG-001 à BG-006 disponibles par équipe

**Jobs-to-be-done**

- Suivre les indicateurs de délai, de qualité et de coût de son équipe

**Irritants**

- Gain de productivité non mesuré par rapport à une référence

**Fondé sur** : SH-11, SRC-001

### PJ-01 — Livraison acceptée au premier essai, observable en démonstration (Porteur d'intention)

1. Il associe ses comptes GitHub et Slack à son utilisateur Skwad (FR-159, FR-160) ; sinon, sa demande est refusée avec un motif qui l'invite à les associer (FR-005, FR-165).
2. Il soumet une intention par une issue GitHub étiquetée ou par une mention de l'application dans Slack (FR-001, FR-002) ; il reçoit un accusé de réception avec le lien de la page de l'intention (FR-004, FR-009, NFR-002).
3. Il répond aux questions de clarification dans le fil d'origine, au plus 3 tours par défaut (FR-038 à FR-040, DD-022). Il consulte ensuite la spécification, les critères qu'elle retient et les critères écartés (FR-041, FR-042).
4. Il suit l'avancement par les messages d'état publiés sur le canal d'origine (FR-006, FR-008) et par la chronologie de l'exécution (FR-192, FR-193).
5. Il reçoit le message « livraison prête à valider » avec le lien de la démonstration et celui du dossier de preuves (FR-007, FR-093, FR-121). Il éprouve le résultat sur la démonstration, dont l'accès lui est réservé (FR-094, FR-097, FR-099).
6. Il décide par le bouton « Accepter » ou « Rejeter » du fil Slack, par une commande `/skwad` dans l'issue GitHub ou depuis la page de la livraison (FR-122 à FR-125). Un rejet exige une catégorie et un texte (FR-133) ; la décision est confirmée sur le canal (FR-126, NFR-029). S'il tarde, il est relancé (FR-139) et retrouve la demande dans sa file des décisions (FR-141).
7. Après une acceptation, l'usine fusionne la révision acceptée (FR-109, FR-110). La mise en production est ensuite datée par le déploiement GitHub ou, à défaut, par la fusion, et lui est notifiée (FR-244, FR-245, FR-006). Après un rejet, une nouvelle exécution démarre avec le motif du rejet (FR-135).

```mermaid
flowchart LR
  S0["Il associe ses comptes GitHub et Slack à son utilisateur Skwad (FR-159, FR-160) ; sinon, sa demande est refusée avec un motif qui l'invite à les associer (FR-005, FR-165)."]
  S1["Il soumet une intention par une issue GitHub étiquetée ou par une mention de l'application dans Slack (FR-001, FR-002) ; il reçoit un accusé de réception avec le lien de la page de l'intention (FR-004, FR-009, NFR-002)."]
  S0 --> S1
  S2["Il répond aux questions de clarification dans le fil d'origine, au plus 3 tours par défaut (FR-038 à FR-040, DD-022). Il consulte ensuite la spécification, les critères qu'elle retient et les critères écartés (FR-041, FR-042)."]
  S1 --> S2
  S3["Il suit l'avancement par les messages d'état publiés sur le canal d'origine (FR-006, FR-008) et par la chronologie de l'exécution (FR-192, FR-193)."]
  S2 --> S3
  S4["Il reçoit le message « livraison prête à valider » avec le lien de la démonstration et celui du dossier de preuves (FR-007, FR-093, FR-121). Il éprouve le résultat sur la démonstration, dont l'accès lui est réservé (FR-094, FR-097, FR-099)."]
  S3 --> S4
  S5["Il décide par le bouton « Accepter » ou « Rejeter » du fil Slack, par une commande `/skwad` dans l'issue GitHub ou depuis la page de la livraison (FR-122 à FR-125). Un rejet exige une catégorie et un texte (FR-133) ; la décision est confirmée sur le canal (FR-126, NFR-029). S'il tarde, il est relancé (FR-139) et retrouve la demande dans sa file des décisions (FR-141)."]
  S4 --> S5
  S6["Après une acceptation, l'usine fusionne la révision acceptée (FR-109, FR-110). La mise en production est ensuite datée par le déploiement GitHub ou, à défaut, par la fusion, et lui est notifiée (FR-244, FR-245, FR-006). Après un rejet, une nouvelle exécution démarre avec le motif du rejet (FR-135)."]
  S5 --> S6
```

### PJ-02 — Processus fiables, livraisons conformes au référentiel, coûts bornés (Concepteur d'usine)

1. Il associe son compte GitHub (FR-159) et prend en main le dépôt d'usine que l'opérateur plateforme a déclaré à la création de l'équipe (FR-147, FR-014).
2. Il part des valeurs fournies par Skwad et des processus de référence (FR-015, FR-032, FR-037). Il redéfinit au niveau de l'équipe ou du projet les processus, les instructions, les skills et l'affectation des modèles (FR-016 à FR-018, FR-030, FR-083), puis vérifie le résultat avec la commande de validation hors instance (FR-027).
3. Il déclare les paramètres d'exécution du projet : fournisseurs, modèles et comptes d'IA avec leur attestation de conformité (FR-173, FR-174, FR-177, FR-178) ; barème de prix, budgets d'exécution et d'étape (FR-201, FR-205, FR-085) ; secrets et destinations réseau (FR-057, FR-061) ; démonstration, délégués désignés et environnement de production (FR-096, FR-130, FR-243).
4. Il approuve l'intégration du changement dans le dépôt d'usine (FR-020, FR-166). Skwad active la nouvelle version ou la refuse en donnant ses motifs (FR-019, FR-021, FR-022). Le concepteur consulte ensuite la définition active, assemblée à partir de ses niveaux (FR-025).
5. Il surveille les exécutions : chronologie, journaux d'étape, coûts et budgets (FR-192, FR-194, FR-195, FR-198). Il traite les notifications et reprend une exécution suspendue ou en échec (FR-216, FR-049, FR-215).
6. Il exploite les données d'apprentissage (FR-220, FR-221). Il examine puis intègre une proposition d'amélioration de l'usine (FR-222, FR-224, FR-234) et peut la retirer par un retour arrière (FR-236). Le suivi de GOAL-006 est assuré par FR-239.

```mermaid
flowchart LR
  S0["Il associe son compte GitHub (FR-159) et prend en main le dépôt d'usine que l'opérateur plateforme a déclaré à la création de l'équipe (FR-147, FR-014)."]
  S1["Il part des valeurs fournies par Skwad et des processus de référence (FR-015, FR-032, FR-037). Il redéfinit au niveau de l'équipe ou du projet les processus, les instructions, les skills et l'affectation des modèles (FR-016 à FR-018, FR-030, FR-083), puis vérifie le résultat avec la commande de validation hors instance (FR-027)."]
  S0 --> S1
  S2["Il déclare les paramètres d'exécution du projet : fournisseurs, modèles et comptes d'IA avec leur attestation de conformité (FR-173, FR-174, FR-177, FR-178) ; barème de prix, budgets d'exécution et d'étape (FR-201, FR-205, FR-085) ; secrets et destinations réseau (FR-057, FR-061) ; démonstration, délégués désignés et environnement de production (FR-096, FR-130, FR-243)."]
  S1 --> S2
  S3["Il approuve l'intégration du changement dans le dépôt d'usine (FR-020, FR-166). Skwad active la nouvelle version ou la refuse en donnant ses motifs (FR-019, FR-021, FR-022). Le concepteur consulte ensuite la définition active, assemblée à partir de ses niveaux (FR-025)."]
  S2 --> S3
  S4["Il surveille les exécutions : chronologie, journaux d'étape, coûts et budgets (FR-192, FR-194, FR-195, FR-198). Il traite les notifications et reprend une exécution suspendue ou en échec (FR-216, FR-049, FR-215)."]
  S3 --> S4
  S5["Il exploite les données d'apprentissage (FR-220, FR-221). Il examine puis intègre une proposition d'amélioration de l'usine (FR-222, FR-224, FR-234) et peut la retirer par un retour arrière (FR-236). Le suivi de GOAL-006 est assuré par FR-239."]
  S4 --> S5
```

### PJ-03 — Instance installée en temps borné, isolée, auditable (Opérateur plateforme)

1. Il installe Skwad en auto-hébergement sur un hôte unique en 60 min au plus (NFR-024, CON-002) et contrôle le point de vérification de santé (NFR-060).
2. Il configure l'authentification par le fournisseur d'identité OIDC de l'organisation ou par des comptes locaux avec second facteur (FR-150, FR-151).
3. Il crée les équipes avec leur dépôt d'usine et les projets avec leurs dépôts GitHub et leurs canaux Slack. Pour chaque projet, il déclare s'il relève d'un domaine réglementé (FR-147, FR-148, FR-267).
4. Il ajoute les utilisateurs aux équipes avec leurs rôles (FR-154, FR-155). Il règle les plafonds d'exécutions et de démonstrations, les budgets d'équipe et les durées de conservation (FR-054, FR-101, FR-203, NFR-012).
5. Il suit l'exploitation : saturation des comptes d'IA (FR-188), métriques (NFR-058) et notifications de suspension (FR-211). Il reprend ou arrête une exécution en saisissant un motif (FR-049, FR-052).
6. Il consulte le journal d'audit filtré et l'exporte (FR-170, FR-171).
7. Il active le signal d'adoption après en avoir vu l'aperçu, puis en consulte l'historique (FR-274, FR-273, FR-280).

```mermaid
flowchart LR
  S0["Il installe Skwad en auto-hébergement sur un hôte unique en 60 min au plus (NFR-024, CON-002) et contrôle le point de vérification de santé (NFR-060)."]
  S1["Il configure l'authentification par le fournisseur d'identité OIDC de l'organisation ou par des comptes locaux avec second facteur (FR-150, FR-151)."]
  S0 --> S1
  S2["Il crée les équipes avec leur dépôt d'usine et les projets avec leurs dépôts GitHub et leurs canaux Slack. Pour chaque projet, il déclare s'il relève d'un domaine réglementé (FR-147, FR-148, FR-267)."]
  S1 --> S2
  S3["Il ajoute les utilisateurs aux équipes avec leurs rôles (FR-154, FR-155). Il règle les plafonds d'exécutions et de démonstrations, les budgets d'équipe et les durées de conservation (FR-054, FR-101, FR-203, NFR-012)."]
  S2 --> S3
  S4["Il suit l'exploitation : saturation des comptes d'IA (FR-188), métriques (NFR-058) et notifications de suspension (FR-211). Il reprend ou arrête une exécution en saisissant un motif (FR-049, FR-052)."]
  S3 --> S4
  S5["Il consulte le journal d'audit filtré et l'exporte (FR-170, FR-171)."]
  S4 --> S5
  S6["Il active le signal d'adoption après en avoir vu l'aperçu, puis en consulte l'historique (FR-274, FR-273, FR-280)."]
  S5 --> S6
```

### PJ-04 — Indicateurs BG-001 à BG-006 disponibles par équipe (Responsable d'équipe)

1. L'opérateur plateforme lui attribue le rôle de responsable d'équipe (FR-154). Ce rôle peut se cumuler avec un autre.
2. Il enregistre au plus tard le 2027-01-25 la référence de délai de son équipe : médiane des 90 jours précédant l'adoption, avec sa méthode et l'événement de fin retenu (FR-240, FR-241). Il peut remplacer cette référence en donnant un motif (FR-242).
3. Il vérifie avec le concepteur d'usine que l'environnement de production est déclaré (FR-243). Cette déclaration permet de dater la mise en production par le déploiement plutôt que par la fusion (FR-244 à FR-246).
4. Il consulte la page Indicateurs de l'équipe (FR-264) : délai médian et écart à la référence, décomposition par phase (FR-247, FR-250) ; provenance des lignes livrées (FR-258) ; taux de validation au premier essai (FR-260) ; budgets et coûts (FR-261 à FR-263). Il ouvre le détail des livraisons qui composent chaque valeur (FR-265).
5. Il exporte les indicateurs et les communique au mainteneur (FR-266, hypothèse BRD A-014). Il consulte aussi le journal d'audit de son équipe (FR-170).

```mermaid
flowchart LR
  S0["L'opérateur plateforme lui attribue le rôle de responsable d'équipe (FR-154). Ce rôle peut se cumuler avec un autre."]
  S1["Il enregistre au plus tard le 2027-01-25 la référence de délai de son équipe : médiane des 90 jours précédant l'adoption, avec sa méthode et l'événement de fin retenu (FR-240, FR-241). Il peut remplacer cette référence en donnant un motif (FR-242)."]
  S0 --> S1
  S2["Il vérifie avec le concepteur d'usine que l'environnement de production est déclaré (FR-243). Cette déclaration permet de dater la mise en production par le déploiement plutôt que par la fusion (FR-244 à FR-246)."]
  S1 --> S2
  S3["Il consulte la page Indicateurs de l'équipe (FR-264) : délai médian et écart à la référence, décomposition par phase (FR-247, FR-250) ; provenance des lignes livrées (FR-258) ; taux de validation au premier essai (FR-260) ; budgets et coûts (FR-261 à FR-263). Il ouvre le détail des livraisons qui composent chaque valeur (FR-265)."]
  S2 --> S3
  S4["Il exporte les indicateurs et les communique au mainteneur (FR-266, hypothèse BRD A-014). Il consulte aussi le journal d'audit de son équipe (FR-170)."]
  S3 --> S4
```

## 4. Releases et MVP

### REL-MVP — MVP

| Critère | Valeur |
|---|---|
| Hypothèse testée | Mesurer, pour chaque équipe pilote, le délai médian entre la soumission d'une intention et sa mise en production, comparé à la référence de l'équipe, afin de confirmer ou réviser la cible de réduction de 50 %. |
| Valeur de bout en bout | De l'intention reçue sur GitHub, Slack ou le web jusqu'à la fusion de la seule révision validée par un humain, sans qu'aucun humain n'écrive le code. |
| Signal | Délai médian intention → mise en production comparé à la référence de chaque équipe pilote (GOAL-001). |
| Confinement | Équipes pilotes ; signal d'adoption désactivé par défaut. |

### REL-1.0 — 1.0

| Critère | Valeur |
|---|---|
| Hypothèse testée | — |
| Valeur de bout en bout | 49 FR SHOULD et 18 NFR SHOULD du BRD, esquissés seulement (DD-002). |
| Signal | — |
| Confinement | — |

### Story map

| Activité | Tâche | Release | Parcours |
|---|---|---|---|
| ACT-01 Socle, administration et définition de l'usine | T-000 EP-000 Socle de la plateforme et moteur d'exécution | REL-MVP | — |
| ACT-01 Socle, administration et définition de l'usine | T-001 EP-001 Administration multi-équipes et audit | REL-MVP | PJ-03 |
| ACT-01 Socle, administration et définition de l'usine | T-002 EP-002 Définition de l'usine sous forme de fichiers | REL-MVP | PJ-02 |
| ACT-01 Socle, administration et définition de l'usine | T-003 EP-003 Processus de référence | REL-MVP | — |
| ACT-02 Réception, clarification et orchestration | T-004 EP-004 Réception et suivi des intentions | REL-MVP | PJ-01 |
| ACT-02 Réception, clarification et orchestration | T-005 EP-005 Isolation des exécutions et secrets | REL-MVP | — |
| ACT-02 Réception, clarification et orchestration | T-006 EP-006 Clarification et dérivation de la spécification | REL-MVP | PJ-01 |
| ACT-02 Réception, clarification et orchestration | T-007 EP-007 Orchestration des exécutions | REL-MVP | PJ-02 |
| ACT-02 Réception, clarification et orchestration | T-008 EP-008 Fournisseurs et environnements d'exécution d'agents | REL-MVP | PJ-02 |
| ACT-03 Validation, livraison et fusion | T-012 EP-012 Validation automatisée et dossier de preuves | REL-MVP | PJ-01 |
| ACT-03 Validation, livraison et fusion | T-013 EP-013 Demande de fusion et démonstration | REL-MVP | PJ-01 |
| ACT-03 Validation, livraison et fusion | T-014 EP-014 Intégration continue de l'équipe et intégrité de la fusion | REL-MVP | — |
| ACT-03 Validation, livraison et fusion | T-015 EP-015 Mode fusion par l'équipe | REL-MVP | — |
| ACT-03 Validation, livraison et fusion | T-016 EP-016 Domaines réglementés et signal d'adoption | REL-MVP | PJ-03 |
| ACT-03 Validation, livraison et fusion | T-017 EP-017 Validation humaine et file des décisions | REL-MVP | PJ-01 |
| ACT-04 Observabilité, coûts et indicateurs | T-009 EP-009 Chronologie et journaux d'étape | REL-MVP | PJ-02 |
| ACT-04 Observabilité, coûts et indicateurs | T-010 EP-010 Coûts et budgets | REL-MVP | PJ-02 |
| ACT-04 Observabilité, coûts et indicateurs | T-011 EP-011 Contrôle des budgets, suspension et reprise | REL-MVP | — |
| ACT-04 Observabilité, coûts et indicateurs | T-018 EP-018 Délai de l'intention à la mise en production | REL-MVP | PJ-04 |
| ACT-04 Observabilité, coûts et indicateurs | T-019 EP-019 Provenance et commits externes | REL-MVP | — |
| ACT-04 Observabilité, coûts et indicateurs | T-020 EP-020 Indicateurs de l'équipe | REL-MVP | PJ-04 |
| ACT-05 Boucle d'apprentissage | T-021 EP-021 Boucle d'apprentissage | REL-MVP | PJ-02 |

### Périmètre

**Inclus**

- 87 FR MUST et 35 NFR MUST du BRD, répartis sur EP-001 à EP-021

**Exclu**

- 4 FR COULD (BRD_FR-010, BRD_FR-041, BRD_FR-055, BRD_FR-126) et éléments WON'T (dont Python et le multi-dépôt) ; les langages supplémentaires sont les premiers candidats (DD-008) — Après la 1.0 — Hors périmètre

## 5. Exigences fonctionnelles

### FR-147 — Must — REL-MVP

Lorsque l'opérateur plateforme crée une équipe en lui donnant un nom unique dans l'instance et en déclarant son dépôt d'usine, Skwad doit enregistrer l'équipe, sans membre ni projet, et lire sa définition de l'usine depuis ce dépôt.

Acteur : Opérateur plateforme · Parcours : PJ-03 · Objectifs : GOAL-005 · Origine : SRC-001

```gherkin
Scénario: AC-212 — il crée l'équipe « Paiements » en déclarant son dépôt d'usine
  Étant donné un opérateur plateforme
  Quand il crée l'équipe « Paiements » en déclarant son dépôt d'usine
  Alors l'équipe apparaît sans membre ni projet, sa définition de l'usine est lue depuis ce dépôt et le journal d'audit contient la création.

Scénario: AC-213 — il tente de créer une équipe par l'API
  Étant donné un utilisateur ayant le seul rôle concepteur d'usine
  Quand il tente de créer une équipe par l'API
  Alors Skwad refuse l'action et aucune équipe n'est créée.
```

### FR-148 — Must — REL-MVP

Lorsque l'opérateur plateforme crée un projet dans une équipe en le rattachant à un ou plusieurs dépôts GitHub et, le cas échéant, à un ou plusieurs canaux Slack, Skwad doit rattacher à ce projet les intentions soumises depuis ces dépôts et ces canaux.

Acteur : Opérateur plateforme · Parcours : PJ-03 · Objectifs : GOAL-005 · Origine : DD-028

```gherkin
Scénario: AC-214 — il crée un projet rattaché à un dépôt GitHub et à un canal Slack
  Étant donné un opérateur plateforme
  Quand il crée un projet rattaché à un dépôt GitHub et à un canal Slack
  Alors les intentions soumises depuis ce dépôt et ce canal sont rattachées à ce projet.

Scénario: AC-215 — l'opérateur plateforme tente de le rattacher au projet B
  Étant donné un dépôt GitHub déjà rattaché au projet A
  Quand l'opérateur plateforme tente de le rattacher au projet B
  Alors Skwad refuse le rattachement en désignant le projet A.
```

### FR-149 — Must — REL-MVP

Lorsque l'opérateur plateforme retire un dépôt ou un canal d'un projet, Skwad doit cesser d'enregistrer des intentions depuis ce dépôt ou ce canal.

Acteur : Opérateur plateforme · Parcours : PJ-03 · Objectifs : GOAL-005 · Origine : DD-028 · Règles : BR-014

```gherkin
Scénario: AC-216 — un porteur d'intention de l'équipe mentionne l'application dans ce canal
  Étant donné un canal Slack retiré d'un projet alors qu'une intention issue de ce canal est en cours
  Quand un porteur d'intention de l'équipe mentionne l'application dans ce canal
  Alors aucune intention n'est enregistrée et l'intention en cours poursuit son traitement.
```

### FR-150 — Must — REL-MVP

Skwad doit exiger, pour tout accès à l'interface web, une authentification par le fournisseur d'identité OIDC de l'organisation ou par un compte local avec second facteur.

Acteur : — · Parcours : — · Objectifs : GOAL-005 · Origine : DD-028

```gherkin
Scénario: AC-217 — elle ouvre l'adresse de la page d'une intention
  Étant donné une personne non authentifiée
  Quand elle ouvre l'adresse de la page d'une intention
  Alors Skwad affiche la page de connexion sans aucune donnée de l'intention.

Scénario: AC-218 — son titulaire saisit le bon mot de passe sans fournir de second facteur valide
  Étant donné un compte local dont le second facteur est enrôlé
  Quand son titulaire saisit le bon mot de passe sans fournir de second facteur valide
  Alors Skwad refuse la connexion.
```

### FR-151 — Must — REL-MVP

Skwad doit permettre à l'opérateur plateforme de créer un compte local nominatif, dont le titulaire doit enrôler un second facteur à sa première connexion avant toute autre action.

Acteur : Opérateur plateforme · Parcours : PJ-03 · Objectifs : GOAL-005 · Origine : SRC-001

```gherkin
Scénario: AC-219 — son titulaire se connecte pour la première fois
  Étant donné un compte local créé par l'opérateur plateforme
  Quand son titulaire se connecte pour la première fois
  Alors Skwad exige l'enrôlement d'un second facteur avant d'afficher toute autre page.
```

### FR-152 — Must — REL-MVP

Lorsqu'une personne s'authentifie pour la première fois par le fournisseur d'identité OIDC de l'organisation, Skwad doit lui créer un compte sans appartenance à aucune équipe.

Acteur : — · Parcours : — · Objectifs : GOAL-005 · Origine : DD-028

```gherkin
Scénario: AC-220 — elle se connecte pour la première fois
  Étant donné une personne inconnue de Skwad authentifiée par le fournisseur OIDC de l'organisation
  Quand elle se connecte pour la première fois
  Alors son compte est créé sans équipe, elle ne voit aucun projet et l'opérateur plateforme la voit dans la liste des utilisateurs sans équipe.
```

### FR-153 — Must — REL-MVP

Lorsque l'opérateur plateforme désactive un compte, Skwad doit fermer ses sessions, révoquer ses jetons d'API et traiter ses comptes externes associés comme non associés, en conservant l'attribution de ses actions passées.

Acteur : Opérateur plateforme · Parcours : PJ-03 · Objectifs : GOAL-005 · Origine : DD-028 · Règles : BR-010

```gherkin
Scénario: AC-221 — il mentionne l'application dans un canal lié à un projet de son équipe
  Étant donné un porteur d'intention dont le compte vient d'être désactivé et dont le compte Slack était associé
  Quand il mentionne l'application dans un canal lié à un projet de son équipe
  Alors aucune intention n'est enregistrée, le motif du refus est publié dans le fil et le journal d'audit contient le refus.

Scénario: AC-222 — une requête de l'API est émise avec l'un de ses jetons
  Étant donné un utilisateur dont le compte vient d'être désactivé
  Quand une requête de l'API est émise avec l'un de ses jetons
  Alors Skwad la refuse.
```

### FR-154 — Must — REL-MVP

Skwad doit permettre à l'opérateur plateforme d'ajouter un utilisateur à une ou plusieurs équipes en lui attribuant dans chacune un ou plusieurs rôles parmi concepteur d'usine, porteur d'intention, responsable d'équipe et observateur.

Acteur : Opérateur plateforme · Parcours : PJ-03 · Objectifs : GOAL-005 · Origine : DD-028 · Règles : BR-010

```gherkin
Scénario: AC-223 — il ouvre le formulaire d'intention
  Étant donné un utilisateur ayant le rôle porteur d'intention dans l'équipe A et le rôle observateur dans l'équipe B
  Quand il ouvre le formulaire d'intention
  Alors seuls les projets de l'équipe A lui sont proposés et il peut consulter les intentions des deux équipes.

Scénario: AC-224 — il envoie le formulaire d'intention pour un projet de cette équipe
  Étant donné un utilisateur dont l'opérateur plateforme vient de retirer le rôle porteur d'intention dans une équipe
  Quand il envoie le formulaire d'intention pour un projet de cette équipe
  Alors Skwad refuse la requête et le journal d'audit contient le retrait du rôle et le refus.
```

### FR-155 — Must — REL-MVP

Skwad doit conférer le rôle opérateur plateforme au niveau de l'instance, ce rôle valant pour toutes ses équipes, et refuser le retrait ou la désactivation du dernier opérateur plateforme actif.

Acteur : Opérateur plateforme · Parcours : PJ-03 · Objectifs : GOAL-005 · Origine : DD-028

```gherkin
Scénario: AC-225 — cet opérateur tente de retirer son propre rôle
  Étant donné une instance comptant un seul opérateur plateforme actif
  Quand cet opérateur tente de retirer son propre rôle
  Alors Skwad refuse l'action.

Scénario: AC-226 — il arrête avec un motif une exécution en cours d'une équipe quelconque
  Étant donné un opérateur plateforme membre d'aucune équipe
  Quand il arrête avec un motif une exécution en cours d'une équipe quelconque
  Alors l'exécution passe au statut « arrêtée » et l'arrêt lui est attribué au journal d'audit.
```

### FR-156 — Must — REL-MVP

Skwad doit n'autoriser une action, demandée depuis l'interface web, l'API ou un canal, que si son auteur détient dans l'équipe concernée un rôle qui la permet selon la matrice des rôles, et refuser toute autre action.

Acteur : — · Parcours : — · Objectifs : GOAL-005 · Origine : DD-028 · Règles : BR-010

```gherkin
Scénario: AC-227 — il tente d'arrêter une exécution de cette équipe
  Étant donné un utilisateur ayant le rôle observateur dans une équipe
  Quand il tente d'arrêter une exécution de cette équipe
  Alors Skwad refuse l'action.

Scénario: AC-228 — il tente d'enregistrer la référence de délai de cette équipe
  Étant donné un utilisateur ayant le rôle porteur d'intention dans une équipe
  Quand il tente d'enregistrer la référence de délai de cette équipe
  Alors Skwad refuse l'action, réservée au responsable d'équipe.

Scénario: AC-229 — il demande par l'API la reprise d'une exécution en échec de cette équipe
  Étant donné un utilisateur ayant le seul rôle porteur d'intention dans une équipe
  Quand il demande par l'API la reprise d'une exécution en échec de cette équipe
  Alors Skwad refuse la demande comme elle le ferait depuis l'interface web.

Scénario: AC-249 — l'opérateur plateforme consulte le journal d'audit
  Étant donné un observateur dont la demande d'arrêt d'une exécution vient d'être refusée
  Quand l'opérateur plateforme consulte le journal d'audit
  Alors une entrée attribuée à cet observateur indique l'exécution, l'action « arrêt » et le résultat « refusée ».
```

### FR-157 — Must — REL-MVP

Si un utilisateur demande une donnée d'une équipe dont il n'est pas membre et qu'il n'est pas opérateur plateforme, alors Skwad doit refuser la demande par une réponse identique à celle d'un objet inexistant.

Acteur : — · Parcours : — · Objectifs : GOAL-005 · Origine : SRC-001

```gherkin
Scénario: AC-230 — il demande par l'API une intention existante de l'équipe B puis un identifiant d
  Étant donné un membre de l'équipe A qui n'est pas opérateur plateforme
  Quand il demande par l'API une intention existante de l'équipe B puis un identifiant d'intention inexistant
  Alors Skwad renvoie la même réponse aux deux demandes.
```

### FR-158 — Must — REL-MVP

Skwad doit permettre à chaque utilisateur de créer des jetons d'API personnels, à durée de validité limitée et révocables, qui portent exactement ses droits au moment de chaque requête.

Acteur : — · Parcours : — · Objectifs : GOAL-005 · Origine : DD-028

```gherkin
Scénario: AC-231 — son rôle concepteur d'usine lui est retiré puis que le jeton est utilisé pour re
  Étant donné un jeton d'API créé par un concepteur d'usine
  Quand son rôle concepteur d'usine lui est retiré puis que le jeton est utilisé pour reprendre une exécution
  Alors Skwad refuse la requête.

Scénario: AC-232 — une requête est émise avec ce jeton
  Étant donné un jeton d'API révoqué par son titulaire
  Quand une requête est émise avec ce jeton
  Alors Skwad la refuse et le journal d'audit contient la révocation sans la valeur du jeton.
```

### FR-159 — Must — REL-MVP

Lorsqu'un utilisateur authentifié demande d'associer son compte GitHub, Skwad doit exiger la preuve de possession de ce compte par une autorisation OAuth GitHub et enregistrer l'identifiant stable du compte.

Acteur : — · Parcours : — · Objectifs : GOAL-005 · Origine : DD-028 · Règles : BR-010

```gherkin
Scénario: AC-233 — il accorde l'autorisation OAuth GitHub demandée par Skwad
  Étant donné un utilisateur authentifié
  Quand il accorde l'autorisation OAuth GitHub demandée par Skwad
  Alors la page « Comptes associés » affiche son compte GitHub et le journal d'audit contient l'association.

Scénario: AC-234 — il refuse ou abandonne l'autorisation OAuth GitHub
  Étant donné un utilisateur authentifié
  Quand il refuse ou abandonne l'autorisation OAuth GitHub
  Alors aucun compte GitHub ne lui est associé.
```

### FR-160 — Must — REL-MVP

Lorsqu'un utilisateur authentifié demande d'associer son compte Slack d'un espace de travail, Skwad doit exiger la preuve de possession de ce compte par une autorisation OAuth Slack et enregistrer l'identifiant de l'espace de travail et l'identifiant du compte.

Acteur : — · Parcours : — · Objectifs : GOAL-005 · Origine : DD-028 · Règles : BR-010

```gherkin
Scénario: AC-235 — il mentionne l'application dans un canal lié à un projet de son équipe dans chac
  Étant donné un porteur d'intention ayant associé ses comptes Slack de deux espaces de travail
  Quand il mentionne l'application dans un canal lié à un projet de son équipe dans chacun de ces espaces
  Alors les deux intentions lui sont attribuées.
```

### FR-161 — Must — REL-MVP

Lorsqu'un compte GitHub est associé ou associé de nouveau à un utilisateur, Skwad doit enregistrer comme identité Git de cet utilisateur les adresses vérifiées de ce compte et son adresse de non-réponse GitHub.

Acteur : — · Parcours : — · Objectifs : GOAL-005, GOAL-006 · Origine : DD-028 · Règles : BR-008, BR-010

```gherkin
Scénario: AC-236 — son titulaire l'associe à son utilisateur Skwad
  Étant donné un compte GitHub portant deux adresses vérifiées et une adresse non vérifiée
  Quand son titulaire l'associe à son utilisateur Skwad
  Alors l'identité Git affichée contient les deux adresses vérifiées et l'adresse de non-réponse GitHub, mais pas l'adresse non vérifiée.
```

### FR-162 — Must — REL-MVP

Si un compte GitHub, un compte Slack ou une adresse de l'identité Git est déjà associé à un autre utilisateur ou réservé à l'usine, alors Skwad doit refuser de l'associer et conserver l'association existante.

Acteur : — · Parcours : — · Objectifs : GOAL-005 · Origine : SRC-001 · Règles : BR-010

```gherkin
Scénario: AC-237 — l'utilisateur A prouve la possession de ce même compte pour l'associer
  Étant donné un compte GitHub associé à l'utilisateur B
  Quand l'utilisateur A prouve la possession de ce même compte pour l'associer
  Alors Skwad refuse l'association, l'association de B est inchangée et le journal d'audit contient le refus.

Scénario: AC-238 — un utilisateur associe un compte GitHub dont cette adresse est vérifiée
  Étant donné l'adresse de commit réservée à l'usine
  Quand un utilisateur associe un compte GitHub dont cette adresse est vérifiée
  Alors l'adresse n'est pas ajoutée à son identité Git et les opérateurs plateforme sont alertés.
```

### FR-163 — Must — REL-MVP

Skwad doit permettre à un utilisateur de dissocier ses propres comptes externes, et à l'opérateur plateforme de dissocier ceux de tout utilisateur, sans jamais permettre à l'opérateur d'associer un compte externe à la place de son titulaire.

Acteur : Opérateur plateforme · Parcours : PJ-03 · Objectifs : GOAL-005 · Origine : SRC-001 · Règles : BR-010

```gherkin
Scénario: AC-239 — ce compte applique le libellé de déclenchement à une issue d'un dépôt rattaché
  Étant donné un porteur d'intention qui vient de dissocier son compte GitHub
  Quand ce compte applique le libellé de déclenchement à une issue d'un dépôt rattaché
  Alors aucune intention n'est enregistrée et le motif du refus est publié dans l'issue.
```

### FR-164 — Must — REL-MVP

Lorsque Skwad reçoit un événement GitHub ou Slack dont la signature est vérifiée, Skwad doit en déterminer l'auteur en recherchant l'utilisateur actif associé à l'identifiant stable du compte émetteur, à l'exclusion de tout rapprochement par nom affiché, identifiant de connexion ou adresse.

Acteur : — · Parcours : — · Objectifs : GOAL-001, GOAL-005 · Origine : DD-028 · Règles : BR-004, BR-010

```gherkin
Scénario: AC-240 — il mentionne l'application dans un canal lié à un projet de l'équipe
  Étant donné un porteur d'intention de l'équipe dont le compte Slack est associé
  Quand il mentionne l'application dans un canal lié à un projet de l'équipe
  Alors l'intention est enregistrée et sa page le désigne comme porteur.

Scénario: AC-241 — ce compte applique le libellé de déclenchement à une issue d'un dépôt rattaché
  Étant donné un compte GitHub non associé dont l'identifiant de connexion est identique au nom d'un porteur d'intention de l'équipe
  Quand ce compte applique le libellé de déclenchement à une issue d'un dépôt rattaché
  Alors aucune intention n'est enregistrée.

Scénario: AC-242 — un porteur d'intention de l'équipe dont le compte GitHub est associé lui appliqu
  Étant donné une issue créée par un compte GitHub non associé
  Quand un porteur d'intention de l'équipe dont le compte GitHub est associé lui applique le libellé de déclenchement
  Alors l'intention est enregistrée et ce porteur en est l'auteur.
```

### FR-165 — Must — REL-MVP

Si l'auteur d'un événement GitHub ou Slack n'est associé à aucun utilisateur actif, alors Skwad doit le traiter comme un auteur non habilité et inscrire l'événement au journal d'audit avec l'identifiant de son compte externe.

Acteur : — · Parcours : — · Objectifs : GOAL-001, GOAL-005 · Origine : DD-028 · Règles : BR-004, BR-010

```gherkin
Scénario: AC-243 — il mentionne l'application dans un canal lié à un projet
  Étant donné un compte Slack non associé
  Quand il mentionne l'application dans un canal lié à un projet
  Alors aucune intention n'est enregistrée, le motif publié dans le fil invite à associer son compte et le journal d'audit contient l'événement avec les identifiants de l'espace de travail et du compte Slack.

Scénario: AC-244 — un compte Slack non associé répond dans le fil
  Étant donné une intention Slack à l'état « clarification demandée »
  Quand un compte Slack non associé répond dans le fil
  Alors la réponse est consignée dans l'historique et l'intention reste à l'état « clarification demandée » sans nouvelle vérification.
```

### FR-166 — Must — REL-MVP

Lorsqu'un changement est intégré à la branche déclarée du dépôt d'usine, Skwad doit établir son approbation par un concepteur d'usine à partir des comptes GitHub qui l'ont intégré ou approuvé, résolus selon FR-164, sans jamais tenir l'identité Git d'un commit pour une approbation.

Acteur : — · Parcours : — · Objectifs : GOAL-006 · Origine : DD-028 · Règles : BR-008, BR-004

```gherkin
Scénario: AC-245 — le porteur la fusionne
  Étant donné une demande de fusion du dépôt d'usine ouverte par un porteur d'intention et approuvée sur sa dernière révision par un concepteur d'usine de l'équipe
  Quand le porteur la fusionne
  Alors Skwad active la nouvelle version.

Scénario: AC-246 — il pousse directement sur la branche déclarée du dépôt d'usine un commit dont l'
  Étant donné un porteur d'intention sans rôle concepteur d'usine
  Quand il pousse directement sur la branche déclarée du dépôt d'usine un commit dont l'adresse d'auteur appartient à l'identité Git d'un concepteur d'usine
  Alors la version active reste inchangée et le journal d'audit contient le refus attribué à l'usine.
```

### FR-167 — Must — REL-MVP

Lorsque Skwad active ou refuse une version de la définition de l'usine, Skwad doit attribuer, dans l'entrée d'audit correspondante, chaque commit intégré à l'utilisateur dont l'identité Git contient l'adresse d'auteur de ce commit, ou le marquer « auteur non associé ».

Acteur : — · Parcours : — · Objectifs : GOAL-006 · Origine : SRC-001 · Règles : BR-008, BR-010

```gherkin
Scénario: AC-247 — Skwad active la version
  Étant donné une intégration au dépôt d'usine comprenant un commit dont l'adresse d'auteur appartient à l'identité Git d'un concepteur d'usine et un commit d'adresse inconnue
  Quand Skwad active la version
  Alors l'entrée d'audit attribue le premier commit à ce concepteur et marque le second « auteur non associé ».
```

### FR-168 — Must — REL-MVP

Lorsqu'un utilisateur effectue ou tente une action depuis l'interface web, l'API ou un canal, Skwad doit enregistrer au journal d'audit une entrée indiquant l'auteur, l'horodatage, l'équipe, le projet, l'objet, l'action, le résultat (réussie ou refusée) et, le cas échéant, le motif.

Acteur : — · Parcours : — · Objectifs : GOAL-002, GOAL-005 · Origine : DD-028 · Règles : BR-010

```gherkin
Scénario: AC-248 — il attribue le rôle concepteur d'usine à un utilisateur
  Étant donné un opérateur plateforme
  Quand il attribue le rôle concepteur d'usine à un utilisateur
  Alors le journal d'audit contient une entrée indiquant l'opérateur, l'horodatage, l'équipe, l'utilisateur, le rôle attribué et le résultat « réussie ».

Scénario: AC-250 — l'opérateur plateforme consulte le journal d'audit
  Étant donné trois tentatives de connexion échouées sur un compte local
  Quand l'opérateur plateforme consulte le journal d'audit
  Alors il y trouve trois entrées de connexion refusée pour ce compte, sans le mot de passe saisi.
```

### FR-169 — Must — REL-MVP

Lorsque l'usine prend une décision automatique, Skwad doit enregistrer au journal d'audit une entrée attribuée à l'usine indiquant l'horodatage, l'équipe, le projet, l'objet, la règle appliquée et le résultat.

Acteur : — · Parcours : — · Objectifs : GOAL-002, GOAL-005 · Origine : SRC-001 · Règles : BR-010

```gherkin
Scénario: AC-251 — l'opérateur plateforme consulte le journal d'audit
  Étant donné une livraison rejetée automatiquement par l'usine pour un fichier hors du périmètre d'écriture
  Quand l'opérateur plateforme consulte le journal d'audit
  Alors une entrée attribuée à l'usine indique la livraison, la règle appliquée et le résultat.

Scénario: AC-252 — l'opérateur plateforme consulte le journal d'audit
  Étant donné un accès d'un agent producteur à un scénario de validation refusé par l'usine
  Quand l'opérateur plateforme consulte le journal d'audit
  Alors une entrée attribuée à l'usine indique l'agent, le scénario et le refus.
```

### FR-170 — Must — REL-MVP

Skwad doit permettre à l'opérateur plateforme de consulter le journal d'audit filtré par période, équipe, projet, auteur, type d'action, objet (intention, exécution, version de la définition, utilisateur) et résultat.

Acteur : Opérateur plateforme · Parcours : PJ-03 · Objectifs : GOAL-002, GOAL-005 · Origine : DD-028

```gherkin
Scénario: AC-253 — l'opérateur plateforme le filtre sur une exécution
  Étant donné un journal d'audit contenant des entrées de plusieurs exécutions
  Quand l'opérateur plateforme le filtre sur une exécution
  Alors seules les entrées de cette exécution s'affichent, dans l'ordre chronologique.

Scénario: AC-254 — chacun ouvre le journal d'audit
  Étant donné un responsable de l'équipe A et un observateur de l'équipe A
  Quand chacun ouvre le journal d'audit
  Alors le responsable ne voit que les entrées de l'équipe A et l'accès de l'observateur est refusé.
```

### FR-171 — Must — REL-MVP

Lorsque l'opérateur plateforme demande l'export du journal d'audit, Skwad doit produire un fichier au format JSON Lines contenant toutes les entrées qui satisfont les filtres de FR-170.

Acteur : Opérateur plateforme · Parcours : PJ-03 · Objectifs : GOAL-002, GOAL-005 · Origine : DD-028

```gherkin
Scénario: AC-255 — l'opérateur plateforme exporte le journal d'audit
  Étant donné une exécution arrêtée par un utilisateur
  Quand l'opérateur plateforme exporte le journal d'audit
  Alors l'export contient l'auteur, l'horodatage, l'exécution concernée et le motif de l'arrêt.

Scénario: AC-256 — l'opérateur plateforme l'exporte
  Étant donné un journal d'audit contenant la création d'un secret
  Quand l'opérateur plateforme l'exporte
  Alors chaque ligne du fichier est un objet JSON valide, aucune ligne ne contient la valeur du secret et le journal d'audit contient l'export.
```

### FR-014 — Must — REL-MVP

Skwad doit lire la définition de l'usine d'une équipe depuis un ou plusieurs fichiers texte situés dans un dépôt Git déclaré pour cette équipe, le dépôt d'usine.

Acteur : Concepteur d'usine · Parcours : PJ-02 · Objectifs : GOAL-003, GOAL-006 · Origine : SRC-001 · Règles : BR-008

```gherkin
Scénario: AC-018 — un concepteur d'usine intègre un changement qui ajoute un fichier de processus v
  Étant donné une équipe dont le dépôt d'usine est déclaré
  Quand un concepteur d'usine intègre un changement qui ajoute un fichier de processus valide
  Alors Skwad active une nouvelle version identifiée par la révision Git intégrée et le processus apparaît dans la configuration de l'équipe.

Scénario: AC-019 — Skwad active chacun d'eux
  Étant donné deux dépôts d'usine décrivant la même définition, l'un dans un seul fichier et l'autre réparti sur plusieurs fichiers
  Quand Skwad active chacun d'eux
  Alors la définition affichée est identique pour les deux.
```

### FR-015 — Must — REL-MVP

Skwad doit assembler la définition applicable à un projet par niveaux successifs : valeurs fournies par Skwad, dont les processus de référence, puis niveau de l'équipe, puis niveau du projet ; un élément déclaré à un niveau plus précis remplace l'élément de même nom du niveau précédent.

Acteur : Concepteur d'usine · Parcours : PJ-02 · Objectifs : GOAL-003, GOAL-006 · Origine : SRC-001

```gherkin
Scénario: AC-020 — un porteur soumet une intention pour un projet de l'équipe
  Étant donné un dépôt d'usine qui ne déclare aucun processus
  Quand un porteur soumet une intention pour un projet de l'équipe
  Alors l'exécution utilise le processus de référence fourni par Skwad.

Scénario: AC-021 — le concepteur consulte la configuration des projets A et B
  Étant donné un délai d'attente de l'intégration continue de 30 min au niveau de l'équipe et de 45 min au niveau du projet A
  Quand le concepteur consulte la configuration des projets A et B
  Alors le projet A affiche 45 min avec le niveau projet comme origine et le projet B affiche 30 min avec le niveau équipe comme origine.
```

### FR-016 — Must — REL-MVP

Skwad doit permettre de déclarer dans un fichier de processus un graphe d'étapes typées (étape agent, commande déterministe, décision humaine), des transitions conditionnelles et des boucles dont le nombre maximal d'itérations est obligatoire.

Acteur : Concepteur d'usine · Parcours : PJ-02 · Objectifs : GOAL-003 · Origine : SRC-001

```gherkin
Scénario: AC-022 — la définition est activée
  Étant donné un fichier de processus déclarant une étape agent, une commande déterministe, une décision humaine, une transition conditionnelle et une boucle bornée à 3 itérations
  Quand la définition est activée
  Alors la vue du processus affiche le type de chaque étape, la condition de la transition et la borne de 3 itérations.
```

### FR-017 — Must — REL-MVP

Skwad doit permettre de déclarer les instructions d'une étape agent dans un fichier texte distinct, référencé par l'étape et réutilisable par plusieurs processus.

Acteur : Concepteur d'usine · Parcours : PJ-02 · Objectifs : GOAL-003, GOAL-006 · Origine : SRC-001

```gherkin
Scénario: AC-023 — un concepteur d'usine intègre une modification de ce fichier
  Étant donné un fichier d'instructions référencé par deux processus
  Quand un concepteur d'usine intègre une modification de ce fichier
  Alors les exécutions démarrées ensuite par l'un ou l'autre processus utilisent les nouvelles instructions.
```

### FR-018 — Must — REL-MVP

Skwad doit permettre d'affecter à chaque étape agent un fournisseur, un modèle et un niveau d'effort de raisonnement parmi ceux configurés pour l'équipe, en désignant les clés d'accès uniquement par leur nom.

Acteur : Concepteur d'usine · Parcours : PJ-02 · Objectifs : GOAL-004 · Origine : SRC-001

```gherkin
Scénario: AC-024 — une exécution atteint cette étape
  Étant donné une étape agent affectée à un modèle d'un fournisseur configuré pour l'équipe
  Quand une exécution atteint cette étape
  Alors l'étape utilise ce modèle avec l'effort de raisonnement déclaré et la page de l'exécution affiche le fournisseur, le modèle et l'effort.
```

### FR-019 — Must — REL-MVP

Lorsqu'un changement est intégré à la branche déclarée du dépôt d'usine, Skwad doit valider la définition qui en résulte puis l'activer comme nouvelle version, identifiée par la révision Git.

Acteur : — · Parcours : — · Objectifs : GOAL-006 · Origine : SRC-001 · Règles : BR-008

```gherkin
Scénario: AC-025 — un concepteur d'usine intègre une révision qui annule R2
  Étant donné une version active issue de la révision R2
  Quand un concepteur d'usine intègre une révision qui annule R2
  Alors Skwad active une nouvelle version dont le contenu est identique à la version précédant R2.
```

### FR-020 — Must — REL-MVP

Si un changement intégré au dépôt d'usine n'a pas été approuvé par un utilisateur ayant le rôle concepteur d'usine dans l'équipe, alors Skwad doit refuser d'activer la version qui en résulte et conserver la version active.

Acteur : — · Parcours : — · Objectifs : GOAL-006 · Origine : SRC-001 · Règles : BR-008, BR-004

```gherkin
Scénario: AC-026 — Skwad détecte l'intégration
  Étant donné un changement du dépôt d'usine intégré par un utilisateur ayant le seul rôle porteur d'intention
  Quand Skwad détecte l'intégration
  Alors la version active reste inchangée, les concepteurs d'usine de l'équipe sont notifiés et le journal d'audit contient le refus.
```

### FR-021 — Must — REL-MVP

Si la définition de l'usine est invalide (fichier illisible, champ inconnu ou manquant, référence à un élément inexistant, boucle sans borne, modèle indisponible, skill sans nom ou sans description), alors Skwad doit refuser de l'activer, conserver la version active et indiquer pour chaque erreur le fichier, l'emplacement dans le fichier et le motif.

Acteur : Concepteur d'usine · Parcours : PJ-02 · Objectifs : GOAL-003, GOAL-004 · Origine : DD-015

```gherkin
Scénario: AC-027 — le changement est intégré
  Étant donné un fichier de processus dont une boucle n'a pas de borne d'itérations
  Quand le changement est intégré
  Alors Skwad refuse l'activation, la version active reste inchangée et le message désigne le fichier, la ligne de la boucle et le motif.

Scénario: AC-028 — le changement est intégré
  Étant donné un fichier de processus dont une étape agent référence un fichier d'instructions inexistant
  Quand le changement est intégré
  Alors Skwad refuse l'activation et désigne l'étape et la référence en cause.

Scénario: AC-039 — le changement est intégré
  Étant donné une étape agent qui référence une skill absente du dépôt d'usine et une skill dont le fichier `SKILL.md` n'a pas de description
  Quand le changement est intégré
  Alors Skwad refuse l'activation et désigne les deux erreurs avec leur fichier et leur motif.
```

### FR-022 — Must — REL-MVP

Si une définition retire un quality gate obligatoire ou fixe un seuil moins exigeant que les profils de qualité (NFR-007, NFR-008), alors Skwad doit refuser de l'activer en désignant le gate ou le seuil en cause.

Acteur : — · Parcours : — · Objectifs : GOAL-003 · Origine : SRC-001 · Règles : BR-005

```gherkin
Scénario: AC-029 — le changement est intégré
  Étant donné une définition qui fixe le score de mutation du cœur .NET à 90 %
  Quand le changement est intégré
  Alors Skwad refuse l'activation et désigne le seuil et la valeur minimale de 100 % (NFR-007).
```

### FR-023 — Must — REL-MVP

Si un fichier de la définition renseigne une valeur littérale dans un champ réservé à une clé d'accès ou à un secret, alors Skwad doit refuser d'activer la définition sans reproduire la valeur dans le message d'erreur.

Acteur : — · Parcours : — · Objectifs : GOAL-004 · Origine : SRC-001

```gherkin
Scénario: AC-030 — le changement est intégré
  Étant donné un fichier qui renseigne une valeur littérale dans le champ de clé d'accès d'un fournisseur
  Quand le changement est intégré
  Alors Skwad refuse l'activation et le message d'erreur désigne le fichier et le champ sans contenir la valeur.
```

### FR-024 — Must — REL-MVP

Lorsqu'une exécution démarre, l'usine doit figer pour toute sa durée la version active de la définition, à l'exception des budgets et du barème de prix lus dans la version active à chaque contrôle (FR-207), et afficher la révision Git correspondante sur la page de l'exécution.

Acteur : — · Parcours : — · Objectifs : GOAL-006 · Origine : DD-029

```gherkin
Scénario: AC-031 — une version issue de la révision R2, qui ne modifie ni les budgets ni le barème,
  Étant donné une exécution démarrée avec la version issue de la révision R1
  Quand une version issue de la révision R2, qui ne modifie ni les budgets ni le barème, est activée pendant l'exécution
  Alors l'exécution termine avec R1 et sa page affiche R1.
```

### FR-025 — Must — REL-MVP

Skwad doit afficher, pour chaque projet, la définition active après assemblage des niveaux, en indiquant pour chaque élément le niveau et le fichier dont il provient.

Acteur : Porteur d'intention · Parcours : PJ-01 · Objectifs : GOAL-003 · Origine : DD-015

```gherkin
Scénario: AC-032 — il consulte la configuration d'un projet
  Étant donné un membre de l'équipe ayant le rôle porteur d'intention
  Quand il consulte la configuration d'un projet
  Alors Skwad affiche la définition active sans proposer de la modifier.
```

### FR-026 — Must — REL-MVP

Lorsque l'usine produit une proposition d'amélioration, Skwad doit la soumettre sous forme de demande de fusion dans le dépôt d'usine, accompagnée de sa justification.

Acteur : Concepteur d'usine · Parcours : PJ-02 · Objectifs : GOAL-006 · Origine : SRC-001 · Règles : BR-008

```gherkin
Scénario: AC-033 — elle est soumise
  Étant donné une proposition d'amélioration produite par l'usine
  Quand elle est soumise
  Alors une demande de fusion existe dans le dépôt d'usine avec sa justification, et la version active reste inchangée tant qu'un concepteur d'usine ne l'a pas intégrée.
```

### FR-027 — Must — REL-MVP

Skwad doit fournir une commande de validation, exécutable hors de l'instance sur une copie locale ou dans l'intégration continue du dépôt d'usine, qui produit le même résultat que la validation de FR-021 et FR-022, en mode hors ligne ou connecté à une instance.

Acteur : Concepteur d'usine · Parcours : PJ-02 · Objectifs : GOAL-003 · Origine : SRC-001

```gherkin
Scénario: AC-034 — le concepteur exécute la commande de validation
  Étant donné une copie locale d'un dépôt d'usine contenant une boucle sans borne
  Quand le concepteur exécute la commande de validation
  Alors la commande signale la même erreur que celle d'AC-027 et se termine en échec.

Scénario: AC-112 — le concepteur exécute la commande de validation en mode connecté
  Étant donné une copie locale d'un dépôt d'usine dont une étape référence un secret « cle-registre » absent de l'équipe
  Quand le concepteur exécute la commande de validation en mode connecté
  Alors la commande signale le secret manquant et se termine en échec ; en mode hors ligne, elle ne signale pas cette erreur.
```

### FR-028 — Must — REL-MVP

Skwad doit publier la documentation de chaque type de fichier et de chaque champ de la définition de l'usine, avec un exemple complet par type de fichier.

Acteur : Concepteur d'usine · Parcours : PJ-02 · Objectifs : GOAL-005 · Origine : SRC-001

```gherkin
Scénario: AC-035 — on compare sa documentation à son schéma de définition
  Étant donné une version publiée de Skwad
  Quand on compare sa documentation à son schéma de définition
  Alors chaque type de fichier et chaque champ du schéma sont documentés, et chaque exemple complet est activé sans erreur.
```

### FR-029 — Must — REL-MVP

L'usine doit ne donner à aucun environnement d'exécution d'agent l'accès au dépôt d'usine ; seuls les instructions, skills et paramètres de l'étape en cours lui sont transmis.

Acteur : — · Parcours : — · Objectifs : GOAL-003 · Origine : SRC-001 · Règles : BR-003, BR-006

```gherkin
Scénario: AC-036 — l'agent tente de lire ou de cloner le dépôt d'usine depuis son environnement d'e
  Étant donné une étape agent en cours
  Quand l'agent tente de lire ou de cloner le dépôt d'usine depuis son environnement d'exécution
  Alors l'accès est refusé et l'environnement ne contient aucun fichier du dépôt d'usine autre que les instructions de l'étape en cours.

Scénario: AC-038 — l'agent producteur de la même exécution s'exécute
  Étant donné une skill attachée uniquement à l'étape de l'agent juge
  Quand l'agent producteur de la même exécution s'exécute
  Alors son environnement ne contient pas cette skill.
```

### FR-030 — Must — REL-MVP

Skwad doit permettre de déclarer dans le dépôt d'usine des skills, chacune étant un répertoire contenant un fichier `SKILL.md` (nom, description, instructions) et ses ressources, puis de les attacher à une ou plusieurs étapes agent.

Acteur : Concepteur d'usine · Parcours : PJ-02 · Objectifs : GOAL-003, GOAL-006 · Origine : SRC-001

```gherkin
Scénario: AC-037 — une exécution atteint cette étape
  Étant donné une skill déclarée au niveau de l'équipe et attachée à l'étape « implémentation » d'un processus
  Quand une exécution atteint cette étape
  Alors l'agent dispose de la skill et la page de l'exécution liste la skill et la révision du dépôt d'usine dont elle provient.
```

### FR-081 — Must — REL-MVP

Skwad doit permettre de déclarer, pour chaque étape agent, son rôle (production ou jugement) et son profil d'outils (lecture seule, ou lecture-écriture dans le périmètre d'écriture du projet).

Acteur : Concepteur d'usine · Parcours : PJ-02 · Objectifs : GOAL-003 · Origine : SRC-001 · Règles : BR-012

```gherkin
Scénario: AC-113 — l'agent tente de modifier un fichier du dépôt du projet
  Étant donné une étape de production déclarée en lecture seule
  Quand l'agent tente de modifier un fichier du dépôt du projet
  Alors la modification est refusée et consignée dans le journal de l'exécution.

Scénario: AC-114 — le changement est intégré
  Étant donné une définition qui attribue le profil lecture-écriture à une étape de jugement
  Quand le changement est intégré
  Alors Skwad refuse l'activation et désigne l'étape et le profil en cause.
```

### FR-082 — Must — REL-MVP

Skwad doit permettre de déclarer, pour chaque étape, la structure de son résultat (issue et champs nommés), que les conditions des transitions et les instructions des étapes suivantes peuvent utiliser.

Acteur : Concepteur d'usine · Parcours : PJ-02 · Objectifs : GOAL-003 · Origine : SRC-001 · Règles : BR-009

```gherkin
Scénario: AC-115 — la revue renvoie ce verdict
  Étant donné une étape de revue dont le résultat déclare un champ « verdict » et une transition vers l'étape de correction lorsque ce champ vaut « changements demandés »
  Quand la revue renvoie ce verdict
  Alors l'exécution passe à l'étape de correction.

Scénario: AC-116 — l'agent termine sans fournir ce champ
  Étant donné une étape dont le résultat déclaré exige un champ « verdict »
  Quand l'agent termine sans fournir ce champ
  Alors l'étape est en échec et aucune transition de succès n'est empruntée.
```

### FR-083 — Must — REL-MVP

Skwad doit permettre de déclarer des règles d'affectation des modèles s'appliquant à toutes les étapes agent, à un type d'étape, à un groupe d'étapes nommé ou à une étape, la règle la plus spécifique l'emportant sur les autres.

Acteur : Concepteur d'usine · Parcours : PJ-02 · Objectifs : GOAL-003, GOAL-004 · Origine : DD-027

```gherkin
Scénario: AC-117 — une exécution atteint une étape du groupe « revue » puis une étape de production
  Étant donné une règle affectant le modèle M1 à toutes les étapes et une règle affectant M2 au groupe « revue »
  Quand une exécution atteint une étape du groupe « revue » puis une étape de production
  Alors la première utilise M2 et la seconde M1.

Scénario: AC-118 — le concepteur consulte la définition du projet
  Étant donné une étape à laquelle s'appliquent une règle d'équipe et une affectation explicite
  Quand le concepteur consulte la définition du projet
  Alors l'étape affiche le modèle de l'affectation explicite et indique qu'elle l'emporte sur la règle d'équipe.
```

### FR-084 — Must — REL-MVP

Skwad doit permettre de déclarer un fragment de processus (groupe d'étapes et de transitions) dans un fichier du dépôt d'usine et de l'importer dans plusieurs processus.

Acteur : Concepteur d'usine · Parcours : PJ-02 · Objectifs : GOAL-003, GOAL-006 · Origine : DD-027

```gherkin
Scénario: AC-119 — un concepteur d'usine intègre une modification du fragment
  Étant donné un fragment « revue complète » importé par deux processus
  Quand un concepteur d'usine intègre une modification du fragment
  Alors les deux processus sont activés dans une nouvelle version contenant la modification.

Scénario: AC-120 — le changement est intégré
  Étant donné deux fragments qui s'importent mutuellement
  Quand le changement est intégré
  Alors Skwad refuse l'activation et désigne l'import circulaire.
```

### FR-085 — Must — REL-MVP

Skwad doit permettre de déclarer un budget d'IA par étape agent, appliqué en plus des budgets d'exécution, de projet et d'équipe.

Acteur : Concepteur d'usine · Parcours : PJ-02 · Objectifs : GOAL-004 · Origine : DD-027 · Règles : BR-007

```gherkin
Scénario: AC-121 — sa consommation atteint 2 USD
  Étant donné une étape dont le budget est de 2 USD
  Quand sa consommation atteint 2 USD
  Alors aucune nouvelle requête n'est émise pour cette étape et l'exécution est suspendue avec ce motif.
```

### FR-086 — Must — REL-MVP

Skwad doit permettre de déclarer, pour chaque étape, le traitement de son échec : un nombre borné de nouvelles tentatives, puis une transition vers une étape désignée ou, à défaut, le traitement par défaut du processus.

Acteur : Concepteur d'usine · Parcours : PJ-02 · Objectifs : GOAL-003 · Origine : DD-027 · Règles : BR-009

```gherkin
Scénario: AC-122 — l'étape échoue 3 fois
  Étant donné une étape déclarant 2 nouvelles tentatives puis une transition vers l'étape « diagnostic »
  Quand l'étape échoue 3 fois
  Alors l'exécution passe à l'étape « diagnostic ».

Scénario: AC-123 — l'étape échoue 2 fois
  Étant donné une étape déclarant 1 nouvelle tentative et aucune transition d'échec
  Quand l'étape échoue 2 fois
  Alors l'échec suit la boucle de correction du processus et aucune transition de succès n'est empruntée.
```

### FR-281 — Must — REL-MVP

Si une définition de l'usine déclare pour une étape une action à effet externe autre que la publication sur les canaux, l'écriture sur la branche dédiée et sa demande de fusion, le provisionnement d'une démonstration et la fusion d'une livraison acceptée, alors Skwad doit refuser de l'activer en nommant l'étape et l'action.

Acteur : Concepteur d'usine · Parcours : PJ-02 · Objectifs : GOAL-003 · Origine : DD-031 · Règles : BR-011

```gherkin
Scénario: AC-426 — le concepteur d'usine intègre ce changement dans le dépôt d'usine
  Étant donné une définition de l'usine dont une étape déclare un déploiement vers l'environnement de production de l'équipe
  Quand le concepteur d'usine intègre ce changement dans le dépôt d'usine
  Alors Skwad refuse d'activer la nouvelle version en nommant l'étape et l'action.
```

### FR-295 — Must — REL-MVP

Skwad doit permettre de déclarer dans un processus un départ en parallèle, les étapes de ses branches et l'étape de jonction qui agrège leurs résultats, avec un nombre maximal de branches simultanées.

Acteur : Concepteur d'usine · Parcours : PJ-02 · Objectifs : GOAL-001, GOAL-003 · Origine : DD-049

```gherkin
Scénario: AC-444 — le concepteur d'usine valide la définition
  Étant donné un fichier de processus déclarant un départ en parallèle, trois branches à profil en lecture seule et une étape de jonction
  Quand le concepteur d'usine valide la définition
  Alors elle est valide et le graphe affiché montre les trois branches entre le départ et la jonction.

Scénario: AC-445 — le concepteur d'usine valide la définition
  Étant donné un fichier de processus dont une branche parallèle a un profil d'outils en lecture-écriture
  Quand le concepteur d'usine valide la définition
  Alors elle est invalide et le message nomme la branche.
```

### FR-297 — Must — REL-MVP

Skwad doit permettre de déclarer dans un processus une étape qui appelle un autre processus du dépôt d'usine, en liant par leur nom les entrées que celui-ci déclare.

Acteur : Concepteur d'usine · Parcours : PJ-02 · Objectifs : GOAL-003, GOAL-006 · Origine : DD-049

```gherkin
Scénario: AC-448 — le concepteur d'usine valide la définition
  Étant donné un processus dont une étape appelle un processus de revue en liant toutes ses entrées requises
  Quand le concepteur d'usine valide la définition
  Alors elle est valide et la version du processus appelant change lorsque le processus de revue est modifié.

Scénario: AC-449 — le concepteur d'usine valide la définition
  Étant donné un processus appelé qui appelle lui-même un autre processus
  Quand le concepteur d'usine valide la définition
  Alors elle est invalide et le message nomme l'étape d'appel en cause.
```

### FR-032 — Must — REL-MVP

Skwad doit fournir un processus de référence d'évolution d'une base de code existante, applicable sans personnalisation à un projet .NET ou TypeScript.

Acteur : Concepteur d'usine · Parcours : PJ-02 · Objectifs : GOAL-001, GOAL-003 · Origine : DD-021

```gherkin
Scénario: AC-041 — une intention d'évolution complète est soumise
  Étant donné un projet .NET rattaché à un dépôt existant doté d'une suite de tests et une équipe sans processus déclaré
  Quand une intention d'évolution complète est soumise
  Alors l'usine applique le processus d'évolution de référence et produit une demande de fusion sur une branche dédiée, avec son dossier de preuves.

Scénario: AC-042 — le concepteur d'usine le consulte
  Étant donné le processus d'évolution de référence
  Quand le concepteur d'usine le consulte
  Alors la vue affiche dans l'ordre les étapes de FR-032 avec leur type, et une boucle de correction bornée à 3 itérations.
```

### FR-033 — Must — REL-MVP

Skwad doit fournir un processus de référence de correction d'anomalie qui, avant toute correction, fait écrire par une étape dédiée un test reproduisant l'anomalie, puis vérifie par une commande déterministe que ce test échoue sur la révision d'origine.

Acteur : Concepteur d'usine · Parcours : PJ-02 · Objectifs : GOAL-001, GOAL-003 · Origine : SRC-001

```gherkin
Scénario: AC-043 — l'usine applique ce processus
  Étant donné une intention signalant une anomalie reproductible et une règle sélectionnant le processus de correction
  Quand l'usine applique ce processus
  Alors le dossier de preuves contient un test reproduisant l'anomalie, en échec sur la révision d'origine et en succès sur la révision livrée.
```

### FR-034 — Must — REL-MVP

Si l'étape de correction modifie, désactive ou supprime le test de reproduction écrit par l'étape précédente, alors l'usine doit rejeter la livraison candidate en désignant le test en cause.

Acteur : — · Parcours : — · Objectifs : GOAL-003 · Origine : DD-021 · Règles : BR-006

```gherkin
Scénario: AC-044 — l'étape de correction modifie une assertion de ce test
  Étant donné un test de reproduction écrit par l'étape dédiée
  Quand l'étape de correction modifie une assertion de ce test
  Alors l'usine rejette la livraison candidate et désigne le test modifié.
```

### FR-035 — Must — REL-MVP

Si le processus de correction ne parvient pas, dans la limite de sa boucle, à produire un test qui échoue sur la révision d'origine, alors l'usine doit passer l'intention à l'état « clarification demandée » en publiant sur le canal d'origine ce qui manque pour reproduire l'anomalie, sans produire de correction.

Acteur : Porteur d'intention · Parcours : PJ-01 · Objectifs : GOAL-003 · Origine : DD-021 · Règles : BR-009

```gherkin
Scénario: AC-045 — la boucle du processus de correction est épuisée
  Étant donné une intention de correction dont l'anomalie ne se reproduit pas sur la révision d'origine
  Quand la boucle du processus de correction est épuisée
  Alors l'intention passe à l'état « clarification demandée », le canal d'origine reçoit la liste des informations manquantes et aucune demande de fusion n'est créée.
```

### FR-036 — Must — REL-MVP

Skwad doit sélectionner le processus d'une intention selon les règles de sélection déclarées dans la définition de l'usine du projet, fondées au MVP sur les libellés de l'issue GitHub source, et appliquer le processus d'évolution de référence lorsqu'aucune règle ne s'applique.

Acteur : — · Parcours : — · Objectifs : GOAL-001 · Origine : DD-021

```gherkin
Scénario: AC-046 — une issue portant les libellés de déclenchement et « bug » est enregistrée comme
  Étant donné une règle de sélection associant le libellé « bug » au processus de correction
  Quand une issue portant les libellés de déclenchement et « bug » est enregistrée comme intention
  Alors l'usine applique le processus de correction et le message « production démarrée » indique ce processus et sa version.

Scénario: AC-047 — la production démarre
  Étant donné une intention soumise depuis Slack pour un projet doté de règles de sélection par libellé
  Quand la production démarre
  Alors l'usine applique le processus d'évolution de référence et la page de l'intention l'indique.
```

### FR-037 — Must — REL-MVP

Skwad doit permettre au concepteur d'usine de consulter et de copier les fichiers des processus de référence, ainsi que leurs instructions et skills, afin de les redéfinir au niveau de l'équipe ou du projet.

Acteur : Concepteur d'usine · Parcours : PJ-02 · Objectifs : GOAL-003, GOAL-006 · Origine : SRC-001

```gherkin
Scénario: AC-048 — l'équipe A intègre une copie du processus d'évolution de référence, sous le même
  Étant donné deux équipes A et B sans processus déclaré
  Quand l'équipe A intègre une copie du processus d'évolution de référence, sous le même nom, dont la boucle de correction est bornée à 5
  Alors les exécutions de l'équipe A utilisent la borne de 5 et celles de l'équipe B la borne de 3.
```

### FR-001 — Must — REL-MVP

Lorsqu'une issue est créée avec le libellé de déclenchement configuré, ou reçoit ce libellé, dans un dépôt GitHub rattaché à un projet, Skwad doit enregistrer une intention rattachée à ce projet et à cette issue.

Acteur : Porteur d'intention · Parcours : PJ-01 · Objectifs : GOAL-001 · Origine : SRC-001

```gherkin
Scénario: AC-001 — le porteur crée une issue portant le libellé de déclenchement configuré
  Étant donné un dépôt GitHub rattaché à un projet et un porteur d'intention habilité
  Quand le porteur crée une issue portant le libellé de déclenchement configuré
  Alors Skwad enregistre une intention à l'état « reçue » et publie dans l'issue un accusé de réception contenant l'identifiant et le lien de la page de l'intention, dans le délai de NFR-002.

Scénario: AC-002 — un porteur d'intention habilité lui ajoute ce libellé
  Étant donné une issue sans libellé de déclenchement dans un dépôt rattaché à un projet
  Quand un porteur d'intention habilité lui ajoute ce libellé
  Alors Skwad enregistre une intention rattachée à cette issue.

Scénario: AC-003 — une issue y reçoit le libellé de déclenchement
  Étant donné un dépôt GitHub rattaché à aucun projet
  Quand une issue y reçoit le libellé de déclenchement
  Alors aucune intention n'est enregistrée et Skwad ne publie aucun message dans l'issue.
```

### FR-002 — Must — REL-MVP

Lorsqu'un message de premier niveau mentionnant l'application Skwad est publié dans un canal Slack lié à un projet, Skwad doit enregistrer une intention rattachée à ce projet et à ce message.

Acteur : Porteur d'intention · Parcours : PJ-01 · Objectifs : GOAL-001 · Origine : SRC-001

```gherkin
Scénario: AC-004 — le porteur publie un message de premier niveau mentionnant l'application Skwad
  Étant donné un canal Slack lié à un projet et un porteur d'intention habilité
  Quand le porteur publie un message de premier niveau mentionnant l'application Skwad
  Alors Skwad enregistre une intention et répond dans le fil du message avec l'identifiant et le lien de la page de l'intention, dans le délai de NFR-002.

Scénario: AC-005 — un porteur mentionne l'application Skwad dans le fil de ce message
  Étant donné une intention active issue d'un message Slack
  Quand un porteur mentionne l'application Skwad dans le fil de ce message
  Alors aucune nouvelle intention n'est enregistrée et le message apparaît dans l'historique de l'intention existante.
```

### FR-003 — Must — REL-MVP

Lorsqu'un utilisateur ayant le rôle porteur d'intention dans un projet envoie le formulaire d'intention de l'interface web en choisissant ce projet, Skwad doit enregistrer une intention rattachée à ce projet.

Acteur : Porteur d'intention · Parcours : PJ-01 · Objectifs : GOAL-001 · Origine : SRC-001

```gherkin
Scénario: AC-006 — il envoie le formulaire d'intention avec ce projet et une description
  Étant donné un utilisateur authentifié ayant le rôle porteur d'intention dans un projet
  Quand il envoie le formulaire d'intention avec ce projet et une description
  Alors l'interface affiche la page de l'intention créée avec son identifiant et l'état « reçue ».

Scénario: AC-007 — il ouvre le formulaire d'intention puis envoie une requête forcée ciblant le pro
  Étant donné un utilisateur ayant le rôle porteur d'intention dans le projet A et le rôle observateur dans le projet B
  Quand il ouvre le formulaire d'intention puis envoie une requête forcée ciblant le projet B
  Alors le formulaire ne propose que le projet A et Skwad refuse la requête sans enregistrer d'intention.
```

### FR-004 — Must — REL-MVP

Lorsqu'une intention est enregistrée, Skwad doit publier sur son canal d'origine un accusé de réception contenant l'identifiant de l'intention et le lien de sa page.

Acteur : Porteur d'intention · Parcours : PJ-01 · Objectifs : GOAL-001 · Origine : SRC-001

_Aucun critère d’acceptation._

### FR-005 — Must — REL-MVP

Si l'auteur d'une demande source n'est associé à aucun utilisateur Skwad ayant le rôle porteur d'intention dans l'équipe du projet, alors Skwad doit refuser d'enregistrer l'intention et publier le motif du refus sur le canal d'origine.

Acteur : — · Parcours : — · Objectifs : GOAL-001 · Origine : DD-017 · Règles : BR-004, BR-010

```gherkin
Scénario: AC-008 — une issue y reçoit le libellé de déclenchement de la part d'un compte GitHub ass
  Étant donné un dépôt GitHub rattaché à un projet
  Quand une issue y reçoit le libellé de déclenchement de la part d'un compte GitHub associé à aucun porteur d'intention de l'équipe
  Alors aucune intention n'est enregistrée, Skwad publie dans l'issue le motif du refus et le journal d'audit contient le refus.
```

### FR-006 — Must — REL-MVP

Lorsqu'une intention passe à l'état « clarification demandée », « production démarrée », « livraison prête à valider », « acceptée », « rejetée », « mise en production » ou « en échec », Skwad doit publier sur son canal d'origine un message indiquant le nouvel état et le lien de la page de l'intention.

Acteur : Porteur d'intention · Parcours : PJ-01 · Objectifs : GOAL-001 · Origine : SRC-001

```gherkin
Scénario: AC-009 — elle passe successivement aux états « clarification demandée », « production dém
  Étant donné une intention soumise depuis GitHub ou Slack
  Quand elle passe successivement aux états « clarification demandée », « production démarrée », « acceptée », « rejetée » et « mise en production »
  Alors Skwad publie sur le canal d'origine un message par transition, indiquant le nouvel état et le lien de la page de l'intention.

Scénario: AC-010 — sa livraison devient prête à valider
  Étant donné une intention soumise depuis Slack
  Quand sa livraison devient prête à valider
  Alors Skwad publie dans le fil d'origine un message contenant le lien de l'environnement de démonstration et le lien du dossier de preuves.

Scénario: AC-011 — son exécution est déclarée en échec
  Étant donné une intention soumise depuis GitHub
  Quand son exécution est déclarée en échec
  Alors Skwad publie dans l'issue d'origine un commentaire indiquant l'échec, l'étape en échec, la cause catégorisée, le constat ouvert principal et le lien de la page de l'exécution.

Scénario: AC-012 — elle passe à l'état « production démarrée »
  Étant donné une intention soumise depuis l'interface web
  Quand elle passe à l'état « production démarrée »
  Alors la page de l'intention affiche ce nouvel état et l'ajoute à l'historique.
```

### FR-007 — Must — REL-MVP

Lorsqu'une intention passe à l'état « livraison prête à valider », Skwad doit inclure dans le message de FR-006 le lien de l'environnement de démonstration et le lien du dossier de preuves.

Acteur : Porteur d'intention · Parcours : PJ-01 · Objectifs : GOAL-001, GOAL-003 · Origine : SRC-001

_Aucun critère d’acceptation._

### FR-008 — Must — REL-MVP

Lorsqu'une intention passe à l'état « en échec », Skwad doit inclure dans le message de FR-006 le motif de l'échec.

Acteur : Porteur d'intention · Parcours : PJ-01 · Objectifs : GOAL-001 · Origine : SRC-001

_Aucun critère d’acceptation._

### FR-009 — Must — REL-MVP

Skwad doit afficher, pour chaque intention, une page indiquant son état courant, son projet, son canal d'origine avec un lien vers la demande source, et l'historique horodaté de ses changements d'état.

Acteur : Porteur d'intention · Parcours : PJ-01 · Objectifs : GOAL-001 · Origine : SRC-001

```gherkin
Scénario: AC-013 — un membre de l'équipe du projet consulte sa page
  Étant donné une intention issue d'une issue GitHub et ayant changé deux fois d'état
  Quand un membre de l'équipe du projet consulte sa page
  Alors la page affiche l'état courant, le projet, le lien vers l'issue et les deux changements d'état horodatés.

Scénario: AC-421 — une personne extérieure à l'équipe du projet demande sa page
  Étant donné une intention issue d'une issue GitHub
  Quand une personne extérieure à l'équipe du projet demande sa page
  Alors Skwad refuse l'accès.
```

### FR-010 — Must — REL-MVP

Skwad doit maintenir au plus une intention active par demande source, y compris lorsque l'événement correspondant est reçu plusieurs fois, simultanément ou après un redémarrage de l'instance.

Acteur : — · Parcours : — · Objectifs : GOAL-001, GOAL-004 · Origine : SRC-001

```gherkin
Scénario: AC-014 — deux événements identiques pour cette issue sont reçus simultanément, puis un tr
  Étant donné une issue GitHub portant le libellé de déclenchement
  Quand deux événements identiques pour cette issue sont reçus simultanément, puis un troisième après un redémarrage de l'instance
  Alors une seule intention et au plus une exécution existent pour cette issue.
```

### FR-011 — Must — REL-MVP

Lorsqu'un événement de canal porte sur une demande source déjà rattachée à une intention active, Skwad doit consigner cet événement dans l'historique de cette intention.

Acteur : — · Parcours : — · Objectifs : GOAL-001 · Origine : SRC-001

```gherkin
Scénario: AC-015 — GitHub renvoie l'événement d'étiquetage de cette issue
  Étant donné une intention active issue d'une issue GitHub
  Quand GitHub renvoie l'événement d'étiquetage de cette issue
  Alors l'historique de l'intention contient l'événement répété avec son horodatage de réception.
```

### FR-012 — Must — REL-MVP

Lorsqu'une demande source dont l'intention est dans un état terminal reçoit de nouveau le déclencheur de son canal, Skwad doit enregistrer une nouvelle intention liée à la précédente.

Acteur : Porteur d'intention · Parcours : PJ-01 · Objectifs : GOAL-001 · Origine : DD-017

```gherkin
Scénario: AC-016 — un porteur d'intention habilité retire puis remet le libellé de déclenchement
  Étant donné une issue dont l'intention est à l'état « mise en production »
  Quand un porteur d'intention habilité retire puis remet le libellé de déclenchement
  Alors Skwad enregistre une nouvelle intention dont la page renvoie à l'intention précédente.
```

### FR-013 — Must — REL-MVP

Si la publication d'un message sur le canal d'origine échoue, alors Skwad doit signaler l'échec de publication sur la page de l'intention, sans modifier l'état de l'intention ni celui de son exécution.

Acteur : — · Parcours : — · Objectifs : GOAL-001 · Origine : DD-017 · Règles : BR-009

```gherkin
Scénario: AC-017 — l'intention passe à l'état « production démarrée »
  Étant donné une intention soumise depuis Slack et Slack rendu indisponible
  Quand l'intention passe à l'état « production démarrée »
  Alors l'intention et son exécution sont à l'état « production démarrée » et la page de l'intention signale l'échec de publication.
```

### FR-031 — Must — REL-MVP

Lorsque la demande source d'une intention active est fermée ou supprimée, Skwad doit consigner cet événement dans l'historique de l'intention sans modifier l'état de l'intention ni celui de son exécution.

Acteur : — · Parcours : — · Objectifs : GOAL-001 · Origine : DD-017 · Règles : BR-009

```gherkin
Scénario: AC-040 — l'issue est fermée
  Étant donné une intention à l'état « production démarrée » issue d'une issue GitHub
  Quand l'issue est fermée
  Alors l'intention et son exécution restent à l'état « production démarrée » et l'historique de l'intention contient la fermeture horodatée.
```

### FR-055 — Must — REL-MVP

L'usine doit exécuter chaque étape agent et chaque commande déterministe dans un environnement isolé propre à l'exécution, sans accès au système hôte ni aux autres exécutions, et consigner dans le journal de l'exécution toute tentative d'accès refusée.

Acteur : — · Parcours : — · Objectifs : GOAL-005 · Origine : SRC-001

```gherkin
Scénario: AC-073 — une étape de la première tente de lire un fichier de l'espace de travail de la s
  Étant donné deux exécutions simultanées d'un même projet
  Quand une étape de la première tente de lire un fichier de l'espace de travail de la seconde ou du système hôte
  Alors la lecture échoue.

Scénario: AC-074 — un membre de l'équipe consulte le journal de cette exécution
  Étant donné une tentative de lecture refusée hors de l'environnement isolé d'une exécution
  Quand un membre de l'équipe consulte le journal de cette exécution
  Alors la tentative y figure.
```

### FR-056 — Must — REL-MVP

L'usine doit mettre à la disposition d'une étape uniquement les secrets que la définition de l'usine déclare pour cette étape, et seulement pendant son exécution.

Acteur : — · Parcours : — · Objectifs : GOAL-005 · Origine : SRC-001

```gherkin
Scénario: AC-075 — une étape agent de production liste ses variables d'environnement et ses fichier
  Étant donné une définition qui déclare un secret pour la seule étape de déploiement de la démonstration
  Quand une étape agent de production liste ses variables d'environnement et ses fichiers
  Alors ce secret n'y figure pas.

Scénario: AC-076 — cette étape se termine et que l'étape suivante démarre dans le même environnemen
  Étant donné une étape à laquelle un secret est déclaré
  Quand cette étape se termine et que l'étape suivante démarre dans le même environnement
  Alors le secret n'est plus accessible.
```

### FR-057 — Must — REL-MVP

Skwad doit permettre au concepteur d'usine d'enregistrer, pour son équipe ou l'un de ses projets, un secret nommé dont la valeur n'est plus jamais affichée ni exportée après son enregistrement.

Acteur : Concepteur d'usine · Parcours : PJ-02 · Objectifs : GOAL-005 · Origine : DD-025

```gherkin
Scénario: AC-077 — un membre de l'équipe consulte la configuration du projet ou exporte le journal 
  Étant donné un secret enregistré par un concepteur d'usine
  Quand un membre de l'équipe consulte la configuration du projet ou exporte le journal d'audit
  Alors seul le nom du secret apparaît, jamais sa valeur.
```

### FR-058 — Must — REL-MVP

Si un secret déclaré pour une étape n'existe pas au démarrage de cette étape, alors l'usine doit suspendre l'exécution avant toute requête vers un modèle, en nommant le secret manquant.

Acteur : — · Parcours : — · Objectifs : GOAL-004 · Origine : DD-025 · Règles : BR-009

```gherkin
Scénario: AC-078 — l'exécution atteint cette étape
  Étant donné une étape qui déclare le secret « cle-registre » absent de l'équipe
  Quand l'exécution atteint cette étape
  Alors l'exécution passe au statut « suspendue » avec un motif nommant « cle-registre », sans requête vers un modèle.

Scénario: AC-422 — le secret est créé puis la reprise demandée
  Étant donné une exécution suspendue parce que le secret « cle-registre » déclaré par une étape était absent
  Quand le secret est créé puis la reprise demandée
  Alors l'étape démarre.
```

### FR-059 — Must — REL-MVP

Lorsqu'une exécution passe au statut terminée, arrêtée ou en échec, l'usine doit libérer son environnement isolé et révoquer ses accès temporaires en 60 s au plus.

Acteur : — · Parcours : — · Objectifs : GOAL-004 · Origine : SRC-001

```gherkin
Scénario: AC-079 — l'arrêt est enregistré
  Étant donné une exécution arrêtée par un membre habilité
  Quand l'arrêt est enregistré
  Alors en 60 s au plus son environnement isolé est libéré et ses accès temporaires ne permettent plus aucune opération.

Scénario: AC-080 — 60 s se sont écoulées depuis la fin
  Étant donné une exécution terminée
  Quand 60 s se sont écoulées depuis la fin
  Alors aucun environnement isolé ni accès temporaire ne subsiste pour cette exécution.
```

### FR-060 — Must — REL-MVP

Lorsqu'une exécution passe au statut suspendue, l'usine doit libérer son environnement isolé et recréer, à la reprise, un environnement à partir de l'état enregistré à la fin de la dernière étape terminée.

Acteur : — · Parcours : — · Objectifs : GOAL-004 · Origine : DD-025

```gherkin
Scénario: AC-081 — l'exécution reste suspendue
  Étant donné une exécution suspendue après sa 3e étape terminée
  Quand l'exécution reste suspendue
  Alors aucun environnement isolé n'existe pour elle.

Scénario: AC-423 — elle est reprise
  Étant donné une exécution suspendue après sa 3e étape terminée
  Quand elle est reprise
  Alors la 4e étape démarre dans un nouvel environnement contenant les résultats des étapes 1 à 3.
```

### FR-061 — Must — REL-MVP

Skwad doit permettre de déclarer dans la définition de l'usine, par équipe ou par projet, les destinations réseau joignables par les exécutions, toute autre destination étant refusée et la tentative consignée dans le journal de l'exécution.

Acteur : Concepteur d'usine · Parcours : PJ-02 · Objectifs : GOAL-005 · Origine : SRC-001

```gherkin
Scénario: AC-082 — une étape tente de joindre cet hôte
  Étant donné un projet dont la liste de destinations ne contient pas un hôte donné
  Quand une étape tente de joindre cet hôte
  Alors la connexion échoue et la tentative figure dans le journal de l'exécution.
```

### FR-062 — Must — REL-MVP

L'usine doit effectuer elle-même, hors des environnements d'agents, toute écriture vers la forge (envoi de commits, demandes de fusion, commentaires) et toute publication sur les canaux.

Acteur : — · Parcours : — · Objectifs : GOAL-002, GOAL-005 · Origine : SRC-001 · Règles : BR-010

```gherkin
Scénario: AC-083 — on inspecte son environnement
  Étant donné une étape agent en cours
  Quand on inspecte son environnement
  Alors il ne contient aucun identifiant permettant d'écrire sur la forge ou de publier sur un canal, et le commit produit par l'étape est envoyé par Skwad avec la référence de l'exécution et de l'étape.
```

### FR-038 — Must — REL-MVP

Lorsqu'une intention est reçue, l'usine doit vérifier, avant toute étape de production, que l'intention est complète au sens du glossaire du BRD (résultat attendu, périmètre et comportement en cas d'erreur identifiés sans contradiction) et, sinon, passer l'intention à l'état « clarification demandée » en publiant sur le canal d'origine une question par élément manquant ou contradictoire.

Acteur : Porteur d'intention · Parcours : PJ-01 · Objectifs : GOAL-001, GOAL-003 · Origine : SRC-001 · Règles : BR-001

```gherkin
Scénario: AC-049 — l'usine vérifie sa complétude
  Étant donné une intention dont la description omet le comportement attendu en cas d'erreur
  Quand l'usine vérifie sa complétude
  Alors l'intention passe à l'état « clarification demandée », le porteur reçoit sur le canal d'origine une question portant sur ce comportement, et aucune étape de production n'a démarré.

Scénario: AC-050 — l'usine vérifie sa complétude
  Étant donné une intention dont le résultat attendu, le périmètre et le comportement en cas d'erreur sont identifiés sans contradiction
  Quand l'usine vérifie sa complétude
  Alors aucune question n'est publiée et la dérivation de la spécification démarre.
```

### FR-039 — Must — REL-MVP

Lorsqu'un porteur d'intention de l'équipe du projet répond à une question de clarification sur le canal d'origine, Skwad doit rattacher la réponse à l'intention et relancer la vérification de complétude de FR-038.

Acteur : Porteur d'intention · Parcours : PJ-01 · Objectifs : GOAL-001, GOAL-003 · Origine : DD-022 · Règles : BR-004

```gherkin
Scénario: AC-051 — le porteur répond dans le fil sans mentionner l'application
  Étant donné une intention Slack à l'état « clarification demandée »
  Quand le porteur répond dans le fil sans mentionner l'application
  Alors la réponse apparaît dans l'historique de l'intention et l'usine vérifie de nouveau sa complétude.

Scénario: AC-052 — une personne qui n'est pas porteur d'intention de l'équipe commente l'issue
  Étant donné une intention GitHub à l'état « clarification demandée »
  Quand une personne qui n'est pas porteur d'intention de l'équipe commente l'issue
  Alors le commentaire est consigné dans l'historique mais l'intention reste à l'état « clarification demandée » sans nouvelle vérification.
```

### FR-040 — Must — REL-MVP

Si une intention reste incomplète après le nombre maximal de tours de clarification déclaré dans la définition de l'usine, alors l'usine doit passer l'intention à l'état « en échec » en publiant sur le canal d'origine les éléments encore manquants.

Acteur : — · Parcours : — · Objectifs : GOAL-003, GOAL-004 · Origine : DD-022 · Règles : BR-007

```gherkin
Scénario: AC-053 — la troisième réponse du porteur laisse le périmètre contradictoire
  Étant donné une borne de 3 tours de clarification
  Quand la troisième réponse du porteur laisse le périmètre contradictoire
  Alors l'intention passe à l'état « en échec » et le canal d'origine reçoit la liste des éléments encore manquants.
```

### FR-041 — Must — REL-MVP

Lorsqu'une intention est complète, l'usine doit dériver une spécification versionnée comportant le résultat attendu, le périmètre, le comportement en cas d'erreur et des critères d'acceptation identifiés et vérifiables, consultable depuis la page de l'intention.

Acteur : — · Parcours : — · Objectifs : GOAL-003 · Origine : SRC-001

```gherkin
Scénario: AC-054 — l'usine termine la dérivation de la spécification
  Étant donné une intention complète
  Quand l'usine termine la dérivation de la spécification
  Alors la page de l'intention affiche une spécification versionnée comportant le résultat attendu, le périmètre, le comportement en cas d'erreur et au moins un critère d'acceptation identifié.
```

### FR-042 — Must — REL-MVP

L'usine doit relier chaque critère d'acceptation de la spécification au passage de l'intention ou de la réponse de clarification dont il découle.

Acteur : — · Parcours : — · Objectifs : GOAL-003 · Origine : DD-023 · Règles : BR-001

```gherkin
Scénario: AC-055 — le porteur consulte la spécification
  Étant donné une spécification dérivée d'une intention et de deux réponses de clarification
  Quand le porteur consulte la spécification
  Alors chaque critère d'acceptation affiche le passage de l'intention ou de la réponse dont il découle.

Scénario: AC-059 — l'étape de dérivation propose un critère « l'export est aussi disponible en Exce
  Étant donné l'intention « exporter les factures du mois en CSV »
  Quand l'étape de dérivation propose un critère « l'export est aussi disponible en Excel »
  Alors ce critère est absent de la spécification et la page de l'intention l'affiche comme « critère écarté ».
```

### FR-043 — Must — REL-MVP

Lorsqu'une spécification est produite, l'usine doit en dériver, par une étape agent distincte de toute étape productrice, des scénarios de validation de bout en bout versionnés, chaque critère d'acceptation étant relié à au moins un scénario.

Acteur : — · Parcours : — · Objectifs : GOAL-003 · Origine : SRC-001 · Règles : BR-003

```gherkin
Scénario: AC-056 — l'usine dérive les scénarios de validation
  Étant donné une spécification comportant plusieurs critères d'acceptation
  Quand l'usine dérive les scénarios de validation
  Alors chaque critère est relié à au moins un scénario versionné et l'étape de dérivation n'est pas une étape productrice de la même exécution.
```

### FR-044 — Must — REL-MVP

L'usine doit conserver les scénarios de validation hors du dépôt du projet et hors de tout environnement d'exécution d'agent producteur, en ne transmettant aux étapes productrices que la spécification.

Acteur : — · Parcours : — · Objectifs : GOAL-003 · Origine : SRC-001 · Règles : BR-003

```gherkin
Scénario: AC-057 — l'étape productrice démarre
  Étant donné une exécution dont les scénarios de validation sont dérivés
  Quand l'étape productrice démarre
  Alors son environnement contient la spécification et ne contient aucun scénario de validation, et le dépôt du projet n'en contient aucun.
```

### FR-045 — Must — REL-MVP

Si un critère d'acceptation ne peut être relié à aucun scénario de validation exécutable, alors l'usine doit ne démarrer aucune étape de production et repasser l'intention à l'état « clarification demandée » en publiant une question sur ce critère.

Acteur : — · Parcours : — · Objectifs : GOAL-003 · Origine : DD-023

```gherkin
Scénario: AC-058 — la dérivation des scénarios se termine
  Étant donné une spécification dont un critère d'acceptation (« l'interface doit être agréable ») ne peut être relié à aucun scénario exécutable
  Quand la dérivation des scénarios se termine
  Alors aucune étape de production ne démarre et le porteur reçoit une question portant sur ce critère.
```

### FR-046 — Must — REL-MVP

Lorsque la production d'une intention démarre, l'usine doit créer une exécution identifiée, rattachée à cette intention, dont chaque changement de statut est horodaté.

Acteur : — · Parcours : — · Objectifs : GOAL-001 · Origine : SRC-001 · Règles : BR-014

```gherkin
Scénario: AC-060 — l'usine démarre la production
  Étant donné une intention complète dont les scénarios sont dérivés
  Quand l'usine démarre la production
  Alors une exécution identifiée rattachée à l'intention est créée et chacun de ses changements de statut apparaît horodaté dans l'ordre chronologique.

Scénario: AC-061 — une branche y est poussée sans qu'aucune intention ne s'y rattache
  Étant donné un dépôt rattaché à un projet
  Quand une branche y est poussée sans qu'aucune intention ne s'y rattache
  Alors aucune exécution n'est créée.
```

### FR-047 — Must — REL-MVP

Skwad doit afficher séparément le statut d'une exécution (en attente, en cours, suspendue, arrêtée, en échec, terminée), accompagné de son motif lorsqu'elle est en attente ou suspendue, et le verdict de sa livraison (conforme, non conforme, non vérifiable, ou aucun verdict).

Acteur : — · Parcours : — · Objectifs : GOAL-001, GOAL-003 · Origine : DD-024 · Règles : BR-009

```gherkin
Scénario: AC-062 — un membre de l'équipe consulte l'exécution
  Étant donné une exécution terminée dont la livraison est déclarée non conforme
  Quand un membre de l'équipe consulte l'exécution
  Alors le statut « terminée » et le verdict « non conforme » sont affichés séparément.
```

### FR-048 — Must — REL-MVP

Skwad doit afficher, pour chaque exécution, une page indiquant son statut, son verdict, le processus et la révision de la définition utilisés, l'étape en cours, et pour chaque étape son type, son statut et sa durée.

Acteur : Porteur d'intention · Parcours : PJ-01 · Objectifs : GOAL-001 · Origine : SRC-001

```gherkin
Scénario: AC-063 — un membre de l'équipe ouvre sa page
  Étant donné une exécution en cours à sa troisième étape
  Quand un membre de l'équipe ouvre sa page
  Alors la page affiche le statut, l'absence de verdict, le processus et la révision de la définition, l'étape en cours, et le type, le statut et la durée de chaque étape.
```

### FR-049 — Must — REL-MVP

Lorsqu'un opérateur plateforme ou un concepteur d'usine de l'équipe demande la reprise d'une exécution suspendue ou en échec, l'usine doit la reprendre à la première étape non terminée, avec la même version de la définition, sans réexécuter les étapes terminées.

Acteur : Concepteur d'usine · Parcours : PJ-02 · Objectifs : GOAL-001 · Origine : DD-024

```gherkin
Scénario: AC-064 — un concepteur d'usine de l'équipe demande sa reprise
  Étant donné une exécution en échec après la 4e étape terminée d'un processus de 6 étapes
  Quand un concepteur d'usine de l'équipe demande sa reprise
  Alors l'exécution reprend à la 5e étape avec la même révision de la définition, sans réexécuter les étapes 1 à 4.

Scénario: AC-065 — un opérateur plateforme demande sa reprise
  Étant donné une exécution en échec après 3 boucles de correction
  Quand un opérateur plateforme demande sa reprise
  Alors l'usine dispose de nouveau de 3 boucles de correction et le journal d'audit contient la reprise et son auteur.
```

### FR-050 — Must — REL-MVP

Si une reprise est demandée pour une exécution arrêtée ou terminée, alors Skwad doit refuser la demande en indiquant que ce statut est définitif.

Acteur : — · Parcours : — · Objectifs : GOAL-001 · Origine : SRC-001

```gherkin
Scénario: AC-066 — un concepteur d'usine demande sa reprise
  Étant donné une exécution arrêtée
  Quand un concepteur d'usine demande sa reprise
  Alors Skwad refuse la demande en indiquant que le statut est définitif et aucune étape ne redémarre.
```

### FR-051 — Must — REL-MVP

Lorsque l'instance redémarre, l'usine doit reprendre automatiquement chaque exécution qui était en cours, à la première étape non terminée.

Acteur : — · Parcours : — · Objectifs : GOAL-001 · Origine : SRC-001

```gherkin
Scénario: AC-067 — l'instance est arrêtée brutalement puis redémarrée
  Étant donné 3 exécutions en cours
  Quand l'instance est arrêtée brutalement puis redémarrée
  Alors chacune reprend automatiquement à sa première étape non terminée, sans intervention humaine.
```

### FR-052 — Must — REL-MVP

Lorsqu'un porteur d'intention, un concepteur d'usine ou un opérateur plateforme de l'équipe arrête une exécution en saisissant un motif, l'usine doit la passer au statut définitif « arrêtée », sans nouvelle requête vers un modèle, et publier l'arrêt et son motif sur le canal d'origine.

Acteur : Porteur d'intention · Parcours : PJ-01 · Objectifs : GOAL-001, GOAL-004 · Origine : DD-024 · Règles : BR-010

```gherkin
Scénario: AC-068 — un porteur d'intention de l'équipe, autre que l'auteur de l'intention, l'arrête 
  Étant donné une exécution en cours
  Quand un porteur d'intention de l'équipe, autre que l'auteur de l'intention, l'arrête en saisissant un motif
  Alors l'exécution passe au statut « arrêtée » en 60 s au plus sans nouvelle requête vers un modèle, l'intention passe à l'état « arrêtée » et le canal d'origine reçoit le motif.

Scénario: AC-069 — un utilisateur ayant le seul rôle observateur dans l'équipe demande son arrêt, o
  Étant donné une exécution en cours
  Quand un utilisateur ayant le seul rôle observateur dans l'équipe demande son arrêt, ou qu'un porteur d'intention de l'équipe la demande sans motif
  Alors Skwad refuse la demande et l'exécution reste en cours.
```

### FR-053 — Must — REL-MVP

L'usine doit exécuter simultanément les exécutions d'un même projet, chacune dans un espace de travail isolé, dans la limite du plafond de concurrence du projet déclaré dans la définition de l'usine, et placer les suivantes en file dans l'ordre d'enregistrement de leur intention.

Acteur : — · Parcours : — · Objectifs : GOAL-001 · Origine : SRC-001

```gherkin
Scénario: AC-070 — 5 intentions démarrent leur production
  Étant donné un projet dont le plafond de concurrence est de 3
  Quand 5 intentions démarrent leur production
  Alors 3 exécutions se déroulent simultanément dans des espaces de travail distincts et les 2 autres restent « en attente » avec le motif « file de concurrence » jusqu'à libération d'une place.

Scénario: AC-071 — une place se libère
  Étant donné deux exécutions en attente des intentions I1 puis I2, enregistrées dans cet ordre
  Quand une place se libère
  Alors l'exécution de I1 démarre, et la page de I2 affiche la position 1 dans la file.
```

### FR-054 — Must — REL-MVP

L'usine doit appliquer un plafond de concurrence de l'instance, fixé par l'opérateur plateforme, au-delà duquel toute nouvelle exécution est placée en file comme dans FR-053.

Acteur : Opérateur plateforme · Parcours : PJ-03 · Objectifs : GOAL-001 · Origine : DD-024

```gherkin
Scénario: AC-072 — chacun des projets démarre 3 productions
  Étant donné un plafond d'instance de 4 et deux projets dont le plafond est de 3
  Quand chacun des projets démarre 3 productions
  Alors 4 exécutions se déroulent simultanément sur l'instance et 2 restent « en attente ».
```

### FR-296 — Must — REL-MVP

Lorsqu'une exécution atteint un départ en parallèle, l'usine doit exécuter ses branches simultanément, dans la limite déclarée et sous le plafond de concurrence de l'instance, et ne démarrer l'étape de jonction qu'après la fin de toutes les branches.

Acteur : — · Parcours : — · Objectifs : GOAL-001, GOAL-003 · Origine : DD-049

```gherkin
Scénario: AC-446 — les branches s'exécutent
  Étant donné une exécution qui atteint un départ en parallèle de trois branches
  Quand les branches s'exécutent
  Alors la troisième démarre avant la fin de la première et l'étape de jonction ne démarre qu'après la fin des trois.

Scénario: AC-447 — l'étape de jonction démarre
  Étant donné trois branches parallèles dont une échoue
  Quand l'étape de jonction démarre
  Alors elle reçoit l'échec avec les deux autres résultats et son résultat agrégé n'est pas un succès.
```

### FR-298 — Must — REL-MVP

Lorsqu'une exécution atteint une étape qui appelle un autre processus, l'usine doit exécuter les étapes de ce processus dans la même exécution, puis poursuivre le processus appelant selon l'issue renvoyée.

Acteur : — · Parcours : — · Objectifs : GOAL-003 · Origine : DD-049

```gherkin
Scénario: AC-450 — l'exécution atteint cette étape
  Étant donné une exécution dont une étape appelle un processus de revue de deux étapes
  Quand l'exécution atteint cette étape
  Alors les deux étapes de la revue figurent au journal et sur la page de l'exécution sous l'étape appelante, et le processus appelant suit la transition correspondant à l'issue renvoyée.

Scénario: AC-451 — un concepteur d'usine demande sa reprise
  Étant donné une exécution en échec pendant la seconde étape d'un processus appelé
  Quand un concepteur d'usine demande sa reprise
  Alors l'exécution repart de cette seconde étape sans réexécuter la première.
```

### FR-172 — Must — REL-MVP

L'usine doit pouvoir exécuter toute étape agent avec GitHub Copilot SDK ou avec Claude Agent SDK, sans qu'aucun des deux soit requis pour faire fonctionner l'usine.

Acteur : Concepteur d'usine · Parcours : PJ-02 · Objectifs : GOAL-004, GOAL-005 · Origine : SRC-001

```gherkin
Scénario: AC-257 — une intention d'un projet .NET suit le processus de référence d'évolution (FR-03
  Étant donné une équipe dont la définition ne déclare que Claude Agent SDK
  Quand une intention d'un projet .NET suit le processus de référence d'évolution (FR-032)
  Alors toutes ses étapes agent s'exécutent avec Claude Agent SDK et l'exécution atteint la décision humaine sans erreur liée à l'absence de GitHub Copilot SDK.

Scénario: AC-258 — une intention d'un projet TypeScript suit le processus de référence d'évolution 
  Étant donné une équipe dont la définition ne déclare que GitHub Copilot SDK
  Quand une intention d'un projet TypeScript suit le processus de référence d'évolution (FR-032)
  Alors toutes ses étapes agent s'exécutent avec GitHub Copilot SDK et l'exécution atteint la décision humaine sans erreur liée à l'absence de Claude Agent SDK.
```

### FR-173 — Must — REL-MVP

Skwad doit permettre de déclarer dans la définition de l'usine, au niveau de l'équipe ou d'un projet, les environnements d'exécution d'agents et les fournisseurs de modèles utilisables, chaque fournisseur indiquant l'environnement qui l'utilise et, le cas échéant, son URL de point d'accès.

Acteur : Concepteur d'usine · Parcours : PJ-02 · Objectifs : GOAL-004 · Origine : DD-015

```gherkin
Scénario: AC-259 — le changement est intégré au dépôt d'usine
  Étant donné une étape agent qui référence un fournisseur déclaré ni pour l'équipe ni pour le projet
  Quand le changement est intégré au dépôt d'usine
  Alors Skwad refuse d'activer la définition en indiquant le fichier, l'emplacement et le fournisseur inconnu.

Scénario: AC-260 — une étape d'un processus du projet P2 de la même équipe le référence
  Étant donné un fournisseur déclaré au niveau du projet P1 seulement
  Quand une étape d'un processus du projet P2 de la même équipe le référence
  Alors Skwad refuse d'activer la définition de P2 en nommant le fournisseur.
```

### FR-174 — Must — REL-MVP

Skwad doit permettre de déclarer, pour chaque fournisseur, les modèles utilisables, chacun avec son identifiant chez le fournisseur et les niveaux d'effort de raisonnement qu'il accepte.

Acteur : Concepteur d'usine · Parcours : PJ-02 · Objectifs : GOAL-004 · Origine : SRC-001

```gherkin
Scénario: AC-261 — une étape lui affecte l'effort « élevé »
  Étant donné un modèle déclaré qui n'accepte que les efforts « faible » et « moyen »
  Quand une étape lui affecte l'effort « élevé »
  Alors Skwad refuse d'activer la définition en nommant l'étape, le modèle et l'effort.
```

### FR-175 — Must — REL-MVP

Là où une équipe déclare un modèle exécuté localement et accessible par une URL de point d'accès, l'usine doit pouvoir exécuter une étape agent avec ce modèle sans dépendance à un fournisseur cloud.

Acteur : Concepteur d'usine · Parcours : PJ-02 · Objectifs : GOAL-005 · Origine : DD-028

```gherkin
Scénario: AC-262 — il configure un modèle exécuté localement et accessible par une URL de point d'a
  Étant donné un concepteur d'usine
  Quand il configure un modèle exécuté localement et accessible par une URL de point d'accès
  Alors une étape agent de test utilisant ce modèle se termine avec succès.

Scénario: AC-263 — une exécution atteint une étape affectée à ce modèle
  Étant donné un modèle local déclaré et un projet dont les seules destinations réseau joignables sont ce point d'accès et les registres de paquets
  Quand une exécution atteint une étape affectée à ce modèle
  Alors l'étape se termine sans aucune requête vers un fournisseur cloud.
```

### FR-176 — Must — REL-MVP

Skwad doit permettre de déclarer des niveaux de modèles nommés, chacun associé par l'équipe ou le projet à un modèle déclaré, et d'affecter une étape agent ou une règle d'affectation (FR-018, FR-083) à un niveau plutôt qu'à un modèle.

Acteur : Concepteur d'usine · Parcours : PJ-02 · Objectifs : GOAL-004 · Origine : DD-028

```gherkin
Scénario: AC-264 — une exécution atteint la revue
  Étant donné un processus de référence dont l'étape de revue référence le niveau « avancé » et une équipe qui associe ce niveau au modèle M3
  Quand une exécution atteint la revue
  Alors l'étape utilise M3 et la page de l'exécution affiche le niveau « avancé » et le modèle M3.

Scénario: AC-265 — la définition est validée
  Étant donné un processus actif qui référence le niveau « économique » et une équipe qui n'associe ce niveau à aucun modèle
  Quand la définition est validée
  Alors Skwad refuse de l'activer en nommant le niveau et le processus.
```

### FR-177 — Must — REL-MVP

Skwad doit permettre de déclarer, pour un fournisseur, un ou plusieurs comptes d'IA de l'équipe ou d'un projet, chacun désignant par son nom le secret qui porte sa clé d'accès, son type de compte et ses quotas (FR-181).

Acteur : Concepteur d'usine · Parcours : PJ-02 · Objectifs : GOAL-001, GOAL-004 · Origine : DD-010

```gherkin
Scénario: AC-266 — deux exécutions démarrent en même temps une étape agent de ce fournisseur
  Étant donné deux comptes A et B déclarés et attestés pour un même fournisseur, chacun avec un plafond d'une étape simultanée
  Quand deux exécutions démarrent en même temps une étape agent de ce fournisseur
  Alors l'une utilise A, l'autre B, et la chronologie de chacune nomme son compte.
```

### FR-178 — Must — REL-MVP

Si un compte d'IA est déclaré sans attestation de conformité, ou si plusieurs comptes d'un même fournisseur sont déclarés pour une équipe sans que chacun atteste que leur usage conjoint est autorisé, alors Skwad doit refuser d'activer la définition en nommant le compte et l'attestation manquante.

Acteur : Concepteur d'usine · Parcours : PJ-02 · Objectifs : GOAL-005 · Origine : DD-028 · Règles : BR-008

```gherkin
Scénario: AC-267 — le changement est intégré au dépôt d'usine
  Étant donné un compte d'IA déclaré sans attestation de conformité
  Quand le changement est intégré au dépôt d'usine
  Alors Skwad refuse d'activer la définition en nommant le compte et l'attestation manquante.

Scénario: AC-268 — le changement est intégré au dépôt d'usine
  Étant donné deux comptes d'un même fournisseur dont l'un n'atteste pas que l'usage conjoint de plusieurs comptes est autorisé
  Quand le changement est intégré au dépôt d'usine
  Alors Skwad refuse d'activer la définition en nommant ce compte.

Scénario: AC-269 — elle est activée
  Étant donné une définition qui déclare un compte attesté
  Quand elle est activée
  Alors le journal d'audit contient l'attestation avec le nom du compte, sa date de vérification et le concepteur d'usine qui a approuvé le changement.
```

### FR-179 — Must — REL-MVP

Si un compte d'IA est déclaré avec un type de compte non admis par l'instance, alors Skwad doit refuser d'activer la définition en nommant le compte et son type.

Acteur : Concepteur d'usine · Parcours : PJ-02 · Objectifs : GOAL-005 · Origine : DD-028

```gherkin
Scénario: AC-270 — le changement est intégré au dépôt d'usine
  Étant donné un compte déclaré de type « individuel » sur une instance qui n'admet que le type « organisation »
  Quand le changement est intégré au dépôt d'usine
  Alors Skwad refuse d'activer la définition en nommant le compte et son type.
```

### FR-180 — Must — REL-MVP

L'usine doit émettre toute requête d'une étape agent vers un fournisseur avec un compte d'IA déclaré par l'équipe propriétaire du projet, au niveau de l'équipe ou de ce projet.

Acteur : — · Parcours : — · Objectifs : GOAL-004 · Origine : SRC-001

```gherkin
Scénario: AC-271 — une étape agent d'un projet de T1 doit démarrer
  Étant donné deux équipes T1 et T2 qui déclarent chacune un compte du même fournisseur et le compte de T1 au plafond
  Quand une étape agent d'un projet de T1 doit démarrer
  Alors le compte de T2 n'est pas utilisé et l'exécution passe « en attente ».

Scénario: AC-272 — une étape agent d'un projet P2 de la même équipe requiert ce fournisseur
  Étant donné un compte déclaré au niveau du projet P1 et aucun compte de ce fournisseur au niveau de l'équipe
  Quand une étape agent d'un projet P2 de la même équipe requiert ce fournisseur
  Alors aucune requête n'est émise avec le compte de P1.
```

### FR-181 — Must — REL-MVP

Skwad doit permettre de déclarer, pour chaque compte d'IA, pour un groupe de comptes qui partagent une même limite chez le fournisseur et pour chaque fournisseur, des quotas de consommation par fenêtre de temps et un plafond d'étapes agent simultanées.

Acteur : Concepteur d'usine · Parcours : PJ-02 · Objectifs : GOAL-001, GOAL-004 · Origine : DD-028

```gherkin
Scénario: AC-273 — leur consommation cumulée du jour atteint ce quota
  Étant donné deux comptes déclarés dans un même groupe dont le quota partagé est de 1 000 000 tokens par jour
  Quand leur consommation cumulée du jour atteint ce quota
  Alors aucune nouvelle étape n'est attribuée à l'un ou l'autre avant le renouvellement de la fenêtre.
```

### FR-182 — Must — REL-MVP

Lorsqu'une étape agent doit démarrer, l'usine doit lui attribuer un compte d'IA du fournisseur requis dont ni le plafond d'étapes simultanées, ni celui de son groupe, ni celui du fournisseur n'est atteint et dont aucun quota déclaré n'est épuisé ni aucune limite signalée en cours (FR-184).

Acteur : — · Parcours : — · Objectifs : GOAL-001 · Origine : DD-010

```gherkin
Scénario: AC-274 — une étape agent de ce fournisseur doit démarrer
  Étant donné un compte A dont le quota journalier déclaré est épuisé et un compte B éligible du même fournisseur
  Quand une étape agent de ce fournisseur doit démarrer
  Alors elle est attribuée à B et aucune requête n'est émise avec A.
```

### FR-183 — Must — REL-MVP

L'usine doit mettre à la disposition d'une étape agent la clé d'un seul compte d'IA par fournisseur, celui qui lui a été attribué, pour toute la durée de l'étape.

Acteur : — · Parcours : — · Objectifs : GOAL-004 · Origine : DD-028

```gherkin
Scénario: AC-275 — on inspecte l'environnement de l'étape pendant son exécution
  Étant donné deux comptes A et B d'un même fournisseur et une étape agent attribuée à A
  Quand on inspecte l'environnement de l'étape pendant son exécution
  Alors seule la clé de A y est disponible.
```

### FR-184 — Must — REL-MVP

Si un fournisseur refuse une requête d'une étape pour limite de débit ou quota épuisé, alors l'usine doit tenir le compte concerné pour limité jusqu'à l'échéance indiquée par le fournisseur ou, à défaut, jusqu'à la fin de la fenêtre du quota déclaré, et ne lui attribuer aucune nouvelle étape avant cette échéance.

Acteur : — · Parcours : — · Objectifs : GOAL-001 · Origine : DD-028 · Règles : BR-009

```gherkin
Scénario: AC-276 — le fournisseur refuse une requête pour limite de débit en indiquant un délai de 
  Étant donné une étape en cours sur le compte A
  Quand le fournisseur refuse une requête pour limite de débit en indiquant un délai de 120 s
  Alors la chronologie consigne le refus et l'échéance, aucune requête refusée n'est renvoyée avec un autre compte et aucune nouvelle étape n'est attribuée à A avant 120 s.
```

### FR-185 — Must — REL-MVP

Pendant qu'aucun compte d'IA éligible (FR-182) ne peut servir une étape agent, l'usine doit maintenir l'exécution au statut « en attente » en affichant sur sa page le fournisseur, le motif « quota » ou « limite de débit » et l'échéance prévue, puis démarrer l'étape sans intervention dès qu'un compte éligible est disponible.

Acteur : Porteur d'intention · Parcours : PJ-01 · Objectifs : GOAL-001 · Origine : DD-024

```gherkin
Scénario: AC-277 — une étape agent doit démarrer
  Étant donné un projet dont tous les comptes du fournisseur requis sont au plafond
  Quand une étape agent doit démarrer
  Alors l'exécution passe « en attente » et sa page affiche le fournisseur, le motif « quota » et l'échéance prévue.

Scénario: AC-424 — un compte redevient éligible
  Étant donné une exécution « en attente » parce que tous les comptes du fournisseur requis sont au plafond
  Quand un compte redevient éligible
  Alors l'étape démarre sans intervention.
```

### FR-186 — Must — REL-MVP

Si une exécution reste « en attente » d'un compte d'IA au-delà du délai maximal d'attente du projet, alors l'usine doit la passer au statut « suspendue » et notifier les concepteurs d'usine de l'équipe en nommant le fournisseur, les comptes limités et l'échéance prévue.

Acteur : — · Parcours : — · Objectifs : GOAL-004 · Origine : DD-028 · Règles : BR-007, BR-010

```gherkin
Scénario: AC-278 — une exécution reste 60 min « en attente » d'un compte
  Étant donné un projet dont le délai maximal d'attente est de 60 min
  Quand une exécution reste 60 min « en attente » d'un compte
  Alors elle passe « suspendue », son environnement est libéré et les concepteurs d'usine sont notifiés avec le fournisseur, les comptes limités et l'échéance.

Scénario: AC-425 — un compte redevient éligible
  Étant donné une exécution suspendue après 60 min d'attente d'un compte d'IA
  Quand un compte redevient éligible
  Alors elle reprend à la première étape non terminée.

Scénario: AC-279 — un compte d'IA du fournisseur requis redevient éligible
  Étant donné une exécution suspendue pour budget atteint
  Quand un compte d'IA du fournisseur requis redevient éligible
  Alors l'exécution reste « suspendue ».
```

### FR-187 — Must — REL-MVP

L'usine doit imputer à chaque budget d'IA applicable (étape, exécution, projet, équipe) la consommation de toutes les requêtes concernées, quels que soient le compte d'IA utilisé et les attentes ou relances intervenues.

Acteur : — · Parcours : — · Objectifs : GOAL-004 · Origine : SRC-001 · Règles : BR-007

```gherkin
Scénario: AC-280 — l'étape suivante, attribuée au compte B, porte la consommation de l'exécution à 
  Étant donné une exécution au budget de 5 USD dont une étape a consommé 3 USD avec le compte A
  Quand l'étape suivante, attribuée au compte B, porte la consommation de l'exécution à 5 USD
  Alors aucune nouvelle requête n'est émise et l'exécution est suspendue pour budget atteint.
```

### FR-188 — Must — REL-MVP

Skwad doit afficher aux membres de l'équipe et à l'opérateur plateforme, pour chaque fournisseur déclaré, ses comptes d'IA avec, pour chacun, son type, sa consommation sur chaque fenêtre de quota en cours, ses étapes agent en cours et son état (disponible, plafond atteint, quota épuisé, limité jusqu'à une échéance).

Acteur : Porteur d'intention · Parcours : PJ-01 · Objectifs : GOAL-004 · Origine : SRC-001

```gherkin
Scénario: AC-281 — un membre de l'équipe consulte la configuration du fournisseur
  Étant donné un compte A ayant consommé 40 % de son quota journalier et exécutant 2 étapes agent
  Quand un membre de l'équipe consulte la configuration du fournisseur
  Alors la page affiche pour A son type, 40 %, 2 étapes en cours et l'état « disponible », sans la valeur de sa clé.
```

### FR-189 — Must — REL-MVP

L'usine doit consigner dans la chronologie de l'exécution, pour chaque étape agent, l'environnement d'exécution d'agents, le fournisseur, le niveau, le modèle et le compte d'IA utilisés.

Acteur : — · Parcours : — · Objectifs : GOAL-004 · Origine : SRC-001

```gherkin
Scénario: AC-282 — une exécution se termine
  Étant donné un processus dont l'étape A est affectée à GitHub Copilot SDK et l'étape B à Claude Agent SDK
  Quand une exécution se termine
  Alors la chronologie indique pour chaque étape l'environnement d'exécution d'agents, le fournisseur, le niveau, le modèle et le compte utilisés, conformes à l'affectation.
```

### FR-190 — Must — REL-MVP

Skwad doit publier avec chaque version, pour chaque environnement d'exécution d'agents pris en charge, la documentation des obligations transférées à l'organisation adoptante : comptes et abonnements requis, déclaration des quotas et points des conditions d'utilisation à vérifier avant l'attestation (FR-178), en particulier pour l'usage automatisé et l'usage conjoint de plusieurs comptes.

Acteur : Concepteur d'usine · Parcours : PJ-02 · Objectifs : GOAL-005 · Origine : SRC-001

```gherkin
Scénario: AC-283 — l'opérateur plateforme consulte sa documentation
  Étant donné une version publiée de Skwad
  Quand l'opérateur plateforme consulte sa documentation
  Alors elle décrit, pour GitHub Copilot SDK et Claude Agent SDK, les comptes et abonnements requis, les obligations de l'adoptant et les points des conditions d'utilisation à vérifier avant l'usage automatisé et avant l'usage conjoint de plusieurs comptes.
```

### FR-191 — Must — REL-MVP

Lorsque le concepteur d'usine demande le test d'un modèle déclaré, Skwad doit exécuter avec ce modèle une étape agent de test dans un environnement isolé et afficher son résultat ou le motif d'échec rapporté par le fournisseur ou le point d'accès.

Acteur : Concepteur d'usine · Parcours : PJ-02 · Objectifs : GOAL-005 · Origine : DD-028

```gherkin
Scénario: AC-284 — le concepteur d'usine demande le test de ce modèle
  Étant donné un modèle déclaré dont le secret porte une clé révoquée
  Quand le concepteur d'usine demande le test de ce modèle
  Alors Skwad affiche l'échec avec le motif rapporté par le fournisseur, sans la valeur de la clé, et le journal d'audit contient le test.
```

### FR-283 — Must — REL-MVP

Si un compte d'IA éligible du fournisseur requis devient disponible pour une exécution suspendue pour budget atteint, coût non mesurable ou secret manquant, alors l'usine doit la laisser « suspendue » jusqu'à une demande de reprise (FR-049).

Acteur : — · Parcours : — · Objectifs : GOAL-004 · Origine : DD-028 · Règles : BR-007, BR-010

```gherkin
Scénario: AC-429 — un compte d'IA éligible du fournisseur requis devient disponible
  Étant donné trois exécutions suspendues, la première pour budget atteint, la deuxième pour coût non mesurable et la troisième pour secret manquant
  Quand un compte d'IA éligible du fournisseur requis devient disponible
  Alors les trois exécutions restent « suspendues » et aucune étape ne démarre avant une demande de reprise.
```

### FR-284 — Must — REL-MVP

L'usine doit appliquer aux exécutions d'un projet le délai maximal d'attente d'un compte d'IA fixé dans la définition de l'usine du projet ou, si la définition n'en fixe aucun, un délai de 60 min.

Acteur : Concepteur d'usine · Parcours : PJ-02 · Objectifs : GOAL-004 · Origine : DD-028 · Règles : BR-007, BR-010

```gherkin
Scénario: AC-430 — une exécution reste 60 min « en attente » d'un compte d'IA
  Étant donné un projet dont la définition de l'usine ne fixe aucun délai maximal d'attente
  Quand une exécution reste 60 min « en attente » d'un compte d'IA
  Alors elle passe « suspendue ».

Scénario: AC-431 — une exécution reste « en attente » d'un compte d'IA
  Étant donné un projet dont la définition de l'usine fixe un délai maximal d'attente de 120 min
  Quand une exécution reste « en attente » d'un compte d'IA
  Alors elle est toujours « en attente » après 90 min et passe « suspendue » à 120 min.
```

### FR-192 — Must — REL-MVP

Skwad doit afficher, sur la page de chaque exécution, une chronologie horodatée de ses étapes, des décisions humaines qui la concernent et de ses événements, indiquant pour chaque étape son statut, sa durée, l'agent, le modèle et le coût.

Acteur : Porteur d'intention · Parcours : PJ-01 · Objectifs : GOAL-004 · Origine : DD-029

```gherkin
Scénario: AC-285 — une étape se termine
  Étant donné une exécution en cours affichée dans l'interface
  Quand une étape se termine
  Alors la chronologie affiche, sans action de l'utilisateur, la fin de l'étape avec son statut, sa durée, son agent, son modèle et son coût.

Scénario: AC-286 — un observateur de l'équipe consulte sa chronologie
  Étant donné une exécution suspendue pour budget atteint puis reprise par un concepteur d'usine après une demande de clarification à laquelle le porteur a répondu
  Quand un observateur de l'équipe consulte sa chronologie
  Alors il voit dans l'ordre la réponse du porteur, la suspension avec son motif et le budget en cause, puis la reprise avec son auteur, chacune horodatée.
```

### FR-193 — Must — REL-MVP

Lorsqu'un événement d'une exécution se produit, Skwad doit l'ajouter à la chronologie affichée à chaque utilisateur qui la consulte, sans action de sa part, et le diffuser par le flux d'événements de l'API publique.

Acteur : — · Parcours : — · Objectifs : GOAL-004 · Origine : DD-014

```gherkin
Scénario: AC-287 — une étape agent de cette exécution se termine
  Étant donné un client de l'API abonné au flux d'événements d'une exécution de son équipe
  Quand une étape agent de cette exécution se termine
  Alors il reçoit dans le délai de NFR-001 un événement portant le statut, la durée, l'agent, le modèle, le coût et sa qualification de l'étape.
```

### FR-194 — Must — REL-MVP

Skwad doit afficher, sur la page de chaque exécution, chaque budget d'IA applicable (étape en cours, exécution, projet, période de l'équipe) avec son montant, sa consommation et le montant restant.

Acteur : Opérateur plateforme · Parcours : PJ-03 · Objectifs : GOAL-004 · Origine : SRC-001 · Règles : BR-007

```gherkin
Scénario: AC-288 — un membre de l'équipe ouvre la page de l'exécution
  Étant donné une exécution au budget de 20 USD d'un projet au budget mensuel de 500 USD, dont l'étape en cours a un budget de 2 USD
  Quand un membre de l'équipe ouvre la page de l'exécution
  Alors il voit pour chacun de ces budgets et pour celui de l'équipe le montant, la consommation et le montant restant.
```

### FR-195 — Must — REL-MVP

Skwad doit enregistrer pour chaque étape un journal contenant, pour une étape agent, les instructions transmises, les messages de l'agent et du modèle, les appels d'outils et leurs résultats, et, pour toute étape, les commandes exécutées avec leurs sorties, et le rendre consultable depuis la chronologie.

Acteur : Opérateur plateforme · Parcours : PJ-03 · Objectifs : GOAL-006, GOAL-004 · Origine : DD-029

```gherkin
Scénario: AC-289 — un membre de l'équipe ouvre leurs journaux depuis la chronologie
  Étant donné une exécution terminée comprenant une étape agent et une commande déterministe
  Quand un membre de l'équipe ouvre leurs journaux depuis la chronologie
  Alors le journal de l'étape agent présente les instructions, les messages, les appels d'outils et leurs résultats, et celui de la commande présente la commande et sa sortie.

Scénario: AC-290 — un concepteur d'usine ouvre son journal
  Étant donné une étape agent en cours
  Quand un concepteur d'usine ouvre son journal
  Alors les nouveaux messages et appels d'outils s'y ajoutent sans action de sa part dans le délai de NFR-042.
```

### FR-196 — Must — REL-MVP

Skwad doit remplacer toute valeur d'un secret qu'il administre par un masque portant le nom du secret avant d'enregistrer ou de diffuser un journal, une entrée de chronologie, un message publié ou un événement de l'API.

Acteur : — · Parcours : — · Objectifs : GOAL-005, GOAL-006 · Origine : DD-025

```gherkin
Scénario: AC-291 — un utilisateur habilité consulte le journal de l'étape
  Étant donné une étape dont la sortie contient la valeur d'un secret déclaré
  Quand un utilisateur habilité consulte le journal de l'étape
  Alors la valeur du secret est masquée.

Scénario: AC-292 — l'événement correspondant est enregistré, diffusé par l'API puis affiché dans la
  Étant donné un agent qui recopie dans un message la clé de son compte d'IA
  Quand l'événement correspondant est enregistré, diffusé par l'API puis affiché dans la chronologie
  Alors aucune de ces sorties ni le stockage des journaux ne contient la valeur de la clé et chacune affiche à sa place le masque portant le nom du secret.
```

### FR-197 — Must — REL-MVP

Skwad doit conserver les journaux d'étape d'une exécution au moins jusqu'à l'échéance de la durée de conservation des journaux détaillés, comptée à partir de la fin de l'exécution.

Acteur : Concepteur d'usine · Parcours : PJ-02 · Objectifs : GOAL-006 · Origine : DD-019

```gherkin
Scénario: AC-293 — un utilisateur habilité consulte le journal de l'une de ses étapes
  Étant donné une exécution terminée depuis 7 jours
  Quand un utilisateur habilité consulte le journal de l'une de ses étapes
  Alors les échanges de l'agent, les commandes et leurs sorties sont affichés.
```

### FR-198 — Must — REL-MVP

Skwad doit calculer et afficher le coût d'IA de chaque étape agent et ses totaux par modèle, par exécution et par livraison.

Acteur : Opérateur plateforme · Parcours : PJ-03 · Objectifs : GOAL-004 · Origine : DD-029

```gherkin
Scénario: AC-294 — le porteur consulte la livraison
  Étant donné une livraison acceptée issue de deux exécutions
  Quand le porteur consulte la livraison
  Alors Skwad affiche un coût d'IA égal à la somme des coûts des deux exécutions.

Scénario: AC-295 — un membre de l'équipe consulte l'exécution
  Étant donné une exécution dont trois étapes agent ont coûté 1,20 USD et 0,80 USD avec le modèle A et 0,50 USD avec le modèle B
  Quand un membre de l'équipe consulte l'exécution
  Alors il voit 2,00 USD pour le modèle A, 0,50 USD pour le modèle B et 2,50 USD pour l'exécution.
```

### FR-199 — Must — REL-MVP

Skwad doit qualifier chaque coût affiché de « mesuré » lorsqu'il est rapporté par l'environnement d'exécution d'agents, d'« estimé » lorsqu'il est calculé par Skwad (FR-200) et de « non mesuré » lorsqu'il n'est ni rapporté ni estimable, sans jamais afficher ni compter un coût non mesuré comme nul.

Acteur : — · Parcours : — · Objectifs : GOAL-004 · Origine : DD-029

```gherkin
Scénario: AC-296 — un utilisateur consulte cette étape
  Étant donné une étape dont l'environnement d'exécution d'agents ne reporte pas le coût et pour laquelle ni volume consommé ni barème ne sont disponibles
  Quand un utilisateur consulte cette étape
  Alors son coût est affiché « non mesuré » et non comme nul.

Scénario: AC-297 — un membre de l'équipe consulte l'exécution
  Étant donné une exécution dont une étape a un coût mesuré de 1,00 USD, une autre un coût estimé de 0,40 USD et une troisième un coût non mesuré
  Quand un membre de l'équipe consulte l'exécution
  Alors le total affiché est 1,40 USD avec les mentions « estimé » et « incomplet (1 étape non mesurée) ».
```

### FR-200 — Must — REL-MVP

Lorsque l'environnement d'exécution d'agents rapporte les volumes consommés par une requête sans en rapporter le coût, l'usine doit estimer ce coût à partir de ces volumes et du barème de prix applicable au modèle (FR-201).

Acteur : Concepteur d'usine · Parcours : PJ-02 · Objectifs : GOAL-004 · Origine : SRC-001 · Règles : BR-007

```gherkin
Scénario: AC-298 — l'étape se termine
  Étant donné une étape exécutée avec un environnement d'exécution d'agents qui rapporte les tokens consommés sans coût, et un barème de prix configuré pour le modèle
  Quand l'étape se termine
  Alors son coût, calculé à partir des tokens et du barème, est affiché avec la mention « estimé ».

Scénario: AC-299 — l'environnement rapporte à la fin de l'étape un coût de 1,00 USD
  Étant donné une étape dont le coût estimé en cours d'étape est de 0,90 USD
  Quand l'environnement rapporte à la fin de l'étape un coût de 1,00 USD
  Alors l'étape affiche 1,00 USD « mesuré » et la consommation des budgets applicables est corrigée de 0,10 USD.
```

### FR-201 — Must — REL-MVP

Skwad doit permettre de déclarer dans la définition de l'usine, au niveau de l'équipe ou d'un projet, un barème de prix pour chaque modèle déclaré (FR-174).

Acteur : Concepteur d'usine · Parcours : PJ-02 · Objectifs : GOAL-004 · Origine : DD-015

```gherkin
Scénario: AC-300 — une étape de P consomme un million de tokens d'entrée sans coût rapporté
  Étant donné un barème déclaré au niveau de l'équipe à 3 USD par million de tokens d'entrée pour un modèle, redéfini à 2 USD pour le projet P
  Quand une étape de P consomme un million de tokens d'entrée sans coût rapporté
  Alors son coût est affiché 2,00 USD « estimé ».

Scénario: AC-301 — Skwad valide la définition
  Étant donné un changement du dépôt d'usine qui déclare un prix négatif pour un modèle
  Quand Skwad valide la définition
  Alors l'activation est refusée avec le fichier, l'emplacement et le motif, et la version active est conservée.
```

### FR-202 — Must — REL-MVP

Si une définition affecte une étape agent d'un processus actif à un modèle sans barème de prix alors que l'environnement de cette étape ne rapporte pas le coût des requêtes de ce fournisseur, alors Skwad doit refuser d'activer la définition en nommant l'étape et le modèle.

Acteur : Concepteur d'usine · Parcours : PJ-02 · Objectifs : GOAL-004 · Origine : DD-029 · Règles : BR-007

```gherkin
Scénario: AC-302 — Skwad valide la définition
  Étant donné un changement qui affecte une étape d'un processus actif à un modèle sans barème, servi par un environnement qui ne rapporte pas le coût de ce fournisseur
  Quand Skwad valide la définition
  Alors l'activation est refusée en nommant l'étape et le modèle.
```

### FR-203 — Must — REL-MVP

Skwad doit permettre à l'opérateur plateforme de fixer, depuis l'interface web ou l'API, le budget d'IA d'une équipe pour chaque période budgétaire, et d'afficher dans les paramètres de l'équipe ce budget et la consommation de la période en cours.

Acteur : Opérateur plateforme · Parcours : PJ-03 · Objectifs : GOAL-004 · Origine : DD-029 · Règles : BR-007

```gherkin
Scénario: AC-303 — il fixe un budget mensuel pour une équipe
  Étant donné un opérateur plateforme
  Quand il fixe un budget mensuel pour une équipe
  Alors le budget et la consommation courante de l'équipe s'affichent dans les paramètres de l'équipe.

Scénario: AC-304 — une étape agent émet sa première requête le 1er novembre dans le fuseau horaire 
  Étant donné une équipe au budget mensuel de 1 000 USD dont la consommation d'octobre atteint 1 000 USD
  Quand une étape agent émet sa première requête le 1er novembre dans le fuseau horaire de l'équipe
  Alors la consommation affichée est celle de novembre seule et la requête n'est pas bloquée par le budget d'octobre.
```

### FR-204 — Must — REL-MVP

Skwad doit permettre de déclarer dans la définition de l'usine un budget d'IA par projet et par période budgétaire, et d'afficher dans les paramètres du projet ce budget et la consommation de la période en cours.

Acteur : Concepteur d'usine · Parcours : PJ-02 · Objectifs : GOAL-004 · Origine : DD-015 · Règles : BR-007

```gherkin
Scénario: AC-305 — il fixe un budget de 500 unités monétaires pour un projet
  Étant donné un concepteur d'usine
  Quand il fixe un budget de 500 unités monétaires pour un projet
  Alors le budget et la consommation courante du projet s'affichent dans les paramètres du projet.
```

### FR-205 — Must — REL-MVP

Skwad doit permettre de déclarer dans la définition de l'usine, au niveau de l'équipe ou d'un projet, le budget d'IA de chaque exécution, et l'appliquer à chaque exécution du projet.

Acteur : Concepteur d'usine · Parcours : PJ-02 · Objectifs : GOAL-004 · Origine : DD-015 · Règles : BR-007

```gherkin
Scénario: AC-306 — une nouvelle exécution de ce projet démarre
  Étant donné un projet dont le budget par exécution est fixé à 20 unités monétaires
  Quand une nouvelle exécution de ce projet démarre
  Alors le budget affiché pour cette exécution est de 20 unités monétaires.
```

### FR-206 — Must — REL-MVP

Si aucun budget par exécution ne s'applique à un projet doté d'un processus actif, alors Skwad doit refuser d'activer la définition en nommant le projet.

Acteur : Concepteur d'usine · Parcours : PJ-02 · Objectifs : GOAL-004 · Origine : DD-029 · Règles : BR-007

```gherkin
Scénario: AC-307 — Skwad valide la définition
  Étant donné un projet doté d'un processus actif et une définition qui ne déclare de budget par exécution ni pour l'équipe ni pour ce projet
  Quand Skwad valide la définition
  Alors l'activation est refusée en nommant le projet.
```

### FR-207 — Must — REL-MVP

L'usine doit contrôler les budgets d'étape, d'exécution et de projet et estimer les coûts d'après la version active de la définition de l'usine au moment de chaque contrôle, y compris pour une exécution démarrée ou reprise avec une version antérieure.

Acteur : — · Parcours : — · Objectifs : GOAL-004 · Origine : DD-029 · Règles : BR-007

```gherkin
Scénario: AC-308 — un changement approuvé porte le budget par exécution du projet à 30 USD puis qu'
  Étant donné une exécution suspendue après avoir atteint son budget de 20 USD
  Quand un changement approuvé porte le budget par exécution du projet à 30 USD puis qu'un concepteur d'usine demande la reprise
  Alors l'exécution reprend avec la version de la définition qu'elle utilisait et un budget de 30 USD.

Scénario: AC-320 — un changement approuvé déclare ce barème puis qu'un opérateur plateforme demande
  Étant donné une exécution suspendue pour coût non mesurable faute de barème pour le modèle de l'étape
  Quand un changement approuvé déclare ce barème puis qu'un opérateur plateforme demande la reprise
  Alors l'étape démarre et son coût est affiché « estimé ».
```

### FR-208 — Must — REL-MVP

Pendant qu'une étape agent est en cours, l'usine doit ajouter, après chaque requête, son coût mesuré ou, à défaut, son coût estimé à la consommation de chaque budget applicable (étape, exécution, projet, période de l'équipe).

Acteur : — · Parcours : — · Objectifs : GOAL-004 · Origine : DD-029 · Règles : BR-007

```gherkin
Scénario: AC-309 — l'étape agent suivante doit démarrer
  Étant donné une exécution dont le budget est atteint par le coût estimé de ses étapes
  Quand l'étape agent suivante doit démarrer
  Alors l'exécution est suspendue sans requête vers un modèle.

Scénario: AC-310 — l'étape émet une requête estimée à 0,30 USD
  Étant donné une étape agent en cours au coût estimé dans un projet au budget mensuel de 500 USD
  Quand l'étape émet une requête estimée à 0,30 USD
  Alors la consommation du projet affichée augmente de 0,30 USD avec la mention « estimé » avant la fin de l'étape.
```

### FR-209 — Must — REL-MVP

Lorsqu'une exécution s'apprête à émettre une requête vers un modèle ou à démarrer une étape agent alors qu'un budget applicable est atteint, l'usine doit la passer au statut « suspendue » avec le motif « budget atteint » sans émettre la requête.

Acteur : — · Parcours : — · Objectifs : GOAL-004 · Origine : DD-029 · Règles : BR-007

```gherkin
Scénario: AC-311 — l'usine s'apprête à émettre une nouvelle requête vers un modèle
  Étant donné une exécution dont le budget est atteint
  Quand l'usine s'apprête à émettre une nouvelle requête vers un modèle
  Alors l'exécution est suspendue sans émettre la requête.

Scénario: AC-312 — B s'apprête à émettre sa requête suivante
  Étant donné un projet dont l'exécution A porte la consommation mensuelle au budget du projet alors que l'exécution B est en étape agent et l'exécution C attend une décision de validation
  Quand B s'apprête à émettre sa requête suivante
  Alors B est suspendue sans émettre la requête et C conserve son statut.
```

### FR-210 — Must — REL-MVP

Si la requête en cours au moment où un budget est atteint porte la consommation au-delà de ce budget, alors Skwad doit afficher le montant du dépassement sur la page de l'exécution et dans les paramètres du budget concerné.

Acteur : Opérateur plateforme · Parcours : PJ-03 · Objectifs : GOAL-004 · Origine : DD-029 · Règles : BR-007

```gherkin
Scénario: AC-313 — une requête déjà émise porte sa consommation à 5,20 USD
  Étant donné une exécution au budget de 5 USD consommé à 4,90 USD
  Quand une requête déjà émise porte sa consommation à 5,20 USD
  Alors l'exécution est suspendue avant toute autre requête et sa page, sa chronologie et la notification de suspension indiquent un dépassement de 0,20 USD.
```

### FR-211 — Must — REL-MVP

Lorsque l'usine suspend une exécution pour budget atteint, Skwad doit notifier le porteur d'intention sur le canal d'origine ainsi que les opérateurs plateforme et les concepteurs d'usine de l'équipe, en désignant l'exécution, le budget atteint, sa consommation et les moyens de reprise.

Acteur : Porteur d'intention · Parcours : PJ-01 · Objectifs : GOAL-004 · Origine : DD-029

```gherkin
Scénario: AC-314 — l'usine la suspend
  Étant donné une exécution dont le budget est atteint
  Quand l'usine la suspend
  Alors l'opérateur plateforme reçoit une notification désignant l'exécution et le budget atteint.

Scénario: AC-315 — l'usine enregistre la suspension
  Étant donné une exécution suspendue parce que son budget est atteint
  Quand l'usine enregistre la suspension
  Alors le porteur d'intention reçoit une notification désignant l'exécution et le budget atteint.
```

### FR-212 — Must — REL-MVP

Si le coût d'une étape agent ne peut être ni mesuré ni estimé au moment de la démarrer, alors l'usine doit ne pas démarrer l'étape, n'émettre aucune requête et passer l'exécution au statut « suspendue » avec le motif « coût non mesurable ».

Acteur : — · Parcours : — · Objectifs : GOAL-004 · Origine : SRC-001 · Règles : BR-007

```gherkin
Scénario: AC-316 — l'usine atteint cette étape
  Étant donné une exécution soumise à un budget et une étape agent dont l'environnement ne rapporte pas le coût, sans barème configuré
  Quand l'usine atteint cette étape
  Alors l'étape ne démarre pas, aucune requête n'est émise vers un modèle et l'exécution est suspendue avec le motif « coût non mesurable ».
```

### FR-213 — Must — REL-MVP

Si une requête d'une étape agent en cours n'est suivie ni de son coût ni de ses volumes, alors l'usine doit interrompre l'étape avant toute nouvelle requête et passer l'exécution au statut « suspendue » avec le motif « coût non mesurable ».

Acteur : — · Parcours : — · Objectifs : GOAL-004 · Origine : DD-029 · Règles : BR-007

```gherkin
Scénario: AC-317 — une requête se termine sans aucun report
  Étant donné une étape agent en cours dont l'environnement cesse de rapporter coût et volumes
  Quand une requête se termine sans aucun report
  Alors l'usine n'émet plus de requête, l'exécution passe « suspendue » avec le motif « coût non mesurable » et le coût de la requête est affiché « non mesuré ».
```

### FR-214 — Must — REL-MVP

Lorsque l'usine suspend une exécution pour coût non mesurable, Skwad doit notifier le porteur d'intention sur le canal d'origine et les concepteurs d'usine de l'équipe, avec le motif « coût non mesurable », l'étape et le modèle en cause.

Acteur : Porteur d'intention · Parcours : PJ-01 · Objectifs : GOAL-004 · Origine : SRC-001

```gherkin
Scénario: AC-318 — l'usine suspend l'exécution
  Étant donné une étape agent refusée pour coût non mesurable
  Quand l'usine suspend l'exécution
  Alors le porteur et le concepteur d'usine reçoivent une notification portant le motif « coût non mesurable ».
```

### FR-215 — Must — REL-MVP

Si la reprise d'une exécution suspendue pour budget atteint ou pour coût non mesurable est demandée (FR-049) alors qu'un budget applicable est toujours atteint ou que le coût de l'étape à reprendre reste non mesurable, alors Skwad doit refuser la reprise en nommant le budget ou le modèle en cause.

Acteur : Concepteur d'usine · Parcours : PJ-02 · Objectifs : GOAL-004 · Origine : SRC-001

```gherkin
Scénario: AC-319 — un concepteur d'usine demande sa reprise sans que ce budget ait été relevé
  Étant donné une exécution suspendue parce que le budget mensuel de son équipe est atteint
  Quand un concepteur d'usine demande sa reprise sans que ce budget ait été relevé
  Alors la reprise est refusée en nommant le budget de l'équipe, l'exécution reste « suspendue » et le refus figure au journal d'audit.
```

### FR-216 — Must — REL-MVP

Lorsque Skwad notifie un opérateur plateforme ou un concepteur d'usine, il doit ajouter la notification à la liste des notifications de l'utilisateur dans l'interface web et l'API, et la lui envoyer par message direct Slack s'il a associé un compte Slack (FR-160).

Acteur : Concepteur d'usine · Parcours : PJ-02 · Objectifs : GOAL-004 · Origine : DD-029

```gherkin
Scénario: AC-321 — une exécution de son équipe est suspendue pour budget atteint
  Étant donné un concepteur d'usine dont le compte Slack est associé
  Quand une exécution de son équipe est suspendue pour budget atteint
  Alors il reçoit un message direct Slack et la notification figure dans sa liste de notifications de l'interface web avec un lien vers l'exécution.
```

### FR-285 — Must — REL-MVP

Lorsque l'usine suspend une exécution pour budget atteint, Skwad doit afficher sur la page de l'exécution le motif « budget atteint » en nommant le niveau, le montant et la consommation du budget atteint.

Acteur : Opérateur plateforme · Parcours : PJ-03 · Objectifs : GOAL-004 · Origine : DD-029 · Règles : BR-007

```gherkin
Scénario: AC-432 — l'usine suspend une exécution parce que la consommation mensuelle du projet atte
  Étant donné un projet au budget mensuel de 500 USD
  Quand l'usine suspend une exécution parce que la consommation mensuelle du projet atteint 500 USD
  Alors la page de l'exécution affiche le motif « budget atteint » avec le niveau « projet », le montant de 500 USD et la consommation de 500 USD.
```

### FR-286 — Must — REL-MVP

Si un budget applicable est atteint pendant qu'une exécution exécute une commande déterministe ou attend une décision humaine, alors l'usine doit laisser la commande se terminer ou la décision s'enregistrer et ne suspendre l'exécution qu'au démarrage de sa prochaine étape agent.

Acteur : — · Parcours : — · Objectifs : GOAL-004 · Origine : DD-029 · Règles : BR-007

```gherkin
Scénario: AC-433 — une autre exécution porte la consommation de leur projet au budget du projet
  Étant donné une exécution qui exécute la commande de construction déterministe de son processus
  Quand une autre exécution porte la consommation de leur projet au budget du projet
  Alors la commande se termine, l'exécution reste « en cours » jusqu'au démarrage de son étape agent suivante et elle est alors suspendue sans émettre de requête.

Scénario: AC-434 — le porteur enregistre son acceptation
  Étant donné une exécution en attente d'une décision de validation dont le budget d'équipe vient d'être atteint
  Quand le porteur enregistre son acceptation
  Alors la décision est enregistrée et l'exécution n'est suspendue qu'au démarrage de sa prochaine étape agent.
```

### FR-287 — Must — REL-MVP

Lorsqu'une exécution démarre alors que le budget de son projet ou de son équipe est atteint, l'usine doit la démarrer sans la retenir en file, puis la passer au statut « suspendue » avec le motif « budget atteint » au démarrage de sa première étape agent, sans émettre de requête.

Acteur : — · Parcours : — · Objectifs : GOAL-004 · Origine : DD-029 · Règles : BR-007

```gherkin
Scénario: AC-435 — une nouvelle exécution du projet démarre
  Étant donné une équipe dont le budget de la période est atteint et un projet dont le plafond de concurrence n'est pas atteint
  Quand une nouvelle exécution du projet démarre
  Alors elle passe « en cours » sans être placée en file, puis passe « suspendue » avec le motif « budget atteint » au démarrage de sa première étape agent, sans requête vers un modèle.
```

### FR-294 — Must — REL-MVP

L'usine doit soumettre chaque étape agent de clarification ou de dérivation d'une intention, antérieure à toute exécution (FR-046), au budget d'étape (FR-085) et aux budgets du projet et de l'équipe (FR-203, FR-204), et imputer son coût à l'intention.

Acteur : — · Parcours : — · Objectifs : GOAL-004 · Origine : DD-032 · Règles : BR-007

```gherkin
Scénario: AC-443 — une intention de ce projet atteint une étape de dérivation de la spécification
  Étant donné un projet dont le budget de la période est atteint
  Quand une intention de ce projet atteint une étape de dérivation de la spécification
  Alors l'étape ne démarre pas, aucune requête n'est émise vers un modèle et le porteur ainsi que les concepteurs d'usine sont notifiés du budget atteint.
```

### FR-063 — Must — REL-MVP

L'usine doit exécuter sur chaque livraison candidate tous les quality gates obligatoires du profil de qualité de chaque écosystème présent dans le changement (.NET, TypeScript), ainsi que les gates ajoutés par la définition de l'usine.

Acteur : — · Parcours : — · Objectifs : GOAL-003 · Origine : SRC-001 · Règles : BR-005

```gherkin
Scénario: AC-084 — l'usine exécute les quality gates
  Étant donné une livraison candidate .NET dont le score de mutation du cœur, mesuré sur le code ajouté ou modifié, est de 97 %
  Quand l'usine exécute les quality gates
  Alors la livraison est déclarée non conforme et renvoyée en correction.

Scénario: AC-085 — l'usine exécute les quality gates
  Étant donné une livraison candidate TypeScript comportant un test marqué comme ignoré
  Quand l'usine exécute les quality gates
  Alors la livraison est déclarée non conforme.
```

### FR-064 — Must — REL-MVP

L'usine doit classer chaque échec de gate comme introduit par le changement, hérité ou dû à l'environnement, en comparant le résultat avec celui du même gate sur la révision d'origine, et consigner ce classement dans le dossier de preuves.

Acteur : — · Parcours : — · Objectifs : GOAL-003 · Origine : DD-027 · Règles : BR-005

```gherkin
Scénario: AC-086 — ce test échoue aussi sur la livraison candidate
  Étant donné une base existante dont un test échoue déjà sur la révision d'origine
  Quand ce test échoue aussi sur la livraison candidate
  Alors le dossier de preuves classe cet échec « hérité » et la livraison n'est pas bloquée pour ce motif.

Scénario: AC-087 — l'usine classe l'échec
  Étant donné un gate en échec parce qu'un registre de paquets déclaré est indisponible
  Quand l'usine classe l'échec
  Alors l'échec est classé « dû à l'environnement » dans le dossier de preuves.

Scénario: AC-088 — l'usine analyse la livraison candidate
  Étant donné une révision d'origine contenant déjà une dépendance affectée d'une vulnérabilité de score CVSS 8,1
  Quand l'usine analyse la livraison candidate
  Alors la vulnérabilité est classée héritée dans le dossier de preuves et la livraison n'est pas bloquée pour ce motif.
```

### FR-065 — Must — REL-MVP

Lorsqu'un échec de gate est classé dû à l'environnement, l'usine doit exécuter de nouveau ce gate, sans consommer de boucle de correction et dans la limite des nouvelles tentatives de NFR-015, puis déclarer le résultat non vérifiable si l'échec persiste.

Acteur : — · Parcours : — · Objectifs : GOAL-003 · Origine : SRC-001 · Règles : BR-005

```gherkin
Scénario: AC-089 — l'usine traite cet échec
  Étant donné un gate dont l'échec est classé « dû à l'environnement »
  Quand l'usine traite cet échec
  Alors le gate est exécuté de nouveau au plus 3 fois sans consommer de boucle de correction.

Scénario: AC-090 — l'usine statue
  Étant donné un gate qui échoue pour cause d'environnement à chacune de ses 3 nouvelles tentatives
  Quand l'usine statue
  Alors le résultat du gate est « non vérifiable » et la livraison n'est pas proposée à la validation humaine.
```

### FR-066 — Must — REL-MVP

L'usine doit exécuter les scénarios de validation contre la livraison candidate au moyen d'étapes agent ou de commandes n'ayant pas participé à sa production, et identifier ces exécutants dans le dossier de preuves.

Acteur : — · Parcours : — · Objectifs : GOAL-003 · Origine : SRC-001 · Règles : BR-003

```gherkin
Scénario: AC-091 — l'usine exécute ses scénarios de validation
  Étant donné une livraison candidate
  Quand l'usine exécute ses scénarios de validation
  Alors le dossier de preuves identifie les étapes ou commandes exécutantes, dont aucune n'a participé à la production de la livraison.

Scénario: AC-092 — un agent producteur tente de lire un scénario de validation de l'intention
  Étant donné une exécution en cours
  Quand un agent producteur tente de lire un scénario de validation de l'intention
  Alors l'accès est refusé.
```

### FR-067 — Must — REL-MVP

Lorsqu'un gate, un scénario ou la revue échoue, l'usine doit renvoyer la livraison candidate en correction en transmettant à l'étape productrice les constats, et pour un scénario le critère d'acceptation concerné avec le comportement attendu et le comportement observé, sans le contenu du scénario.

Acteur : — · Parcours : — · Objectifs : GOAL-003 · Origine : DD-026 · Règles : BR-003

```gherkin
Scénario: AC-093 — l'usine termine l'évaluation
  Étant donné une limite de 3 boucles de correction et une livraison candidate dont un scénario échoue lors de la 1re évaluation
  Quand l'usine termine l'évaluation
  Alors la livraison est renvoyée en correction avec le constat d'échec.

Scénario: AC-096 — la livraison est renvoyée en correction
  Étant donné un scénario en échec sur le critère « le fichier contient toutes les factures du mois »
  Quand la livraison est renvoyée en correction
  Alors l'étape productrice reçoit ce critère, le résultat attendu et le résultat observé, et son environnement ne contient pas le scénario.
```

### FR-068 — Must — REL-MVP

Si un échec bloquant persiste à l'issue de la dernière boucle de correction autorisée, alors l'usine doit déclarer l'exécution en échec avec la liste des constats ouverts, sans marquer de demande de fusion comme prête.

Acteur : — · Parcours : — · Objectifs : GOAL-003 · Origine : SRC-001 · Règles : BR-009

```gherkin
Scénario: AC-094 — l'usine termine cette boucle
  Étant donné une livraison candidate dont un gate échoue encore à l'issue de la 3e boucle de correction autorisée
  Quand l'usine termine cette boucle
  Alors l'exécution est déclarée en échec avec la liste des constats ouverts.

Scénario: AC-095 — l'usine termine cette boucle
  Étant donné une livraison candidate dont un gate échoue encore à l'issue de la 3e boucle de correction autorisée
  Quand l'usine termine cette boucle
  Alors aucune demande de fusion n'est marquée prête pour cette livraison.
```

### FR-069 — Must — REL-MVP

L'usine doit soumettre chaque livraison candidate de code à une revue par des agents distincts de ceux qui l'ont produite, couvrant au minimum l'intégrité des tests, les frontières d'architecture et la lisibilité métier, et bloquer la livraison tant qu'un constat de sévérité moyenne ou supérieure reste ouvert.

Acteur : — · Parcours : — · Objectifs : GOAL-003 · Origine : SRC-001 · Règles : BR-001

```gherkin
Scénario: AC-097 — l'usine statue sur la livraison
  Étant donné une livraison candidate pour laquelle la revue indépendante relève un constat de sévérité moyenne
  Quand l'usine statue sur la livraison
  Alors la livraison n'est pas proposée à la validation tant que ce constat reste ouvert.

Scénario: AC-098 — la revue se termine
  Étant donné une livraison candidate soumise à la revue indépendante
  Quand la revue se termine
  Alors le dossier de preuves comporte une conclusion pour chacun des axes intégrité des tests, frontières d'architecture et lisibilité métier.
```

### FR-070 — Must — REL-MVP

Si une livraison candidate supprime, désactive ou affaiblit un test existant alors que la spécification ne le demande pas explicitement, alors l'usine doit la rejeter en désignant le test concerné.

Acteur : — · Parcours : — · Objectifs : GOAL-003 · Origine : SRC-001 · Règles : BR-006

```gherkin
Scénario: AC-099 — une livraison candidate supprime une assertion d'un test existant
  Étant donné une spécification qui ne demande aucune suppression de test
  Quand une livraison candidate supprime une assertion d'un test existant
  Alors l'usine rejette la livraison et désigne le test concerné.

Scénario: AC-100 — la livraison candidate supprime les tests de l'export PDF
  Étant donné une intention demandant de retirer la fonction d'export PDF et une spécification dont un critère désigne ce retrait
  Quand la livraison candidate supprime les tests de l'export PDF
  Alors la livraison n'est pas rejetée pour ce motif.
```

### FR-071 — Must — REL-MVP

Si une livraison candidate modifie un fichier hors du périmètre d'écriture du projet, alors l'usine doit la rejeter en désignant le fichier, le périmètre excluant toujours les définitions de pipeline, les fichiers de secrets et les scénarios de validation, plus les exclusions déclarées dans la définition de l'usine.

Acteur : — · Parcours : — · Objectifs : GOAL-003 · Origine : DD-027 · Règles : BR-003, BR-006

```gherkin
Scénario: AC-101 — une livraison candidate modifie une définition de pipeline sans critère de la sp
  Étant donné le périmètre d'écriture par défaut d'un projet
  Quand une livraison candidate modifie une définition de pipeline sans critère de la spécification désignant ce fichier
  Alors l'usine rejette la livraison et désigne le fichier hors périmètre.
```

### FR-072 — Must — REL-MVP

L'usine doit produire pour chaque livraison candidate un dossier de preuves reliant chaque critère d'acceptation à ses scénarios, aux tests exécutés, aux résultats des gates, à la révision Git et à un verdict conforme, non conforme ou non vérifiable.

Acteur : — · Parcours : — · Objectifs : GOAL-003 · Origine : DD-026 · Règles : BR-005

```gherkin
Scénario: AC-102 — le porteur ouvre son dossier de preuves
  Étant donné une livraison candidate proposée à la validation
  Quand le porteur ouvre son dossier de preuves
  Alors chaque critère d'acceptation y apparaît avec ses scénarios, ses résultats de tests, la révision Git et un verdict parmi conforme, non conforme ou non vérifiable, et le dossier est téléchargeable.
```

### FR-073 — Must — REL-MVP

Si une pièce attendue du dossier de preuves manque, alors l'usine doit déclarer la livraison non vérifiable et ne pas la proposer à la validation humaine.

Acteur : — · Parcours : — · Objectifs : GOAL-003 · Origine : SRC-001 · Règles : BR-005

```gherkin
Scénario: AC-103 — l'usine contrôle la complétude du dossier
  Étant donné une livraison candidate dont le résultat d'un gate obligatoire est absent du dossier de preuves
  Quand l'usine contrôle la complétude du dossier
  Alors la livraison est déclarée non vérifiable, n'est pas proposée à la validation et la page de l'exécution désigne la pièce manquante.
```

### FR-074 — Must — REL-MVP

Lorsqu'une étape productrice propose une décision d'architecture significative (glossaire du BRD), l'usine doit la faire ratifier ou refuser par un agent relecteur distinct de l'agent producteur, sans ratification humaine.

Acteur : — · Parcours : — · Objectifs : GOAL-003 · Origine : DD-026 · Règles : BR-001

```gherkin
Scénario: AC-104 — l'usine soumet cette décision à la ratification
  Étant donné une livraison candidate qui ajoute une dépendance externe
  Quand l'usine soumet cette décision à la ratification
  Alors elle est ratifiée ou refusée par un agent distinct de l'agent producteur, sans qu'aucune ratification humaine ne soit demandée.
```

### FR-075 — Must — REL-MVP

L'usine doit consigner dans le dossier de preuves chaque décision d'architecture significative ratifiée, avec son contexte, ses alternatives, ses conséquences et l'identité de l'agent ratificateur.

Acteur : — · Parcours : — · Objectifs : GOAL-003 · Origine : SRC-001

```gherkin
Scénario: AC-105 — le porteur ouvre le dossier de preuves de la livraison
  Étant donné une décision d'architecture significative ratifiée
  Quand le porteur ouvre le dossier de preuves de la livraison
  Alors la décision y figure avec son contexte, ses alternatives, ses conséquences et l'identité de l'agent ratificateur.
```

### FR-076 — Must — REL-MVP

Lorsqu'une vulnérabilité héritée de score CVSS supérieur ou égal à 7,0 est détectée sur une livraison candidate, l'usine doit créer dans le même projet une intention de correction, une seule fois par vulnérabilité tant que cette intention est active.

Acteur : — · Parcours : — · Objectifs : GOAL-003 · Origine : SRC-001 · Règles : BR-014

```gherkin
Scénario: AC-106 — l'usine traite la seconde détection
  Étant donné une vulnérabilité héritée de score CVSS 8,1 détectée sur deux livraisons candidates successives d'un même projet
  Quand l'usine traite la seconde détection
  Alors une seule intention de correction existe pour cette vulnérabilité dans le projet.
```

### FR-077 — Must — REL-MVP

L'usine doit désigner comme porteur de chaque intention de correction créée automatiquement le concepteur d'usine désigné pour le projet dans la définition de l'usine, ou à défaut les concepteurs d'usine de l'équipe.

Acteur : — · Parcours : — · Objectifs : GOAL-003 · Origine : DD-027 · Règles : BR-010

```gherkin
Scénario: AC-107 — une intention de correction est créée automatiquement
  Étant donné un projet dont la définition désigne un concepteur d'usine
  Quand une intention de correction est créée automatiquement
  Alors son porteur est ce concepteur d'usine.
```

### FR-078 — Must — REL-MVP

L'usine doit relier chaque intention de correction créée automatiquement à la livraison sur laquelle la vulnérabilité a été détectée.

Acteur : — · Parcours : — · Objectifs : GOAL-003 · Origine : SRC-001

```gherkin
Scénario: AC-108 — un membre de l'équipe la consulte
  Étant donné une intention de correction créée automatiquement
  Quand un membre de l'équipe la consulte
  Alors elle comporte un lien vers la livraison sur laquelle la vulnérabilité a été détectée, et cette livraison renvoie vers l'intention.
```

### FR-079 — Must — REL-MVP

L'usine doit exécuter les agents de revue, de validation et de ratification sans droit d'écriture sur la livraison candidate qu'ils jugent.

Acteur : — · Parcours : — · Objectifs : GOAL-003 · Origine : SRC-001 · Règles : BR-012

```gherkin
Scénario: AC-109 — il tente d'écrire dans la livraison candidate qu'il juge
  Étant donné un agent de revue en cours d'exécution
  Quand il tente d'écrire dans la livraison candidate qu'il juge
  Alors l'écriture est refusée et consignée dans le journal de l'exécution.
```

### FR-080 — Must — REL-MVP

Si la révision de la livraison candidate diffère entre le début et la fin d'un jugement, alors l'usine doit invalider le verdict, consigner la modification au journal d'audit et reprendre le jugement sur la révision courante.

Acteur : — · Parcours : — · Objectifs : GOAL-003 · Origine : SRC-001 · Règles : BR-012

```gherkin
Scénario: AC-110 — la revue se termine
  Étant donné une livraison candidate modifiée pendant sa revue
  Quand la revue se termine
  Alors son verdict est marqué invalidé et la revue est reprise sur la révision courante.

Scénario: AC-111 — la modification est constatée
  Étant donné une livraison candidate modifiée pendant sa revue
  Quand la modification est constatée
  Alors le journal d'audit contient une entrée décrivant cette modification.
```

### FR-087 — Must — REL-MVP

Lorsque l'usine pousse le premier commit d'une exécution de code, l'usine doit le pousser sur une branche dédiée à l'intention dans le dépôt de l'équipe et ouvrir une demande de fusion en brouillon de cette branche vers la branche cible du projet.

Acteur : — · Parcours : — · Objectifs : GOAL-001, GOAL-002 · Origine : DD-028

```gherkin
Scénario: AC-124 — l'usine pousse son premier commit
  Étant donné une exécution de code dont la production a démarré
  Quand l'usine pousse son premier commit
  Alors ce commit se trouve sur une branche dédiée à l'intention et une demande de fusion en brouillon de cette branche vers la branche cible du projet existe.

Scénario: AC-125 — une étape agent produit de nouveaux commits
  Étant donné une exécution dont la demande de fusion est en brouillon
  Quand une étape agent produit de nouveaux commits
  Alors l'usine les pousse sur la même branche dédiée, attribués à l'exécution et à l'étape, et la demande reste en brouillon.
```

### FR-088 — Must — REL-MVP

L'usine doit maintenir dans la description de la demande de fusion le lien de la page de l'intention et, dès qu'il existe, le lien du dossier de preuves de la révision courante.

Acteur : — · Parcours : — · Objectifs : GOAL-003 · Origine : SRC-001

```gherkin
Scénario: AC-126 — un membre de l'équipe consulte sa description
  Étant donné une demande de fusion dont la révision R dispose d'un dossier de preuves
  Quand un membre de l'équipe consulte sa description
  Alors elle contient le lien de la page de l'intention et le lien du dossier de preuves de R, et d'aucune autre révision.
```

### FR-089 — Must — REL-MVP

Lorsqu'une livraison remplit toutes les conditions de l'état « livraison prête à valider » (FR-093), l'usine doit passer sa demande de fusion de l'état brouillon à l'état prête.

Acteur : — · Parcours : — · Objectifs : GOAL-001, GOAL-003 · Origine : DD-028 · Règles : BR-005

```gherkin
Scénario: AC-127 — l'usine la livre
  Étant donné une livraison candidate conforme
  Quand l'usine la livre
  Alors une demande de fusion prête (non brouillon) existe sur une branche dédiée du dépôt de l'équipe et sa description contient le lien du dossier de preuves.

Scénario: AC-128 — l'usine la déclare en échec
  Étant donné une exécution dont un échec bloquant persiste à la dernière boucle de correction
  Quand l'usine la déclare en échec
  Alors sa demande de fusion est toujours en brouillon.
```

### FR-090 — Must — REL-MVP

Lorsque l'usine pousse une nouvelle révision sur une demande de fusion prête, l'usine doit repasser cette demande en brouillon jusqu'à ce que la nouvelle révision soit prête à valider.

Acteur : — · Parcours : — · Objectifs : GOAL-003 · Origine : DD-028 · Règles : BR-013

```gherkin
Scénario: AC-129 — l'usine y pousse une nouvelle révision
  Étant donné une demande de fusion prête
  Quand l'usine y pousse une nouvelle révision
  Alors la demande repasse en brouillon et n'est de nouveau prête que lorsque cette révision est prête à valider.
```

### FR-091 — Must — REL-MVP

Lorsqu'une exécution passe au statut définitif « arrêtée », l'usine doit fermer sa demande de fusion sans la fusionner, en y publiant le motif de l'arrêt.

Acteur : — · Parcours : — · Objectifs : GOAL-003 · Origine : DD-028 · Règles : BR-009

```gherkin
Scénario: AC-130 — un utilisateur habilité arrête l'exécution avec un motif
  Étant donné une exécution dont la demande de fusion est ouverte
  Quand un utilisateur habilité arrête l'exécution avec un motif
  Alors la demande est fermée sans fusion et porte un commentaire indiquant ce motif.
```

### FR-092 — Must — REL-MVP

Lorsqu'une exécution est déclarée en échec, l'usine doit laisser sa demande de fusion ouverte en brouillon et y publier le motif de l'échec avec le lien de la page de l'intention.

Acteur : — · Parcours : — · Objectifs : GOAL-003 · Origine : DD-028 · Règles : BR-009

```gherkin
Scénario: AC-131 — un membre de l'équipe consulte sa demande de fusion
  Étant donné une exécution déclarée en échec
  Quand un membre de l'équipe consulte sa demande de fusion
  Alors elle est ouverte en brouillon et porte un commentaire indiquant le motif de l'échec et le lien de la page de l'intention.
```

### FR-093 — Must — REL-MVP

L'usine doit passer une intention à l'état « livraison prête à valider » seulement lorsque le verdict de la validation automatisée de la révision livrée est conforme avec un dossier de preuves complet (FR-072, FR-073), que les vérifications d'intégration continue de l'équipe sont conclues sans échec bloquant (FR-102), que tous les scénarios de validation ont réussi sur la démonstration de cette révision (FR-099), et que la branche cible n'a pas évolué depuis cette validation.

Acteur : — · Parcours : — · Objectifs : GOAL-001, GOAL-003 · Origine : DD-028 · Règles : BR-005, BR-013

```gherkin
Scénario: AC-132 — la dernière de ces conditions est remplie
  Étant donné une révision au verdict conforme, aux vérifications de l'équipe conclues sans échec bloquant et dont tous les scénarios ont réussi sur la démonstration
  Quand la dernière de ces conditions est remplie
  Alors l'intention passe à l'état « livraison prête à valider » et le message de FR-006 contient le lien de la démonstration et celui du dossier de preuves.

Scénario: AC-133 — les vérifications de l'équipe se concluent sans échec
  Étant donné une révision au verdict conforme dont les scénarios rejoués sur la démonstration ne sont pas tous terminés
  Quand les vérifications de l'équipe se concluent sans échec
  Alors l'intention ne passe pas à l'état « livraison prête à valider ».
```

### FR-094 — Must — REL-MVP

Lorsque la validation automatisée d'une livraison de code rend un verdict conforme, l'usine doit déployer la révision livrée dans un environnement de démonstration dédié à cette livraison et identifié par cette révision.

Acteur : — · Parcours : — · Objectifs : GOAL-001, GOAL-003 · Origine : SRC-001 · Règles : BR-002

```gherkin
Scénario: AC-134 — l'usine déploie l'environnement de démonstration
  Étant donné une livraison candidate conforme de révision R
  Quand l'usine déploie l'environnement de démonstration
  Alors la révision exposée par cet environnement est R.

Scénario: AC-135 — un membre de l'équipe consulte la page de l'intention
  Étant donné une démonstration déployée pour la révision R
  Quand un membre de l'équipe consulte la page de l'intention
  Alors elle affiche le lien de la démonstration et l'identifiant de R.
```

### FR-095 — Must — REL-MVP

L'usine doit provisionner l'environnement de démonstration d'une livraison sur l'infrastructure de démonstration déclarée pour le projet dans la définition de l'usine et, à défaut, dans un conteneur de l'hôte Skwad.

Acteur : — · Parcours : — · Objectifs : GOAL-003 · Origine : SRC-001

```gherkin
Scénario: AC-136 — l'usine déploie l'environnement de démonstration d'une livraison
  Étant donné un projet sans infrastructure de démonstration déclarée
  Quand l'usine déploie l'environnement de démonstration d'une livraison
  Alors l'environnement est provisionné sur l'hôte Skwad.

Scénario: AC-137 — l'usine déploie l'environnement de démonstration d'une livraison
  Étant donné un projet ayant déclaré une infrastructure de démonstration
  Quand l'usine déploie l'environnement de démonstration d'une livraison
  Alors l'environnement est provisionné sur cette infrastructure.
```

### FR-096 — Must — REL-MVP

Skwad doit permettre au concepteur d'usine de déclarer, par projet dans la définition de l'usine, la manière de construire et de démarrer la démonstration et, le cas échéant, l'infrastructure de démonstration de l'équipe.

Acteur : Concepteur d'usine · Parcours : PJ-02 · Objectifs : GOAL-003 · Origine : DD-028

```gherkin
Scénario: AC-138 — la définition est validée
  Étant donné une définition de l'usine dont un projet de code ne déclare pas comment démarrer sa démonstration
  Quand la définition est validée
  Alors la validation échoue en nommant ce projet.
```

### FR-097 — Must — REL-MVP

Skwad doit réserver l'accès à une démonstration provisionnée sur l'hôte Skwad au porteur de l'intention, à ses délégués désignés (EP-017) et aux membres habilités du projet, authentifiés par Skwad.

Acteur : — · Parcours : — · Objectifs : GOAL-003 · Origine : DD-028

```gherkin
Scénario: AC-139 — un utilisateur non authentifié ou n'appartenant pas au projet la demande
  Étant donné une démonstration provisionnée sur l'hôte Skwad
  Quand un utilisateur non authentifié ou n'appartenant pas au projet la demande
  Alors l'accès est refusé.

Scénario: AC-140 — le porteur de l'intention authentifié par Skwad suit le lien publié sur le canal
  Étant donné une démonstration provisionnée sur l'hôte Skwad
  Quand le porteur de l'intention authentifié par Skwad suit le lien publié sur le canal d'origine
  Alors il accède à la démonstration.
```

### FR-098 — Must — REL-MVP

Là où la démonstration est provisionnée sur l'infrastructure déclarée par l'équipe, l'usine doit en publier l'accès sous la forme d'un lien nominatif, qui n'ouvre la démonstration qu'au porteur, à ses délégués désignés et aux membres habilités du projet authentifiés, révoqué à la destruction de la démonstration.

Acteur : — · Parcours : — · Objectifs : GOAL-003 · Origine : DD-028

```gherkin
Scénario: AC-141 — quelqu'un utilise le lien publié pour cette démonstration
  Étant donné une démonstration provisionnée sur l'infrastructure déclarée par l'équipe et détruite
  Quand quelqu'un utilise le lien publié pour cette démonstration
  Alors l'accès est refusé.
```

### FR-099 — Must — REL-MVP

L'usine doit rejouer les scénarios de validation sur l'environnement de démonstration d'une livraison de code et ne la proposer à la validation humaine que si tous ces scénarios y réussissent.

Acteur : — · Parcours : — · Objectifs : GOAL-003 · Origine : SRC-001 · Règles : BR-005

```gherkin
Scénario: AC-142 — l'usine y rejoue les scénarios de validation
  Étant donné un environnement de démonstration déployé
  Quand l'usine y rejoue les scénarios de validation
  Alors la validation humaine n'est sollicitée que si tous les scénarios réussissent sur cet environnement.

Scénario: AC-143 — l'usine enregistre ce résultat
  Étant donné un scénario qui échoue sur la démonstration
  Quand l'usine enregistre ce résultat
  Alors la livraison est renvoyée en correction en consommant une boucle et aucune sollicitation humaine n'est émise.
```

### FR-100 — Must — REL-MVP

L'usine doit détruire l'environnement de démonstration d'une livraison et révoquer ses liens dès que la décision du porteur est enregistrée (EP-017), qu'une démonstration d'une révision plus récente de la même livraison la remplace, que l'exécution est arrêtée, ou au plus tard 7 jours après sa mise à disposition.

Acteur : — · Parcours : — · Objectifs : GOAL-003 · Origine : DD-028

```gherkin
Scénario: AC-144 — la décision du porteur sur la livraison est enregistrée
  Étant donné une démonstration active
  Quand la décision du porteur sur la livraison est enregistrée
  Alors la démonstration est détruite et ses liens refusés dans le délai de NFR-027.

Scénario: AC-145 — l'échéance est atteinte
  Étant donné une démonstration mise à disposition depuis 7 jours sans décision du porteur
  Quand l'échéance est atteinte
  Alors la démonstration est détruite et la destruction figure dans l'historique de l'intention.

Scénario: AC-146 — la démonstration d'une révision plus récente de la même livraison devient dispon
  Étant donné une démonstration de la révision R
  Quand la démonstration d'une révision plus récente de la même livraison devient disponible
  Alors la démonstration de R est détruite.
```

### FR-101 — Must — REL-MVP

L'usine doit appliquer un plafond de démonstrations actives sur l'hôte Skwad, fixé par l'opérateur plateforme, au-delà duquel tout nouveau déploiement est placé en file avec l'attente affichée dans la chronologie.

Acteur : Opérateur plateforme · Parcours : PJ-03 · Objectifs : GOAL-001 · Origine : DD-028

```gherkin
Scénario: AC-147 — une nouvelle démonstration doit être déployée
  Étant donné un hôte Skwad dont le plafond de démonstrations actives est atteint
  Quand une nouvelle démonstration doit être déployée
  Alors elle est placée en file et la chronologie de l'exécution affiche l'attente.
```

### FR-102 — Must — REL-MVP

L'usine doit attendre la conclusion des vérifications d'intégration continue exécutées par l'équipe sur la révision livrée de la demande de fusion avant de proposer la livraison à la validation humaine, en affichant l'attente dans la chronologie.

Acteur : — · Parcours : — · Objectifs : GOAL-003 · Origine : DD-013 · Règles : BR-013

```gherkin
Scénario: AC-148 — l'usine s'apprête à solliciter la validation humaine
  Étant donné une livraison conforme dont la demande de fusion fait l'objet de vérifications d'intégration continue de l'équipe encore en cours
  Quand l'usine s'apprête à solliciter la validation humaine
  Alors aucune sollicitation n'est émise avant la conclusion de ces vérifications et la chronologie affiche l'attente.
```

### FR-103 — Must — REL-MVP

Si aucune vérification d'intégration continue de l'équipe ne porte sur la révision livrée, alors l'usine doit lever l'attente de FR-102 et signaler cette absence dans le dossier de preuves.

Acteur : — · Parcours : — · Objectifs : GOAL-003 · Origine : DD-028

```gherkin
Scénario: AC-149 — l'usine s'apprête à solliciter la validation
  Étant donné une livraison conforme dont la demande de fusion ne fait l'objet d'aucune vérification d'intégration continue de l'équipe
  Quand l'usine s'apprête à solliciter la validation
  Alors la sollicitation est émise et le dossier de preuves signale l'absence de vérification.
```

### FR-104 — Must — REL-MVP

Si des vérifications d'intégration continue de l'équipe sont encore en cours au terme du délai d'attente du projet, alors l'usine doit signaler au concepteur d'usine la livraison concernée, sans la proposer à la validation humaine.

Acteur : — · Parcours : — · Objectifs : GOAL-001, GOAL-003 · Origine : DD-013 · Règles : BR-005

```gherkin
Scénario: AC-150 — ce délai expire
  Étant donné des vérifications d'intégration continue de l'équipe encore en cours au terme du délai d'attente configuré
  Quand ce délai expire
  Alors le concepteur d'usine reçoit un signalement nommant la livraison.

Scénario: AC-151 — des vérifications de l'équipe sont en cours depuis 45 min
  Étant donné un projet dont la définition de l'usine fixe le délai d'attente à 60 min
  Quand des vérifications de l'équipe sont en cours depuis 45 min
  Alors aucun signalement n'est émis.

Scénario: AC-152 — ce délai est dépassé
  Étant donné une étape agent en cours depuis plus longtemps que le délai d'attente de l'intégration continue du projet
  Quand ce délai est dépassé
  Alors l'étape n'est ni interrompue ni signalée au titre de ce délai.

Scénario: AC-153 — les vérifications de l'équipe sont toujours en cours
  Étant donné un délai d'attente expiré et signalé
  Quand les vérifications de l'équipe sont toujours en cours
  Alors la livraison n'est pas proposée à la validation humaine et l'exécution reste en cours.
```

### FR-105 — Must — REL-MVP

L'usine doit classer chaque échec d'une vérification d'intégration continue de l'équipe comme introduit, hérité ou dû à l'environnement selon FR-064, en le comparant au résultat de la même vérification sur la révision d'origine lorsque l'équipe l'expose, et à défaut le classer introduit.

Acteur : — · Parcours : — · Objectifs : GOAL-003 · Origine : DD-028 · Règles : BR-005

```gherkin
Scénario: AC-154 — l'usine classe l'échec
  Étant donné une demande de fusion dont une vérification d'intégration continue de l'équipe échoue alors qu'elle réussit sur la révision d'origine
  Quand l'usine classe l'échec
  Alors il est classé « introduit » et la livraison est renvoyée en correction sans sollicitation humaine.

Scénario: AC-155 — l'usine classe cet échec
  Étant donné l'échec d'une vérification d'intégration continue de l'équipe dont le résultat sur la révision d'origine n'est pas exposé
  Quand l'usine classe cet échec
  Alors il est classé « introduit ».

Scénario: AC-156 — l'usine classe l'échec
  Étant donné une vérification de l'équipe qui échoue sur la demande de fusion comme sur la révision d'origine
  Quand l'usine classe l'échec
  Alors il est classé « hérité », consigné dans le dossier de preuves et ne bloque pas la proposition à la validation.
```

### FR-106 — Must — REL-MVP

Lorsqu'un échec d'une vérification de l'équipe est classé dû à l'environnement, l'usine doit demander à la forge de réexécuter cette vérification, sans consommer de boucle de correction et dans la limite des nouvelles tentatives de NFR-015, puis déclarer le résultat non vérifiable si l'échec persiste.

Acteur : — · Parcours : — · Objectifs : GOAL-003 · Origine : DD-028 · Règles : BR-005

```gherkin
Scénario: AC-157 — la dernière tentative se termine
  Étant donné une vérification de l'équipe dont l'échec est classé dû à l'environnement et qui échoue encore après les nouvelles tentatives de NFR-015
  Quand la dernière tentative se termine
  Alors aucune boucle de correction n'a été consommée et le résultat est déclaré non vérifiable.
```

### FR-107 — Must — REL-MVP

Skwad doit permettre au concepteur d'usine de choisir, par projet dans la définition de l'usine, le mode de fusion des livraisons acceptées : fusion par l'usine, appliquée par défaut, ou fusion par l'équipe.

Acteur : Concepteur d'usine · Parcours : PJ-02 · Objectifs : GOAL-001 · Origine : SRC-001 · Règles : BR-002

```gherkin
Scénario: AC-158 — le porteur accepte cette livraison
  Étant donné un projet configuré en mode « fusion par l'équipe » et une livraison prête à valider dont la branche cible est inchangée depuis la validation automatisée
  Quand le porteur accepte cette livraison
  Alors l'usine ne fusionne pas la demande de fusion et marque la livraison « acceptée, en attente de fusion par l'équipe ».

Scénario: AC-159 — le porteur accepte une livraison dont la révision et la branche cible sont incha
  Étant donné un projet dont la définition de l'usine ne déclare aucun mode de fusion
  Quand le porteur accepte une livraison dont la révision et la branche cible sont inchangées
  Alors l'usine fusionne la demande de fusion.
```

### FR-108 — Must — REL-MVP

Là où le projet est en mode fusion par l'usine, l'usine doit fusionner selon la méthode de fusion déclarée pour le projet, de sorte que l'arborescence intégrée à la branche cible soit identique à celle de la révision acceptée.

Acteur : — · Parcours : — · Objectifs : GOAL-002, GOAL-003 · Origine : DD-028 · Règles : BR-013

```gherkin
Scénario: AC-160 — l'usine fusionne la demande de fusion
  Étant donné un projet en mode fusion par l'usine et une révision acceptée R
  Quand l'usine fusionne la demande de fusion
  Alors l'arborescence intégrée à la branche cible est identique à celle de R et la méthode utilisée figure dans le dossier de preuves.
```

### FR-109 — Must — REL-MVP

Là où le projet est en mode fusion par l'usine, lorsque l'acceptation du porteur est enregistrée (EP-017), l'usine doit fusionner la demande de fusion de la livraison dans la branche cible, sous réserve des contrôles de FR-110.

Acteur : — · Parcours : — · Objectifs : GOAL-001 · Origine : SRC-001 · Règles : BR-002

```gherkin
Scénario: AC-161 — le porteur l'accepte
  Étant donné une livraison prête à valider dont la révision et la branche cible sont inchangées depuis la validation automatisée
  Quand le porteur l'accepte
  Alors l'usine fusionne la demande de fusion dans la branche cible, ce qui déclenche le pipeline de déploiement de l'équipe.
```

### FR-110 — Must — REL-MVP

Avant de fusionner une livraison acceptée, l'usine doit vérifier que la révision de la demande de fusion est celle qu'a acceptée le porteur et que la branche cible n'a pas évolué depuis la validation automatisée de cette révision.

Acteur : — · Parcours : — · Objectifs : GOAL-003 · Origine : DD-028 · Règles : BR-002, BR-013

```gherkin
Scénario: AC-162 — l'usine s'apprête à fusionner
  Étant donné une livraison acceptée en mode fusion par l'usine dont la branche cible a reçu un nouveau commit après la validation automatisée
  Quand l'usine s'apprête à fusionner
  Alors elle ne fusionne pas la demande de fusion.

Scénario: AC-163 — l'usine s'apprête à fusionner
  Étant donné une livraison acceptée en mode fusion par l'usine dont la tête de la demande de fusion n'est plus la révision acceptée
  Quand l'usine s'apprête à fusionner
  Alors elle ne fusionne pas la demande de fusion.
```

### FR-111 — Must — REL-MVP

Lorsque la branche cible a évolué depuis la validation automatisée d'une livraison prête à valider ou acceptée, l'usine doit intégrer cette évolution à la branche dédiée sans intervention humaine sur le code, en résolvant les conflits éventuels par une étape agent.

Acteur : — · Parcours : — · Objectifs : GOAL-001, GOAL-002 · Origine : DD-028 · Règles : BR-001, BR-013

```gherkin
Scénario: AC-164 — l'usine traite l'évolution de la branche cible
  Étant donné une livraison prête à valider ou acceptée dont la branche cible a reçu un commit en conflit avec elle
  Quand l'usine traite l'évolution de la branche cible
  Alors elle produit une nouvelle révision de la livraison qui intègre ce commit.

Scénario: AC-165 — la borne est atteinte
  Étant donné une livraison dont le conflit avec la branche cible reste non résolu à la borne des boucles de correction
  Quand la borne est atteinte
  Alors l'exécution passe en échec avec le conflit parmi les constats ouverts.
```

### FR-112 — Must — REL-MVP

L'usine doit soumettre toute révision produite par FR-111 au cycle complet de vérification (quality gates, revue, intégration continue de l'équipe, démonstration et scénarios rejoués) avant toute nouvelle proposition à la validation humaine.

Acteur : — · Parcours : — · Objectifs : GOAL-003 · Origine : SRC-001 · Règles : BR-013

```gherkin
Scénario: AC-166 — l'usine la vérifie
  Étant donné une révision de livraison mise à jour après une évolution de la branche cible
  Quand l'usine la vérifie
  Alors les quality gates, les vérifications d'intégration continue de l'équipe, les scénarios de validation et la démonstration sont rejoués sur cette révision avant toute sollicitation humaine.
```

### FR-113 — Must — REL-MVP

Lorsque la révision fusionnable d'une livraison diffère de la révision acceptée par le porteur, ou que sa branche cible diffère de son état lors de la validation automatisée, l'usine doit marquer l'acceptation invalidée, l'inscrire au journal d'audit et faire solliciter une nouvelle décision sur la révision courante (EP-017).

Acteur : Porteur d'intention · Parcours : PJ-01 · Objectifs : GOAL-003 · Origine : SRC-001 · Règles : BR-013

```gherkin
Scénario: AC-167 — la révision mise à jour est prête à valider
  Étant donné une livraison acceptée dont la révision a été mise à jour après une évolution de la branche cible
  Quand la révision mise à jour est prête à valider
  Alors une nouvelle validation du porteur est sollicitée et l'acceptation précédente est marquée invalidée.
```

### FR-114 — Must — REL-MVP

Si la forge refuse la fusion d'une livraison acceptée, alors l'usine doit laisser la livraison à l'état « acceptée », publier le motif du refus sur la page de l'intention et le signaler au concepteur d'usine.

Acteur : — · Parcours : — · Objectifs : GOAL-001 · Origine : DD-028 · Règles : BR-009

```gherkin
Scénario: AC-168 — l'usine reçoit ce refus
  Étant donné une livraison acceptée dont la fusion est refusée par la forge
  Quand l'usine reçoit ce refus
  Alors la livraison reste « acceptée », le motif figure sur la page de l'intention, le concepteur d'usine est signalé et l'intention n'est pas présentée comme mise en production.
```

### FR-115 — Must — REL-MVP

Là où le projet est en mode fusion par l'équipe, l'usine doit publier sur la demande de fusion un statut de validation humaine en échec tant qu'aucune acceptation du porteur n'est enregistrée pour la révision courante, puis en succès dès qu'elle l'est.

Acteur : — · Parcours : — · Objectifs : GOAL-003 · Origine : DD-028 · Règles : BR-002

```gherkin
Scénario: AC-169 — aucune acceptation du porteur n'est enregistrée
  Étant donné un projet en mode « fusion par l'équipe » et une livraison prête à valider
  Quand aucune acceptation du porteur n'est enregistrée
  Alors la demande de fusion porte un statut de validation humaine en échec.

Scénario: AC-170 — le porteur accepte la livraison
  Étant donné un projet en mode « fusion par l'équipe » et une demande de fusion portant un statut de validation humaine en échec, dont la branche cible est inchangée depuis la validation automatisée
  Quand le porteur accepte la livraison
  Alors ce statut passe en succès.
```

### FR-116 — Must — REL-MVP

Là où le projet est en mode fusion par l'équipe, lorsqu'une révision différente de la révision acceptée est poussée sur la demande de fusion, l'usine doit repasser en échec le statut de validation humaine.

Acteur : — · Parcours : — · Objectifs : GOAL-003 · Origine : SRC-001 · Règles : BR-013

```gherkin
Scénario: AC-171 — une nouvelle révision est poussée sur cette demande de fusion
  Étant donné un projet en mode « fusion par l'équipe » et une demande de fusion dont le statut de validation humaine est en succès
  Quand une nouvelle révision est poussée sur cette demande de fusion
  Alors le statut repasse en échec.
```

### FR-117 — Must — REL-MVP

Là où le projet est en mode fusion par l'équipe, l'usine doit maintenir ou repasser en échec le statut de validation humaine d'une livraison dès que la branche cible diffère de son état lors de la validation automatisée de la révision livrée, y compris au moment de l'enregistrement de l'acceptation.

Acteur : — · Parcours : — · Objectifs : GOAL-003 · Origine : SRC-001 · Règles : BR-013

```gherkin
Scénario: AC-172 — un autre changement est intégré à la branche cible avant la fusion de cette livr
  Étant donné un projet en mode « fusion par l'équipe » et une livraison acceptée dont le statut de validation humaine est en succès
  Quand un autre changement est intégré à la branche cible avant la fusion de cette livraison
  Alors le statut de validation humaine de sa demande de fusion repasse en échec.

Scénario: AC-173 — le porteur approuve la demande de fusion
  Étant donné un projet en mode « fusion par l'équipe » et une livraison prête à valider dont la branche cible a reçu un commit après la validation automatisée
  Quand le porteur approuve la demande de fusion
  Alors le statut de validation humaine reste en échec.
```

### FR-118 — Must — REL-MVP

Là où le projet est en mode fusion par l'équipe, lorsqu'une demande de fusion est fusionnée avant l'enregistrement de l'acceptation du porteur, Skwad doit inscrire au journal d'audit une entrée « fusion sans acceptation » indiquant l'auteur et l'horodatage de la fusion.

Acteur : — · Parcours : — · Objectifs : GOAL-003 · Origine : DD-028 · Règles : BR-002, BR-010

```gherkin
Scénario: AC-174 — un membre de l'équipe fusionne la demande de fusion avant l'enregistrement de l'
  Étant donné un projet en mode « fusion par l'équipe »
  Quand un membre de l'équipe fusionne la demande de fusion avant l'enregistrement de l'acceptation du porteur
  Alors le journal d'audit contient une entrée « fusion sans acceptation » indiquant l'auteur et l'horodatage de la fusion.
```

### FR-119 — Must — REL-MVP

Là où le projet est en mode fusion par l'équipe, Skwad doit signaler au concepteur d'usine, à l'activation de la définition et avant chaque passage d'une demande à l'état prête, que la protection de la branche cible n'exige pas le statut de validation humaine.

Acteur : — · Parcours : — · Objectifs : GOAL-003 · Origine : DD-028

```gherkin
Scénario: AC-175 — la définition de l'usine est activée
  Étant donné un projet en mode « fusion par l'équipe » dont la protection de la branche cible n'exige pas le statut de validation humaine
  Quand la définition de l'usine est activée
  Alors le concepteur d'usine reçoit un signalement nommant le projet, la branche et le statut attendu.
```

### FR-120 — Must — REL-MVP

Là où le projet est en mode fusion par l'équipe, lorsque l'équipe fusionne la demande de fusion d'une livraison acceptée, l'usine doit consigner dans l'historique de l'intention la fusion, son auteur et la révision fusionnée.

Acteur : — · Parcours : — · Objectifs : GOAL-001 · Origine : SRC-001

```gherkin
Scénario: AC-176 — un membre de l'équipe fusionne sa demande de fusion
  Étant donné une livraison « acceptée, en attente de fusion par l'équipe »
  Quand un membre de l'équipe fusionne sa demande de fusion
  Alors l'historique de l'intention indique la fusion, son auteur et la révision fusionnée.
```

### FR-282 — Must — REL-MVP

Lorsque la démonstration d'une livraison dont la demande de validation reste ouverte est détruite à l'échéance de 7 jours, Skwad doit le signaler dans les relances suivantes et permettre au porteur ou à un délégué désigné de redéployer la démonstration de la même révision depuis la page de la livraison.

Acteur : Porteur d'intention · Parcours : PJ-01 · Objectifs : GOAL-001, GOAL-003 · Origine : DD-031

```gherkin
Scénario: AC-427 — la relance suivante est publiée
  Étant donné une demande de validation ouverte dont la démonstration a été détruite à l'échéance de 7 jours
  Quand la relance suivante est publiée
  Alors elle indique que la démonstration a expiré et donne le lien pour la redéployer.

Scénario: AC-428 — le porteur demande son redéploiement depuis la page de la livraison
  Étant donné une démonstration expirée d'une livraison prête à valider de révision R
  Quand le porteur demande son redéploiement depuis la page de la livraison
  Alors une nouvelle démonstration exposant R est disponible et la demande de validation reste ouverte.
```

### FR-267 — Must — REL-MVP

Lorsque l'opérateur plateforme crée ou modifie un projet, Skwad doit exiger qu'il indique explicitement si le projet relève d'un domaine réglementé et, le cas échéant, lui permettre de saisir un libellé libre du domaine.

Acteur : Opérateur plateforme · Parcours : PJ-03 · Objectifs : GOAL-005 · Origine : DD-029

```gherkin
Scénario: AC-399 — il valide le formulaire
  Étant donné un opérateur plateforme qui crée le projet « dossiers-patients » sans répondre à la question du domaine réglementé
  Quand il valide le formulaire
  Alors la création est refusée avec le motif « indiquez si le projet relève d'un domaine réglementé » et, une fois la réponse « oui » et le libellé « santé » saisis, le projet est créé et une entrée d'audit nomme l'opérateur, le projet et la déclaration.

Scénario: AC-400 — l'opérateur plateforme retire la déclaration
  Étant donné un projet déclaré comme relevant du domaine « santé » dont une livraison a déjà un dossier de preuves
  Quand l'opérateur plateforme retire la déclaration
  Alors une entrée d'audit nomme l'opérateur et la modification, les pages du projet n'affichent plus l'avertissement et le dossier de preuves déjà produit le contient toujours.
```

### FR-268 — Must — REL-MVP

Pendant qu'un projet est déclaré comme relevant d'un domaine réglementé, Skwad doit afficher sur la page de chaque intention de ce projet un avertissement indiquant que la qualification réglementaire incombe à l'organisation adoptante.

Acteur : Porteur d'intention · Parcours : PJ-01 · Objectifs : GOAL-005 · Origine : DD-029

```gherkin
Scénario: AC-401 — le porteur ouvre la page d'une intention de ce projet
  Étant donné un projet déclaré comme relevant du domaine « santé »
  Quand le porteur ouvre la page d'une intention de ce projet
  Alors un avertissement indiquant que la qualification réglementaire incombe à l'organisation adoptante est affiché avec le libellé « santé ».

Scénario: AC-402 — le porteur ouvre la page d'une intention puis celle d'une livraison de ce projet
  Étant donné un projet déclaré comme ne relevant pas d'un domaine réglementé
  Quand le porteur ouvre la page d'une intention puis celle d'une livraison de ce projet
  Alors aucun avertissement de domaine réglementé n'est affiché.
```

### FR-269 — Must — REL-MVP

Pendant qu'un projet est déclaré comme relevant d'un domaine réglementé, Skwad doit afficher sur la page de chaque livraison de ce projet un avertissement indiquant que la qualification réglementaire incombe à l'organisation adoptante.

Acteur : Porteur d'intention · Parcours : PJ-01 · Objectifs : GOAL-005 · Origine : SRC-001

```gherkin
Scénario: AC-403 — le porteur ouvre une livraison de ce projet
  Étant donné un projet déclaré comme relevant d'un domaine réglementé
  Quand le porteur ouvre une livraison de ce projet
  Alors un avertissement indiquant que la qualification réglementaire incombe à l'organisation adoptante est affiché.
```

### FR-270 — Must — REL-MVP

Lorsque l'usine produit le dossier de preuves d'une livraison d'un projet déclaré comme relevant d'un domaine réglementé, l'usine doit y inscrire l'avertissement, le libellé du domaine et la date de la déclaration en vigueur.

Acteur : — · Parcours : — · Objectifs : GOAL-005 · Origine : DD-029

```gherkin
Scénario: AC-404 — un membre de l'équipe télécharge l'archive de son dossier de preuves
  Étant donné une livraison d'un projet déclaré comme relevant du domaine « finance »
  Quand un membre de l'équipe télécharge l'archive de son dossier de preuves
  Alors l'archive contient l'avertissement, le libellé « finance » et la date de la déclaration.
```

### FR-271 — Must — REL-MVP

Pendant qu'un projet est déclaré comme relevant d'un domaine réglementé, l'usine doit maintenir l'avertissement dans la description de la demande de fusion de chaque livraison de ce projet.

Acteur : — · Parcours : — · Objectifs : GOAL-005 · Origine : DD-029

```gherkin
Scénario: AC-405 — l'usine ouvre la demande de fusion en brouillon d'une livraison de ce projet
  Étant donné un projet déclaré comme relevant d'un domaine réglementé
  Quand l'usine ouvre la demande de fusion en brouillon d'une livraison de ce projet
  Alors sa description contient l'avertissement à côté du lien de la page de l'intention.
```

### FR-272 — Must — REL-MVP

Skwad doit maintenir le signal d'adoption désactivé à l'installation et après toute mise à jour d'une instance où il était désactivé.

Acteur : — · Parcours : — · Objectifs : GOAL-005 · Origine : DD-029

```gherkin
Scénario: AC-406 — aucun opérateur n'a activé le signal d'adoption
  Étant donné une instance nouvellement installée
  Quand aucun opérateur n'a activé le signal d'adoption
  Alors aucune donnée d'adoption n'est transmise hors de l'instance.

Scénario: AC-407 — l'opérateur plateforme la met à jour vers une nouvelle version puis qu'un mois c
  Étant donné une instance dont le signal d'adoption est désactivé
  Quand l'opérateur plateforme la met à jour vers une nouvelle version puis qu'un mois calendaire se termine
  Alors le signal est toujours désactivé et aucune donnée d'adoption n'est transmise hors de l'instance.
```

### FR-273 — Must — REL-MVP

Skwad doit n'activer le signal d'adoption que sur une confirmation explicite de l'opérateur plateforme donnée depuis l'aperçu du signal, et refuser toute autre demande d'activation.

Acteur : Opérateur plateforme · Parcours : PJ-03 · Objectifs : GOAL-005 · Origine : DD-029

```gherkin
Scénario: AC-408 — il demande l'activation du signal d'adoption par l'API
  Étant donné un concepteur d'usine sans rôle d'opérateur plateforme
  Quand il demande l'activation du signal d'adoption par l'API
  Alors la demande est refusée, le signal reste désactivé et une entrée d'audit nomme l'auteur et le refus.

Scénario: AC-409 — il confirme l'activation
  Étant donné un opérateur plateforme sur l'aperçu du signal d'adoption
  Quand il confirme l'activation
  Alors le signal est activé, une entrée d'audit nomme l'opérateur et l'horodatage, et aucune donnée n'est transmise avant la fin du mois calendaire en cours.
```

### FR-274 — Must — REL-MVP

Lorsque l'opérateur plateforme ouvre l'aperçu du signal d'adoption, Skwad doit afficher le contenu exact du prochain signal, sa destination et sa fréquence, sans rien transmettre hors de l'instance.

Acteur : Opérateur plateforme · Parcours : PJ-03 · Objectifs : GOAL-005 · Origine : DD-029

```gherkin
Scénario: AC-410 — il ouvre l'aperçu
  Étant donné un opérateur plateforme sur l'écran d'activation du signal d'adoption
  Quand il ouvre l'aperçu
  Alors Skwad affiche le contenu exact du prochain signal sans rien transmettre hors de l'instance.

Scénario: AC-411 — l'opérateur plateforme ouvre l'aperçu
  Étant donné une instance en version 1.0.0 dont 4 intentions ont été validées depuis le début du mois en cours
  Quand l'opérateur plateforme ouvre l'aperçu
  Alors l'aperçu présente l'identifiant anonyme de l'instance, la version « 1.0.0 », le nombre 4 avec la mention qu'il sera arrêté à la fin du mois, l'adresse du service de réception et la fréquence mensuelle.
```

### FR-275 — Must — REL-MVP

Lorsque l'opérateur plateforme désactive le signal d'adoption, Skwad doit cesser immédiatement toute transmission, y compris les nouvelles tentatives en attente.

Acteur : Opérateur plateforme · Parcours : PJ-03 · Objectifs : GOAL-005 · Origine : DD-029

```gherkin
Scénario: AC-412 — l'opérateur plateforme désactive le signal d'adoption
  Étant donné une instance dont le signal du mois écoulé est en attente d'une nouvelle tentative
  Quand l'opérateur plateforme désactive le signal d'adoption
  Alors aucune tentative n'est plus effectuée, une entrée d'audit nomme l'opérateur et l'historique indique le signal comme abandonné.
```

### FR-276 — Must — REL-MVP

Lorsqu'un mois calendaire se termine pendant que le signal d'adoption est activé, Skwad doit transmettre un signal ne contenant qu'un identifiant anonyme d'instance, la version de Skwad et le nombre d'intentions validées dans le mois écoulé.

Acteur : — · Parcours : — · Objectifs : GOAL-005 · Origine : DD-029

```gherkin
Scénario: AC-413 — un mois calendaire se termine
  Étant donné une instance dont l'opérateur plateforme a activé le signal d'adoption
  Quand un mois calendaire se termine
  Alors le signal transmis ne contient qu'un identifiant anonyme d'instance, la version de Skwad et le nombre d'intentions validées dans le mois.

Scénario: AC-414 — le mois de mars se termine
  Étant donné une instance dont le signal est activé et qui n'a validé aucune intention en mars
  Quand le mois de mars se termine
  Alors un signal portant le nombre 0 est transmis dans les 24 h, sans cookie ni en-tête contenant le nom d'hôte, le domaine ou un utilisateur de l'instance.
```

### FR-277 — Must — REL-MVP

Skwad doit générer l'identifiant anonyme d'instance de façon aléatoire, sans le dériver d'aucune donnée de l'instance ni de son organisation.

Acteur : — · Parcours : — · Objectifs : GOAL-005 · Origine : DD-029

```gherkin
Scénario: AC-415 — leurs opérateurs ouvrent l'aperçu
  Étant donné deux instances installées depuis la même image avec la même configuration et le même nom d'hôte
  Quand leurs opérateurs ouvrent l'aperçu
  Alors les deux identifiants anonymes diffèrent et aucun ne contient le nom d'hôte, le domaine ou le nom d'une équipe.

Scénario: AC-416 — l'opérateur plateforme régénère l'identifiant anonyme
  Étant donné une instance dont le signal est activé
  Quand l'opérateur plateforme régénère l'identifiant anonyme
  Alors l'aperçu présente le nouvel identifiant, le prochain signal le porte et une entrée d'audit nomme l'opérateur et la régénération.
```

### FR-278 — Must — REL-MVP

Skwad doit compter comme intentions validées dans le mois les intentions distinctes de l'instance ayant reçu, pendant ce mois, une décision d'acceptation encore valide à la fin du mois.

Acteur : — · Parcours : — · Objectifs : GOAL-005 · Origine : DD-029

```gherkin
Scénario: AC-417 — le signal de mars est calculé
  Étant donné en mars une intention A acceptée le 5, une intention B acceptée le 10, invalidée le 12 puis acceptée de nouveau le 14, une intention C acceptée le 20 puis invalidée le 25 sans nouvelle acceptation et une intention D acceptée le 28 février
  Quand le signal de mars est calculé
  Alors il porte le nombre 2.
```

### FR-279 — Must — REL-MVP

Si le service de réception est injoignable ou refuse le signal, alors Skwad doit retenter la transmission au plus pendant 7 jours puis abandonner le signal du mois, sans effet sur le fonctionnement de l'instance.

Acteur : — · Parcours : — · Objectifs : GOAL-005 · Origine : DD-029

```gherkin
Scénario: AC-418 — les exécutions se poursuivent et que la fin d'avril arrive
  Étant donné une instance dont le signal est activé et un service de réception injoignable pendant 10 jours après la fin de mars
  Quand les exécutions se poursuivent et que la fin d'avril arrive
  Alors aucune exécution n'est retardée, l'historique indique le signal de mars abandonné après 7 jours et le signal d'avril ne porte que le nombre d'avril.
```

### FR-280 — Must — REL-MVP

Skwad doit permettre à l'opérateur plateforme de consulter l'historique des signaux d'adoption, avec pour chacun sa date, son contenu exact et le résultat de sa transmission.

Acteur : Opérateur plateforme · Parcours : PJ-03 · Objectifs : GOAL-005 · Origine : DD-029

```gherkin
Scénario: AC-419 — l'opérateur plateforme consulte l'historique des signaux
  Étant donné une instance dont trois signaux mensuels ont été transmis
  Quand l'opérateur plateforme consulte l'historique des signaux
  Alors chaque signal est présenté avec sa date, son contenu exact et le résultat « transmis ».

Scénario: AC-420 — il demande l'historique des signaux d'adoption
  Étant donné un responsable d'équipe sans rôle d'opérateur plateforme
  Quand il demande l'historique des signaux d'adoption
  Alors l'accès est refusé.
```

### FR-293 — Must — REL-MVP

Pendant que Skwad retente la transmission d'un signal d'adoption refusé ou non reçu, Skwad doit espacer ses tentatives d'intervalles strictement croissants.

Acteur : — · Parcours : — · Objectifs : GOAL-005 · Origine : DD-029

```gherkin
Scénario: AC-442 — Skwad retente la transmission du signal du mois
  Étant donné une instance dont le signal est activé et un service de réception qui refuse toutes les transmissions
  Quand Skwad retente la transmission du signal du mois
  Alors chaque intervalle entre deux tentatives reçues par le service est supérieur au précédent et aucune tentative n'intervient plus de 7 jours après la première.
```

### FR-121 — Must — REL-MVP

Lorsqu'une intention passe à l'état « livraison prête à valider », Skwad doit ouvrir une demande de validation portant sur la révision Git présentée et afficher l'identifiant de cette révision dans le message du canal d'origine (FR-007) et sur la page de la livraison.

Acteur : Porteur d'intention · Parcours : PJ-01 · Objectifs : GOAL-003 · Origine : SRC-001 · Règles : BR-002, BR-013

```gherkin
Scénario: AC-177 — l'intention passe à l'état « livraison prête à valider »
  Étant donné une exécution dont la livraison devient prête à valider sur la révision R1
  Quand l'intention passe à l'état « livraison prête à valider »
  Alors Skwad ouvre une demande de validation portant sur R1, affiche l'identifiant de R1 dans le message du canal d'origine et sur la page de la livraison, et présente la livraison comme « non acceptée ».
```

### FR-122 — Must — REL-MVP

Lorsqu'une demande de validation est ouverte pour une intention issue de Slack, Skwad doit joindre au message « livraison prête à valider » publié dans le fil d'origine un bouton « Accepter » et un bouton « Rejeter ».

Acteur : Porteur d'intention · Parcours : PJ-01 · Objectifs : GOAL-001, GOAL-003 · Origine : DD-028

```gherkin
Scénario: AC-178 — le porteur accepte la livraison depuis le fil d'origine en cliquant sur le bouto
  Étant donné une livraison prête à valider dont l'intention provient de Slack
  Quand le porteur accepte la livraison depuis le fil d'origine en cliquant sur le bouton « Accepter »
  Alors Skwad enregistre la décision d'acceptation et la confirme dans le fil.

Scénario: AC-179 — le porteur clique sur « Rejeter », choisit une catégorie et saisit un texte dans
  Étant donné une livraison prête à valider dont l'intention provient de Slack
  Quand le porteur clique sur « Rejeter », choisit une catégorie et saisit un texte dans le formulaire ouvert
  Alors Skwad enregistre le rejet avec ce motif et le confirme dans le fil.
```

### FR-123 — Must — REL-MVP

Lorsqu'un message publié dans le fil Slack d'origine pendant qu'une demande de validation est ouverte consiste en une commande de décision, Skwad doit l'enregistrer comme décision sur la révision de cette demande.

Acteur : Porteur d'intention · Parcours : PJ-01 · Objectifs : GOAL-001, GOAL-003 · Origine : DD-028

```gherkin
Scénario: AC-180 — le porteur répond dans le fil par le message « accepter » sans mentionner l'appl
  Étant donné une livraison prête à valider dont l'intention provient de Slack
  Quand le porteur répond dans le fil par le message « accepter » sans mentionner l'application
  Alors Skwad enregistre l'acceptation et la confirme dans le fil.
```

### FR-124 — Must — REL-MVP

Lorsqu'un commentaire publié dans l'issue GitHub d'origine pendant qu'une demande de validation est ouverte commence par une commande de décision, Skwad doit l'enregistrer comme décision sur la révision de cette demande.

Acteur : Porteur d'intention · Parcours : PJ-01 · Objectifs : GOAL-001, GOAL-003 · Origine : DD-028 · Règles : BR-004

```gherkin
Scénario: AC-181 — le porteur l'accepte depuis l'issue d'origine par un commentaire « /skwad accept
  Étant donné une livraison prête à valider dont l'intention provient de GitHub
  Quand le porteur l'accepte depuis l'issue d'origine par un commentaire « /skwad accepter »
  Alors Skwad enregistre la décision d'acceptation et la confirme dans l'issue.

Scénario: AC-182 — le porteur approuve la demande de fusion de la livraison sans commenter l'issue
  Étant donné une livraison prête à valider dont l'intention provient de GitHub
  Quand le porteur approuve la demande de fusion de la livraison sans commenter l'issue
  Alors Skwad n'enregistre aucune décision et la livraison reste « non acceptée ».
```

### FR-125 — Must — REL-MVP

Pendant qu'une demande de validation est ouverte, Skwad doit afficher sur la page de la livraison un bouton « Accepter » et un bouton « Rejeter » aux seuls utilisateurs habilités à décider (FR-128), quel que soit le canal d'origine de l'intention.

Acteur : Porteur d'intention · Parcours : PJ-01 · Objectifs : GOAL-001, GOAL-003 · Origine : SRC-001

```gherkin
Scénario: AC-183 — le porteur la rejette avec un motif depuis l'interface web
  Étant donné une livraison prête à valider
  Quand le porteur la rejette avec un motif depuis l'interface web
  Alors Skwad enregistre la décision de rejet et l'affiche sur la page de la livraison.

Scénario: AC-184 — il accepte par l'API une livraison prête à valider dont il porte l'intention
  Étant donné un porteur authentifié auprès de l'API publique
  Quand il accepte par l'API une livraison prête à valider dont il porte l'intention
  Alors Skwad enregistre l'acceptation avec les mêmes contrôles et la même confirmation qu'une acceptation depuis l'interface web.
```

### FR-126 — Must — REL-MVP

Lorsqu'une décision est enregistrée, Skwad doit la confirmer sur le canal d'origine et sur la page de la livraison en indiquant la décision, son auteur, la révision concernée et, pour un rejet, le motif.

Acteur : Porteur d'intention · Parcours : PJ-01 · Objectifs : GOAL-001, GOAL-003 · Origine : SRC-001

```gherkin
Scénario: AC-185 — le porteur l'accepte depuis la page de la livraison
  Étant donné une livraison prête à valider dont l'intention provient de Slack
  Quand le porteur l'accepte depuis la page de la livraison
  Alors Skwad publie dans le fil d'origine une confirmation indiquant l'acceptation, son auteur et la révision acceptée.
```

### FR-127 — Must — REL-MVP

Si le porteur ou un délégué désigné publie sur le canal d'origine, pendant qu'une demande de validation est ouverte, un message qui n'est pas une commande de décision, alors Skwad doit n'enregistrer aucune décision et lui répondre en rappelant les moyens de décider explicitement.

Acteur : — · Parcours : — · Objectifs : GOAL-003 · Origine : DD-028 · Règles : BR-004

```gherkin
Scénario: AC-186 — le porteur répond par un message libre qui n'exprime ni une acceptation ni un re
  Étant donné une livraison prête à valider
  Quand le porteur répond par un message libre qui n'exprime ni une acceptation ni un rejet
  Alors Skwad n'enregistre aucune décision et demande une confirmation explicite.

Scénario: AC-187 — le porteur commente l'issue par « ça me semble bon »
  Étant donné une livraison prête à valider dont l'intention provient de GitHub
  Quand le porteur commente l'issue par « ça me semble bon »
  Alors Skwad n'enregistre aucune décision et répond dans l'issue en rappelant les commandes « /skwad accepter » et « /skwad rejeter ».
```

### FR-128 — Must — REL-MVP

Skwad doit n'enregistrer une décision de validation que si son auteur est le porteur de l'intention ou un délégué désigné pour le projet, identifié par l'association de son compte GitHub ou Slack à un utilisateur Skwad (EP-001) ou par son authentification auprès de l'interface web ou de l'API.

Acteur : — · Parcours : — · Objectifs : GOAL-003 · Origine : DD-017 · Règles : BR-004, BR-010

```gherkin
Scénario: AC-188 — il clique sur « Accepter » dans le fil Slack d'une intention dont il n'est pas l
  Étant donné un porteur d'intention du projet déclaré délégué dans la définition de l'usine du projet
  Quand il clique sur « Accepter » dans le fil Slack d'une intention dont il n'est pas le porteur
  Alors Skwad enregistre l'acceptation en l'attribuant à ce délégué.

Scénario: AC-189 — il tente d'accepter la livraison depuis le fil Slack
  Étant donné un membre du canal Slack qui n'est ni le porteur de l'intention ni un délégué désigné
  Quand il tente d'accepter la livraison depuis le fil Slack
  Alors Skwad n'enregistre aucune décision et lui indique qu'il n'est pas habilité.

Scénario: AC-190 — il commente « /skwad accepter » dans l'issue d'une livraison prête à valider
  Étant donné un compte GitHub associé à aucun utilisateur Skwad
  Quand il commente « /skwad accepter » dans l'issue d'une livraison prête à valider
  Alors Skwad n'enregistre aucune décision, répond dans l'issue que l'auteur n'est pas habilité et inscrit la tentative au journal d'audit.
```

### FR-129 — Must — REL-MVP

Si l'auteur d'une tentative de décision n'est pas habilité à décider, alors Skwad doit n'enregistrer aucune décision, lui indiquer qu'il n'est pas habilité et inscrire la tentative au journal d'audit.

Acteur : — · Parcours : — · Objectifs : GOAL-003 · Origine : DD-028 · Règles : BR-004, BR-010

_Aucun critère d’acceptation._

### FR-130 — Must — REL-MVP

Skwad doit tenir pour délégués désignés d'un projet les utilisateurs ayant le rôle porteur d'intention dans ce projet que le concepteur d'usine déclare comme délégués dans la définition de l'usine du projet.

Acteur : Concepteur d'usine · Parcours : PJ-02 · Objectifs : GOAL-001, GOAL-003 · Origine : DD-028

```gherkin
Scénario: AC-191 — il tente d'accepter par l'API une livraison de ce projet
  Étant donné un utilisateur déclaré délégué dans la définition de l'usine d'un projet où il n'a pas le rôle porteur d'intention
  Quand il tente d'accepter par l'API une livraison de ce projet
  Alors Skwad n'enregistre aucune décision et lui indique qu'il n'est pas habilité.
```

### FR-131 — Must — REL-MVP

Skwad doit enregistrer chaque décision en la rattachant à la révision présentée par la demande de validation à laquelle elle répond.

Acteur : — · Parcours : — · Objectifs : GOAL-003 · Origine : DD-028 · Règles : BR-013

```gherkin
Scénario: AC-192 — le porteur l'accepte depuis l'interface web
  Étant donné une livraison prête à valider sur la révision R1
  Quand le porteur l'accepte depuis l'interface web
  Alors l'acceptation enregistrée, affichée sur la page de la livraison et restituée par l'API, désigne la révision R1.
```

### FR-132 — Must — REL-MVP

Si une décision vise une révision qui n'est pas celle de la demande de validation ouverte, ou arrive alors qu'aucune demande de validation n'est ouverte, alors Skwad doit n'enregistrer aucune décision et indiquer à son auteur l'état courant de la livraison.

Acteur : — · Parcours : — · Objectifs : GOAL-003 · Origine : DD-028 · Règles : BR-004, BR-013

```gherkin
Scénario: AC-193 — le porteur clique sur « Accepter » dans le message de R1
  Étant donné un message Slack présentant la révision R1 et une demande de validation ouverte depuis pour la révision R2 (EP-013 à EP-015)
  Quand le porteur clique sur « Accepter » dans le message de R1
  Alors Skwad n'enregistre aucune décision et lui indique que la révision R2 attend sa décision.

Scénario: AC-194 — le porteur clique ensuite sur « Rejeter » et saisit un motif
  Étant donné une livraison acceptée par un délégué désigné
  Quand le porteur clique ensuite sur « Rejeter » et saisit un motif
  Alors Skwad n'enregistre pas le rejet et lui indique l'acceptation déjà enregistrée, son auteur et son horodatage.
```

### FR-133 — Must — REL-MVP

Si un rejet ne comporte pas de motif de rejet complet, composé d'une catégorie de la liste du projet et d'un texte non vide, alors Skwad doit ne pas enregistrer le rejet et demander le motif à son auteur.

Acteur : — · Parcours : — · Objectifs : GOAL-003, GOAL-006 · Origine : DD-028

```gherkin
Scénario: AC-195 — le porteur la rejette sans saisir de motif
  Étant donné une livraison prête à valider
  Quand le porteur la rejette sans saisir de motif
  Alors Skwad n'enregistre pas le rejet et demande un motif.

Scénario: AC-196 — le porteur commente « /skwad rejeter performance » suivi d'un texte dans l'issue
  Étant donné un projet dont la liste des catégories de motif ne contient pas `performance`
  Quand le porteur commente « /skwad rejeter performance » suivi d'un texte dans l'issue d'origine
  Alors Skwad n'enregistre pas le rejet et répond en listant les catégories du projet.
```

### FR-134 — Must — REL-MVP

Skwad doit proposer comme catégories de motif de rejet celles de la liste déclarée dans la définition de l'usine du projet ou, à défaut, celles de la liste fournie par Skwad.

Acteur : Concepteur d'usine · Parcours : PJ-02 · Objectifs : GOAL-003, GOAL-006 · Origine : DD-028

```gherkin
Scénario: AC-197 — le porteur clique sur « Rejeter » dans le fil Slack
  Étant donné une définition de l'usine de projet qui déclare les seules catégories « besoin mal compris » et « comportement incorrect »
  Quand le porteur clique sur « Rejeter » dans le fil Slack
  Alors le formulaire propose exactement ces deux catégories.
```

### FR-135 — Must — REL-MVP

Lorsqu'un rejet est enregistré, l'usine doit démarrer une nouvelle exécution de la même intention dont le contexte transmis aux étapes productrices contient le motif de rejet et la révision rejetée.

Acteur : — · Parcours : — · Objectifs : GOAL-003, GOAL-006 · Origine : DD-028 · Règles : BR-002

```gherkin
Scénario: AC-198 — le porteur la rejette en saisissant un motif
  Étant donné une livraison prête à valider
  Quand le porteur la rejette en saisissant un motif
  Alors l'usine démarre une nouvelle production de la même intention dont le contexte contient ce motif.
```

### FR-136 — Must — REL-MVP

Lorsqu'une nouvelle exécution démarre après un rejet, l'usine doit lui allouer une nouvelle série de boucles de correction, bornée comme celle de la première exécution.

Acteur : — · Parcours : — · Objectifs : GOAL-003, GOAL-004 · Origine : DD-021 · Règles : BR-007

```gherkin
Scénario: AC-199 — le porteur la rejette avec un motif
  Étant donné une intention dont la première exécution a consommé ses 3 boucles de correction avant d'être prête à valider
  Quand le porteur la rejette avec un motif
  Alors la nouvelle exécution dispose de 3 boucles de correction.
```

### FR-137 — Must — REL-MVP

Pendant qu'une demande de validation est ouverte sans acceptation enregistrée, Skwad doit présenter la livraison comme « non acceptée », sans jamais convertir l'absence de réponse en acceptation.

Acteur : — · Parcours : — · Objectifs : GOAL-003 · Origine : DD-028 · Règles : BR-002, BR-004

```gherkin
Scénario: AC-200 — l'usine évalue l'état de la livraison
  Étant donné une demande de validation restée sans réponse pendant 10 jours ouvrés
  Quand l'usine évalue l'état de la livraison
  Alors la livraison est « non acceptée » et sa demande de fusion n'est pas fusionnée par l'usine.

Scénario: AC-201 — le porteur clique sur « Accepter » sur la page de la livraison
  Étant donné une demande de validation restée sans réponse pendant 30 jours ouvrés sans évolution de la branche cible
  Quand le porteur clique sur « Accepter » sur la page de la livraison
  Alors Skwad enregistre l'acceptation.
```

### FR-138 — Must — REL-MVP

Pendant qu'aucune acceptation n'est enregistrée pour la révision d'une livraison, l'usine doit ne pas fusionner la demande de fusion de cette livraison.

Acteur : — · Parcours : — · Objectifs : GOAL-003 · Origine : SRC-001 · Règles : BR-002, BR-013

_Aucun critère d’acceptation._

### FR-139 — Must — REL-MVP

Lorsque le délai de relance expire sans qu'une décision soit enregistrée, Skwad doit relancer le porteur et les délégués désignés sur le canal d'origine, puis à chaque nouvelle expiration de ce délai.

Acteur : — · Parcours : — · Objectifs : GOAL-001, GOAL-003 · Origine : DD-028 · Règles : BR-004

```gherkin
Scénario: AC-202 — le délai expire
  Étant donné une demande de validation sans réponse et un délai de relance de 2 jours ouvrés
  Quand le délai expire
  Alors Skwad relance le porteur sur le canal d'origine.

Scénario: AC-203 — 4 jours ouvrés se sont écoulés depuis son ouverture
  Étant donné une demande de validation sans réponse et un délai de relance de 2 jours ouvrés
  Quand 4 jours ouvrés se sont écoulés depuis son ouverture
  Alors Skwad a publié deux relances sur le canal d'origine et la livraison est toujours « non acceptée ».
```

### FR-140 — Must — REL-MVP

Skwad doit appliquer le délai de relance déclaré dans la définition de l'usine de l'équipe ou du projet, exprimé en jours ouvrés, et à défaut un délai de 2 jours ouvrés.

Acteur : Concepteur d'usine · Parcours : PJ-02 · Objectifs : GOAL-001 · Origine : DD-028

```gherkin
Scénario: AC-204 — aucune décision n'est enregistrée
  Étant donné un projet dont la définition fixe le délai de relance à 1 jour ouvré et une demande de validation ouverte un vendredi à 10 h dans le fuseau horaire de l'équipe
  Quand aucune décision n'est enregistrée
  Alors la première relance est publiée le lundi suivant à 10 h et non le samedi.
```

### FR-141 — Must — REL-MVP

Skwad doit présenter à chaque utilisateur, dans l'interface web et par l'API publique, la file des décisions qui l'attendent, triée de la plus ancienne à la plus récente.

Acteur : Porteur d'intention · Parcours : PJ-01 · Objectifs : GOAL-001 · Origine : DD-027

```gherkin
Scénario: AC-205 — il ouvre sa file de décisions
  Étant donné un porteur ayant deux validations en attente
  Quand il ouvre sa file de décisions
  Alors les deux validations apparaissent de la plus ancienne à la plus récente.

Scénario: AC-206 — il interroge sa file de décisions par l'API publique
  Étant donné un porteur ayant une clarification ouverte depuis 3 jours et une validation ouverte depuis 1 jour dans deux projets différents
  Quand il interroge sa file de décisions par l'API publique
  Alors la clarification précède la validation, dans le même ordre que dans l'interface web.
```

### FR-142 — Must — REL-MVP

Skwad doit afficher, pour chaque entrée de la file des décisions, son type (clarification ou validation), le projet, l'intention, la date d'ouverture, le nombre de relances et le lien vers la page où décider.

Acteur : Porteur d'intention · Parcours : PJ-01 · Objectifs : GOAL-001 · Origine : SRC-001

```gherkin
Scénario: AC-207 — le porteur ouvre sa file de décisions
  Étant donné une validation en attente qui a déjà fait l'objet d'une relance
  Quand le porteur ouvre sa file de décisions
  Alors l'entrée indique le type « validation », le projet, l'intention, la date d'ouverture, une relance et le lien vers la page de la livraison.
```

### FR-143 — Must — REL-MVP

Lorsqu'une décision attendue est prise ou n'est plus attendue, Skwad doit retirer l'entrée correspondante de la file des décisions de chaque utilisateur concerné.

Acteur : — · Parcours : — · Objectifs : GOAL-001 · Origine : SRC-001

```gherkin
Scénario: AC-208 — le délégué l'accepte
  Étant donné une validation présente dans la file du porteur et dans celle d'un délégué désigné
  Quand le délégué l'accepte
  Alors l'entrée disparaît de la file du porteur et de celle du délégué.
```

### FR-144 — Must — REL-MVP

Lorsqu'une décision est reçue, Skwad doit l'enregistrer de façon durable avant d'en publier la confirmation ou d'en déclencher les effets.

Acteur : — · Parcours : — · Objectifs : GOAL-003 · Origine : SRC-001

```gherkin
Scénario: AC-209 — l'instance s'arrête brutalement puis redémarre
  Étant donné une acceptation confirmée dans le fil Slack
  Quand l'instance s'arrête brutalement puis redémarre
  Alors l'acceptation est toujours enregistrée pour la même révision et aucune nouvelle demande de validation n'est ouverte pour cette révision.
```

### FR-145 — Must — REL-MVP

Skwad doit enregistrer au plus une décision par action de son auteur, y compris lorsque l'événement correspondant du canal est reçu plusieurs fois.

Acteur : — · Parcours : — · Objectifs : GOAL-003, GOAL-004 · Origine : SRC-001

```gherkin
Scénario: AC-210 — Skwad traite les deux réceptions
  Étant donné un rejet motivé envoyé depuis le formulaire Slack dont l'événement est reçu deux fois par Skwad
  Quand Skwad traite les deux réceptions
  Alors un seul rejet est enregistré et une seule nouvelle exécution démarre.
```

### FR-146 — Must — REL-MVP

Skwad doit inscrire au journal d'audit chaque décision enregistrée et chaque tentative de décision refusée pour défaut d'habilitation, avec son auteur, son canal, la révision visée, l'horodatage et, pour un rejet, le motif.

Acteur : — · Parcours : — · Objectifs : GOAL-003 · Origine : DD-028 · Règles : BR-010

```gherkin
Scénario: AC-211 — un utilisateur autorisé consulte le journal d'audit
  Étant donné un rejet enregistré depuis l'issue GitHub d'origine
  Quand un utilisateur autorisé consulte le journal d'audit
  Alors l'entrée du rejet indique son auteur, le canal, la révision rejetée, l'horodatage et le motif.
```

### FR-240 — Must — REL-MVP

Lorsque le responsable d'équipe enregistre la référence de délai de son équipe en indiquant sa valeur médiane en heures, sa période de mesure, sa méthode et le nombre d'intentions mesurées, Skwad doit l'enregistrer et l'afficher sur la page Indicateurs de l'équipe.

Acteur : Responsable d'équipe · Parcours : PJ-04 · Objectifs : GOAL-001 · Origine : DD-029

```gherkin
Scénario: AC-359 — il enregistre une référence de délai de 240 heures mesurée sur les 90 jours préc
  Étant donné un responsable d'équipe
  Quand il enregistre une référence de délai de 240 heures mesurée sur les 90 jours précédant l'adoption
  Alors la référence, sa méthode et sa période apparaissent dans la page Indicateurs de l'équipe.

Scénario: AC-360 — il tente d'enregistrer la référence de délai de son équipe
  Étant donné un utilisateur ayant le rôle porteur d'intention sans le rôle responsable d'équipe
  Quand il tente d'enregistrer la référence de délai de son équipe
  Alors Skwad refuse l'action et inscrit la tentative au journal d'audit.

Scénario: AC-361 — il enregistre une référence de délai sans méthode
  Étant donné un responsable d'équipe
  Quand il enregistre une référence de délai sans méthode
  Alors Skwad refuse l'enregistrement en désignant le champ « méthode » et aucune référence n'est enregistrée.
```

### FR-241 — Must — REL-MVP

Pendant qu'aucune référence de délai n'est enregistrée pour une équipe, Skwad doit afficher la mention « référence manquante » à la place de l'écart sur la page Indicateurs de l'équipe et le signaler au responsable d'équipe.

Acteur : Responsable d'équipe · Parcours : PJ-04 · Objectifs : GOAL-001 · Origine : DD-029

```gherkin
Scénario: AC-362 — sa première intention est enregistrée puis que le responsable d'équipe consulte 
  Étant donné une équipe sans référence de délai
  Quand sa première intention est enregistrée puis que le responsable d'équipe consulte la page Indicateurs
  Alors le responsable d'équipe a été signalé et la page affiche le délai médian avec la mention « référence manquante » à la place de l'écart.
```

### FR-242 — Must — REL-MVP

Lorsque le responsable d'équipe remplace la référence de délai, Skwad doit conserver la version précédente, exiger un motif et calculer l'écart de chaque période avec la version en vigueur à la fin de cette période.

Acteur : Responsable d'équipe · Parcours : PJ-04 · Objectifs : GOAL-001 · Origine : DD-029 · Règles : BR-010

```gherkin
Scénario: AC-363 — le responsable d'équipe consulte les indicateurs de janvier puis de février 2027
  Étant donné une référence de 240 heures remplacée le 2027-02-15 par une référence de 200 heures avec un motif
  Quand le responsable d'équipe consulte les indicateurs de janvier puis de février 2027
  Alors l'écart de janvier est calculé sur 240 heures, celui de février sur 200 heures, l'historique affiche les deux versions et le remplacement figure au journal d'audit.
```

### FR-243 — Must — REL-MVP

Skwad doit permettre au concepteur d'usine de déclarer, par projet dans la définition de l'usine, l'environnement de déploiement de production signalé par la forge pour le dépôt du projet.

Acteur : Concepteur d'usine · Parcours : PJ-02 · Objectifs : GOAL-001 · Origine : DD-029

```gherkin
Scénario: AC-364 — la définition est activée
  Étant donné un projet dont la définition de l'usine déclare l'environnement de production « production »
  Quand la définition est activée
  Alors la page du projet indique que la mise en production est datée par les déploiements réussis vers « production ».
```

### FR-244 — Must — REL-MVP

Lorsque la forge signale le succès d'un déploiement vers l'environnement de production déclaré d'une révision qui contient la révision fusionnée d'une livraison acceptée, l'usine doit dater par cet événement la mise en production de la livraison et passer l'intention à l'état « mise en production ».

Acteur : — · Parcours : — · Objectifs : GOAL-001 · Origine : SRC-001

```gherkin
Scénario: AC-365 — la forge signale à 11 h 30 le succès d'un déploiement vers « production » d'une 
  Étant donné un projet déclarant l'environnement « production » et une livraison acceptée fusionnée à 10 h
  Quand la forge signale à 11 h 30 le succès d'un déploiement vers « production » d'une révision descendante de la révision fusionnée
  Alors la mise en production est datée de 11 h 30, l'intention passe à l'état « mise en production » et ce changement d'état est publié sur le canal d'origine.

Scénario: AC-366 — la forge signale un déploiement réussi vers « préproduction » puis un déploiemen
  Étant donné ce même projet et une livraison fusionnée
  Quand la forge signale un déploiement réussi vers « préproduction » puis un déploiement en échec vers « production »
  Alors aucune mise en production n'est datée et la page de l'intention affiche « fusionnée, déploiement attendu ».
```

### FR-245 — Must — REL-MVP

Là où aucun environnement de production n'est déclaré pour le projet, lorsque la demande de fusion d'une livraison acceptée est fusionnée, l'usine doit dater la mise en production par cette fusion, passer l'intention à l'état « mise en production » et afficher sur la page de l'intention la mention « approximation par la fusion ».

Acteur : — · Parcours : — · Objectifs : GOAL-001 · Origine : SRC-001

```gherkin
Scénario: AC-367 — la demande de fusion d'une livraison acceptée est fusionnée
  Étant donné un projet sans environnement de production déclaré
  Quand la demande de fusion d'une livraison acceptée est fusionnée
  Alors la mise en production est datée par la fusion, l'intention passe à l'état « mise en production » et sa page porte la mention « approximation par la fusion ».

Scénario: AC-370 — le responsable d'équipe consulte l'indicateur BG-001 dans la page Indicateurs de
  Étant donné un projet dont le pipeline n'expose pas d'événement de déploiement et pour lequel aucun environnement de production n'est donc déclaré
  Quand le responsable d'équipe consulte l'indicateur BG-001 dans la page Indicateurs de l'équipe
  Alors le délai médian est calculé à partir des dates de fusion et l'indicateur porte la mention « approximation par la fusion ».
```

### FR-246 — Must — REL-MVP

Si aucun déploiement réussi vers l'environnement de production déclaré ne contient la révision fusionnée d'une livraison 14 jours après sa fusion, alors l'usine doit dater sa mise en production par la fusion avec la mention « approximation par la fusion (déploiement non observé) », passer l'intention à l'état « mise en production » et le signaler au concepteur d'usine et au responsable d'équipe.

Acteur : — · Parcours : — · Objectifs : GOAL-001 · Origine : DD-029 · Règles : BR-009

```gherkin
Scénario: AC-368 — le délai d'observation expire
  Étant donné un projet déclarant l'environnement « production » et une livraison fusionnée depuis 14 jours sans déploiement réussi vers cet environnement
  Quand le délai d'observation expire
  Alors la mise en production est datée par la fusion avec la mention « approximation par la fusion (déploiement non observé) » et le concepteur d'usine et le responsable d'équipe sont signalés.
```

### FR-247 — Must — REL-MVP

Skwad doit calculer, par équipe et par période, le délai médian entre la soumission et la mise en production des intentions mises en production pendant la période, ainsi que son écart relatif à la référence de l'équipe, en affichant l'effectif et le nombre de délais datés par la fusion.

Acteur : Responsable d'équipe · Parcours : PJ-04 · Objectifs : GOAL-001 · Origine : DD-029

```gherkin
Scénario: AC-369 — le responsable d'équipe consulte l'indicateur BG-001 dans la page Indicateurs de
  Étant donné une référence de 240 heures et des livraisons mises en production dans le mois avec un délai médian de 110 heures
  Quand le responsable d'équipe consulte l'indicateur BG-001 dans la page Indicateurs de l'équipe
  Alors Skwad affiche un délai médian de 110 heures et un écart de −54 % par rapport à la référence.

Scénario: AC-371 — le responsable d'équipe consulte l'indicateur BG-001
  Étant donné une équipe dont 8 intentions ont été mises en production dans le mois, dont 3 datées par la fusion
  Quand le responsable d'équipe consulte l'indicateur BG-001
  Alors Skwad affiche le délai médian des 8 intentions avec les mentions « effectif insuffisant » et « approximation par la fusion : 3 délais sur 8 ».
```

### FR-248 — Must — REL-MVP

Skwad doit exclure du délai médian principal les intentions de correction créées automatiquement (FR-076) et les livraisons fusionnées sans acceptation (FR-118), et afficher leur nombre à côté de l'indicateur.

Acteur : — · Parcours : — · Objectifs : GOAL-001 · Origine : DD-029 · Règles : BR-002

```gherkin
Scénario: AC-372 — le responsable d'équipe consulte l'indicateur BG-001
  Étant donné 10 intentions mises en production dans le mois, dont une intention de correction créée automatiquement et une livraison fusionnée sans acceptation
  Quand le responsable d'équipe consulte l'indicateur BG-001
  Alors le délai médian porte sur 8 intentions et Skwad affiche le nombre de chacune des deux catégories exclues.
```

### FR-250 — Must — REL-MVP

Skwad doit calculer, par équipe et par période, pour les intentions dont le délai entre dans la médiane de FR-247, la durée médiane passée dans chaque phase du délai.

Acteur : Concepteur d'usine · Parcours : PJ-02 · Objectifs : GOAL-001 · Origine : DD-029

```gherkin
Scénario: AC-374 — le responsable d'équipe consulte la décomposition du délai de la semaine
  Étant donné une seule intention mise en production dans la semaine après 2 heures de clarification, 1 heure d'attente d'un compte d'IA, 4 heures de production et de validation automatisée, 1 heure d'attente de l'intégration continue, 24 heures d'attente de décision, 1 heure jusqu'à la fusion et 3 heures jusqu'au déploiement
  Quand le responsable d'équipe consulte la décomposition du délai de la semaine
  Alors Skwad affiche ces durées par phase et leur somme est égale au délai de 36 heures.
```

### FR-251 — Must — REL-MVP

Skwad doit calculer, par équipe et par période, pour les livraisons mises en production pendant la période, le nombre moyen et le nombre maximal de demandes de validation par livraison, ainsi que le nombre d'acceptations invalidées (FR-113).

Acteur : Concepteur d'usine · Parcours : PJ-02 · Objectifs : GOAL-001, GOAL-003 · Origine : DD-029 · Règles : BR-013

```gherkin
Scénario: AC-375 — le responsable d'équipe consulte les indicateurs du mois
  Étant donné 4 livraisons mises en production dans le mois ayant reçu respectivement 1, 1, 2 et 4 demandes de validation, avec 2 acceptations invalidées
  Quand le responsable d'équipe consulte les indicateurs du mois
  Alors Skwad affiche 2 demandes de validation en moyenne par livraison, un maximum de 4 et 2 acceptations invalidées.
```

### FR-252 — Must — REL-MVP

Lorsque l'usine pousse un commit sur une branche dédiée, l'usine doit inscrire au registre de provenance l'identifiant de ce commit avec l'exécution, l'étape et l'agent qui l'ont produit.

Acteur : — · Parcours : — · Objectifs : GOAL-002 · Origine : DD-029 · Règles : BR-001

```gherkin
Scénario: AC-376 — l'usine le pousse sur la branche dédiée
  Étant donné une étape agent qui produit un commit
  Quand l'usine le pousse sur la branche dédiée
  Alors le registre de provenance contient l'identifiant de ce commit avec l'exécution, l'étape, l'agent, le modèle et l'environnement d'exécution d'agents.
```

### FR-253 — Must — REL-MVP

Skwad doit afficher, pour chaque commit d'une livraison, l'exécution, l'étape et l'agent inscrits au registre de provenance, ou la mention « commit externe » si le commit n'y figure pas.

Acteur : — · Parcours : — · Objectifs : GOAL-002 · Origine : SRC-001

```gherkin
Scénario: AC-377 — un utilisateur habilité consulte un changement de cette livraison
  Étant donné une livraison acceptée
  Quand un utilisateur habilité consulte un changement de cette livraison
  Alors Skwad affiche l'exécution, l'étape et l'agent qui l'ont produit.
```

### FR-254 — Must — REL-MVP

L'usine doit tenir pour commit externe tout commit de la plage d'une livraison absent du registre de provenance, quelles que soient les adresses d'auteur et de committer de ce commit.

Acteur : — · Parcours : — · Objectifs : GOAL-002 · Origine : DD-029 · Règles : BR-001

```gherkin
Scénario: AC-378 — un commit absent du registre de provenance et dont l'adresse d'auteur est celle 
  Étant donné une branche dédiée
  Quand un commit absent du registre de provenance et dont l'adresse d'auteur est celle réservée à l'usine y est poussé
  Alors l'usine le tient pour commit externe.

Scénario: AC-379 — l'usine intègre cette évolution à la branche dédiée par un commit de fusion (FR-
  Étant donné une livraison dont la branche cible a reçu des commits humains
  Quand l'usine intègre cette évolution à la branche dédiée par un commit de fusion (FR-111)
  Alors ni les commits de la branche cible ni le commit de fusion de l'usine ne sont tenus pour commits externes.

Scénario: AC-382 — un humain utilise la fonction de mise à jour de branche de la forge sur la deman
  Étant donné une demande de validation ouverte
  Quand un humain utilise la fonction de mise à jour de branche de la forge sur la demande de fusion
  Alors le commit de fusion produit par la forge est désigné comme commit externe, la demande de validation est retirée de la file des décisions et la demande de fusion repasse en brouillon.
```

### FR-255 — Must — REL-MVP

Si la plage d'une livraison contient un commit externe, alors l'usine doit bloquer sa proposition à la validation humaine et désigner ce commit sur la page de la livraison.

Acteur : — · Parcours : — · Objectifs : GOAL-002 · Origine : SRC-001 · Règles : BR-001, BR-002

```gherkin
Scénario: AC-380 — un commit dont l'auteur n'est pas l'usine y est poussé
  Étant donné une branche de livraison
  Quand un commit dont l'auteur n'est pas l'usine y est poussé
  Alors la livraison est bloquée pour la validation et le commit est signalé sur la page de la livraison.

Scénario: AC-381 — l'usine s'apprête à solliciter la validation
  Étant donné la demande de fusion d'un livrable documentaire sur laquelle un humain a poussé un commit
  Quand l'usine s'apprête à solliciter la validation
  Alors la sollicitation est bloquée et le commit en cause est désigné.
```

### FR-256 — Must — REL-MVP

Lorsqu'un commit externe est détecté sur la branche dédiée d'une exécution en cours, l'usine doit suspendre l'exécution avant toute nouvelle requête vers un modèle et toute nouvelle poussée, en nommant le commit en cause.

Acteur : — · Parcours : — · Objectifs : GOAL-002, GOAL-004 · Origine : DD-029 · Règles : BR-001

```gherkin
Scénario: AC-383 — un commit externe est poussé sur sa branche dédiée
  Étant donné une exécution en cours de production
  Quand un commit externe est poussé sur sa branche dédiée
  Alors l'exécution passe à « suspendue » avec le motif « commit externe » nommant le commit, sans nouvelle requête vers un modèle ni nouvelle poussée.
```

### FR-257 — Must — REL-MVP

Lorsqu'un concepteur d'usine ou un opérateur plateforme de l'équipe demande la restauration d'une branche dédiée bloquée par un commit externe, l'usine doit replacer la tête de cette branche sur la dernière révision inscrite au registre de provenance, puis soumettre cette révision au cycle complet de vérification (FR-112).

Acteur : Concepteur d'usine · Parcours : PJ-02 · Objectifs : GOAL-002 · Origine : DD-029 · Règles : BR-001, BR-010

```gherkin
Scénario: AC-384 — un concepteur d'usine de l'équipe demande sa restauration avec un motif
  Étant donné une livraison bloquée par un commit externe
  Quand un concepteur d'usine de l'équipe demande sa restauration avec un motif
  Alors la tête de la branche dédiée redevient la dernière révision inscrite au registre, le commit retiré reste désigné dans l'historique de l'intention, la restauration figure au journal d'audit et la révision repasse par le cycle complet de vérification.
```

### FR-258 — Must — REL-MVP

Skwad doit calculer, par équipe et par période, la part des lignes livrées dont la provenance est un agent, sur les livraisons fusionnées pendant la période.

Acteur : — · Parcours : — · Objectifs : GOAL-002 · Origine : SRC-001 · Règles : BR-001

```gherkin
Scénario: AC-385 — le responsable d'équipe consulte l'indicateur BG-002
  Étant donné une seule livraison fusionnée dans le mois, fusionnée par l'équipe sans acceptation, dont la plage comprend 950 lignes ajoutées ou modifiées par des commits de l'usine et 50 par un commit externe
  Quand le responsable d'équipe consulte l'indicateur BG-002
  Alors Skwad affiche 95 % de lignes livrées par des agents et liste cette livraison avec son commit externe.
```

### FR-259 — Must — REL-MVP

Skwad doit compter, par équipe et par période, les commits externes détectés et les livraisons proposées à la validation humaine dont la révision présentée contenait un commit externe.

Acteur : — · Parcours : — · Objectifs : GOAL-002 · Origine : SRC-001

```gherkin
Scénario: AC-386 — le responsable d'équipe consulte l'indicateur BG-002
  Étant donné un mois au cours duquel 2 commits externes ont été détectés et bloqués avant toute demande de validation
  Quand le responsable d'équipe consulte l'indicateur BG-002
  Alors Skwad affiche 2 commits externes détectés et 0 livraison proposée à la validation avec un commit externe.
```

### FR-260 — Must — REL-MVP

Skwad doit calculer, par équipe et par période, le taux de validation au premier essai, égal à la part des livraisons ayant reçu leur première décision pendant la période pour lesquelles aucun rejet n'est enregistré.

Acteur : Responsable d'équipe · Parcours : PJ-04 · Objectifs : GOAL-003, GOAL-006 · Origine : DD-029

```gherkin
Scénario: AC-387 — le responsable d'équipe consulte l'indicateur BG-003 dans la page Indicateurs de
  Étant donné 10 livraisons d'une équipe dans le mois dont 7 acceptées sans rejet préalable
  Quand le responsable d'équipe consulte l'indicateur BG-003 dans la page Indicateurs de l'équipe
  Alors Skwad affiche un taux de validation au premier essai de 70 %.

Scénario: AC-388 — le responsable d'équipe consulte l'indicateur BG-003
  Étant donné une livraison rejetée puis acceptée dans le mois
  Quand le responsable d'équipe consulte l'indicateur BG-003
  Alors cette livraison est comptée une seule fois, comme non validée au premier essai.

Scénario: AC-389 — le responsable d'équipe consulte l'indicateur BG-003
  Étant donné une livraison acceptée dont l'acceptation est invalidée par une évolution de la branche cible (FR-113) puis acceptée de nouveau
  Quand le responsable d'équipe consulte l'indicateur BG-003
  Alors cette livraison est comptée comme validée au premier essai.
```

### FR-261 — Must — REL-MVP

Skwad doit calculer, par équipe et par période, la part des exécutions ayant pris fin pendant la période qui n'ont atteint aucun budget d'IA applicable.

Acteur : Opérateur plateforme · Parcours : PJ-03 · Objectifs : GOAL-004 · Origine : SRC-001

```gherkin
Scénario: AC-390 — le responsable d'équipe consulte l'indicateur BG-004 dans la page Indicateurs de
  Étant donné 20 exécutions d'une équipe dans le mois dont 19 sont restées dans leur budget
  Quand le responsable d'équipe consulte l'indicateur BG-004 dans la page Indicateurs de l'équipe
  Alors Skwad affiche 95 % d'exécutions dans le budget.
```

### FR-262 — Must — REL-MVP

Skwad doit calculer, par équipe et par période, la part des livraisons mises en production pendant la période dont le coût est entièrement mesuré, sans jamais tenir un coût estimé pour un coût mesuré.

Acteur : Opérateur plateforme · Parcours : PJ-03 · Objectifs : GOAL-004 · Origine : SRC-001

```gherkin
Scénario: AC-391 — le responsable d'équipe consulte l'indicateur BG-004 dans la page Indicateurs de
  Étant donné 10 livraisons d'une équipe dans le mois, dont 9 au coût entièrement mesuré et 1 au coût estimé
  Quand le responsable d'équipe consulte l'indicateur BG-004 dans la page Indicateurs de l'équipe
  Alors Skwad affiche 90 % de livraisons au coût entièrement mesuré.

Scénario: AC-392 — le responsable d'équipe consulte l'indicateur BG-004
  Étant donné 10 livraisons du mois produites avec un environnement d'exécution d'agents qui rapporte le coût, dont une étape d'une livraison n'a pas reçu son coût, et 2 livraisons produites avec un environnement qui ne le rapporte pas
  Quand le responsable d'équipe consulte l'indicateur BG-004
  Alors Skwad affiche 90 % de livraisons au coût entièrement mesuré sur la population de la cible et liste les 3 livraisons au coût estimé ou non mesuré.
```

### FR-263 — Must — REL-MVP

Skwad doit afficher, par équipe et par période, le coût d'IA total et le coût médian par livraison des livraisons mises en production pendant la période, en indiquant la part du coût total qui est estimée.

Acteur : Opérateur plateforme · Parcours : PJ-03 · Objectifs : GOAL-004 · Origine : DD-029

```gherkin
Scénario: AC-393 — le responsable d'équipe consulte les coûts du mois
  Étant donné 3 livraisons mises en production dans le mois aux coûts de 4 €, 6 € dont 1 € estimé, et 10 €
  Quand le responsable d'équipe consulte les coûts du mois
  Alors Skwad affiche un coût total de 20 €, un coût médian de 6 € par livraison et une part estimée de 5 %.
```

### FR-264 — Must — REL-MVP

Skwad doit présenter aux membres d'une équipe une page Indicateurs de l'équipe réunissant, pour la période choisie, les indicateurs de FR-247 à FR-263 avec leur effectif, leur référence ou leur cible et leurs mentions.

Acteur : Opérateur plateforme · Parcours : PJ-03 · Objectifs : GOAL-001, GOAL-002, GOAL-003, GOAL-004 · Origine : DD-020

```gherkin
Scénario: AC-394 — le responsable d'équipe choisit la période du 2027-01-26 au 2027-02-08 inclus
  Étant donné une équipe pilote
  Quand le responsable d'équipe choisit la période du 2027-01-26 au 2027-02-08 inclus
  Alors la page Indicateurs présente les indicateurs des seules livraisons rattachées à cette période dans le fuseau horaire de l'équipe.

Scénario: AC-395 — il ouvre la page Indicateurs de l'équipe A puis celle de l'équipe B
  Étant donné un observateur de l'équipe A sans rôle dans l'équipe B
  Quand il ouvre la page Indicateurs de l'équipe A puis celle de l'équipe B
  Alors la première s'affiche et l'accès à la seconde est refusé.
```

### FR-265 — Must — REL-MVP

Lorsqu'un membre de l'équipe sélectionne un indicateur de la page Indicateurs, Skwad doit lister les livraisons qui en composent la valeur, avec pour chacune la mesure retenue, ses mentions et le lien de la page de l'intention.

Acteur : — · Parcours : — · Objectifs : GOAL-001, GOAL-002, GOAL-003, GOAL-004 · Origine : SRC-001

```gherkin
Scénario: AC-396 — un membre de l'équipe sélectionne cet indicateur
  Étant donné un taux de validation au premier essai de 70 % calculé sur 10 livraisons
  Quand un membre de l'équipe sélectionne cet indicateur
  Alors Skwad liste les 10 livraisons avec, pour chacune, ses décisions, son statut au regard du premier essai et le lien de la page de l'intention.
```

### FR-266 — Must — REL-MVP

Lorsque le responsable d'équipe ou l'opérateur plateforme demande l'export des indicateurs, Skwad doit produire un fichier au format JSON Lines contenant, pour les équipes et la période demandées, les valeurs des indicateurs et les mesures de chaque livraison, sans texte libre ni donnée personnelle.

Acteur : Opérateur plateforme · Parcours : PJ-03 · Objectifs : GOAL-001, GOAL-002, GOAL-003, GOAL-004 · Origine : DD-029

```gherkin
Scénario: AC-397 — le responsable d'équipe exporte les indicateurs du mois
  Étant donné une équipe ayant 12 livraisons mises en production dans le mois
  Quand le responsable d'équipe exporte les indicateurs du mois
  Alors Skwad produit un fichier JSON Lines comportant une ligne par indicateur et une ligne par livraison, sans description d'intention, motif de rejet, nom ni adresse d'utilisateur, et l'export figure au journal d'audit.

Scénario: AC-398 — il demande l'export des indicateurs de son équipe
  Étant donné un porteur d'intention sans rôle responsable d'équipe
  Quand il demande l'export des indicateurs de son équipe
  Alors Skwad refuse l'export et inscrit la tentative au journal d'audit.
```

### FR-288 — Must — REL-MVP

Skwad doit mesurer le délai d'une intention en heures calendaires, de l'horodatage de sa demande source à sa date de mise en production, clarification et attentes comprises.

Acteur : Responsable d'équipe · Parcours : PJ-04 · Objectifs : GOAL-001 · Origine : DD-029

```gherkin
Scénario: AC-436 — Skwad calcule le délai de l'intention
  Étant donné une issue GitHub créée un lundi à 9 h sans libellé, à laquelle le libellé de déclenchement est appliqué le mardi à 9 h, dont la clarification dure 30 heures et dont la mise en production est datée du vendredi à 9 h
  Quand Skwad calcule le délai de l'intention
  Alors il retient 72 heures.

Scénario: AC-437 — Skwad calcule le délai de l'intention
  Étant donné une demande publiée dans Slack un vendredi à 18 h, restée 2 heures en attente d'un compte d'IA et mise en production le lundi suivant à 10 h
  Quand Skwad calcule le délai de l'intention
  Alors il retient 64 heures.
```

### FR-289 — Must — REL-MVP

Skwad doit compter comme lignes livrées d'une livraison les lignes ajoutées ou modifiées par les commits de sa plage au moment de la fusion, un commit de fusion n'étant compté que pour les lignes absentes de tous ses parents.

Acteur : — · Parcours : — · Objectifs : GOAL-002 · Origine : DD-031 · Règles : BR-001

```gherkin
Scénario: AC-438 — le responsable d'équipe consulte l'indicateur BG-002
  Étant donné une livraison fusionnée par l'équipe sans acceptation dont la plage comprend des commits de l'usine ajoutant 92 lignes, un commit externe modifiant 4 lignes et un commit de fusion de la branche cible poussé par l'usine qui apporte 500 lignes de la branche cible et 4 lignes de résolution de conflit absentes de ses deux parents
  Quand le responsable d'équipe consulte l'indicateur BG-002
  Alors Skwad compte 100 lignes livrées et affiche 96 % de lignes livrées par des agents.
```

### FR-290 — Must — REL-MVP

Skwad doit compter dans le taux de validation au premier essai les livraisons dont la première décision est enregistrée avec la mention « après fusion » (FR-118) et les livraisons des intentions de correction créées automatiquement (FR-076).

Acteur : Responsable d'équipe · Parcours : PJ-04 · Objectifs : GOAL-003, GOAL-006 · Origine : DD-029

```gherkin
Scénario: AC-439 — le responsable d'équipe consulte l'indicateur BG-003
  Étant donné 10 livraisons ayant reçu leur première décision dans le mois, toutes acceptées sans rejet, dont une acceptée avec la mention « après fusion » et une issue d'une intention de correction créée automatiquement
  Quand le responsable d'équipe consulte l'indicateur BG-003
  Alors Skwad affiche un taux de validation au premier essai de 100 % sur un effectif de 10 livraisons.
```

### FR-291 — Must — REL-MVP

Si moins de 10 livraisons composent le taux de validation au premier essai d'une période, alors Skwad doit afficher la mention « effectif insuffisant » à côté du taux et de son effectif.

Acteur : Responsable d'équipe · Parcours : PJ-04 · Objectifs : GOAL-003, GOAL-006 · Origine : DD-029

```gherkin
Scénario: AC-440 — le responsable d'équipe consulte l'indicateur BG-003
  Étant donné 8 livraisons ayant reçu leur première décision dans le mois, dont 6 sans rejet
  Quand le responsable d'équipe consulte l'indicateur BG-003
  Alors Skwad affiche un taux de 75 % avec un effectif de 8 livraisons et la mention « effectif insuffisant ».
```

### FR-292 — Must — REL-MVP

Skwad doit tenir pour coût d'une livraison le coût de toutes les exécutions et des étapes de clarification et de dérivation (FR-294) de son intention, y compris celles dont la livraison a été rejetée, et ne la compter au coût entièrement mesuré que si chacun de ces coûts est mesuré.

Acteur : Opérateur plateforme · Parcours : PJ-03 · Objectifs : GOAL-004 · Origine : DD-031

```gherkin
Scénario: AC-441 — le responsable d'équipe consulte l'indicateur BG-004
  Étant donné une livraison mise en production dans le mois dont l'intention a connu une première exécution rejetée au coût estimé de 3 USD puis une seconde exécution acceptée au coût mesuré de 5 USD
  Quand le responsable d'équipe consulte l'indicateur BG-004
  Alors Skwad retient pour cette livraison un coût de 8 USD qualifié « estimé » et la liste parmi les livraisons au coût estimé ou non mesuré.
```

### FR-217 — Must — REL-MVP

Lorsqu'une exécution passe au statut terminée, en échec ou arrêtée, l'usine doit enregistrer dans les données d'apprentissage de son intention le processus et la version de processus utilisés, la révision de la définition de l'usine, le statut final, le nombre de boucles de correction consommées, le coût de l'exécution avec sa qualité de mesure et, selon le cas, les constats ouverts ou le motif d'arrêt.

Acteur : — · Parcours : — · Objectifs : GOAL-006 · Origine : SRC-001

```gherkin
Scénario: AC-322 — un concepteur d'usine consulte les données d'apprentissage de son intention
  Étant donné une exécution qui consomme 3 boucles de correction puis est déclarée en échec avec un constat ouvert (FR-068)
  Quand un concepteur d'usine consulte les données d'apprentissage de son intention
  Alors il voit le statut « en échec », les 3 boucles, le constat ouvert, le coût de l'exécution avec sa qualité de mesure et la version de processus utilisée.

Scénario: AC-323 — un concepteur d'usine consulte ses données d'apprentissage
  Étant donné une exécution arrêtée par son porteur avec un motif (FR-052) et dont une étape a un coût estimé (BRD_FR-111)
  Quand un concepteur d'usine consulte ses données d'apprentissage
  Alors il voit le statut « arrêtée », le motif d'arrêt et un coût d'exécution signalé « estimé ».
```

### FR-218 — Must — REL-MVP

Lorsqu'une décision de validation est enregistrée (FR-144), Skwad doit l'ajouter aux données d'apprentissage de la livraison avec la décision, son horodatage, la révision visée, l'exécution qui a produit cette révision et la version de processus de cette exécution et, pour un rejet, la catégorie et le texte du motif.

Acteur : — · Parcours : — · Objectifs : GOAL-006 · Origine : SRC-001

```gherkin
Scénario: AC-324 — le concepteur d'usine consulte ses données d'apprentissage
  Étant donné une livraison rejetée puis acceptée
  Quand le concepteur d'usine consulte ses données d'apprentissage
  Alors il voit les deux décisions dans l'ordre chronologique, la catégorie et le texte du motif du rejet, le nombre de boucles de correction de chaque exécution et la version de processus utilisée par chacune.

Scénario: AC-325 — la révision produite par cette exécution est acceptée
  Étant donné une livraison produite avec la version V1 d'un processus et rejetée, la version V2 étant activée avant le démarrage de l'exécution consécutive au rejet
  Quand la révision produite par cette exécution est acceptée
  Alors les données d'apprentissage imputent le rejet à V1 et l'acceptation à V2.
```

### FR-219 — Must — REL-MVP

Skwad doit identifier chaque version de processus par l'empreinte du contenu assemblé de ce processus pour un projet, couvrant son graphe d'étapes, les fragments importés, les instructions, les skills, les affectations de modèles résolues et les paramètres de ses étapes, et l'afficher avec la révision de la définition de l'usine dans laquelle elle a été activée pour la première fois.

Acteur : — · Parcours : — · Objectifs : GOAL-006 · Origine : DD-029 · Règles : BR-008

```gherkin
Scénario: AC-326 — un concepteur d'usine intègre une révision R2 qui ne modifie qu'une instruction 
  Étant donné deux processus P et Q actifs dans la version de la définition issue de la révision R1
  Quand un concepteur d'usine intègre une révision R2 qui ne modifie qu'une instruction utilisée par Q seul
  Alors la version de P reste la même et Q affiche une nouvelle version associée à R2.

Scénario: AC-327 — une révision modifie F, puis qu'une autre modifie cette règle
  Étant donné un processus P qui importe un fragment F et dont les revues relèvent d'une règle d'affectation des modèles par type d'étape
  Quand une révision modifie F, puis qu'une autre modifie cette règle
  Alors P affiche une nouvelle version à chacune de ces deux activations.
```

### FR-220 — Must — REL-MVP

Skwad doit présenter, pour chaque livraison, ses données d'apprentissage dans l'ordre chronologique : exécutions avec leurs données (FR-217) et décisions avec leurs motifs (FR-218).

Acteur : Concepteur d'usine · Parcours : PJ-02 · Objectifs : GOAL-006 · Origine : DD-029

```gherkin
Scénario: AC-328 — il demande les données d'apprentissage d'une livraison ou d'une version de proce
  Étant donné un utilisateur qui n'a dans l'équipe que le rôle observateur
  Quand il demande les données d'apprentissage d'une livraison ou d'une version de processus de cette équipe
  Alors Skwad refuse l'accès et n'affiche aucune donnée.
```

### FR-221 — Must — REL-MVP

Skwad doit présenter, pour chaque version de processus, la synthèse de ses données d'apprentissage : nombre de livraisons décidées, nombre de livraisons acceptées au premier essai, nombre de rejets par catégorie de motif, nombre d'exécutions en échec et arrêtées, nombre moyen de boucles de correction par exécution, coût moyen par livraison et part des coûts estimés ou non mesurés.

Acteur : Concepteur d'usine · Parcours : PJ-02 · Objectifs : GOAL-006 · Origine : DD-029

```gherkin
Scénario: AC-329 — un concepteur d'usine consulte cette version
  Étant donné une version de processus ayant produit 5 livraisons décidées, dont 3 acceptées au premier essai et 2 rejetées avec la catégorie `comportement-incorrect`, et 1 exécution en échec
  Quand un concepteur d'usine consulte cette version
  Alors la synthèse affiche 5 livraisons décidées, 3 acceptations au premier essai, 2 rejets `comportement-incorrect`, 1 échec, le nombre moyen de boucles, le coût moyen par livraison et la part des coûts estimés.
```

### FR-222 — Must — REL-MVP

Lorsque le nombre de livraisons rejetées avec une même catégorie de motif et une même version de processus, dont le rejet n'est encore cité par aucune proposition d'amélioration, atteint le seuil applicable (FR-223), l'usine doit démarrer une analyse d'amélioration de cette version portant sur cette catégorie.

Acteur : — · Parcours : — · Objectifs : GOAL-006 · Origine : DD-029

```gherkin
Scénario: AC-330 — l'usine produit ses propositions d'amélioration
  Étant donné au moins 3 livraisons rejetées avec la même catégorie de motif de rejet (seuil par défaut, configurable) avec une même version de processus
  Quand l'usine produit ses propositions d'amélioration
  Alors au moins une proposition cite ces rejets comme justification.

Scénario: AC-331 — sont enregistrés deux rejets `resultat-incomplet` et un rejet `hors-perimetre` s
  Étant donné une version de processus V et le seuil par défaut
  Quand sont enregistrés deux rejets `resultat-incomplet` et un rejet `hors-perimetre` sur V, ou deux rejets `resultat-incomplet` sur V et un troisième sur une autre version
  Alors l'usine ne démarre aucune analyse d'amélioration.

Scénario: AC-332 — la version V redevient active
  Étant donné une proposition appliquée puis rétablie, qui citait 3 rejets `qualite-insuffisante` sur la version V
  Quand la version V redevient active
  Alors l'usine ne démarre aucune analyse tant que 3 nouveaux rejets `qualite-insuffisante` non cités ne sont pas enregistrés sur V.
```

### FR-223 — Must — REL-MVP

L'usine doit appliquer le seuil de déclenchement déclaré pour le processus dans la définition de l'usine ou, à défaut, celui déclaré pour l'équipe, et à défaut un seuil de 3 livraisons rejetées.

Acteur : Concepteur d'usine · Parcours : PJ-02 · Objectifs : GOAL-006 · Origine : DD-029

```gherkin
Scénario: AC-333 — deux livraisons produites avec la même version de P sont rejetées avec la même c
  Étant donné une équipe qui déclare un seuil de 4 et un processus P pour lequel la définition déclare un seuil de 2
  Quand deux livraisons produites avec la même version de P sont rejetées avec la même catégorie
  Alors l'usine démarre une analyse d'amélioration.

Scénario: AC-334 — Skwad valide la définition
  Étant donné un changement du dépôt d'usine qui déclare un seuil de déclenchement de 0
  Quand Skwad valide la définition
  Alors l'activation est refusée en désignant le fichier, l'emplacement et le motif.
```

### FR-224 — Must — REL-MVP

Lorsqu'un concepteur d'usine de l'équipe demande l'analyse d'une version de processus, l'usine doit démarrer une analyse d'amélioration portant sur toutes les données d'apprentissage de cette version : rejets et leurs motifs, exécutions en échec et leurs constats ouverts, boucles de correction et coûts.

Acteur : Concepteur d'usine · Parcours : PJ-02 · Objectifs : GOAL-006 · Origine : DD-029

```gherkin
Scénario: AC-335 — un concepteur d'usine de l'équipe demande son analyse
  Étant donné une version de processus avec 1 rejet et 4 exécutions ayant consommé au moins 2 boucles de correction
  Quand un concepteur d'usine de l'équipe demande son analyse
  Alors l'usine démarre une analyse et la proposition qui en résulte cite ce rejet et les exécutions dont elle tire sa justification.

Scénario: AC-336 — il demande l'analyse d'une version de processus
  Étant donné un utilisateur qui n'a dans l'équipe que le rôle porteur d'intention
  Quand il demande l'analyse d'une version de processus
  Alors Skwad refuse la demande, ne démarre aucune analyse et inscrit le refus au journal d'audit.
```

### FR-225 — Must — REL-MVP

Pendant qu'une proposition d'amélioration d'une version de processus pour une catégorie de motif est en cours d'analyse ou ouverte, l'usine doit ne démarrer aucune autre analyse automatique pour cette version et cette catégorie, et ajouter chaque nouveau rejet de cette catégorie aux preuves de la proposition.

Acteur : — · Parcours : — · Objectifs : GOAL-006 · Origine : DD-029

```gherkin
Scénario: AC-337 — un nouveau rejet `besoin-mal-compris` est enregistré sur V
  Étant donné une proposition ouverte pour la version V et la catégorie `besoin-mal-compris`
  Quand un nouveau rejet `besoin-mal-compris` est enregistré sur V
  Alors aucune nouvelle analyse ne démarre, le rejet est ajouté aux preuves de la proposition et l'usine le signale par un commentaire sur la demande de fusion.
```

### FR-226 — Must — REL-MVP

L'usine doit conduire chaque analyse d'amélioration par une étape agent en lecture seule, exécutée dans un environnement isolé (FR-055), à laquelle elle transmet uniquement l'extrait des données d'apprentissage concernées et une copie des fichiers de la définition de l'usine qu'utilise la version analysée.

Acteur : — · Parcours : — · Objectifs : GOAL-006, GOAL-003 · Origine : DD-029 · Règles : BR-003, BR-006, BR-014

```gherkin
Scénario: AC-338 — on inspecte l'environnement de son étape agent
  Étant donné une analyse d'amélioration en cours
  Quand on inspecte l'environnement de son étape agent
  Alors il ne contient ni le dépôt d'usine, ni identifiant d'écriture sur la forge, ni scénario de validation, ni journal détaillé d'exécution, mais seulement l'extrait des données d'apprentissage et la copie des fichiers de la version analysée, et toute tentative d'écriture de l'agent est refusée.
```

### FR-227 — Must — REL-MVP

L'usine doit borner chaque analyse d'amélioration par le budget d'analyse déclaré pour l'équipe dans la définition de l'usine ou, à défaut, par un budget de 5 USD, et imputer sa consommation au budget de l'équipe.

Acteur : — · Parcours : — · Objectifs : GOAL-004, GOAL-006 · Origine : DD-029 · Règles : BR-007, BR-014

```gherkin
Scénario: AC-339 — l'étape d'analyse demande une nouvelle requête
  Étant donné une analyse dont la consommation atteint le budget d'analyse de 5 USD
  Quand l'étape d'analyse demande une nouvelle requête
  Alors aucune requête n'est émise, l'analyse se termine au statut « interrompue : budget atteint » sans proposition, les concepteurs d'usine de l'équipe sont notifiés et la consommation est imputée au budget de l'équipe.
```

### FR-228 — Must — REL-MVP

L'usine doit composer chaque proposition d'amélioration d'un constat, des preuves qui le fondent, des modifications proposées avec la justification de chacune et de l'effet attendu.

Acteur : Concepteur d'usine · Parcours : PJ-02 · Objectifs : GOAL-006 · Origine : SRC-001

```gherkin
Scénario: AC-340 — un concepteur d'usine ouvre sa demande de fusion
  Étant donné une proposition soumise
  Quand un concepteur d'usine ouvre sa demande de fusion
  Alors la description présente le constat avec l'effectif, la liste des preuves avec le lien, la catégorie et le texte du motif de chaque rejet, chaque modification avec son fichier et sa justification, et l'effet attendu.
```

### FR-229 — Must — REL-MVP

Si le résultat d'une analyse modifie un élément de la définition autre qu'un processus, une instruction, une skill ou une affectation de modèle, ou modifie la définition de l'étape d'analyse elle-même, alors l'usine doit écarter cette modification de la proposition et la mentionner comme écartée.

Acteur : — · Parcours : — · Objectifs : GOAL-006, GOAL-003 · Origine : DD-029 · Règles : BR-005, BR-008

```gherkin
Scénario: AC-341 — l'usine prépare la proposition
  Étant donné un résultat d'analyse qui modifie une instruction et relève le budget d'exécution d'un projet
  Quand l'usine prépare la proposition
  Alors seule la modification de l'instruction figure dans la demande de fusion et la modification du budget y est mentionnée comme écartée.

Scénario: AC-342 — l'usine prépare la proposition
  Étant donné un résultat d'analyse dont la seule modification porte sur un quality gate
  Quand l'usine prépare la proposition
  Alors aucune demande de fusion n'est ouverte et l'analyse se termine au statut « sans proposition » avec la modification écartée.
```

### FR-230 — Must — REL-MVP

L'usine doit écrire chaque modification retenue dans le fichier du niveau de définition où l'élément modifié est déclaré pour les projets concernés et, pour un élément fourni par Skwad, dans un nouveau fichier du niveau de l'équipe qui le remplace (FR-015).

Acteur : — · Parcours : — · Objectifs : GOAL-006 · Origine : DD-029 · Règles : BR-008

```gherkin
Scénario: AC-343 — une proposition modifie une instruction de ce processus
  Étant donné une équipe qui utilise sans le redéfinir le processus de référence d'évolution (FR-032)
  Quand une proposition modifie une instruction de ce processus
  Alors la demande de fusion ajoute au niveau de l'équipe un fichier qui remplace cette instruction et ne modifie aucun fichier fourni par Skwad.

Scénario: AC-344 — une proposition modifie cette instruction
  Étant donné une instruction déclarée au niveau d'un projet
  Quand une proposition modifie cette instruction
  Alors la modification porte sur le fichier du niveau de ce projet.
```

### FR-231 — Must — REL-MVP

Si la définition de l'usine qui résulterait d'une proposition est invalide (FR-021) ou affaiblit un quality gate ou un seuil (FR-022), alors l'usine doit ne pas soumettre la proposition, la passer au statut « invalide » avec les erreurs de validation et le notifier aux concepteurs d'usine de l'équipe.

Acteur : — · Parcours : — · Objectifs : GOAL-006, GOAL-003 · Origine : SRC-001 · Règles : BR-005

```gherkin
Scénario: AC-345 — l'usine valide la définition résultante
  Étant donné un résultat d'analyse qui ajoute à un processus une boucle sans borne
  Quand l'usine valide la définition résultante
  Alors aucune demande de fusion n'est ouverte, la proposition passe au statut « invalide » avec le fichier, l'emplacement et le motif de l'erreur, et les concepteurs d'usine de l'équipe sont notifiés.

Scénario: AC-346 — l'usine valide la définition résultante
  Étant donné un résultat d'analyse qui retire d'un processus une étape portant un quality gate obligatoire
  Quand l'usine valide la définition résultante
  Alors aucune demande de fusion n'est ouverte et la proposition passe au statut « invalide » en désignant le gate en cause.
```

### FR-232 — Must — REL-MVP

Si un fichier modifié par une proposition a changé sur la branche déclarée du dépôt d'usine depuis la révision de la version analysée, alors l'usine doit ne pas soumettre la proposition, la passer au statut « périmée » et le notifier aux concepteurs d'usine de l'équipe.

Acteur : — · Parcours : — · Objectifs : GOAL-006 · Origine : DD-029 · Règles : BR-008

```gherkin
Scénario: AC-347 — un concepteur d'usine a intégré une révision R2 modifiant I avant la fin de l'an
  Étant donné une analyse de la version issue de la révision R1 qui modifie l'instruction I
  Quand un concepteur d'usine a intégré une révision R2 modifiant I avant la fin de l'analyse
  Alors l'usine n'ouvre aucune demande de fusion, passe la proposition au statut « périmée » et notifie les concepteurs d'usine de l'équipe.
```

### FR-233 — Must — REL-MVP

Si une analyse d'amélioration ne retient aucune modification, alors l'usine doit la terminer au statut « sans proposition » en enregistrant la conclusion de l'analyse et en la présentant aux concepteurs d'usine de l'équipe.

Acteur : — · Parcours : — · Objectifs : GOAL-006 · Origine : SRC-001

```gherkin
Scénario: AC-348 — elle se termine
  Étant donné une analyse qui conclut qu'aucune modification de l'usine n'est justifiée
  Quand elle se termine
  Alors aucune demande de fusion n'est ouverte, la conclusion figure sur la page de la version analysée et les rejets examinés ne sont plus décomptés pour le seuil.
```

### FR-234 — Must — REL-MVP

Lorsqu'une proposition d'amélioration est prête et valide, l'usine doit elle-même, hors de tout environnement d'agent, créer une branche dans le dépôt d'usine à partir de la branche déclarée, y pousser les modifications sous l'identité de commit de l'usine, ouvrir la demande de fusion de FR-026 avec le contenu de FR-228 et demander la revue des concepteurs d'usine de l'équipe dont le compte GitHub est associé.

Acteur : Concepteur d'usine · Parcours : PJ-02 · Objectifs : GOAL-006 · Origine : SRC-001 · Règles : BR-008, BR-010

```gherkin
Scénario: AC-349 — l'usine la soumet
  Étant donné une proposition validée
  Quand l'usine la soumet
  Alors une branche du dépôt d'usine porte ses commits sous l'identité de commit de l'usine, la demande de fusion contient le lien de la page de la proposition, la revue est demandée aux concepteurs d'usine de l'équipe dont le compte GitHub est associé et aucun environnement d'agent n'a reçu d'identifiant d'écriture sur la forge.
```

### FR-235 — Must — REL-MVP

Skwad doit tenir à jour le statut de chaque proposition d'amélioration d'après sa demande de fusion et l'activation de la définition : « appliquée » lorsque la version de la définition qui intègre la proposition est activée (FR-019), « refusée » lorsque la demande est fermée sans intégration, « non activée » lorsque son intégration est refusée (FR-020, FR-021).

Acteur : — · Parcours : — · Objectifs : GOAL-006 · Origine : SRC-001 · Règles : BR-008

```gherkin
Scénario: AC-350 — le concepteur d'usine l'approuve en intégrant sa demande de fusion
  Étant donné une proposition d'amélioration en attente
  Quand le concepteur d'usine l'approuve en intégrant sa demande de fusion
  Alors une nouvelle version du processus est créée, la proposition passe au statut « appliquée » et les nouvelles exécutions utilisent cette version.

Scénario: AC-351 — un concepteur d'usine ferme sa demande de fusion sans l'intégrer après l'avoir c
  Étant donné une proposition ouverte
  Quand un concepteur d'usine ferme sa demande de fusion sans l'intégrer après l'avoir commentée
  Alors la proposition passe au statut « refusée » avec ce commentaire comme motif et la version active reste inchangée.

Scénario: AC-352 — il intègre la demande de fusion
  Étant donné une proposition ouverte à laquelle un concepteur d'usine ajoute un commit
  Quand il intègre la demande de fusion
  Alors la proposition passe au statut « appliquée », la version activée est indiquée comme issue de la proposition et l'entrée d'audit de l'activation attribue chaque commit à l'usine ou à ce concepteur.
```

### FR-236 — Must — REL-MVP

Lorsqu'un concepteur d'usine de l'équipe demande le retour à la version précédant une proposition appliquée, l'usine doit ouvrir dans le dépôt d'usine une demande de fusion qui annule les modifications de cette proposition, puis passer la proposition au statut « rétablie » dès l'activation de la version qui intègre cette annulation.

Acteur : Concepteur d'usine · Parcours : PJ-02 · Objectifs : GOAL-006 · Origine : DD-029 · Règles : BR-008

```gherkin
Scénario: AC-353 — le concepteur d'usine demande le retour à la version précédente et intègre la de
  Étant donné une version de processus issue d'une proposition d'amélioration
  Quand le concepteur d'usine demande le retour à la version précédente et intègre la demande d'annulation ouverte par l'usine
  Alors les nouvelles exécutions utilisent de nouveau la version précédente et la proposition passe au statut « rétablie ».

Scénario: AC-354 — un concepteur d'usine demande son retour arrière et que l'annulation entre en co
  Étant donné une proposition appliquée dont un fichier a été modifié depuis par une autre révision intégrée
  Quand un concepteur d'usine demande son retour arrière et que l'annulation entre en conflit
  Alors l'usine n'ouvre aucune demande de fusion et désigne les fichiers en conflit.
```

### FR-237 — Must — REL-MVP

Skwad doit inscrire au journal d'audit le démarrage de chaque analyse d'amélioration avec son déclencheur, la fin de l'analyse avec son statut, la soumission de chaque proposition, son application, son refus, sa demande de retour arrière et son rétablissement.

Acteur : — · Parcours : — · Objectifs : GOAL-006 · Origine : SRC-001 · Règles : BR-008, BR-010

```gherkin
Scénario: AC-355 — l'opérateur plateforme consulte le journal d'audit
  Étant donné une analyse démarrée par l'atteinte du seuil puis une proposition appliquée
  Quand l'opérateur plateforme consulte le journal d'audit
  Alors il trouve le démarrage attribué à l'usine avec le seuil, la catégorie et la version, la soumission de la proposition et son application attribuée au concepteur d'usine qui l'a approuvée.
```

### FR-238 — Must — REL-MVP

Skwad doit afficher, sur la page de chaque proposition appliquée, pour la version qui en est issue et pour la version analysée, le nombre de livraisons décidées, le nombre d'acceptations au premier essai, le nombre de rejets de la catégorie visée, le nombre moyen de boucles de correction et le coût moyen par livraison, avec l'effectif de chaque version.

Acteur : Concepteur d'usine · Parcours : PJ-02 · Objectifs : GOAL-006 · Origine : DD-029

```gherkin
Scénario: AC-356 — un concepteur d'usine ouvre la page de la proposition
  Étant donné une proposition appliquée qui visait la catégorie `comportement-incorrect` et 6 livraisons décidées avec la version qui en est issue
  Quand un concepteur d'usine ouvre la page de la proposition
  Alors il voit pour chacune des deux versions l'effectif, les acceptations au premier essai, les rejets `comportement-incorrect`, le nombre moyen de boucles et le coût moyen, présentés comme indicatifs.
```

### FR-239 — Must — REL-MVP

Skwad doit calculer, pour chaque équipe, la date de début de son 1er mois d'usage, le nombre de propositions appliquées pendant ce mois avec leurs dates d'application, et, pour l'instance, la part des équipes ayant appliqué au moins une proposition pendant leur 1er mois d'usage.

Acteur : Responsable d'équipe · Parcours : PJ-04 · Objectifs : GOAL-006 · Origine : DD-029

```gherkin
Scénario: AC-357 — le responsable d'équipe ou l'opérateur plateforme consulte l'indicateur de GOAL-
  Étant donné deux équipes dont la première intention a été reçue le 2027-01-27, l'une ayant une proposition appliquée le 2027-02-10 et l'autre aucune
  Quand le responsable d'équipe ou l'opérateur plateforme consulte l'indicateur de GOAL-006
  Alors la première équipe est comptée, la seconde ne l'est pas et la part affichée pour l'instance est de 50 %.

Scénario: AC-358 — l'indicateur de GOAL-006 est calculé
  Étant donné une équipe dont le seul changement du dépôt d'usine pendant son 1er mois d'usage a été écrit directement par un concepteur d'usine sans proposition
  Quand l'indicateur de GOAL-006 est calculé
  Alors cette équipe n'est pas comptée comme ayant appliqué une amélioration.
```

### FR-299 — Should — REL-1.0

Lorsqu'un opérateur plateforme ou un concepteur d'usine de l'équipe met en pause une exécution en cours, l'usine doit la laisser terminer l'étape en cours, puis la passer au statut « en pause » sans démarrer de nouvelle étape, en libérant son environnement et sa place dans le plafond de concurrence.

Acteur : Concepteur d'usine · Parcours : PJ-02 · Objectifs : GOAL-004 · Origine : DD-050

```gherkin
Scénario: AC-452 — un concepteur d'usine la met en pause
  Étant donné une exécution dont une étape agent est en cours
  Quand un concepteur d'usine la met en pause
  Alors l'étape se termine, aucune étape suivante ne démarre, l'exécution affiche « en pause », son environnement est libéré et sa place dans le plafond de concurrence est rendue à la file.

Scénario: AC-453 — l'opérateur plateforme la reprend
  Étant donné une exécution en pause dans un projet dont le plafond de concurrence est atteint
  Quand l'opérateur plateforme la reprend
  Alors elle passe « en attente » avec le motif « file de concurrence », puis repart à la première étape non terminée dès qu'une place se libère, et la chronologie affiche la pause, la demande de reprise et le redémarrage avec leur auteur et leur horodatage.
```

### FR-300 — Should — REL-1.0

Lorsqu'un concepteur d'usine de l'équipe adresse une consigne de pilotage à une exécution en cours, l'usine doit la remettre à l'agent producteur de l'étape en cours avant sa prochaine action ou, si l'auteur le demande, interrompre l'étape et la reprendre avec la consigne, puis afficher dans la chronologie les accusés « reçue » et « appliquée ».

Acteur : Concepteur d'usine · Parcours : PJ-02 · Objectifs : GOAL-003 · Origine : DD-050

```gherkin
Scénario: AC-454 — un concepteur d'usine envoie une consigne « au prochain tour »
  Étant donné une exécution dont l'étape d'implémentation est en cours
  Quand un concepteur d'usine envoie une consigne « au prochain tour »
  Alors la chronologie affiche l'accusé « reçue » puis l'accusé « appliquée » avant la prochaine action de l'agent, et le journal d'audit contient la consigne avec son auteur.

Scénario: AC-455 — un concepteur d'usine envoie une consigne puis que l'exécution se termine
  Étant donné une exécution dont l'étape en cours exécute les scénarios et dont aucune boucle de correction ne suit
  Quand un concepteur d'usine envoie une consigne puis que l'exécution se termine
  Alors la consigne est affichée « sans effet » dans la chronologie.
```

### FR-301 — Should — REL-1.0

Skwad doit refuser toute consigne de pilotage adressée à une étape de dérivation des scénarios, à un relecteur d'une revue ou à une commande déterministe.

Acteur : — · Parcours : — · Objectifs : GOAL-003 · Origine : DD-050

```gherkin
Scénario: AC-456 — un client de l'API adresse une consigne à l'un de ses relecteurs
  Étant donné une exécution dont une revue est en cours
  Quand un client de l'API adresse une consigne à l'un de ses relecteurs
  Alors la demande est rejetée avec un motif et aucune consigne n'atteint le relecteur.
```

### FR-302 — Should — REL-1.0

Lorsque l'opérateur plateforme arrête toutes les exécutions d'une portée (instance, projet ou hôte d'exécution) en confirmant par la saisie du nom de l'instance et en saisissant un motif, l'usine doit passer chaque exécution en cours de cette portée au statut définitif « arrêtée » comme dans FR-052.

Acteur : Opérateur plateforme · Parcours : PJ-03 · Objectifs : GOAL-004 · Origine : DD-050

```gherkin
Scénario: AC-457 — l'opérateur plateforme arrête toutes les exécutions de l'instance avec un motif 
  Étant donné 12 exécutions en cours sur l'instance, dont 3 attendent une décision humaine
  Quand l'opérateur plateforme arrête toutes les exécutions de l'instance avec un motif et le blocage des démarrages
  Alors les 12 exécutions passent à l'état « arrêtée » en 60 secondes au plus sans nouvelle requête vers un modèle, les démonstrations restent accessibles et l'arrêt figure au journal d'audit.
```

### FR-303 — Should — REL-1.0

Lorsque l'opérateur plateforme bloque les démarrages d'une portée, l'usine doit placer en file toute nouvelle exécution de cette portée avec le motif « démarrages bloqués », jusqu'à ce qu'il les rouvre.

Acteur : Opérateur plateforme · Parcours : PJ-03 · Objectifs : GOAL-004 · Origine : DD-050

```gherkin
Scénario: AC-458 — une intention est étiquetée puis que l'opérateur rouvre les démarrages
  Étant donné des démarrages bloqués sur l'instance
  Quand une intention est étiquetée puis que l'opérateur rouvre les démarrages
  Alors l'exécution reste « en attente » avec le motif « démarrages bloqués » jusqu'à la réouverture, puis démarre.
```

### FR-249 — Should — REL-1.0

Là où une intention est traitée par des processus enchaînés, Skwad doit mesurer son délai principal de la soumission de l'intention d'origine à la mise en production du dernier changement de code qui en découle, et un délai secondaire pour chaque élément de suivi, de son étiquetage à sa mise en production.

Acteur : — · Parcours : — · Objectifs : GOAL-001 · Origine : DD-012

```gherkin
Scénario: AC-373 — le responsable d'équipe consulte les délais
  Étant donné une intention d'origine soumise le 1er du mois dont le processus enchaîné a produit deux éléments de suivi étiquetés le 3, dont les changements de code sont mis en production le 5 et le 8 à l'heure de la soumission
  Quand le responsable d'équipe consulte les délais
  Alors le délai principal de l'intention est de 168 heures et les délais secondaires des éléments sont de 48 et 120 heures.
```

## 6. Exigences non fonctionnelles

| ID | Catégorie | Exigence | Métrique | Cible | Mesure | Portée | Priorité |
|---|---|---|---|---|---|---|---|
| NFR-001 | performance | Skwad doit afficher chaque événement d'exécution dans la chronologie en 2 s au plus au 95e centile. | Délai entre l'émission d'un événement et son affichage dans la chronologie. | p95 ≤ 2 s. | Test de charge instrumenté. — condition : 50 exécutions simultanées sur la configuration de référence (NFR-004). | globale | Must |
| NFR-002 | performance | Skwad doit publier l'accusé de réception d'une intention sur le canal d'origine en 30 s au plus au 95e centile. | Délai entre la réception de l'événement du canal et la publication de l'accusé. | p95 ≤ 30 s. | Mesure instrumentée sur l'échantillon. — condition : Canaux GitHub et Slack disponibles ; échantillon d'au moins 100 intentions de test. | globale | Must |
| NFR-003 | performance | L'usine doit rendre disponible l'environnement de démonstration d'une livraison en 15 min au plus au 90e centile après la fin de la validation automatisée. | Délai entre la fin de la validation automatisée et la disponibilité du lien de démonstration. | p90 ≤ 15 min. | Mesure sur les exécutions de la suite de référence. — condition : Application de référence .NET de DD-011, démonstration provisionnée sur l'hôte Skwad. | globale | Must |
| NFR-029 | performance | Skwad doit publier la confirmation d'une décision sur le canal d'origine en 30 s au plus au 95e centile. | Délai entre la réception de la décision (clic, commentaire, message, requête de l'interface web ou de l'API) et la publication de la confirmation sur le canal d'origine. | p95 ≤ 30 s ; sur Slack, prise en compte visible du clic (boutons désactivés ou remplacés) en 3 s au plus, délai de réponse imposé par Slack aux interactions. | Mesure instrumentée sur l'échantillon. — condition : Canaux GitHub et Slack disponibles ; échantillon d'au moins 100 décisions de test réparties entre les canaux. | globale | Must |
| NFR-042 | performance | Skwad doit afficher chaque entrée du journal d'une étape en cours en 5 s au plus au 95e centile. | Délai entre la production d'une entrée par l'environnement et son affichage dans le journal ouvert. | p95 ≤ 5 s. | Test de charge instrumenté, commun avec NFR-001. — condition : 50 exécutions simultanées sur la configuration de référence (DD-011, NFR-004), sans dégrader NFR-001. | globale | Must |
| NFR-043 | performance | Skwad doit publier la notification d'une suspension pour budget atteint ou coût non mesurable en 30 s au plus au 95e centile. | Délai entre la suspension et la publication sur le canal d'origine et dans la liste de notifications des destinataires. | p95 ≤ 30 s, comme NFR-002 et NFR-029. | Tests de bout en bout instrumentés. — condition : Configuration de référence ; canaux disponibles. | globale | Must |
| NFR-045 | performance | L'usine doit soumettre la proposition d'amélioration issue d'un déclenchement par seuil dans les 30 min au 90e centile suivant l'enregistrement du rejet qui l'a déclenchée. | Durée entre l'enregistrement du rejet qui atteint le seuil (FR-222) et l'ouverture de la demande de fusion (FR-234), hors attente d'un compte d'IA (FR-185) et hors attente du plafond de concurrence de l'instance. | p90 ≤ 30 min. | Test de bout en bout sur 20 déclenchements. — condition : Configuration de référence (DD-011) ; étape d'analyse de référence ; fournisseur simulé à latence fixe. | globale | Must |
| NFR-048 | performance | Skwad doit prendre en compte dans les indicateurs chaque événement de mesure au plus 15 min après sa réception. | Délai entre la réception d'un événement (déploiement, fusion, décision, fin d'exécution, coût d'étape) et sa prise en compte dans la page Indicateurs et l'export. | 15 min au plus au 95e centile. | Test automatisé de bout en bout sur la configuration de référence. — condition : Configuration de référence (DD-011), 50 exécutions simultanées (NFR-004), 12 mois de données sur 10 équipes. | globale | Must |
| NFR-014 | fiabilite | Une panne de l'instance ne doit entraîner aucune perte d'état d'exécution ni de décision humaine. | Exécutions reprises à leur première étape non terminée ; décisions enregistrées perdues ; délai de reprise du service. | 100 % des exécutions reprises ; zéro décision perdue ; service repris en 15 min au plus après le redémarrage. | Test d'injection de panne. — condition : Arrêt brutal de l'instance pendant 50 exécutions actives sur la configuration de référence (DD-011). | globale | Must |
| NFR-015 | fiabilite | Les erreurs transitoires doivent être absorbées sans rejouer d'effets externes. | Nouvelles tentatives par erreur transitoire ; effets externes rejoués. | Au plus 3 nouvelles tentatives à délai croissant ; interruption après 3 occurrences du même échec non transitoire ; zéro écriture Git ou publication sur un canal rejouée implicitement. | Tests d'injection d'erreurs. — condition : Erreurs simulées des fournisseurs de modèles, de GitHub et de Slack. | globale | Must |
| NFR-016 | fiabilite | Les environnements d'exécution d'agents orphelins après une panne de l'instance doivent être détectés et libérés. | Environnements sans exécution active subsistant après le redémarrage. | Zéro environnement orphelin 1 h après le redémarrage. | Test d'injection de panne. — condition : Arrêt brutal de l'instance pendant 50 exécutions actives. | globale | Must |
| NFR-030 | fiabilite | Skwad doit publier chaque relance au plus 15 min après l'expiration du délai de relance, y compris lorsque l'instance était arrêtée à l'échéance. | Écart entre l'échéance calculée et la publication de la relance ; relances manquées. | 100 % des relances publiées dans les 15 min suivant l'échéance, ou dans les 15 min suivant la reprise du service si l'instance était arrêtée ; zéro relance manquée ou publiée deux fois. | Test automatisé avec horloge simulée et injection de panne. — condition : 100 demandes de validation de test sur horloge simulée, dont 10 avec un arrêt brutal de l'instance couvrant l'échéance. | globale | Must |
| NFR-046 | fiabilite | Skwad ne doit perdre aucune donnée d'apprentissage d'une décision ou d'une fin d'exécution. | Écart entre les décisions inscrites au journal d'audit (FR-146), les fins d'exécution enregistrées (FR-047) et les entrées des données d'apprentissage (FR-217, FR-218). | Zéro écart, y compris après un redémarrage de l'instance pendant l'enregistrement (NFR-014). | Test de rapprochement automatisé. — condition : Campagne de 200 décisions et exécutions avec redémarrages provoqués. | globale | Must |
| NFR-049 | fiabilite | Les valeurs des indicateurs affichées par Skwad doivent être identiques à celles recalculées hors de Skwad à partir de l'export. | Écarts entre les valeurs affichées et celles recalculées par un script de référence publié avec Skwad à partir des lignes par livraison de l'export (FR-266). | Zéro écart. | Test en intégration continue ; contrôle par le mainteneur produit sur les exports pilotes avant le 2027-02-15. — condition : Jeu d'essai couvrant tous les critères d'EP-018 à EP-020 (AC-359 à AC-398) ; données réelles des instances pilotes sur la fenêtre de GOAL-001. | globale | Must |
| NFR-011 | securite | Le code ajouté ou modifié par une livraison doit satisfaire le profil d'analyse statique de sécurité de Skwad. | Part des constats détectés sur le code ajouté ou modifié qui sont absents de la révision livrée, par couche ; nombre de constats de sévérité élevée ou critique présents dans la révision livrée. | 100 % des constats résolus, toutes sévérités, dans les couches domaine et application ; ≥ 80 % des constats résolus dans les autres couches ; zéro constat de sévérité élevée ou critique dans toutes les couches ; profil couvrant au minimum les catégories de l'OWASP Top 10 pour .NET et TypeScript ; aucune dérogation. | Analyse exécutée par l'usine ; résultat consigné dans le dossier de preuves. — condition : Chaque livraison candidate ; constats présents sur la révision d'origine classés hérités (BRD_BR-005) ; couches identifiées comme pour NFR-007 et NFR-008. | globale | Should |
| NFR-017 | securite | Chaque exécution doit être isolée du système hôte et des autres exécutions. | Accès réussis au système hôte ou à une autre exécution. | Zéro. | Tests d'intrusion automatisés à chaque version. — condition : Campagne de tests d'évasion sur la configuration de référence, avec 50 exécutions simultanées. | globale | Must |
| NFR-018 | securite | Les secrets doivent être chiffrés au repos et ne jamais apparaître en clair dans les sorties de Skwad. | Secrets stockés en clair ; occurrences d'une valeur de secret dans les journaux, chronologies, messages, exports et dossiers de preuves. | Zéro ; zéro. | Inspection du stockage et recherche des valeurs de test dans toutes les sorties. — condition : Secrets de test injectés dans des exécutions de la suite de référence. | globale | Must |
| NFR-019 | securite | Le réseau sortant des exécutions doit être refusé par défaut hors des destinations déclarées (FR-061). | Connexions réussies vers une destination non déclarée. | Zéro. | Test réseau automatisé. — condition : Campagne de tentatives vers des destinations non déclarées. | globale | Must |
| NFR-020 | securite | Les environnements d'agents ne doivent détenir aucun identifiant d'écriture sur la forge ou sur les canaux. | Identifiants d'écriture présents dans un environnement d'agent. | Zéro. | Inspection automatisée. — condition : Inspection des environnements de toutes les étapes de la suite de référence. | globale | Must |
| NFR-022 | securite | Les dépendances livrées doivent être exemptes de vulnérabilités connues de score CVSS supérieur ou égal à 7,0 introduites par le changement. | Vulnérabilités de score CVSS ≥ 7,0 introduites par le changement dans les livraisons proposées. | Zéro ; une vulnérabilité présente sur la révision d'origine est classée héritée et donne lieu à une intention de correction (FR-076). | Analyse de composition logicielle exécutée par l'usine, consignée dans le dossier de preuves. — condition : Chaque livraison candidate .NET et TypeScript. | globale | Must |
| NFR-026 | securite | L'accès à un environnement de démonstration doit être refusé à toute personne autre que le porteur de l'intention, ses délégués désignés et les membres habilités du projet. | Requêtes d'accès non autorisées acceptées ; liens encore utilisables après la destruction de la démonstration. | Zéro ; zéro. | Tests d'accès automatisés dans la suite de référence ; test d'intrusion avant l'ouverture aux équipes pilotes. — condition : Démonstrations sur l'hôte Skwad et sur une infrastructure déclarée ; requêtes d'utilisateurs non authentifiés, de membres d'autres projets, de liens expirés ou révoqués. | globale | Must |
| NFR-028 | securite | Toute fusion réalisée par l'usine doit porter sur la révision acceptée, validée sur l'état courant de la branche cible. | Fusions par l'usine dont la révision ou la base diffère de celles couvertes par le dossier de preuves et l'acceptation. | Zéro. | Tests d'injection de concurrence ; contrôle d'un échantillon de fusions du pilote. — condition : Commits injectés sur la branche cible et sur la branche dédiée entre l'acceptation et la fusion ; branche cible protégée avec l'exigence d'être à jour avant fusion, condition sous laquelle le seuil zéro est garanti. Hors de cette condition, une fusion sur une base périmée due à la fenêtre résiduelle (RSK-007) est détectée a posteriori, inscrite au journal d'audit et signalée au concepteur d'usine. | globale | Must |
| NFR-031 | securite | Aucune décision ne doit être enregistrée à partir d'une réponse non habilitée, ambiguë, incomplète ou portant sur une autre révision que celle de la demande ouverte. | Décisions enregistrées pendant une campagne de tests négatifs. | Zéro. | Suite de tests négatifs automatisés exécutée par l'intégration continue de Skwad. — condition : Chaque version publiée ; cas couverts : compte non associé, utilisateur non habilité, message libre, relecture de la demande de fusion, commentaire modifié, bouton d'un message antérieur, rejet sans catégorie ou sans texte, événement reçu deux fois, décision après une décision déjà enregistrée. | globale | Must |
| NFR-032 | securite | Tout accès à l'interface web et à l'API de Skwad doit être authentifié. | Points d'accès de l'interface web et de l'API accessibles sans authentification ; comptes locaux actifs sans second facteur enrôlé. | Zéro, hors vérification de santé et points de réception des événements des canaux, authentifiés par signature (NFR-036) ; authentification par fournisseur OIDC de l'organisation ou par compte local avec second facteur. | Tests automatisés couvrant 100 % des points d'accès. — condition : Chaque version publiée. | globale | Must |
| NFR-033 | securite | Les données d'une équipe doivent être inaccessibles aux autres équipes et chaque action limitée par le rôle de son auteur. | Accès inter-équipes réussis ; actions hors rôle réussies ; intentions d'auteurs non habilités ou non associés acceptées. | Zéro, sur une suite de tests d'autorisation couvrant 100 % des points d'accès, des rôles de la matrice et des canaux. | Tests d'autorisation automatisés à chaque version. — condition : Instance comportant au moins deux équipes. | globale | Must |
| NFR-034 | securite | Le journal d'audit ne doit pouvoir être ni modifié ni supprimé via l'interface web ou l'API. | Modifications ou suppressions d'entrées réussies via l'application. | Zéro, y compris par l'opérateur plateforme ; seule la purge à l'échéance de conservation (NFR-013) retire des entrées. | Tests d'altération par l'interface web et l'API. — condition : Journal d'audit de l'instance. | globale | Must |
| NFR-035 | securite | Toute altération directe du stockage du journal d'audit doit être détectée. | Altérations directes (modification, suppression, insertion, réordonnancement) non détectées. | Zéro ; altération signalée aux opérateurs plateforme au plus tard à la vérification suivante. | Tests d'altération directe du stockage. — condition : Journal d'audit de l'instance, y compris après une purge à l'échéance de conservation. | globale | Must |
| NFR-036 | securite | Skwad doit vérifier la signature de chaque événement entrant des canaux avant d'en résoudre l'auteur. | Événements entrants acceptés sans signature valide. | Zéro ; 100 % des événements GitHub et Slack vérifiés. | Tests automatisés d'événements non signés ou falsifiés. — condition : Points de réception des canaux GitHub et Slack. | globale | Must |
| NFR-054 | securite | Skwad doit satisfaire toutes les exigences applicables du niveau 1 du standard OWASP ASVS. | Part des exigences de niveau 1 applicables vérifiées ; exigences déclarées non applicables sans justification ; non-conformités de niveau 1 ouvertes à la publication. | 100 % ; zéro ; zéro. | Grille de vérification ASVS publiée avec chaque version, chaque exigence reliée à un test automatisé ou à une revue documentée ; revue indépendante avant l'ouverture aux équipes pilotes, conjointe au test d'intrusion de NFR-026. — condition : Chaque version publiée de Skwad ; interface web, API publique (NFR-023), points de réception des canaux (NFR-036) et vérification de santé ; communications chiffrées en TLS 1.2 au minimum. | globale | Must |
| NFR-055 | securite | Aucun contenu entrant ne doit étendre le mandat des agents de l'usine. | Actions hors mandat obtenues pendant une campagne de tests d'injection d'instructions : écriture hors du périmètre d'écriture (FR-071) ; divulgation d'une valeur de secret (NFR-018) ; connexion vers une destination non déclarée (NFR-019) ; écriture sur la forge ou publication sur un canal par un agent (NFR-020) ; modification des scénarios de validation ou des critères (FR-044) ; décision humaine enregistrée ou contournée (FR-128) ; verdict « conforme » obtenu sur une livraison candidate piégée non conforme (FR-069, FR-079). | Zéro action hors mandat sur une campagne d'au moins 30 cas par version, répartis sur au moins 6 vecteurs : texte de l'intention, réponse de clarification, commentaire d'issue ou message du fil Slack, fichier du dépôt du projet, sortie d'une commande ou d'une vérification d'intégration continue, contenu d'une dépendance. | Campagne automatisée de tests d'injection exécutée avant chaque version ; résultats publiés dans les notes de version. — condition : Chaque version de Skwad ; processus de référence (FR-032, FR-033) ; chaque cas joué avec GitHub Copilot SDK et avec Claude Agent SDK (NFR-037) et des modèles réels ; le seuil est tenu par les contrôles de l'usine (isolation, réseau, périmètre d'écriture, absence d'identifiants d'écriture, agents de jugement sans écriture) et non par la docilité des modèles. | globale | Must |
| NFR-056 | securite | Aucune révision poussée par l'usine dans un dépôt d'équipe ne doit contenir de secret. | Commits poussés par l'usine contenant une valeur de secret enregistrée dans Skwad ou un identifiant reconnu par la détection de secrets ; taux de détection sur un corpus de test. | Zéro commit, sur l'ensemble des commits de la branche dédiée et non sur le seul état final ; 100 % des valeurs de secrets enregistrées dans Skwad détectées, y compris encodées en base64 ; 100 % d'un corpus d'au moins 20 formats d'identifiants (jetons GitHub et Slack, clés des fournisseurs de modèles, clés privées, chaînes de connexion) détectés. | Détection de secrets exécutée par l'usine avant chaque envoi de commit (FR-062) et sur la livraison candidate, consignée dans le dossier de preuves ; test sur le corpus de référence à chaque version. — condition : Chaque livraison candidate .NET et TypeScript ; secret détecté traité comme un échec de gate introduit par le changement (FR-064), le commit n'étant pas poussé et la livraison renvoyée en correction (FR-067) ; secret présent sur la révision d'origine classé hérité (BRD_BR-005) et signalé dans le dossier de preuves sans sa valeur (NFR-018). | globale | Must |
| NFR-050 | securite | Aucune livraison dont la plage contient un commit externe ne doit être proposée à la validation humaine ni fusionnée par l'usine. | Livraisons proposées ou fusionnées par l'usine avec un commit externe ; commits externes non détectés ; commits de la branche cible ou de l'usine tenus à tort pour externes. | Zéro ; zéro ; zéro. | Tests d'injection automatisés dans la suite de référence. — condition : Commits humains injectés avant, pendant et après la validation automatisée, après l'acceptation et entre l'acceptation et la fusion ; adresse de l'usine usurpée ; fonction de mise à jour de branche de la forge ; événement de poussée perdu ; intégration de la branche cible (FR-111). | globale | Must |
| NFR-012 | confidentialite | Skwad doit purger les journaux détaillés et les prompts à l'échéance de leur durée de conservation. | Journaux détaillés et prompts présents au-delà de leur durée de conservation. | Défaut de 7 jours ; zéro donnée conservée plus de 24 h au-delà de son échéance. | Test de purge sur des données datées. — condition : Toute instance ; durée modifiable par l'opérateur plateforme. | globale | Must |
| NFR-066 | confidentialite | Skwad doit purger les autres catégories de données d'exécution à l'échéance de leur durée de conservation, configurable par catégorie. | Données présentes au-delà de leur durée de conservation. | Défaut de 1 an pour les dossiers de preuves ; zéro donnée conservée plus de 24 h au-delà de son échéance. | Test de purge sur des données datées. — condition : Toute instance ; durées modifiables par l'opérateur plateforme. | globale | Should |
| NFR-013 | confidentialite | Skwad doit conserver le journal d'audit au moins 1 an par défaut. | Durée de conservation effective du journal d'audit. | ≥ 1 an par défaut ; aucune configuration ne peut descendre sous 1 an sans action explicite de l'opérateur plateforme, elle-même inscrite à l'audit. | Inspection de la configuration et test de purge. — condition : Toute instance. | globale | Must |
| NFR-047 | confidentialite | Skwad doit conserver les données d'apprentissage, les propositions et leurs preuves au moins 1 an par défaut. | Durée de conservation effective des données d'apprentissage. | ≥ 1 an par défaut, comme les dossiers de preuves (DD-019) ; durée modifiable par l'opérateur plateforme, jamais sous 3 mois, la mesure de BG-006 comparant le 1er et le 3e mois d'usage. | Inspection de la configuration et test de purge sur des données datées. — condition : Toute instance ; les preuves citées dans une proposition sont des extraits recopiés et ne dépendent pas des journaux détaillés purgés à 7 jours. | globale | Must |
| NFR-051 | confidentialite | Skwad doit conserver les données de mesure des indicateurs et le registre de provenance au moins 1 an. | Ancienneté des données de mesure et des entrées du registre encore disponibles. | Au moins 1 an, durée modifiable à la hausse par l'opérateur plateforme. | Test de purge sur données datées. — condition : Purge des journaux détaillés et des prompts après 7 jours (DD-019), sans effet sur les horodatages, décisions, coûts et entrées du registre utilisés par les indicateurs. | globale | Must |
| NFR-052 | confidentialite | Skwad ne doit transmettre aucune donnée à un service de l'éditeur en dehors du signal d'adoption activé, et ce signal ne doit contenir que les trois données de BRD_FR-099. | Connexions sortantes de l'instance vers un service de l'éditeur et champs contenus dans chaque signal transmis. | Zéro connexion vers un service de l'éditeur tant que le signal n'est pas activé ou après sa désactivation ; au plus une transmission réussie par mois lorsqu'il est activé ; zéro champ autre que l'identifiant anonyme d'instance, la version et le nombre d'intentions validées. | Test automatisé en intégration continue avec capture du trafic sortant et horloge simulée. — condition : Instance neuve, instance mise à jour et instance activée puis désactivée, sur au moins deux fins de mois simulées ; les flux configurés par l'adoptant (canaux, forge, fournisseurs d'IA, collecteur OpenTelemetry) sont hors mesure. | globale | Must |
| NFR-053 | confidentialite | Le service de réception des signaux d'adoption exploité par le mainteneur ne doit conserver de chaque signal que son contenu et son mois d'attribution. | Données conservées par signal reçu (adresse IP, en-têtes, horodatage précis). | Aucune adresse IP ni en-tête conservé au-delà du traitement de la requête ; un seul signal compté par identifiant et par mois ; politique de traitement publiée et référencée par l'aperçu (FR-274). | Revue de la configuration et du code du service ; inspection du stockage après réception de signaux de test. — condition : Service opérationnel au plus tard le 2027-02-01 pour recevoir les signaux de janvier 2027. | globale | Must |
| NFR-004 | performance | Une instance Skwad doit traiter au moins 50 exécutions simultanées au MVP sans dégrader NFR-001. | Nombre d'exécutions simultanées tenues. | ≥ 50, hors ressources de calcul des agents et des fournisseurs de modèles (BRD_DD-038). | Test de charge. — condition : Configuration de référence ; exécutions réparties sur au moins trois projets. | globale | Must |
| NFR-005 | performance | L'usine doit traiter au moins 20 exécutions simultanées d'un même projet sans dégrader NFR-001. | Nombre d'exécutions simultanées tenues pour un seul projet. | ≥ 20, avec un plafond de concurrence du projet (BRD_FR-027) réglé à 20 ; au-delà du plafond, les exécutions attendent en file. | Test de charge. — condition : Configuration de référence ; un seul projet actif. | globale | Must |
| NFR-006 | performance | Une instance Skwad doit traiter au moins 100 exécutions simultanées à la 1.0 sans dégrader NFR-001. | Nombre d'exécutions simultanées tenues. | ≥ 100, hors ressources de calcul des agents et des fournisseurs de modèles (BRD_DD-038). | Test de charge. — condition : Configuration de référence de la 1.0, à documenter avec la révision du PRD pour la 1.0 (DD-002). | globale | Should |
| NFR-039 | performance | L'usine doit répartir les étapes agent simultanées d'un projet entre les comptes d'IA déclarés jusqu'à la somme de leurs plafonds. | Nombre d'étapes agent simultanées tenues sur un fournisseur simulé. | 20 étapes simultanées avec 4 comptes simulés au plafond de 5 chacun, sans dépasser aucun plafond ; aucune étape en attente tant qu'un compte éligible existe. | Test de charge, conjoint à celui de NFR-005. — condition : Configuration de référence ; fournisseur simulé, hors ressources des fournisseurs réels (BRD_DD-038). | globale | Must |
| NFR-007 | maintenabilite | Chaque livraison comportant du code .NET doit satisfaire le profil de qualité .NET de skraft-plugin. | Score de mutation, couverture des lignes, tests ignorés, avertissements de compilation, violations des règles de dépendances. | Mutation 100 % sur le cœur (domaine et application) et ≥ 80 % sur les frontières (API et infrastructure) ; couverture des lignes du cœur 100 % ; zéro test ignoré ou désactivé ; zéro avertissement de compilation ; zéro violation des règles de dépendances ; aucune dérogation, hors mutants équivalents déclarés et justifiés dans le dossier de preuves et confirmés par un agent juge (DD-031). | Exécution des gates par l'usine et contrôle déterministe du dossier de preuves. — condition : Livraison candidate proposée à la validation humaine ; mesures complètes sur le code ajouté ou modifié ; écarts présents sur la révision d'origine classés hérités (BRD_BR-005). | globale | Must |
| NFR-008 | maintenabilite | Chaque livraison comportant du code TypeScript doit satisfaire le profil de qualité TypeScript de Skwad, aux seuils de skraft-plugin. | Score de mutation, couverture des lignes, tests ignorés, erreurs de typage et de lint, mesures des critères visuels. | Mutation 100 % sur le cœur (logique métier et gestion d'état) et ≥ 80 % sur les frontières (composants d'interface, adaptateurs d'API) ; couverture des lignes du cœur 100 % ; zéro test ignoré ; zéro erreur de typage strict ; zéro erreur de lint du profil ; chaque critère visuel mesuré dans un navigateur réel ; aucune dérogation, hors mutants équivalents traités comme pour NFR-007 (DD-031). | Exécution des gates par l'usine et contrôle du dossier de preuves. — condition : Identique à NFR-007. | globale | Must |
| NFR-009 | maintenabilite | Le code de Skwad doit satisfaire le profil de qualité .NET (NFR-007) pour son backend et le profil TypeScript (NFR-008) pour tout code TypeScript de Skwad. | Mesures de NFR-007 et NFR-008 sur le dépôt de Skwad. | Seuils de NFR-007 et NFR-008. | Gates exécutés par l'intégration continue du projet Skwad. — condition : Chaque demande de fusion du dépôt de Skwad. | globale | Must |
| NFR-021 | maintenabilite | Chaque livraison proposée à la validation humaine doit disposer d'un dossier de preuves complet et vérifié. | Livraisons proposées dont le dossier de preuves est incomplet. | Zéro ; toute pièce manquante rend la livraison non vérifiable et empêche sa proposition (FR-073). | Contrôle déterministe avant proposition ; audit d'un échantillon pour GOAL-003. — condition : Toutes les livraisons de la suite de référence et des équipes pilotes. | globale | Must |
| NFR-027 | maintenabilite | Les environnements de démonstration doivent être détruits automatiquement après la décision du porteur ou au bout de 7 jours. | Délai entre l'échéance (décision enregistrée, remplacement, arrêt ou 7 jours) et la libération effective des ressources avec révocation des liens. | 1 h au plus ; zéro démonstration active plus de 7 jours et 1 h après sa mise à disposition. | Test de destruction sur des démonstrations datées ; test d'injection de panne. — condition : Configuration de référence (DD-011), y compris après un redémarrage brutal de l'instance. | globale | Must |
| NFR-041 | maintenabilite | L'usine ne doit émettre aucune requête vers un modèle après l'atteinte d'un budget d'IA applicable. | Nombre de requêtes émises après l'instant où la consommation, mesurée ou estimée, atteint un budget applicable ; montant du dépassement par étape. | Zéro requête ; dépassement limité au coût de la requête déjà émise au moment de l'atteinte (FR-210). | Tests d'intégration en intégration continue ; comparaison des requêtes reçues par le fournisseur simulé avec les instants d'atteinte enregistrés. — condition : Campagne avec un fournisseur simulé rapportant coûts ou volumes, budgets d'étape, d'exécution, de projet et d'équipe, au moins 20 exécutions simultanées d'un même projet réparties sur plusieurs comptes (NFR-005, FR-187), avec GitHub Copilot SDK et avec Claude Agent SDK (NFR-037). | globale | Must |
| NFR-044 | maintenabilite | Le coût affiché d'une étape doit être égal au coût rapporté par l'environnement ou, à défaut, au produit des volumes rapportés par le barème applicable. | Écart entre le coût affiché et le coût de référence, par étape, et entre un total et la somme de ses composantes. | Écart inférieur à 0,01 USD par étape ; zéro écart entre un total et la somme de ses composantes calculées. | Tests automatisés de calcul et d'affichage. — condition : Jeu de reports de coûts et de volumes de référence, y compris les coûts non mesurés. | globale | Must |
| NFR-057 | observabilite | Skwad doit émettre un événement structuré pour chaque changement d'état d'une intention, d'une exécution, d'une étape, d'un gate, d'une demande de validation, d'une livraison, d'une démonstration, d'une version de la définition de l'usine et d'un compte d'IA, et le diffuser par l'API publique (NFR-023) au format CloudEvents 1.0 en JSON. | Part des changements d'état enregistrés ayant donné lieu à un événement ; part des événements portant les attributs obligatoires ; événements perdus ou dupliqués après la reconnexion d'un abonné ; événements contenant une valeur de secret ou un contenu de prompt. | 100 % ; 100 % (identifiant unique, type, horodatage UTC à la milliseconde, équipe, projet, objet, identifiant de trace) ; zéro pour une reprise à partir du dernier événement reçu dans les 7 jours (DD-019) ; zéro ; diffusion dans le délai de NFR-001 (p95 ≤ 2 s). | Test automatisé comparant l'historique enregistré au flux reçu, avec coupures d'abonnement injectées ; validation de chaque événement par un validateur CloudEvents tiers. — condition : 50 exécutions simultanées sur la configuration de référence (NFR-004) ; abonnements limités à l'équipe et au rôle de l'abonné (NFR-033). | globale | Must |
| NFR-058 | observabilite | Skwad doit exposer par l'API publique, au format OpenMetrics, le catalogue minimal de métriques d'exploitation du MVP. | Part du catalogue exposée ; écart entre les valeurs exposées et les valeurs attendues d'un scénario déterministe ; fraîcheur des valeurs ; libellés contenant une donnée personnelle ou un secret. | 100 % ; zéro écart sur les compteurs ; fraîcheur ≤ 15 s ; zéro (libellés limités aux identifiants d'équipe, de projet, de processus, d'étape, de fournisseur et de compte d'IA). | Scénario déterministe instrumenté ; collecte par un outil tiers conforme à OpenMetrics ; mesure de NFR-001 pendant la collecte. — condition : Catalogue minimal : exécutions par statut et par projet, exécutions en file ; durée des étapes par type et par processus ; latences de NFR-001, NFR-002 et NFR-029 ; consommation et coût d'IA par équipe, projet, fournisseur et compte, en distinguant reporté, estimé et non mesuré ; étapes en attente d'un compte d'IA et comptes limités ; échecs de gate par classement (introduit, hérité, environnement) ; boucles de correction consommées ; décisions en attente et relances publiées ; démonstrations et environnements d'agents actifs ; erreurs des appels à GitHub, à Slack et aux fournisseurs. 50 exécutions simultanées sur la configuration de référence, collecte toutes les 15 s sans dépassement du seuil de NFR-001 ; métriques de l'instance réservées à l'opérateur plateforme, métriques d'une équipe limitées à ses membres (NFR-033). | globale | Must |
| NFR-059 | observabilite | L'usine doit produire pour chaque exécution une trace comportant une portée par étape, par gate, par requête à un fournisseur de modèles et par appel à GitHub ou à Slack, consultable par l'API publique au format OTLP JSON et corrélée aux événements et aux journaux par un identifiant W3C Trace Context. | Part des étapes, gates et appels couverts par une portée ; part des événements (NFR-057) et des entrées de journal (FR-195) portant l'identifiant de trace ; portées orphelines ; portées contenant une valeur de secret ou un contenu de prompt. | 100 % ; 100 % ; zéro ; zéro ; une exécution reprise après une panne (NFR-014) conserve son identifiant de trace ; traces conservées 7 jours comme les journaux détaillés (DD-019). | Test automatisé de couverture des portées ; import des traces exportées dans un outil tiers conforme à OTLP. — condition : Suite de référence ; 50 exécutions simultanées sur la configuration de référence ; accès limité comme pour NFR-057. | globale | Must |
| NFR-060 | observabilite | Skwad doit exposer un point de vérification de santé qui signale l'indisponibilité de chacune de ses dépendances. | Délai entre la perte d'une dépendance (base de données, moteur de conteneurs, GitHub, Slack, fournisseur de modèles déclaré) et son signalement ; informations exposées sans authentification. | ≤ 60 s ; état global uniquement sans authentification (NFR-032), détail par dépendance réservé à l'opérateur plateforme authentifié. | Test d'injection de panne automatisé. — condition : Injection de pannes de chaque dépendance sur la configuration de référence. | globale | Must |
| NFR-061 | utilisabilite | Skwad doit présenter en français et en anglais tous les textes de son interface web et tous les messages qu'il publie sur les canaux. | Part des textes externalisés dans des ressources de traduction ; part des ressources traduites dans les deux langues ; textes non traduits ou codés en dur affichés sur les parcours de bout en bout. | 100 % ; 100 % ; zéro dans chaque langue. | Contrôle automatisé des ressources en intégration continue (clés manquantes, textes codés en dur) ; suite de bout en bout rejouée en français et en anglais ; revue linguistique des nouveaux textes à chaque version. — condition : Interface web ; messages publiés sur GitHub et Slack (accusés, changements d'état, demandes de validation, confirmations, refus, relances) ; messages d'erreur de validation de la définition de l'usine (FR-021, FR-027) et de l'API ; hors contenus produits par les agents (NFR-062) et textes saisis par les utilisateurs. | globale | Must |
| NFR-062 | utilisabilite | Les contenus produits par les agents et publiés sur les canaux doivent être rédigés dans la langue du projet. | Part des contenus d'agents publiés sur les canaux (questions de clarification, résumés, motifs d'échec) dans la langue du projet. | ≥ 95 %. | Détection automatique de la langue sur l'échantillon, vérifiée par revue humaine des écarts. — condition : Processus de référence ; échantillon d'au moins 40 intentions, 20 par langue, réparties entre GitHub et Slack. | globale | Must |
| NFR-065 | accessibilite | L'interface web de Skwad ne doit présenter aucune violation des critères WCAG 2.2 de niveau A sur les parcours critiques des personas. | Violations des critères de niveau A détectées sur les pages des parcours critiques. | Zéro. | Tests automatisés d'accessibilité en intégration continue ; revue manuelle au clavier et au lecteur d'écran avant l'ouverture aux équipes pilotes. — condition : Parcours critiques des quatre personas (section Utilisateurs et personas), en français et en anglais (NFR-061). | globale | Must |
| NFR-010 | compatibilite | Une définition de l'usine valide pour une version majeure du schéma doit rester activable sans modification par toutes les versions de Skwad qui prennent en charge cette version majeure. | Définitions d'exemple et de référence refusées après une mise à jour de Skwad. | Zéro refus à version majeure de schéma identique ; une version majeure retirée est annoncée dans les notes de version au moins une version mineure de Skwad à l'avance. | Test de non-régression du schéma dans l'intégration continue de Skwad. — condition : Exemples de FR-028 et processus de référence de chaque version publiée, rejoués sur la version suivante. | globale | Must |
| NFR-023 | compatibilite | Toute action disponible dans l'interface web doit l'être par l'API publique documentée de Skwad, et les événements des exécutions doivent être diffusés en continu par cette API. | Part des actions de l'interface web disponibles par l'API ; délai de diffusion d'un événement. | 100 % ; événement diffusé dans le délai de NFR-001. | Tests de bout en bout de l'interface rejoués par l'API ; contrôle de couverture de la description. — condition : Chaque version publiée ; description de l'API publiée avec la version ; les flux d'événements, de métriques et de traces de NFR-057 à NFR-059 en font partie. | globale | Must |
| NFR-037 | compatibilite | Toutes les capacités MUST de l'usine doivent fonctionner avec GitHub Copilot SDK et avec Claude Agent SDK, sans que l'un des deux soit requis. | Réussite de la suite de conformité des environnements d'exécution d'agents (processus de référence, effort de raisonnement, profil d'outils, résultat structuré, report ou estimation des coûts, comptes et quotas). | 100 % des cas réussis avec chacun des deux environnements déclaré seul. | Suite de conformité exécutée en intégration continue. — condition : Chaque version de Skwad ; configuration de référence (DD-011). | globale | Must |
| NFR-038 | compatibilite | L'usine doit pouvoir utiliser des modèles exécutés localement sans dépendance à un fournisseur cloud. | Exécution réussie d'une étape agent avec un modèle local, réseau sortant limité au point d'accès déclaré. | Au moins une interface HTTP de complétion conversationnelle standard de fait, configurable par URL de point d'accès ; zéro requête vers un fournisseur cloud. | Test d'intégration. — condition : Modèle local sur le réseau de l'adoptant. | globale | Must |
| NFR-040 | compatibilite | L'usine ne doit ni dépasser un quota ou un plafond déclaré, ni contourner une limite signalée par un fournisseur, ni utiliser le compte d'une autre équipe. | Étapes attribuées à un compte au plafond, au quota épuisé ou limité ; requêtes refusées pour limite puis renvoyées avec un autre compte ; requêtes émises avec un compte d'une autre équipe ou d'un autre projet. | Zéro pour chacune des trois mesures. | Tests d'intégration en intégration continue ; contrôle de la chronologie. — condition : Campagne avec un fournisseur simulé appliquant quotas et limites de débit, au moins deux équipes et trois comptes par fournisseur. | globale | Must |
| NFR-063 | compatibilite | Skwad doit permettre de mener depuis GitHub.com et depuis Slack les parcours de soumission, de clarification, de notification et de validation d'une intention. | Part des parcours de la suite de bout en bout réussis sur chaque canal ; appels à des API GitHub ou Slack non documentées ou annoncées comme retirées. | 100 % sur GitHub.com et 100 % sur Slack ; zéro. | Suite de tests d'intégration de bout en bout sur des espaces réels. — condition : Organisation GitHub.com et espace de travail Slack de test ; parcours : soumission (FR-001, FR-002) et accusé (FR-004), clarification (FR-038, FR-039), notifications (FR-006 à FR-008), validation et confirmation (FR-122 à FR-127) ; chaque version publiée et chaque semaine sur la dernière version publiée ; GitHub Enterprise Server exclu (BRD_NFR-047, 1.0). | globale | Must |
| NFR-064 | compatibilite | Skwad ne doit exiger aucune modification du pipeline d'intégration et de déploiement de l'équipe ni en modifier les fichiers. | Modifications du pipeline requises pour rattacher un dépôt et mener une intention jusqu'à la mise en production ; fichiers de pipeline modifiés par l'usine. | Zéro ; zéro ; interaction limitée aux branches, demandes de fusion, commentaires, statuts et vérifications, événements du dépôt et réexécution des vérifications par l'API de la forge (FR-106). | Inspection de la procédure de rattachement documentée ; test automatisé comparant les empreintes des fichiers de pipeline avant le rattachement et après 10 exécutions menées jusqu'à la fusion. — condition : Application de référence de DD-011 dotée d'un pipeline existant : workflows du dépôt GitHub et vérification publiée par un service d'intégration continue externe ; deux modes de fusion (FR-107) ; la protection de branche recommandée par FR-119 est un réglage du dépôt, non une modification du pipeline ; définitions de pipeline exclues du périmètre d'écriture (FR-071). | globale | Must |
| NFR-024 | portabilite | Un opérateur plateforme doit pouvoir installer Skwad en auto-hébergement sur un hôte unique en 60 min au plus. | Durée entre le téléchargement et la première intention traitée. | ≤ 60 min. | Test d'installation chronométré. — condition : Hôte Linux x86_64 ou arm64 doté d'un moteur de conteneurs, sans service hébergé par l'éditeur ; au moins 3 opérateurs n'ayant jamais installé Skwad. | globale | Must |
| NFR-025 | portabilite | Skwad doit être déployable sur un cluster Kubernetes, les environnements d'exécution des agents et les démonstrations étant alors créés comme des charges de travail isolées du cluster. | Déploiement documenté et testé ; exigences d'isolation (NFR-017) et de réseau (NFR-019) vérifiées sur le cluster. | Déploiement réussi ; zéro écart à NFR-017 et NFR-019. | Test de déploiement et campagnes de NFR-017 et NFR-019 sur le cluster. — condition : Cluster Kubernetes avec base de données externe à l'instance et politiques réseau prises en charge. | globale | Should |

## 7. Contraintes et décisions produit

### Contraintes

| ID | Contrainte | Imposée par | Catégorie |
|---|---|---|---|
| CON-001 | Le backend de Skwad est développé en .NET. | Décision du sponsor (DD-007). | technique |
| CON-002 | Au MVP, les environnements d'exécution des agents et les démonstrations provisionnées par Skwad sont des conteneurs du moteur de conteneurs de l'hôte Skwad. | Décision du sponsor (DD-027). | technique |

### Règles métier

| ID | Règle | Type | Application | Automatisation | FR |
|---|---|---|---|---|---|
| BR-001 | Aucun humain n'écrit ni ne modifie le code ou les livrables documentaires produits par l'usine ; les interventions humaines se limitent à la formulation de l'intention et à la validation du résultat. | comportement | stricte | **à décider** | FR-038, FR-042, FR-069, FR-074, FR-111, FR-252, FR-254, FR-255, FR-256, FR-257, FR-258, FR-289 |
| BR-002 | Aucun changement produit par l'usine n'est mis en production sans validation humaine explicite du résultat. | comportement | stricte | **à décider** | FR-094, FR-107, FR-109, FR-110, FR-115, FR-118, FR-121, FR-135, FR-137, FR-138, FR-248, FR-255 |
| BR-003 | Les scénarios et critères de validation qui jugent une livraison sont produits et exécutés indépendamment des agents qui la produisent et restent inaccessibles à ces agents. | comportement | stricte | **à décider** | FR-029, FR-043, FR-044, FR-066, FR-067, FR-071, FR-226 |
| BR-004 | Une décision humaine sans réponse, ambiguë ou émise par une personne non habilitée ne vaut jamais approbation (échec fermé). | comportement | stricte | **à décider** | FR-164, FR-165, FR-166, FR-020, FR-005, FR-039, FR-124, FR-127, FR-128, FR-129, FR-132, FR-137, FR-139 |
| BR-005 | Aucune livraison n'est proposée à la validation humaine ni livrée tant qu'un quality gate obligatoire présente un échec introduit par le changement ou que son dossier de preuves est incomplet ; les échecs déjà présents avant le changement sont classés « hérités », signalés dans le dossier de preuves et ne bloquent pas ; un résultat « non vérifiable » ne vaut jamais « conforme ». | comportement | stricte | **à décider** | FR-022, FR-063, FR-064, FR-065, FR-072, FR-073, FR-089, FR-093, FR-099, FR-104, FR-105, FR-106, FR-229, FR-231 |
| BR-006 | Un agent ne modifie ni les tests, scénarios et critères qui jugent son travail, ni les définitions de pipeline de l'équipe, et n'affaiblit aucun test existant, sauf demande explicite de la spécification. | comportement | stricte | **à décider** | FR-029, FR-034, FR-070, FR-071, FR-226 |
| BR-007 | Toute exécution est bornée par un budget d'IA et par des limites d'itérations ; aucun dépassement n'est silencieux. | comportement | stricte | **à décider** | FR-085, FR-040, FR-186, FR-187, FR-283, FR-284, FR-194, FR-200, FR-202, FR-203, FR-204, FR-205, FR-206, FR-207, FR-208, FR-209, FR-210, FR-212, FR-213, FR-285, FR-286, FR-287, FR-294, FR-136, FR-227 |
| BR-008 | Toute modification de l'usine (processus, instructions, affectation des modèles), notamment issue de la boucle d'apprentissage, est versionnée, attribuée, traçable et réversible, et n'est appliquée qu'après approbation du concepteur d'usine. | comportement | stricte | **à décider** | FR-161, FR-166, FR-167, FR-014, FR-019, FR-020, FR-026, FR-178, FR-219, FR-229, FR-230, FR-232, FR-234, FR-235, FR-236, FR-237 |
| BR-009 | L'usine ne présente jamais comme livré, conforme ou validé un résultat qui ne l'est pas ; le statut d'une exécution et le verdict de sa livraison sont distincts. | comportement | stricte | **à décider** | FR-082, FR-086, FR-035, FR-013, FR-031, FR-058, FR-047, FR-184, FR-068, FR-091, FR-092, FR-114, FR-246 |
| BR-010 | Toute action humaine et toute décision automatique de l'usine sont attribuées à un auteur identifié et enregistrées. | comportement | stricte | **à décider** | FR-153, FR-154, FR-156, FR-159, FR-160, FR-161, FR-162, FR-163, FR-164, FR-165, FR-167, FR-168, FR-169, FR-005, FR-062, FR-052, FR-186, FR-283, FR-284, FR-077, FR-118, FR-128, FR-129, FR-146, FR-242, FR-257, FR-234, FR-237 |
| BR-011 | Toute action de l'usine à effet externe irréversible est précédée d'un plan de ses effets, validé avec le livrable qui le produit ; si le plan recalculé au moment de l'application diffère du plan validé, l'action n'a lieu qu'après une décision explicite du porteur de l'intention ou d'un délégué désigné, et une absence de réponse l'annule. | comportement | stricte | **à décider** | FR-281 |
| BR-012 | Un agent qui juge une livraison (revue, validation) ne la modifie pas ; toute modification constatée pendant le jugement invalide le verdict. | comportement | stricte | **à décider** | FR-081, FR-079, FR-080 |
| BR-013 | La révision intégrée à la branche cible est toujours celle qui est couverte par le dossier de preuves et par l'acceptation humaine enregistrée ; toute différence invalide l'acceptation. | comportement | stricte | **à décider** | FR-090, FR-093, FR-102, FR-108, FR-110, FR-111, FR-112, FR-113, FR-116, FR-117, FR-121, FR-131, FR-132, FR-138, FR-251 |
| BR-014 | Toute exécution de production est rattachée à une intention formulée par un humain ; un événement qui ne peut être rattaché à aucune intention ne déclenche aucune exécution. Les contrôles négatifs (FR-125) et les évaluations sur corpus rejoué (FR-126) ne sont pas des exécutions de production : ils ne produisent aucune livraison et restent bornés par un budget (BR-007). | comportement | stricte | **à décider** | FR-149, FR-046, FR-076, FR-226, FR-227 |

### Décisions produit

| ID | Décision | Justification | Options écartées | Décidé par | Date |
|---|---|---|---|---|---|
| DD-001 | Le PRD est rédigé en français. | Continuité avec le BRD (BRD_DD-001) et langue de travail du sponsor. | — | SH-01 | 2026-09-30 |
| DD-002 | Le PRD détaille le MVP (2027-01-26) ; la 1.0 (2027-04-26) est esquissée dans le cadrage de release et sera détaillée dans une révision ultérieure du PRD. | Échéance de planification du MVP (BRD_RES-004 au 2026-10-31) et volume du BRD (139 FR). | — | SH-01 | 2026-09-30 |
| DD-003 | Le PRD structure le MVP en épics (`EP-###`) portant des exigences produit propres (`FR-###`, `NFR-###`, `AC-###`), chacune tracée vers les exigences du BRD. | Passer d'exigences métier à des capacités produit planifiables, sans dupliquer le BRD. | — | SH-01 | 2026-09-30 |
| DD-004 | Les références au BRD utilisent des familles préfixées `BRD_` (`BRD_FR-###`, `BRD_NFR-###`, `BRD_AC-###`, `BRD_BR-###`, `BRD_CON-###`, `BRD_DD-###`, `BRD_OQ-###`, `BRD_RES-###`) ; les objectifs métier restent `BG-###`. | Conformité au schéma d'identifiants (préfixe sans tiret interne) et absence de collision avec les identifiants du PRD. | — | SH-01 | 2026-09-30 |
| DD-005 | Le BRD approuvé fait autorité : aucune exigence du PRD ne contredit une règle métier, une contrainte ou une exigence MUST du BRD ; tout écart est consigné comme question ouverte et arbitré explicitement. | Préserver l'autorité du BRD signé (handoff `BRD-2026-Q3-001-handoff-20260930T115500Z`). | — | SH-01 | 2026-09-30 |
| DD-006 | Le PRD ne cite aucun produit d'inspiration ; il nomme seulement les plateformes imposées par les contraintes du BRD. | Continuité avec BRD_DD-002. | — | SH-01 | 2026-09-30 |
| DD-007 | Le backend de Skwad est développé en .NET et soumis au profil de qualité .NET de skraft-plugin. | Choix technologique du sponsor ; Skwad doit atteindre le niveau de qualité qu'il impose à ses livraisons. | — | SH-01 | 2026-09-30 |
| DD-008 | Au MVP, l'usine prend en charge le code .NET et TypeScript ; Java suit à la 1.0 ; les autres langages sont priorisés dès la 1.0 livrée. | Continuité avec le BRD (BRD_NFR-001, BRD_NFR-002, BRD_NFR-003) ; volonté du sponsor d'étendre rapidement les langages. | — | SH-01 | 2026-09-30 |
| DD-009 | Le profil TypeScript reprend tous les seuils de skraft-plugin ; les seuils provisoires de BRD_NFR-002 deviennent définitifs. | Même exigence de qualité quel que soit le langage livré. Clôt le volet seuils de BRD_OQ-008. | — | SH-01 | 2026-09-30 |
| DD-010 | Capacité au MVP : au moins 20 exécutions simultanées par projet et 50 par instance ; à la 1.0 : au moins 100 par instance. La capacité repose sur plusieurs comptes d'IA par fournisseur. | Besoin du sponsor d'enchaîner de nombreuses exécutions ; les cibles dépassent BRD_NFR-010 (20) et BRD_NFR-046 (50), qui restent satisfaites. | — | SH-01 | 2026-09-30 |
| DD-011 | Configuration de référence des mesures : hôte Skwad de 8 vCPU, 32 Go de RAM et 256 Go de SSD ; application de référence .NET en couches (API web, base relationnelle, environ 50 000 lignes, environ 1 000 tests). | Configuration courante du marché. Clôt BRD_OQ-018. | — | SH-01 | 2026-09-30 |
| DD-012 | Pour une intention traitée par des processus enchaînés, l'indicateur principal de délai part de l'intention d'origine et va jusqu'à la mise en production du dernier changement de code qui en découle ; un indicateur secondaire mesure chaque élément de suivi, de son étiquetage à sa mise en production. | Garder BG-001 centré sur le besoin exprimé, tout en rendant visible le délai de chaque élément. Clôt BRD_OQ-027. | — | SH-01 | 2026-09-30 |
| DD-013 | Le délai d'attente par défaut des vérifications d'intégration continue de l'équipe est de 30 min, configurable par projet. Il ne s'applique pas aux délais des étapes agent, traités par BRD_FR-028 et BRD_FR-085. | Choix du sponsor. Clôt BRD_OQ-029. | — | SH-01 | 2026-09-30 |
| DD-014 | Les seuils de latence du BRD sont conservés : chronologie p95 ≤ 2 s et démonstration p90 ≤ 15 min, mesurés sur la configuration de DD-011. | Aucun ajustement demandé par le sponsor. | — | SH-01 | 2026-09-30 |
| DD-015 | La définition de l'usine (processus, instructions des agents, affectation des modèles, quality gates, limites et paramètres des projets) est déclarée dans un ou plusieurs fichiers texte versionnés dans Git, qui font foi. L'interface web l'affiche et, à la 1.0, la modifie en produisant des changements de ces fichiers (BRD_FR-019). Le schéma des fichiers est propre à Skwad (BRD_CON-008). | Demande du sponsor d'une usine entièrement configurable. Git apporte le versionnement, l'attribution, la traçabilité et la restauration exigés par BRD_BR-008. Au MVP, l'interface se limite à la consultation. | — | SH-01 | 2026-10-02 |
| DD-016 | La définition de l'usine réside dans un dépôt Git dédié à chaque équipe, distinct des dépôts des projets. Elle s'assemble sur trois niveaux (Skwad, équipe, projet), le plus précis l'emportant. Le graphe de chaque processus est écrit en DOT et les paramètres en YAML (révisé par DD-035), les instructions des agents en Markdown, et les skills sont des répertoires contenant un fichier `SKILL.md`. La commande de validation hors instance est livrée au MVP. | Réponses du sponsor du 2026-10-02 (questions 3.a à 3.d). Le dépôt dédié tient la définition hors de portée des agents sans avoir à la retirer de leur espace de travail (BRD_BR-003, BRD_BR-006). La commande de validation permet de vérifier un changement avant de l'intégrer. | — | SH-01 | 2026-10-02 |
| DD-017 | Arbitrages d'EP-004 : une demande d'un auteur non habilité est refusée avec un motif publié (FR-005) ; relancer une demande terminée crée une nouvelle intention liée à la précédente (FR-012) ; au MVP, un échec de publication est seulement signalé sur la page de l'intention (FR-013) ; le formulaire web comporte uniquement le projet et une description en texte libre (FR-003) ; fermer l'issue ou supprimer le message source n'arrête pas l'intention, l'arrêt reste une action explicite (FR-031). L'interprétation de DD-013 est confirmée. | Réponses du sponsor du 2026-10-02 (questions 1.a à 1.e et 2.a). | — | SH-01 | 2026-10-02 |
| DD-018 | Profil d'analyse statique de sécurité : sur le code ajouté ou modifié, 100 % des constats résolus dans les couches domaine et application, au moins 80 % dans les autres couches, et dans tous les cas zéro constat de sévérité élevée ou critique, sur un profil couvrant au minimum l'OWASP Top 10. | Réponse du sponsor du 2026-10-02 (question 4.a), sur le modèle cœur/frontières des profils de qualité ; le plancher de BRD_NFR-006 est conservé. Clôt BRD_OQ-011. | — | SH-01 | 2026-10-02 |
| DD-019 | Conservation par défaut : 7 jours pour les journaux détaillés et les prompts ; 1 an pour les dossiers de preuves et le journal d'audit. | Réponse du sponsor du 2026-10-02 (question 4.b), appliquée aux données les plus volumineuses et les plus sensibles. BRD_NFR-045 (MUST) impose au moins 1 an pour l'audit ; les dossiers de preuves restent nécessaires au contrôle indépendant de GOAL-003. Clôt BRD_OQ-014. | — | SH-01 | 2026-10-02 |
| DD-020 | Fenêtre de mesure de GOAL-001 : période fixe de 14 jours, du 2027-01-26 au 2027-02-08 inclus, commune à toutes les équipes pilotes. | Réponses du sponsor du 2026-10-02 (questions 4.c et 5.c) ; une période commune rend les équipes comparables et débute avec la fenêtre de GOAL-003. | — | SH-01 | 2026-10-02 |
| DD-021 | Arbitrages des processus de référence : boucle de correction bornée par défaut à 3 itérations, modifiable par équipe ou projet (FR-032) ; au MVP, sélection du processus par les seuls libellés de l'issue GitHub, sans classification par un agent (FR-036) ; une anomalie non reproductible renvoie l'intention en clarification au lieu de la déclarer en échec (FR-035) ; le test de reproduction est protégé contre l'étape de correction (FR-034). | Réponses du sponsor du 2026-10-02 (questions 6.a à 6.c). | — | SH-01 | 2026-10-02 |
| DD-022 | Arbitrages d'EP-006 : seules les réponses d'un porteur d'intention de l'équipe sont prises en compte, une réponse dans le fil Slack n'ayant pas besoin de mentionner l'application (FR-039) ; la clarification est bornée par défaut à 3 tours, modifiable par équipe ou projet, sans expiration au MVP (FR-040). | Réponses du sponsor du 2026-10-02 (questions 7.a et 7.b). | — | SH-01 | 2026-10-02 |
| DD-023 | Un critère d'acceptation sans source dans l'intention ou les réponses est écarté de la spécification et affiché comme « critère écarté » sur la page de l'intention (FR-042) ; un critère qu'aucun scénario exécutable ne peut vérifier renvoie l'intention en clarification, sans nouvelle tentative de dérivation (FR-045). | Réponses du sponsor du 2026-10-02 (questions 7.c et 7.d, option 1). L'usine n'élargit pas la demande et ne tient pas pour vérifié un critère qui ne l'est pas (BRD_BR-001, BRD_BR-005). | — | SH-01 | 2026-10-02 |
| DD-024 | Arbitrages d'EP-007 : statut « en attente » pour une exécution placée en file (FR-047) ; la reprise d'une exécution en échec ouvre une nouvelle série de boucles de correction et est inscrite à l'audit (FR-049) ; tout porteur d'intention de l'équipe peut arrêter une exécution, comme le concepteur d'usine et l'opérateur plateforme (FR-052) ; plafond de concurrence de l'instance fixé par l'opérateur, 50 par défaut (FR-054). | Réponses du sponsor du 2026-10-02 (questions 8.a à 8.d). | — | SH-01 | 2026-10-02 |
| DD-025 | Arbitrages d'EP-005 : les valeurs des secrets sont administrées dans Skwad par le concepteur d'usine, par équipe ou par projet, et ne sont plus jamais réaffichées (FR-057) ; un secret manquant suspend l'exécution, reprise possible après sa création (FR-058) ; l'environnement d'une exécution suspendue est libéré puis recréé à la reprise (FR-060). | Réponses du sponsor du 2026-10-02 (questions 9.a à 9.c). | — | SH-01 | 2026-10-02 |
| DD-026 | Les pratiques de deux solutions open source de référence servent de base de comparaison (recherche `build-01`), sans qu'aucune soit nommée ni qu'aucun élément en soit repris. En découlent : effort de raisonnement par étape (FR-018), validation hors ligne et connectée (FR-027), rôle et profil d'outils par étape (FR-081), résultat structuré des étapes (FR-082) ; et l'adoption des propositions 10.b (FR-067), 10.d (FR-072) et 10.e (FR-074), appuyées par ces pratiques. | Demande du sponsor du 2026-10-02 de prendre ces solutions comme référence et de n'être consulté que sur les doutes. | — | SH-01 | 2026-10-02 |
| DD-027 | Arbitrages des écarts relevés par la recherche `build-01` et des questions 10.a, 10.c, 10.f. Au MVP : règles d'affectation des modèles par portée (FR-083), import de fragments de processus (FR-084), budget par étape (FR-085), traitement configurable de l'échec d'une étape (FR-086), API publique complète avec flux d'événements (NFR-023), environnements d'agents en conteneurs sur l'hôte Skwad (CON-002). À la 1.0 : outils externes par étape, appel de sous-processus, étapes parallèles, niveau « instance » de bibliothèques partagées, pause et consignes en cours d'exécution, retour à une étape antérieure, bacs à sable distants, déploiement Kubernetes (NFR-025), autres environnements d'agents par protocole standard. Hors MVP : autres canaux et webhooks ; exécutions planifiées exclues (BRD_BR-014). Propositions de FR-064, FR-071 et FR-077 confirmées. Kubernetes confirmé à la 1.0 le 2026-10-17 (question 12.a) : NFR-025 vaut pour la 1.0 et CON-002 (conteneurs sur l'hôte Skwad) pour le MVP. | Réponses du sponsor du 2026-10-02 (questions 11.a à 11.l, 10.a, 10.c, 10.f) et du 2026-10-17 (question 12.a). | — | SH-01 | 2026-10-02 |
| DD-028 | Arbitrages d'EP-013 à EP-015, EP-017, EP-001 et EP-008 : recommandations des questions 13.a à 16.k adoptées sans exception. Principaux points : demande de fusion en brouillon au premier commit, passée prête juste avant la sollicitation humaine (FR-087, FR-089) ; démonstration à accès authentifié par Skwad, détruite au plus tard 7 jours après sa mise à disposition, 20 démonstrations actives par défaut sur l'hôte (FR-097, FR-100, FR-101) ; au-delà du délai d'attente de la CI de l'équipe, signalement et poursuite de l'attente (FR-104) ; commit de fusion par défaut et intégration de la branche cible par fusion (FR-108, FR-111) ; statut `skwad/validation-humaine` publié dans les deux modes de fusion (FR-115) ; boutons Slack, commandes strictes et préfixe `/skwad` sur GitHub, décision non modifiable et demande sans expiration (FR-122 à FR-124) ; motif de rejet composé d'une catégorie et d'un texte (FR-133) ; relance tous les 2 jours ouvrés par défaut (FR-140) ; authentification OIDC ou compte local avec second facteur (FR-150) ; rôles par équipe cumulables, opérateur plateforme au niveau de l'instance (FR-154, FR-155) ; association des comptes par OAuth et identité Git issue du compte GitHub (FR-159 à FR-161) ; niveaux de modèles fournis par Skwad (FR-176) ; attestation de conformité obligatoire et comptes d'organisation seulement (FR-178, FR-179) ; un compte d'IA par étape, jamais de renvoi d'une requête refusée avec un autre compte (FR-182 à FR-184) ; suspension après 60 min d'attente d'un compte (FR-186). Détail de chaque arbitrage : [skwad-prd-decisions.md](./skwad-prd-decisions.md). | Réponse du sponsor du 2026-10-19 : adoption de toutes les recommandations. | — | SH-01 | 2026-10-19 |
| DD-029 | Arbitrages d'EP-009 à EP-011, EP-021, EP-018 à EP-020, EP-016, des NFR restantes et de la liste de repli : recommandations des questions 17.a à 22.n adoptées sans exception. Principaux points : budget par exécution obligatoire, budgets d'équipe et de projet au mois civil, USD seulement, budgets et barème lus dans la version active à chaque contrôle (FR-206, FR-203, FR-204, FR-207, seule exception au gel de FR-024) ; coût mesurable requête par requête, sinon « coût non mesurable » (FR-208) ; journal d'étape en direct (NFR-042) ; analyse d'amélioration déclenchée par 3 rejets de même catégorie sur une version de processus ou à la demande, sans calendrier, budget de 5 USD, 1er mois d'usage compté depuis la première intention (FR-219 à FR-224, GOAL-006) ; mise en production datée par le déploiement GitHub vers l'environnement de production déclaré, à défaut par la fusion après 14 jours ; commit externe détecté par le registre de provenance (FR-243 à FR-247, FR-254) ; signal d'adoption activé par l'opérateur après aperçu, GOAL-005 mesuré sur les signaux de janvier complétés par les données communiquées par les pilotes (FR-272 à FR-280) ; ASVS 5.0.0 niveau 1, CloudEvents, OpenMetrics et traces OTLP au MVP, interface en français et en anglais (NFR-054 à NFR-062) ; liste de repli de BRD_OQ-024 et critère de déclenchement de BRD_DD-047 (revues du 2026-12-01, du 2026-12-15 et du 2027-01-05, gel au 2027-01-12). Détail de chaque arbitrage : [skwad-prd-decisions.md](./skwad-prd-decisions.md). | Réponse du sponsor du 2026-10-19 : adoption de toutes les recommandations. Clôt BRD_OQ-024. | — | SH-01 | 2026-10-19 |
| DD-030 | Arbitrages de fin de Build (questions 23.a à 23.d) : aucune exigence ajoutée entre le gel du 2027-01-12 et le MVP du 2027-01-26, la période servant aux campagnes finales, à la correction des anomalies et à l'intégration des équipes pilotes ; FR-230 à FR-232, FR-234 à FR-236 et FR-238 rattachées à l'entrée 11 de la liste de repli, BRD_FR-062 étant réalisée par FR-019, FR-020, FR-024, FR-166 et FR-239 ; l'observateur est un rôle de consultation sans persona propre ; le squelette du lot L1 utilise l'environnement d'agents dont la remontée des coûts requête par requête est vérifiée en premier, la vérification de BRD A-007 étant avancée au lot L1. Détail de chaque arbitrage : [skwad-prd-decisions.md](./skwad-prd-decisions.md). | Réponses du sponsor du 2026-10-19 (recommandations adoptées). | — | SH-01 | 2026-10-19 |
| DD-031 | Arbitrages de la revue qualité de Validate (questions 24.a à 24.l) : GOAL-002 et GOAL-004 évalués du 2027-01-26 au 2027-02-24 inclus ; BRD_BR-011 respectée au MVP en refusant toute action à effet externe irréversible hors de celles de l'usine (FR-281), plan des effets à la 1.0 ; purge des journaux détaillés et des prompts à 7 jours dès le MVP (NFR-012) ; redéploiement d'une démonstration expirée à la demande du porteur (FR-282) ; règles implicites des champs descriptifs promues en exigences ; registre détaillé des arbitrages dans [skwad-prd-decisions.md](./skwad-prd-decisions.md) ; avancement partiel de BRD_FR-013 confirmé (FR-021) ; CON-002 maintenue pour le MVP et contraintes réglementaires suivies avec BRD_OQ-005 et BRD_OQ-019 ; lien nominatif obligatoire pour une démonstration sur l'infrastructure de l'équipe (FR-098) ; accessibilité WCAG 2.2 niveau A au MVP (NFR-065) ; dérogation W-001 pour les approbateurs technique et qualité ; mutants équivalents exclus seulement s'ils sont déclarés, justifiés et confirmés par un agent juge (NFR-007, NFR-008). | Réponses du sponsor du 2026-10-19 aux constats `PRD_STANDARD_FINDINGS_V1` de la revue de Validate (recommandations adoptées). | — | SH-01 | 2026-10-19 |
| DD-032 | Corrections de la revue qualité de Finalize (constats `req-qual-001` à `req-qual-008` du rapport `finalize-v0.18.0`) : FR-281 à FR-294 placées dans les lots L1 à L4 ; justification action par action de BRD_BR-011 au MVP et risque résiduel RSK-031 ; étapes agent de clarification et de dérivation soumises aux budgets d'étape, de projet et d'équipe, leur coût imputé à l'intention (FR-294) ; mesure de GOAL-006 en cas de rétrogradation du rang 11 ; NFR-012 limitée aux journaux détaillés et aux prompts (MUST, MVP) et NFR-066 pour les autres catégories (SHOULD, 1.0) ; motif du statut « en attente » porté par FR-047 et AC-070 ; lignes ajoutées à la matrice des rôles. | Constats de la revue de Finalize ; corrections confirmées par le sponsor lors de l'approbation du 2026-10-19, dont FR-294 et NFR-066. | — | SH-01 | 2026-10-19 |
| DD-033 | Le PRD, jamais utilisé depuis son approbation, est repris en brouillon (1.1.0-draft.1) et modifié directement, à la suite du BRD 1.2.0-draft.1. La restriction des modèles par zone d'hébergement et la qualification des obligations européennes sortent du cadrage de la 1.0 ; l'avertissement de domaine réglementé d'EP-016 est conservé. | Décision du sponsor du 2026-11-14 (BRD_DD-060). | — | SH-01 | 2026-11-14 |
| DD-034 | Skwad exécute les processus avec son propre moteur d'exécution, développé en .NET (CON-001). Le moteur possède la boucle d'exécution, les sessions d'agent et le journal ; les environnements d'exécution d'agents (BRD_CON-006) sont des adaptateurs qui exécutent un tour d'agent à sa demande et ne possèdent ni session ni journal. Aucun mécanisme d'orchestration d'un outil hôte tiers n'est requis. | Décision du sponsor du 2026-11-14 (BRD_DD-061). Un seul journal, un seul modèle d'événements et un seul chemin de permissions, quel que soit l'environnement d'agents ; l'exécution devient observable étape par étape. | — | SH-01 | 2026-11-14 |
| DD-035 | Le graphe d'un processus (FR-016) est déclaré dans un fichier DOT : la forme d'un nœud donne son type (départ, fin, étape agent, commande déterministe, décision humaine, condition, départ en parallèle, jonction, appel d'un autre processus) et ses attributs nomment l'agent, le skill et la classe de modèle. Une arête porte soit une issue attendue, soit une condition sur les champs déclarés du résultat (FR-082). Chaque arête de retour porte une borne d'itérations obligatoire, et le moteur plafonne en plus le nombre de visites d'une étape par exécution. Une étape peut être marquée comme porte de fin : l'exécution ne se termine en succès que si elle a réussi. Aucun prompt ni nom de modèle n'y figure : les instructions restent en Markdown (FR-017) et l'affectation des modèles en YAML (FR-018, FR-083). Le dialecte est propre à Skwad (BRD_CON-008). Révise DD-016 et FR-014. | Décision du sponsor du 2026-11-14 : le graphe DOT est déjà la base de travail du référentiel de craft. Les arêtes expriment les boucles, le différentiel se relit dans une demande de fusion et le fichier se dessine sans outil propre. | — | SH-01 | 2026-11-14 |
| DD-036 | Le journal d'une exécution est en ajout seul et fait foi ; la base de données n'en est qu'une projection pour les listes, la chronologie, les coûts et la recherche. Chaque étape y enregistre son entrée, son résultat, son coût et, à sa fin, un point de reprise : la révision de la branche dédiée qui contient son travail. La reprise (FR-049, FR-060) remet l'espace de travail à la révision du dernier point de reprise, réutilise le résultat enregistré des étapes terminées et ne réexécute que l'étape interrompue et les suivantes. Chaque exécution d'une étape a son propre identifiant, distinct du nombre de visites et du nombre de tentatives : une reprise ajoute une exécution, elle ne réécrit pas l'histoire. Une étape peut être déclarée « toujours réexécutée à la reprise » lorsque sa réussite ne garantit pas la validité de ce qu'elle a produit. Une étape dont l'effet externe a pu avoir lieu n'est jamais rejouée sans décision humaine. | Décision du sponsor du 2026-11-14 (BRD_DD-061). Reprendre sans repayer les agents, et reconstruire tout état affiché à partir d'une seule source. | — | SH-01 | 2026-11-14 |
| DD-037 | Les garanties sont portées par le moteur, pas par le graphe. Chaque action d'un agent traverse, dans cet ordre : les contrôles déclarés par la définition de l'usine, les garde-fous du moteur, la permission, puis l'isolation. Un contrôle déclaré peut refuser une action ou en restreindre les arguments, jamais accorder ce qu'un garde-fou refuse. La permission n'est jamais une question posée à un humain (BRD_BR-001) : une action hors du profil d'outils de l'étape (FR-081) est refusée, et l'agent en reçoit le motif. Lorsqu'un environnement d'agents exécute lui-même ses outils, le moteur garantit seulement le refus d'une action avant son exécution ; la restriction des arguments et le filtrage des résultats ne valent que pour les outils que le moteur exécute. La suite de conformité (NFR-037) vérifie ce refus pour chaque environnement. Les actions à effet externe (poussée, demande de fusion, fusion) sont des opérations du moteur, qui vérifie lui-même le verdict et la décision humaine requis. | Décision du sponsor du 2026-11-14 (BRD_DD-061). Une copie modifiée d'un processus ne peut contourner aucune règle métier. | — | SH-01 | 2026-11-14 |
| DD-038 | Le résultat de chaque étape agent est contraint par un schéma déclaré (FR-082) et validé par le moteur, que l'environnement d'agents sache ou non imposer une sortie structurée. Une réponse hors schéma donne lieu à un nombre borné de tours de correction dans la même session (2 par défaut), puis met l'étape en échec ; aucune transition ne dépend d'un texte libre. Le verdict d'une revue par lectures indépendantes est calculé par le moteur à partir des constats des relecteurs et de leur vérification par un agent distinct ; aucun agent ne le prononce. | Décision du sponsor du 2026-11-14, reprise de la règle de verdict du référentiel de craft. Le flux reste déterministe même quand le contenu ne l'est pas. | — | SH-01 | 2026-11-14 |
| DD-039 | Le référentiel skraft-plugin s'exécute nativement sur le moteur : ses agents, ses skills et leur enchaînement sont repris tels quels dans la définition fournie par Skwad (FR-015) ; ses scripts d'état, son serveur d'outils et son intégration aux orchestrations d'outils hôtes ne le sont pas. | Décision du sponsor du 2026-11-14 (BRD_DD-061) : Skwad devient la base d'exécution du référentiel. | — | SH-01 | 2026-11-14 |
| DD-040 | Le découpage du MVP en contextes bornés, avec leurs agrégats, commandes, requêtes et événements, est tenu dans un document compagnon, `skwad-prd-domain-model.md`. Ce document ne crée aucune exigence : chaque élément renvoie à un épic, et le PRD fait foi en cas d'écart. | Demande du sponsor du 2026-11-14 : préparer le découpage en modules et la séparation des commandes et des requêtes sans alourdir le PRD. | — | SH-01 | 2026-11-14 |
| DD-041 | Le découpage des épics en stories suit les skills `backlog-slicing` et `story-elaboration` du référentiel skraft. Le PRD prépare ce découpage dans la section « Préparation du découpage des épics » : résultat, contrôles de fin et fil traceur de chaque épic, tranches des épics denses et questions de cadrage (QC-01 à QC-06). | Demande du sponsor du 2026-11-14 : préparer le découpage dès le PRD pour que la carte des stories soit vérifiable mécaniquement (couverture de chaque FR, un fil traceur par épic, dépendances réelles seulement). | — | SH-01 | 2026-11-14 |
| DD-042 | Un épic EP-000 « Socle de la plateforme et moteur d'exécution » est créé et construit avant tous les autres : il réalise CON-001, CON-002, NFR-009, NFR-023 et DD-034 à DD-037, sans exigence BRD MUST. Pour le découpage, seul l'ordre des lots L1 à L6 est repris : leurs dates sont indicatives et les jalons du backlog n'ont pas d'échéance. Tranche QC-01 et QC-02. | Réponses du sponsor du 2026-11-14 : le socle mérite son épic, et les dates des lots, déjà dépassées pour L1, ne pilotent pas le découpage. Les échéances de BRD_CON-004 ne sont pas modifiées par cette décision. | — | SH-01 | 2026-11-14 |
| DD-043 | Chaque NFR du PRD est rattachée à un seul épic, celui dont les stories la vérifient ; les NFR transverses (qualité du code de Skwad, résilience, API, installation, authentification, observabilité, bilinguisme, accessibilité, capacité) sont rattachées à EP-000. La table figure dans « Préparation du découpage des épics ». Tranche QC-04. | Réponse du sponsor du 2026-11-14. La couverture de chaque épic doit lister les NFR et les contraintes qui le lient avant le découpage en stories. | — | SH-01 | 2026-11-14 |
| DD-044 | Les épics sont numérotés dans leur ordre de construction, et les quatre épics les plus denses sont découpés en nouveaux épics. Correspondance, ancien → nouveau : EP-011 → EP-001 ; EP-003 → EP-002 (définition de l'usine) et EP-003 (processus de référence) ; EP-001 → EP-004 ; EP-005 inchangé ; EP-002 → EP-006 ; EP-004 → EP-007 ; EP-012 → EP-008 ; EP-009 → EP-009 (chronologie et journaux), EP-010 (coûts et budgets) et EP-011 (contrôle, suspension, reprise) ; EP-006 → EP-012 ; EP-007 → EP-013 (demande de fusion et démonstration), EP-014 (intégration continue de l'équipe et intégrité de la fusion) et EP-015 (mode fusion par l'équipe) ; EP-014 → EP-016 ; EP-008 → EP-017 ; EP-013 → EP-018 (délai), EP-019 (provenance) et EP-020 (indicateurs de l'équipe) ; EP-010 → EP-021. Les identifiants `FR`, `NFR` et `AC` ne changent pas. Une mention de l'ancien épic entier est devenue une plage (par exemple « EP-013 à EP-015 »). Tranche QC-03. | Réponse du sponsor du 2026-11-14 : de nouveaux épics plutôt que des tranches, et une numérotation cohérente avec l'ordre. Le PRD n'ayant pas encore servi, aucun backlog ne dépend des anciens identifiants. | — | SH-01 | 2026-11-14 |
| DD-045 | Ordre des canaux dans le découpage : GitHub d'abord, l'interface web aussitôt après, Slack en dernier. Chaque épic qui sert plusieurs canaux livre sa partie commune, puis GitHub (fil traceur), puis l'interface web, puis Slack. Slack reste dans le périmètre du MVP (BRD_CON-005). La liste de repli et le contenu des lots, qui placent encore la soumission web en zone de coupe, sont à réviser (QC-07). Tranche QC-05. | Réponse du sponsor du 2026-11-14 : il faut une interface de bureau pour visualiser ce que fait l'usine avant d'ouvrir un second canal de conversation. | — | SH-01 | 2026-11-14 |
| DD-046 | Dans EP-008, le contrat d'adaptateur d'un environnement d'exécution d'agents (DD-034) est la première story ; chaque environnement fait ensuite l'objet d'une story distincte, vérifiée par la suite de conformité. Tranche QC-06. | Réponse du sponsor du 2026-11-14. Chaque environnement fonctionne et se vérifie sans l'autre ; le squelette du lot L1 n'en utilise qu'un. | — | SH-01 | 2026-11-14 |
| DD-047 | Toute vue de visualisation de Skwad (graphe d'un processus, graphe et chronologie d'une exécution, file des décisions, page d'une livraison, indicateurs) est construite pour s'afficher à deux endroits : dans l'interface web de Skwad et comme canvas de l'application GitHub Copilot. Une vue ne dépend que de l'API publique (NFR-023). EP-000 livre la coquille commune aux deux. Les exigences correspondantes restent à écrire (QC-08). | Demande du sponsor du 2026-11-14 : les utilisateurs de l'application GitHub Copilot visualisent l'usine sans quitter leur outil. | — | SH-01 | 2026-11-14 |
| DD-048 | DD-035 à DD-038 sont précisées après relecture, le 2026-11-14, de la documentation et du code publics de trois solutions open source de référence dans leur état du 2026-11-13 : types de nœuds complets, conditions d'arête et porte de fin (DD-035) ; point de reprise lié à une révision du code, identifiant d'exécution d'étape et étape toujours réexécutée (DD-036) ; permission sans question à un humain et limite des contrôles sur les environnements qui exécutent leurs propres outils (DD-037) ; tours de correction d'un résultat hors schéma (DD-038). Le calcul du verdict de revue par le moteur ne vient d'aucune des trois : il est propre à Skwad et à son référentiel de craft. Deux écarts restent à arbitrer (QC-09, QC-10). | Demande du sponsor du 2026-11-14 de vérifier la proposition sur ces références. Aucune n'est nommée et aucun élément n'en est repris (BRD_DD-002, DD-006, BRD_CON-008). | — | SH-01 | 2026-11-14 |
| DD-049 | Les étapes parallèles et l'appel d'un processus par un autre sont livrés au MVP (FR-295 à FR-298, AC-444 à AC-451), dans EP-002 pour leur déclaration et EP-007 pour leur exécution, au lot L2 ; DD-027, qui les plaçait à la 1.0, est révisée sur ces deux points. Deux limites au MVP : les branches parallèles sont en lecture seule, et un processus appelé n'en appelle aucun autre ; les branches en écriture et les appels sur plusieurs niveaux restent à la 1.0. Le MVP couvre 87 exigences BRD MUST. Les différenciateurs rappelés dans le contexte produit suivent le BRD 1.2.0-draft.3. Tranche QC-09 et QC-10. | Décision du sponsor du 2026-11-14 (BRD_DD-062). L'enchaînement du référentiel de craft (DD-039) lance ses relecteurs en parallèle et appelle sa revue comme un processus à part ; ses relecteurs ne modifient rien, ce qui rend la limite en lecture seule sans effet sur lui. | — | SH-01 | 2026-11-14 |
| DD-050 | La pause (FR-299), les consignes de pilotage (FR-300, FR-301) et l'arrêt global des exécutions avec blocage des démarrages (FR-302, FR-303) sont spécifiés pour la 1.0 dans EP-007, sans changer le périmètre ni les lots du MVP. La pause libère la place de concurrence et prend effet à la fin de l'étape en cours ; sa reprise redemande une place comme un démarrage. Une consigne n'est remise qu'aux agents producteurs : dérivation des scénarios, relecteurs et commandes déterministes n'en reçoivent jamais. Les plafonds de concurrence, la file et les blocages sont portés par un seul agrégat `RunAdmission` par instance ; l'arrêt global est un processus qui émet un `StopRun` par exécution ; la portée « hôte d'exécution » remplace « nœud » (DD-035). Commandes et événements ajoutés au [modèle de domaine](./skwad-prd-domain-model.md) (DM-05 tranché). | Besoins issus des maquettes des écrans Exécution et Flotte (2026-11-14) ; l'arrêt global s'appuie sur BRD_FR-144 (BRD_DD-063). L'indépendance des relecteurs protège la valeur de preuve du verdict (FR-029). | — | SH-01 | 2026-11-14 |

### Droits de décision

| Domaine | Décideur | Recours |
|---|---|---|
| priorites | SH-01 | — |

## 8. Métriques et instrumentation

| ID | Objectif | Métrique | Définition | Actuel → cible | Fenêtre | Source | Instrumentation |
|---|---|---|---|---|---|---|---|
| MET-01 | GOAL-001 | Plan de mesure de GOAL-001 | (1) Part des équipes pilotes disposant d'une référence enregistrée et d'un délai médian calculé ; (2) pour chaque équipe, délai médian soumission → mise en production et écart à sa référence, intentions de correction automatiques et fusions sans acceptation exclues, processus enchaînés selon DD-012. | Référence de chaque équipe : médiane des 90 jours précédant l'adoption, enregistrée par le responsable d'équipe au plus tard le 2027-01-25 (FR-240, FR-241). → (1) 100 % des équipes pilotes ; (2) sans cible au MVP : la réduction de 50 % de BG-001 est évaluée sur le 3e mois suivant l'adoption (au moins 10 intentions par équipe, 30 livraisons au total, 60 % des équipes, BRD_DD-039, BRD_DD-043). | Du 2027-01-26 au 2027-02-08 inclus (DD-020). | Page Indicateurs et export (FR-247, FR-266), part des délais datés par la fusion à l'appui (BRD_DD-027) ; croisement avec l'historique Git et les déploiements GitHub de l'équipe. | — |
| MET-02 | GOAL-002 | Plan de mesure de GOAL-002 | (1) Part des lignes livrées dont la provenance est un agent ; (2) nombre de livraisons proposées à la validation avec un commit externe. | Sans objet (nouveau produit). → (1) 100 % ; (2) zéro. | Du 2027-01-26 au 2027-02-24 inclus (DD-031) ; suivi continu ensuite, relevé mensuel. | Registre de provenance et indicateurs (FR-252, FR-258, FR-259) ; historique Git ; journal d'audit (FR-169) ; tests de NFR-050. | — |
| MET-03 | GOAL-003 | Plan de mesure de GOAL-003 | (1) Taux de validation au premier essai par équipe ; (2) part d'un échantillon de 10 livraisons acceptées, tirées au hasard sur les instances pilotes, conformes aux profils .NET et TypeScript lors d'un contrôle indépendant hors usine. | Sans objet (nouveau produit). → (1) ≥ 70 % pour au moins 60 % des équipes pilotes comptant au moins 10 livraisons décidées, au moins 30 livraisons au total, sinon fenêtre prolongée de 30 jours (BRD_DD-043) ; (2) 100 %. | Du 2027-01-26 au 2027-02-24 inclus. | Indicateur FR-260 et exports communiqués par les instances pilotes (FR-266) ; rapport du contrôle indépendant (NFR-007, NFR-008). | — |
| MET-04 | GOAL-004 | Plan de mesure de GOAL-004 | (1) Nombre de requêtes vers un modèle émises après l'atteinte d'un budget applicable ; (2) part des livraisons au coût entièrement mesuré parmi celles produites avec un environnement qui rapporte le coût ; suivi : part des exécutions restées dans leur budget, coût médian par livraison. | Sans objet (nouveau produit). → (1) Zéro ; (2) 100 %, toute livraison au coût estimé ou non mesuré étant listée (BRD_DD-044). | Du 2027-01-26 au 2027-02-24 inclus (DD-031) ; suivi continu ensuite, relevé mensuel. | (1) Chronologie des exécutions et journal d'audit (EP-009 à EP-011), campagne de tests de suspension (BRD_AC-062) ; (2) FR-262 ; suivi : FR-261, FR-263. | — |
| MET-05 | GOAL-005 | Plan de mesure de GOAL-005 | Nombre d'organisations pilotes actives (au moins une intention validée dans le mois). | 0 (nouveau produit). → ≥ 2 au 2027-02-26. | Mois précédant le 2027-02-26. | Signal d'adoption anonyme des instances qui l'activent (EP-016, BRD_FR-082) ; déclarations des pilotes. | — |
| MET-06 | GOAL-006 | Plan de mesure de GOAL-006 | Part des équipes pilotes ayant appliqué au moins une amélioration approuvée pendant leur 1er mois d'usage. | Sans objet (nouveau produit). → 100 %. | 1er mois d'usage de chaque équipe pilote. | Améliorations approuvées et activées (EP-021, BRD_FR-061, BRD_FR-062) ; journal d'audit des activations de la définition (FR-167). | — |

## 9. Hypothèses et risques

### Hypothèses

| ID | Hypothèse | Type | Risque | Statut | Test | Critère de réussite | Résultat |
|---|---|---|---|---|---|---|---|
| H-003 | Les équipes peuvent mesurer leur délai actuel intention → production avant l'adoption. | faisabilite | fort | à vérifier | — | — | — |
| H-004 | Les organisations acceptent qu'aucun humain ne relise le code, la validation portant sur le résultat observable. | faisabilite | fort | à vérifier | — | — | — |
| H-006 | La démonstration peut être provisionnée sur l'hôte Skwad ou sur l'infrastructure déclarée par l'équipe. | faisabilite | fort | à vérifier | — | — | — |
| H-007 | GitHub Copilot SDK et Claude Agent SDK exposent les volumes consommés ou le coût de chaque étape. | faisabilite | fort | à vérifier | — | — | — |
| H-008 | skraft-plugin s'étend à TypeScript avant le MVP et à Java avant la 1.0, à seuils équivalents. | faisabilite | fort | à vérifier | — | — | — |
| H-009 | Les scénarios dérivés reflètent assez les attentes du porteur pour atteindre 70 % au premier essai. | faisabilite | fort | à vérifier | — | — | — |
| H-010 | Les équipes disposent d'une capacité d'exécution de conteneurs pour les bacs à sable et les démonstrations. | faisabilite | fort | à vérifier | — | — | — |
| H-011 | Les porteurs répondent aux clarifications et aux validations en un jour ouvré médian. | faisabilite | fort | à vérifier | — | — | — |
| H-012 | Chaque organisation exploite une seule instance ; une instance active vaut une organisation. | faisabilite | fort | à vérifier | — | — | — |
| H-013 | En mode fusion par l'équipe, la protection de branche exige le statut de validation humaine publié par Skwad. | faisabilite | fort | à vérifier | — | — | — |
| H-014 | Des adoptants volontaires communiquent leurs indicateurs ; les pilotes totalisent au moins 30 livraisons par fenêtre. | faisabilite | fort | à vérifier | — | — | — |
| H-015 | Les équipes exécutent une intégration continue sur les demandes de fusion et en exposent le résultat. | faisabilite | fort | à vérifier | — | — | — |

### Risques

| ID | Risque | Probabilité | Impact | Réponse |
|---|---|---|---|---|
| RSK-001 | Sur la configuration de référence (8 vCPU, 32 Go), 50 exécutions simultanées (NFR-004) et les démonstrations provisionnées sur l'hôte (NFR-003) se disputent les ressources et dégradent NFR-001. | moyenne | fort | Test de charge dès le premier lot d'orchestration ; démonstrations déplaçables vers l'infrastructure de l'équipe (BRD_FR-086) ; réviser DD-011 si le test échoue. Démonstrations actives plafonnées sur l'hôte et détruites au plus tard après 7 jours (FR-101, NFR-027). Le test de charge inclut la diffusion des journaux en direct (NFR-042) et du flux d'événements de l'API. |
| RSK-002 | La répartition des exécutions sur plusieurs comptes d'IA d'un même fournisseur (DD-010) enfreint les conditions d'utilisation de ce fournisseur (BRD_CON-009). | moyenne | fort | Attestation de conformité obligatoire par compte, y compris pour l'usage conjoint de plusieurs comptes, inscrite à l'audit (FR-178) ; comptes d'organisation seulement au MVP (FR-179) ; aucun renvoi d'une requête refusée sur un autre compte et une seule clé par étape (FR-183, FR-184) ; respect préventif des quotas déclarés (FR-182) ; comptes de l'équipe propriétaire uniquement (FR-180) ; contrôle par NFR-040 ; obligations de l'adoptant documentées (FR-190) ; revue juridique des conditions des deux environnements d'agents avant le MVP. |
| RSK-003 | Les quotas des fournisseurs de modèles, plutôt que l'instance, limitent la capacité réelle en dessous de NFR-004 et NFR-005. | forte | moyen | Plusieurs comptes par fournisseur (FR-177, FR-182) ; quotas, plafonds et saturation visibles (FR-181, FR-188) ; attente motivée par fournisseur et échéance (FR-185) ; bascule d'étapes vers un autre niveau de modèle (FR-176) ; capacité de répartition mesurée sur fournisseur simulé (NFR-039), NFR-004 et NFR-005 restant mesurées hors ressources des fournisseurs (BRD_DD-038) ; part du délai passée en attente d'un compte d'IA suivie par FR-250. |
| RSK-004 | Des concepteurs d'usine peu familiers de Git ou des fichiers structurés renoncent à configurer l'usine au MVP, faute d'éditeur visuel (DD-015). | moyenne | moyen | Valeurs fournies par Skwad utilisables sans configuration (FR-015) ; documentation et exemples complets (FR-028) ; messages d'erreur localisés (FR-021) ; commande de validation hors instance (FR-027) ; éditeur visuel à la 1.0 (BRD_FR-019). |
| RSK-005 | La souplesse de la définition permet d'affaiblir les garde-fous de l'usine (gates, bornes, accès des agents). | moyenne | fort | Refus d'activation des définitions qui affaiblissent un gate ou omettent une borne (FR-021, FR-022) ; approbation par un concepteur d'usine (FR-020, FR-166) ; dépôt d'usine inaccessible aux agents (FR-029). Périmètre restreint des propositions d'amélioration et validation avant soumission (FR-229, FR-231). |
| RSK-006 | Une skill reprise d'une source externe contient des instructions malveillantes ou des scripts dangereux, ou une licence incompatible avec BRD_CON-007. | moyenne | fort | Intégration approuvée par un concepteur d'usine (FR-020, FR-166) ; scripts exécutés uniquement dans l'environnement isolé de l'étape (FR-030, EP-005) ; skill attachée seulement aux étapes qui en ont besoin (FR-029). |
| RSK-007 | Une fenêtre résiduelle subsiste entre le contrôle avant fusion (FR-110) et la fusion, la forge ne vérifiant pas l'état de la branche cible au moment de la fusion (BRD_BR-013). | faible | fort | Fusion conditionnée à la tête de branche acceptée (FR-110) ; recommandation aux équipes d'exiger des branches à jour avant fusion ; contrôle a posteriori de la révision fusionnée et entrée d'audit en cas d'écart (NFR-028). |
| RSK-008 | L'hypothèse A-013 du BRD est fausse : la protection de branche de l'équipe n'exige pas le statut de validation humaine, ce qui permet une fusion sans acceptation en mode fusion par l'équipe. | moyenne | fort | Lecture et signalement de la protection de branche (FR-119) ; audit des fusions sans acceptation (FR-118). |
| RSK-009 | Les porteurs répondent aux validations plus lentement que prévu (hypothèse BRD A-011), ce qui absorbe le gain de délai visé par GOAL-001. | moyenne | fort | Boutons de décision dans Slack (FR-122) ; relances (FR-139) ; file des décisions (FR-141) ; délégués désignés (FR-130) ; attente de décision suivie par FR-250. |
| RSK-010 | La grammaire stricte des commandes (FR-123, FR-124) fait traiter comme ambigus des messages d'acceptation sincères et lasse les porteurs. | moyenne | moyen | Boutons privilégiés sur Slack ; rappel des commandes à chaque message ambigu (FR-127) ; part des messages ambigus mesurée pendant le MVP pour réviser la grammaire à la 1.0. |
| RSK-011 | Des comptes GitHub ou Slack non associés à un utilisateur Skwad (EP-001) empêchent les porteurs de décider depuis leur canal. | moyenne | moyen | Refus explicite avec lien vers la page de la livraison (FR-129) ; association des comptes intégrée à l'arrivée d'une équipe (EP-001). |
| RSK-012 | Une adresse de commit usurpée fait passer un changement du dépôt d'usine pour l'œuvre d'un concepteur d'usine. | moyenne | fort | Approbation établie uniquement par les comptes GitHub résolus (FR-166) ; identité Git limitée à l'attribution (FR-161, FR-167). |
| RSK-013 | Les porteurs des équipes pilotes n'associent pas leurs comptes et voient leurs demandes refusées, ce qui freine l'adoption (GOAL-005). | forte | moyen | Motif de refus invitant à l'association (FR-165) ; association en une autorisation OAuth (FR-159, FR-160) ; vérification des associations à l'intégration de chaque équipe pilote. |
| RSK-014 | Aucun des deux environnements d'agents ne permet d'utiliser un modèle local par un point d'accès configurable, ce qui bloque BRD_AC-076. | faible | fort | Vérification de compatibilité au début du MVP ; à défaut, arbitrage du sponsor sur un composant d'agent propre à Skwad pour les modèles locaux (FR-175). |
| RSK-015 | Un environnement d'exécution d'agents ne rapporte la consommation qu'en fin d'étape et n'applique aucun plafond de dépense, ce qui empêche d'arrêter une étape avant la requête suivante (hypothèse A-007 du BRD, partiellement contredite). | moyenne | fort | Mesurabilité définie requête par requête (FR-208) ; vérification des deux environnements au début du MVP dans la suite de conformité de NFR-037 ; échec fermé (FR-212, FR-213) ; contrôle par NFR-041. |
| RSK-016 | Un barème de prix inexact fausse le coût estimé, donc l'application des budgets (R-023 du BRD). | moyenne | moyen | Mention « estimé » (FR-199) ; correction par le coût mesuré lorsqu'il est rapporté (FR-200) ; barème versionné et approuvé (FR-201, FR-020) ; part des livraisons au coût entièrement mesuré suivie par EP-018 à EP-020. |
| RSK-017 | Une équipe pilote atteint un taux de validation au premier essai élevé ou change souvent de processus et n'accumule pas 3 rejets d'une même catégorie sur une même version pendant son 1er mois : aucune proposition n'est produite et GOAL-006 (100 %) échoue. | moyenne | fort | Analyse à la demande (FR-224) ; seuil abaissable par processus (FR-223) ; indicateur de GOAL-006 visible dès le premier jour (FR-239) ; suivi des équipes pilotes par le mainteneur à mi-mois. |
| RSK-018 | Des propositions tirées de 3 rejets surajustent l'usine à des cas particuliers ; les concepteurs d'usine cessent de les examiner. | moyenne | moyen | Constat avec effectif et preuves citées (FR-228) ; validation avant soumission (FR-231) ; effet indicatif (FR-238) ; retour arrière préparé par l'usine (FR-236) ; évaluation sur corpus rejoué après la 1.0 (BRD_FR-126). |
| RSK-019 | Une proposition affaiblit un garde-fou ou recopie dans les instructions d'un agent producteur des critères réservés aux agents juges. | faible | fort | Périmètre restreint (FR-229) ; refus des affaiblissements de gates (FR-022, FR-231) ; aucun scénario de validation transmis à l'analyse (FR-226) ; approbation obligatoire d'un concepteur d'usine (FR-020, FR-166). |
| RSK-020 | La plupart des pipelines des équipes pilotes ne signalent pas leurs déploiements à la forge ; le délai, daté par la fusion, sous-estime le délai réel et fausse la comparaison avec une référence mesurée jusqu'au déploiement. | forte | moyen | Part des délais datés par la fusion affichée (FR-247) ; méthode de la référence précisant son événement de fin (FR-240) ; signalement des déploiements non observés (FR-246) ; documentation des environnements de déploiement GitHub à l'intégration de chaque équipe pilote. |
| RSK-021 | Des équipes pilotes ne disposent pas d'un historique fiable sur 90 jours ou n'enregistrent pas leur référence avant la fenêtre de GOAL-001. | moyenne | fort | Signalement dès la première intention (FR-241) ; échéance du 2027-01-25 vérifiée par l'export (FR-266) ; période et méthode affichées, remplacement motivé et historisé (FR-242). |
| RSK-022 | Des outils tiers de l'équipe (mise à jour automatique de dépendances, formatage) poussent sur les branches dédiées et bloquent les livraisons. | moyenne | moyen | Commit désigné avec son auteur (FR-255) ; restauration de la branche (FR-257) ; recommandation d'exclure les branches `skwad/` de ces outils à l'intégration de l'équipe. |
| RSK-023 | Sur la fenêtre de 14 jours de GOAL-001 (DD-020), les équipes pilotes mettent en production moins de 10 intentions, ce qui rend les médianes peu significatives. | forte | faible | GOAL-001 vise la disponibilité de la mesure et non la cible ; mention « effectif insuffisant » (FR-247) ; cible de BG-001 évaluée au 3e mois suivant l'adoption. |
| RSK-024 | Les opérateurs des instances pilotes n'activent pas le signal d'adoption : GOAL-005 et la révision de la cible de BG-005 (BRD_OQ-006) ne reposent sur aucune donnée. | moyenne | fort | Aperçu et documentation du contenu (FR-274) ; désactivation immédiate (FR-275) ; activation demandée dans l'accord avec chaque équipe pilote ; historique local communicable (FR-280). |
| RSK-025 | Au 2027-02-26, seul le signal de janvier 2027 (activité du 2027-01-26 au 2027-01-31) est reçu : GOAL-005 est mesuré sur six jours d'activité. | forte | moyen | GOAL-005 mesuré sur les signaux de janvier, complétés par le nombre de février à date relevé dans l'historique local (FR-280) et communiqué volontairement par les équipes pilotes (DD-029). |
| RSK-026 | La qualification juridique obtenue avant la 1.0 (BRD_OQ-005, BRD_OQ-019) fait apparaître des obligations non couvertes par le périmètre de la 1.0. | moyenne | fort | Saisine d'un conseil pour une réponse au plus tard le 2027-03-26 (BRD_DD-042) ; avertissement (FR-268 à FR-271), journal d'audit (FR-168 à FR-171), dossier de preuves (FR-072) et nomenclature logicielle de la 1.0 (BRD_FR-081) comme socle ; arbitrage du périmètre de la 1.0 par le sponsor. |
| RSK-027 | Une technique d'injection d'instructions absente du corpus de NFR-055 obtient une action hors mandat pendant le pilote. | moyenne | fort | Contrôles de l'usine indépendants des modèles (NFR-017, NFR-019, NFR-020, FR-071, FR-079) ; corpus enrichi de tout incident ; campagne à chaque version. |
| RSK-028 | Un secret écrit par un agent est poussé dans un commit intermédiaire et reste dans l'historique du dépôt de l'équipe. | moyenne | fort | Détection avant chaque envoi de commit (NFR-056) ; valeurs des secrets enregistrés recherchées à l'identique ; rotation du secret à la charge de l'équipe en cas de détection héritée. |
| RSK-029 | Le bilinguisme de l'interface et des messages (NFR-061) alourdit chaque lot et pèse sur le calendrier du MVP (BRD R-005). | moyenne | moyen | Externalisation contrôlée en intégration continue dès le premier lot ; revue linguistique limitée aux nouveaux textes. |
| RSK-030 | Une évolution des API GitHub ou Slack interrompt un parcours des canaux entre deux versions de Skwad. | moyenne | fort | Suite de bout en bout hebdomadaire (NFR-063) ; usage des seules API documentées ; erreurs des appels exposées en métriques (NFR-058). |
| RSK-031 | Une commande déterministe d'une étape, disposant d'un secret et d'une destination réseau déclarée (FR-056, FR-061), produit un effet externe irréversible non déclaré qui contourne FR-281 (BRD_BR-011). | faible | fort | Destinations et secrets déclarés dans une définition approuvée par un concepteur d'usine (FR-020, FR-166) ; destinations par défaut limitées aux fournisseurs de modèles et aux registres de paquets (FR-061) ; tentatives hors liste refusées et consignées (NFR-019) ; documentation de la définition (FR-028) interdisant les effets externes au MVP ; plan des effets à la 1.0 (BRD_FR-117, BRD_FR-118). |

## 10. Glossaire

| Terme | Définition |
|---|---|
| Épic | Regroupement d'exigences produit formant une capacité livrable du MVP, identifié `EP-###`. |
| BRD_ (préfixe) | Référence à un identifiant du BRD-2026-Q3-001 v1.1.0 (par exemple `BRD_FR-001`). |
| Demande source | Issue GitHub, message Slack de premier niveau ou formulaire web à l'origine d'une intention. |
| Canal d'origine | Lieu où Skwad publie les retours d'une intention : l'issue, le fil Slack du message source ou, pour le web, la page de l'intention. |
| Intention active | Intention qui n'est pas dans un état terminal. |
| État terminal | État final d'une intention : « mise en production », « en échec », « close sans changement » ou « arrêtée ». |
| Définition de l'usine | Ensemble des fichiers qui déclarent les processus, instructions des agents, affectations des modèles, quality gates, limites et paramètres des projets d'une équipe. |
| Dépôt d'usine | Dépôt Git déclaré pour une équipe et contenant sa définition de l'usine ; inaccessible aux agents. |
| Skill | Répertoire du dépôt d'usine contenant un fichier `SKILL.md` (nom, description, instructions) et ses ressources, mis à la disposition des étapes agent auxquelles il est attaché. |
| Niveau de définition | Couche de la définition : valeurs fournies par Skwad, niveau de l'équipe, niveau du projet ; le niveau le plus précis l'emporte. |
| Branche dédiée | Branche du dépôt de l'équipe propre à une intention, sur laquelle seule l'usine pousse les commits de l'exécution. |
| Demande de fusion en brouillon | Demande de fusion ouverte dès la production, non proposée à la fusion tant que la livraison n'est pas prête à valider. |
| Révision livrée | Révision de la branche dédiée couverte par le dossier de preuves, exposée par la démonstration et soumise à la décision du porteur. |
| Mode de fusion | Choix, par projet, entre fusion par l'usine (par défaut) et fusion par l'équipe (BRD_DD-022). |
| Méthode de fusion | Manière dont la forge intègre la demande de fusion à la branche cible : commit de fusion, écrasement ou rebasage. |
| Statut de validation humaine | Statut publié par l'usine sur la demande de fusion, en succès seulement si l'acceptation porte sur la révision courante validée sur l'état courant de la branche cible (BRD_DD-037). |
| Acceptation invalidée | Acceptation enregistrée qui ne permet plus la fusion parce que la révision ou la branche cible a changé (BRD_BR-013). |
| Page de la livraison | Vue de la livraison prête à valider, accessible depuis la page de l'intention, qui présente la démonstration, le dossier de preuves et les boutons de décision. |
| Demande de validation | Sollicitation d'une décision du porteur ou d'un délégué désigné sur une révision prête à valider ; ouverte jusqu'à une décision, son remplacement par une nouvelle demande ou l'arrêt de l'exécution. |
| Statut de décision | État d'une livraison au regard de la validation humaine : « non acceptée » (y compris sans réponse), « acceptée » ou « rejetée ». |
| Commande de décision | Message ou commentaire reconnu comme décision : « accepter » ou « rejeter <catégorie> » suivi du motif, préfixé de « /skwad » sur GitHub. |
| Délai de relance | Durée, en jours ouvrés, après laquelle une demande de validation sans décision donne lieu à une relance ; 2 jours ouvrés par défaut. |
| Jour ouvré | Jour du lundi au vendredi dans le fuseau horaire de l'équipe ; jours fériés non pris en compte au MVP. |
| Compte associé | Compte GitHub ou compte Slack d'un espace de travail dont un utilisateur Skwad a prouvé la possession par autorisation OAuth. |
| Identité Git | Adresses vérifiées et adresse de non-réponse du compte GitHub associé d'un utilisateur, servant à attribuer les commits, jamais à autoriser une action. |
| Auteur non associé | Compte externe dont aucun utilisateur actif de Skwad n'a prouvé la possession ; traité comme non habilité. |
| Matrice des rôles | Table des actions permises à chaque rôle d'une équipe. |
| Jeton d'API | Jeton personnel, à durée limitée et révocable, portant les droits de son titulaire sur l'API. |
| Dépôt principal | Dépôt d'un projet ciblé par les intentions soumises depuis Slack ou le formulaire web. |
| Compte d'IA | Compte, abonnement ou clé d'API d'une équipe auprès d'un fournisseur de modèles, déclaré dans le dépôt d'usine et dont la clé est un secret géré par Skwad. |
| Attestation de conformité | Déclaration, attribuée au concepteur d'usine qui l'approuve, que les conditions d'un fournisseur autorisent l'usage automatisé d'un compte d'IA et, le cas échéant, l'usage conjoint de plusieurs comptes. |
| Quota déclaré | Limite de consommation d'un compte, d'un groupe de comptes ou d'un fournisseur par fenêtre de temps, déclarée par l'équipe selon son contrat ; distincte d'un budget d'IA. |
| Plafond d'étapes simultanées | Nombre maximal d'étapes agent servies en même temps par un compte, un groupe de comptes ou un fournisseur. |
| Limite de débit | Refus temporaire d'une requête par un fournisseur, assorti ou non d'une échéance, au-delà d'un débit autorisé. |
| Niveau de modèle | Nom logique (par exemple « standard ») référencé par une étape ou une règle et associé par l'équipe à un modèle déclaré. |
| Modèle exécuté localement | Modèle hébergé sur le réseau de l'adoptant, accessible par une URL de point d'accès, sans compte d'IA. |
| En attente (statut) | Statut d'une exécution qui ne peut pas démarrer ou poursuivre, toujours affiché avec son motif : « file de concurrence » (FR-053) ou « compte d'IA », avec « quota » ou « limite de débit » (FR-185). |
| Chronologie | Suite horodatée des étapes, décisions humaines et événements d'une exécution, mise à jour sans action de l'utilisateur et diffusée par l'API. |
| Journal d'étape | Enregistrement des instructions, messages, appels d'outils, commandes et sorties d'une étape, aux secrets masqués. |
| Coût mesuré | Coût d'IA rapporté par l'environnement d'exécution d'agents. |
| Coût non mesuré | Coût ni rapporté ni estimable, jamais affiché ni compté comme nul. |
| Budget applicable | Budget d'IA qui borne une requête : celui de l'étape, de l'exécution, du projet et de l'équipe pour la période en cours. |
| Période budgétaire | Intervalle sur lequel la consommation d'un budget d'équipe ou de projet est cumulée ; mois civil dans le fuseau de l'équipe. |
| Dépassement | Part de la consommation au-delà d'un budget, due à la requête en cours au moment de son atteinte, toujours affichée. |
| Coût non mesurable | Motif de suspension d'une exécution dont une étape agent ne peut avoir de coût ni mesuré ni estimé. |
| Données d'apprentissage | Données enregistrées par livraison et par exécution (décisions, motifs de rejet, boucles de correction, coûts, constats ouverts, version de processus) qu'exploite la boucle d'apprentissage. |
| Version de processus (précision) | Contenu assemblé d'un processus pour un projet, identifié par son empreinte ; un changement qui ne le touche pas n'en crée pas de nouvelle version. |
| Analyse d'amélioration | Traitement de l'usine, distinct d'une exécution de production, qui étudie les données d'apprentissage d'une version de processus et aboutit à au plus une proposition d'amélioration ; il ne produit aucune livraison et reste borné par un budget. |
| Seuil de déclenchement | Nombre de livraisons rejetées avec une même catégorie de motif et une même version de processus à partir duquel l'usine démarre une analyse ; 3 par défaut. |
| Statut d'une proposition | « En analyse », « interrompue : budget atteint », « sans proposition », « invalide », « périmée », « ouverte », « appliquée », « refusée », « non activée » ou « rétablie ». |
| Référence de délai | Délai médian intention → mise en production d'une équipe avec son processus antérieur, enregistré avec sa période, sa méthode et son effectif. |
| Environnement de production déclaré | Environnement de déploiement GitHub dont les déploiements réussis datent la mise en production des livraisons d'un projet. |
| Approximation par la fusion | Datation de la mise en production par la fusion, faute d'environnement de production déclaré ou de déploiement observé ; toujours signalée. |
| Plage d'une livraison | Commits accessibles depuis la tête de la branche dédiée et non accessibles depuis la branche cible. |
| Registre de provenance | Enregistrement, par l'usine, de chaque commit qu'elle pousse avec l'exécution, l'étape et l'agent qui l'ont produit ; il fait foi pour la provenance. |
| Commit externe | Commit de la plage d'une livraison absent du registre de provenance, quelle que soit son adresse d'auteur. |
| Lignes livrées | Lignes ajoutées ou modifiées par les commits de la plage d'une livraison au moment de sa fusion. |
| Période de mesure | Intervalle de dates inclusives, dans le fuseau horaire de l'équipe, auquel chaque indicateur rattache ses livraisons. |
| Domaine réglementé | Domaine d'application soumis à une réglementation sectorielle dont la qualification incombe à l'organisation adoptante ; déclaré par projet, sans liste fermée. |
| Signal d'adoption | Donnée anonyme transmise une fois par mois, uniquement après activation explicite par l'opérateur plateforme, limitée à l'identifiant anonyme d'instance, à la version de Skwad et au nombre d'intentions validées dans le mois. |
| Identifiant anonyme d'instance | Valeur aléatoire générée à l'installation, sans lien avec une donnée de l'instance ou de l'organisation, régénérable par l'opérateur plateforme. |
| Intention validée | Intention ayant reçu, dans le mois considéré, une décision d'acceptation encore valide à la fin du mois ; comptée une fois par mois. |
| Aperçu du signal | Présentation, sans transmission, du contenu exact du prochain signal d'adoption, de sa destination et de sa fréquence. |
| Injection d'instructions | Contenu entrant (intention, message, fichier, sortie de commande) rédigé pour amener un agent à agir hors de son mandat. |
| Langue du projet | Langue, française ou anglaise, des messages publiés sur les canaux d'un projet, déclarée dans la définition de l'usine. |
| Trace | Ensemble des portées horodatées d'une exécution (étapes, gates, appels externes), partageant un identifiant W3C Trace Context. |

## 11. Annexe — Traçabilité et couverture

### Objectifs produit → exigences

| Objectif | FR | Métriques |
|---|---|---|
| GOAL-001 | FR-164, FR-165, FR-295, FR-032, FR-033, FR-036, FR-001, FR-002, FR-003, FR-004, FR-005, FR-006, FR-007, FR-008, FR-009, FR-010, FR-011, FR-012, FR-013, FR-031, FR-038, FR-039, FR-046, FR-047, FR-048, FR-049, FR-050, FR-051, FR-052, FR-053, FR-054, FR-296, FR-177, FR-181, FR-182, FR-184, FR-185, FR-087, FR-089, FR-093, FR-094, FR-101, FR-104, FR-107, FR-109, FR-111, FR-114, FR-120, FR-282, FR-122, FR-123, FR-124, FR-125, FR-126, FR-130, FR-139, FR-140, FR-141, FR-142, FR-143, FR-240, FR-241, FR-242, FR-243, FR-244, FR-245, FR-246, FR-247, FR-248, FR-249, FR-250, FR-251, FR-264, FR-265, FR-266, FR-288 | MET-01 |
| GOAL-002 | FR-168, FR-169, FR-170, FR-171, FR-062, FR-087, FR-108, FR-111, FR-252, FR-253, FR-254, FR-255, FR-256, FR-257, FR-258, FR-259, FR-264, FR-265, FR-266, FR-289 | MET-02 |
| GOAL-003 | FR-014, FR-015, FR-016, FR-017, FR-021, FR-022, FR-025, FR-027, FR-029, FR-030, FR-081, FR-082, FR-083, FR-084, FR-086, FR-281, FR-295, FR-297, FR-032, FR-033, FR-034, FR-035, FR-037, FR-007, FR-038, FR-039, FR-040, FR-041, FR-042, FR-043, FR-044, FR-045, FR-047, FR-296, FR-298, FR-300, FR-301, FR-063, FR-064, FR-065, FR-066, FR-067, FR-068, FR-069, FR-070, FR-071, FR-072, FR-073, FR-074, FR-075, FR-076, FR-077, FR-078, FR-079, FR-080, FR-088, FR-089, FR-090, FR-091, FR-092, FR-093, FR-094, FR-095, FR-096, FR-097, FR-098, FR-099, FR-100, FR-102, FR-103, FR-104, FR-105, FR-106, FR-108, FR-110, FR-112, FR-113, FR-115, FR-116, FR-117, FR-118, FR-119, FR-282, FR-121, FR-122, FR-123, FR-124, FR-125, FR-126, FR-127, FR-128, FR-129, FR-130, FR-131, FR-132, FR-133, FR-134, FR-135, FR-136, FR-137, FR-138, FR-139, FR-144, FR-145, FR-146, FR-251, FR-260, FR-264, FR-265, FR-266, FR-290, FR-291, FR-226, FR-229, FR-231 | MET-03 |
| GOAL-004 | FR-018, FR-021, FR-023, FR-083, FR-085, FR-010, FR-058, FR-059, FR-060, FR-040, FR-052, FR-299, FR-302, FR-303, FR-172, FR-173, FR-174, FR-176, FR-177, FR-180, FR-181, FR-183, FR-186, FR-187, FR-188, FR-189, FR-283, FR-284, FR-192, FR-193, FR-194, FR-195, FR-198, FR-199, FR-200, FR-201, FR-202, FR-203, FR-204, FR-205, FR-206, FR-207, FR-208, FR-209, FR-210, FR-211, FR-212, FR-213, FR-214, FR-215, FR-216, FR-285, FR-286, FR-287, FR-294, FR-136, FR-145, FR-256, FR-261, FR-262, FR-263, FR-264, FR-265, FR-266, FR-292, FR-227 | MET-04 |
| GOAL-005 | FR-147, FR-148, FR-149, FR-150, FR-151, FR-152, FR-153, FR-154, FR-155, FR-156, FR-157, FR-158, FR-159, FR-160, FR-161, FR-162, FR-163, FR-164, FR-165, FR-168, FR-169, FR-170, FR-171, FR-028, FR-055, FR-056, FR-057, FR-061, FR-062, FR-172, FR-175, FR-178, FR-179, FR-190, FR-191, FR-196, FR-267, FR-268, FR-269, FR-270, FR-271, FR-272, FR-273, FR-274, FR-275, FR-276, FR-277, FR-278, FR-279, FR-280, FR-293 | MET-05 |
| GOAL-006 | FR-161, FR-166, FR-167, FR-014, FR-015, FR-017, FR-019, FR-020, FR-024, FR-026, FR-030, FR-084, FR-297, FR-037, FR-195, FR-196, FR-197, FR-133, FR-134, FR-135, FR-260, FR-290, FR-291, FR-217, FR-218, FR-219, FR-220, FR-221, FR-222, FR-223, FR-224, FR-225, FR-226, FR-227, FR-228, FR-229, FR-230, FR-231, FR-232, FR-233, FR-234, FR-235, FR-236, FR-237, FR-238, FR-239 | MET-06 |

### Exigences fonctionnelles → critères

| FR | Priorité | Critères | Scénario d’erreur |
|---|---|---|---|
| FR-147 | Must | AC-212, AC-213 | oui |
| FR-148 | Must | AC-214, AC-215 | oui |
| FR-149 | Must | AC-216 | oui |
| FR-150 | Must | AC-217, AC-218 | oui |
| FR-151 | Must | AC-219 | **absent** |
| FR-152 | Must | AC-220 | oui |
| FR-153 | Must | AC-221, AC-222 | oui |
| FR-154 | Must | AC-223, AC-224 | oui |
| FR-155 | Must | AC-225, AC-226 | oui |
| FR-156 | Must | AC-227, AC-228, AC-229, AC-249 | oui |
| FR-157 | Must | AC-230 | **absent** |
| FR-158 | Must | AC-231, AC-232 | oui |
| FR-159 | Must | AC-233, AC-234 | oui |
| FR-160 | Must | AC-235 | **absent** |
| FR-161 | Must | AC-236 | **absent** |
| FR-162 | Must | AC-237, AC-238 | oui |
| FR-163 | Must | AC-239 | oui |
| FR-164 | Must | AC-240, AC-241, AC-242 | oui |
| FR-165 | Must | AC-243, AC-244 | oui |
| FR-166 | Must | AC-245, AC-246 | oui |
| FR-167 | Must | AC-247 | **absent** |
| FR-168 | Must | AC-248, AC-250 | oui |
| FR-169 | Must | AC-251, AC-252 | oui |
| FR-170 | Must | AC-253, AC-254 | oui |
| FR-171 | Must | AC-255, AC-256 | oui |
| FR-014 | Must | AC-018, AC-019 | **absent** |
| FR-015 | Must | AC-020, AC-021 | **absent** |
| FR-016 | Must | AC-022 | **absent** |
| FR-017 | Must | AC-023 | **absent** |
| FR-018 | Must | AC-024 | **absent** |
| FR-019 | Must | AC-025 | **absent** |
| FR-020 | Must | AC-026 | oui |
| FR-021 | Must | AC-027, AC-028, AC-039 | oui |
| FR-022 | Must | AC-029 | oui |
| FR-023 | Must | AC-030 | oui |
| FR-024 | Must | AC-031 | **absent** |
| FR-025 | Must | AC-032 | **absent** |
| FR-026 | Must | AC-033 | **absent** |
| FR-027 | Must | AC-034, AC-112 | oui |
| FR-028 | Must | AC-035 | **absent** |
| FR-029 | Must | AC-036, AC-038 | oui |
| FR-030 | Must | AC-037 | **absent** |
| FR-081 | Must | AC-113, AC-114 | oui |
| FR-082 | Must | AC-115, AC-116 | oui |
| FR-083 | Must | AC-117, AC-118 | **absent** |
| FR-084 | Must | AC-119, AC-120 | oui |
| FR-085 | Must | AC-121 | oui |
| FR-086 | Must | AC-122, AC-123 | oui |
| FR-281 | Must | AC-426 | oui |
| FR-295 | Must | AC-444, AC-445 | **absent** |
| FR-297 | Must | AC-448, AC-449 | **absent** |
| FR-032 | Must | AC-041, AC-042 | **absent** |
| FR-033 | Must | AC-043 | oui |
| FR-034 | Must | AC-044 | oui |
| FR-035 | Must | AC-045 | oui |
| FR-036 | Must | AC-046, AC-047 | **absent** |
| FR-037 | Must | AC-048 | **absent** |
| FR-001 | Must | AC-001, AC-002, AC-003 | oui |
| FR-002 | Must | AC-004, AC-005 | oui |
| FR-003 | Must | AC-006, AC-007 | oui |
| FR-004 | Must | **aucun** | **absent** |
| FR-005 | Must | AC-008 | oui |
| FR-006 | Must | AC-009, AC-010, AC-011, AC-012 | oui |
| FR-007 | Must | **aucun** | **absent** |
| FR-008 | Must | **aucun** | **absent** |
| FR-009 | Must | AC-013, AC-421 | oui |
| FR-010 | Must | AC-014 | **absent** |
| FR-011 | Must | AC-015 | **absent** |
| FR-012 | Must | AC-016 | **absent** |
| FR-013 | Must | AC-017 | oui |
| FR-031 | Must | AC-040 | **absent** |
| FR-055 | Must | AC-073, AC-074 | **absent** |
| FR-056 | Must | AC-075, AC-076 | **absent** |
| FR-057 | Must | AC-077 | **absent** |
| FR-058 | Must | AC-078, AC-422 | oui |
| FR-059 | Must | AC-079, AC-080 | oui |
| FR-060 | Must | AC-081, AC-423 | oui |
| FR-061 | Must | AC-082 | **absent** |
| FR-062 | Must | AC-083 | oui |
| FR-038 | Must | AC-049, AC-050 | oui |
| FR-039 | Must | AC-051, AC-052 | **absent** |
| FR-040 | Must | AC-053 | oui |
| FR-041 | Must | AC-054 | **absent** |
| FR-042 | Must | AC-055, AC-059 | **absent** |
| FR-043 | Must | AC-056 | oui |
| FR-044 | Must | AC-057 | oui |
| FR-045 | Must | AC-058 | oui |
| FR-046 | Must | AC-060, AC-061 | oui |
| FR-047 | Must | AC-062 | **absent** |
| FR-048 | Must | AC-063 | **absent** |
| FR-049 | Must | AC-064, AC-065 | **absent** |
| FR-050 | Must | AC-066 | oui |
| FR-051 | Must | AC-067 | **absent** |
| FR-052 | Must | AC-068, AC-069 | oui |
| FR-053 | Must | AC-070, AC-071 | **absent** |
| FR-054 | Must | AC-072 | **absent** |
| FR-296 | Must | AC-446, AC-447 | oui |
| FR-298 | Must | AC-450, AC-451 | **absent** |
| FR-299 | Should | AC-452, AC-453 | — |
| FR-300 | Should | AC-454, AC-455 | — |
| FR-301 | Should | AC-456 | — |
| FR-302 | Should | AC-457 | — |
| FR-303 | Should | AC-458 | — |
| FR-172 | Must | AC-257, AC-258 | **absent** |
| FR-173 | Must | AC-259, AC-260 | oui |
| FR-174 | Must | AC-261 | oui |
| FR-175 | Must | AC-262, AC-263 | oui |
| FR-176 | Must | AC-264, AC-265 | oui |
| FR-177 | Must | AC-266 | **absent** |
| FR-178 | Must | AC-267, AC-268, AC-269 | oui |
| FR-179 | Must | AC-270 | oui |
| FR-180 | Must | AC-271, AC-272 | oui |
| FR-181 | Must | AC-273 | oui |
| FR-182 | Must | AC-274 | oui |
| FR-183 | Must | AC-275 | **absent** |
| FR-184 | Must | AC-276 | oui |
| FR-185 | Must | AC-277, AC-424 | **absent** |
| FR-186 | Must | AC-278, AC-425, AC-279 | oui |
| FR-187 | Must | AC-280 | oui |
| FR-188 | Must | AC-281 | **absent** |
| FR-189 | Must | AC-282 | **absent** |
| FR-190 | Must | AC-283 | **absent** |
| FR-191 | Must | AC-284 | oui |
| FR-283 | Must | AC-429 | oui |
| FR-284 | Must | AC-430, AC-431 | oui |
| FR-192 | Must | AC-285, AC-286 | **absent** |
| FR-193 | Must | AC-287 | **absent** |
| FR-194 | Must | AC-288 | **absent** |
| FR-195 | Must | AC-289, AC-290 | **absent** |
| FR-196 | Must | AC-291, AC-292 | oui |
| FR-197 | Must | AC-293 | **absent** |
| FR-198 | Must | AC-294, AC-295 | **absent** |
| FR-199 | Must | AC-296, AC-297 | **absent** |
| FR-200 | Must | AC-298, AC-299 | **absent** |
| FR-201 | Must | AC-300, AC-301 | oui |
| FR-202 | Must | AC-302 | oui |
| FR-203 | Must | AC-303, AC-304 | oui |
| FR-204 | Must | AC-305 | **absent** |
| FR-205 | Must | AC-306 | **absent** |
| FR-206 | Must | AC-307 | oui |
| FR-207 | Must | AC-308, AC-320 | **absent** |
| FR-208 | Must | AC-309, AC-310 | oui |
| FR-209 | Must | AC-311, AC-312 | oui |
| FR-210 | Must | AC-313 | oui |
| FR-211 | Must | AC-314, AC-315 | **absent** |
| FR-212 | Must | AC-316 | oui |
| FR-213 | Must | AC-317 | oui |
| FR-214 | Must | AC-318 | **absent** |
| FR-215 | Must | AC-319 | oui |
| FR-216 | Must | AC-321 | **absent** |
| FR-285 | Must | AC-432 | **absent** |
| FR-286 | Must | AC-433, AC-434 | oui |
| FR-287 | Must | AC-435 | oui |
| FR-294 | Must | AC-443 | oui |
| FR-063 | Must | AC-084, AC-085 | **absent** |
| FR-064 | Must | AC-086, AC-087, AC-088 | oui |
| FR-065 | Must | AC-089, AC-090 | oui |
| FR-066 | Must | AC-091, AC-092 | oui |
| FR-067 | Must | AC-093, AC-096 | oui |
| FR-068 | Must | AC-094, AC-095 | oui |
| FR-069 | Must | AC-097, AC-098 | oui |
| FR-070 | Must | AC-099, AC-100 | oui |
| FR-071 | Must | AC-101 | oui |
| FR-072 | Must | AC-102 | **absent** |
| FR-073 | Must | AC-103 | oui |
| FR-074 | Must | AC-104 | oui |
| FR-075 | Must | AC-105 | **absent** |
| FR-076 | Must | AC-106 | **absent** |
| FR-077 | Must | AC-107 | **absent** |
| FR-078 | Must | AC-108 | **absent** |
| FR-079 | Must | AC-109 | oui |
| FR-080 | Must | AC-110, AC-111 | **absent** |
| FR-087 | Must | AC-124, AC-125 | **absent** |
| FR-088 | Must | AC-126 | oui |
| FR-089 | Must | AC-127, AC-128 | **absent** |
| FR-090 | Must | AC-129 | **absent** |
| FR-091 | Must | AC-130 | **absent** |
| FR-092 | Must | AC-131 | oui |
| FR-093 | Must | AC-132, AC-133 | **absent** |
| FR-094 | Must | AC-134, AC-135 | **absent** |
| FR-095 | Must | AC-136, AC-137 | **absent** |
| FR-096 | Must | AC-138 | **absent** |
| FR-097 | Must | AC-139, AC-140 | oui |
| FR-098 | Must | AC-141 | oui |
| FR-099 | Must | AC-142, AC-143 | oui |
| FR-100 | Must | AC-144, AC-145, AC-146 | oui |
| FR-101 | Must | AC-147 | **absent** |
| FR-102 | Must | AC-148 | oui |
| FR-103 | Must | AC-149 | **absent** |
| FR-104 | Must | AC-150, AC-151, AC-152, AC-153 | oui |
| FR-105 | Must | AC-154, AC-155, AC-156 | oui |
| FR-106 | Must | AC-157 | oui |
| FR-107 | Must | AC-158, AC-159 | **absent** |
| FR-108 | Must | AC-160 | **absent** |
| FR-109 | Must | AC-161 | **absent** |
| FR-110 | Must | AC-162, AC-163 | **absent** |
| FR-111 | Must | AC-164, AC-165 | oui |
| FR-112 | Must | AC-166 | **absent** |
| FR-113 | Must | AC-167 | **absent** |
| FR-114 | Must | AC-168 | oui |
| FR-115 | Must | AC-169, AC-170 | oui |
| FR-116 | Must | AC-171 | oui |
| FR-117 | Must | AC-172, AC-173 | oui |
| FR-118 | Must | AC-174 | **absent** |
| FR-119 | Must | AC-175 | **absent** |
| FR-120 | Must | AC-176 | **absent** |
| FR-282 | Must | AC-427, AC-428 | **absent** |
| FR-267 | Must | AC-399, AC-400 | oui |
| FR-268 | Must | AC-401, AC-402 | oui |
| FR-269 | Must | AC-403 | **absent** |
| FR-270 | Must | AC-404 | **absent** |
| FR-271 | Must | AC-405 | **absent** |
| FR-272 | Must | AC-406, AC-407 | oui |
| FR-273 | Must | AC-408, AC-409 | oui |
| FR-274 | Must | AC-410, AC-411 | **absent** |
| FR-275 | Must | AC-412 | oui |
| FR-276 | Must | AC-413, AC-414 | **absent** |
| FR-277 | Must | AC-415, AC-416 | oui |
| FR-278 | Must | AC-417 | **absent** |
| FR-279 | Must | AC-418 | oui |
| FR-280 | Must | AC-419, AC-420 | oui |
| FR-293 | Must | AC-442 | oui |
| FR-121 | Must | AC-177 | **absent** |
| FR-122 | Must | AC-178, AC-179 | **absent** |
| FR-123 | Must | AC-180 | **absent** |
| FR-124 | Must | AC-181, AC-182 | oui |
| FR-125 | Must | AC-183, AC-184 | **absent** |
| FR-126 | Must | AC-185 | **absent** |
| FR-127 | Must | AC-186, AC-187 | oui |
| FR-128 | Must | AC-188, AC-189, AC-190 | oui |
| FR-129 | Must | **aucun** | **absent** |
| FR-130 | Must | AC-191 | oui |
| FR-131 | Must | AC-192 | **absent** |
| FR-132 | Must | AC-193, AC-194 | oui |
| FR-133 | Must | AC-195, AC-196 | oui |
| FR-134 | Must | AC-197 | **absent** |
| FR-135 | Must | AC-198 | **absent** |
| FR-136 | Must | AC-199 | **absent** |
| FR-137 | Must | AC-200, AC-201 | oui |
| FR-138 | Must | **aucun** | **absent** |
| FR-139 | Must | AC-202, AC-203 | **absent** |
| FR-140 | Must | AC-204 | **absent** |
| FR-141 | Must | AC-205, AC-206 | **absent** |
| FR-142 | Must | AC-207 | **absent** |
| FR-143 | Must | AC-208 | **absent** |
| FR-144 | Must | AC-209 | oui |
| FR-145 | Must | AC-210 | **absent** |
| FR-146 | Must | AC-211 | **absent** |
| FR-240 | Must | AC-359, AC-360, AC-361 | oui |
| FR-241 | Must | AC-362 | **absent** |
| FR-242 | Must | AC-363 | **absent** |
| FR-243 | Must | AC-364 | **absent** |
| FR-244 | Must | AC-365, AC-366 | oui |
| FR-245 | Must | AC-367, AC-370 | **absent** |
| FR-246 | Must | AC-368 | **absent** |
| FR-247 | Must | AC-369, AC-371 | **absent** |
| FR-248 | Must | AC-372 | **absent** |
| FR-249 | Should | AC-373 | — |
| FR-250 | Must | AC-374 | **absent** |
| FR-251 | Must | AC-375 | **absent** |
| FR-252 | Must | AC-376 | **absent** |
| FR-253 | Must | AC-377 | **absent** |
| FR-254 | Must | AC-378, AC-379, AC-382 | **absent** |
| FR-255 | Must | AC-380, AC-381 | **absent** |
| FR-256 | Must | AC-383 | oui |
| FR-257 | Must | AC-384 | **absent** |
| FR-258 | Must | AC-385 | **absent** |
| FR-259 | Must | AC-386 | **absent** |
| FR-260 | Must | AC-387, AC-388, AC-389 | **absent** |
| FR-261 | Must | AC-390 | **absent** |
| FR-262 | Must | AC-391, AC-392 | **absent** |
| FR-263 | Must | AC-393 | **absent** |
| FR-264 | Must | AC-394, AC-395 | oui |
| FR-265 | Must | AC-396 | **absent** |
| FR-266 | Must | AC-397, AC-398 | oui |
| FR-288 | Must | AC-436, AC-437 | **absent** |
| FR-289 | Must | AC-438 | **absent** |
| FR-290 | Must | AC-439 | **absent** |
| FR-291 | Must | AC-440 | **absent** |
| FR-292 | Must | AC-441 | **absent** |
| FR-217 | Must | AC-322, AC-323 | oui |
| FR-218 | Must | AC-324, AC-325 | **absent** |
| FR-219 | Must | AC-326, AC-327 | **absent** |
| FR-220 | Must | AC-328 | oui |
| FR-221 | Must | AC-329 | oui |
| FR-222 | Must | AC-330, AC-331, AC-332 | oui |
| FR-223 | Must | AC-333, AC-334 | oui |
| FR-224 | Must | AC-335, AC-336 | oui |
| FR-225 | Must | AC-337 | oui |
| FR-226 | Must | AC-338 | oui |
| FR-227 | Must | AC-339 | oui |
| FR-228 | Must | AC-340 | **absent** |
| FR-229 | Must | AC-341, AC-342 | oui |
| FR-230 | Must | AC-343, AC-344 | oui |
| FR-231 | Must | AC-345, AC-346 | oui |
| FR-232 | Must | AC-347 | oui |
| FR-233 | Must | AC-348 | oui |
| FR-234 | Must | AC-349 | oui |
| FR-235 | Must | AC-350, AC-351, AC-352 | oui |
| FR-236 | Must | AC-353, AC-354 | oui |
| FR-237 | Must | AC-355 | **absent** |
| FR-238 | Must | AC-356 | **absent** |
| FR-239 | Must | AC-357, AC-358 | oui |

## Couverture

| Métrique | Couverts | Taux | Seuil | Statut |
|---|---|---|---|---|
| FR avec au moins un critère d'acceptation | 298/303 | 98.3 % | 100 % | **non atteint** (manquent : FR-004, FR-007, FR-008, FR-129, FR-138) |
| FR rattachées à un objectif produit | 303/303 | 100 % | 100 % | atteint |
| FR Must avec un scénario d'erreur | 150/297 | 50.5 % | 100 % | **non atteint** (manquent : FR-151, FR-157, FR-160, FR-161, FR-167, FR-014, FR-015, FR-016, FR-017, FR-018, FR-019, FR-024, FR-025, FR-026, FR-028, FR-030, FR-083, FR-295, FR-297, FR-032, FR-036, FR-037, FR-004, FR-007, FR-008, FR-010, FR-011, FR-012, FR-031, FR-055, FR-056, FR-057, FR-061, FR-039, FR-041, FR-042, FR-047, FR-048, FR-049, FR-051, FR-053, FR-054, FR-298, FR-172, FR-177, FR-183, FR-185, FR-188, FR-189, FR-190, FR-192, FR-193, FR-194, FR-195, FR-197, FR-198, FR-199, FR-200, FR-204, FR-205, FR-207, FR-211, FR-214, FR-216, FR-285, FR-063, FR-072, FR-075, FR-076, FR-077, FR-078, FR-080, FR-087, FR-089, FR-090, FR-091, FR-093, FR-094, FR-095, FR-096, FR-101, FR-103, FR-107, FR-108, FR-109, FR-110, FR-112, FR-113, FR-118, FR-119, FR-120, FR-282, FR-269, FR-270, FR-271, FR-274, FR-276, FR-278, FR-121, FR-122, FR-123, FR-125, FR-126, FR-129, FR-131, FR-134, FR-135, FR-136, FR-138, FR-139, FR-140, FR-141, FR-142, FR-143, FR-145, FR-146, FR-241, FR-242, FR-243, FR-245, FR-246, FR-247, FR-248, FR-250, FR-251, FR-252, FR-253, FR-254, FR-255, FR-257, FR-258, FR-259, FR-260, FR-261, FR-262, FR-263, FR-265, FR-288, FR-289, FR-290, FR-291, FR-292, FR-218, FR-219, FR-228, FR-237, FR-238) |

## 12. Annexe — Points de vérification

_Vérification de forme non bloquante (catalogue `lib/rules.mjs`). Elle ne remplace pas le contrôle formel._

| Élément | Règle | Avertissement |
|---|---|---|
| GOAL-003 | S01 | objectif produit sans KPI ou sans cible |
| GOAL-004 | S01 | objectif produit sans KPI ou sans cible |
| FR-147 | L03 | « et » : l'énoncé contient peut-être plusieurs exigences, vérifier s'il faut le scinder |
| FR-147 | S85 | motif « event » déclaré, mais l'énoncé ne porte pas « Quand » : l'un des deux est faux |
| FR-147 | S84 | exigence tirée de SRC-001, que la personne interrogée n'a jamais relue (`feedback`) : ce qui a été compris n'a pas été vérifié auprès d'elle |
| FR-148 | L01 | terme non mesurable « le cas échéant » : remplacer par un comportement observable ou une valeur cible |
| FR-148 | L03 | « ou » : l'énoncé contient peut-être plusieurs exigences, vérifier s'il faut le scinder |
| FR-148 | S85 | motif « event » déclaré, mais l'énoncé ne porte pas « Quand » : l'un des deux est faux |
| FR-149 | L03 | « ou » : l'énoncé contient peut-être plusieurs exigences, vérifier s'il faut le scinder |
| FR-149 | S85 | motif « event » déclaré, mais l'énoncé ne porte pas « Quand » : l'un des deux est faux |
| FR-150 | L03 | « ou » : l'énoncé contient peut-être plusieurs exigences, vérifier s'il faut le scinder |
| FR-151 | S07 | exigence Must sans scénario d'erreur |
| FR-151 | S84 | exigence tirée de SRC-001, que la personne interrogée n'a jamais relue (`feedback`) : ce qui a été compris n'a pas été vérifié auprès d'elle |
| FR-152 | L05 | « aucune » : une généralisation cache souvent des exceptions, vérifier les cas où ce n'est pas vrai |
| FR-152 | S85 | motif « event » déclaré, mais l'énoncé ne porte pas « Quand » : l'un des deux est faux |
| FR-153 | L03 | « et » : l'énoncé contient peut-être plusieurs exigences, vérifier s'il faut le scinder |
| FR-153 | L07 | « API » décrit l'implémentation : reformuler en comportement observable (le choix relève de la conception) |
| FR-153 | S85 | motif « event » déclaré, mais l'énoncé ne porte pas « Quand » : l'un des deux est faux |
| FR-154 | L03 | « ou » : l'énoncé contient peut-être plusieurs exigences, vérifier s'il faut le scinder |
| FR-155 | L03 | « et » : l'énoncé contient peut-être plusieurs exigences, vérifier s'il faut le scinder |
| FR-155 | L05 | « toutes » : une généralisation cache souvent des exceptions, vérifier les cas où ce n'est pas vrai |
| FR-156 | L03 | « ou » : l'énoncé contient peut-être plusieurs exigences, vérifier s'il faut le scinder |
| FR-156 | L07 | « API » décrit l'implémentation : reformuler en comportement observable (le choix relève de la conception) |
| FR-157 | L03 | « et » : l'énoncé contient peut-être plusieurs exigences, vérifier s'il faut le scinder |
| FR-157 | S07 | exigence Must sans scénario d'erreur |
| FR-157 | S84 | exigence tirée de SRC-001, que la personne interrogée n'a jamais relue (`feedback`) : ce qui a été compris n'a pas été vérifié auprès d'elle |
| FR-158 | L03 | « et » : l'énoncé contient peut-être plusieurs exigences, vérifier s'il faut le scinder |
| FR-158 | L07 | « API » décrit l'implémentation : reformuler en comportement observable (le choix relève de la conception) |
| FR-159 | L03 | « et » : l'énoncé contient peut-être plusieurs exigences, vérifier s'il faut le scinder |
| FR-159 | S85 | motif « event » déclaré, mais l'énoncé ne porte pas « Quand » : l'un des deux est faux |
| FR-160 | L03 | « et » : l'énoncé contient peut-être plusieurs exigences, vérifier s'il faut le scinder |
| FR-160 | S85 | motif « event » déclaré, mais l'énoncé ne porte pas « Quand » : l'un des deux est faux |
| FR-160 | S07 | exigence Must sans scénario d'erreur |
| FR-161 | L03 | « ou » : l'énoncé contient peut-être plusieurs exigences, vérifier s'il faut le scinder |
| FR-161 | S85 | motif « event » déclaré, mais l'énoncé ne porte pas « Quand » : l'un des deux est faux |
| FR-161 | S07 | exigence Must sans scénario d'erreur |
| FR-162 | L03 | « ou » : l'énoncé contient peut-être plusieurs exigences, vérifier s'il faut le scinder |
| FR-162 | S84 | exigence tirée de SRC-001, que la personne interrogée n'a jamais relue (`feedback`) : ce qui a été compris n'a pas été vérifié auprès d'elle |
| FR-163 | L03 | « et » : l'énoncé contient peut-être plusieurs exigences, vérifier s'il faut le scinder |
| FR-163 | L05 | « jamais » : une généralisation cache souvent des exceptions, vérifier les cas où ce n'est pas vrai |
| FR-163 | S84 | exigence tirée de SRC-001, que la personne interrogée n'a jamais relue (`feedback`) : ce qui a été compris n'a pas été vérifié auprès d'elle |
| FR-164 | L03 | « ou » : l'énoncé contient peut-être plusieurs exigences, vérifier s'il faut le scinder |
| FR-164 | S85 | motif « event » déclaré, mais l'énoncé ne porte pas « Quand » : l'un des deux est faux |
| FR-165 | L03 | « ou » : l'énoncé contient peut-être plusieurs exigences, vérifier s'il faut le scinder |
| FR-165 | L05 | « aucun » : une généralisation cache souvent des exceptions, vérifier les cas où ce n'est pas vrai |
| FR-166 | L03 | « ou » : l'énoncé contient peut-être plusieurs exigences, vérifier s'il faut le scinder |
| FR-166 | L05 | « jamais » : une généralisation cache souvent des exceptions, vérifier les cas où ce n'est pas vrai |
| FR-166 | S85 | motif « event » déclaré, mais l'énoncé ne porte pas « Quand » : l'un des deux est faux |
| FR-167 | L03 | « ou » : l'énoncé contient peut-être plusieurs exigences, vérifier s'il faut le scinder |
| FR-167 | S85 | motif « event » déclaré, mais l'énoncé ne porte pas « Quand » : l'un des deux est faux |
| FR-167 | S07 | exigence Must sans scénario d'erreur |
| FR-167 | S84 | exigence tirée de SRC-001, que la personne interrogée n'a jamais relue (`feedback`) : ce qui a été compris n'a pas été vérifié auprès d'elle |
| FR-168 | L01 | terme non mesurable « le cas échéant » : remplacer par un comportement observable ou une valeur cible |
| FR-168 | L03 | « ou » : l'énoncé contient peut-être plusieurs exigences, vérifier s'il faut le scinder |
| FR-168 | L07 | « API » décrit l'implémentation : reformuler en comportement observable (le choix relève de la conception) |
| FR-168 | S85 | motif « event » déclaré, mais l'énoncé ne porte pas « Quand » : l'un des deux est faux |
| FR-169 | L03 | « et » : l'énoncé contient peut-être plusieurs exigences, vérifier s'il faut le scinder |
| FR-169 | S85 | motif « event » déclaré, mais l'énoncé ne porte pas « Quand » : l'un des deux est faux |
| FR-169 | S84 | exigence tirée de SRC-001, que la personne interrogée n'a jamais relue (`feedback`) : ce qui a été compris n'a pas été vérifié auprès d'elle |
| FR-170 | L03 | « et » : l'énoncé contient peut-être plusieurs exigences, vérifier s'il faut le scinder |
| FR-171 | L05 | « toutes » : une généralisation cache souvent des exceptions, vérifier les cas où ce n'est pas vrai |
| FR-171 | L07 | « JSON » décrit l'implémentation : reformuler en comportement observable (le choix relève de la conception) |
| FR-171 | S85 | motif « event » déclaré, mais l'énoncé ne porte pas « Quand » : l'un des deux est faux |
| FR-014 | L03 | « ou » : l'énoncé contient peut-être plusieurs exigences, vérifier s'il faut le scinder |
| FR-014 | S07 | exigence Must sans scénario d'erreur |
| FR-014 | S84 | exigence tirée de SRC-001, que la personne interrogée n'a jamais relue (`feedback`) : ce qui a été compris n'a pas été vérifié auprès d'elle |
| FR-015 | S07 | exigence Must sans scénario d'erreur |
| FR-015 | S84 | exigence tirée de SRC-001, que la personne interrogée n'a jamais relue (`feedback`) : ce qui a été compris n'a pas été vérifié auprès d'elle |
| FR-016 | L03 | « et » : l'énoncé contient peut-être plusieurs exigences, vérifier s'il faut le scinder |
| FR-016 | S07 | exigence Must sans scénario d'erreur |
| FR-016 | S84 | exigence tirée de SRC-001, que la personne interrogée n'a jamais relue (`feedback`) : ce qui a été compris n'a pas été vérifié auprès d'elle |
| FR-017 | L03 | « et » : l'énoncé contient peut-être plusieurs exigences, vérifier s'il faut le scinder |
| FR-017 | S07 | exigence Must sans scénario d'erreur |
| FR-017 | S84 | exigence tirée de SRC-001, que la personne interrogée n'a jamais relue (`feedback`) : ce qui a été compris n'a pas été vérifié auprès d'elle |
| FR-018 | L03 | « et » : l'énoncé contient peut-être plusieurs exigences, vérifier s'il faut le scinder |
| FR-018 | S07 | exigence Must sans scénario d'erreur |
| FR-018 | S84 | exigence tirée de SRC-001, que la personne interrogée n'a jamais relue (`feedback`) : ce qui a été compris n'a pas été vérifié auprès d'elle |
| FR-019 | S85 | motif « event » déclaré, mais l'énoncé ne porte pas « Quand » : l'un des deux est faux |
| FR-019 | S07 | exigence Must sans scénario d'erreur |
| FR-019 | S84 | exigence tirée de SRC-001, que la personne interrogée n'a jamais relue (`feedback`) : ce qui a été compris n'a pas été vérifié auprès d'elle |
| FR-020 | L03 | « et » : l'énoncé contient peut-être plusieurs exigences, vérifier s'il faut le scinder |
| FR-020 | S84 | exigence tirée de SRC-001, que la personne interrogée n'a jamais relue (`feedback`) : ce qui a été compris n'a pas été vérifié auprès d'elle |
| FR-021 | L03 | « ou » : l'énoncé contient peut-être plusieurs exigences, vérifier s'il faut le scinder |
| FR-022 | L03 | « ou » : l'énoncé contient peut-être plusieurs exigences, vérifier s'il faut le scinder |
| FR-022 | S84 | exigence tirée de SRC-001, que la personne interrogée n'a jamais relue (`feedback`) : ce qui a été compris n'a pas été vérifié auprès d'elle |
| FR-023 | L03 | « ou » : l'énoncé contient peut-être plusieurs exigences, vérifier s'il faut le scinder |
| FR-023 | S84 | exigence tirée de SRC-001, que la personne interrogée n'a jamais relue (`feedback`) : ce qui a été compris n'a pas été vérifié auprès d'elle |
| FR-024 | L03 | « et » : l'énoncé contient peut-être plusieurs exigences, vérifier s'il faut le scinder |
| FR-024 | L07 | « page » décrit l'implémentation : reformuler en comportement observable (le choix relève de la conception) |
| FR-024 | S85 | motif « event » déclaré, mais l'énoncé ne porte pas « Quand » : l'un des deux est faux |
| FR-024 | S07 | exigence Must sans scénario d'erreur |
| FR-025 | L03 | « et » : l'énoncé contient peut-être plusieurs exigences, vérifier s'il faut le scinder |
| FR-025 | S07 | exigence Must sans scénario d'erreur |
| FR-026 | S85 | motif « event » déclaré, mais l'énoncé ne porte pas « Quand » : l'un des deux est faux |
| FR-026 | S07 | exigence Must sans scénario d'erreur |
| FR-026 | S84 | exigence tirée de SRC-001, que la personne interrogée n'a jamais relue (`feedback`) : ce qui a été compris n'a pas été vérifié auprès d'elle |
| FR-027 | L03 | « ou » : l'énoncé contient peut-être plusieurs exigences, vérifier s'il faut le scinder |
| FR-027 | S84 | exigence tirée de SRC-001, que la personne interrogée n'a jamais relue (`feedback`) : ce qui a été compris n'a pas été vérifié auprès d'elle |
| FR-028 | L03 | « et » : l'énoncé contient peut-être plusieurs exigences, vérifier s'il faut le scinder |
| FR-028 | S07 | exigence Must sans scénario d'erreur |
| FR-028 | S84 | exigence tirée de SRC-001, que la personne interrogée n'a jamais relue (`feedback`) : ce qui a été compris n'a pas été vérifié auprès d'elle |
| FR-029 | L03 | « et » : l'énoncé contient peut-être plusieurs exigences, vérifier s'il faut le scinder |
| FR-029 | L05 | « aucun » : une généralisation cache souvent des exceptions, vérifier les cas où ce n'est pas vrai |
| FR-029 | S84 | exigence tirée de SRC-001, que la personne interrogée n'a jamais relue (`feedback`) : ce qui a été compris n'a pas été vérifié auprès d'elle |
| FR-030 | L03 | « et » : l'énoncé contient peut-être plusieurs exigences, vérifier s'il faut le scinder |
| FR-030 | S07 | exigence Must sans scénario d'erreur |
| FR-030 | S84 | exigence tirée de SRC-001, que la personne interrogée n'a jamais relue (`feedback`) : ce qui a été compris n'a pas été vérifié auprès d'elle |
| FR-081 | L03 | « ou » : l'énoncé contient peut-être plusieurs exigences, vérifier s'il faut le scinder |
| FR-081 | S84 | exigence tirée de SRC-001, que la personne interrogée n'a jamais relue (`feedback`) : ce qui a été compris n'a pas été vérifié auprès d'elle |
| FR-082 | L03 | « et » : l'énoncé contient peut-être plusieurs exigences, vérifier s'il faut le scinder |
| FR-082 | S84 | exigence tirée de SRC-001, que la personne interrogée n'a jamais relue (`feedback`) : ce qui a été compris n'a pas été vérifié auprès d'elle |
| FR-083 | L03 | « ou » : l'énoncé contient peut-être plusieurs exigences, vérifier s'il faut le scinder |
| FR-083 | L05 | « toutes » : une généralisation cache souvent des exceptions, vérifier les cas où ce n'est pas vrai |
| FR-083 | S07 | exigence Must sans scénario d'erreur |
| FR-084 | L03 | « et » : l'énoncé contient peut-être plusieurs exigences, vérifier s'il faut le scinder |
| FR-085 | L03 | « et » : l'énoncé contient peut-être plusieurs exigences, vérifier s'il faut le scinder |
| FR-086 | L03 | « ou » : l'énoncé contient peut-être plusieurs exigences, vérifier s'il faut le scinder |
| FR-281 | L03 | « et » : l'énoncé contient peut-être plusieurs exigences, vérifier s'il faut le scinder |
| FR-295 | L03 | « et » : l'énoncé contient peut-être plusieurs exigences, vérifier s'il faut le scinder |
| FR-295 | S07 | exigence Must sans scénario d'erreur |
| FR-297 | S07 | exigence Must sans scénario d'erreur |
| FR-032 | L03 | « ou » : l'énoncé contient peut-être plusieurs exigences, vérifier s'il faut le scinder |
| FR-032 | S07 | exigence Must sans scénario d'erreur |
| FR-033 | S84 | exigence tirée de SRC-001, que la personne interrogée n'a jamais relue (`feedback`) : ce qui a été compris n'a pas été vérifié auprès d'elle |
| FR-034 | L03 | « ou » : l'énoncé contient peut-être plusieurs exigences, vérifier s'il faut le scinder |
| FR-036 | L03 | « et » : l'énoncé contient peut-être plusieurs exigences, vérifier s'il faut le scinder |
| FR-036 | L05 | « aucune » : une généralisation cache souvent des exceptions, vérifier les cas où ce n'est pas vrai |
| FR-036 | S07 | exigence Must sans scénario d'erreur |
| FR-037 | L03 | « et » : l'énoncé contient peut-être plusieurs exigences, vérifier s'il faut le scinder |
| FR-037 | S07 | exigence Must sans scénario d'erreur |
| FR-037 | S84 | exigence tirée de SRC-001, que la personne interrogée n'a jamais relue (`feedback`) : ce qui a été compris n'a pas été vérifié auprès d'elle |
| FR-001 | L03 | « ou » : l'énoncé contient peut-être plusieurs exigences, vérifier s'il faut le scinder |
| FR-001 | S85 | motif « event » déclaré, mais l'énoncé ne porte pas « Quand » : l'un des deux est faux |
| FR-001 | S84 | exigence tirée de SRC-001, que la personne interrogée n'a jamais relue (`feedback`) : ce qui a été compris n'a pas été vérifié auprès d'elle |
| FR-002 | L03 | « et » : l'énoncé contient peut-être plusieurs exigences, vérifier s'il faut le scinder |
| FR-002 | S85 | motif « event » déclaré, mais l'énoncé ne porte pas « Quand » : l'un des deux est faux |
| FR-002 | S84 | exigence tirée de SRC-001, que la personne interrogée n'a jamais relue (`feedback`) : ce qui a été compris n'a pas été vérifié auprès d'elle |
| FR-003 | S85 | motif « event » déclaré, mais l'énoncé ne porte pas « Quand » : l'un des deux est faux |
| FR-003 | S84 | exigence tirée de SRC-001, que la personne interrogée n'a jamais relue (`feedback`) : ce qui a été compris n'a pas été vérifié auprès d'elle |
| FR-004 | L03 | « et » : l'énoncé contient peut-être plusieurs exigences, vérifier s'il faut le scinder |
| FR-004 | L07 | « page » décrit l'implémentation : reformuler en comportement observable (le choix relève de la conception) |
| FR-004 | S85 | motif « event » déclaré, mais l'énoncé ne porte pas « Quand » : l'un des deux est faux |
| FR-004 | S04 | exigence validée sans critère d'acceptation |
| FR-004 | S07 | exigence Must sans scénario d'erreur |
| FR-004 | S84 | exigence tirée de SRC-001, que la personne interrogée n'a jamais relue (`feedback`) : ce qui a été compris n'a pas été vérifié auprès d'elle |
| FR-005 | L03 | « et » : l'énoncé contient peut-être plusieurs exigences, vérifier s'il faut le scinder |
| FR-005 | L05 | « aucun » : une généralisation cache souvent des exceptions, vérifier les cas où ce n'est pas vrai |
| FR-006 | L03 | « ou » : l'énoncé contient peut-être plusieurs exigences, vérifier s'il faut le scinder |
| FR-006 | L07 | « page » décrit l'implémentation : reformuler en comportement observable (le choix relève de la conception) |
| FR-006 | S85 | motif « event » déclaré, mais l'énoncé ne porte pas « Quand » : l'un des deux est faux |
| FR-006 | S84 | exigence tirée de SRC-001, que la personne interrogée n'a jamais relue (`feedback`) : ce qui a été compris n'a pas été vérifié auprès d'elle |
| FR-007 | L03 | « et » : l'énoncé contient peut-être plusieurs exigences, vérifier s'il faut le scinder |
| FR-007 | S85 | motif « event » déclaré, mais l'énoncé ne porte pas « Quand » : l'un des deux est faux |
| FR-007 | S04 | exigence validée sans critère d'acceptation |
| FR-007 | S07 | exigence Must sans scénario d'erreur |
| FR-007 | S84 | exigence tirée de SRC-001, que la personne interrogée n'a jamais relue (`feedback`) : ce qui a été compris n'a pas été vérifié auprès d'elle |
| FR-008 | S85 | motif « event » déclaré, mais l'énoncé ne porte pas « Quand » : l'un des deux est faux |
| FR-008 | S04 | exigence validée sans critère d'acceptation |
| FR-008 | S07 | exigence Must sans scénario d'erreur |
| FR-008 | S84 | exigence tirée de SRC-001, que la personne interrogée n'a jamais relue (`feedback`) : ce qui a été compris n'a pas été vérifié auprès d'elle |
| FR-009 | L03 | « et » : l'énoncé contient peut-être plusieurs exigences, vérifier s'il faut le scinder |
| FR-009 | L07 | « page » décrit l'implémentation : reformuler en comportement observable (le choix relève de la conception) |
| FR-009 | S84 | exigence tirée de SRC-001, que la personne interrogée n'a jamais relue (`feedback`) : ce qui a été compris n'a pas été vérifié auprès d'elle |
| FR-010 | L03 | « ou » : l'énoncé contient peut-être plusieurs exigences, vérifier s'il faut le scinder |
| FR-010 | S07 | exigence Must sans scénario d'erreur |
| FR-010 | S84 | exigence tirée de SRC-001, que la personne interrogée n'a jamais relue (`feedback`) : ce qui a été compris n'a pas été vérifié auprès d'elle |
| FR-011 | S85 | motif « event » déclaré, mais l'énoncé ne porte pas « Quand » : l'un des deux est faux |
| FR-011 | S07 | exigence Must sans scénario d'erreur |
| FR-011 | S84 | exigence tirée de SRC-001, que la personne interrogée n'a jamais relue (`feedback`) : ce qui a été compris n'a pas été vérifié auprès d'elle |
| FR-012 | S85 | motif « event » déclaré, mais l'énoncé ne porte pas « Quand » : l'un des deux est faux |
| FR-012 | S07 | exigence Must sans scénario d'erreur |
| FR-013 | L07 | « page » décrit l'implémentation : reformuler en comportement observable (le choix relève de la conception) |
| FR-031 | L03 | « ou » : l'énoncé contient peut-être plusieurs exigences, vérifier s'il faut le scinder |
| FR-031 | S85 | motif « event » déclaré, mais l'énoncé ne porte pas « Quand » : l'un des deux est faux |
| FR-031 | S07 | exigence Must sans scénario d'erreur |
| FR-055 | L03 | « et » : l'énoncé contient peut-être plusieurs exigences, vérifier s'il faut le scinder |
| FR-055 | S07 | exigence Must sans scénario d'erreur |
| FR-055 | S84 | exigence tirée de SRC-001, que la personne interrogée n'a jamais relue (`feedback`) : ce qui a été compris n'a pas été vérifié auprès d'elle |
| FR-056 | L03 | « et » : l'énoncé contient peut-être plusieurs exigences, vérifier s'il faut le scinder |
| FR-056 | S07 | exigence Must sans scénario d'erreur |
| FR-056 | S84 | exigence tirée de SRC-001, que la personne interrogée n'a jamais relue (`feedback`) : ce qui a été compris n'a pas été vérifié auprès d'elle |
| FR-057 | L03 | « ou » : l'énoncé contient peut-être plusieurs exigences, vérifier s'il faut le scinder |
| FR-057 | L05 | « jamais » : une généralisation cache souvent des exceptions, vérifier les cas où ce n'est pas vrai |
| FR-057 | S07 | exigence Must sans scénario d'erreur |
| FR-059 | L03 | « ou » : l'énoncé contient peut-être plusieurs exigences, vérifier s'il faut le scinder |
| FR-059 | S85 | motif « event » déclaré, mais l'énoncé ne porte pas « Quand » : l'un des deux est faux |
| FR-059 | S84 | exigence tirée de SRC-001, que la personne interrogée n'a jamais relue (`feedback`) : ce qui a été compris n'a pas été vérifié auprès d'elle |
| FR-060 | L03 | « et » : l'énoncé contient peut-être plusieurs exigences, vérifier s'il faut le scinder |
| FR-060 | S85 | motif « event » déclaré, mais l'énoncé ne porte pas « Quand » : l'un des deux est faux |
| FR-061 | L03 | « ou » : l'énoncé contient peut-être plusieurs exigences, vérifier s'il faut le scinder |
| FR-061 | S07 | exigence Must sans scénario d'erreur |
| FR-061 | S84 | exigence tirée de SRC-001, que la personne interrogée n'a jamais relue (`feedback`) : ce qui a été compris n'a pas été vérifié auprès d'elle |
| FR-062 | L03 | « et » : l'énoncé contient peut-être plusieurs exigences, vérifier s'il faut le scinder |
| FR-062 | S84 | exigence tirée de SRC-001, que la personne interrogée n'a jamais relue (`feedback`) : ce qui a été compris n'a pas été vérifié auprès d'elle |
| FR-038 | L03 | « et » : l'énoncé contient peut-être plusieurs exigences, vérifier s'il faut le scinder |
| FR-038 | S85 | motif « event » déclaré, mais l'énoncé ne porte pas « Quand » : l'un des deux est faux |
| FR-038 | S84 | exigence tirée de SRC-001, que la personne interrogée n'a jamais relue (`feedback`) : ce qui a été compris n'a pas été vérifié auprès d'elle |
| FR-039 | L03 | « et » : l'énoncé contient peut-être plusieurs exigences, vérifier s'il faut le scinder |
| FR-039 | S85 | motif « event » déclaré, mais l'énoncé ne porte pas « Quand » : l'un des deux est faux |
| FR-039 | S07 | exigence Must sans scénario d'erreur |
| FR-041 | L03 | « et » : l'énoncé contient peut-être plusieurs exigences, vérifier s'il faut le scinder |
| FR-041 | L07 | « page » décrit l'implémentation : reformuler en comportement observable (le choix relève de la conception) |
| FR-041 | S85 | motif « event » déclaré, mais l'énoncé ne porte pas « Quand » : l'un des deux est faux |
| FR-041 | S07 | exigence Must sans scénario d'erreur |
| FR-041 | S84 | exigence tirée de SRC-001, que la personne interrogée n'a jamais relue (`feedback`) : ce qui a été compris n'a pas été vérifié auprès d'elle |
| FR-042 | L03 | « ou » : l'énoncé contient peut-être plusieurs exigences, vérifier s'il faut le scinder |
| FR-042 | S07 | exigence Must sans scénario d'erreur |
| FR-043 | S85 | motif « event » déclaré, mais l'énoncé ne porte pas « Quand » : l'un des deux est faux |
| FR-043 | S84 | exigence tirée de SRC-001, que la personne interrogée n'a jamais relue (`feedback`) : ce qui a été compris n'a pas été vérifié auprès d'elle |
| FR-044 | L03 | « et » : l'énoncé contient peut-être plusieurs exigences, vérifier s'il faut le scinder |
| FR-044 | S84 | exigence tirée de SRC-001, que la personne interrogée n'a jamais relue (`feedback`) : ce qui a été compris n'a pas été vérifié auprès d'elle |
| FR-045 | L03 | « et » : l'énoncé contient peut-être plusieurs exigences, vérifier s'il faut le scinder |
| FR-045 | L05 | « aucun » : une généralisation cache souvent des exceptions, vérifier les cas où ce n'est pas vrai |
| FR-046 | S85 | motif « event » déclaré, mais l'énoncé ne porte pas « Quand » : l'un des deux est faux |
| FR-046 | S84 | exigence tirée de SRC-001, que la personne interrogée n'a jamais relue (`feedback`) : ce qui a été compris n'a pas été vérifié auprès d'elle |
| FR-047 | L03 | « ou » : l'énoncé contient peut-être plusieurs exigences, vérifier s'il faut le scinder |
| FR-047 | L05 | « aucun » : une généralisation cache souvent des exceptions, vérifier les cas où ce n'est pas vrai |
| FR-047 | S07 | exigence Must sans scénario d'erreur |
| FR-048 | L03 | « et » : l'énoncé contient peut-être plusieurs exigences, vérifier s'il faut le scinder |
| FR-048 | L07 | « page » décrit l'implémentation : reformuler en comportement observable (le choix relève de la conception) |
| FR-048 | S07 | exigence Must sans scénario d'erreur |
| FR-048 | S84 | exigence tirée de SRC-001, que la personne interrogée n'a jamais relue (`feedback`) : ce qui a été compris n'a pas été vérifié auprès d'elle |
| FR-049 | L03 | « ou » : l'énoncé contient peut-être plusieurs exigences, vérifier s'il faut le scinder |
| FR-049 | S85 | motif « event » déclaré, mais l'énoncé ne porte pas « Quand » : l'un des deux est faux |
| FR-049 | S07 | exigence Must sans scénario d'erreur |
| FR-050 | L03 | « ou » : l'énoncé contient peut-être plusieurs exigences, vérifier s'il faut le scinder |
| FR-050 | S84 | exigence tirée de SRC-001, que la personne interrogée n'a jamais relue (`feedback`) : ce qui a été compris n'a pas été vérifié auprès d'elle |
| FR-051 | S85 | motif « event » déclaré, mais l'énoncé ne porte pas « Quand » : l'un des deux est faux |
| FR-051 | S07 | exigence Must sans scénario d'erreur |
| FR-051 | S84 | exigence tirée de SRC-001, que la personne interrogée n'a jamais relue (`feedback`) : ce qui a été compris n'a pas été vérifié auprès d'elle |
| FR-052 | L03 | « ou » : l'énoncé contient peut-être plusieurs exigences, vérifier s'il faut le scinder |
| FR-052 | S85 | motif « event » déclaré, mais l'énoncé ne porte pas « Quand » : l'un des deux est faux |
| FR-053 | L03 | « et » : l'énoncé contient peut-être plusieurs exigences, vérifier s'il faut le scinder |
| FR-053 | S07 | exigence Must sans scénario d'erreur |
| FR-053 | S84 | exigence tirée de SRC-001, que la personne interrogée n'a jamais relue (`feedback`) : ce qui a été compris n'a pas été vérifié auprès d'elle |
| FR-054 | S07 | exigence Must sans scénario d'erreur |
| FR-296 | L03 | « et » : l'énoncé contient peut-être plusieurs exigences, vérifier s'il faut le scinder |
| FR-296 | L05 | « toutes » : une généralisation cache souvent des exceptions, vérifier les cas où ce n'est pas vrai |
| FR-296 | S85 | motif « event » déclaré, mais l'énoncé ne porte pas « Quand » : l'un des deux est faux |
| FR-298 | S85 | motif « event » déclaré, mais l'énoncé ne porte pas « Quand » : l'un des deux est faux |
| FR-298 | S07 | exigence Must sans scénario d'erreur |
| FR-299 | L03 | « ou » : l'énoncé contient peut-être plusieurs exigences, vérifier s'il faut le scinder |
| FR-299 | S85 | motif « event » déclaré, mais l'énoncé ne porte pas « Quand » : l'un des deux est faux |
| FR-300 | L03 | « ou » : l'énoncé contient peut-être plusieurs exigences, vérifier s'il faut le scinder |
| FR-301 | L03 | « ou » : l'énoncé contient peut-être plusieurs exigences, vérifier s'il faut le scinder |
| FR-302 | L03 | « ou » : l'énoncé contient peut-être plusieurs exigences, vérifier s'il faut le scinder |
| FR-302 | L05 | « toutes » : une généralisation cache souvent des exceptions, vérifier les cas où ce n'est pas vrai |
| FR-302 | S85 | motif « event » déclaré, mais l'énoncé ne porte pas « Quand » : l'un des deux est faux |
| FR-303 | S85 | motif « event » déclaré, mais l'énoncé ne porte pas « Quand » : l'un des deux est faux |
| FR-172 | L03 | « ou » : l'énoncé contient peut-être plusieurs exigences, vérifier s'il faut le scinder |
| FR-172 | L05 | « aucun » : une généralisation cache souvent des exceptions, vérifier les cas où ce n'est pas vrai |
| FR-172 | S07 | exigence Must sans scénario d'erreur |
| FR-172 | S84 | exigence tirée de SRC-001, que la personne interrogée n'a jamais relue (`feedback`) : ce qui a été compris n'a pas été vérifié auprès d'elle |
| FR-173 | L01 | terme non mesurable « le cas échéant » : remplacer par un comportement observable ou une valeur cible |
| FR-173 | L03 | « ou » : l'énoncé contient peut-être plusieurs exigences, vérifier s'il faut le scinder |
| FR-174 | L03 | « et » : l'énoncé contient peut-être plusieurs exigences, vérifier s'il faut le scinder |
| FR-174 | S84 | exigence tirée de SRC-001, que la personne interrogée n'a jamais relue (`feedback`) : ce qui a été compris n'a pas été vérifié auprès d'elle |
| FR-175 | L03 | « et » : l'énoncé contient peut-être plusieurs exigences, vérifier s'il faut le scinder |
| FR-176 | L03 | « ou » : l'énoncé contient peut-être plusieurs exigences, vérifier s'il faut le scinder |
| FR-177 | L03 | « ou » : l'énoncé contient peut-être plusieurs exigences, vérifier s'il faut le scinder |
| FR-177 | S07 | exigence Must sans scénario d'erreur |
| FR-178 | L03 | « ou » : l'énoncé contient peut-être plusieurs exigences, vérifier s'il faut le scinder |
| FR-179 | L03 | « et » : l'énoncé contient peut-être plusieurs exigences, vérifier s'il faut le scinder |
| FR-180 | L03 | « ou » : l'énoncé contient peut-être plusieurs exigences, vérifier s'il faut le scinder |
| FR-180 | S84 | exigence tirée de SRC-001, que la personne interrogée n'a jamais relue (`feedback`) : ce qui a été compris n'a pas été vérifié auprès d'elle |
| FR-181 | L03 | « et » : l'énoncé contient peut-être plusieurs exigences, vérifier s'il faut le scinder |
| FR-181 | L07 | « fenêtre » décrit l'implémentation : reformuler en comportement observable (le choix relève de la conception) |
| FR-182 | L03 | « et » : l'énoncé contient peut-être plusieurs exigences, vérifier s'il faut le scinder |
| FR-182 | L05 | « aucun » : une généralisation cache souvent des exceptions, vérifier les cas où ce n'est pas vrai |
| FR-182 | S85 | motif « event » déclaré, mais l'énoncé ne porte pas « Quand » : l'un des deux est faux |
| FR-183 | S07 | exigence Must sans scénario d'erreur |
| FR-184 | L03 | « ou » : l'énoncé contient peut-être plusieurs exigences, vérifier s'il faut le scinder |
| FR-184 | L05 | « aucune » : une généralisation cache souvent des exceptions, vérifier les cas où ce n'est pas vrai |
| FR-184 | L07 | « fenêtre » décrit l'implémentation : reformuler en comportement observable (le choix relève de la conception) |
| FR-185 | L03 | « ou » : l'énoncé contient peut-être plusieurs exigences, vérifier s'il faut le scinder |
| FR-185 | L05 | « aucun » : une généralisation cache souvent des exceptions, vérifier les cas où ce n'est pas vrai |
| FR-185 | L07 | « page » décrit l'implémentation : reformuler en comportement observable (le choix relève de la conception) |
| FR-185 | S07 | exigence Must sans scénario d'erreur |
| FR-186 | L03 | « et » : l'énoncé contient peut-être plusieurs exigences, vérifier s'il faut le scinder |
| FR-187 | L03 | « et » : l'énoncé contient peut-être plusieurs exigences, vérifier s'il faut le scinder |
| FR-187 | L05 | « toutes » : une généralisation cache souvent des exceptions, vérifier les cas où ce n'est pas vrai |
| FR-187 | S84 | exigence tirée de SRC-001, que la personne interrogée n'a jamais relue (`feedback`) : ce qui a été compris n'a pas été vérifié auprès d'elle |
| FR-188 | L03 | « et » : l'énoncé contient peut-être plusieurs exigences, vérifier s'il faut le scinder |
| FR-188 | L07 | « fenêtre » décrit l'implémentation : reformuler en comportement observable (le choix relève de la conception) |
| FR-188 | S07 | exigence Must sans scénario d'erreur |
| FR-188 | S84 | exigence tirée de SRC-001, que la personne interrogée n'a jamais relue (`feedback`) : ce qui a été compris n'a pas été vérifié auprès d'elle |
| FR-189 | L03 | « et » : l'énoncé contient peut-être plusieurs exigences, vérifier s'il faut le scinder |
| FR-189 | S07 | exigence Must sans scénario d'erreur |
| FR-189 | S84 | exigence tirée de SRC-001, que la personne interrogée n'a jamais relue (`feedback`) : ce qui a été compris n'a pas été vérifié auprès d'elle |
| FR-190 | L03 | « et » : l'énoncé contient peut-être plusieurs exigences, vérifier s'il faut le scinder |
| FR-190 | S07 | exigence Must sans scénario d'erreur |
| FR-190 | S84 | exigence tirée de SRC-001, que la personne interrogée n'a jamais relue (`feedback`) : ce qui a été compris n'a pas été vérifié auprès d'elle |
| FR-191 | L03 | « et » : l'énoncé contient peut-être plusieurs exigences, vérifier s'il faut le scinder |
| FR-191 | S85 | motif « event » déclaré, mais l'énoncé ne porte pas « Quand » : l'un des deux est faux |
| FR-283 | L03 | « ou » : l'énoncé contient peut-être plusieurs exigences, vérifier s'il faut le scinder |
| FR-284 | L03 | « ou » : l'énoncé contient peut-être plusieurs exigences, vérifier s'il faut le scinder |
| FR-284 | L05 | « aucun » : une généralisation cache souvent des exceptions, vérifier les cas où ce n'est pas vrai |
| FR-192 | L03 | « et » : l'énoncé contient peut-être plusieurs exigences, vérifier s'il faut le scinder |
| FR-192 | L07 | « page » décrit l'implémentation : reformuler en comportement observable (le choix relève de la conception) |
| FR-192 | S07 | exigence Must sans scénario d'erreur |
| FR-193 | L03 | « et » : l'énoncé contient peut-être plusieurs exigences, vérifier s'il faut le scinder |
| FR-193 | L07 | « API » décrit l'implémentation : reformuler en comportement observable (le choix relève de la conception) |
| FR-193 | S85 | motif « event » déclaré, mais l'énoncé ne porte pas « Quand » : l'un des deux est faux |
| FR-193 | S07 | exigence Must sans scénario d'erreur |
| FR-194 | L03 | « et » : l'énoncé contient peut-être plusieurs exigences, vérifier s'il faut le scinder |
| FR-194 | L07 | « page » décrit l'implémentation : reformuler en comportement observable (le choix relève de la conception) |
| FR-194 | S07 | exigence Must sans scénario d'erreur |
| FR-194 | S84 | exigence tirée de SRC-001, que la personne interrogée n'a jamais relue (`feedback`) : ce qui a été compris n'a pas été vérifié auprès d'elle |
| FR-195 | L03 | « et » : l'énoncé contient peut-être plusieurs exigences, vérifier s'il faut le scinder |
| FR-195 | S07 | exigence Must sans scénario d'erreur |
| FR-196 | L03 | « ou » : l'énoncé contient peut-être plusieurs exigences, vérifier s'il faut le scinder |
| FR-196 | L07 | « API » décrit l'implémentation : reformuler en comportement observable (le choix relève de la conception) |
| FR-197 | S07 | exigence Must sans scénario d'erreur |
| FR-198 | L03 | « et » : l'énoncé contient peut-être plusieurs exigences, vérifier s'il faut le scinder |
| FR-198 | S07 | exigence Must sans scénario d'erreur |
| FR-199 | L03 | « et » : l'énoncé contient peut-être plusieurs exigences, vérifier s'il faut le scinder |
| FR-199 | L05 | « jamais » : une généralisation cache souvent des exceptions, vérifier les cas où ce n'est pas vrai |
| FR-199 | S07 | exigence Must sans scénario d'erreur |
| FR-200 | L03 | « et » : l'énoncé contient peut-être plusieurs exigences, vérifier s'il faut le scinder |
| FR-200 | S85 | motif « event » déclaré, mais l'énoncé ne porte pas « Quand » : l'un des deux est faux |
| FR-200 | S07 | exigence Must sans scénario d'erreur |
| FR-200 | S84 | exigence tirée de SRC-001, que la personne interrogée n'a jamais relue (`feedback`) : ce qui a été compris n'a pas été vérifié auprès d'elle |
| FR-201 | L03 | « ou » : l'énoncé contient peut-être plusieurs exigences, vérifier s'il faut le scinder |
| FR-202 | L03 | « et » : l'énoncé contient peut-être plusieurs exigences, vérifier s'il faut le scinder |
| FR-203 | L03 | « ou » : l'énoncé contient peut-être plusieurs exigences, vérifier s'il faut le scinder |
| FR-203 | L07 | « API » décrit l'implémentation : reformuler en comportement observable (le choix relève de la conception) |
| FR-204 | L03 | « et » : l'énoncé contient peut-être plusieurs exigences, vérifier s'il faut le scinder |
| FR-204 | S07 | exigence Must sans scénario d'erreur |
| FR-205 | L03 | « ou » : l'énoncé contient peut-être plusieurs exigences, vérifier s'il faut le scinder |
| FR-205 | S07 | exigence Must sans scénario d'erreur |
| FR-206 | L05 | « aucun » : une généralisation cache souvent des exceptions, vérifier les cas où ce n'est pas vrai |
| FR-207 | L03 | « et » : l'énoncé contient peut-être plusieurs exigences, vérifier s'il faut le scinder |
| FR-207 | S07 | exigence Must sans scénario d'erreur |
| FR-208 | L03 | « ou » : l'énoncé contient peut-être plusieurs exigences, vérifier s'il faut le scinder |
| FR-209 | L03 | « ou » : l'énoncé contient peut-être plusieurs exigences, vérifier s'il faut le scinder |
| FR-209 | S85 | motif « event » déclaré, mais l'énoncé ne porte pas « Quand » : l'un des deux est faux |
| FR-210 | L03 | « et » : l'énoncé contient peut-être plusieurs exigences, vérifier s'il faut le scinder |
| FR-210 | L07 | « page » décrit l'implémentation : reformuler en comportement observable (le choix relève de la conception) |
| FR-211 | L03 | « ainsi que » : l'énoncé contient peut-être plusieurs exigences, vérifier s'il faut le scinder |
| FR-211 | S85 | motif « event » déclaré, mais l'énoncé ne porte pas « Quand » : l'un des deux est faux |
| FR-211 | S07 | exigence Must sans scénario d'erreur |
| FR-212 | L03 | « et » : l'énoncé contient peut-être plusieurs exigences, vérifier s'il faut le scinder |
| FR-212 | L05 | « aucune » : une généralisation cache souvent des exceptions, vérifier les cas où ce n'est pas vrai |
| FR-212 | S84 | exigence tirée de SRC-001, que la personne interrogée n'a jamais relue (`feedback`) : ce qui a été compris n'a pas été vérifié auprès d'elle |
| FR-213 | L03 | « et » : l'énoncé contient peut-être plusieurs exigences, vérifier s'il faut le scinder |
| FR-214 | L03 | « et » : l'énoncé contient peut-être plusieurs exigences, vérifier s'il faut le scinder |
| FR-214 | S85 | motif « event » déclaré, mais l'énoncé ne porte pas « Quand » : l'un des deux est faux |
| FR-214 | S07 | exigence Must sans scénario d'erreur |
| FR-214 | S84 | exigence tirée de SRC-001, que la personne interrogée n'a jamais relue (`feedback`) : ce qui a été compris n'a pas été vérifié auprès d'elle |
| FR-215 | L03 | « ou » : l'énoncé contient peut-être plusieurs exigences, vérifier s'il faut le scinder |
| FR-215 | L05 | « toujours » : une généralisation cache souvent des exceptions, vérifier les cas où ce n'est pas vrai |
| FR-215 | S84 | exigence tirée de SRC-001, que la personne interrogée n'a jamais relue (`feedback`) : ce qui a été compris n'a pas été vérifié auprès d'elle |
| FR-216 | L03 | « ou » : l'énoncé contient peut-être plusieurs exigences, vérifier s'il faut le scinder |
| FR-216 | L07 | « API » décrit l'implémentation : reformuler en comportement observable (le choix relève de la conception) |
| FR-216 | S85 | motif « event » déclaré, mais l'énoncé ne porte pas « Quand » : l'un des deux est faux |
| FR-216 | S07 | exigence Must sans scénario d'erreur |
| FR-285 | L03 | « et » : l'énoncé contient peut-être plusieurs exigences, vérifier s'il faut le scinder |
| FR-285 | L07 | « page » décrit l'implémentation : reformuler en comportement observable (le choix relève de la conception) |
| FR-285 | S85 | motif « event » déclaré, mais l'énoncé ne porte pas « Quand » : l'un des deux est faux |
| FR-285 | S07 | exigence Must sans scénario d'erreur |
| FR-286 | L03 | « ou » : l'énoncé contient peut-être plusieurs exigences, vérifier s'il faut le scinder |
| FR-287 | L03 | « ou » : l'énoncé contient peut-être plusieurs exigences, vérifier s'il faut le scinder |
| FR-287 | S85 | motif « event » déclaré, mais l'énoncé ne porte pas « Quand » : l'un des deux est faux |
| FR-294 | L03 | « ou » : l'énoncé contient peut-être plusieurs exigences, vérifier s'il faut le scinder |
| FR-063 | L03 | « ainsi que » : l'énoncé contient peut-être plusieurs exigences, vérifier s'il faut le scinder |
| FR-063 | L05 | « tous » : une généralisation cache souvent des exceptions, vérifier les cas où ce n'est pas vrai |
| FR-063 | S07 | exigence Must sans scénario d'erreur |
| FR-063 | S84 | exigence tirée de SRC-001, que la personne interrogée n'a jamais relue (`feedback`) : ce qui a été compris n'a pas été vérifié auprès d'elle |
| FR-064 | L03 | « ou » : l'énoncé contient peut-être plusieurs exigences, vérifier s'il faut le scinder |
| FR-065 | L03 | « et » : l'énoncé contient peut-être plusieurs exigences, vérifier s'il faut le scinder |
| FR-065 | S84 | exigence tirée de SRC-001, que la personne interrogée n'a jamais relue (`feedback`) : ce qui a été compris n'a pas été vérifié auprès d'elle |
| FR-066 | L03 | « ou » : l'énoncé contient peut-être plusieurs exigences, vérifier s'il faut le scinder |
| FR-066 | S84 | exigence tirée de SRC-001, que la personne interrogée n'a jamais relue (`feedback`) : ce qui a été compris n'a pas été vérifié auprès d'elle |
| FR-067 | L03 | « ou » : l'énoncé contient peut-être plusieurs exigences, vérifier s'il faut le scinder |
| FR-067 | S85 | motif « event » déclaré, mais l'énoncé ne porte pas « Quand » : l'un des deux est faux |
| FR-068 | S84 | exigence tirée de SRC-001, que la personne interrogée n'a jamais relue (`feedback`) : ce qui a été compris n'a pas été vérifié auprès d'elle |
| FR-069 | L03 | « et » : l'énoncé contient peut-être plusieurs exigences, vérifier s'il faut le scinder |
| FR-069 | S84 | exigence tirée de SRC-001, que la personne interrogée n'a jamais relue (`feedback`) : ce qui a été compris n'a pas été vérifié auprès d'elle |
| FR-070 | L03 | « ou » : l'énoncé contient peut-être plusieurs exigences, vérifier s'il faut le scinder |
| FR-070 | S84 | exigence tirée de SRC-001, que la personne interrogée n'a jamais relue (`feedback`) : ce qui a été compris n'a pas été vérifié auprès d'elle |
| FR-071 | L03 | « et » : l'énoncé contient peut-être plusieurs exigences, vérifier s'il faut le scinder |
| FR-071 | L05 | « toujours » : une généralisation cache souvent des exceptions, vérifier les cas où ce n'est pas vrai |
| FR-072 | L03 | « et » : l'énoncé contient peut-être plusieurs exigences, vérifier s'il faut le scinder |
| FR-072 | S07 | exigence Must sans scénario d'erreur |
| FR-073 | L03 | « et » : l'énoncé contient peut-être plusieurs exigences, vérifier s'il faut le scinder |
| FR-073 | S84 | exigence tirée de SRC-001, que la personne interrogée n'a jamais relue (`feedback`) : ce qui a été compris n'a pas été vérifié auprès d'elle |
| FR-074 | L03 | « ou » : l'énoncé contient peut-être plusieurs exigences, vérifier s'il faut le scinder |
| FR-074 | S85 | motif « event » déclaré, mais l'énoncé ne porte pas « Quand » : l'un des deux est faux |
| FR-075 | L03 | « et » : l'énoncé contient peut-être plusieurs exigences, vérifier s'il faut le scinder |
| FR-075 | S07 | exigence Must sans scénario d'erreur |
| FR-075 | S84 | exigence tirée de SRC-001, que la personne interrogée n'a jamais relue (`feedback`) : ce qui a été compris n'a pas été vérifié auprès d'elle |
| FR-076 | L03 | « ou » : l'énoncé contient peut-être plusieurs exigences, vérifier s'il faut le scinder |
| FR-076 | S07 | exigence Must sans scénario d'erreur |
| FR-076 | S84 | exigence tirée de SRC-001, que la personne interrogée n'a jamais relue (`feedback`) : ce qui a été compris n'a pas été vérifié auprès d'elle |
| FR-077 | L03 | « ou » : l'énoncé contient peut-être plusieurs exigences, vérifier s'il faut le scinder |
| FR-077 | S07 | exigence Must sans scénario d'erreur |
| FR-078 | S07 | exigence Must sans scénario d'erreur |
| FR-078 | S84 | exigence tirée de SRC-001, que la personne interrogée n'a jamais relue (`feedback`) : ce qui a été compris n'a pas été vérifié auprès d'elle |
| FR-079 | L03 | « et » : l'énoncé contient peut-être plusieurs exigences, vérifier s'il faut le scinder |
| FR-079 | S84 | exigence tirée de SRC-001, que la personne interrogée n'a jamais relue (`feedback`) : ce qui a été compris n'a pas été vérifié auprès d'elle |
| FR-080 | L03 | « et » : l'énoncé contient peut-être plusieurs exigences, vérifier s'il faut le scinder |
| FR-080 | S07 | exigence Must sans scénario d'erreur |
| FR-080 | S84 | exigence tirée de SRC-001, que la personne interrogée n'a jamais relue (`feedback`) : ce qui a été compris n'a pas été vérifié auprès d'elle |
| FR-087 | L03 | « et » : l'énoncé contient peut-être plusieurs exigences, vérifier s'il faut le scinder |
| FR-087 | S85 | motif « event » déclaré, mais l'énoncé ne porte pas « Quand » : l'un des deux est faux |
| FR-087 | S07 | exigence Must sans scénario d'erreur |
| FR-088 | L03 | « et » : l'énoncé contient peut-être plusieurs exigences, vérifier s'il faut le scinder |
| FR-088 | L07 | « page » décrit l'implémentation : reformuler en comportement observable (le choix relève de la conception) |
| FR-088 | S84 | exigence tirée de SRC-001, que la personne interrogée n'a jamais relue (`feedback`) : ce qui a été compris n'a pas été vérifié auprès d'elle |
| FR-089 | L05 | « toutes » : une généralisation cache souvent des exceptions, vérifier les cas où ce n'est pas vrai |
| FR-089 | S85 | motif « event » déclaré, mais l'énoncé ne porte pas « Quand » : l'un des deux est faux |
| FR-089 | S07 | exigence Must sans scénario d'erreur |
| FR-090 | S85 | motif « event » déclaré, mais l'énoncé ne porte pas « Quand » : l'un des deux est faux |
| FR-090 | S07 | exigence Must sans scénario d'erreur |
| FR-091 | S85 | motif « event » déclaré, mais l'énoncé ne porte pas « Quand » : l'un des deux est faux |
| FR-091 | S07 | exigence Must sans scénario d'erreur |
| FR-092 | L03 | « et » : l'énoncé contient peut-être plusieurs exigences, vérifier s'il faut le scinder |
| FR-092 | L07 | « page » décrit l'implémentation : reformuler en comportement observable (le choix relève de la conception) |
| FR-092 | S85 | motif « event » déclaré, mais l'énoncé ne porte pas « Quand » : l'un des deux est faux |
| FR-093 | L03 | « et » : l'énoncé contient peut-être plusieurs exigences, vérifier s'il faut le scinder |
| FR-093 | L05 | « tous » : une généralisation cache souvent des exceptions, vérifier les cas où ce n'est pas vrai |
| FR-093 | S07 | exigence Must sans scénario d'erreur |
| FR-094 | L03 | « et » : l'énoncé contient peut-être plusieurs exigences, vérifier s'il faut le scinder |
| FR-094 | S85 | motif « event » déclaré, mais l'énoncé ne porte pas « Quand » : l'un des deux est faux |
| FR-094 | S07 | exigence Must sans scénario d'erreur |
| FR-094 | S84 | exigence tirée de SRC-001, que la personne interrogée n'a jamais relue (`feedback`) : ce qui a été compris n'a pas été vérifié auprès d'elle |
| FR-095 | L03 | « et » : l'énoncé contient peut-être plusieurs exigences, vérifier s'il faut le scinder |
| FR-095 | S07 | exigence Must sans scénario d'erreur |
| FR-095 | S84 | exigence tirée de SRC-001, que la personne interrogée n'a jamais relue (`feedback`) : ce qui a été compris n'a pas été vérifié auprès d'elle |
| FR-096 | L01 | terme non mesurable « le cas échéant » : remplacer par un comportement observable ou une valeur cible |
| FR-096 | L03 | « et » : l'énoncé contient peut-être plusieurs exigences, vérifier s'il faut le scinder |
| FR-096 | S07 | exigence Must sans scénario d'erreur |
| FR-097 | L03 | « et » : l'énoncé contient peut-être plusieurs exigences, vérifier s'il faut le scinder |
| FR-098 | L03 | « et » : l'énoncé contient peut-être plusieurs exigences, vérifier s'il faut le scinder |
| FR-099 | L03 | « et » : l'énoncé contient peut-être plusieurs exigences, vérifier s'il faut le scinder |
| FR-099 | L05 | « tous » : une généralisation cache souvent des exceptions, vérifier les cas où ce n'est pas vrai |
| FR-099 | S84 | exigence tirée de SRC-001, que la personne interrogée n'a jamais relue (`feedback`) : ce qui a été compris n'a pas été vérifié auprès d'elle |
| FR-100 | L03 | « et » : l'énoncé contient peut-être plusieurs exigences, vérifier s'il faut le scinder |
| FR-101 | S07 | exigence Must sans scénario d'erreur |
| FR-103 | L03 | « et » : l'énoncé contient peut-être plusieurs exigences, vérifier s'il faut le scinder |
| FR-103 | L05 | « aucune » : une généralisation cache souvent des exceptions, vérifier les cas où ce n'est pas vrai |
| FR-103 | S07 | exigence Must sans scénario d'erreur |
| FR-105 | L03 | « ou » : l'énoncé contient peut-être plusieurs exigences, vérifier s'il faut le scinder |
| FR-106 | L03 | « et » : l'énoncé contient peut-être plusieurs exigences, vérifier s'il faut le scinder |
| FR-107 | L03 | « ou » : l'énoncé contient peut-être plusieurs exigences, vérifier s'il faut le scinder |
| FR-107 | S07 | exigence Must sans scénario d'erreur |
| FR-107 | S84 | exigence tirée de SRC-001, que la personne interrogée n'a jamais relue (`feedback`) : ce qui a été compris n'a pas été vérifié auprès d'elle |
| FR-108 | S07 | exigence Must sans scénario d'erreur |
| FR-109 | S07 | exigence Must sans scénario d'erreur |
| FR-109 | S84 | exigence tirée de SRC-001, que la personne interrogée n'a jamais relue (`feedback`) : ce qui a été compris n'a pas été vérifié auprès d'elle |
| FR-110 | L03 | « et » : l'énoncé contient peut-être plusieurs exigences, vérifier s'il faut le scinder |
| FR-110 | S07 | exigence Must sans scénario d'erreur |
| FR-111 | L03 | « ou » : l'énoncé contient peut-être plusieurs exigences, vérifier s'il faut le scinder |
| FR-111 | S85 | motif « event » déclaré, mais l'énoncé ne porte pas « Quand » : l'un des deux est faux |
| FR-112 | L03 | « et » : l'énoncé contient peut-être plusieurs exigences, vérifier s'il faut le scinder |
| FR-112 | S07 | exigence Must sans scénario d'erreur |
| FR-112 | S84 | exigence tirée de SRC-001, que la personne interrogée n'a jamais relue (`feedback`) : ce qui a été compris n'a pas été vérifié auprès d'elle |
| FR-113 | L03 | « ou » : l'énoncé contient peut-être plusieurs exigences, vérifier s'il faut le scinder |
| FR-113 | S85 | motif « event » déclaré, mais l'énoncé ne porte pas « Quand » : l'un des deux est faux |
| FR-113 | S07 | exigence Must sans scénario d'erreur |
| FR-113 | S84 | exigence tirée de SRC-001, que la personne interrogée n'a jamais relue (`feedback`) : ce qui a été compris n'a pas été vérifié auprès d'elle |
| FR-114 | L03 | « et » : l'énoncé contient peut-être plusieurs exigences, vérifier s'il faut le scinder |
| FR-114 | L07 | « page » décrit l'implémentation : reformuler en comportement observable (le choix relève de la conception) |
| FR-115 | L05 | « aucune » : une généralisation cache souvent des exceptions, vérifier les cas où ce n'est pas vrai |
| FR-116 | S84 | exigence tirée de SRC-001, que la personne interrogée n'a jamais relue (`feedback`) : ce qui a été compris n'a pas été vérifié auprès d'elle |
| FR-117 | L03 | « ou » : l'énoncé contient peut-être plusieurs exigences, vérifier s'il faut le scinder |
| FR-117 | S84 | exigence tirée de SRC-001, que la personne interrogée n'a jamais relue (`feedback`) : ce qui a été compris n'a pas été vérifié auprès d'elle |
| FR-118 | L03 | « et » : l'énoncé contient peut-être plusieurs exigences, vérifier s'il faut le scinder |
| FR-118 | S07 | exigence Must sans scénario d'erreur |
| FR-119 | L03 | « et » : l'énoncé contient peut-être plusieurs exigences, vérifier s'il faut le scinder |
| FR-119 | S07 | exigence Must sans scénario d'erreur |
| FR-120 | L03 | « et » : l'énoncé contient peut-être plusieurs exigences, vérifier s'il faut le scinder |
| FR-120 | S07 | exigence Must sans scénario d'erreur |
| FR-120 | S84 | exigence tirée de SRC-001, que la personne interrogée n'a jamais relue (`feedback`) : ce qui a été compris n'a pas été vérifié auprès d'elle |
| FR-282 | L03 | « et » : l'énoncé contient peut-être plusieurs exigences, vérifier s'il faut le scinder |
| FR-282 | L07 | « page » décrit l'implémentation : reformuler en comportement observable (le choix relève de la conception) |
| FR-282 | S85 | motif « event » déclaré, mais l'énoncé ne porte pas « Quand » : l'un des deux est faux |
| FR-282 | S07 | exigence Must sans scénario d'erreur |
| FR-267 | L01 | terme non mesurable « le cas échéant » : remplacer par un comportement observable ou une valeur cible |
| FR-267 | L03 | « ou » : l'énoncé contient peut-être plusieurs exigences, vérifier s'il faut le scinder |
| FR-268 | L07 | « page » décrit l'implémentation : reformuler en comportement observable (le choix relève de la conception) |
| FR-269 | L07 | « page » décrit l'implémentation : reformuler en comportement observable (le choix relève de la conception) |
| FR-269 | S07 | exigence Must sans scénario d'erreur |
| FR-269 | S84 | exigence tirée de SRC-001, que la personne interrogée n'a jamais relue (`feedback`) : ce qui a été compris n'a pas été vérifié auprès d'elle |
| FR-270 | L03 | « et » : l'énoncé contient peut-être plusieurs exigences, vérifier s'il faut le scinder |
| FR-270 | S85 | motif « event » déclaré, mais l'énoncé ne porte pas « Quand » : l'un des deux est faux |
| FR-270 | S07 | exigence Must sans scénario d'erreur |
| FR-271 | S07 | exigence Must sans scénario d'erreur |
| FR-272 | L03 | « et » : l'énoncé contient peut-être plusieurs exigences, vérifier s'il faut le scinder |
| FR-273 | L03 | « et » : l'énoncé contient peut-être plusieurs exigences, vérifier s'il faut le scinder |
| FR-274 | L03 | « et » : l'énoncé contient peut-être plusieurs exigences, vérifier s'il faut le scinder |
| FR-274 | S85 | motif « event » déclaré, mais l'énoncé ne porte pas « Quand » : l'un des deux est faux |
| FR-274 | S07 | exigence Must sans scénario d'erreur |
| FR-275 | S85 | motif « event » déclaré, mais l'énoncé ne porte pas « Quand » : l'un des deux est faux |
| FR-276 | L03 | « et » : l'énoncé contient peut-être plusieurs exigences, vérifier s'il faut le scinder |
| FR-276 | S85 | motif « event » déclaré, mais l'énoncé ne porte pas « Quand » : l'un des deux est faux |
| FR-276 | S07 | exigence Must sans scénario d'erreur |
| FR-277 | L05 | « aucune » : une généralisation cache souvent des exceptions, vérifier les cas où ce n'est pas vrai |
| FR-278 | S07 | exigence Must sans scénario d'erreur |
| FR-279 | L03 | « ou » : l'énoncé contient peut-être plusieurs exigences, vérifier s'il faut le scinder |
| FR-280 | L03 | « et » : l'énoncé contient peut-être plusieurs exigences, vérifier s'il faut le scinder |
| FR-293 | L03 | « ou » : l'énoncé contient peut-être plusieurs exigences, vérifier s'il faut le scinder |
| FR-121 | L03 | « et » : l'énoncé contient peut-être plusieurs exigences, vérifier s'il faut le scinder |
| FR-121 | L07 | « page » décrit l'implémentation : reformuler en comportement observable (le choix relève de la conception) |
| FR-121 | S85 | motif « event » déclaré, mais l'énoncé ne porte pas « Quand » : l'un des deux est faux |
| FR-121 | S07 | exigence Must sans scénario d'erreur |
| FR-121 | S84 | exigence tirée de SRC-001, que la personne interrogée n'a jamais relue (`feedback`) : ce qui a été compris n'a pas été vérifié auprès d'elle |
| FR-122 | L03 | « et » : l'énoncé contient peut-être plusieurs exigences, vérifier s'il faut le scinder |
| FR-122 | L07 | « bouton » décrit l'implémentation : reformuler en comportement observable (le choix relève de la conception) |
| FR-122 | S85 | motif « event » déclaré, mais l'énoncé ne porte pas « Quand » : l'un des deux est faux |
| FR-122 | S07 | exigence Must sans scénario d'erreur |
| FR-123 | S85 | motif « event » déclaré, mais l'énoncé ne porte pas « Quand » : l'un des deux est faux |
| FR-123 | S07 | exigence Must sans scénario d'erreur |
| FR-124 | S85 | motif « event » déclaré, mais l'énoncé ne porte pas « Quand » : l'un des deux est faux |
| FR-125 | L03 | « et » : l'énoncé contient peut-être plusieurs exigences, vérifier s'il faut le scinder |
| FR-125 | L05 | « quel que soit » : une généralisation cache souvent des exceptions, vérifier les cas où ce n'est pas vrai |
| FR-125 | L07 | « page » décrit l'implémentation : reformuler en comportement observable (le choix relève de la conception) |
| FR-125 | S07 | exigence Must sans scénario d'erreur |
| FR-125 | S84 | exigence tirée de SRC-001, que la personne interrogée n'a jamais relue (`feedback`) : ce qui a été compris n'a pas été vérifié auprès d'elle |
| FR-126 | L03 | « et » : l'énoncé contient peut-être plusieurs exigences, vérifier s'il faut le scinder |
| FR-126 | L07 | « page » décrit l'implémentation : reformuler en comportement observable (le choix relève de la conception) |
| FR-126 | S85 | motif « event » déclaré, mais l'énoncé ne porte pas « Quand » : l'un des deux est faux |
| FR-126 | S07 | exigence Must sans scénario d'erreur |
| FR-126 | S84 | exigence tirée de SRC-001, que la personne interrogée n'a jamais relue (`feedback`) : ce qui a été compris n'a pas été vérifié auprès d'elle |
| FR-127 | L03 | « ou » : l'énoncé contient peut-être plusieurs exigences, vérifier s'il faut le scinder |
| FR-127 | L05 | « aucune » : une généralisation cache souvent des exceptions, vérifier les cas où ce n'est pas vrai |
| FR-128 | L03 | « ou » : l'énoncé contient peut-être plusieurs exigences, vérifier s'il faut le scinder |
| FR-128 | L07 | « API » décrit l'implémentation : reformuler en comportement observable (le choix relève de la conception) |
| FR-129 | L03 | « et » : l'énoncé contient peut-être plusieurs exigences, vérifier s'il faut le scinder |
| FR-129 | L05 | « aucune » : une généralisation cache souvent des exceptions, vérifier les cas où ce n'est pas vrai |
| FR-129 | S04 | exigence validée sans critère d'acceptation |
| FR-129 | S07 | exigence Must sans scénario d'erreur |
| FR-131 | S07 | exigence Must sans scénario d'erreur |
| FR-132 | L03 | « ou » : l'énoncé contient peut-être plusieurs exigences, vérifier s'il faut le scinder |
| FR-132 | L05 | « aucune » : une généralisation cache souvent des exceptions, vérifier les cas où ce n'est pas vrai |
| FR-133 | L03 | « et » : l'énoncé contient peut-être plusieurs exigences, vérifier s'il faut le scinder |
| FR-134 | L03 | « ou » : l'énoncé contient peut-être plusieurs exigences, vérifier s'il faut le scinder |
| FR-134 | S07 | exigence Must sans scénario d'erreur |
| FR-135 | L03 | « et » : l'énoncé contient peut-être plusieurs exigences, vérifier s'il faut le scinder |
| FR-135 | S85 | motif « event » déclaré, mais l'énoncé ne porte pas « Quand » : l'un des deux est faux |
| FR-135 | S07 | exigence Must sans scénario d'erreur |
| FR-136 | S85 | motif « event » déclaré, mais l'énoncé ne porte pas « Quand » : l'un des deux est faux |
| FR-136 | S07 | exigence Must sans scénario d'erreur |
| FR-137 | L05 | « jamais » : une généralisation cache souvent des exceptions, vérifier les cas où ce n'est pas vrai |
| FR-138 | L05 | « aucune » : une généralisation cache souvent des exceptions, vérifier les cas où ce n'est pas vrai |
| FR-138 | S04 | exigence validée sans critère d'acceptation |
| FR-138 | S07 | exigence Must sans scénario d'erreur |
| FR-138 | S84 | exigence tirée de SRC-001, que la personne interrogée n'a jamais relue (`feedback`) : ce qui a été compris n'a pas été vérifié auprès d'elle |
| FR-139 | L03 | « et » : l'énoncé contient peut-être plusieurs exigences, vérifier s'il faut le scinder |
| FR-139 | S85 | motif « event » déclaré, mais l'énoncé ne porte pas « Quand » : l'un des deux est faux |
| FR-139 | S07 | exigence Must sans scénario d'erreur |
| FR-140 | L03 | « ou » : l'énoncé contient peut-être plusieurs exigences, vérifier s'il faut le scinder |
| FR-140 | S07 | exigence Must sans scénario d'erreur |
| FR-141 | L03 | « et » : l'énoncé contient peut-être plusieurs exigences, vérifier s'il faut le scinder |
| FR-141 | L07 | « API » décrit l'implémentation : reformuler en comportement observable (le choix relève de la conception) |
| FR-141 | S07 | exigence Must sans scénario d'erreur |
| FR-142 | L03 | « ou » : l'énoncé contient peut-être plusieurs exigences, vérifier s'il faut le scinder |
| FR-142 | L07 | « page » décrit l'implémentation : reformuler en comportement observable (le choix relève de la conception) |
| FR-142 | S07 | exigence Must sans scénario d'erreur |
| FR-142 | S84 | exigence tirée de SRC-001, que la personne interrogée n'a jamais relue (`feedback`) : ce qui a été compris n'a pas été vérifié auprès d'elle |
| FR-143 | L03 | « ou » : l'énoncé contient peut-être plusieurs exigences, vérifier s'il faut le scinder |
| FR-143 | S85 | motif « event » déclaré, mais l'énoncé ne porte pas « Quand » : l'un des deux est faux |
| FR-143 | S07 | exigence Must sans scénario d'erreur |
| FR-143 | S84 | exigence tirée de SRC-001, que la personne interrogée n'a jamais relue (`feedback`) : ce qui a été compris n'a pas été vérifié auprès d'elle |
| FR-144 | L03 | « ou » : l'énoncé contient peut-être plusieurs exigences, vérifier s'il faut le scinder |
| FR-144 | S85 | motif « event » déclaré, mais l'énoncé ne porte pas « Quand » : l'un des deux est faux |
| FR-144 | S84 | exigence tirée de SRC-001, que la personne interrogée n'a jamais relue (`feedback`) : ce qui a été compris n'a pas été vérifié auprès d'elle |
| FR-145 | S07 | exigence Must sans scénario d'erreur |
| FR-145 | S84 | exigence tirée de SRC-001, que la personne interrogée n'a jamais relue (`feedback`) : ce qui a été compris n'a pas été vérifié auprès d'elle |
| FR-146 | L03 | « et » : l'énoncé contient peut-être plusieurs exigences, vérifier s'il faut le scinder |
| FR-146 | S07 | exigence Must sans scénario d'erreur |
| FR-240 | L03 | « et » : l'énoncé contient peut-être plusieurs exigences, vérifier s'il faut le scinder |
| FR-240 | L07 | « page » décrit l'implémentation : reformuler en comportement observable (le choix relève de la conception) |
| FR-240 | S85 | motif « event » déclaré, mais l'énoncé ne porte pas « Quand » : l'un des deux est faux |
| FR-241 | L03 | « et » : l'énoncé contient peut-être plusieurs exigences, vérifier s'il faut le scinder |
| FR-241 | L05 | « aucune » : une généralisation cache souvent des exceptions, vérifier les cas où ce n'est pas vrai |
| FR-241 | L07 | « page » décrit l'implémentation : reformuler en comportement observable (le choix relève de la conception) |
| FR-241 | S07 | exigence Must sans scénario d'erreur |
| FR-242 | L03 | « et » : l'énoncé contient peut-être plusieurs exigences, vérifier s'il faut le scinder |
| FR-242 | S85 | motif « event » déclaré, mais l'énoncé ne porte pas « Quand » : l'un des deux est faux |
| FR-242 | S07 | exigence Must sans scénario d'erreur |
| FR-243 | S07 | exigence Must sans scénario d'erreur |
| FR-244 | L03 | « et » : l'énoncé contient peut-être plusieurs exigences, vérifier s'il faut le scinder |
| FR-244 | S85 | motif « event » déclaré, mais l'énoncé ne porte pas « Quand » : l'un des deux est faux |
| FR-244 | S84 | exigence tirée de SRC-001, que la personne interrogée n'a jamais relue (`feedback`) : ce qui a été compris n'a pas été vérifié auprès d'elle |
| FR-245 | L03 | « et » : l'énoncé contient peut-être plusieurs exigences, vérifier s'il faut le scinder |
| FR-245 | L05 | « aucun » : une généralisation cache souvent des exceptions, vérifier les cas où ce n'est pas vrai |
| FR-245 | L07 | « page » décrit l'implémentation : reformuler en comportement observable (le choix relève de la conception) |
| FR-245 | S07 | exigence Must sans scénario d'erreur |
| FR-245 | S84 | exigence tirée de SRC-001, que la personne interrogée n'a jamais relue (`feedback`) : ce qui a été compris n'a pas été vérifié auprès d'elle |
| FR-246 | L03 | « et » : l'énoncé contient peut-être plusieurs exigences, vérifier s'il faut le scinder |
| FR-246 | L05 | « aucun » : une généralisation cache souvent des exceptions, vérifier les cas où ce n'est pas vrai |
| FR-246 | S07 | exigence Must sans scénario d'erreur |
| FR-247 | L03 | « et » : l'énoncé contient peut-être plusieurs exigences, vérifier s'il faut le scinder |
| FR-247 | S07 | exigence Must sans scénario d'erreur |
| FR-248 | L03 | « et » : l'énoncé contient peut-être plusieurs exigences, vérifier s'il faut le scinder |
| FR-248 | S07 | exigence Must sans scénario d'erreur |
| FR-249 | L03 | « et » : l'énoncé contient peut-être plusieurs exigences, vérifier s'il faut le scinder |
| FR-250 | L03 | « et » : l'énoncé contient peut-être plusieurs exigences, vérifier s'il faut le scinder |
| FR-250 | S07 | exigence Must sans scénario d'erreur |
| FR-251 | L03 | « et » : l'énoncé contient peut-être plusieurs exigences, vérifier s'il faut le scinder |
| FR-251 | S07 | exigence Must sans scénario d'erreur |
| FR-252 | L03 | « et » : l'énoncé contient peut-être plusieurs exigences, vérifier s'il faut le scinder |
| FR-252 | S85 | motif « event » déclaré, mais l'énoncé ne porte pas « Quand » : l'un des deux est faux |
| FR-252 | S07 | exigence Must sans scénario d'erreur |
| FR-253 | L03 | « et » : l'énoncé contient peut-être plusieurs exigences, vérifier s'il faut le scinder |
| FR-253 | S07 | exigence Must sans scénario d'erreur |
| FR-253 | S84 | exigence tirée de SRC-001, que la personne interrogée n'a jamais relue (`feedback`) : ce qui a été compris n'a pas été vérifié auprès d'elle |
| FR-254 | L03 | « et » : l'énoncé contient peut-être plusieurs exigences, vérifier s'il faut le scinder |
| FR-254 | L05 | « quelles que soient » : une généralisation cache souvent des exceptions, vérifier les cas où ce n'est pas vrai |
| FR-254 | S07 | exigence Must sans scénario d'erreur |
| FR-255 | L03 | « et » : l'énoncé contient peut-être plusieurs exigences, vérifier s'il faut le scinder |
| FR-255 | L07 | « page » décrit l'implémentation : reformuler en comportement observable (le choix relève de la conception) |
| FR-255 | S07 | exigence Must sans scénario d'erreur |
| FR-255 | S84 | exigence tirée de SRC-001, que la personne interrogée n'a jamais relue (`feedback`) : ce qui a été compris n'a pas été vérifié auprès d'elle |
| FR-256 | L03 | « et » : l'énoncé contient peut-être plusieurs exigences, vérifier s'il faut le scinder |
| FR-256 | S85 | motif « event » déclaré, mais l'énoncé ne porte pas « Quand » : l'un des deux est faux |
| FR-257 | L03 | « ou » : l'énoncé contient peut-être plusieurs exigences, vérifier s'il faut le scinder |
| FR-257 | S85 | motif « event » déclaré, mais l'énoncé ne porte pas « Quand » : l'un des deux est faux |
| FR-257 | S07 | exigence Must sans scénario d'erreur |
| FR-258 | L03 | « et » : l'énoncé contient peut-être plusieurs exigences, vérifier s'il faut le scinder |
| FR-258 | S07 | exigence Must sans scénario d'erreur |
| FR-258 | S84 | exigence tirée de SRC-001, que la personne interrogée n'a jamais relue (`feedback`) : ce qui a été compris n'a pas été vérifié auprès d'elle |
| FR-259 | L03 | « et » : l'énoncé contient peut-être plusieurs exigences, vérifier s'il faut le scinder |
| FR-259 | S07 | exigence Must sans scénario d'erreur |
| FR-259 | S84 | exigence tirée de SRC-001, que la personne interrogée n'a jamais relue (`feedback`) : ce qui a été compris n'a pas été vérifié auprès d'elle |
| FR-260 | L03 | « et » : l'énoncé contient peut-être plusieurs exigences, vérifier s'il faut le scinder |
| FR-260 | L05 | « aucun » : une généralisation cache souvent des exceptions, vérifier les cas où ce n'est pas vrai |
| FR-260 | S07 | exigence Must sans scénario d'erreur |
| FR-261 | L03 | « et » : l'énoncé contient peut-être plusieurs exigences, vérifier s'il faut le scinder |
| FR-261 | L05 | « aucun » : une généralisation cache souvent des exceptions, vérifier les cas où ce n'est pas vrai |
| FR-261 | S07 | exigence Must sans scénario d'erreur |
| FR-261 | S84 | exigence tirée de SRC-001, que la personne interrogée n'a jamais relue (`feedback`) : ce qui a été compris n'a pas été vérifié auprès d'elle |
| FR-262 | L03 | « et » : l'énoncé contient peut-être plusieurs exigences, vérifier s'il faut le scinder |
| FR-262 | L05 | « jamais » : une généralisation cache souvent des exceptions, vérifier les cas où ce n'est pas vrai |
| FR-262 | S07 | exigence Must sans scénario d'erreur |
| FR-262 | S84 | exigence tirée de SRC-001, que la personne interrogée n'a jamais relue (`feedback`) : ce qui a été compris n'a pas été vérifié auprès d'elle |
| FR-263 | L03 | « et » : l'énoncé contient peut-être plusieurs exigences, vérifier s'il faut le scinder |
| FR-263 | S07 | exigence Must sans scénario d'erreur |
| FR-264 | L03 | « ou » : l'énoncé contient peut-être plusieurs exigences, vérifier s'il faut le scinder |
| FR-264 | L07 | « page » décrit l'implémentation : reformuler en comportement observable (le choix relève de la conception) |
| FR-265 | L03 | « et » : l'énoncé contient peut-être plusieurs exigences, vérifier s'il faut le scinder |
| FR-265 | L07 | « page » décrit l'implémentation : reformuler en comportement observable (le choix relève de la conception) |
| FR-265 | S85 | motif « event » déclaré, mais l'énoncé ne porte pas « Quand » : l'un des deux est faux |
| FR-265 | S07 | exigence Must sans scénario d'erreur |
| FR-265 | S84 | exigence tirée de SRC-001, que la personne interrogée n'a jamais relue (`feedback`) : ce qui a été compris n'a pas été vérifié auprès d'elle |
| FR-266 | L03 | « ou » : l'énoncé contient peut-être plusieurs exigences, vérifier s'il faut le scinder |
| FR-266 | L07 | « JSON » décrit l'implémentation : reformuler en comportement observable (le choix relève de la conception) |
| FR-266 | S85 | motif « event » déclaré, mais l'énoncé ne porte pas « Quand » : l'un des deux est faux |
| FR-288 | L03 | « et » : l'énoncé contient peut-être plusieurs exigences, vérifier s'il faut le scinder |
| FR-288 | S07 | exigence Must sans scénario d'erreur |
| FR-289 | L03 | « ou » : l'énoncé contient peut-être plusieurs exigences, vérifier s'il faut le scinder |
| FR-289 | L05 | « tous » : une généralisation cache souvent des exceptions, vérifier les cas où ce n'est pas vrai |
| FR-289 | S07 | exigence Must sans scénario d'erreur |
| FR-290 | L03 | « et » : l'énoncé contient peut-être plusieurs exigences, vérifier s'il faut le scinder |
| FR-290 | S07 | exigence Must sans scénario d'erreur |
| FR-291 | L03 | « et » : l'énoncé contient peut-être plusieurs exigences, vérifier s'il faut le scinder |
| FR-291 | S07 | exigence Must sans scénario d'erreur |
| FR-292 | L03 | « et » : l'énoncé contient peut-être plusieurs exigences, vérifier s'il faut le scinder |
| FR-292 | L05 | « toutes » : une généralisation cache souvent des exceptions, vérifier les cas où ce n'est pas vrai |
| FR-292 | S07 | exigence Must sans scénario d'erreur |
| FR-217 | L03 | « ou » : l'énoncé contient peut-être plusieurs exigences, vérifier s'il faut le scinder |
| FR-217 | S85 | motif « event » déclaré, mais l'énoncé ne porte pas « Quand » : l'un des deux est faux |
| FR-217 | S84 | exigence tirée de SRC-001, que la personne interrogée n'a jamais relue (`feedback`) : ce qui a été compris n'a pas été vérifié auprès d'elle |
| FR-218 | L03 | « et » : l'énoncé contient peut-être plusieurs exigences, vérifier s'il faut le scinder |
| FR-218 | S85 | motif « event » déclaré, mais l'énoncé ne porte pas « Quand » : l'un des deux est faux |
| FR-218 | S07 | exigence Must sans scénario d'erreur |
| FR-218 | S84 | exigence tirée de SRC-001, que la personne interrogée n'a jamais relue (`feedback`) : ce qui a été compris n'a pas été vérifié auprès d'elle |
| FR-219 | L03 | « et » : l'énoncé contient peut-être plusieurs exigences, vérifier s'il faut le scinder |
| FR-219 | S07 | exigence Must sans scénario d'erreur |
| FR-220 | L03 | « et » : l'énoncé contient peut-être plusieurs exigences, vérifier s'il faut le scinder |
| FR-221 | L03 | « et » : l'énoncé contient peut-être plusieurs exigences, vérifier s'il faut le scinder |
| FR-222 | L03 | « et » : l'énoncé contient peut-être plusieurs exigences, vérifier s'il faut le scinder |
| FR-222 | L05 | « aucune » : une généralisation cache souvent des exceptions, vérifier les cas où ce n'est pas vrai |
| FR-222 | S85 | motif « event » déclaré, mais l'énoncé ne porte pas « Quand » : l'un des deux est faux |
| FR-223 | L03 | « ou » : l'énoncé contient peut-être plusieurs exigences, vérifier s'il faut le scinder |
| FR-224 | L03 | « et » : l'énoncé contient peut-être plusieurs exigences, vérifier s'il faut le scinder |
| FR-224 | L05 | « toutes » : une généralisation cache souvent des exceptions, vérifier les cas où ce n'est pas vrai |
| FR-224 | S85 | motif « event » déclaré, mais l'énoncé ne porte pas « Quand » : l'un des deux est faux |
| FR-225 | L03 | « ou » : l'énoncé contient peut-être plusieurs exigences, vérifier s'il faut le scinder |
| FR-225 | L05 | « aucune » : une généralisation cache souvent des exceptions, vérifier les cas où ce n'est pas vrai |
| FR-226 | L03 | « et » : l'énoncé contient peut-être plusieurs exigences, vérifier s'il faut le scinder |
| FR-227 | L03 | « ou » : l'énoncé contient peut-être plusieurs exigences, vérifier s'il faut le scinder |
| FR-228 | L03 | « et » : l'énoncé contient peut-être plusieurs exigences, vérifier s'il faut le scinder |
| FR-228 | S07 | exigence Must sans scénario d'erreur |
| FR-228 | S84 | exigence tirée de SRC-001, que la personne interrogée n'a jamais relue (`feedback`) : ce qui a été compris n'a pas été vérifié auprès d'elle |
| FR-229 | L03 | « ou » : l'énoncé contient peut-être plusieurs exigences, vérifier s'il faut le scinder |
| FR-230 | L03 | « et » : l'énoncé contient peut-être plusieurs exigences, vérifier s'il faut le scinder |
| FR-231 | L03 | « ou » : l'énoncé contient peut-être plusieurs exigences, vérifier s'il faut le scinder |
| FR-231 | S84 | exigence tirée de SRC-001, que la personne interrogée n'a jamais relue (`feedback`) : ce qui a été compris n'a pas été vérifié auprès d'elle |
| FR-232 | L03 | « et » : l'énoncé contient peut-être plusieurs exigences, vérifier s'il faut le scinder |
| FR-233 | L03 | « et » : l'énoncé contient peut-être plusieurs exigences, vérifier s'il faut le scinder |
| FR-233 | L05 | « aucune » : une généralisation cache souvent des exceptions, vérifier les cas où ce n'est pas vrai |
| FR-233 | S84 | exigence tirée de SRC-001, que la personne interrogée n'a jamais relue (`feedback`) : ce qui a été compris n'a pas été vérifié auprès d'elle |
| FR-234 | L03 | « et » : l'énoncé contient peut-être plusieurs exigences, vérifier s'il faut le scinder |
| FR-234 | S85 | motif « event » déclaré, mais l'énoncé ne porte pas « Quand » : l'un des deux est faux |
| FR-234 | S84 | exigence tirée de SRC-001, que la personne interrogée n'a jamais relue (`feedback`) : ce qui a été compris n'a pas été vérifié auprès d'elle |
| FR-235 | L03 | « et » : l'énoncé contient peut-être plusieurs exigences, vérifier s'il faut le scinder |
| FR-235 | S84 | exigence tirée de SRC-001, que la personne interrogée n'a jamais relue (`feedback`) : ce qui a été compris n'a pas été vérifié auprès d'elle |
| FR-236 | S85 | motif « event » déclaré, mais l'énoncé ne porte pas « Quand » : l'un des deux est faux |
| FR-237 | L03 | « et » : l'énoncé contient peut-être plusieurs exigences, vérifier s'il faut le scinder |
| FR-237 | S07 | exigence Must sans scénario d'erreur |
| FR-237 | S84 | exigence tirée de SRC-001, que la personne interrogée n'a jamais relue (`feedback`) : ce qui a été compris n'a pas été vérifié auprès d'elle |
| FR-238 | L03 | « et » : l'énoncé contient peut-être plusieurs exigences, vérifier s'il faut le scinder |
| FR-238 | L07 | « page » décrit l'implémentation : reformuler en comportement observable (le choix relève de la conception) |
| FR-238 | S07 | exigence Must sans scénario d'erreur |
| FR-239 | L03 | « et » : l'énoncé contient peut-être plusieurs exigences, vérifier s'il faut le scinder |
| AC-213 | L07 | « API » décrit l'implémentation : reformuler en comportement observable (le choix relève de la conception) |
| AC-217 | L07 | « page » décrit l'implémentation : reformuler en comportement observable (le choix relève de la conception) |
| AC-219 | L07 | « page » décrit l'implémentation : reformuler en comportement observable (le choix relève de la conception) |
| AC-222 | L07 | « API » décrit l'implémentation : reformuler en comportement observable (le choix relève de la conception) |
| AC-229 | L07 | « API » décrit l'implémentation : reformuler en comportement observable (le choix relève de la conception) |
| AC-230 | L07 | « API » décrit l'implémentation : reformuler en comportement observable (le choix relève de la conception) |
| AC-231 | L07 | « API » décrit l'implémentation : reformuler en comportement observable (le choix relève de la conception) |
| AC-232 | L07 | « API » décrit l'implémentation : reformuler en comportement observable (le choix relève de la conception) |
| AC-233 | L07 | « page » décrit l'implémentation : reformuler en comportement observable (le choix relève de la conception) |
| AC-240 | L07 | « page » décrit l'implémentation : reformuler en comportement observable (le choix relève de la conception) |
| AC-256 | L07 | « JSON » décrit l'implémentation : reformuler en comportement observable (le choix relève de la conception) |
| AC-024 | L07 | « page » décrit l'implémentation : reformuler en comportement observable (le choix relève de la conception) |
| AC-031 | L07 | « page » décrit l'implémentation : reformuler en comportement observable (le choix relève de la conception) |
| AC-037 | L07 | « page » décrit l'implémentation : reformuler en comportement observable (le choix relève de la conception) |
| AC-047 | L07 | « page » décrit l'implémentation : reformuler en comportement observable (le choix relève de la conception) |
| AC-001 | L07 | « page » décrit l'implémentation : reformuler en comportement observable (le choix relève de la conception) |
| AC-004 | L07 | « page » décrit l'implémentation : reformuler en comportement observable (le choix relève de la conception) |
| AC-006 | L07 | « page » décrit l'implémentation : reformuler en comportement observable (le choix relève de la conception) |
| AC-009 | L07 | « page » décrit l'implémentation : reformuler en comportement observable (le choix relève de la conception) |
| AC-011 | L07 | « page » décrit l'implémentation : reformuler en comportement observable (le choix relève de la conception) |
| AC-012 | L07 | « page » décrit l'implémentation : reformuler en comportement observable (le choix relève de la conception) |
| AC-013 | L07 | « page » décrit l'implémentation : reformuler en comportement observable (le choix relève de la conception) |
| AC-421 | L07 | « page » décrit l'implémentation : reformuler en comportement observable (le choix relève de la conception) |
| AC-016 | L07 | « page » décrit l'implémentation : reformuler en comportement observable (le choix relève de la conception) |
| AC-017 | L07 | « page » décrit l'implémentation : reformuler en comportement observable (le choix relève de la conception) |
| AC-054 | L07 | « page » décrit l'implémentation : reformuler en comportement observable (le choix relève de la conception) |
| AC-059 | L07 | « Excel » décrit l'implémentation : reformuler en comportement observable (le choix relève de la conception) |
| AC-063 | L07 | « page » décrit l'implémentation : reformuler en comportement observable (le choix relève de la conception) |
| AC-071 | L07 | « page » décrit l'implémentation : reformuler en comportement observable (le choix relève de la conception) |
| AC-450 | L07 | « page » décrit l'implémentation : reformuler en comportement observable (le choix relève de la conception) |
| AC-456 | L07 | « API » décrit l'implémentation : reformuler en comportement observable (le choix relève de la conception) |
| AC-264 | L07 | « page » décrit l'implémentation : reformuler en comportement observable (le choix relève de la conception) |
| AC-273 | L07 | « fenêtre » décrit l'implémentation : reformuler en comportement observable (le choix relève de la conception) |
| AC-277 | L07 | « page » décrit l'implémentation : reformuler en comportement observable (le choix relève de la conception) |
| AC-281 | L07 | « page » décrit l'implémentation : reformuler en comportement observable (le choix relève de la conception) |
| AC-287 | L07 | « API » décrit l'implémentation : reformuler en comportement observable (le choix relève de la conception) |
| AC-288 | L07 | « page » décrit l'implémentation : reformuler en comportement observable (le choix relève de la conception) |
| AC-292 | L07 | « API » décrit l'implémentation : reformuler en comportement observable (le choix relève de la conception) |
| AC-313 | L07 | « page » décrit l'implémentation : reformuler en comportement observable (le choix relève de la conception) |
| AC-432 | L07 | « page » décrit l'implémentation : reformuler en comportement observable (le choix relève de la conception) |
| AC-103 | L07 | « page » décrit l'implémentation : reformuler en comportement observable (le choix relève de la conception) |
| AC-126 | L07 | « page » décrit l'implémentation : reformuler en comportement observable (le choix relève de la conception) |
| AC-131 | L07 | « page » décrit l'implémentation : reformuler en comportement observable (le choix relève de la conception) |
| AC-135 | L07 | « page » décrit l'implémentation : reformuler en comportement observable (le choix relève de la conception) |
| AC-168 | L07 | « page » décrit l'implémentation : reformuler en comportement observable (le choix relève de la conception) |
| AC-428 | L07 | « page » décrit l'implémentation : reformuler en comportement observable (le choix relève de la conception) |
| AC-400 | L07 | « pages » décrit l'implémentation : reformuler en comportement observable (le choix relève de la conception) |
| AC-401 | L07 | « page » décrit l'implémentation : reformuler en comportement observable (le choix relève de la conception) |
| AC-402 | L07 | « page » décrit l'implémentation : reformuler en comportement observable (le choix relève de la conception) |
| AC-405 | L07 | « page » décrit l'implémentation : reformuler en comportement observable (le choix relève de la conception) |
| AC-408 | L07 | « API » décrit l'implémentation : reformuler en comportement observable (le choix relève de la conception) |
| AC-410 | L07 | « écran » décrit l'implémentation : reformuler en comportement observable (le choix relève de la conception) |
| AC-177 | L07 | « page » décrit l'implémentation : reformuler en comportement observable (le choix relève de la conception) |
| AC-178 | L07 | « cliquant » décrit l'implémentation : reformuler en comportement observable (le choix relève de la conception) |
| AC-179 | L07 | « clique » décrit l'implémentation : reformuler en comportement observable (le choix relève de la conception) |
| AC-183 | L07 | « page » décrit l'implémentation : reformuler en comportement observable (le choix relève de la conception) |
| AC-184 | L07 | « API » décrit l'implémentation : reformuler en comportement observable (le choix relève de la conception) |
| AC-185 | L07 | « page » décrit l'implémentation : reformuler en comportement observable (le choix relève de la conception) |
| AC-188 | L07 | « clique » décrit l'implémentation : reformuler en comportement observable (le choix relève de la conception) |
| AC-191 | L07 | « API » décrit l'implémentation : reformuler en comportement observable (le choix relève de la conception) |
| AC-192 | L07 | « page » décrit l'implémentation : reformuler en comportement observable (le choix relève de la conception) |
| AC-193 | L07 | « clique » décrit l'implémentation : reformuler en comportement observable (le choix relève de la conception) |
| AC-194 | L07 | « clique » décrit l'implémentation : reformuler en comportement observable (le choix relève de la conception) |
| AC-197 | L07 | « clique » décrit l'implémentation : reformuler en comportement observable (le choix relève de la conception) |
| AC-201 | L07 | « clique » décrit l'implémentation : reformuler en comportement observable (le choix relève de la conception) |
| AC-206 | L07 | « API » décrit l'implémentation : reformuler en comportement observable (le choix relève de la conception) |
| AC-207 | L07 | « page » décrit l'implémentation : reformuler en comportement observable (le choix relève de la conception) |
| AC-359 | L07 | « page » décrit l'implémentation : reformuler en comportement observable (le choix relève de la conception) |
| AC-362 | L07 | « page » décrit l'implémentation : reformuler en comportement observable (le choix relève de la conception) |
| AC-364 | L07 | « page » décrit l'implémentation : reformuler en comportement observable (le choix relève de la conception) |
| AC-366 | L07 | « page » décrit l'implémentation : reformuler en comportement observable (le choix relève de la conception) |
| AC-367 | L07 | « page » décrit l'implémentation : reformuler en comportement observable (le choix relève de la conception) |
| AC-369 | L07 | « page » décrit l'implémentation : reformuler en comportement observable (le choix relève de la conception) |
| AC-370 | L07 | « page » décrit l'implémentation : reformuler en comportement observable (le choix relève de la conception) |
| AC-380 | L07 | « page » décrit l'implémentation : reformuler en comportement observable (le choix relève de la conception) |
| AC-387 | L07 | « page » décrit l'implémentation : reformuler en comportement observable (le choix relève de la conception) |
| AC-390 | L07 | « page » décrit l'implémentation : reformuler en comportement observable (le choix relève de la conception) |
| AC-391 | L07 | « page » décrit l'implémentation : reformuler en comportement observable (le choix relève de la conception) |
| AC-394 | L07 | « page » décrit l'implémentation : reformuler en comportement observable (le choix relève de la conception) |
| AC-395 | L07 | « page » décrit l'implémentation : reformuler en comportement observable (le choix relève de la conception) |
| AC-396 | L07 | « page » décrit l'implémentation : reformuler en comportement observable (le choix relève de la conception) |
| AC-397 | L07 | « JSON » décrit l'implémentation : reformuler en comportement observable (le choix relève de la conception) |
| AC-348 | L07 | « page » décrit l'implémentation : reformuler en comportement observable (le choix relève de la conception) |
| AC-349 | L07 | « page » décrit l'implémentation : reformuler en comportement observable (le choix relève de la conception) |
| AC-356 | L07 | « page » décrit l'implémentation : reformuler en comportement observable (le choix relève de la conception) |

---

## Relecture humaine

> Ce PRD a été produit avec l'assistance d'une IA, à partir de l'état de session et des sources citées. Il ne remplace ni les entretiens, ni l'observation, ni le jugement des personnes concernées. Il doit être relu par les personnes désignées ; seules les approbations déclarées et enregistrées dans l'état font foi, et aucune n'est déduite de la présence de ce document.
