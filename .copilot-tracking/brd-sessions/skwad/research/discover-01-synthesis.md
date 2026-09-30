---
title: "Skwad – discover-01 – Preuves consolidées de la recherche comparative"
description: "Artefact de recherche principal : preuves consolidées C01–C78 citées par le BRD Skwad"
---

## Métadonnées

| Champ | Valeur |
|---|---|
| Invocation | `discover-01` (phase Discover du BRD `BRD-2026-Q3-001`, Skwad) |
| Gap traité | `GAP-D01-comparable-solutions` : solutions comparables d'usine logicielle autonome, pratiques et référentiel de qualité |
| Date de synthèse | 2026-09-27 |
| Auteur | Analyste-rédacteur délégué du BRD Builder |
| Statut | Version réduite et neutre publiée le 2026-09-28 ; preuves C03, C21, C23, C31, C32, C58, C66 et C77 corrigées le 2026-09-29 par `verify-01` |
| Règle de citation | Aucune solution concurrente n'est nommée ; le BRD cite les preuves consolidées `Cxx`. Les sources détaillées sont conservées hors dépôt par le sponsor |

### Périmètre de la recherche

La recherche a porté sur quatre solutions comparables d'usine logicielle autonome (open source ou gratuites, consultées le 2026-09-27), des sources publiques sur les usines logicielles autonomes et la réglementation européenne, et le référentiel de qualité skraft-plugin du sponsor.

## Table de correspondance des preuves consolidées

Chaque preuve consolidée est un constat neutre, formulé sans nom de produit ; les sources détaillées qui l'appuient sont conservées hors dépôt par le sponsor. Les inférences d'analyste ne sont reprises que lorsqu'elles sont signalées comme telles.

| ID | Constat neutre |
|---|---|
| C01 | Les usines logicielles autonomes étudiées se définissent comme un harnais déterministe (processus déclaratifs versionnés) autour d'agents d'IA non déterministes, l'humain supervisant spécifications, garde-fous et résultats. |
| C02 | L'autonomie est décrite comme un continuum adopté progressivement ; la transition la plus difficile consiste à remplacer la revue humaine par une vérification structurée, et une responsabilité humaine identifiable subsiste. |
| C03 | Le cycle outillé publié s'arrête à la demande de fusion ou, dans deux solutions, à une fusion automatique optionnelle (désactivée par défaut) après réussite des contrôles d'intégration continue ; aucune ne soumet la fusion à une validation humaine du résultat observable ; la mise en production, la recette et le suivi après déploiement ne sont pas couverts, hormis des étapes de déploiement génériques dans une solution et un cycle jusqu'au déploiement en conception dans une autre (corrigé, voir C79 de `verify-01`). |
| C04 | Aucune solution ne fournit d'environnement de démonstration par livraison comme objet de premier rang ; seuls existent une prévisualisation temporaire vers un bac à sable d'un fournisseur unique, un accès terminal ou éditeur au bac à sable et un partage public d'exécution. |
| C05 | L'intention, la spécification et les critères d'acceptation ne sont pas des objets métier de premier rang : ils restent des fichiers ou artefacts sans traçabilité modélisée vers les vérifications et la livraison. |
| C06 | Des parcours guidés de clarification (questions avant validation), de mise en évidence des manques et de décomposition en unités bornées assorties de critères et de cas de test existent. |
| C07 | Une qualification de la demande par rapport à l'état courant du dépôt précède toute dépense ; l'absence de travail dû est une clôture motivée comptée comme un succès. |
| C08 | Les processus sont des graphes déclaratifs versionnés d'étapes typées : agent, commande déterministe, décision humaine, attente, condition, parallélisme, convergence, sous-processus et boucle à borne obligatoire. |
| C09 | La version du processus utilisée par chaque exécution est figée (empreinte de contenu ou commit épinglé) pour l'audit et la reproductibilité. |
| C10 | Des processus de référence encodent le cycle complet (triage, investigation, plan, implémentation, validation, revue, demande de fusion), la correction d'anomalies, la maintenance des dépendances et la création d'applications depuis une spécification. |
| C11 | La validation statique des définitions, la simulation à coût nul (sorties simulées, sans appel de modèle) et le refus avant toute dépense sont pratiqués. |
| C12 | La conception visuelle des processus est expérimentale ou incomplète ; la définition textuelle reste autoritaire ; une solution génère des processus depuis le langage naturel et en estime le coût ; une autre a retiré son terrain de jeu visuel. |
| C13 | Le cycle de vie d'une exécution est une machine à états explicite, avec des échecs relançables distincts de l'arrêt et du rejet ; le statut d'exécution est distinct du verdict métier et un enregistrement terminal est produit. |
| C14 | Un point de reprise est enregistré après chaque étape ; la reprise est explicite, ne réexécute pas les étapes terminées et conserve un historique immuable ; retour arrière et bifurcation sont possibles. |
| C15 | Les contrôles opérateur couvrent pause, reprise, arrêt, relance depuis une étape et pilotage d'un agent en cours avec accusés « reçu » et « appliqué ». |
| C16 | La fiabilité est construite en couches : classification des échecs, nouvelles tentatives bornées sur erreurs transitoires, repli de fournisseur, disjoncteur sur échecs répétés, chien de garde de blocage et détection de boucles. |
| C17 | La concurrence est plafonnée (global, par fournisseur, par agent) avec file d'attente ; les attentes durables ne consomment pas de ressources de calcul. |
| C18 | Le parallélisme repose sur un espace de travail isolé par exécution (branche dédiée) ; un espace partagé sans détection de conflits est relevé comme régression dans une solution. |
| C19 | Des déclencheurs planifiés ou événementiels lancent des exécutions gouvernées avec règles, déduplication, reçus et politique de chevauchement. |
| C20 | L'isolation repose sur des bacs à sable (conteneur, machine virtuelle, réseau restreint) ; l'espace de travail Git n'est pas une frontière de sécurité, plusieurs modes sont déclarés non sûrs et les agents agissent sans confirmation par action. |
| C21 | Les secrets sont résolus au plus tard, non persistés dans les sorties, masqués dans journaux, flux et traces, jamais renvoyés par l'API ; ils sont chiffrés au repos dans certaines solutions et conservés en clair dans au moins une autre ; une référence manquante échoue fermée et la configuration du dépôt cible est traitée comme non fiable (corrigé, voir C88 de `verify-01`). |
| C22 | L'accès à la forge suit le moindre privilège (jetons courts à portée déclarée) et la modification des pipelines CI est interdite aux agents. |
| C23 | Plusieurs garde-fous restent optionnels ou permissifs par défaut (politique de risque « automatique », approbation automatique des outils des agents, réseau sortant ouvert, routage permissif des échecs) ; l'isolation par conteneur est active par défaut dans deux solutions mais absente par défaut pour les dépôts de code dans une troisième ; des défauts d'autorisation ont été relevés (API sans authentification par défaut, accès direct à des objets d'autres utilisateurs) (corrigé, voir C81 de `verify-01`). |
| C24 | Les intentions entrantes, documents et sorties d'agents sont des entrées non fiables exposant à l'injection d'instructions ; seules des atténuations partielles (filtrage d'auteurs, classificateurs, isolation) sont observées. |
| C25 | Les décisions humaines sont typées (oui/non, choix, texte libre) ; une décision sans réponse échoue fermée ; répondre à une sollicitation n'est pas autoriser ; un message libre ne vaut plus approbation implicite. |
| C26 | Un rejet motivé renvoie l'exécution en planification ou en correction avec son contexte, dans une limite de reprises. |
| C27 | Deux solutions permettent de décider depuis la messagerie d'équipe (boutons, réponse en fil, message de statut édité en place) ; une troisième n'offre aucune décision dans la messagerie. |
| C28 | La forge Git sert d'entrée (mention dans une issue ou une demande de fusion, webhooks signés) et de canal de retour (commentaires et rapports publiés sur la demande de fusion). |
| C29 | Une file unifiée de décisions est triée par risque et échéance, avec résumé de risque non bloquant, décisions en masse, SLA, escalade, quorum et expiration. |
| C30 | L'autonomie est graduée par palier de risque (lecture, écriture, destructif), par politique versionnée qui ne peut que restreindre, par mode bloquant ou fenêtre d'intervention, et par politique de fusion (aucune, faible risque, toutes approuvées). |
| C31 | Les exécutions créées par des agents exigent une approbation ; la capacité des agents à piloter des exécutions est désactivée par défaut dans une solution et active avec confirmation de l'utilisateur dans une autre, afin d'éviter l'emballement récursif (corrigé d'après `verify-01`). |
| C32 | Dans au moins une solution, le verdict « vert » ne dépend que de contrôles déterministes (codes de sortie) ; ce n'est pas une pratique commune, d'autres solutions acceptant un jugement par modèle ou un consensus d'agents ; les échecs sont classés introduits, hérités ou dus à l'environnement ; les écritures externes sont vérifiées par relecture (corrigé, voir C82 de `verify-01`). |
| C33 | Des critères obligatoires non contournables et des boucles de correction bornées sont pratiqués ; la borne atteinte conduit à un échec véridique plutôt qu'à un rapport complaisant. |
| C34 | Des scénarios de bout en bout tenus hors du code (analogues à un jeu de validation retenu) et des jumeaux comportementaux de dépendances sont proposés ; dans une solution l'implémenteur lit les scénarios, si bien que l'indépendance de l'évaluation n'est démontrée nulle part. |
| C35 | Les agents peuvent optimiser les tests plutôt que le besoin (suppression ou affaiblissement de tests) ; des gardes détectent la suppression de tests et un périmètre d'écriture interdit par défaut CI, secrets et migrations. |
| C36 | Les critères sont écrits par l'humain, un évaluateur qui modifie ses propres critères dérive, les spécifications de référence sont non modifiables par les agents ; un relâchement configurable de la sévérité est un risque. |
| C37 | Des revues parallèles multi-perspectives et l'hétérogénéité des modèles sont utilisées contre la circularité producteur-juge ; plusieurs rôles ne garantissent pas des erreurs indépendantes. |
| C38 | Une sélection déterministe du meilleur candidat parmi N (changements présents, périmètre respecté, vérification réussie, plus petit changement) existe. |
| C39 | La barre de skraft-plugin impose 100 % de score de mutation sur le cœur (Domain et Application), 80 % sur les frontières (API et Infrastructure) et 100 % de couverture des lignes du cœur, sans dérogation. |
| C40 | Les disciplines de skraft-plugin couvrent TDD outside-in, RED comportemental réel, tests non tautologiques, zéro test désactivé, build sans avertissement, sens des dépendances, doubles limités aux ports sortants et Object Calisthenics dans le domaine. |
| C41 | Un contrat de preuve versionné (références Git, sorties hachées, codes de sortie, captures RED/GREEN, mutation cœur et frontières) est vérifié de façon déterministe ; une preuve manquante n'est jamais une réussite ; le verdict distingue réussite, échec et inconclusif. |
| C42 | La revue de livraison combine quatre lectures indépendantes (gates, frontières d'architecture, intégrité des tests, lecture à froid) et refuse tout défaut de sévérité moyenne ou supérieure et tout résultat inconclusif. |
| C43 | La couverture d'écosystèmes du référentiel est asymétrique : .NET complet, JavaScript Node partiel sans gate de couverture, TypeScript/frontend et Java sans adaptateur ; une pile non prise en charge bloque toute la livraison. |
| C44 | Le référentiel ne fixe aucun seuil universel de sécurité, d'accessibilité, de performance applicative ou de duplication ; un critère visuel doit être mesuré dans un vrai navigateur et une capture ne prouve ni correction ni accessibilité. |
| C45 | La preuve de livraison n'est pas une preuve de déploiement ; aucun gate d'environnement de démonstration n'est défini. |
| C46 | Pour une base existante, le comportement est caractérisé (filet de tests vert) avant modification ; les restructurations suivent des méthodes incrémentales avec équivalence des contrats. |
| C47 | Dans le référentiel, les décisions d'architecture significatives sont proposées par un agent et ratifiées par un humain avant la conception détaillée des tests. |
| C48 | skraft-plugin est sous GPL-3.0-or-later ; la section 13 de la GPLv3 autorise la combinaison avec une œuvre AGPLv3, les notices devant être conservées. |
| C49 | Un flux d'événements durable à enveloppe stable est diffusé en temps réel, conservé en journal append-only et exportable. |
| C50 | Une solution émet des traces OpenTelemetry (appels de modèle avec tokens et coût, outils, étapes) avec export configurable par équipe, expurgation et métriques internes ; une autre déclare n'avoir aucun export standard. |
| C51 | Les coûts sont mesurés par étape, modèle et exécution, parfois en direct avec la source du coût ; le coût n'est pas reporté par tous les environnements d'exécution d'agents et une solution n'a pas de coût en temps réel. |
| C52 | Aucun plafond budgétaire monétaire bloquant n'existe dans deux solutions ; la troisième réserve le budget, alerte à 80 % et suspend l'exécution, mais saute la réservation en auto-hébergement ; un plafond par étape n'existe que pour un fournisseur. |
| C53 | Une page d'exécution riche présente statut, itération, progression, tâches (modèle, durée), chronologie unifiée humain-agent-système, sortie en direct, coûts, erreurs détaillées, fichiers modifiés et actions. |
| C54 | Un tableau de bord de type salle de contrôle (exécutions actives, taux de succès, dépenses, décisions en attente, alertes) propose des vues par profil opérateur ou direction. |
| C55 | Une vue temps réel de la flotte représente agents, humains et équipes d'agents par un graphe mis à jour par poussée, avec repli en interrogation périodique. |
| C56 | Le journal d'une session d'agent est rejouable et bifurcable ; un assistant répond en lecture seule aux questions sur une exécution. |
| C57 | Les événements contiennent prompts et données source ; la rétention est absente dans une solution et limitée à une purge à 90 jours dans une autre ; contrôles d'accès et rétention doivent s'aligner sur la sensibilité des entrées. |
| C58 | Des analyses inter-exécutions (échecs, reprises, coûts, lacunes de consignes) sont produites ; des rétrospectives automatiques ont existé puis ont été retirées d'une solution avant la date de l'étude (corrigé, voir C86 de `verify-01`). |
| C59 | Une solution propose des améliorations de configuration d'agent et des leçons dérivées de l'historique, validées par un humain et versionnées, ainsi qu'une évaluation continue et une mémoire ; une autre n'a aucune base de connaissance. |
| C60 | Aucune boucle d'apprentissage fermée mesurant l'effet avant/après d'une amélioration n'est observée ; la reprise n'est pas sensible aux familles d'échec (inférence d'analyste : ne pas modifier automatiquement une politique sensible et comparer sur un corpus stable). |
| C61 | Le multi-équipes avec rôles est absent (mono-locataire, tous administrateurs) ou réservé à une offre hébergée payante. |
| C62 | Les contrôles d'accès observés comprennent rôles (propriétaire, administrateur, membre, observateur), piste d'audit, attribution des exécutions et décisions, inscription fermée par défaut, webhooks signés et jetons à portée limitée avec expiration. |
| C63 | Le multi-fournisseurs s'appuie sur un catalogue de modèles avec prix, des alias et niveaux portables, une affectation par étape, des chaînes de repli et des modèles locaux via fournisseurs personnalisés. |
| C64 | Les environnements d'exécution d'agents ont des capacités inégales (coût, plafond de dépense, sortie structurée, restrictions d'outils) ; une matrice de capacités générée est vérifiée et une capacité non prise en charge doit provoquer un avertissement explicite. |
| C65 | Les identifiants d'accès aux fournisseurs d'IA sont gérés par utilisateur ou par équipe, chiffrés et jamais renvoyés, pour attribuer les coûts. |
| C66 | Aucune solution ne publie de gain mesuré par rapport à une référence ; des métriques opérationnelles chiffrées sont publiées (taux de réussite, premier passage, coût par succès, durées) ; les signaux disponibles (coûts, durées, statuts, reprises, taux de succès) permettent de construire des indicateurs d'autonomie, de premier passage, de boucles, de coût par livraison et de défauts échappés (corrigé, voir C87 de `verify-01`). |
| C67 | Une étude randomisée de 2025 observe un ralentissement de 19 % dans son contexte et sa réévaluation de 2026 conclut à un effet probablement meilleur mais non mesurable de façon fiable : aucun gain universel n'est démontré, une mesure locale comparable est nécessaire. |
| C68 | L'AI Act qualifie les obligations selon le rôle et la finalité ; le règlement modificatif 2026/1744 reporte les échéances haut risque (2027-12-02 pour l'annexe III, 2028-08-02 pour l'annexe I) ; la supervision humaine de l'article 14 vise les systèmes à haut risque. |
| C69 | Le CRA s'applique aux produits comportant des éléments numériques mis sur le marché : notifications depuis le 2026-09-11, obligations principales au 2027-12-11, nomenclature logicielle définie, alerte sous 24 h et notification sous 72 h ; le logiciel libre non commercial est distingué. |
| C70 | Le RGPD exige une responsabilité démontrable ; un stockage local n'exclut pas des transferts vers les fournisseurs de modèles ; une télémétrie activée par défaut avec désinscription est observée. |
| C71 | Le statut de propriété intellectuelle des contenus générés reste incertain et les licences des composants doivent être tracées. |
| C72 | Les licences des solutions étudiées vont du permissif au « source disponible » interdisant l'offre hébergée, avec une AGPL incohérente avec un composant propriétaire ; la recherche recommande une conception sans reprise de code. |
| C73 | La distribution est auto-hébergée (binaire unique, image conteneur, composition en une commande, assistant d'installation, diagnostic) ; une solution est limitée à une instance sans haute disponibilité ; une autre publie des attestations de provenance signées. |
| C74 | Les solutions sont jeunes (0.x ou bêta, ruptures fréquentes, dérive documentaire, un contributeur unique pour l'une) ; deux revendiquent être construites par leur propre pipeline. |
| C75 | Les surfaces UI, API et accès pour agents externes (protocole d'outils standard) opèrent sur le même modèle métier ; la parité complète n'est pas atteinte partout. |
| C76 | Les profils observés sont concepteur d'usine expert, opérateur, direction, approbateur, demandeur et responsable des scénarios d'acceptation. |
| C77 | Les dépendances sont ordonnancées automatiquement au sein d'un lot dans une solution mais pas entre lots, et une clôture administrative peut tromper l'ordonnanceur : les états produit, vérifié, accepté, intégré et mis à disposition doivent être distingués (corrigé, voir C89 de `verify-01`). |
| C78 | Les notifications de cycle de vie sont publiées sur le canal d'origine ou des canaux sortants ; un échec de notification n'altère pas l'exécution. |

## Constats matériels

Les constats matériels F01 à F59, leurs preuves, leurs cibles et leurs dispositions font foi dans le BRD, section « Dispositions des constats de recherche » de `docs/project-planning/skwad-brd.md`.

## Correctifs

La vérification de couverture `verify-01` (2026-09-29) a montré que les formulations suivantes étaient contredites, trop absolues ou datées. Leur texte d'origine est conservé ci-dessous pour l'audit ; la table ci-dessus porte la formulation corrigée.

| ID | Formulation d'origine (2026-09-28) | Motif de la correction |
|---|---|---|
| C03 | Le cycle outillé s'arrête à la demande de fusion (brouillon ou prête) ; la fusion reste souvent humaine et la mise en production, la recette et le suivi après déploiement ne sont pas couverts, hormis des étapes de déploiement génériques dans une solution. | Fusion automatique optionnelle dans deux solutions ; cycle jusqu'au déploiement en conception (C79) |
| C21 | Les secrets sont chiffrés, résolus au plus tard, non persistés, masqués dans journaux, flux et traces, jamais renvoyés par l'API ; une référence manquante échoue fermée et la configuration du dépôt cible est traitée comme non fiable. | Secrets en clair au repos dans au moins une solution (C88) |
| C23 | Plusieurs garde-fous existent mais sont désactivés par défaut (politique de risque « automatique » partout, isolation optionnelle) et des défauts d'autorisation ont été relevés (API sans authentification par défaut, accès direct à des objets d'autres utilisateurs). | Isolation active par défaut dans deux solutions ; défauts permissifs situés ailleurs (C81) |
| C31 | Les exécutions créées par des agents exigent une approbation et la capacité des agents à piloter des exécutions est désactivée par défaut, afin d'éviter l'emballement récursif. | Pilotage par les agents actif avec confirmation dans une solution |
| C32 | Le verdict « vert » ne dépend que de contrôles déterministes (codes de sortie) ; les échecs sont classés introduits, hérités ou dus à l'environnement ; les écritures externes sont vérifiées par relecture. | Verdict non exclusivement déterministe dans d'autres solutions (C82) |
| C58 | Des rétrospectives automatiques et des analyses inter-exécutions (échecs, reprises, coûts, lacunes de consignes) sont produites. | Rétrospectives automatiques retirées avant la date de l'étude (C86) |
| C66 | Aucune solution ne publie de KPI chiffrés ; les signaux disponibles (coûts, durées, statuts, reprises, taux de succès) permettent de construire des indicateurs d'autonomie, de premier passage, de boucles, de coût par livraison et de défauts échappés. | Métriques opérationnelles chiffrées publiées (C87) |
| C77 | Les dépendances entre lots ne sont pas imposées automatiquement et une clôture administrative peut tromper l'ordonnanceur : les états produit, vérifié, accepté, intégré et mis à disposition doivent être distingués. | Ordonnancement automatique au sein d'un lot dans une solution (C89) |
