---
title: "Skwad – Modèle de domaine du PRD : contextes bornés, commandes et requêtes"
status: "draft"
version: "0.1.0"
owners: ["Sébastien DEGODEZ"]
created_date: "2026-11-14"
last_updated: "2026-11-14"
source_prd_id: "PRD-2026-Q3-001"
source_prd_version: "1.1.0-draft.3"
diagram_format: "mermaid"
---

> Compagnon du PRD **PRD-2026-Q3-001** | Statut : draft | Version : 0.1.0 | Dernière mise à jour : 2026-11-14

## Objet

Ce document découpe le MVP de Skwad en dix contextes bornés et liste, pour chacun, ses agrégats, ses commandes, ses requêtes et ses événements. Il ne crée aucune exigence : chaque élément renvoie à l'épic du PRD qui le porte, et le PRD fait foi en cas d'écart (DD-040).

Les noms des agrégats, des commandes, des requêtes et des événements sont en anglais, comme dans le code ; le reste du document suit le glossaire français du PRD.

Deux règles viennent des décisions du moteur d'exécution :

* Une commande n'a d'effet qu'en ajoutant des événements au journal de son agrégat ; pour une exécution, ce journal fait foi (DD-036).
* Une requête lit une projection et ne modifie rien ; aucune projection n'est une source de vérité (DD-036).

## Carte des contextes

Le contexte Exécution est le cœur du produit : il est le seul à écrire le journal d'une exécution, et tous les autres le lisent ou lui commandent.

```mermaid
flowchart TB
    subgraph EXT["Systèmes externes"]
        GH["GitHub"]
        SL["Slack"]
        FM["Fournisseurs de modèles"]
        RT["Environnements d'exécution d'agents"]
    end

    subgraph CORE["Cœur"]
        INT["Intentions<br/>EP-001, EP-002"]
        USI["Usine<br/>EP-003"]
        EXE["Exécution<br/>EP-004, EP-005"]
        VAL["Validation automatisée<br/>EP-006"]
        DEC["Décisions humaines<br/>EP-008"]
    end

    subgraph SUP["Support"]
        LIV["Livraison<br/>EP-007"]
        MOD["Modèles et coûts<br/>EP-009, EP-012"]
        APP["Apprentissage<br/>EP-010"]
        OBS["Observabilité et mesure<br/>EP-009, EP-013"]
    end

    subgraph GEN["Générique"]
        ADM["Identité et audit<br/>EP-011, EP-014"]
        CAN["Canaux<br/>couche anticorruption"]
    end

    GH <--> CAN
    SL <--> CAN
    CAN -->|"événements de canal traduits"| INT
    CAN -->|"réponses et relectures traduites"| DEC
    INT -->|"client → fournisseur :<br/>spécification figée"| EXE
    USI -->|"langage publié :<br/>version de processus figée"| EXE
    EXE -->|"résultats d'étape"| VAL
    VAL -->|"verdict et dossier de preuves"| LIV
    EXE -->|"révision produite"| LIV
    LIV -->|"livraison prête à valider"| DEC
    DEC -->|"acceptation ou rejet"| LIV
    DEC -->|"motif de rejet"| APP
    APP -->|"proposition de version"| USI
    EXE -->|"conformiste :<br/>modèle, budget, coût"| MOD
    MOD --> FM
    EXE -->|"adaptateur de tour d'agent"| RT
    LIV -->|"demande de fusion, fusion"| CAN
    EXE -. "journal d'exécution" .-> OBS
    DEC -. "décisions" .-> OBS
    MOD -. "coûts" .-> OBS
    ADM -. "noyau partagé :<br/>équipe, projet, rôle" .-> CORE
```

| Relation | Sens | Motif |
|----------|------|-------|
| Canaux → Intentions, Décisions humaines | Amont → aval | Couche anticorruption : aucun type de GitHub ou de Slack n'entre dans le domaine |
| Usine → Exécution | Amont → aval | Langage publié : la version de processus est figée au démarrage d'une exécution |
| Intentions → Exécution | Client → fournisseur | L'exécution consomme la spécification et les scénarios sans pouvoir les modifier |
| Exécution → Validation automatisée | Amont → aval | Les relecteurs et les contrôles lisent les résultats d'étape, sans droit d'écriture |
| Exécution → Modèles et coûts | Conformiste | Le moteur applique la classe de modèle et le budget tels que ce contexte les résout |
| Exécution → Environnements d'agents | Adaptateur | Un environnement exécute un tour d'agent ; il ne possède ni session ni journal (DD-034) |
| Observabilité et mesure | Lecture seule | Projections du journal, des décisions et des coûts ; aucune commande métier |
| Identité et audit | Noyau partagé | Équipe, projet, utilisateur et rôle sont référencés par identifiant dans tous les contextes |

## Contextes : agrégats et langage

| Contexte | Type | Agrégats | Termes propres |
|----------|------|----------|----------------|
| Intentions | Cœur | `Intent` ; `Specification` | Porteur, clarification, tour de clarification, critère d'acceptation, critère écarté, scénario de validation |
| Usine | Cœur | `FactoryDefinition` ; `ProcessVersion` | Dépôt d'usine, graphe de processus, étape typée, instruction, skill, profil de qualité, affectation des modèles |
| Exécution | Cœur | `Run` | Étape, visite, journal, résultat d'étape, boucle bornée, suspension, reprise, environnement isolé, secret |
| Validation automatisée | Cœur | `Review` ; `EvidenceFile` | Quality gate, contrôle déterministe, relecteur, constat, vérification d'un constat, verdict, échec hérité |
| Décisions humaines | Cœur | `ValidationRequest` | Décision, acceptation, rejet, motif, délégué désigné, relance, file des décisions |
| Livraison | Support | `Delivery` | Branche dédiée, révision livrée, demande de fusion, démonstration, mode de fusion |
| Modèles et coûts | Support | `Provider` ; `Budget` | Compte d'IA, classe de modèle, modèle de repli, barème de prix, coût mesuré, coût estimé |
| Apprentissage | Support | `ImprovementProposal` | Motif de rejet agrégé, version proposée, approbation du concepteur |
| Observabilité et mesure | Support | Aucun (projections) | Chronologie, journal d'étape, indicateur, référence de délai |
| Identité et audit | Générique | `Team` ; `Project` ; `User` | Rôle, habilitation, journal d'audit, signal d'adoption |
| Canaux | Générique | Aucun (traduction) | Événement de canal, liaison de canal, déduplication |

## Commandes

Une commande est refusée si son auteur n'est pas habilité (contexte Identité et audit) ou si l'agrégat n'est pas dans l'état attendu. « Moteur » désigne le moteur d'exécution agissant sans humain.

### Intentions

| Commande | Acteur | Agrégat | Effet | Épic |
|----------|--------|---------|-------|------|
| `SubmitIntent` | Porteur d'intention, via un canal ou le web | `Intent` | Intention créée et rattachée à un projet | EP-001 |
| `RefuseIntent` | Moteur | `Intent` | Demande d'un auteur non habilité refusée avec un motif publié | EP-001 |
| `RequestClarification` | Moteur | `Intent` | Question posée au porteur, tour de clarification ouvert | EP-002 |
| `AnswerClarification` | Porteur d'intention | `Intent` | Réponse enregistrée, tour clos | EP-002 |
| `DeriveSpecification` | Moteur | `Specification` | Critères d'acceptation et scénarios de validation dérivés, critères sans source écartés | EP-002 |
| `FreezeSpecification` | Moteur | `Specification` | Spécification rendue immuable pour l'exécution | EP-002 |
| `StopIntent` | Porteur, concepteur d'usine, opérateur plateforme | `Intent` | Intention arrêtée, exécution en cours arrêtée | EP-001 |
| `ResubmitIntent` | Porteur d'intention | `Intent` | Nouvelle intention liée à une intention terminée | EP-001 |

### Usine

| Commande | Acteur | Agrégat | Effet | Épic |
|----------|--------|---------|-------|------|
| `DeclareFactoryRepository` | Opérateur plateforme | `FactoryDefinition` | Dépôt d'usine rattaché à l'équipe | EP-003 |
| `ValidateDefinition` | Concepteur d'usine, hors instance ou sur l'instance | `FactoryDefinition` | Rapport de validation, sans effet sur la version active | EP-003 |
| `ActivateVersion` | Moteur, à l'intégration d'un changement du dépôt d'usine | `ProcessVersion` | Nouvelle version active, identifiée par l'empreinte de son contenu assemblé | EP-003 |
| `RefuseActivation` | Moteur | `ProcessVersion` | Version invalide refusée, version précédente conservée | EP-003 |
| `DesignateDelegate` | Concepteur d'usine, dans la définition | `FactoryDefinition` | Délégué désigné pour un projet | EP-008 |

### Exécution

| Commande | Acteur | Agrégat | Effet | Épic |
|----------|--------|---------|-------|------|
| `StartRun` | Moteur, sur une spécification figée | `Run` | Exécution créée avec sa version de processus figée, ou placée en file | EP-004 |
| `ProvisionEnvironment` | Moteur | `Run` | Environnement isolé créé, secrets injectés par leur nom | EP-005 |
| `ExecuteStep` | Moteur | `Run` | Étape lancée : tour d'agent, commande déterministe ou attente d'une décision | EP-004 |
| `RecordStepResult` | Moteur | `Run` | Résultat conforme au schéma ajouté au journal ; réponse hors schéma refusée (DD-038) | EP-004 |
| `FollowTransition` | Moteur | `Run` | Étape suivante choisie d'après le résultat ; borne de boucle vérifiée | EP-004 |
| `SuspendRun` | Moteur | `Run` | Exécution suspendue (budget, secret manquant), environnement libéré | EP-004, EP-005 |
| `ResumeRun` | Concepteur d'usine, opérateur plateforme | `Run` | Reprise depuis le journal, étapes terminées non réexécutées (DD-036) | EP-004 |
| `StopRun` | Porteur, concepteur d'usine, opérateur plateforme | `Run` | Exécution arrêtée, statut terminal | EP-004 |
| `FailRun` | Moteur | `Run` | Échec véridique enregistré et publié | EP-004 |
| `StoreSecret` | Concepteur d'usine | `Project`, `Team` | Valeur enregistrée, jamais réaffichée | EP-005 |

### Validation automatisée

| Commande | Acteur | Agrégat | Effet | Épic |
|----------|--------|---------|-------|------|
| `RunQualityGates` | Moteur | `EvidenceFile` | Contrôles déterministes exécutés, résultats classés (régression ou échec hérité) | EP-006 |
| `StartReview` | Moteur | `Review` | Relecteurs indépendants lancés, sans droit d'écriture | EP-006 |
| `RecordFinding` | Moteur, pour un relecteur | `Review` | Constat enregistré avec sa sévérité et son emplacement | EP-006 |
| `CheckFinding` | Moteur, pour un agent vérificateur distinct | `Review` | Constat confirmé, réfuté ou invérifiable | EP-006 |
| `ComputeVerdict` | Moteur | `Review` | Verdict calculé à partir des constats non réfutés ; aucun agent ne le prononce (DD-038) | EP-006 |
| `ProduceEvidenceFile` | Moteur | `EvidenceFile` | Dossier assemblé et figé pour la révision | EP-006 |

### Livraison

| Commande | Acteur | Agrégat | Effet | Épic |
|----------|--------|---------|-------|------|
| `OpenPullRequest` | Moteur | `Delivery` | Demande de fusion ouverte en brouillon au premier commit | EP-007 |
| `DeployDemo` | Moteur | `Delivery` | Démonstration à accès restreint mise à disposition | EP-007 |
| `RedeployDemo` | Porteur d'intention | `Delivery` | Démonstration expirée redéployée sur la même révision | EP-007 |
| `MarkReadyForValidation` | Moteur, après la réussite de l'intégration continue de l'équipe | `Delivery` | Livraison proposée à la validation humaine | EP-007 |
| `UpdateDelivery` | Moteur, quand la branche cible a évolué | `Delivery` | Révision mise à jour, vérifiée de nouveau, validation à refaire | EP-007 |
| `MergeAcceptedRevision` | Moteur | `Delivery` | Seule la révision acceptée est fusionnée (DD-037) | EP-007 |
| `DestroyDemo` | Moteur | `Delivery` | Démonstration détruite après la décision ou à l'expiration | EP-007 |

### Décisions humaines

| Commande | Acteur | Agrégat | Effet | Épic |
|----------|--------|---------|-------|------|
| `OpenValidationRequest` | Moteur | `ValidationRequest` | Demande ouverte sur une révision précise | EP-008 |
| `AcceptDelivery` | Porteur ou délégué désigné | `ValidationRequest` | Acceptation enregistrée pour la révision ouverte, non modifiable | EP-008 |
| `RejectDelivery` | Porteur ou délégué désigné | `ValidationRequest` | Rejet enregistré avec catégorie et motif obligatoires | EP-008 |
| `RemindDecision` | Moteur, à l'expiration du délai de relance | `ValidationRequest` | Relance publiée sur le canal d'origine | EP-008 |
| `ReplaceValidationRequest` | Moteur, quand la révision change | `ValidationRequest` | Demande close, nouvelle demande ouverte sur la nouvelle révision | EP-008 |

### Modèles et coûts

| Commande | Acteur | Agrégat | Effet | Épic |
|----------|--------|---------|-------|------|
| `ConfigureProvider` | Concepteur d'usine | `Provider` | Fournisseur, modèles et clé nommée enregistrés | EP-012 |
| `DeclareAgentRuntime` | Concepteur d'usine | `Provider` | Environnement d'exécution d'agents déclaré avec ses capacités | EP-012 |
| `SetBudget` | Opérateur plateforme (équipe), concepteur d'usine (projet, exécution) | `Budget` | Budget bloquant enregistré | EP-009 |
| `ChargeCost` | Moteur | `Budget` | Coût mesuré ou estimé imputé à l'étape, à l'exécution, au projet et à l'équipe | EP-009 |
| `BlockOnBudget` | Moteur | `Budget` | Aucune requête émise après l'atteinte d'un budget ; exécution suspendue | EP-009 |
| `SwitchToFallbackModel` | Moteur | `Provider` | Modèle de repli utilisé, sans jamais élargir les droits de l'étape | EP-012 |

### Apprentissage

| Commande | Acteur | Agrégat | Effet | Épic |
|----------|--------|---------|-------|------|
| `ProposeImprovement` | Moteur, à partir des motifs de rejet | `ImprovementProposal` | Proposition de nouvelle version de la définition | EP-010 |
| `ApproveImprovement` | Concepteur d'usine | `ImprovementProposal` | Changement intégré au dépôt d'usine, puis activé comme toute version | EP-010 |
| `DismissImprovement` | Concepteur d'usine | `ImprovementProposal` | Proposition close sans effet | EP-010 |

### Identité et audit

| Commande | Acteur | Agrégat | Effet | Épic |
|----------|--------|---------|-------|------|
| `CreateTeam`, `CreateProject` | Opérateur plateforme | `Team`, `Project` | Équipe ou projet créé, dépôt rattaché | EP-011 |
| `AssignRole`, `RevokeRole` | Opérateur plateforme | `User` | Habilitation modifiée, inscrite à l'audit | EP-011 |
| `LinkChannel` | Opérateur plateforme | `Team` | Organisation GitHub ou espace Slack lié | EP-011 |
| `DeclareRegulatedDomain` | Opérateur plateforme | `Project` | Avertissement activé ou retiré pour le projet | EP-014 |
| `EnableAdoptionSignal`, `DisableAdoptionSignal` | Opérateur plateforme, depuis l'aperçu | `Instance` | Signal mensuel anonyme activé ou arrêté | EP-014 |
| `RecordLeadTimeBaseline` | Responsable d'équipe | `Team` | Référence de délai enregistrée avec sa période et sa méthode | EP-013 |

## Requêtes

Chaque requête lit une projection. La colonne « Source » nomme les événements qui l'alimentent.

| Requête | Demandeur | Résultat | Source | Épic |
|---------|-----------|----------|--------|------|
| `GetIntent` | Porteur, concepteur d'usine | État, historique, clarifications, critères écartés, liens vers l'exécution et la livraison | Intentions, Exécution, Livraison | EP-001 |
| `ListIntents` | Tout utilisateur du projet | Intentions filtrées par projet, état et porteur | Intentions | EP-001 |
| `GetSpecification` | Porteur, concepteur d'usine | Critères d'acceptation et leur source ; scénarios jamais exposés aux agents producteurs | Intentions | EP-002 |
| `GetActiveDefinition` | Concepteur d'usine | Définition assemblée d'un projet et origine de chaque élément (Skwad, équipe, projet) | Usine | EP-003 |
| `GetProcessGraph` | Concepteur d'usine | Graphe d'une version : étapes typées, transitions, bornes | Usine | EP-003 |
| `ListProcessVersions` | Concepteur d'usine | Versions, empreintes et dates d'activation | Usine | EP-003 |
| `GetRun` | Porteur, concepteur d'usine, opérateur plateforme | Statut, version de processus, étape en cours, visites par étape | Journal d'exécution | EP-004 |
| `GetRunGraph` | Idem | Graphe du processus avec les étapes terminées, en cours et à venir | Journal d'exécution | EP-004, EP-009 |
| `GetRunTimeline` | Idem | Événements d'une exécution dans l'ordre, en temps réel | Journal d'exécution | EP-009 |
| `GetStepLog` | Concepteur d'usine | Entrée, résultat, sortie détaillée et coût d'une étape | Journal d'exécution | EP-009 |
| `ListRuns` | Opérateur plateforme, concepteur d'usine | Exécutions par statut, projet et file d'attente | Journal d'exécution | EP-004 |
| `GetEvidenceFile` | Porteur, concepteur d'usine | Quality gates, revues, constats et leur vérification, verdict | Validation automatisée | EP-006 |
| `GetReview` | Concepteur d'usine | Constats par relecteur, verdict de chaque vérification, constats retenus | Validation automatisée | EP-006 |
| `GetDelivery` | Porteur ou délégué | Révision livrée, demande de fusion, démonstration, état de l'intégration continue | Livraison | EP-007 |
| `GetDecisionQueue` | Tout utilisateur | Clarifications et validations qui l'attendent, par ancienneté | Intentions, Décisions humaines | EP-008 |
| `GetDecisionHistory` | Porteur, concepteur d'usine | Décisions, auteurs, motifs et tentatives refusées d'une intention | Décisions humaines | EP-008 |
| `GetCosts` | Concepteur d'usine, responsable d'équipe | Coût mesuré, estimé ou incomplet par étape, exécution, livraison, projet et équipe | Modèles et coûts | EP-009 |
| `GetBudgetUsage` | Concepteur d'usine, opérateur plateforme | Consommé et restant de chaque budget applicable | Modèles et coûts | EP-009 |
| `ListProviders` | Concepteur d'usine | Fournisseurs, modèles, comptes d'IA et capacités des environnements d'agents | Modèles et coûts | EP-012 |
| `ListImprovementProposals` | Concepteur d'usine | Propositions ouvertes et leurs motifs d'origine | Apprentissage | EP-010 |
| `GetMetrics` | Responsable d'équipe | Délai médian, validation au premier essai, provenance, coût par livraison | Intentions, Décisions humaines, Livraison, Modèles et coûts | EP-013 |
| `GetAuditLog` | Opérateur plateforme | Actions d'administration, décisions et refus d'habilitation | Identité et audit | EP-011 |
| `GetAdoptionSignalPreview` | Opérateur plateforme | Contenu exact du prochain signal, sans transmission | Identité et audit | EP-014 |

## Événements de domaine

Les événements sont au passé et immuables. Ceux du contexte Exécution forment le journal d'une exécution.

| Contexte | Événements | Consommateurs |
|----------|------------|---------------|
| Intentions | `IntentSubmitted`, `IntentRefused`, `ClarificationRequested`, `ClarificationAnswered`, `SpecificationFrozen`, `IntentStopped` | Exécution, Canaux, Observabilité et mesure |
| Usine | `VersionActivated`, `ActivationRefused` | Exécution, Apprentissage |
| Exécution | `RunStarted`, `StepStarted`, `StepResultRecorded`, `TransitionFollowed`, `RunSuspended`, `RunResumed`, `RunStopped`, `RunFailed`, `RunCompleted` | Validation automatisée, Livraison, Modèles et coûts, Observabilité et mesure |
| Validation automatisée | `QualityGatesRun`, `FindingRecorded`, `FindingChecked`, `VerdictComputed`, `EvidenceFileProduced` | Exécution, Livraison |
| Livraison | `PullRequestOpened`, `DemoDeployed`, `DeliveryReadyForValidation`, `DeliveryUpdated`, `RevisionMerged`, `DemoDestroyed` | Décisions humaines, Canaux, Observabilité et mesure |
| Décisions humaines | `ValidationRequestOpened`, `DeliveryAccepted`, `DeliveryRejected`, `DecisionReminded` | Livraison, Exécution, Apprentissage, Observabilité et mesure |
| Modèles et coûts | `CostCharged`, `BudgetReached`, `FallbackModelUsed` | Exécution, Observabilité et mesure |
| Apprentissage | `ImprovementProposed`, `ImprovementApproved`, `ImprovementDismissed` | Usine |
| Identité et audit | `RoleAssigned`, `RoleRevoked`, `ProjectCreated`, `AdoptionSignalEnabled` | Tous, par identifiant |

## Points ouverts

| ID | Question | Pourquoi c'est important |
|----|----------|--------------------------|
| DM-01 | Les relecteurs d'une revue tournent-ils en parallèle dès le MVP ? Le PRD place les étapes parallèles à la 1.0 (DD-027), alors que la revue par lectures indépendantes en a besoin (DD-038). | Conditionne `StartReview` et la durée d'une exécution. |
| DM-02 | Observabilité et Mesure forment-elles un seul contexte ou deux ? Elles sont regroupées ici, car aucune ne possède d'agrégat. | Conditionne le découpage des modules de lecture. |
| DM-03 | Les environnements d'exécution d'agents imposés au lancement (BRD_CON-006) restent-ils les deux seuls adaptateurs du moteur au MVP ? | Conditionne le contrat d'adaptateur de DD-034. |
| DM-04 | Le journal d'audit doit-il être chaîné par empreinte, ou l'ajout seul suffit-il ? | Conditionne le stockage du contexte Identité et audit. |
