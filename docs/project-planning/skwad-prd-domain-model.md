---
title: "Skwad – Modèle de domaine du PRD : contextes bornés, commandes et requêtes"
status: "draft"
version: "0.2.0"
owners: ["Sébastien DEGODEZ"]
created_date: "2026-11-14"
last_updated: "2026-11-14"
source_prd_id: "PRD-2026-Q3-001"
source_prd_version: "1.1.0-draft.7"
diagram_format: "mermaid"
---

> Compagnon du PRD **PRD-2026-Q3-001** | Statut : draft | Version : 0.2.0 | Dernière mise à jour : 2026-11-14

## Objet

Ce document découpe le MVP de Skwad en dix contextes bornés et liste, pour chacun, ses agrégats, ses commandes, ses requêtes et ses événements. Il ne crée aucune exigence : chaque élément renvoie à l'épic du PRD qui le porte, et le PRD fait foi en cas d'écart (DD-040).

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
        INT["Intentions<br/>EP-004, EP-006"]
        USI["Usine<br/>EP-002, EP-003"]
        EXE["Exécution<br/>EP-007, EP-005"]
        VAL["Validation automatisée<br/>EP-012"]
        DEC["Décisions humaines<br/>EP-017"]
    end

    subgraph SUP["Support"]
        LIV["Livraison<br/>EP-013 à EP-015"]
        MOD["Modèles et coûts<br/>EP-008, EP-010, EP-011"]
        APP["Apprentissage<br/>EP-021"]
        OBS["Observabilité et mesure<br/>EP-009, EP-018 à EP-020"]
    end

    subgraph GEN["Générique"]
        ADM["Identité et audit<br/>EP-001, EP-016"]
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
| Intentions | Cœur | Intention ; Spécification | Porteur, clarification, tour de clarification, critère d'acceptation, critère écarté, scénario de validation |
| Usine | Cœur | Définition de l'usine ; Version de processus | Dépôt d'usine, graphe de processus, étape typée, instruction, skill, profil de qualité, affectation des modèles |
| Exécution | Cœur | Exécution | Étape, visite, journal, résultat d'étape, boucle bornée, suspension, reprise, environnement isolé, secret |
| Validation automatisée | Cœur | Revue ; Dossier de preuves | Quality gate, contrôle déterministe, relecteur, constat, vérification d'un constat, verdict, échec hérité |
| Décisions humaines | Cœur | Demande de validation | Décision, acceptation, rejet, motif, délégué désigné, relance, file des décisions |
| Livraison | Support | Livraison | Branche dédiée, révision livrée, demande de fusion, démonstration, mode de fusion |
| Modèles et coûts | Support | Fournisseur ; Budget | Compte d'IA, classe de modèle, modèle de repli, barème de prix, coût mesuré, coût estimé |
| Apprentissage | Support | Proposition d'amélioration | Motif de rejet agrégé, version proposée, approbation du concepteur |
| Observabilité et mesure | Support | Aucun (projections) | Chronologie, journal d'étape, indicateur, référence de délai |
| Identité et audit | Générique | Équipe ; Projet ; Utilisateur | Rôle, habilitation, journal d'audit, signal d'adoption |
| Canaux | Générique | Aucun (traduction) | Événement de canal, liaison de canal, déduplication |

## Commandes

Une commande est refusée si son auteur n'est pas habilité (contexte Identité et audit) ou si l'agrégat n'est pas dans l'état attendu. « Moteur » désigne le moteur d'exécution agissant sans humain.

### Intentions

| Commande | Acteur | Agrégat | Effet | Épic |
|----------|--------|---------|-------|------|
| `SoumettreIntention` | Porteur d'intention, via un canal ou le web | Intention | Intention créée et rattachée à un projet | EP-004 |
| `RefuserIntention` | Moteur | Intention | Demande d'un auteur non habilité refusée avec un motif publié | EP-004 |
| `DemanderClarification` | Moteur | Intention | Question posée au porteur, tour de clarification ouvert | EP-006 |
| `RépondreClarification` | Porteur d'intention | Intention | Réponse enregistrée, tour clos | EP-006 |
| `DériverSpécification` | Moteur | Spécification | Critères d'acceptation et scénarios de validation dérivés, critères sans source écartés | EP-006 |
| `FigerSpécification` | Moteur | Spécification | Spécification rendue immuable pour l'exécution | EP-006 |
| `ArrêterIntention` | Porteur, concepteur d'usine, opérateur plateforme | Intention | Intention arrêtée, exécution en cours arrêtée | EP-004 |
| `RelancerIntention` | Porteur d'intention | Intention | Nouvelle intention liée à une intention terminée | EP-004 |

### Usine

| Commande | Acteur | Agrégat | Effet | Épic |
|----------|--------|---------|-------|------|
| `DéclarerDépôtUsine` | Opérateur plateforme | Définition de l'usine | Dépôt d'usine rattaché à l'équipe | EP-002 |
| `ValiderDéfinition` | Concepteur d'usine, hors instance ou sur l'instance | Définition de l'usine | Rapport de validation, sans effet sur la version active | EP-002 |
| `ActiverVersion` | Moteur, à l'intégration d'un changement du dépôt d'usine | Version de processus | Nouvelle version active, identifiée par l'empreinte de son contenu assemblé | EP-002 |
| `RefuserActivation` | Moteur | Version de processus | Version invalide refusée, version précédente conservée | EP-002 |
| `DésignerDélégué` | Concepteur d'usine, dans la définition | Définition de l'usine | Délégué désigné pour un projet | EP-017 |

### Exécution

| Commande | Acteur | Agrégat | Effet | Épic |
|----------|--------|---------|-------|------|
| `DémarrerExécution` | Moteur, sur une spécification figée | Exécution | Exécution créée avec sa version de processus figée, ou placée en file | EP-007 |
| `ProvisionnerEnvironnement` | Moteur | Exécution | Environnement isolé créé, secrets injectés par leur nom | EP-005 |
| `ExécuterÉtape` | Moteur | Exécution | Étape lancée : tour d'agent, commande déterministe ou attente d'une décision | EP-007 |
| `EnregistrerRésultatÉtape` | Moteur | Exécution | Résultat conforme au schéma ajouté au journal ; réponse hors schéma refusée (DD-038) | EP-007 |
| `SuivreTransition` | Moteur | Exécution | Étape suivante choisie d'après le résultat ; borne de boucle vérifiée | EP-007 |
| `SuspendreExécution` | Moteur | Exécution | Exécution suspendue (budget, secret manquant), environnement libéré | EP-007, EP-005 |
| `ReprendreExécution` | Concepteur d'usine, opérateur plateforme | Exécution | Reprise depuis le journal, étapes terminées non réexécutées (DD-036) | EP-007 |
| `ArrêterExécution` | Porteur, concepteur d'usine, opérateur plateforme | Exécution | Exécution arrêtée, statut terminal | EP-007 |
| `DéclarerÉchec` | Moteur | Exécution | Échec véridique enregistré et publié | EP-007 |
| `EnregistrerSecret` | Concepteur d'usine | Projet ou équipe | Valeur enregistrée, jamais réaffichée | EP-005 |

### Validation automatisée

| Commande | Acteur | Agrégat | Effet | Épic |
|----------|--------|---------|-------|------|
| `ExécuterQualityGates` | Moteur | Dossier de preuves | Contrôles déterministes exécutés, résultats classés (régression ou échec hérité) | EP-012 |
| `LancerRevue` | Moteur | Revue | Relecteurs indépendants lancés, sans droit d'écriture | EP-012 |
| `EnregistrerConstat` | Moteur, pour un relecteur | Revue | Constat enregistré avec sa sévérité et son emplacement | EP-012 |
| `VérifierConstat` | Moteur, pour un agent vérificateur distinct | Revue | Constat confirmé, réfuté ou invérifiable | EP-012 |
| `CalculerVerdict` | Moteur | Revue | Verdict calculé à partir des constats non réfutés ; aucun agent ne le prononce (DD-038) | EP-012 |
| `ProduireDossierDePreuves` | Moteur | Dossier de preuves | Dossier assemblé et figé pour la révision | EP-012 |

### Livraison

| Commande | Acteur | Agrégat | Effet | Épic |
|----------|--------|---------|-------|------|
| `OuvrirDemandeDeFusion` | Moteur | Livraison | Demande de fusion ouverte en brouillon au premier commit | EP-013 |
| `DéployerDémonstration` | Moteur | Livraison | Démonstration à accès restreint mise à disposition | EP-013 |
| `RedéployerDémonstration` | Porteur d'intention | Livraison | Démonstration expirée redéployée sur la même révision | EP-013 |
| `MarquerPrêteÀValider` | Moteur, après la réussite de l'intégration continue de l'équipe | Livraison | Livraison proposée à la validation humaine | EP-014 |
| `MettreÀJourLivraison` | Moteur, quand la branche cible a évolué | Livraison | Révision mise à jour, vérifiée de nouveau, validation à refaire | EP-014 |
| `FusionnerRévisionAcceptée` | Moteur | Livraison | Seule la révision acceptée est fusionnée (DD-037) | EP-014 |
| `DétruireDémonstration` | Moteur | Livraison | Démonstration détruite après la décision ou à l'expiration | EP-013 |

### Décisions humaines

| Commande | Acteur | Agrégat | Effet | Épic |
|----------|--------|---------|-------|------|
| `OuvrirDemandeDeValidation` | Moteur | Demande de validation | Demande ouverte sur une révision précise | EP-017 |
| `AccepterLivraison` | Porteur ou délégué désigné | Demande de validation | Acceptation enregistrée pour la révision ouverte, non modifiable | EP-017 |
| `RejeterLivraison` | Porteur ou délégué désigné | Demande de validation | Rejet enregistré avec catégorie et motif obligatoires | EP-017 |
| `RelancerDécision` | Moteur, à l'expiration du délai de relance | Demande de validation | Relance publiée sur le canal d'origine | EP-017 |
| `RemplacerDemande` | Moteur, quand la révision change | Demande de validation | Demande close, nouvelle demande ouverte sur la nouvelle révision | EP-017 |

### Modèles et coûts

| Commande | Acteur | Agrégat | Effet | Épic |
|----------|--------|---------|-------|------|
| `ConfigurerFournisseur` | Concepteur d'usine | Fournisseur | Fournisseur, modèles et clé nommée enregistrés | EP-008 |
| `DéclarerEnvironnementAgents` | Concepteur d'usine | Fournisseur | Environnement d'exécution d'agents déclaré avec ses capacités | EP-008 |
| `FixerBudget` | Opérateur plateforme (équipe), concepteur d'usine (projet, exécution) | Budget | Budget bloquant enregistré | EP-010 |
| `ImputerCoût` | Moteur | Budget | Coût mesuré ou estimé imputé à l'étape, à l'exécution, au projet et à l'équipe | EP-010 |
| `BloquerSurBudget` | Moteur | Budget | Aucune requête émise après l'atteinte d'un budget ; exécution suspendue | EP-011 |
| `BasculerSurModèleDeRepli` | Moteur | Fournisseur | Modèle de repli utilisé, sans jamais élargir les droits de l'étape | EP-008 |

### Apprentissage

| Commande | Acteur | Agrégat | Effet | Épic |
|----------|--------|---------|-------|------|
| `ProposerAmélioration` | Moteur, à partir des motifs de rejet | Proposition d'amélioration | Proposition de nouvelle version de la définition | EP-021 |
| `ApprouverAmélioration` | Concepteur d'usine | Proposition d'amélioration | Changement intégré au dépôt d'usine, puis activé comme toute version | EP-021 |
| `ÉcarterAmélioration` | Concepteur d'usine | Proposition d'amélioration | Proposition close sans effet | EP-021 |

### Identité et audit

| Commande | Acteur | Agrégat | Effet | Épic |
|----------|--------|---------|-------|------|
| `CréerÉquipe`, `CréerProjet` | Opérateur plateforme | Équipe, Projet | Équipe ou projet créé, dépôt rattaché | EP-001 |
| `AttribuerRôle`, `RetirerRôle` | Opérateur plateforme | Utilisateur | Habilitation modifiée, inscrite à l'audit | EP-001 |
| `LierCanal` | Opérateur plateforme | Équipe | Organisation GitHub ou espace Slack lié | EP-001 |
| `DéclarerDomaineRéglementé` | Opérateur plateforme | Projet | Avertissement activé ou retiré pour le projet | EP-016 |
| `ActiverSignalAdoption`, `DésactiverSignalAdoption` | Opérateur plateforme, depuis l'aperçu | Instance | Signal mensuel anonyme activé ou arrêté | EP-016 |
| `EnregistrerRéférenceDeDélai` | Responsable d'équipe | Équipe | Référence de délai enregistrée avec sa période et sa méthode | EP-018 |

## Requêtes

Chaque requête lit une projection. La colonne « Source » nomme les événements qui l'alimentent.

| Requête | Demandeur | Résultat | Source | Épic |
|---------|-----------|----------|--------|------|
| `ObtenirIntention` | Porteur, concepteur d'usine | État, historique, clarifications, critères écartés, liens vers l'exécution et la livraison | Intentions, Exécution, Livraison | EP-004 |
| `ListerIntentions` | Tout utilisateur du projet | Intentions filtrées par projet, état et porteur | Intentions | EP-004 |
| `ObtenirSpécification` | Porteur, concepteur d'usine | Critères d'acceptation et leur source ; scénarios jamais exposés aux agents producteurs | Intentions | EP-006 |
| `ObtenirDéfinitionActive` | Concepteur d'usine | Définition assemblée d'un projet et origine de chaque élément (Skwad, équipe, projet) | Usine | EP-002 |
| `ObtenirGrapheProcessus` | Concepteur d'usine | Graphe d'une version : étapes typées, transitions, bornes | Usine | EP-002 |
| `ListerVersionsProcessus` | Concepteur d'usine | Versions, empreintes et dates d'activation | Usine | EP-002 |
| `ObtenirExécution` | Porteur, concepteur d'usine, opérateur plateforme | Statut, version de processus, étape en cours, visites par étape | Journal d'exécution | EP-007 |
| `ObtenirGrapheExécution` | Idem | Graphe du processus avec les étapes terminées, en cours et à venir | Journal d'exécution | EP-007, EP-009 |
| `ObtenirChronologie` | Idem | Événements d'une exécution dans l'ordre, en temps réel | Journal d'exécution | EP-009 |
| `ObtenirJournalÉtape` | Concepteur d'usine | Entrée, résultat, sortie détaillée et coût d'une étape | Journal d'exécution | EP-009 |
| `ListerExécutions` | Opérateur plateforme, concepteur d'usine | Exécutions par statut, projet et file d'attente | Journal d'exécution | EP-007 |
| `ObtenirDossierDePreuves` | Porteur, concepteur d'usine | Quality gates, revues, constats et leur vérification, verdict | Validation automatisée | EP-012 |
| `ObtenirRevue` | Concepteur d'usine | Constats par relecteur, verdict de chaque vérification, constats retenus | Validation automatisée | EP-012 |
| `ObtenirLivraison` | Porteur ou délégué | Révision livrée, demande de fusion, démonstration, état de l'intégration continue | Livraison | EP-013 |
| `ObtenirFileDesDécisions` | Tout utilisateur | Clarifications et validations qui l'attendent, par ancienneté | Intentions, Décisions humaines | EP-017 |
| `ObtenirHistoriqueDécisions` | Porteur, concepteur d'usine | Décisions, auteurs, motifs et tentatives refusées d'une intention | Décisions humaines | EP-017 |
| `ObtenirCoûts` | Concepteur d'usine, responsable d'équipe | Coût mesuré, estimé ou incomplet par étape, exécution, livraison, projet et équipe | Modèles et coûts | EP-010 |
| `ObtenirConsommationBudget` | Concepteur d'usine, opérateur plateforme | Consommé et restant de chaque budget applicable | Modèles et coûts | EP-010 |
| `ListerFournisseurs` | Concepteur d'usine | Fournisseurs, modèles, comptes d'IA et capacités des environnements d'agents | Modèles et coûts | EP-008 |
| `ListerPropositionsAmélioration` | Concepteur d'usine | Propositions ouvertes et leurs motifs d'origine | Apprentissage | EP-021 |
| `ObtenirIndicateurs` | Responsable d'équipe | Délai médian, validation au premier essai, provenance, coût par livraison | Intentions, Décisions humaines, Livraison, Modèles et coûts | EP-020 |
| `ConsulterJournalAudit` | Opérateur plateforme | Actions d'administration, décisions et refus d'habilitation | Identité et audit | EP-001 |
| `ObtenirAperçuSignalAdoption` | Opérateur plateforme | Contenu exact du prochain signal, sans transmission | Identité et audit | EP-016 |

## Événements de domaine

Les événements sont au passé et immuables. Ceux du contexte Exécution forment le journal d'une exécution.

| Contexte | Événements | Consommateurs |
|----------|------------|---------------|
| Intentions | `IntentionSoumise`, `IntentionRefusée`, `ClarificationDemandée`, `ClarificationRépondue`, `SpécificationFigée`, `IntentionArrêtée` | Exécution, Canaux, Observabilité et mesure |
| Usine | `VersionActivée`, `ActivationRefusée` | Exécution, Apprentissage |
| Exécution | `ExécutionDémarrée`, `ÉtapeDémarrée`, `RésultatÉtapeEnregistré`, `TransitionSuivie`, `ExécutionSuspendue`, `ExécutionReprise`, `ExécutionArrêtée`, `ExécutionÉchouée`, `ExécutionTerminée` | Validation automatisée, Livraison, Modèles et coûts, Observabilité et mesure |
| Validation automatisée | `QualityGatesExécutées`, `ConstatEnregistré`, `ConstatVérifié`, `VerdictCalculé`, `DossierDePreuvesProduit` | Exécution, Livraison |
| Livraison | `DemandeDeFusionOuverte`, `DémonstrationDéployée`, `LivraisonPrêteÀValider`, `LivraisonMiseÀJour`, `RévisionFusionnée`, `DémonstrationDétruite` | Décisions humaines, Canaux, Observabilité et mesure |
| Décisions humaines | `DemandeDeValidationOuverte`, `LivraisonAcceptée`, `LivraisonRejetée`, `DécisionRelancée` | Livraison, Exécution, Apprentissage, Observabilité et mesure |
| Modèles et coûts | `CoûtImputé`, `BudgetAtteint`, `ModèleDeRepliUtilisé` | Exécution, Observabilité et mesure |
| Apprentissage | `AméliorationProposée`, `AméliorationApprouvée`, `AméliorationÉcartée` | Usine |
| Identité et audit | `RôleAttribué`, `RôleRetiré`, `ProjetCréé`, `SignalAdoptionActivé` | Tous, par identifiant |

## Points ouverts

| ID | Question | Pourquoi c'est important |
|----|----------|--------------------------|
| DM-01 | Les relecteurs d'une revue tournent-ils en parallèle dès le MVP ? Le PRD place les étapes parallèles à la 1.0 (DD-027), alors que la revue par lectures indépendantes en a besoin (DD-038). | Conditionne `LancerRevue` et la durée d'une exécution. |
| DM-02 | Observabilité et Mesure forment-elles un seul contexte ou deux ? Elles sont regroupées ici, car aucune ne possède d'agrégat. | Conditionne le découpage des modules de lecture. |
| DM-03 | Les environnements d'exécution d'agents imposés au lancement (BRD_CON-006) restent-ils les deux seuls adaptateurs du moteur au MVP ? | Conditionne le contrat d'adaptateur de DD-034. |
| DM-04 | Le journal d'audit doit-il être chaîné par empreinte, ou l'ajout seul suffit-il ? | Conditionne le stockage du contexte Identité et audit. |
