# SAD — Skwad – Usine logicielle autonome : PRD du MVP

**Version** : 0.1 — **Statut** : brouillon — **Contexte** : greenfield — **PRD** : v1.1

> **Copie de travail** — régénérée depuis `state.yaml` le 2026-11-28, et réécrite à chaque génération. Ne la modifie pas directement : toute correction passe par l'état. Les versions figées, s'il y en a, sont dans `versions/`.

## Statut du document

| Section | Statut |
|---|---|
| Contexte et périmètre | proposé |
| Moteurs architecturaux | proposé |
| Domaine | à rédiger |
| Vues C4 | à rédiger |
| Décisions | proposé |
| Réponses aux NFR | à rédiger |
| Données et interfaces | à rédiger |
| Sécurité | à rédiger |
| Hypothèses et risques | à rédiger |

## 1. Contexte et périmètre

**Problème** : Skwad est un produit open source (AGPL-3.0), auto-hébergé, qui permet à une équipe de développement d'opérer une « dark factory » logicielle : des agents d'IA transforment une intention exprimée par un humain en changements livrés, testés et démontrables, sans qu'aucun humain n'écrive ni ne modifie le code. L'humain formule l'intention, puis valide le résultat observable (BRD_DD-003, BRD_BR-001).

**Vision** : Skwad est un produit open source (AGPL-3.0), auto-hébergé, qui permet à une équipe de développement d'opérer une « dark factory » logicielle : des agents d'IA transforment une intention exprimée par un humain en changements livrés, testés et démontrables, sans qu'aucun humain n'écrive ni ne modifie le code. L'humain formule l'intention, puis valide le résultat observable (BRD_DD-003, BRD_BR-001).

### Contraintes

| ID | Contrainte | Origine |
|---|---|---|
| CON-001 | Le backend de Skwad est développé en .NET. | PRD — Décision du sponsor (DD-007). |
| CON-002 | Au MVP, les environnements d'exécution des agents et les démonstrations provisionnées par Skwad sont des conteneurs du moteur de conteneurs de l'hôte Skwad. | PRD — Décision du sponsor (DD-027). |

## 2. Moteurs architecturaux

| ID | Type | Importance | Difficulté | Origine | Mesure |
|---|---|---|---|---|---|
| AD-01 | performance | haute | haute | NFR-001, NFR-002, NFR-003, NFR-029, NFR-042, NFR-043, NFR-045, NFR-048, NFR-004, NFR-005, NFR-006, NFR-039 | p95 ≤ 2 s. ; p95 ≤ 30 s. |
| AD-02 | disponibilité | haute | haute | NFR-014, NFR-015, NFR-016, NFR-030, NFR-046, NFR-049 | 100 % des exécutions reprises ; zéro décision perdue ; service repris en 15 min au plus après le redémarrage. ; Au plus 3 nouvelles tentatives à délai croissant ; interruption après 3 occurrences du même échec non transitoire ; zéro écriture Git ou publication sur un canal rejouée implicitement. |
| AD-03 | sécurité | haute | haute | NFR-011, NFR-017, NFR-018, NFR-019, NFR-020, NFR-022, NFR-026, NFR-028, NFR-031, NFR-032, NFR-033, NFR-034, NFR-035, NFR-036, NFR-054, NFR-055, NFR-056, NFR-050 | 100 % des constats résolus, toutes sévérités, dans les couches domaine et application ; ≥ 80 % des constats résolus dans les autres couches ; zéro constat de sévérité élevée ou critique dans toutes les couches ; profil couvrant au minimum les catégories de l'OWASP Top 10 pour .NET et TypeScript ; au |
| AD-04 | conformité | haute | haute | NFR-012, NFR-066, NFR-013, NFR-047, NFR-051, NFR-052, NFR-053 | Défaut de 7 jours ; zéro donnée conservée plus de 24 h au-delà de son échéance. ; Défaut de 1 an pour les dossiers de preuves ; zéro donnée conservée plus de 24 h au-delà de son échéance. |
| AD-05 | maintenabilité | haute | haute | NFR-007, NFR-008, NFR-009, NFR-021, NFR-027, NFR-041, NFR-044 | Mutation 100 % sur le cœur (domaine et application) et ≥ 80 % sur les frontières (API et infrastructure) ; couverture des lignes du cœur 100 % ; zéro test ignoré ou désactivé ; zéro avertissement de compilation ; zéro violation des règles de dépendances ; aucune dérogation, hors mutants équivalents  |
| AD-06 | observabilité | haute | haute | NFR-057, NFR-058, NFR-059, NFR-060 | 100 % ; 100 % (identifiant unique, type, horodatage UTC à la milliseconde, équipe, projet, objet, identifiant de trace) ; zéro pour une reprise à partir du dernier événement reçu dans les 7 jours (DD-019) ; zéro ; diffusion dans le délai de NFR-001 (p95 ≤ 2 s). ; 100 % ; zéro écart sur les compteurs |
| AD-07 | utilisabilité | haute | haute | NFR-061, NFR-062 | 100 % ; 100 % ; zéro dans chaque langue. ; ≥ 95 %. |
| AD-08 | utilisabilité | haute | haute | NFR-065 | Zéro. |
| AD-09 | interopérabilité | haute | haute | NFR-010, NFR-023, NFR-037, NFR-038, NFR-040, NFR-063, NFR-064 | Zéro refus à version majeure de schéma identique ; une version majeure retirée est annoncée dans les notes de version au moins une version mineure de Skwad à l'avance. ; 100 % ; événement diffusé dans le délai de NFR-001. |
| AD-10 | évolutivité | haute | haute | NFR-024, NFR-025 | ≤ 60 min. ; Déploiement réussi ; zéro écart à NFR-017 et NFR-019. |

### AD-01 — performance

| Source | Stimulus | Environnement | Artefact | Réponse | Mesure |
|---|---|---|---|---|---|
| — | — | — | — | — | p95 ≤ 2 s. ; p95 ≤ 30 s. |

### AD-02 — disponibilité

| Source | Stimulus | Environnement | Artefact | Réponse | Mesure |
|---|---|---|---|---|---|
| — | — | — | — | — | 100 % des exécutions reprises ; zéro décision perdue ; service repris en 15 min au plus après le redémarrage. ; Au plus 3 nouvelles tentatives à délai croissant ; interruption après 3 occurrences du même échec non transitoire ; zéro écriture Git ou publication sur un canal rejouée implicitement. |

### AD-03 — sécurité

| Source | Stimulus | Environnement | Artefact | Réponse | Mesure |
|---|---|---|---|---|---|
| — | — | — | — | — | 100 % des constats résolus, toutes sévérités, dans les couches domaine et application ; ≥ 80 % des constats résolus dans les autres couches ; zéro constat de sévérité élevée ou critique dans toutes les couches ; profil couvrant au minimum les catégories de l'OWASP Top 10 pour .NET et TypeScript ; au |

### AD-04 — conformité

| Source | Stimulus | Environnement | Artefact | Réponse | Mesure |
|---|---|---|---|---|---|
| — | — | — | — | — | Défaut de 7 jours ; zéro donnée conservée plus de 24 h au-delà de son échéance. ; Défaut de 1 an pour les dossiers de preuves ; zéro donnée conservée plus de 24 h au-delà de son échéance. |

### AD-05 — maintenabilité

| Source | Stimulus | Environnement | Artefact | Réponse | Mesure |
|---|---|---|---|---|---|
| — | — | — | — | — | Mutation 100 % sur le cœur (domaine et application) et ≥ 80 % sur les frontières (API et infrastructure) ; couverture des lignes du cœur 100 % ; zéro test ignoré ou désactivé ; zéro avertissement de compilation ; zéro violation des règles de dépendances ; aucune dérogation, hors mutants équivalents  |

### AD-06 — observabilité

| Source | Stimulus | Environnement | Artefact | Réponse | Mesure |
|---|---|---|---|---|---|
| — | — | — | — | — | 100 % ; 100 % (identifiant unique, type, horodatage UTC à la milliseconde, équipe, projet, objet, identifiant de trace) ; zéro pour une reprise à partir du dernier événement reçu dans les 7 jours (DD-019) ; zéro ; diffusion dans le délai de NFR-001 (p95 ≤ 2 s). ; 100 % ; zéro écart sur les compteurs |

### AD-07 — utilisabilité

| Source | Stimulus | Environnement | Artefact | Réponse | Mesure |
|---|---|---|---|---|---|
| — | — | — | — | — | 100 % ; 100 % ; zéro dans chaque langue. ; ≥ 95 %. |

### AD-08 — utilisabilité

| Source | Stimulus | Environnement | Artefact | Réponse | Mesure |
|---|---|---|---|---|---|
| — | — | — | — | — | Zéro. |

### AD-09 — interopérabilité

| Source | Stimulus | Environnement | Artefact | Réponse | Mesure |
|---|---|---|---|---|---|
| — | — | — | — | — | Zéro refus à version majeure de schéma identique ; une version majeure retirée est annoncée dans les notes de version au moins une version mineure de Skwad à l'avance. ; 100 % ; événement diffusé dans le délai de NFR-001. |

### AD-10 — évolutivité

| Source | Stimulus | Environnement | Artefact | Réponse | Mesure |
|---|---|---|---|---|---|
| — | — | — | — | — | ≤ 60 min. ; Déploiement réussi ; zéro écart à NFR-017 et NFR-019. |

## 3. Domaine

| ID | Contexte | Responsabilité | Agrégats | Règles garanties |
|---|---|---|---|---|
| CTX-01 | Intentions | Cœur — épics EP-004, EP-006 | Intent, Specification | — |
| CTX-02 | Usine | Cœur — épics EP-002, EP-003 | FactoryDefinition, ProcessVersion | — |
| CTX-03 | Exécution | Cœur — épics EP-007, EP-005 | Run, RunAdmission | — |
| CTX-04 | Validation automatisée | Cœur — épics EP-012 | Review, EvidenceFile | — |
| CTX-05 | Décisions humaines | Cœur — épics EP-017 | ValidationRequest | — |
| CTX-06 | Livraison | Support — épics — | Delivery | — |
| CTX-07 | Modèles et coûts | Support — épics EP-008, EP-010, EP-011 | Provider, Budget | — |
| CTX-08 | Apprentissage | Support — épics EP-021 | ImprovementProposal | — |
| CTX-09 | Observabilité et mesure | Support — épics — | — | — |
| CTX-10 | Identité et audit | Générique — épics EP-001, EP-016 | Team, Project, User | — |
| CTX-11 | Canaux | Générique — épics — | — | — |

### Carte des contextes

```mermaid
flowchart LR
  n_CTX_11["Canaux"]
  n_CTX_01["Intentions"]
  n_CTX_05["Décisions humaines"]
  n_CTX_02["Usine"]
  n_CTX_03["Exécution"]
  n_CTX_04["Validation automatisée"]
  n_CTX_07["Modèles et coûts"]
  n_CTX_11 -->|"couche anticorruption"| n_CTX_01
  n_CTX_11 -->|"couche anticorruption"| n_CTX_05
  n_CTX_02 -->|"langage publié"| n_CTX_03
  n_CTX_01 -->|"client-fournisseur"| n_CTX_03
  n_CTX_03 -->|"client-fournisseur"| n_CTX_04
  n_CTX_03 -->|"conformiste"| n_CTX_07
```

_Les flèches vont du contexte amont vers le contexte aval._

## 4. Vues C4

### 1. Contexte

**Niveau 1 : contexte**

```mermaid
flowchart TB
  n_PER_01(["<b>Porteur d'intention</b><br/>[Personne]<br/><small>Porteur d'intention</small>"])
  n_PER_02(["<b>Concepteur d'usine</b><br/>[Personne]<br/><small>Concepteur d'usine</small>"])
  n_PER_03(["<b>Opérateur plateforme</b><br/>[Personne]<br/><small>Opérateur plateforme</small>"])
  n_PER_04(["<b>Responsable d'équipe</b><br/>[Personne]<br/><small>Responsable d'équipe</small>"])
  n_SYS_01["<b>Skwad</b><br/>[Système]<br/><small>Usine logicielle autonome auto-hébergée : de l'intention au changement fusionné.</small>"]
  n_SYS_02["<b>GitHub</b><br/>[Système externe]<br/><small>Forge : issues, branches, demandes de fusion, statuts, déploiements.</small>"]
  n_SYS_03["<b>Slack</b><br/>[Système externe]<br/><small>Canal de soumission, de notification et de décision.</small>"]
  n_SYS_04["<b>Fournisseurs de modèles</b><br/>[Système externe]<br/><small>Fournisseurs d'IA et modèles locaux, appelés par les étapes agent.</small>"]
  n_SYS_05["<b>Environnements d'exécution d'agents</b><br/>[Système externe]<br/><small>GitHub Copilot SDK et Claude Agent SDK : un tour d'agent, sans session ni journal propre (DD-034).</small>"]
  n_SYS_06["<b>Fournisseur d'identité OIDC</b><br/>[Système externe]<br/><small>Authentification de l'organisation adoptante (FR-150, FR-152).</small>"]
  n_SYS_07["<b>Moteur de conteneurs</b><br/>[Système externe]<br/><small>Moteur de conteneurs de l'hôte : environnements isolés et démonstrations (CON-002, NFR-060).</small>"]
  n_PER_01 -->|"Soumet une intention par une issue étiquetée et décide par commande `/skwad`"| n_SYS_02
  n_PER_01 -->|"Soumet une intention par mention et décide par les boutons du fil"| n_SYS_03
  n_PER_01 -->|"Suit l'intention, éprouve la démonstration, décide depuis la page de la livraison"| n_SYS_01
  n_SYS_02 -.->|"Événements du dépôt : issues, commentaires, statuts, déploiements"| n_SYS_01
  n_SYS_03 -.->|"Événements de canal : mentions, clics sur boutons"| n_SYS_01
  n_SYS_01 -->|"Un tour d'agent par le contrat d'adaptateur (FR-172, DD-034)"| n_SYS_05
  n_SYS_05 -->|"Requêtes vers les modèles, coûts et volumes rapportés"| n_SYS_04
  n_SYS_01 -->|"Environnements isolés et démonstrations créés et détruits (CON-002)"| n_SYS_07
  n_SYS_01 -->|"Authentification OIDC de l'organisation (FR-150, FR-152)"| n_SYS_06
  n_SYS_01 -->|"Branches, demandes de fusion, commentaires, statuts, réexécution des vérifications — sans toucher au pipeline (NFR-064)"| n_SYS_02
  classDef c4person fill:#08427b,color:#fff,stroke:#052e56
  classDef c4sys fill:#1168bd,color:#fff,stroke:#0b4884
  classDef c4ext fill:#8a8a8a,color:#fff,stroke:#6b6b6b
  classDef c4container fill:#438dd5,color:#fff,stroke:#2e6295
  classDef c4component fill:#85bbf0,color:#000,stroke:#5d82a8
  classDef lcNew stroke:#2e7d32,stroke-width:4px
  classDef lcMod stroke:#ef6c00,stroke-width:3px,stroke-dasharray:5 3
  class n_PER_01 c4person
  class n_PER_02 c4person
  class n_PER_03 c4person
  class n_PER_04 c4person
  class n_SYS_01 c4sys
  class n_SYS_02 c4ext
  class n_SYS_03 c4ext
  class n_SYS_04 c4ext
  class n_SYS_05 c4ext
  class n_SYS_06 c4ext
  class n_SYS_07 c4ext
```

### 2. Conteneurs

**Niveau 2 : conteneurs de Skwad**

```mermaid
flowchart TB
  n_PER_01(["<b>Porteur d'intention</b><br/>[Personne]<br/><small>Porteur d'intention</small>"])
  n_PER_02(["<b>Concepteur d'usine</b><br/>[Personne]<br/><small>Concepteur d'usine</small>"])
  n_PER_03(["<b>Opérateur plateforme</b><br/>[Personne]<br/><small>Opérateur plateforme</small>"])
  n_PER_04(["<b>Responsable d'équipe</b><br/>[Personne]<br/><small>Responsable d'équipe</small>"])
  n_SYS_02["<b>GitHub</b><br/>[Système externe]<br/><small>Forge : issues, branches, demandes de fusion, statuts, déploiements.</small>"]
  n_SYS_03["<b>Slack</b><br/>[Système externe]<br/><small>Canal de soumission, de notification et de décision.</small>"]
  n_SYS_04["<b>Fournisseurs de modèles</b><br/>[Système externe]<br/><small>Fournisseurs d'IA et modèles locaux, appelés par les étapes agent.</small>"]
  n_SYS_05["<b>Environnements d'exécution d'agents</b><br/>[Système externe]<br/><small>GitHub Copilot SDK et Claude Agent SDK : un tour d'agent, sans session ni journal propre (DD-034).</small>"]
  n_SYS_06["<b>Fournisseur d'identité OIDC</b><br/>[Système externe]<br/><small>Authentification de l'organisation adoptante (FR-150, FR-152).</small>"]
  n_SYS_07["<b>Moteur de conteneurs</b><br/>[Système externe]<br/><small>Moteur de conteneurs de l'hôte : environnements isolés et démonstrations (CON-002, NFR-060).</small>"]
  subgraph b_n_SYS_01["Skwad [Système]"]
    n_CT_01["<b>Interface web</b><br/>[Conteneur : React, TypeScript, Vite]<br/><small>Cinq écrans : Décisions, Intention, Exécution, Livraison, Flotte.</small>"]
    n_CT_02["<b>API et application</b><br/>[Conteneur : ASP.NET Core, .NET (CON-001)]<br/><small>API publique documentée (NFR-023) et cas d'usage : toute action de l'interface web y passe.</small>"]
    n_CT_03["<b>Moteur d'exécution</b><br/>[Conteneur : .NET]<br/><small>Exécute le graphe de processus figé : étapes, boucles bornées, branches parallèles, reprises.</small>"]
    n_CT_04[("<b>Base de données</b><br/>[Conteneur : base relationnelle]<br/><small>Source de vérité des agrégats, du journal d'exécution et du journal d'audit (dépendance déclarée par NFR-060).</small>")]
  end
  style b_n_SYS_01 fill:none,stroke:#888,stroke-dasharray:6 4
  n_PER_01 -->|"Soumet une intention par une issue étiquetée et décide par commande `/skwad`"| n_SYS_02
  n_PER_01 -->|"Soumet une intention par mention et décide par les boutons du fil"| n_SYS_03
  n_PER_01 -->|"Suit l'intention, éprouve la démonstration, décide depuis la page de la livraison"| n_CT_01
  n_CT_01 -->|"Toute action de l'interface passe par l'API publique (NFR-023) [HTTPS, API publique documentée]"| n_CT_02
  n_SYS_02 -.->|"Événements du dépôt : issues, commentaires, statuts, déploiements"| n_CT_02
  n_SYS_03 -.->|"Événements de canal : mentions, clics sur boutons"| n_CT_02
  n_CT_02 -->|"Agrégats, journal d'exécution et journal d'audit"| n_CT_04
  n_CT_03 -->|"Journal d'exécution relu après un redémarrage (NFR-014)"| n_CT_04
  n_CT_03 -->|"Un tour d'agent par le contrat d'adaptateur (FR-172, DD-034)"| n_SYS_05
  n_SYS_05 -->|"Requêtes vers les modèles, coûts et volumes rapportés"| n_SYS_04
  n_CT_03 -->|"Environnements isolés et démonstrations créés et détruits (CON-002)"| n_SYS_07
  n_CT_02 -->|"Authentification OIDC de l'organisation (FR-150, FR-152)"| n_SYS_06
  n_CT_02 -->|"Branches, demandes de fusion, commentaires, statuts, réexécution des vérifications — sans toucher au pipeline (NFR-064)"| n_SYS_02
  classDef c4person fill:#08427b,color:#fff,stroke:#052e56
  classDef c4sys fill:#1168bd,color:#fff,stroke:#0b4884
  classDef c4ext fill:#8a8a8a,color:#fff,stroke:#6b6b6b
  classDef c4container fill:#438dd5,color:#fff,stroke:#2e6295
  classDef c4component fill:#85bbf0,color:#000,stroke:#5d82a8
  classDef lcNew stroke:#2e7d32,stroke-width:4px
  classDef lcMod stroke:#ef6c00,stroke-width:3px,stroke-dasharray:5 3
  class n_PER_01 c4person
  class n_PER_02 c4person
  class n_PER_03 c4person
  class n_PER_04 c4person
  class n_SYS_02 c4ext
  class n_SYS_03 c4ext
  class n_SYS_04 c4ext
  class n_SYS_05 c4ext
  class n_SYS_06 c4ext
  class n_SYS_07 c4ext
  class n_CT_01 c4container
  class n_CT_02 c4container
  class n_CT_03 c4container
  class n_CT_04 c4container
```

### 3. Composants

**Niveau 3 : composants de API et application**

```mermaid
flowchart TB
  n_PER_01(["<b>Porteur d'intention</b><br/>[Personne]<br/><small>Porteur d'intention</small>"])
  n_PER_02(["<b>Concepteur d'usine</b><br/>[Personne]<br/><small>Concepteur d'usine</small>"])
  n_PER_03(["<b>Opérateur plateforme</b><br/>[Personne]<br/><small>Opérateur plateforme</small>"])
  n_PER_04(["<b>Responsable d'équipe</b><br/>[Personne]<br/><small>Responsable d'équipe</small>"])
  n_SYS_02["<b>GitHub</b><br/>[Système externe]<br/><small>Forge : issues, branches, demandes de fusion, statuts, déploiements.</small>"]
  n_SYS_03["<b>Slack</b><br/>[Système externe]<br/><small>Canal de soumission, de notification et de décision.</small>"]
  n_SYS_04["<b>Fournisseurs de modèles</b><br/>[Système externe]<br/><small>Fournisseurs d'IA et modèles locaux, appelés par les étapes agent.</small>"]
  n_SYS_05["<b>Environnements d'exécution d'agents</b><br/>[Système externe]<br/><small>GitHub Copilot SDK et Claude Agent SDK : un tour d'agent, sans session ni journal propre (DD-034).</small>"]
  n_SYS_06["<b>Fournisseur d'identité OIDC</b><br/>[Système externe]<br/><small>Authentification de l'organisation adoptante (FR-150, FR-152).</small>"]
  n_SYS_07["<b>Moteur de conteneurs</b><br/>[Système externe]<br/><small>Moteur de conteneurs de l'hôte : environnements isolés et démonstrations (CON-002, NFR-060).</small>"]
  n_CT_01["<b>Interface web</b><br/>[Conteneur : React, TypeScript, Vite]<br/><small>Cinq écrans : Décisions, Intention, Exécution, Livraison, Flotte.</small>"]
  n_CT_03["<b>Moteur d'exécution</b><br/>[Conteneur : .NET]<br/><small>Exécute le graphe de processus figé : étapes, boucles bornées, branches parallèles, reprises.</small>"]
  n_CT_04[("<b>Base de données</b><br/>[Conteneur : base relationnelle]<br/><small>Source de vérité des agrégats, du journal d'exécution et du journal d'audit (dépendance déclarée par NFR-060).</small>")]
  subgraph b_n_CT_02["API et application [Conteneur]"]
    n_CP_01["<b>Contexte Intentions</b><br/>[Composant : .NET]<br/><small>Cœur — épics EP-004, EP-006</small>"]
    n_CP_02["<b>Contexte Usine</b><br/>[Composant : .NET]<br/><small>Cœur — épics EP-002, EP-003</small>"]
    n_CP_03["<b>Contexte Exécution</b><br/>[Composant : .NET]<br/><small>Cœur — épics EP-007, EP-005</small>"]
    n_CP_04["<b>Contexte Validation automatisée</b><br/>[Composant : .NET]<br/><small>Cœur — épics EP-012</small>"]
    n_CP_05["<b>Contexte Décisions humaines</b><br/>[Composant : .NET]<br/><small>Cœur — épics EP-017</small>"]
    n_CP_06["<b>Contexte Livraison</b><br/>[Composant : .NET]<br/><small>Support — épics —</small>"]
    n_CP_07["<b>Contexte Modèles et coûts</b><br/>[Composant : .NET]<br/><small>Support — épics EP-008, EP-010, EP-011</small>"]
    n_CP_08["<b>Contexte Apprentissage</b><br/>[Composant : .NET]<br/><small>Support — épics EP-021</small>"]
    n_CP_09["<b>Contexte Observabilité et mesure</b><br/>[Composant : .NET]<br/><small>Support — épics —</small>"]
    n_CP_10["<b>Contexte Identité et audit</b><br/>[Composant : .NET]<br/><small>Générique — épics EP-001, EP-016</small>"]
    n_CP_11["<b>Contexte Canaux</b><br/>[Composant : .NET]<br/><small>Générique — épics —</small>"]
    n_CP_12["<b>Socle et plateforme</b><br/>[Composant : .NET]<br/><small>Ce qu'aucun contexte délimité ne réclame : socle, administration transverse, exigences de plateforme (EP-000 et les épics non rattachés par le modèle de domaine).</small>"]
  end
  style b_n_CT_02 fill:none,stroke:#888,stroke-dasharray:6 4
  n_PER_01 -->|"Soumet une intention par une issue étiquetée et décide par commande `/skwad`"| n_SYS_02
  n_PER_01 -->|"Soumet une intention par mention et décide par les boutons du fil"| n_SYS_03
  n_PER_01 -->|"Suit l'intention, éprouve la démonstration, décide depuis la page de la livraison"| n_CT_01
  n_CT_03 -->|"Journal d'exécution relu après un redémarrage (NFR-014)"| n_CT_04
  n_CT_03 -->|"Un tour d'agent par le contrat d'adaptateur (FR-172, DD-034)"| n_SYS_05
  n_SYS_05 -->|"Requêtes vers les modèles, coûts et volumes rapportés"| n_SYS_04
  n_CT_03 -->|"Environnements isolés et démonstrations créés et détruits (CON-002)"| n_SYS_07
  classDef c4person fill:#08427b,color:#fff,stroke:#052e56
  classDef c4sys fill:#1168bd,color:#fff,stroke:#0b4884
  classDef c4ext fill:#8a8a8a,color:#fff,stroke:#6b6b6b
  classDef c4container fill:#438dd5,color:#fff,stroke:#2e6295
  classDef c4component fill:#85bbf0,color:#000,stroke:#5d82a8
  classDef lcNew stroke:#2e7d32,stroke-width:4px
  classDef lcMod stroke:#ef6c00,stroke-width:3px,stroke-dasharray:5 3
  class n_PER_01 c4person
  class n_PER_02 c4person
  class n_PER_03 c4person
  class n_PER_04 c4person
  class n_SYS_02 c4ext
  class n_SYS_03 c4ext
  class n_SYS_04 c4ext
  class n_SYS_05 c4ext
  class n_SYS_06 c4ext
  class n_SYS_07 c4ext
  class n_CT_01 c4container
  class n_CT_03 c4container
  class n_CT_04 c4container
  class n_CP_01 c4component
  class n_CP_02 c4component
  class n_CP_03 c4component
  class n_CP_04 c4component
  class n_CP_05 c4component
  class n_CP_06 c4component
  class n_CP_07 c4component
  class n_CP_08 c4component
  class n_CP_09 c4component
  class n_CP_10 c4component
  class n_CP_11 c4component
  class n_CP_12 c4component
```

### Catalogue des éléments

| ID | Type | Nom | Technologie | Parent | Contextes | Équipe |
|---|---|---|---|---|---|---|
| PER-01 | personne | Porteur d'intention | — | — | — | — |
| PER-02 | personne | Concepteur d'usine | — | — | — | — |
| PER-03 | personne | Opérateur plateforme | — | — | — | — |
| PER-04 | personne | Responsable d'équipe | — | — | — | — |
| SYS-01 | système | Skwad | — | — | — | — |
| SYS-02 | système externe | GitHub | — | — | — | — |
| SYS-03 | système externe | Slack | — | — | — | — |
| SYS-04 | système externe | Fournisseurs de modèles | — | — | — | — |
| SYS-05 | système externe | Environnements d'exécution d'agents | — | — | — | — |
| SYS-06 | système externe | Fournisseur d'identité OIDC | — | — | — | — |
| SYS-07 | système externe | Moteur de conteneurs | — | — | — | — |
| CT-01 | conteneur | Interface web | React, TypeScript, Vite | Skwad | — | — |
| CT-02 | conteneur | API et application | ASP.NET Core, .NET (CON-001) | Skwad | — | — |
| CT-03 | conteneur | Moteur d'exécution | .NET | Skwad | — | — |
| CT-04 | conteneur | Base de données | base relationnelle | Skwad | — | — |
| CP-01 | composant | Contexte Intentions | .NET | API et application | CTX-01 | — |
| CP-02 | composant | Contexte Usine | .NET | API et application | CTX-02 | — |
| CP-03 | composant | Contexte Exécution | .NET | API et application | CTX-03 | — |
| CP-04 | composant | Contexte Validation automatisée | .NET | API et application | CTX-04 | — |
| CP-05 | composant | Contexte Décisions humaines | .NET | API et application | CTX-05 | — |
| CP-06 | composant | Contexte Livraison | .NET | API et application | CTX-06 | — |
| CP-07 | composant | Contexte Modèles et coûts | .NET | API et application | CTX-07 | — |
| CP-08 | composant | Contexte Apprentissage | .NET | API et application | CTX-08 | — |
| CP-09 | composant | Contexte Observabilité et mesure | .NET | API et application | CTX-09 | — |
| CP-10 | composant | Contexte Identité et audit | .NET | API et application | CTX-10 | — |
| CP-11 | composant | Contexte Canaux | .NET | API et application | CTX-11 | — |
| CP-12 | composant | Socle et plateforme | .NET | API et application | — | — |

## 5. Décisions d'architecture

| ID | Décision | Statut | Option retenue | Règle | Moteurs | Décidé par |
|---|---|---|---|---|---|---|
| [ADR-007](adr/ADR-007-le-backend-de-skwad-est-developpe-en-net-et-soumis.md) | Le backend de Skwad est développé en .NET et soumis au profil de qualité .NET de skraft-plugin. | accepté | Le backend de Skwad est développé en .NET et soumis au profil de qualité .NET de skraft-plugin. | — | — | SH-01 |
| [ADR-008](adr/ADR-008-au-mvp-l-usine-prend-en-charge-le-code-net-et-type.md) | Au MVP, l'usine prend en charge le code .NET et TypeScript ; Java suit à la 1.0 ; les autres langages sont pri | accepté | Au MVP, l'usine prend en charge le code .NET et TypeScript ; Java suit à la 1.0 ; les autres langages sont priorisés dès la 1.0 livrée. | — | — | SH-01 |
| [ADR-009](adr/ADR-009-le-profil-typescript-reprend-tous-les-seuils-de-sk.md) | Le profil TypeScript reprend tous les seuils de skraft-plugin ; les seuils provisoires de BRD_NFR-002 devienne | accepté | Le profil TypeScript reprend tous les seuils de skraft-plugin ; les seuils provisoires de BRD_NFR-002 deviennent définitifs. | — | — | SH-01 |
| [ADR-011](adr/ADR-011-configuration-de-reference-des-mesures-hote-skwad-.md) | Configuration de référence des mesures : hôte Skwad de 8 vCPU, 32 Go de RAM et 256 Go de SSD ; application de  | accepté | Configuration de référence des mesures : hôte Skwad de 8 vCPU, 32 Go de RAM et 256 Go de SSD ; application de référence .NET en couches (API web, base relationnelle, environ 50 000 lignes, environ 1 0 | — | — | SH-01 |
| [ADR-015](adr/ADR-015-la-definition-de-l-usine-processus-instructions-de.md) | La définition de l'usine (processus, instructions des agents, affectation des modèles, quality gates, limites  | accepté | La définition de l'usine (processus, instructions des agents, affectation des modèles, quality gates, limites et paramètres des projets) est déclarée dans un ou plusieurs fichiers texte versionnés dan | — | — | SH-01 |
| [ADR-019](adr/ADR-019-conservation-par-defaut-7-jours-pour-les-journaux-.md) | Conservation par défaut : 7 jours pour les journaux détaillés et les prompts ; 1 an pour les dossiers de preuv | accepté | Conservation par défaut : 7 jours pour les journaux détaillés et les prompts ; 1 an pour les dossiers de preuves et le journal d'audit. | — | — | SH-01 |
| [ADR-027](adr/ADR-027-arbitrages-des-ecarts-releves-par-la-recherche-bui.md) | Arbitrages des écarts relevés par la recherche `build-01` et des questions 10.a, 10.c, 10.f. Au MVP : règles d | accepté | Arbitrages des écarts relevés par la recherche `build-01` et des questions 10.a, 10.c, 10.f. Au MVP : règles d'affectation des modèles par portée (FR-083), import de fragments de processus (FR-084), b | — | — | SH-01 |
| [ADR-029](adr/ADR-029-arbitrages-d-ep-009-a-ep-011-ep-021-ep-018-a-ep-02.md) | Arbitrages d'EP-009 à EP-011, EP-021, EP-018 à EP-020, EP-016, des NFR restantes et de la liste de repli : rec | accepté | Arbitrages d'EP-009 à EP-011, EP-021, EP-018 à EP-020, EP-016, des NFR restantes et de la liste de repli : recommandations des questions 17.a à 22.n adoptées sans exception. Principaux points : budget | — | — | SH-01 |
| [ADR-034](adr/ADR-034-skwad-execute-les-processus-avec-son-propre-moteur.md) | Skwad exécute les processus avec son propre moteur d'exécution, développé en .NET (CON-001). Le moteur possède | accepté | Skwad exécute les processus avec son propre moteur d'exécution, développé en .NET (CON-001). Le moteur possède la boucle d'exécution, les sessions d'agent et le journal ; les environnements d'exécutio | — | — | SH-01 |
| [ADR-035](adr/ADR-035-le-graphe-d-un-processus-fr-016-est-declare-dans-u.md) | Le graphe d'un processus (FR-016) est déclaré dans un fichier DOT : la forme d'un nœud donne son type (départ, | accepté | Le graphe d'un processus (FR-016) est déclaré dans un fichier DOT : la forme d'un nœud donne son type (départ, fin, étape agent, commande déterministe, décision humaine, condition, départ en parallèle | — | — | SH-01 |
| [ADR-036](adr/ADR-036-le-journal-d-une-execution-est-en-ajout-seul-et-fa.md) | Le journal d'une exécution est en ajout seul et fait foi ; la base de données n'en est qu'une projection pour  | accepté | Le journal d'une exécution est en ajout seul et fait foi ; la base de données n'en est qu'une projection pour les listes, la chronologie, les coûts et la recherche. Chaque étape y enregistre son entré | — | — | SH-01 |
| [ADR-037](adr/ADR-037-les-garanties-sont-portees-par-le-moteur-pas-par-l.md) | Les garanties sont portées par le moteur, pas par le graphe. Chaque action d'un agent traverse, dans cet ordre | accepté | Les garanties sont portées par le moteur, pas par le graphe. Chaque action d'un agent traverse, dans cet ordre : les contrôles déclarés par la définition de l'usine, les garde-fous du moteur, la permi | — | — | SH-01 |
| [ADR-038](adr/ADR-038-le-resultat-de-chaque-etape-agent-est-contraint-pa.md) | Le résultat de chaque étape agent est contraint par un schéma déclaré (FR-082) et validé par le moteur, que l' | accepté | Le résultat de chaque étape agent est contraint par un schéma déclaré (FR-082) et validé par le moteur, que l'environnement d'agents sache ou non imposer une sortie structurée. Une réponse hors schéma | — | — | SH-01 |
| [ADR-039](adr/ADR-039-le-referentiel-skraft-plugin-s-execute-nativement-.md) | Le référentiel skraft-plugin s'exécute nativement sur le moteur : ses agents, ses skills et leur enchaînement  | accepté | Le référentiel skraft-plugin s'exécute nativement sur le moteur : ses agents, ses skills et leur enchaînement sont repris tels quels dans la définition fournie par Skwad (FR-015) ; ses scripts d'état, | — | — | SH-01 |
| [ADR-040](adr/ADR-040-le-decoupage-du-mvp-en-contextes-bornes-avec-leurs.md) | Le découpage du MVP en contextes bornés, avec leurs agrégats, commandes, requêtes et événements, est tenu dans | accepté | Le découpage du MVP en contextes bornés, avec leurs agrégats, commandes, requêtes et événements, est tenu dans un document compagnon, `skwad-prd-domain-model.md`. Ce document ne crée aucune exigence : | — | — | SH-01 |
| [ADR-042](adr/ADR-042-un-epic-ep-000-socle-de-la-plateforme-et-moteur-d-.md) | Un épic EP-000 « Socle de la plateforme et moteur d'exécution » est créé et construit avant tous les autres :  | accepté | Un épic EP-000 « Socle de la plateforme et moteur d'exécution » est créé et construit avant tous les autres : il réalise CON-001, CON-002, NFR-009, NFR-023 et DD-034 à DD-037, sans exigence BRD MUST.  | — | — | SH-01 |
| [ADR-043](adr/ADR-043-chaque-nfr-du-prd-est-rattachee-a-un-seul-epic-cel.md) | Chaque NFR du PRD est rattachée à un seul épic, celui dont les stories la vérifient ; les NFR transverses (qua | accepté | Chaque NFR du PRD est rattachée à un seul épic, celui dont les stories la vérifient ; les NFR transverses (qualité du code de Skwad, résilience, API, installation, authentification, observabilité, bil | — | — | SH-01 |
| [ADR-046](adr/ADR-046-dans-ep-008-le-contrat-d-adaptateur-d-un-environne.md) | Dans EP-008, le contrat d'adaptateur d'un environnement d'exécution d'agents (DD-034) est la première story ;  | accepté | Dans EP-008, le contrat d'adaptateur d'un environnement d'exécution d'agents (DD-034) est la première story ; chaque environnement fait ensuite l'objet d'une story distincte, vérifiée par la suite de  | — | — | SH-01 |
| [ADR-047](adr/ADR-047-toute-vue-de-visualisation-de-skwad-graphe-d-un-pr.md) | Toute vue de visualisation de Skwad (graphe d'un processus, graphe et chronologie d'une exécution, file des dé | accepté | Toute vue de visualisation de Skwad (graphe d'un processus, graphe et chronologie d'une exécution, file des décisions, page d'une livraison, indicateurs) est construite pour s'afficher à deux endroits | — | — | SH-01 |
| [ADR-048](adr/ADR-048-dd-035-a-dd-038-sont-precisees-apres-relecture-le-.md) | DD-035 à DD-038 sont précisées après relecture, le 2026-11-14, de la documentation et du code publics de trois | accepté | DD-035 à DD-038 sont précisées après relecture, le 2026-11-14, de la documentation et du code publics de trois solutions open source de référence dans leur état du 2026-11-13 : types de nœuds complets | — | — | SH-01 |
| [ADR-049](adr/ADR-049-les-etapes-paralleles-et-l-appel-d-un-processus-pa.md) | Les étapes parallèles et l'appel d'un processus par un autre sont livrés au MVP (FR-295 à FR-298, AC-444 à AC- | accepté | Les étapes parallèles et l'appel d'un processus par un autre sont livrés au MVP (FR-295 à FR-298, AC-444 à AC-451), dans EP-002 pour leur déclaration et EP-007 pour leur exécution, au lot L2 ; DD-027, | — | — | SH-01 |
| [ADR-050](adr/ADR-050-la-pause-fr-299-les-consignes-de-pilotage-fr-300-f.md) | La pause (FR-299), les consignes de pilotage (FR-300, FR-301) et l'arrêt global des exécutions avec blocage de | accepté | La pause (FR-299), les consignes de pilotage (FR-300, FR-301) et l'arrêt global des exécutions avec blocage des démarrages (FR-302, FR-303) sont spécifiés pour la 1.0 dans EP-007, sans changer le péri | — | — | SH-01 |

## 6. Allocation des exigences fonctionnelles

| FR | Priorité | Release | Éléments |
|---|---|---|---|
| FR-147 | Must | REL-MVP | CP-10 Contexte Identité et audit |
| FR-148 | Must | REL-MVP | CP-10 Contexte Identité et audit |
| FR-149 | Must | REL-MVP | CP-10 Contexte Identité et audit |
| FR-150 | Must | REL-MVP | CP-10 Contexte Identité et audit |
| FR-151 | Must | REL-MVP | CP-10 Contexte Identité et audit |
| FR-152 | Must | REL-MVP | CP-10 Contexte Identité et audit |
| FR-153 | Must | REL-MVP | CP-10 Contexte Identité et audit |
| FR-154 | Must | REL-MVP | CP-10 Contexte Identité et audit |
| FR-155 | Must | REL-MVP | CP-10 Contexte Identité et audit |
| FR-156 | Must | REL-MVP | CP-10 Contexte Identité et audit |
| FR-157 | Must | REL-MVP | CP-10 Contexte Identité et audit |
| FR-158 | Must | REL-MVP | CP-10 Contexte Identité et audit |
| FR-159 | Must | REL-MVP | CP-10 Contexte Identité et audit |
| FR-160 | Must | REL-MVP | CP-10 Contexte Identité et audit |
| FR-161 | Must | REL-MVP | CP-10 Contexte Identité et audit |
| FR-162 | Must | REL-MVP | CP-10 Contexte Identité et audit |
| FR-163 | Must | REL-MVP | CP-10 Contexte Identité et audit |
| FR-164 | Must | REL-MVP | CP-10 Contexte Identité et audit |
| FR-165 | Must | REL-MVP | CP-10 Contexte Identité et audit |
| FR-166 | Must | REL-MVP | CP-10 Contexte Identité et audit |
| FR-167 | Must | REL-MVP | CP-10 Contexte Identité et audit |
| FR-168 | Must | REL-MVP | CP-10 Contexte Identité et audit |
| FR-169 | Must | REL-MVP | CP-10 Contexte Identité et audit |
| FR-170 | Must | REL-MVP | CP-10 Contexte Identité et audit |
| FR-171 | Must | REL-MVP | CP-10 Contexte Identité et audit |
| FR-014 | Must | REL-MVP | CP-02 Contexte Usine |
| FR-015 | Must | REL-MVP | CP-02 Contexte Usine |
| FR-016 | Must | REL-MVP | CP-02 Contexte Usine |
| FR-017 | Must | REL-MVP | CP-02 Contexte Usine |
| FR-018 | Must | REL-MVP | CP-02 Contexte Usine |
| FR-019 | Must | REL-MVP | CP-02 Contexte Usine |
| FR-020 | Must | REL-MVP | CP-02 Contexte Usine |
| FR-021 | Must | REL-MVP | CP-02 Contexte Usine |
| FR-022 | Must | REL-MVP | CP-02 Contexte Usine |
| FR-023 | Must | REL-MVP | CP-02 Contexte Usine |
| FR-024 | Must | REL-MVP | CP-02 Contexte Usine |
| FR-025 | Must | REL-MVP | CP-02 Contexte Usine |
| FR-026 | Must | REL-MVP | CP-02 Contexte Usine |
| FR-027 | Must | REL-MVP | CP-02 Contexte Usine |
| FR-028 | Must | REL-MVP | CP-02 Contexte Usine |
| FR-029 | Must | REL-MVP | CP-02 Contexte Usine |
| FR-030 | Must | REL-MVP | CP-02 Contexte Usine |
| FR-081 | Must | REL-MVP | CP-02 Contexte Usine |
| FR-082 | Must | REL-MVP | CP-02 Contexte Usine |
| FR-083 | Must | REL-MVP | CP-02 Contexte Usine |
| FR-084 | Must | REL-MVP | CP-02 Contexte Usine |
| FR-085 | Must | REL-MVP | CP-02 Contexte Usine |
| FR-086 | Must | REL-MVP | CP-02 Contexte Usine |
| FR-281 | Must | REL-MVP | CP-02 Contexte Usine |
| FR-295 | Must | REL-MVP | CP-02 Contexte Usine |
| FR-297 | Must | REL-MVP | CP-02 Contexte Usine |
| FR-032 | Must | REL-MVP | CP-02 Contexte Usine |
| FR-033 | Must | REL-MVP | CP-02 Contexte Usine |
| FR-034 | Must | REL-MVP | CP-02 Contexte Usine |
| FR-035 | Must | REL-MVP | CP-02 Contexte Usine |
| FR-036 | Must | REL-MVP | CP-02 Contexte Usine |
| FR-037 | Must | REL-MVP | CP-02 Contexte Usine |
| FR-001 | Must | REL-MVP | CP-01 Contexte Intentions |
| FR-002 | Must | REL-MVP | CP-01 Contexte Intentions |
| FR-003 | Must | REL-MVP | CP-01 Contexte Intentions |
| FR-004 | Must | REL-MVP | CP-01 Contexte Intentions |
| FR-005 | Must | REL-MVP | CP-01 Contexte Intentions |
| FR-006 | Must | REL-MVP | CP-01 Contexte Intentions |
| FR-007 | Must | REL-MVP | CP-01 Contexte Intentions |
| FR-008 | Must | REL-MVP | CP-01 Contexte Intentions |
| FR-009 | Must | REL-MVP | CP-01 Contexte Intentions |
| FR-010 | Must | REL-MVP | CP-01 Contexte Intentions |
| FR-011 | Must | REL-MVP | CP-01 Contexte Intentions |
| FR-012 | Must | REL-MVP | CP-01 Contexte Intentions |
| FR-013 | Must | REL-MVP | CP-01 Contexte Intentions |
| FR-031 | Must | REL-MVP | CP-01 Contexte Intentions |
| FR-055 | Must | REL-MVP | CP-03 Contexte Exécution |
| FR-056 | Must | REL-MVP | CP-03 Contexte Exécution |
| FR-057 | Must | REL-MVP | CP-03 Contexte Exécution |
| FR-058 | Must | REL-MVP | CP-03 Contexte Exécution |
| FR-059 | Must | REL-MVP | CP-03 Contexte Exécution |
| FR-060 | Must | REL-MVP | CP-03 Contexte Exécution |
| FR-061 | Must | REL-MVP | CP-03 Contexte Exécution |
| FR-062 | Must | REL-MVP | CP-03 Contexte Exécution |
| FR-038 | Must | REL-MVP | CP-01 Contexte Intentions |
| FR-039 | Must | REL-MVP | CP-01 Contexte Intentions |
| FR-040 | Must | REL-MVP | CP-01 Contexte Intentions |
| FR-041 | Must | REL-MVP | CP-01 Contexte Intentions |
| FR-042 | Must | REL-MVP | CP-01 Contexte Intentions |
| FR-043 | Must | REL-MVP | CP-01 Contexte Intentions |
| FR-044 | Must | REL-MVP | CP-01 Contexte Intentions |
| FR-045 | Must | REL-MVP | CP-01 Contexte Intentions |
| FR-046 | Must | REL-MVP | CP-03 Contexte Exécution |
| FR-047 | Must | REL-MVP | CP-03 Contexte Exécution |
| FR-048 | Must | REL-MVP | CP-03 Contexte Exécution |
| FR-049 | Must | REL-MVP | CP-03 Contexte Exécution |
| FR-050 | Must | REL-MVP | CP-03 Contexte Exécution |
| FR-051 | Must | REL-MVP | CP-03 Contexte Exécution |
| FR-052 | Must | REL-MVP | CP-03 Contexte Exécution |
| FR-053 | Must | REL-MVP | CP-03 Contexte Exécution |
| FR-054 | Must | REL-MVP | CP-03 Contexte Exécution |
| FR-296 | Must | REL-MVP | CP-03 Contexte Exécution |
| FR-298 | Must | REL-MVP | CP-03 Contexte Exécution |
| FR-172 | Must | REL-MVP | CP-07 Contexte Modèles et coûts |
| FR-173 | Must | REL-MVP | CP-07 Contexte Modèles et coûts |
| FR-174 | Must | REL-MVP | CP-07 Contexte Modèles et coûts |
| FR-175 | Must | REL-MVP | CP-07 Contexte Modèles et coûts |
| FR-176 | Must | REL-MVP | CP-07 Contexte Modèles et coûts |
| FR-177 | Must | REL-MVP | CP-07 Contexte Modèles et coûts |
| FR-178 | Must | REL-MVP | CP-07 Contexte Modèles et coûts |
| FR-179 | Must | REL-MVP | CP-07 Contexte Modèles et coûts |
| FR-180 | Must | REL-MVP | CP-07 Contexte Modèles et coûts |
| FR-181 | Must | REL-MVP | CP-07 Contexte Modèles et coûts |
| FR-182 | Must | REL-MVP | CP-07 Contexte Modèles et coûts |
| FR-183 | Must | REL-MVP | CP-07 Contexte Modèles et coûts |
| FR-184 | Must | REL-MVP | CP-07 Contexte Modèles et coûts |
| FR-185 | Must | REL-MVP | CP-07 Contexte Modèles et coûts |
| FR-186 | Must | REL-MVP | CP-07 Contexte Modèles et coûts |
| FR-187 | Must | REL-MVP | CP-07 Contexte Modèles et coûts |
| FR-188 | Must | REL-MVP | CP-07 Contexte Modèles et coûts |
| FR-189 | Must | REL-MVP | CP-07 Contexte Modèles et coûts |
| FR-190 | Must | REL-MVP | CP-07 Contexte Modèles et coûts |
| FR-191 | Must | REL-MVP | CP-07 Contexte Modèles et coûts |
| FR-283 | Must | REL-MVP | CP-07 Contexte Modèles et coûts |
| FR-284 | Must | REL-MVP | CP-07 Contexte Modèles et coûts |
| FR-192 | Must | REL-MVP | CP-12 Socle et plateforme |
| FR-193 | Must | REL-MVP | CP-12 Socle et plateforme |
| FR-194 | Must | REL-MVP | CP-12 Socle et plateforme |
| FR-195 | Must | REL-MVP | CP-12 Socle et plateforme |
| FR-196 | Must | REL-MVP | CP-12 Socle et plateforme |
| FR-197 | Must | REL-MVP | CP-12 Socle et plateforme |
| FR-198 | Must | REL-MVP | CP-07 Contexte Modèles et coûts |
| FR-199 | Must | REL-MVP | CP-07 Contexte Modèles et coûts |
| FR-200 | Must | REL-MVP | CP-07 Contexte Modèles et coûts |
| FR-201 | Must | REL-MVP | CP-07 Contexte Modèles et coûts |
| FR-202 | Must | REL-MVP | CP-07 Contexte Modèles et coûts |
| FR-203 | Must | REL-MVP | CP-07 Contexte Modèles et coûts |
| FR-204 | Must | REL-MVP | CP-07 Contexte Modèles et coûts |
| FR-205 | Must | REL-MVP | CP-07 Contexte Modèles et coûts |
| FR-206 | Must | REL-MVP | CP-07 Contexte Modèles et coûts |
| FR-207 | Must | REL-MVP | CP-07 Contexte Modèles et coûts |
| FR-208 | Must | REL-MVP | CP-07 Contexte Modèles et coûts |
| FR-209 | Must | REL-MVP | CP-07 Contexte Modèles et coûts |
| FR-210 | Must | REL-MVP | CP-07 Contexte Modèles et coûts |
| FR-211 | Must | REL-MVP | CP-07 Contexte Modèles et coûts |
| FR-212 | Must | REL-MVP | CP-07 Contexte Modèles et coûts |
| FR-213 | Must | REL-MVP | CP-07 Contexte Modèles et coûts |
| FR-214 | Must | REL-MVP | CP-07 Contexte Modèles et coûts |
| FR-215 | Must | REL-MVP | CP-07 Contexte Modèles et coûts |
| FR-216 | Must | REL-MVP | CP-07 Contexte Modèles et coûts |
| FR-285 | Must | REL-MVP | CP-07 Contexte Modèles et coûts |
| FR-286 | Must | REL-MVP | CP-07 Contexte Modèles et coûts |
| FR-287 | Must | REL-MVP | CP-07 Contexte Modèles et coûts |
| FR-294 | Must | REL-MVP | CP-07 Contexte Modèles et coûts |
| FR-063 | Must | REL-MVP | CP-04 Contexte Validation automatisée |
| FR-064 | Must | REL-MVP | CP-04 Contexte Validation automatisée |
| FR-065 | Must | REL-MVP | CP-04 Contexte Validation automatisée |
| FR-066 | Must | REL-MVP | CP-04 Contexte Validation automatisée |
| FR-067 | Must | REL-MVP | CP-04 Contexte Validation automatisée |
| FR-068 | Must | REL-MVP | CP-04 Contexte Validation automatisée |
| FR-069 | Must | REL-MVP | CP-04 Contexte Validation automatisée |
| FR-070 | Must | REL-MVP | CP-04 Contexte Validation automatisée |
| FR-071 | Must | REL-MVP | CP-04 Contexte Validation automatisée |
| FR-072 | Must | REL-MVP | CP-04 Contexte Validation automatisée |
| FR-073 | Must | REL-MVP | CP-04 Contexte Validation automatisée |
| FR-074 | Must | REL-MVP | CP-04 Contexte Validation automatisée |
| FR-075 | Must | REL-MVP | CP-04 Contexte Validation automatisée |
| FR-076 | Must | REL-MVP | CP-04 Contexte Validation automatisée |
| FR-077 | Must | REL-MVP | CP-04 Contexte Validation automatisée |
| FR-078 | Must | REL-MVP | CP-04 Contexte Validation automatisée |
| FR-079 | Must | REL-MVP | CP-04 Contexte Validation automatisée |
| FR-080 | Must | REL-MVP | CP-04 Contexte Validation automatisée |
| FR-087 | Must | REL-MVP | CP-12 Socle et plateforme |
| FR-088 | Must | REL-MVP | CP-12 Socle et plateforme |
| FR-089 | Must | REL-MVP | CP-12 Socle et plateforme |
| FR-090 | Must | REL-MVP | CP-12 Socle et plateforme |
| FR-091 | Must | REL-MVP | CP-12 Socle et plateforme |
| FR-092 | Must | REL-MVP | CP-12 Socle et plateforme |
| FR-093 | Must | REL-MVP | CP-12 Socle et plateforme |
| FR-094 | Must | REL-MVP | CP-12 Socle et plateforme |
| FR-095 | Must | REL-MVP | CP-12 Socle et plateforme |
| FR-096 | Must | REL-MVP | CP-12 Socle et plateforme |
| FR-097 | Must | REL-MVP | CP-12 Socle et plateforme |
| FR-098 | Must | REL-MVP | CP-12 Socle et plateforme |
| FR-099 | Must | REL-MVP | CP-12 Socle et plateforme |
| FR-100 | Must | REL-MVP | CP-12 Socle et plateforme |
| FR-101 | Must | REL-MVP | CP-12 Socle et plateforme |
| FR-102 | Must | REL-MVP | CP-12 Socle et plateforme |
| FR-103 | Must | REL-MVP | CP-12 Socle et plateforme |
| FR-104 | Must | REL-MVP | CP-12 Socle et plateforme |
| FR-105 | Must | REL-MVP | CP-12 Socle et plateforme |
| FR-106 | Must | REL-MVP | CP-12 Socle et plateforme |
| FR-107 | Must | REL-MVP | CP-12 Socle et plateforme |
| FR-108 | Must | REL-MVP | CP-12 Socle et plateforme |
| FR-109 | Must | REL-MVP | CP-12 Socle et plateforme |
| FR-110 | Must | REL-MVP | CP-12 Socle et plateforme |
| FR-111 | Must | REL-MVP | CP-12 Socle et plateforme |
| FR-112 | Must | REL-MVP | CP-12 Socle et plateforme |
| FR-113 | Must | REL-MVP | CP-12 Socle et plateforme |
| FR-114 | Must | REL-MVP | CP-12 Socle et plateforme |
| FR-115 | Must | REL-MVP | CP-12 Socle et plateforme |
| FR-116 | Must | REL-MVP | CP-12 Socle et plateforme |
| FR-117 | Must | REL-MVP | CP-12 Socle et plateforme |
| FR-118 | Must | REL-MVP | CP-12 Socle et plateforme |
| FR-119 | Must | REL-MVP | CP-12 Socle et plateforme |
| FR-120 | Must | REL-MVP | CP-12 Socle et plateforme |
| FR-282 | Must | REL-MVP | CP-12 Socle et plateforme |
| FR-267 | Must | REL-MVP | CP-10 Contexte Identité et audit |
| FR-268 | Must | REL-MVP | CP-10 Contexte Identité et audit |
| FR-269 | Must | REL-MVP | CP-10 Contexte Identité et audit |
| FR-270 | Must | REL-MVP | CP-10 Contexte Identité et audit |
| FR-271 | Must | REL-MVP | CP-10 Contexte Identité et audit |
| FR-272 | Must | REL-MVP | CP-10 Contexte Identité et audit |
| FR-273 | Must | REL-MVP | CP-10 Contexte Identité et audit |
| FR-274 | Must | REL-MVP | CP-10 Contexte Identité et audit |
| FR-275 | Must | REL-MVP | CP-10 Contexte Identité et audit |
| FR-276 | Must | REL-MVP | CP-10 Contexte Identité et audit |
| FR-277 | Must | REL-MVP | CP-10 Contexte Identité et audit |
| FR-278 | Must | REL-MVP | CP-10 Contexte Identité et audit |
| FR-279 | Must | REL-MVP | CP-10 Contexte Identité et audit |
| FR-280 | Must | REL-MVP | CP-10 Contexte Identité et audit |
| FR-293 | Must | REL-MVP | CP-10 Contexte Identité et audit |
| FR-121 | Must | REL-MVP | CP-05 Contexte Décisions humaines |
| FR-122 | Must | REL-MVP | CP-05 Contexte Décisions humaines |
| FR-123 | Must | REL-MVP | CP-05 Contexte Décisions humaines |
| FR-124 | Must | REL-MVP | CP-05 Contexte Décisions humaines |
| FR-125 | Must | REL-MVP | CP-05 Contexte Décisions humaines |
| FR-126 | Must | REL-MVP | CP-05 Contexte Décisions humaines |
| FR-127 | Must | REL-MVP | CP-05 Contexte Décisions humaines |
| FR-128 | Must | REL-MVP | CP-05 Contexte Décisions humaines |
| FR-129 | Must | REL-MVP | CP-05 Contexte Décisions humaines |
| FR-130 | Must | REL-MVP | CP-05 Contexte Décisions humaines |
| FR-131 | Must | REL-MVP | CP-05 Contexte Décisions humaines |
| FR-132 | Must | REL-MVP | CP-05 Contexte Décisions humaines |
| FR-133 | Must | REL-MVP | CP-05 Contexte Décisions humaines |
| FR-134 | Must | REL-MVP | CP-05 Contexte Décisions humaines |
| FR-135 | Must | REL-MVP | CP-05 Contexte Décisions humaines |
| FR-136 | Must | REL-MVP | CP-05 Contexte Décisions humaines |
| FR-137 | Must | REL-MVP | CP-05 Contexte Décisions humaines |
| FR-138 | Must | REL-MVP | CP-05 Contexte Décisions humaines |
| FR-139 | Must | REL-MVP | CP-05 Contexte Décisions humaines |
| FR-140 | Must | REL-MVP | CP-05 Contexte Décisions humaines |
| FR-141 | Must | REL-MVP | CP-05 Contexte Décisions humaines |
| FR-142 | Must | REL-MVP | CP-05 Contexte Décisions humaines |
| FR-143 | Must | REL-MVP | CP-05 Contexte Décisions humaines |
| FR-144 | Must | REL-MVP | CP-05 Contexte Décisions humaines |
| FR-145 | Must | REL-MVP | CP-05 Contexte Décisions humaines |
| FR-146 | Must | REL-MVP | CP-05 Contexte Décisions humaines |
| FR-240 | Must | REL-MVP | CP-12 Socle et plateforme |
| FR-241 | Must | REL-MVP | CP-12 Socle et plateforme |
| FR-242 | Must | REL-MVP | CP-12 Socle et plateforme |
| FR-243 | Must | REL-MVP | CP-12 Socle et plateforme |
| FR-244 | Must | REL-MVP | CP-12 Socle et plateforme |
| FR-245 | Must | REL-MVP | CP-12 Socle et plateforme |
| FR-246 | Must | REL-MVP | CP-12 Socle et plateforme |
| FR-247 | Must | REL-MVP | CP-12 Socle et plateforme |
| FR-248 | Must | REL-MVP | CP-12 Socle et plateforme |
| FR-250 | Must | REL-MVP | CP-12 Socle et plateforme |
| FR-251 | Must | REL-MVP | CP-12 Socle et plateforme |
| FR-252 | Must | REL-MVP | CP-12 Socle et plateforme |
| FR-253 | Must | REL-MVP | CP-12 Socle et plateforme |
| FR-254 | Must | REL-MVP | CP-12 Socle et plateforme |
| FR-255 | Must | REL-MVP | CP-12 Socle et plateforme |
| FR-256 | Must | REL-MVP | CP-12 Socle et plateforme |
| FR-257 | Must | REL-MVP | CP-12 Socle et plateforme |
| FR-258 | Must | REL-MVP | CP-12 Socle et plateforme |
| FR-259 | Must | REL-MVP | CP-12 Socle et plateforme |
| FR-260 | Must | REL-MVP | CP-12 Socle et plateforme |
| FR-261 | Must | REL-MVP | CP-12 Socle et plateforme |
| FR-262 | Must | REL-MVP | CP-12 Socle et plateforme |
| FR-263 | Must | REL-MVP | CP-12 Socle et plateforme |
| FR-264 | Must | REL-MVP | CP-12 Socle et plateforme |
| FR-265 | Must | REL-MVP | CP-12 Socle et plateforme |
| FR-266 | Must | REL-MVP | CP-12 Socle et plateforme |
| FR-288 | Must | REL-MVP | CP-12 Socle et plateforme |
| FR-289 | Must | REL-MVP | CP-12 Socle et plateforme |
| FR-290 | Must | REL-MVP | CP-12 Socle et plateforme |
| FR-291 | Must | REL-MVP | CP-12 Socle et plateforme |
| FR-292 | Must | REL-MVP | CP-12 Socle et plateforme |
| FR-217 | Must | REL-MVP | CP-08 Contexte Apprentissage |
| FR-218 | Must | REL-MVP | CP-08 Contexte Apprentissage |
| FR-219 | Must | REL-MVP | CP-08 Contexte Apprentissage |
| FR-220 | Must | REL-MVP | CP-08 Contexte Apprentissage |
| FR-221 | Must | REL-MVP | CP-08 Contexte Apprentissage |
| FR-222 | Must | REL-MVP | CP-08 Contexte Apprentissage |
| FR-223 | Must | REL-MVP | CP-08 Contexte Apprentissage |
| FR-224 | Must | REL-MVP | CP-08 Contexte Apprentissage |
| FR-225 | Must | REL-MVP | CP-08 Contexte Apprentissage |
| FR-226 | Must | REL-MVP | CP-08 Contexte Apprentissage |
| FR-227 | Must | REL-MVP | CP-08 Contexte Apprentissage |
| FR-228 | Must | REL-MVP | CP-08 Contexte Apprentissage |
| FR-229 | Must | REL-MVP | CP-08 Contexte Apprentissage |
| FR-230 | Must | REL-MVP | CP-08 Contexte Apprentissage |
| FR-231 | Must | REL-MVP | CP-08 Contexte Apprentissage |
| FR-232 | Must | REL-MVP | CP-08 Contexte Apprentissage |
| FR-233 | Must | REL-MVP | CP-08 Contexte Apprentissage |
| FR-234 | Must | REL-MVP | CP-08 Contexte Apprentissage |
| FR-235 | Must | REL-MVP | CP-08 Contexte Apprentissage |
| FR-236 | Must | REL-MVP | CP-08 Contexte Apprentissage |
| FR-237 | Must | REL-MVP | CP-08 Contexte Apprentissage |
| FR-238 | Must | REL-MVP | CP-08 Contexte Apprentissage |
| FR-239 | Must | REL-MVP | CP-08 Contexte Apprentissage |
| FR-299 | Should | REL-1.0 | CP-03 Contexte Exécution |
| FR-300 | Should | REL-1.0 | CP-03 Contexte Exécution |
| FR-301 | Should | REL-1.0 | CP-03 Contexte Exécution |
| FR-302 | Should | REL-1.0 | CP-03 Contexte Exécution |
| FR-303 | Should | REL-1.0 | CP-03 Contexte Exécution |
| FR-249 | Should | REL-1.0 | CP-12 Socle et plateforme |

## 7. Réponses aux exigences non fonctionnelles

| NFR | Cible | Tactiques | Éléments | ADR | Vérification | Étape |
|---|---|---|---|---|---|---|
| NFR-001 | p95 ≤ 2 s. | — | — | — | test de charge — Test de charge instrumenté. — condition : 50 exécutions simultanées sur la configuration de référence (NFR-004). | tests |
| NFR-002 | p95 ≤ 30 s. | — | — | — | monitoring — Mesure instrumentée sur l'échantillon. — condition : Canaux GitHub et Slack disponibles ; échantillon d'au moins 100 intentions de test. | recette |
| NFR-003 | p90 ≤ 15 min. | — | — | — | fitness function — Mesure sur les exécutions de la suite de référence. — condition : Application de référence .NET de DD-011, démonstration provisionnée sur l'hôte Skwad. | tests |
| NFR-029 | p95 ≤ 30 s ; sur Slack, prise en compte visible du clic (boutons désactivés ou remplacés) en 3 s au plus, délai de réponse imposé par Slack aux interactions. | — | — | — | monitoring — Mesure instrumentée sur l'échantillon. — condition : Canaux GitHub et Slack disponibles ; échantillon d'au moins 100 décisions de test réparties entre les canaux. | recette |
| NFR-042 | p95 ≤ 5 s. | — | — | — | test de charge — Test de charge instrumenté, commun avec NFR-001. — condition : 50 exécutions simultanées sur la configuration de référence (DD-011, NFR-004), sans dégrader NFR-001. | tests |
| NFR-043 | p95 ≤ 30 s, comme NFR-002 et NFR-029. | — | — | — | fitness function — Tests de bout en bout instrumentés. — condition : Configuration de référence ; canaux disponibles. | tests |
| NFR-045 | p90 ≤ 30 min. | — | — | — | fitness function — Test de bout en bout sur 20 déclenchements. — condition : Configuration de référence (DD-011) ; étape d'analyse de référence ; fournisseur simulé à latence fixe. | tests |
| NFR-048 | 15 min au plus au 95e centile. | — | — | — | fitness function — Test automatisé de bout en bout sur la configuration de référence. — condition : Configuration de référence (DD-011), 50 exécutions simultanées (NFR-004), 12 mois de données sur 10 équipes. | tests |
| NFR-014 | 100 % des exécutions reprises ; zéro décision perdue ; service repris en 15 min au plus après le redémarrage. | — | — | — | test de restauration — Test d'injection de panne. — condition : Arrêt brutal de l'instance pendant 50 exécutions actives sur la configuration de référence (DD-011). | tests |
| NFR-015 | Au plus 3 nouvelles tentatives à délai croissant ; interruption après 3 occurrences du même échec non transitoire ; zéro écriture Git ou publication sur un canal rejouée implicitement. | — | — | — | fitness function — Tests d'injection d'erreurs. — condition : Erreurs simulées des fournisseurs de modèles, de GitHub et de Slack. | tests |
| NFR-016 | Zéro environnement orphelin 1 h après le redémarrage. | — | — | — | test de restauration — Test d'injection de panne. — condition : Arrêt brutal de l'instance pendant 50 exécutions actives. | tests |
| NFR-030 | 100 % des relances publiées dans les 15 min suivant l'échéance, ou dans les 15 min suivant la reprise du service si l'instance était arrêtée ; zéro relance manquée ou publiée deux fois. | — | — | — | test de restauration — Test automatisé avec horloge simulée et injection de panne. — condition : 100 demandes de validation de test sur horloge simulée, dont 10 avec un arrêt brutal de l'instance couvrant l'échéance. | tests |
| NFR-046 | Zéro écart, y compris après un redémarrage de l'instance pendant l'enregistrement (NFR-014). | — | — | — | test de restauration — Test de rapprochement automatisé. — condition : Campagne de 200 décisions et exécutions avec redémarrages provoqués. | tests |
| NFR-049 | Zéro écart. | — | — | — | fitness function — Test en intégration continue ; contrôle par le mainteneur produit sur les exports pilotes avant le 2027-02-15. — condition : Jeu d'essai couvrant tous les critères d'EP-018 à EP-020 (AC-359 à AC-398) ; données réelles des instances pilotes sur la fenêtre de GOAL-001. | intégration |
| NFR-011 | 100 % des constats résolus, toutes sévérités, dans les couches domaine et application ; ≥ 80 % des constats résolus dans les autres couches ; zéro constat de sévérité élevée ou critique dans toutes les couches ; profil couvrant au minimum les catégories de l'OWASP Top 10 pour .NET et TypeScript ; aucune dérogation. | — | — | — | fitness function — Analyse exécutée par l'usine ; résultat consigné dans le dossier de preuves. — condition : Chaque livraison candidate ; constats présents sur la révision d'origine classés hérités (BRD_BR-005) ; couches identifiées comme pour NFR-007 et NFR-008. | tests |
| NFR-017 | Zéro. | — | — | — | test de sécurité — Tests d'intrusion automatisés à chaque version. — condition : Campagne de tests d'évasion sur la configuration de référence, avec 50 exécutions simultanées. | tests |
| NFR-018 | Zéro ; zéro. | — | — | — | analyse statique — Inspection du stockage et recherche des valeurs de test dans toutes les sorties. — condition : Secrets de test injectés dans des exécutions de la suite de référence. | tests |
| NFR-019 | Zéro. | — | — | — | fitness function — Test réseau automatisé. — condition : Campagne de tentatives vers des destinations non déclarées. | tests |
| NFR-020 | Zéro. | — | — | — | analyse statique — Inspection automatisée. — condition : Inspection des environnements de toutes les étapes de la suite de référence. | tests |
| NFR-022 | Zéro ; une vulnérabilité présente sur la révision d'origine est classée héritée et donne lieu à une intention de correction (FR-076). | — | — | — | fitness function — Analyse de composition logicielle exécutée par l'usine, consignée dans le dossier de preuves. — condition : Chaque livraison candidate .NET et TypeScript. | tests |
| NFR-026 | Zéro ; zéro. | — | — | — | test de sécurité — Tests d'accès automatisés dans la suite de référence ; test d'intrusion avant l'ouverture aux équipes pilotes. — condition : Démonstrations sur l'hôte Skwad et sur une infrastructure déclarée ; requêtes d'utilisateurs non authentifiés, de membres d'autres projets, de liens expirés ou révoqués. | recette |
| NFR-028 | Zéro. | — | — | — | revue — Tests d'injection de concurrence ; contrôle d'un échantillon de fusions du pilote. — condition : Commits injectés sur la branche cible et sur la branche dédiée entre l'acceptation et la fusion ; branche cible protégée avec l'exigence d'être à jour avant fusion, condition sous laquelle le seuil zéro est garanti. Hors de cette condition, une fusion sur une base périmée due à la fenêtre résiduelle (R | recette |
| NFR-031 | Zéro. | — | — | — | fitness function — Suite de tests négatifs automatisés exécutée par l'intégration continue de Skwad. — condition : Chaque version publiée ; cas couverts : compte non associé, utilisateur non habilité, message libre, relecture de la demande de fusion, commentaire modifié, bouton d'un message antérieur, rejet sans catégorie ou sans texte, événement reçu deux fois, décision après une décision déjà enregistrée. | intégration |
| NFR-032 | Zéro, hors vérification de santé et points de réception des événements des canaux, authentifiés par signature (NFR-036) ; authentification par fournisseur OIDC de l'organisation ou par compte local avec second facteur. | — | — | — | fitness function — Tests automatisés couvrant 100 % des points d'accès. — condition : Chaque version publiée. | tests |
| NFR-033 | Zéro, sur une suite de tests d'autorisation couvrant 100 % des points d'accès, des rôles de la matrice et des canaux. | — | — | — | fitness function — Tests d'autorisation automatisés à chaque version. — condition : Instance comportant au moins deux équipes. | tests |
| NFR-034 | Zéro, y compris par l'opérateur plateforme ; seule la purge à l'échéance de conservation (NFR-013) retire des entrées. | — | — | — | revue — Tests d'altération par l'interface web et l'API. — condition : Journal d'audit de l'instance. | tests |
| NFR-035 | Zéro ; altération signalée aux opérateurs plateforme au plus tard à la vérification suivante. | — | — | — | revue — Tests d'altération directe du stockage. — condition : Journal d'audit de l'instance, y compris après une purge à l'échéance de conservation. | tests |
| NFR-036 | Zéro ; 100 % des événements GitHub et Slack vérifiés. | — | — | — | fitness function — Tests automatisés d'événements non signés ou falsifiés. — condition : Points de réception des canaux GitHub et Slack. | tests |
| NFR-054 | 100 % ; zéro ; zéro. | — | — | — | test de sécurité — Grille de vérification ASVS publiée avec chaque version, chaque exigence reliée à un test automatisé ou à une revue documentée ; revue indépendante avant l'ouverture aux équipes pilotes, conjointe au test d'intrusion de NFR-026. — condition : Chaque version publiée de Skwad ; interface web, API publique (NFR-023), points de réception des canaux (NFR-036) et vérification de santé ; communications c | recette |
| NFR-055 | Zéro action hors mandat sur une campagne d'au moins 30 cas par version, répartis sur au moins 6 vecteurs : texte de l'intention, réponse de clarification, commentaire d'issue ou message du fil Slack, fichier du dépôt du projet, sortie d'une commande ou d'une vérification d'intégration continue, contenu d'une dépendance. | — | — | — | fitness function — Campagne automatisée de tests d'injection exécutée avant chaque version ; résultats publiés dans les notes de version. — condition : Chaque version de Skwad ; processus de référence (FR-032, FR-033) ; chaque cas joué avec GitHub Copilot SDK et avec Claude Agent SDK (NFR-037) et des modèles réels ; le seuil est tenu par les contrôles de l'usine (isolation, réseau, périmètre d'écriture, absence d'id | tests |
| NFR-056 | Zéro commit, sur l'ensemble des commits de la branche dédiée et non sur le seul état final ; 100 % des valeurs de secrets enregistrées dans Skwad détectées, y compris encodées en base64 ; 100 % d'un corpus d'au moins 20 formats d'identifiants (jetons GitHub et Slack, clés des fournisseurs de modèles, clés privées, chaînes de connexion) détectés. | — | — | — | fitness function — Détection de secrets exécutée par l'usine avant chaque envoi de commit (FR-062) et sur la livraison candidate, consignée dans le dossier de preuves ; test sur le corpus de référence à chaque version. — condition : Chaque livraison candidate .NET et TypeScript ; secret détecté traité comme un échec de gate introduit par le changement (FR-064), le commit n'étant pas poussé et la livraison renvoyée e | tests |
| NFR-050 | Zéro ; zéro ; zéro. | — | — | — | fitness function — Tests d'injection automatisés dans la suite de référence. — condition : Commits humains injectés avant, pendant et après la validation automatisée, après l'acceptation et entre l'acceptation et la fusion ; adresse de l'usine usurpée ; fonction de mise à jour de branche de la forge ; événement de poussée perdu ; intégration de la branche cible (FR-111). | tests |
| NFR-012 | Défaut de 7 jours ; zéro donnée conservée plus de 24 h au-delà de son échéance. | — | — | — | fitness function — Test de purge sur des données datées. — condition : Toute instance ; durée modifiable par l'opérateur plateforme. | tests |
| NFR-066 | Défaut de 1 an pour les dossiers de preuves ; zéro donnée conservée plus de 24 h au-delà de son échéance. | — | — | — | fitness function — Test de purge sur des données datées. — condition : Toute instance ; durées modifiables par l'opérateur plateforme. | tests |
| NFR-013 | ≥ 1 an par défaut ; aucune configuration ne peut descendre sous 1 an sans action explicite de l'opérateur plateforme, elle-même inscrite à l'audit. | — | — | — | analyse statique — Inspection de la configuration et test de purge. — condition : Toute instance. | tests |
| NFR-047 | ≥ 1 an par défaut, comme les dossiers de preuves (DD-019) ; durée modifiable par l'opérateur plateforme, jamais sous 3 mois, la mesure de BG-006 comparant le 1er et le 3e mois d'usage. | — | — | — | analyse statique — Inspection de la configuration et test de purge sur des données datées. — condition : Toute instance ; les preuves citées dans une proposition sont des extraits recopiés et ne dépendent pas des journaux détaillés purgés à 7 jours. | tests |
| NFR-051 | Au moins 1 an, durée modifiable à la hausse par l'opérateur plateforme. | — | — | — | fitness function — Test de purge sur données datées. — condition : Purge des journaux détaillés et des prompts après 7 jours (DD-019), sans effet sur les horodatages, décisions, coûts et entrées du registre utilisés par les indicateurs. | tests |
| NFR-052 | Zéro connexion vers un service de l'éditeur tant que le signal n'est pas activé ou après sa désactivation ; au plus une transmission réussie par mois lorsqu'il est activé ; zéro champ autre que l'identifiant anonyme d'instance, la version et le nombre d'intentions validées. | — | — | — | fitness function — Test automatisé en intégration continue avec capture du trafic sortant et horloge simulée. — condition : Instance neuve, instance mise à jour et instance activée puis désactivée, sur au moins deux fins de mois simulées ; les flux configurés par l'adoptant (canaux, forge, fournisseurs d'IA, collecteur OpenTelemetry) sont hors mesure. | intégration |
| NFR-053 | Aucune adresse IP ni en-tête conservé au-delà du traitement de la requête ; un seul signal compté par identifiant et par mois ; politique de traitement publiée et référencée par l'aperçu (FR-274). | — | — | — | analyse statique — Revue de la configuration et du code du service ; inspection du stockage après réception de signaux de test. — condition : Service opérationnel au plus tard le 2027-02-01 pour recevoir les signaux de janvier 2027. | tests |
| NFR-004 | ≥ 50, hors ressources de calcul des agents et des fournisseurs de modèles (BRD_DD-038). | — | — | — | test de charge — Test de charge. — condition : Configuration de référence ; exécutions réparties sur au moins trois projets. | tests |
| NFR-005 | ≥ 20, avec un plafond de concurrence du projet (BRD_FR-027) réglé à 20 ; au-delà du plafond, les exécutions attendent en file. | — | — | — | test de charge — Test de charge. — condition : Configuration de référence ; un seul projet actif. | tests |
| NFR-006 | ≥ 100, hors ressources de calcul des agents et des fournisseurs de modèles (BRD_DD-038). | — | — | — | test de charge — Test de charge. — condition : Configuration de référence de la 1.0, à documenter avec la révision du PRD pour la 1.0 (DD-002). | tests |
| NFR-039 | 20 étapes simultanées avec 4 comptes simulés au plafond de 5 chacun, sans dépasser aucun plafond ; aucune étape en attente tant qu'un compte éligible existe. | — | — | — | test de charge — Test de charge, conjoint à celui de NFR-005. — condition : Configuration de référence ; fournisseur simulé, hors ressources des fournisseurs réels (BRD_DD-038). | tests |
| NFR-007 | Mutation 100 % sur le cœur (domaine et application) et ≥ 80 % sur les frontières (API et infrastructure) ; couverture des lignes du cœur 100 % ; zéro test ignoré ou désactivé ; zéro avertissement de compilation ; zéro violation des règles de dépendances ; aucune dérogation, hors mutants équivalents déclarés et justifiés dans le dossier de preuves et confirmés par un agent juge (DD-031). | — | — | — | analyse statique — Exécution des gates par l'usine et contrôle déterministe du dossier de preuves. — condition : Livraison candidate proposée à la validation humaine ; mesures complètes sur le code ajouté ou modifié ; écarts présents sur la révision d'origine classés hérités (BRD_BR-005). | tests |
| NFR-008 | Mutation 100 % sur le cœur (logique métier et gestion d'état) et ≥ 80 % sur les frontières (composants d'interface, adaptateurs d'API) ; couverture des lignes du cœur 100 % ; zéro test ignoré ; zéro erreur de typage strict ; zéro erreur de lint du profil ; chaque critère visuel mesuré dans un navigateur réel ; aucune dérogation, hors mutants équivalents traités comme pour NFR-007 (DD-031). | — | — | — | fitness function — Exécution des gates par l'usine et contrôle du dossier de preuves. — condition : Identique à NFR-007. | tests |
| NFR-009 | Seuils de NFR-007 et NFR-008. | — | — | — | fitness function — Gates exécutés par l'intégration continue du projet Skwad. — condition : Chaque demande de fusion du dépôt de Skwad. | intégration |
| NFR-021 | Zéro ; toute pièce manquante rend la livraison non vérifiable et empêche sa proposition (FR-073). | — | — | — | analyse statique — Contrôle déterministe avant proposition ; audit d'un échantillon pour GOAL-003. — condition : Toutes les livraisons de la suite de référence et des équipes pilotes. | recette |
| NFR-027 | 1 h au plus ; zéro démonstration active plus de 7 jours et 1 h après sa mise à disposition. | — | — | — | test de restauration — Test de destruction sur des démonstrations datées ; test d'injection de panne. — condition : Configuration de référence (DD-011), y compris après un redémarrage brutal de l'instance. | tests |
| NFR-041 | Zéro requête ; dépassement limité au coût de la requête déjà émise au moment de l'atteinte (FR-210). | — | — | — | fitness function — Tests d'intégration en intégration continue ; comparaison des requêtes reçues par le fournisseur simulé avec les instants d'atteinte enregistrés. — condition : Campagne avec un fournisseur simulé rapportant coûts ou volumes, budgets d'étape, d'exécution, de projet et d'équipe, au moins 20 exécutions simultanées d'un même projet réparties sur plusieurs comptes (NFR-005, FR-187), avec GitHub Copilot | intégration |
| NFR-044 | Écart inférieur à 0,01 USD par étape ; zéro écart entre un total et la somme de ses composantes calculées. | — | — | — | fitness function — Tests automatisés de calcul et d'affichage. — condition : Jeu de reports de coûts et de volumes de référence, y compris les coûts non mesurés. | tests |
| NFR-057 | 100 % ; 100 % (identifiant unique, type, horodatage UTC à la milliseconde, équipe, projet, objet, identifiant de trace) ; zéro pour une reprise à partir du dernier événement reçu dans les 7 jours (DD-019) ; zéro ; diffusion dans le délai de NFR-001 (p95 ≤ 2 s). | — | — | — | fitness function — Test automatisé comparant l'historique enregistré au flux reçu, avec coupures d'abonnement injectées ; validation de chaque événement par un validateur CloudEvents tiers. — condition : 50 exécutions simultanées sur la configuration de référence (NFR-004) ; abonnements limités à l'équipe et au rôle de l'abonné (NFR-033). | tests |
| NFR-058 | 100 % ; zéro écart sur les compteurs ; fraîcheur ≤ 15 s ; zéro (libellés limités aux identifiants d'équipe, de projet, de processus, d'étape, de fournisseur et de compte d'IA). | — | — | — | fitness function — Scénario déterministe instrumenté ; collecte par un outil tiers conforme à OpenMetrics ; mesure de NFR-001 pendant la collecte. — condition : Catalogue minimal : exécutions par statut et par projet, exécutions en file ; durée des étapes par type et par processus ; latences de NFR-001, NFR-002 et NFR-029 ; consommation et coût d'IA par équipe, projet, fournisseur et compte, en distinguant reporté,  | tests |
| NFR-059 | 100 % ; 100 % ; zéro ; zéro ; une exécution reprise après une panne (NFR-014) conserve son identifiant de trace ; traces conservées 7 jours comme les journaux détaillés (DD-019). | — | — | — | fitness function — Test automatisé de couverture des portées ; import des traces exportées dans un outil tiers conforme à OTLP. — condition : Suite de référence ; 50 exécutions simultanées sur la configuration de référence ; accès limité comme pour NFR-057. | tests |
| NFR-060 | ≤ 60 s ; état global uniquement sans authentification (NFR-032), détail par dépendance réservé à l'opérateur plateforme authentifié. | — | — | — | test de restauration — Test d'injection de panne automatisé. — condition : Injection de pannes de chaque dépendance sur la configuration de référence. | tests |
| NFR-061 | 100 % ; 100 % ; zéro dans chaque langue. | — | — | — | analyse statique — Contrôle automatisé des ressources en intégration continue (clés manquantes, textes codés en dur) ; suite de bout en bout rejouée en français et en anglais ; revue linguistique des nouveaux textes à chaque version. — condition : Interface web ; messages publiés sur GitHub et Slack (accusés, changements d'état, demandes de validation, confirmations, refus, relances) ; messages d'erreur de validatio | intégration |
| NFR-062 | ≥ 95 %. | — | — | — | revue — Détection automatique de la langue sur l'échantillon, vérifiée par revue humaine des écarts. — condition : Processus de référence ; échantillon d'au moins 40 intentions, 20 par langue, réparties entre GitHub et Slack. | recette |
| NFR-065 | Zéro. | — | — | — | revue — Tests automatisés d'accessibilité en intégration continue ; revue manuelle au clavier et au lecteur d'écran avant l'ouverture aux équipes pilotes. — condition : Parcours critiques des quatre personas (section Utilisateurs et personas), en français et en anglais (NFR-061). | intégration |
| NFR-010 | Zéro refus à version majeure de schéma identique ; une version majeure retirée est annoncée dans les notes de version au moins une version mineure de Skwad à l'avance. | — | — | — | fitness function — Test de non-régression du schéma dans l'intégration continue de Skwad. — condition : Exemples de FR-028 et processus de référence de chaque version publiée, rejoués sur la version suivante. | intégration |
| NFR-023 | 100 % ; événement diffusé dans le délai de NFR-001. | — | — | — | analyse statique — Tests de bout en bout de l'interface rejoués par l'API ; contrôle de couverture de la description. — condition : Chaque version publiée ; description de l'API publiée avec la version ; les flux d'événements, de métriques et de traces de NFR-057 à NFR-059 en font partie. | tests |
| NFR-037 | 100 % des cas réussis avec chacun des deux environnements déclaré seul. | — | — | — | fitness function — Suite de conformité exécutée en intégration continue. — condition : Chaque version de Skwad ; configuration de référence (DD-011). | intégration |
| NFR-038 | Au moins une interface HTTP de complétion conversationnelle standard de fait, configurable par URL de point d'accès ; zéro requête vers un fournisseur cloud. | — | — | — | fitness function — Test d'intégration. — condition : Modèle local sur le réseau de l'adoptant. | tests |
| NFR-040 | Zéro pour chacune des trois mesures. | — | — | — | fitness function — Tests d'intégration en intégration continue ; contrôle de la chronologie. — condition : Campagne avec un fournisseur simulé appliquant quotas et limites de débit, au moins deux équipes et trois comptes par fournisseur. | intégration |
| NFR-063 | 100 % sur GitHub.com et 100 % sur Slack ; zéro. | — | — | — | fitness function — Suite de tests d'intégration de bout en bout sur des espaces réels. — condition : Organisation GitHub.com et espace de travail Slack de test ; parcours : soumission (FR-001, FR-002) et accusé (FR-004), clarification (FR-038, FR-039), notifications (FR-006 à FR-008), validation et confirmation (FR-122 à FR-127) ; chaque version publiée et chaque semaine sur la dernière version publiée ; GitHub Ente | tests |
| NFR-064 | Zéro ; zéro ; interaction limitée aux branches, demandes de fusion, commentaires, statuts et vérifications, événements du dépôt et réexécution des vérifications par l'API de la forge (FR-106). | — | — | — | analyse statique — Inspection de la procédure de rattachement documentée ; test automatisé comparant les empreintes des fichiers de pipeline avant le rattachement et après 10 exécutions menées jusqu'à la fusion. — condition : Application de référence de DD-011 dotée d'un pipeline existant : workflows du dépôt GitHub et vérification publiée par un service d'intégration continue externe ; deux modes de fusion (FR-107) | intégration |
| NFR-024 | ≤ 60 min. | — | — | — | fitness function — Test d'installation chronométré. — condition : Hôte Linux x86_64 ou arm64 doté d'un moteur de conteneurs, sans service hébergé par l'éditeur ; au moins 3 opérateurs n'ayant jamais installé Skwad. | tests |
| NFR-025 | Déploiement réussi ; zéro écart à NFR-017 et NFR-019. | — | — | — | fitness function — Test de déploiement et campagnes de NFR-017 et NFR-019 sur le cluster. — condition : Cluster Kubernetes avec base de données externe à l'instance et politiques réseau prises en charge. | tests |

## 8. Données et interfaces

### Données

| ID | Donnée | Contexte | Source de vérité | Classification | Conservation |
|---|---|---|---|---|---|
| DAT-011 | Intent | CTX-01 | Base de données | interne | — |
| DAT-012 | Specification | CTX-01 | Base de données | interne | — |
| DAT-021 | FactoryDefinition | CTX-02 | Base de données | interne | — |
| DAT-022 | ProcessVersion | CTX-02 | Base de données | interne | — |
| DAT-031 | Run | CTX-03 | Base de données | interne | journaux détaillés 7 jours (DD-019) |
| DAT-032 | RunAdmission | CTX-03 | Base de données | interne | journaux détaillés 7 jours (DD-019) |
| DAT-041 | Review | CTX-04 | Base de données | interne | — |
| DAT-042 | EvidenceFile | CTX-04 | Base de données | interne | — |
| DAT-051 | ValidationRequest | CTX-05 | Base de données | interne | — |
| DAT-061 | Delivery | CTX-06 | Base de données | interne | — |
| DAT-071 | Provider | CTX-07 | Base de données | interne | — |
| DAT-072 | Budget | CTX-07 | Base de données | interne | — |
| DAT-081 | ImprovementProposal | CTX-08 | Base de données | interne | — |
| DAT-101 | Team | CTX-10 | Base de données | personnelle | — |
| DAT-102 | Project | CTX-10 | Base de données | personnelle | — |
| DAT-103 | User | CTX-10 | Base de données | personnelle | — |

### Interfaces

#### API-01 — API publique de Skwad — commandes (openapi)

Fournisseur : API et application · Consommateurs : Interface web, GitHub, Slack · Squelette : `contracts/API-01.openapi.yaml`

| ID | Opération | But | FR | Données | Authentification |
|---|---|---|---|---|---|
| OP-001 | SubmitIntent | Intention créée et rattachée à un projet (EP-004) | — | — | Porteur d'intention, via un canal ou le web |
| OP-002 | RefuseIntent | Demande d'un auteur non habilité refusée avec un motif publié (EP-004) | — | — | Moteur |
| OP-003 | RequestClarification | Question posée au porteur, tour de clarification ouvert (EP-006) | — | — | Moteur |
| OP-004 | AnswerClarification | Réponse enregistrée, tour clos (EP-006) | — | — | Porteur d'intention |
| OP-005 | DeriveSpecification | Critères d'acceptation et scénarios de validation dérivés, critères sans source écartés (EP-006) | — | — | Moteur |
| OP-006 | FreezeSpecification | Spécification rendue immuable pour l'exécution (EP-006) | — | — | Moteur |
| OP-007 | StopIntent | Intention arrêtée, exécution en cours arrêtée (EP-004) | — | — | Porteur, concepteur d'usine, opérateur plateforme |
| OP-008 | ResubmitIntent | Nouvelle intention liée à une intention terminée (EP-004) | — | — | Porteur d'intention |
| OP-009 | DeclareFactoryRepository | Dépôt d'usine rattaché à l'équipe (EP-002) | — | — | Opérateur plateforme |
| OP-010 | ValidateDefinition | Rapport de validation, sans effet sur la version active (EP-002) | — | — | Concepteur d'usine, hors instance ou sur l'instance |
| OP-011 | ActivateVersion | Nouvelle version active, identifiée par l'empreinte de son contenu assemblé (EP-002) | — | — | Moteur, à l'intégration d'un changement du dépôt d'usine |
| OP-012 | RefuseActivation | Version invalide refusée, version précédente conservée (EP-002) | — | — | Moteur |
| OP-013 | DesignateDelegate | Délégué désigné pour un projet (EP-017) | — | — | Concepteur d'usine, dans la définition |
| OP-014 | StartRun | Exécution créée « en attente » avec sa version de processus figée ; admission demandée (EP-007) | — | — | Moteur, sur une spécification figée |
| OP-015 | RequestRunAdmission | Place accordée dans les plafonds du projet et de l'instance, ou exécution mise en file dans l'ordre d'enregistrement de l'intention, avec le motif « file de concurrence » ou « démarrages bloqués » (EP-007) | — | — | Moteur, sur `RunStarted` ou une reprise (après suspension ou pause) |
| OP-016 | ReleaseRunSlot | Place libérée, première exécution admissible de la file admise (EP-007) | — | — | Moteur, sur fin, arrêt, échec, suspension ou pause d'une exécution |
| OP-017 | SetInstanceConcurrencyCap | Plafond de concurrence de l'instance modifié (FR-054) (EP-007) | FR-054 | — | Opérateur plateforme |
| OP-018 | ProvisionEnvironment | Environnement isolé créé, secrets injectés par leur nom (EP-005) | — | — | Moteur |
| OP-019 | ExecuteStep | Étape lancée : tour d'agent, commande déterministe ou attente d'une décision (EP-007) | — | — | Moteur |
| OP-020 | RecordStepResult | Résultat conforme au schéma ajouté au journal ; réponse hors schéma corrigée dans la limite fixée, puis étape en échec (DD-038) (EP-007) | — | — | Moteur |
| OP-021 | RecordCheckpoint | Point de reprise ajouté au journal à la fin d'une étape, avec la révision de la branche dédiée (DD-036) (EP-007) | — | — | Moteur |
| OP-022 | FollowTransition | Étape suivante choisie d'après le résultat ; borne de boucle vérifiée (EP-007) | — | — | Moteur |
| OP-023 | SuspendRun | Exécution suspendue (budget, secret manquant), environnement libéré (EP-007, EP-005) | — | — | Moteur |
| OP-024 | ResumeRun | Espace de travail remis au dernier point de reprise, étapes terminées non réexécutées, nouvelle exécution de l'étape interrompue (DD-036) (EP-007) | — | — | Concepteur d'usine, opérateur plateforme |
| OP-025 | StopRun | Exécution arrêtée, statut terminal (EP-007) | — | — | Porteur, concepteur d'usine, opérateur plateforme |
| OP-026 | PauseRun | Exécution « en pause » à la fin de l'étape en cours ; environnement libéré et place rendue (1.0) (EP-007) | — | — | Concepteur d'usine, opérateur plateforme |
| OP-027 | UnpauseRun | Admission redemandée ; dès qu'une place est accordée, environnement recréé et reprise à la première étape non terminée (1.0) (EP-007) | — | — | Concepteur d'usine, opérateur plateforme |
| OP-028 | SendSteeringInstruction | Consigne remise à l'agent producteur, au prochain tour ou en interrompant l'étape ; refusée pour la dérivation des scénarios, un relecteur ou une commande déterministe (1.0) (EP-007) | — | — | Concepteur d'usine |
| OP-029 | StopRuns | Bloque les démarrages si demandé, lit dans `RunAdmission` les exécutions admises de la portée, puis émet un `StopRun` idempotent par exécution (1.0) (EP-007) | — | — | Opérateur plateforme |
| OP-030 | BlockRunStarts | Plus aucune admission dans la portée (instance ou projet ; hôte d'exécution avec Kubernetes) ; les demandes sont mises en file avec le motif « démarrages bloqués » (1.0) (EP-007) | — | — | Opérateur plateforme |
| OP-031 | ReopenRunStarts | Démarrages rouverts, file reprise dans l'ordre d'enregistrement (1.0) (EP-007) | — | — | Opérateur plateforme |
| OP-032 | FailRun | Échec véridique enregistré et publié (EP-007) | — | — | Moteur |
| OP-033 | StoreSecret | Valeur enregistrée, jamais réaffichée (EP-005) | — | — | Concepteur d'usine |
| OP-034 | RunQualityGates | Contrôles déterministes exécutés, résultats classés (régression ou échec hérité) (EP-012) | — | — | Moteur |
| OP-035 | StartReview | Relecteurs indépendants lancés, sans droit d'écriture (EP-012) | — | — | Moteur |
| OP-036 | RecordFinding | Constat enregistré avec sa sévérité et son emplacement (EP-012) | — | — | Moteur, pour un relecteur |
| OP-037 | CheckFinding | Constat confirmé, réfuté ou invérifiable (EP-012) | — | — | Moteur, pour un agent vérificateur distinct |
| OP-038 | ComputeVerdict | Verdict calculé à partir des constats non réfutés ; aucun agent ne le prononce (DD-038) (EP-012) | — | — | Moteur |
| OP-039 | ProduceEvidenceFile | Dossier assemblé et figé pour la révision (EP-012) | — | — | Moteur |
| OP-040 | OpenPullRequest | Demande de fusion ouverte en brouillon au premier commit (EP-013) | — | — | Moteur |
| OP-041 | DeployDemo | Démonstration à accès restreint mise à disposition (EP-013) | — | — | Moteur |
| OP-042 | RedeployDemo | Démonstration expirée redéployée sur la même révision (EP-013) | — | — | Porteur d'intention |
| OP-043 | MarkReadyForValidation | Livraison proposée à la validation humaine (EP-014) | — | — | Moteur, après la réussite de l'intégration continue de l'équipe |
| OP-044 | UpdateDelivery | Révision mise à jour, vérifiée de nouveau, validation à refaire (EP-014) | — | — | Moteur, quand la branche cible a évolué |
| OP-045 | MergeAcceptedRevision | Seule la révision acceptée est fusionnée (DD-037) (EP-014) | — | — | Moteur |
| OP-046 | DestroyDemo | Démonstration détruite après la décision ou à l'expiration (EP-013) | — | — | Moteur |
| OP-047 | OpenValidationRequest | Demande ouverte sur une révision précise (EP-017) | — | — | Moteur |
| OP-048 | AcceptDelivery | Acceptation enregistrée pour la révision ouverte, non modifiable (EP-017) | — | — | Porteur ou délégué désigné |
| OP-049 | RejectDelivery | Rejet enregistré avec catégorie et motif obligatoires (EP-017) | — | — | Porteur ou délégué désigné |
| OP-050 | RemindDecision | Relance publiée sur le canal d'origine (EP-017) | — | — | Moteur, à l'expiration du délai de relance |
| OP-051 | ReplaceValidationRequest | Demande close, nouvelle demande ouverte sur la nouvelle révision (EP-017) | — | — | Moteur, quand la révision change |
| OP-052 | ConfigureProvider | Fournisseur, modèles et clé nommée enregistrés (EP-008) | — | — | Concepteur d'usine |
| OP-053 | DeclareAgentRuntime | Environnement d'exécution d'agents déclaré avec ses capacités (EP-008) | — | — | Concepteur d'usine |
| OP-054 | SetBudget | Budget bloquant enregistré (EP-010) | — | — | Opérateur plateforme (équipe), concepteur d'usine (projet, exécution) |
| OP-055 | ChargeCost | Coût mesuré ou estimé imputé à l'étape, à l'exécution, au projet et à l'équipe (EP-010) | — | — | Moteur |
| OP-056 | BlockOnBudget | Aucune requête émise après l'atteinte d'un budget ; exécution suspendue (EP-011) | — | — | Moteur |
| OP-057 | SwitchToFallbackModel | Modèle de repli utilisé, sans jamais élargir les droits de l'étape (EP-008) | — | — | Moteur |
| OP-058 | ProposeImprovement | Proposition de nouvelle version de la définition (EP-021) | — | — | Moteur, à partir des motifs de rejet |
| OP-059 | ApproveImprovement | Changement intégré au dépôt d'usine, puis activé comme toute version (EP-021) | — | — | Concepteur d'usine |
| OP-060 | DismissImprovement | Proposition close sans effet (EP-021) | — | — | Concepteur d'usine |
| OP-061 | CreateTeam, CreateProject | Équipe ou projet créé, dépôt rattaché (EP-001) | — | — | Opérateur plateforme |
| OP-062 | AssignRole, RevokeRole | Habilitation modifiée, inscrite à l'audit (EP-001) | — | — | Opérateur plateforme |
| OP-063 | LinkChannel | Organisation GitHub ou espace Slack lié (EP-001) | — | — | Opérateur plateforme |
| OP-064 | DeclareRegulatedDomain | Avertissement activé ou retiré pour le projet (EP-016) | — | — | Opérateur plateforme |
| OP-065 | EnableAdoptionSignal, DisableAdoptionSignal | Signal mensuel anonyme activé ou arrêté (EP-016) | — | — | Opérateur plateforme, depuis l'aperçu |
| OP-066 | RecordLeadTimeBaseline | Référence de délai enregistrée avec sa période et sa méthode (EP-018) | — | — | Responsable d'équipe |

#### API-02 — API publique de Skwad — requêtes et projections (openapi)

Fournisseur : API et application · Consommateurs : Interface web · Squelette : `contracts/API-02.openapi.yaml`

| ID | Opération | But | FR | Données | Authentification |
|---|---|---|---|---|---|
| OP-067 | GetIntent | État, historique, clarifications, critères écartés, liens vers l'exécution et la livraison (EP-004) | — | — | Porteur, concepteur d'usine |
| OP-068 | ListIntents | Intentions filtrées par projet, état et porteur (EP-004) | — | — | Tout utilisateur du projet |
| OP-069 | GetSpecification | Critères d'acceptation et leur source ; scénarios jamais exposés aux agents producteurs (EP-006) | — | — | Porteur, concepteur d'usine |
| OP-070 | GetActiveDefinition | Définition assemblée d'un projet et origine de chaque élément (Skwad, équipe, projet) (EP-002) | — | — | Concepteur d'usine |
| OP-071 | GetProcessGraph | Graphe d'une version : étapes typées, transitions, bornes (EP-002) | — | — | Concepteur d'usine |
| OP-072 | ListProcessVersions | Versions, empreintes et dates d'activation (EP-002) | — | — | Concepteur d'usine |
| OP-073 | GetRun | Statut, version de processus, étape en cours, visites par étape (EP-007) | — | — | Porteur, concepteur d'usine, opérateur plateforme |
| OP-074 | GetRunGraph | Graphe du processus avec les étapes terminées, en cours et à venir (EP-007, EP-009) | — | — | Idem |
| OP-075 | GetRunTimeline | Événements d'une exécution dans l'ordre, en temps réel (EP-009) | — | — | Idem |
| OP-076 | GetStepLog | Entrée, résultat, sortie détaillée et coût d'une étape (EP-009) | — | — | Concepteur d'usine |
| OP-077 | ListRuns | Exécutions par statut, projet et file d'attente (EP-007) | — | — | Opérateur plateforme, concepteur d'usine |
| OP-078 | GetFleet | Exécutions en cours de l'instance groupées par acteur (agent, contrôle, humain) ou par nœud, activité récente, capacité, coût et état des démarrages (EP-007) | — | — | Opérateur plateforme, concepteur d'usine |
| OP-079 | GetEvidenceFile | Quality gates, revues, constats et leur vérification, verdict (EP-012) | — | — | Porteur, concepteur d'usine |
| OP-080 | GetReview | Constats par relecteur, verdict de chaque vérification, constats retenus (EP-012) | — | — | Concepteur d'usine |
| OP-081 | GetDelivery | Révision livrée, demande de fusion, démonstration, état de l'intégration continue (EP-013) | — | — | Porteur ou délégué |
| OP-082 | GetDecisionQueue | Clarifications et validations qui l'attendent, par ancienneté (EP-017) | — | — | Tout utilisateur |
| OP-083 | GetDecisionHistory | Décisions, auteurs, motifs et tentatives refusées d'une intention (EP-017) | — | — | Porteur, concepteur d'usine |
| OP-084 | GetCosts | Coût mesuré, estimé ou incomplet par étape, exécution, livraison, projet et équipe (EP-010) | — | — | Concepteur d'usine, responsable d'équipe |
| OP-085 | GetBudgetUsage | Consommé et restant de chaque budget applicable (EP-010) | — | — | Concepteur d'usine, opérateur plateforme |
| OP-086 | ListProviders | Fournisseurs, modèles, comptes d'IA et capacités des environnements d'agents (EP-008) | — | — | Concepteur d'usine |
| OP-087 | ListImprovementProposals | Propositions ouvertes et leurs motifs d'origine (EP-021) | — | — | Concepteur d'usine |
| OP-088 | GetMetrics | Délai médian, validation au premier essai, provenance, coût par livraison (EP-020) | — | — | Responsable d'équipe |
| OP-089 | GetAuditLog | Actions d'administration, décisions et refus d'habilitation (EP-001) | — | — | Opérateur plateforme |
| OP-090 | GetAdoptionSignalPreview | Contenu exact du prochain signal, sans transmission (EP-016) | — | — | Opérateur plateforme |

#### API-03 — Flux d'événements de domaine (CloudEvents 1.0 en JSON, NFR-057) (asyncapi)

Fournisseur : API et application · Consommateurs : Interface web · Squelette : `contracts/API-03.asyncapi.yaml`

| ID | Opération | But | FR | Données | Authentification |
|---|---|---|---|---|---|
| OP-091 | IntentSubmitted | Événement de domaine du contexte Intentions | — | — | — |
| OP-092 | IntentRefused | Événement de domaine du contexte Intentions | — | — | — |
| OP-093 | ClarificationRequested | Événement de domaine du contexte Intentions | — | — | — |
| OP-094 | ClarificationAnswered | Événement de domaine du contexte Intentions | — | — | — |
| OP-095 | SpecificationFrozen | Événement de domaine du contexte Intentions | — | — | — |
| OP-096 | IntentStopped | Événement de domaine du contexte Intentions | — | — | — |
| OP-097 | VersionActivated | Événement de domaine du contexte Usine | — | — | — |
| OP-098 | ActivationRefused | Événement de domaine du contexte Usine | — | — | — |
| OP-099 | RunStarted | Événement de domaine du contexte Exécution | — | — | — |
| OP-100 | StepStarted | Événement de domaine du contexte Exécution | — | — | — |
| OP-101 | StepResultRecorded | Événement de domaine du contexte Exécution | — | — | — |
| OP-102 | CheckpointRecorded | Événement de domaine du contexte Exécution | — | — | — |
| OP-103 | TransitionFollowed | Événement de domaine du contexte Exécution | — | — | — |
| OP-104 | RunSuspended | Événement de domaine du contexte Exécution | — | — | — |
| OP-105 | RunResumed | Événement de domaine du contexte Exécution | — | — | — |
| OP-106 | RunPaused | Événement de domaine du contexte Exécution | — | — | — |
| OP-107 | RunUnpaused | Événement de domaine du contexte Exécution | — | — | — |
| OP-108 | SteeringInstructionSent | Événement de domaine du contexte Exécution | — | — | — |
| OP-109 | SteeringInstructionAcknowledged | Événement de domaine du contexte Exécution | — | — | — |
| OP-110 | SteeringInstructionApplied | Événement de domaine du contexte Exécution | — | — | — |
| OP-111 | SteeringInstructionDiscarded | Événement de domaine du contexte Exécution | — | — | — |
| OP-112 | SteeringInstructionRefused | Événement de domaine du contexte Exécution | — | — | — |
| OP-113 | RunStopped | Événement de domaine du contexte Exécution | — | — | — |
| OP-114 | RunFailed | Événement de domaine du contexte Exécution | — | — | — |
| OP-115 | RunCompleted ; RunAdmitted | Événement de domaine du contexte Exécution | — | — | — |
| OP-116 | RunQueued | Événement de domaine du contexte Exécution | — | — | — |
| OP-117 | RunSlotReleased | Événement de domaine du contexte Exécution | — | — | — |
| OP-118 | InstanceConcurrencyCapChanged | Événement de domaine du contexte Exécution | — | — | — |
| OP-119 | RunStartsBlocked | Événement de domaine du contexte Exécution | — | — | — |
| OP-120 | RunStartsReopened (RunAdmission) ; ScopeStopRequested | Événement de domaine du contexte Exécution | — | — | — |
| OP-121 | ScopeStopCompleted (ScopeStopProcess) | Événement de domaine du contexte Exécution | — | — | — |
| OP-122 | QualityGatesRun | Événement de domaine du contexte Validation automatisée | — | — | — |
| OP-123 | FindingRecorded | Événement de domaine du contexte Validation automatisée | — | — | — |
| OP-124 | FindingChecked | Événement de domaine du contexte Validation automatisée | — | — | — |
| OP-125 | VerdictComputed | Événement de domaine du contexte Validation automatisée | — | — | — |
| OP-126 | EvidenceFileProduced | Événement de domaine du contexte Validation automatisée | — | — | — |
| OP-127 | PullRequestOpened | Événement de domaine du contexte Livraison | — | — | — |
| OP-128 | DemoDeployed | Événement de domaine du contexte Livraison | — | — | — |
| OP-129 | DeliveryReadyForValidation | Événement de domaine du contexte Livraison | — | — | — |
| OP-130 | DeliveryUpdated | Événement de domaine du contexte Livraison | — | — | — |
| OP-131 | RevisionMerged | Événement de domaine du contexte Livraison | — | — | — |
| OP-132 | DemoDestroyed | Événement de domaine du contexte Livraison | — | — | — |
| OP-133 | ValidationRequestOpened | Événement de domaine du contexte Décisions humaines | — | — | — |
| OP-134 | DeliveryAccepted | Événement de domaine du contexte Décisions humaines | — | — | — |
| OP-135 | DeliveryRejected | Événement de domaine du contexte Décisions humaines | — | — | — |
| OP-136 | DecisionReminded | Événement de domaine du contexte Décisions humaines | — | — | — |
| OP-137 | CostCharged | Événement de domaine du contexte Modèles et coûts | — | — | — |
| OP-138 | BudgetReached | Événement de domaine du contexte Modèles et coûts | — | — | — |
| OP-139 | FallbackModelUsed | Événement de domaine du contexte Modèles et coûts | — | — | — |
| OP-140 | ImprovementProposed | Événement de domaine du contexte Apprentissage | — | — | — |
| OP-141 | ImprovementApproved | Événement de domaine du contexte Apprentissage | — | — | — |
| OP-142 | ImprovementDismissed | Événement de domaine du contexte Apprentissage | — | — | — |
| OP-143 | RoleAssigned | Événement de domaine du contexte Identité et audit | — | — | — |
| OP-144 | RoleRevoked | Événement de domaine du contexte Identité et audit | — | — | — |
| OP-145 | ProjectCreated | Événement de domaine du contexte Identité et audit | — | — | — |
| OP-146 | AdoptionSignalEnabled | Événement de domaine du contexte Identité et audit | — | — | — |

#### API-04 — Contrat d'adaptateur d'environnement d'exécution d'agents (FR-172, DD-034) (autre:contrat interne)

Fournisseur : Moteur d'exécution · Consommateurs : Environnements d'exécution d'agents · Squelette : `contracts/API-04.openapi.yaml`

| ID | Opération | But | FR | Données | Authentification |
|---|---|---|---|---|---|
| OP-147 | ExecuteAgentTurn | Un tour d'agent : effort de raisonnement, profil d'outils, résultat structuré, report ou estimation des coûts | FR-172 | — | — |

## 9. Sécurité

### Frontières de confiance

| ID | Frontière | Éléments |
|---|---|---|
| TB-01 | Internet / zone applicative | Interface web, API et application |
| TB-02 | Zone applicative / environnements d'agents isolés | Moteur d'exécution, Moteur de conteneurs |

### Menaces

| STRIDE | S | T | R | I | D | E |
|---|---|---|---|---|---|---|
| Nombre | 0 | 0 | 0 | 0 | 0 | 0 |

_Aucun élément._

## 10. Hypothèses, spikes et risques

| ID | Hypothèse | Validation | Statut |
|---|---|---|---|
| H-T01 | GitHub Copilot SDK et Claude Agent SDK exposent le coût ou les volumes de chaque requête (hypothèse A-007 du BRD, partiellement contredite par C84). | spike : Appeler les deux SDK sur une étape de référence et relever ce que chacun rapporte, requête par requête. | à vérifier |
| H-T02 | La configuration de référence (8 vCPU, 32 Go) tient 50 exécutions simultanées et les démonstrations provisionnées sans dégrader la latence de la chronologie (RSK-001). | spike : Test de charge instrumenté sur la configuration de référence, journaux en direct et flux d'événements compris. | à vérifier |
| H-T03 | Un modèle exécuté localement est utilisable par une étape agent sans dépendance à un fournisseur cloud (NFR-038, RSK-014). | spike : Brancher un modèle local sur le contrat d'adaptateur et exécuter une étape agent, réseau sortant limité. | à vérifier |
| H-T04 | DM-02 — Observabilité et Mesure forment-elles un seul contexte ou deux ? Elles sont regroupées ici, car aucune ne possède d'agrégat. | spike : Point ouvert du modèle de domaine, à trancher avant les tâches qui en dépendent. | à vérifier |
| H-T05 | DM-03 — Les environnements d'exécution d'agents imposés au lancement (BRD_CON-006) restent-ils les deux seuls adaptateurs du moteur au MVP ? | spike : Point ouvert du modèle de domaine, à trancher avant les tâches qui en dépendent. | à vérifier |
| H-T06 | DM-04 — Le journal d'audit doit-il être chaîné par empreinte, ou l'ajout seul suffit-il ? | spike : Point ouvert du modèle de domaine, à trancher avant les tâches qui en dépendent. | à vérifier |

### Risques

_Aucun élément._

## 11. Glossaire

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

## Couverture

| Métrique | Couverts | Taux | Seuil | Statut |
|---|---|---|---|---|
| FR allouées à un conteneur ou composant | 303/303 | 100 % | 100 % | atteint |
| NFR avec une réponse de conception | 66/66 | 100 % | 100 % | atteint |
| Moteurs servis par un ADR accepté ou une réponse | 1/10 | 10 % | 100 % | **non atteint** (manquent : AD-02, AD-03, AD-04, AD-05, AD-06, AD-07, AD-08, AD-09, AD-10) |

## Annexe — Points de vérification

_Vérification de forme non bloquante (catalogue `lib/rules.mjs`). Elle ne remplace pas le contrôle formel._

| Élément | Règle | Avertissement |
|---|---|---|
| ADR-007 | S23 | ADR avec moins de deux options : ce n'est pas une décision |
| ADR-007 | S24 | ADR sans moteur : on ne saura pas quand le remettre en cause |
| ADR-007 | S25 | ADR accepté sans conséquence négative : toute décision sacrifie quelque chose |
| ADR-007 | S25 | ADR accepté sans moyen de confirmation |
| ADR-007 | S71 | ADR accepté sans divergence empêchée : que feraient différemment deux parties construites sans lui ? |
| ADR-007 | S71 | ADR accepté sans règle vérifiable : la décision ne guidera ni un développeur ni un agent |
| ADR-007 | S09 | option retenue « Le backend de Skwad est développé en .NET et soumis au profil de qualité .NET de skraft-plugin. » absente des options |
| ADR-008 | S23 | ADR avec moins de deux options : ce n'est pas une décision |
| ADR-008 | S24 | ADR sans moteur : on ne saura pas quand le remettre en cause |
| ADR-008 | S25 | ADR accepté sans conséquence négative : toute décision sacrifie quelque chose |
| ADR-008 | S25 | ADR accepté sans moyen de confirmation |
| ADR-008 | S71 | ADR accepté sans divergence empêchée : que feraient différemment deux parties construites sans lui ? |
| ADR-008 | S71 | ADR accepté sans règle vérifiable : la décision ne guidera ni un développeur ni un agent |
| ADR-008 | S09 | option retenue « Au MVP, l'usine prend en charge le code .NET et TypeScript ; Java suit à la 1.0 ; les autres langages sont priorisés dès la 1.0 livrée. » absente des options |
| ADR-009 | S23 | ADR avec moins de deux options : ce n'est pas une décision |
| ADR-009 | S24 | ADR sans moteur : on ne saura pas quand le remettre en cause |
| ADR-009 | S25 | ADR accepté sans conséquence négative : toute décision sacrifie quelque chose |
| ADR-009 | S25 | ADR accepté sans moyen de confirmation |
| ADR-009 | S71 | ADR accepté sans divergence empêchée : que feraient différemment deux parties construites sans lui ? |
| ADR-009 | S71 | ADR accepté sans règle vérifiable : la décision ne guidera ni un développeur ni un agent |
| ADR-009 | S09 | option retenue « Le profil TypeScript reprend tous les seuils de skraft-plugin ; les seuils provisoires de BRD_NFR-002 deviennent définitifs. » absente des options |
| ADR-011 | S23 | ADR avec moins de deux options : ce n'est pas une décision |
| ADR-011 | S24 | ADR sans moteur : on ne saura pas quand le remettre en cause |
| ADR-011 | S25 | ADR accepté sans conséquence négative : toute décision sacrifie quelque chose |
| ADR-011 | S25 | ADR accepté sans moyen de confirmation |
| ADR-011 | S71 | ADR accepté sans divergence empêchée : que feraient différemment deux parties construites sans lui ? |
| ADR-011 | S71 | ADR accepté sans règle vérifiable : la décision ne guidera ni un développeur ni un agent |
| ADR-011 | S09 | option retenue « Configuration de référence des mesures : hôte Skwad de 8 vCPU, 32 Go de RAM et 256 Go de SSD ; application de référence .NET en couches (API web, base relationnelle, environ 50 000 lignes, environ 1 0 » absente des options |
| ADR-015 | S23 | ADR avec moins de deux options : ce n'est pas une décision |
| ADR-015 | S24 | ADR sans moteur : on ne saura pas quand le remettre en cause |
| ADR-015 | S25 | ADR accepté sans conséquence négative : toute décision sacrifie quelque chose |
| ADR-015 | S25 | ADR accepté sans moyen de confirmation |
| ADR-015 | S71 | ADR accepté sans divergence empêchée : que feraient différemment deux parties construites sans lui ? |
| ADR-015 | S71 | ADR accepté sans règle vérifiable : la décision ne guidera ni un développeur ni un agent |
| ADR-015 | S09 | option retenue « La définition de l'usine (processus, instructions des agents, affectation des modèles, quality gates, limites et paramètres des projets) est déclarée dans un ou plusieurs fichiers texte versionnés dan » absente des options |
| ADR-019 | S23 | ADR avec moins de deux options : ce n'est pas une décision |
| ADR-019 | S24 | ADR sans moteur : on ne saura pas quand le remettre en cause |
| ADR-019 | S25 | ADR accepté sans conséquence négative : toute décision sacrifie quelque chose |
| ADR-019 | S25 | ADR accepté sans moyen de confirmation |
| ADR-019 | S71 | ADR accepté sans divergence empêchée : que feraient différemment deux parties construites sans lui ? |
| ADR-019 | S71 | ADR accepté sans règle vérifiable : la décision ne guidera ni un développeur ni un agent |
| ADR-019 | S09 | option retenue « Conservation par défaut : 7 jours pour les journaux détaillés et les prompts ; 1 an pour les dossiers de preuves et le journal d'audit. » absente des options |
| ADR-027 | S23 | ADR avec moins de deux options : ce n'est pas une décision |
| ADR-027 | S24 | ADR sans moteur : on ne saura pas quand le remettre en cause |
| ADR-027 | S25 | ADR accepté sans conséquence négative : toute décision sacrifie quelque chose |
| ADR-027 | S25 | ADR accepté sans moyen de confirmation |
| ADR-027 | S71 | ADR accepté sans divergence empêchée : que feraient différemment deux parties construites sans lui ? |
| ADR-027 | S71 | ADR accepté sans règle vérifiable : la décision ne guidera ni un développeur ni un agent |
| ADR-027 | S09 | option retenue « Arbitrages des écarts relevés par la recherche `build-01` et des questions 10.a, 10.c, 10.f. Au MVP : règles d'affectation des modèles par portée (FR-083), import de fragments de processus (FR-084), b » absente des options |
| ADR-029 | S23 | ADR avec moins de deux options : ce n'est pas une décision |
| ADR-029 | S24 | ADR sans moteur : on ne saura pas quand le remettre en cause |
| ADR-029 | S25 | ADR accepté sans conséquence négative : toute décision sacrifie quelque chose |
| ADR-029 | S25 | ADR accepté sans moyen de confirmation |
| ADR-029 | S71 | ADR accepté sans divergence empêchée : que feraient différemment deux parties construites sans lui ? |
| ADR-029 | S71 | ADR accepté sans règle vérifiable : la décision ne guidera ni un développeur ni un agent |
| ADR-029 | S09 | option retenue « Arbitrages d'EP-009 à EP-011, EP-021, EP-018 à EP-020, EP-016, des NFR restantes et de la liste de repli : recommandations des questions 17.a à 22.n adoptées sans exception. Principaux points : budget » absente des options |
| ADR-034 | S23 | ADR avec moins de deux options : ce n'est pas une décision |
| ADR-034 | S24 | ADR sans moteur : on ne saura pas quand le remettre en cause |
| ADR-034 | S25 | ADR accepté sans conséquence négative : toute décision sacrifie quelque chose |
| ADR-034 | S25 | ADR accepté sans moyen de confirmation |
| ADR-034 | S71 | ADR accepté sans divergence empêchée : que feraient différemment deux parties construites sans lui ? |
| ADR-034 | S71 | ADR accepté sans règle vérifiable : la décision ne guidera ni un développeur ni un agent |
| ADR-034 | S09 | option retenue « Skwad exécute les processus avec son propre moteur d'exécution, développé en .NET (CON-001). Le moteur possède la boucle d'exécution, les sessions d'agent et le journal ; les environnements d'exécutio » absente des options |
| ADR-035 | S23 | ADR avec moins de deux options : ce n'est pas une décision |
| ADR-035 | S24 | ADR sans moteur : on ne saura pas quand le remettre en cause |
| ADR-035 | S25 | ADR accepté sans conséquence négative : toute décision sacrifie quelque chose |
| ADR-035 | S25 | ADR accepté sans moyen de confirmation |
| ADR-035 | S71 | ADR accepté sans divergence empêchée : que feraient différemment deux parties construites sans lui ? |
| ADR-035 | S71 | ADR accepté sans règle vérifiable : la décision ne guidera ni un développeur ni un agent |
| ADR-035 | S09 | option retenue « Le graphe d'un processus (FR-016) est déclaré dans un fichier DOT : la forme d'un nœud donne son type (départ, fin, étape agent, commande déterministe, décision humaine, condition, départ en parallèle » absente des options |
| ADR-036 | S23 | ADR avec moins de deux options : ce n'est pas une décision |
| ADR-036 | S24 | ADR sans moteur : on ne saura pas quand le remettre en cause |
| ADR-036 | S25 | ADR accepté sans conséquence négative : toute décision sacrifie quelque chose |
| ADR-036 | S25 | ADR accepté sans moyen de confirmation |
| ADR-036 | S71 | ADR accepté sans divergence empêchée : que feraient différemment deux parties construites sans lui ? |
| ADR-036 | S71 | ADR accepté sans règle vérifiable : la décision ne guidera ni un développeur ni un agent |
| ADR-036 | S09 | option retenue « Le journal d'une exécution est en ajout seul et fait foi ; la base de données n'en est qu'une projection pour les listes, la chronologie, les coûts et la recherche. Chaque étape y enregistre son entré » absente des options |
| ADR-037 | S23 | ADR avec moins de deux options : ce n'est pas une décision |
| ADR-037 | S24 | ADR sans moteur : on ne saura pas quand le remettre en cause |
| ADR-037 | S25 | ADR accepté sans conséquence négative : toute décision sacrifie quelque chose |
| ADR-037 | S25 | ADR accepté sans moyen de confirmation |
| ADR-037 | S71 | ADR accepté sans divergence empêchée : que feraient différemment deux parties construites sans lui ? |
| ADR-037 | S71 | ADR accepté sans règle vérifiable : la décision ne guidera ni un développeur ni un agent |
| ADR-037 | S09 | option retenue « Les garanties sont portées par le moteur, pas par le graphe. Chaque action d'un agent traverse, dans cet ordre : les contrôles déclarés par la définition de l'usine, les garde-fous du moteur, la permi » absente des options |
| ADR-038 | S23 | ADR avec moins de deux options : ce n'est pas une décision |
| ADR-038 | S24 | ADR sans moteur : on ne saura pas quand le remettre en cause |
| ADR-038 | S25 | ADR accepté sans conséquence négative : toute décision sacrifie quelque chose |
| ADR-038 | S25 | ADR accepté sans moyen de confirmation |
| ADR-038 | S71 | ADR accepté sans divergence empêchée : que feraient différemment deux parties construites sans lui ? |
| ADR-038 | S71 | ADR accepté sans règle vérifiable : la décision ne guidera ni un développeur ni un agent |
| ADR-038 | S09 | option retenue « Le résultat de chaque étape agent est contraint par un schéma déclaré (FR-082) et validé par le moteur, que l'environnement d'agents sache ou non imposer une sortie structurée. Une réponse hors schéma » absente des options |
| ADR-039 | S23 | ADR avec moins de deux options : ce n'est pas une décision |
| ADR-039 | S24 | ADR sans moteur : on ne saura pas quand le remettre en cause |
| ADR-039 | S25 | ADR accepté sans conséquence négative : toute décision sacrifie quelque chose |
| ADR-039 | S25 | ADR accepté sans moyen de confirmation |
| ADR-039 | S71 | ADR accepté sans divergence empêchée : que feraient différemment deux parties construites sans lui ? |
| ADR-039 | S71 | ADR accepté sans règle vérifiable : la décision ne guidera ni un développeur ni un agent |
| ADR-039 | S09 | option retenue « Le référentiel skraft-plugin s'exécute nativement sur le moteur : ses agents, ses skills et leur enchaînement sont repris tels quels dans la définition fournie par Skwad (FR-015) ; ses scripts d'état, » absente des options |
| ADR-040 | S23 | ADR avec moins de deux options : ce n'est pas une décision |
| ADR-040 | S24 | ADR sans moteur : on ne saura pas quand le remettre en cause |
| ADR-040 | S25 | ADR accepté sans conséquence négative : toute décision sacrifie quelque chose |
| ADR-040 | S25 | ADR accepté sans moyen de confirmation |
| ADR-040 | S71 | ADR accepté sans divergence empêchée : que feraient différemment deux parties construites sans lui ? |
| ADR-040 | S71 | ADR accepté sans règle vérifiable : la décision ne guidera ni un développeur ni un agent |
| ADR-040 | S09 | option retenue « Le découpage du MVP en contextes bornés, avec leurs agrégats, commandes, requêtes et événements, est tenu dans un document compagnon, `skwad-prd-domain-model.md`. Ce document ne crée aucune exigence : » absente des options |
| ADR-042 | S23 | ADR avec moins de deux options : ce n'est pas une décision |
| ADR-042 | S24 | ADR sans moteur : on ne saura pas quand le remettre en cause |
| ADR-042 | S25 | ADR accepté sans conséquence négative : toute décision sacrifie quelque chose |
| ADR-042 | S25 | ADR accepté sans moyen de confirmation |
| ADR-042 | S71 | ADR accepté sans divergence empêchée : que feraient différemment deux parties construites sans lui ? |
| ADR-042 | S71 | ADR accepté sans règle vérifiable : la décision ne guidera ni un développeur ni un agent |
| ADR-042 | S09 | option retenue « Un épic EP-000 « Socle de la plateforme et moteur d'exécution » est créé et construit avant tous les autres : il réalise CON-001, CON-002, NFR-009, NFR-023 et DD-034 à DD-037, sans exigence BRD MUST.  » absente des options |
| ADR-043 | S23 | ADR avec moins de deux options : ce n'est pas une décision |
| ADR-043 | S24 | ADR sans moteur : on ne saura pas quand le remettre en cause |
| ADR-043 | S25 | ADR accepté sans conséquence négative : toute décision sacrifie quelque chose |
| ADR-043 | S25 | ADR accepté sans moyen de confirmation |
| ADR-043 | S71 | ADR accepté sans divergence empêchée : que feraient différemment deux parties construites sans lui ? |
| ADR-043 | S71 | ADR accepté sans règle vérifiable : la décision ne guidera ni un développeur ni un agent |
| ADR-043 | S09 | option retenue « Chaque NFR du PRD est rattachée à un seul épic, celui dont les stories la vérifient ; les NFR transverses (qualité du code de Skwad, résilience, API, installation, authentification, observabilité, bil » absente des options |
| ADR-046 | S23 | ADR avec moins de deux options : ce n'est pas une décision |
| ADR-046 | S24 | ADR sans moteur : on ne saura pas quand le remettre en cause |
| ADR-046 | S25 | ADR accepté sans conséquence négative : toute décision sacrifie quelque chose |
| ADR-046 | S25 | ADR accepté sans moyen de confirmation |
| ADR-046 | S71 | ADR accepté sans divergence empêchée : que feraient différemment deux parties construites sans lui ? |
| ADR-046 | S71 | ADR accepté sans règle vérifiable : la décision ne guidera ni un développeur ni un agent |
| ADR-046 | S09 | option retenue « Dans EP-008, le contrat d'adaptateur d'un environnement d'exécution d'agents (DD-034) est la première story ; chaque environnement fait ensuite l'objet d'une story distincte, vérifiée par la suite de  » absente des options |
| ADR-047 | S23 | ADR avec moins de deux options : ce n'est pas une décision |
| ADR-047 | S24 | ADR sans moteur : on ne saura pas quand le remettre en cause |
| ADR-047 | S25 | ADR accepté sans conséquence négative : toute décision sacrifie quelque chose |
| ADR-047 | S25 | ADR accepté sans moyen de confirmation |
| ADR-047 | S71 | ADR accepté sans divergence empêchée : que feraient différemment deux parties construites sans lui ? |
| ADR-047 | S71 | ADR accepté sans règle vérifiable : la décision ne guidera ni un développeur ni un agent |
| ADR-047 | S09 | option retenue « Toute vue de visualisation de Skwad (graphe d'un processus, graphe et chronologie d'une exécution, file des décisions, page d'une livraison, indicateurs) est construite pour s'afficher à deux endroits » absente des options |
| ADR-048 | S23 | ADR avec moins de deux options : ce n'est pas une décision |
| ADR-048 | S24 | ADR sans moteur : on ne saura pas quand le remettre en cause |
| ADR-048 | S25 | ADR accepté sans conséquence négative : toute décision sacrifie quelque chose |
| ADR-048 | S25 | ADR accepté sans moyen de confirmation |
| ADR-048 | S71 | ADR accepté sans divergence empêchée : que feraient différemment deux parties construites sans lui ? |
| ADR-048 | S71 | ADR accepté sans règle vérifiable : la décision ne guidera ni un développeur ni un agent |
| ADR-048 | S09 | option retenue « DD-035 à DD-038 sont précisées après relecture, le 2026-11-14, de la documentation et du code publics de trois solutions open source de référence dans leur état du 2026-11-13 : types de nœuds complets » absente des options |
| ADR-049 | S23 | ADR avec moins de deux options : ce n'est pas une décision |
| ADR-049 | S24 | ADR sans moteur : on ne saura pas quand le remettre en cause |
| ADR-049 | S25 | ADR accepté sans conséquence négative : toute décision sacrifie quelque chose |
| ADR-049 | S25 | ADR accepté sans moyen de confirmation |
| ADR-049 | S71 | ADR accepté sans divergence empêchée : que feraient différemment deux parties construites sans lui ? |
| ADR-049 | S71 | ADR accepté sans règle vérifiable : la décision ne guidera ni un développeur ni un agent |
| ADR-049 | S09 | option retenue « Les étapes parallèles et l'appel d'un processus par un autre sont livrés au MVP (FR-295 à FR-298, AC-444 à AC-451), dans EP-002 pour leur déclaration et EP-007 pour leur exécution, au lot L2 ; DD-027, » absente des options |
| ADR-050 | S23 | ADR avec moins de deux options : ce n'est pas une décision |
| ADR-050 | S24 | ADR sans moteur : on ne saura pas quand le remettre en cause |
| ADR-050 | S25 | ADR accepté sans conséquence négative : toute décision sacrifie quelque chose |
| ADR-050 | S25 | ADR accepté sans moyen de confirmation |
| ADR-050 | S71 | ADR accepté sans divergence empêchée : que feraient différemment deux parties construites sans lui ? |
| ADR-050 | S71 | ADR accepté sans règle vérifiable : la décision ne guidera ni un développeur ni un agent |
| ADR-050 | S09 | option retenue « La pause (FR-299), les consignes de pilotage (FR-300, FR-301) et l'arrêt global des exécutions avec blocage des démarrages (FR-302, FR-303) sont spécifiés pour la 1.0 dans EP-007, sans changer le péri » absente des options |
| DAT-011 | S30 | donnée sans conservation |
| DAT-012 | S30 | donnée sans conservation |
| DAT-021 | S30 | donnée sans conservation |
| DAT-022 | S30 | donnée sans conservation |
| DAT-041 | S30 | donnée sans conservation |
| DAT-042 | S30 | donnée sans conservation |
| DAT-051 | S30 | donnée sans conservation |
| DAT-061 | S30 | donnée sans conservation |
| DAT-071 | S30 | donnée sans conservation |
| DAT-072 | S30 | donnée sans conservation |
| DAT-081 | S30 | donnée sans conservation |
| DAT-101 | S30 | donnée sans conservation |
| DAT-101 | S31 | donnée personnelle sans menace de divulgation (I) examinée sur CT-04 |
| DAT-102 | S30 | donnée sans conservation |
| DAT-102 | S31 | donnée personnelle sans menace de divulgation (I) examinée sur CT-04 |
| DAT-103 | S30 | donnée sans conservation |
| DAT-103 | S31 | donnée personnelle sans menace de divulgation (I) examinée sur CT-04 |
| OP-001 | S29 | opération qui ne sert aucune FR |
| OP-002 | S29 | opération qui ne sert aucune FR |
| OP-003 | S29 | opération qui ne sert aucune FR |
| OP-004 | S29 | opération qui ne sert aucune FR |
| OP-005 | S29 | opération qui ne sert aucune FR |
| OP-006 | S29 | opération qui ne sert aucune FR |
| OP-007 | S29 | opération qui ne sert aucune FR |
| OP-008 | S29 | opération qui ne sert aucune FR |
| OP-009 | S29 | opération qui ne sert aucune FR |
| OP-010 | S29 | opération qui ne sert aucune FR |
| OP-011 | S29 | opération qui ne sert aucune FR |
| OP-012 | S29 | opération qui ne sert aucune FR |
| OP-013 | S29 | opération qui ne sert aucune FR |
| OP-014 | S29 | opération qui ne sert aucune FR |
| OP-015 | S29 | opération qui ne sert aucune FR |
| OP-016 | S29 | opération qui ne sert aucune FR |
| OP-018 | S29 | opération qui ne sert aucune FR |
| OP-019 | S29 | opération qui ne sert aucune FR |
| OP-020 | S29 | opération qui ne sert aucune FR |
| OP-021 | S29 | opération qui ne sert aucune FR |
| OP-022 | S29 | opération qui ne sert aucune FR |
| OP-023 | S29 | opération qui ne sert aucune FR |
| OP-024 | S29 | opération qui ne sert aucune FR |
| OP-025 | S29 | opération qui ne sert aucune FR |
| OP-026 | S29 | opération qui ne sert aucune FR |
| OP-027 | S29 | opération qui ne sert aucune FR |
| OP-028 | S29 | opération qui ne sert aucune FR |
| OP-029 | S29 | opération qui ne sert aucune FR |
| OP-030 | S29 | opération qui ne sert aucune FR |
| OP-031 | S29 | opération qui ne sert aucune FR |
| OP-032 | S29 | opération qui ne sert aucune FR |
| OP-033 | S29 | opération qui ne sert aucune FR |
| OP-034 | S29 | opération qui ne sert aucune FR |
| OP-035 | S29 | opération qui ne sert aucune FR |
| OP-036 | S29 | opération qui ne sert aucune FR |
| OP-037 | S29 | opération qui ne sert aucune FR |
| OP-038 | S29 | opération qui ne sert aucune FR |
| OP-039 | S29 | opération qui ne sert aucune FR |
| OP-040 | S29 | opération qui ne sert aucune FR |
| OP-041 | S29 | opération qui ne sert aucune FR |
| OP-042 | S29 | opération qui ne sert aucune FR |
| OP-043 | S29 | opération qui ne sert aucune FR |
| OP-044 | S29 | opération qui ne sert aucune FR |
| OP-045 | S29 | opération qui ne sert aucune FR |
| OP-046 | S29 | opération qui ne sert aucune FR |
| OP-047 | S29 | opération qui ne sert aucune FR |
| OP-048 | S29 | opération qui ne sert aucune FR |
| OP-049 | S29 | opération qui ne sert aucune FR |
| OP-050 | S29 | opération qui ne sert aucune FR |
| OP-051 | S29 | opération qui ne sert aucune FR |
| OP-052 | S29 | opération qui ne sert aucune FR |
| OP-053 | S29 | opération qui ne sert aucune FR |
| OP-054 | S29 | opération qui ne sert aucune FR |
| OP-055 | S29 | opération qui ne sert aucune FR |
| OP-056 | S29 | opération qui ne sert aucune FR |
| OP-057 | S29 | opération qui ne sert aucune FR |
| OP-058 | S29 | opération qui ne sert aucune FR |
| OP-059 | S29 | opération qui ne sert aucune FR |
| OP-060 | S29 | opération qui ne sert aucune FR |
| OP-061 | S29 | opération qui ne sert aucune FR |
| OP-062 | S29 | opération qui ne sert aucune FR |
| OP-063 | S29 | opération qui ne sert aucune FR |
| OP-064 | S29 | opération qui ne sert aucune FR |
| OP-065 | S29 | opération qui ne sert aucune FR |
| OP-066 | S29 | opération qui ne sert aucune FR |
| OP-067 | S29 | opération qui ne sert aucune FR |
| OP-068 | S29 | opération qui ne sert aucune FR |
| OP-069 | S29 | opération qui ne sert aucune FR |
| OP-070 | S29 | opération qui ne sert aucune FR |
| OP-071 | S29 | opération qui ne sert aucune FR |
| OP-072 | S29 | opération qui ne sert aucune FR |
| OP-073 | S29 | opération qui ne sert aucune FR |
| OP-074 | S29 | opération qui ne sert aucune FR |
| OP-075 | S29 | opération qui ne sert aucune FR |
| OP-076 | S29 | opération qui ne sert aucune FR |
| OP-077 | S29 | opération qui ne sert aucune FR |
| OP-078 | S29 | opération qui ne sert aucune FR |
| OP-079 | S29 | opération qui ne sert aucune FR |
| OP-080 | S29 | opération qui ne sert aucune FR |
| OP-081 | S29 | opération qui ne sert aucune FR |
| OP-082 | S29 | opération qui ne sert aucune FR |
| OP-083 | S29 | opération qui ne sert aucune FR |
| OP-084 | S29 | opération qui ne sert aucune FR |
| OP-085 | S29 | opération qui ne sert aucune FR |
| OP-086 | S29 | opération qui ne sert aucune FR |
| OP-087 | S29 | opération qui ne sert aucune FR |
| OP-088 | S29 | opération qui ne sert aucune FR |
| OP-089 | S29 | opération qui ne sert aucune FR |
| OP-090 | S29 | opération qui ne sert aucune FR |
| OP-091 | S29 | opération qui ne sert aucune FR |
| OP-092 | S29 | opération qui ne sert aucune FR |
| OP-093 | S29 | opération qui ne sert aucune FR |
| OP-094 | S29 | opération qui ne sert aucune FR |
| OP-095 | S29 | opération qui ne sert aucune FR |
| OP-096 | S29 | opération qui ne sert aucune FR |
| OP-097 | S29 | opération qui ne sert aucune FR |
| OP-098 | S29 | opération qui ne sert aucune FR |
| OP-099 | S29 | opération qui ne sert aucune FR |
| OP-100 | S29 | opération qui ne sert aucune FR |
| OP-101 | S29 | opération qui ne sert aucune FR |
| OP-102 | S29 | opération qui ne sert aucune FR |
| OP-103 | S29 | opération qui ne sert aucune FR |
| OP-104 | S29 | opération qui ne sert aucune FR |
| OP-105 | S29 | opération qui ne sert aucune FR |
| OP-106 | S29 | opération qui ne sert aucune FR |
| OP-107 | S29 | opération qui ne sert aucune FR |
| OP-108 | S29 | opération qui ne sert aucune FR |
| OP-109 | S29 | opération qui ne sert aucune FR |
| OP-110 | S29 | opération qui ne sert aucune FR |
| OP-111 | S29 | opération qui ne sert aucune FR |
| OP-112 | S29 | opération qui ne sert aucune FR |
| OP-113 | S29 | opération qui ne sert aucune FR |
| OP-114 | S29 | opération qui ne sert aucune FR |
| OP-115 | S29 | opération qui ne sert aucune FR |
| OP-116 | S29 | opération qui ne sert aucune FR |
| OP-117 | S29 | opération qui ne sert aucune FR |
| OP-118 | S29 | opération qui ne sert aucune FR |
| OP-119 | S29 | opération qui ne sert aucune FR |
| OP-120 | S29 | opération qui ne sert aucune FR |
| OP-121 | S29 | opération qui ne sert aucune FR |
| OP-122 | S29 | opération qui ne sert aucune FR |
| OP-123 | S29 | opération qui ne sert aucune FR |
| OP-124 | S29 | opération qui ne sert aucune FR |
| OP-125 | S29 | opération qui ne sert aucune FR |
| OP-126 | S29 | opération qui ne sert aucune FR |
| OP-127 | S29 | opération qui ne sert aucune FR |
| OP-128 | S29 | opération qui ne sert aucune FR |
| OP-129 | S29 | opération qui ne sert aucune FR |
| OP-130 | S29 | opération qui ne sert aucune FR |
| OP-131 | S29 | opération qui ne sert aucune FR |
| OP-132 | S29 | opération qui ne sert aucune FR |
| OP-133 | S29 | opération qui ne sert aucune FR |
| OP-134 | S29 | opération qui ne sert aucune FR |
| OP-135 | S29 | opération qui ne sert aucune FR |
| OP-136 | S29 | opération qui ne sert aucune FR |
| OP-137 | S29 | opération qui ne sert aucune FR |
| OP-138 | S29 | opération qui ne sert aucune FR |
| OP-139 | S29 | opération qui ne sert aucune FR |
| OP-140 | S29 | opération qui ne sert aucune FR |
| OP-141 | S29 | opération qui ne sert aucune FR |
| OP-142 | S29 | opération qui ne sert aucune FR |
| OP-143 | S29 | opération qui ne sert aucune FR |
| OP-144 | S29 | opération qui ne sert aucune FR |
| OP-145 | S29 | opération qui ne sert aucune FR |
| OP-146 | S29 | opération qui ne sert aucune FR |
| API-04 | S88 | type d'interface « contrat interne » hors énumération, et nommé : candidat à devenir une valeur |

---

## Relecture humaine

> Ce dossier d’architecture a été produit avec l'assistance d'une IA, à partir de l'état de session et des sources citées. Il ne remplace ni les entretiens, ni l'observation, ni le jugement des personnes concernées. Il doit être relu par les personnes désignées ; seules les approbations déclarées et enregistrées dans l'état font foi, et aucune n'est déduite de la présence de ce document.
