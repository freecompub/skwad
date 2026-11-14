---
title: "Skwad – Registre détaillé des arbitrages du PRD"
prd_id: "PRD-2026-Q3-001"
prd_version: "1.0.0"
status: "approved"
last_updated: "2026-10-19"
---

Ce registre rend traçable chaque arbitrage adopté en bloc par les décisions DD-028, DD-029, DD-030 et DD-031 du [PRD de Skwad](./skwad-prd.md). Ces quatre décisions ont été prises le 2026-10-19 par Sébastien DEGODEZ, sponsor, qui a adopté sans exception les recommandations des questions 13.a à 23.d ; la décision DD-031 (questions 24.a à 24.l) est ajoutée en fin de registre.
Pour chaque question, le tableau indique l'option recommandée et retenue, les options écartées et les exigences du PRD concernées. Le PRD reste la référence : en cas d'écart, son texte prévaut.

## DD-028 : arbitrages d'EP-013 à EP-015, EP-017, EP-001 et EP-008

### EP-013 à EP-015 : demande de fusion, démonstration, CI de l'équipe et fusion

| Question | Arbitrage retenu | Alternatives écartées | Exigences liées |
|----------|------------------|-----------------------|-----------------|
| 13.a : nom de la branche dédiée | `skwad/<identifiant de l'intention>-<résumé court>`, préfixe modifiable par projet | `skwad/<identifiant de l'exécution>` ; nom choisi par l'agent producteur | FR-087 |
| 13.b : ouverture de la demande de fusion en brouillon | Au premier commit poussé par l'usine, la forge exigeant un commit d'écart | Dès le démarrage de la production, avec un commit vide initial | FR-087 |
| 13.c : ordre de conclusion et passage à prête | Dès le verdict conforme, démonstration et attente de la CI de l'équipe en parallèle sur le brouillon ; passage à prête juste avant la sollicitation ; paramètre de projet pour passer prête dès le verdict si la CI ignore les brouillons | Prête dès le verdict conforme dans tous les cas, avant CI et démonstration ; CI puis démonstration en séquence, prête à la fin | FR-089, FR-093 |
| 13.d : retour en brouillon après une nouvelle révision | Oui, dans les deux modes, jusqu'à ce que la nouvelle révision soit prête à valider | Non, le statut de validation humaine suffit | FR-090 |
| 13.e : sort de la demande d'une exécution arrêtée ou en échec | Arrêt : fermée sans fusion, branche conservée ; échec : laissée ouverte en brouillon pour une reprise | Branche supprimée à la fermeture ; demande fermée aussi en cas d'échec | FR-091, FR-092 |
| 13.f : description de la démonstration | Déclaration obligatoire par projet de code dans la définition de l'usine (conteneur, port, données d'amorçage ; commandes de déploiement et de destruction sur l'infrastructure de l'équipe), validation en échec sinon | Détection automatique depuis le dépôt ; démonstration facultative (contraire à BRD_FR-043) | FR-096 |
| 13.g : protection de l'accès à la démonstration | Mandataire de Skwad exigeant l'authentification Skwad et l'appartenance au projet, sur l'hôte Skwad et toute infrastructure joignable ; lien signé fourni par l'équipe sinon | Liens signés de durée limitée partout, transmissibles ; sous-domaine par démonstration avec la session Skwad | FR-097, FR-098 |
| 13.h : durée de vie et délai de destruction | 7 jours fixes au MVP, réductibles par projet, destruction en 1 h au plus après l'échéance | Durée prolongeable au-delà de 7 jours (contraire à BRD_DD-026) ; destruction immédiate sans tolérance | FR-100, NFR-027 |
| 13.i : plafond de démonstrations actives sur l'hôte | Plafond d'instance fixé par l'opérateur, 20 par défaut, file au-delà, attente affichée et exclue de NFR-003 | Pas de plafond, hôte dimensionné en conséquence | FR-101 |
| 13.j : constat d'absence de CI de l'équipe | Aucune vérification exigée par la protection de la branche cible et aucune signalée dans les 10 min suivant l'envoi de la révision | Déclaration explicite « sans CI » dans la définition ; aucune vérification signalée au moment de solliciter | FR-103 |
| 13.k : CI de l'équipe au-delà du délai d'attente | Signalement au concepteur d'usine et poursuite de l'attente sans environnement d'agent occupé, l'arrêt restant explicite | Résultat non vérifiable et exécution en échec ; sollicitation malgré une CI non conclue (contraire à BRD_FR-106) | FR-104 |
| 13.l : vérification de l'équipe terminée sans verdict | Classée due à l'environnement, réexécution demandée à la forge dans la limite de NFR-015, puis non vérifiable ; non vérifiable d'emblée si la forge ne permet pas la réexécution | Toujours classée introduite (échec fermé) | FR-105, FR-106 |
| 13.m : méthode de fusion par l'usine | Modifiable par projet parmi les méthodes autorisées, commit de fusion par défaut, qui conserve la révision acceptée et les commits des agents | Écrasement en un commit avec contrôle de l'arborescence ; rebasage | FR-108 |
| 13.n : intégration de l'évolution de la branche cible | Fusion de la branche cible dans la branche dédiée, sans réécriture d'historique | Rebasage avec envoi forcé | FR-111 |
| 13.o : moment de l'intégration de la branche cible | Dès qu'elle est constatée pendant que la livraison est prête à valider ou acceptée | Seulement à la fusion (mode usine) ou à l'acceptation (mode équipe) | FR-111 |
| 13.p : boucles de correction consommées par une intégration | Aucune sans conflit ; chaque intégration ouvre une nouvelle série de boucles bornée comme la première pour résoudre ses conflits | Consommation des boucles restantes de la série en cours ; une boucle consommée par toute intégration | FR-111 |
| 13.q : nom et publication du statut de validation humaine | `skwad/validation-humaine`, publié dans les deux modes, l'audit « fusion sans acceptation » valant aussi en mode usine | Même nom, mode équipe seulement (lecture stricte de BRD_DD-037) | FR-115, FR-118 |
| 13.r : traitement de l'hypothèse A-013 sur la protection de branche | Lecture de la protection à l'activation et avant chaque passage à prête, signalement sans blocage | Refus d'activer le mode équipe sans statut exigé ; aucune vérification | FR-119 |
| 13.s : livraison fusionnée par l'équipe sans acceptation | Audit et notifications ; décision du porteur toujours sollicitée et enregistrée « après fusion » ; démonstration conservée jusqu'à cette décision | Sollicitation close, intention considérée comme livrée | FR-118 |
| 13.t : fusion refusée par la forge pour une livraison acceptée | Livraison laissée « acceptée », motif publié, concepteur d'usine signalé, nouvelle tentative sur son action ou dès que la cause disparaît | Exécution déclarée en échec | FR-114 |

### EP-017 : décision humaine, relances et file

| Question | Arbitrage retenu | Alternatives écartées | Exigences liées |
|----------|------------------|-----------------------|-----------------|
| 14.a : forme de la décision dans l'issue GitHub d'origine | Commentaire dont la première ligne est `/skwad accepter` ou `/skwad rejeter <catégorie>`, suivie du motif ; seule la création du commentaire compte | Mots-clés sans préfixe, au risque de capter des phrases ordinaires ; lien vers la page de la livraison seulement (contraire à BRD_AC-131) | FR-124 |
| 14.b : réponse dans le fil Slack | Commandes strictes « accepter » et « rejeter `<catégorie>` » suivies du texte ; tout autre message est ambigu ; la commande vise la révision ouverte au moment du message | Texte libre interprété par un agent puis confirmé par bouton ; boutons seuls, toute réponse texte étant ambiguë | FR-123, FR-127, FR-131 |
| 14.c : comportement des interactions Slack | Confirmation rappelant la révision avant d'enregistrer une acceptation ; refus d'habilitation en message éphémère visible du seul auteur | Acceptation au premier clic ; refus publiés dans le fil | FR-122, FR-129 |
| 14.d : désignation des délégués au MVP | Par le concepteur d'usine, dans la définition de l'usine du projet, parmi les porteurs d'intention du projet | Par l'opérateur plateforme dans l'administration des projets ; tout porteur du projet délégué de fait | FR-130 |
| 14.e : composition et liste par défaut du motif de rejet | Catégorie et texte obligatoires ; liste fournie par Skwad : besoin mal compris, comportement incorrect, résultat incomplet, hors périmètre, qualité insuffisante, autre | Catégorie obligatoire et texte facultatif ; texte seul au MVP (affaiblit BRD_FR-061) | FR-133, FR-134 |
| 14.f : reprise de la production après un rejet | Nouvelle exécution aux étapes de production, spécification et scénarios conservés, depuis la révision rejetée sur la branche de la livraison, motif transmis aux étapes productrices et de revue, révision active de la définition | Motif ajouté aux sources et spécification dérivée de nouveau ; production reprise de zéro sur une nouvelle branche | FR-135 |
| 14.g : boucles de correction après un rejet et nombre de rejets | Nouvelle série de boucles bornée comme la première (DD-021) ; rejets non limités, chacun avec son budget d'exécution | Héritage des boucles restantes ; rejets bornés par la définition, puis intention en échec | FR-135, FR-136 |
| 14.h : modification d'une décision enregistrée | Impossible ; un changement d'avis passe par l'arrêt de l'exécution avant la fusion (FR-052) ou par une nouvelle intention | Acceptation révocable par son auteur jusqu'à la fusion | FR-132 |
| 14.i : expiration d'une demande de validation | Pas d'expiration au MVP, comme la clarification (DD-022) ; relances jusqu'à décision ou arrêt | Expiration après un délai configurable, intention en échec | FR-137 |
| 14.j : destinataires et fréquence des relances | À chaque expiration du délai, sans plafond, en mentionnant le porteur et les délégués ; pour une intention web, sur la page de l'intention et dans la file | Une seule relance au porteur ; relances plafonnées puis signalement au concepteur d'usine | FR-139 |
| 14.k : décompte des jours ouvrés du délai de relance | Lundi à vendredi dans le fuseau de la définition de l'usine de l'équipe (à défaut celui de l'instance), sans jours fériés ; 2 jours ouvrés par défaut | Calendrier de jours fériés par équipe dès le MVP ; délai de 48 h calendaires | FR-140 |
| 14.l : clarifications présentes dans la file d'un utilisateur | Celles des intentions dont il est porteur | Celles de toutes les intentions de ses projets | FR-141 |
| 14.m : point de départ de l'ancienneté d'une validation remise en attente | Première demande de validation de la livraison | Demande courante | FR-141 |
| 14.n : tentatives de décision inscrites au journal d'audit | Décisions enregistrées et tentatives refusées pour défaut d'habilitation ; messages ambigus, révisions périmées et motifs incomplets dans l'historique de l'intention | Toute tentative refusée, quel qu'en soit le motif | FR-146 |
| 14.o : seuils de confirmation et de relance | Confirmation p95 ≤ 30 s et relance ≤ 15 min après l'échéance, alignés sur NFR-002 et sur la granularité en jours | Seuils plus stricts (10 s et 1 min) | NFR-029, NFR-030 |

### EP-001 : identités, rôles, rattachements et audit

| Question | Arbitrage retenu | Alternatives écartées | Exigences liées |
|----------|------------------|-----------------------|-----------------|
| 15.a : modes d'authentification à l'interface web | Fournisseur OIDC de l'organisation et comptes locaux avec second facteur (BRD_NFR-024) ; compte GitHub seulement associé | OIDC seul avec un compte local de secours pour l'opérateur ; connexion par compte GitHub, hors du seuil de BRD_NFR-024 | FR-150 |
| 15.b : création des comptes OIDC | À la première connexion, sans équipe ; appartenances ajoutées ensuite par l'opérateur plateforme | Pré-création obligatoire par l'opérateur ; synchronisation des groupes du fournisseur d'identité dès le MVP | FR-152 |
| 15.c : portée du rôle opérateur plateforme | Rôle d'instance valant pour toutes les équipes, au moins un opérateur actif garanti | Rôle par équipe complété d'un administrateur d'instance | FR-155 |
| 15.d : portée et cumul des rôles | Rôles par équipe, valables pour tous ses projets, cumulables ; AC-007 relu avec deux équipes | Rôles par projet ; un seul rôle par équipe | FR-154 |
| 15.e : gestion des membres d'une équipe | Opérateur plateforme seul au MVP | Également le responsable d'équipe pour son équipe | FR-154 |
| 15.f : validation de la matrice des rôles | Matrice proposée : lecture des intentions, exécutions, preuves et indicateurs pour tout membre, observateur compris ; journal d'audit consultable par le concepteur d'usine et le responsable d'équipe pour leur équipe | Journal d'audit réservé à l'opérateur plateforme ; page Indicateurs réservée au responsable d'équipe et à l'opérateur | FR-156, FR-170 |
| 15.g : preuve de possession des comptes GitHub et Slack | Autorisation OAuth à la demande de l'utilisateur, jeton utilisé une fois puis détruit | Saisie de l'identifiant par l'opérateur sans preuve ; code de vérification publié depuis le compte | FR-159, FR-160 |
| 15.h : identité Git d'un utilisateur | Adresses vérifiées du compte GitHub associé et son adresse de non-réponse, mises à jour à chaque association | Adresses déclarées et confirmées par courriel ; les deux sources | FR-161 |
| 15.i : auteur d'une intention GitHub | Compte qui crée l'issue avec le libellé ou qui lui applique le libellé (cohérent avec AC-008) | Auteur de l'issue quel que soit le compte qui applique le libellé ; auteur et compte du libellé tous deux porteurs | FR-164 |
| 15.j : réponse à un auteur non associé | Motif du refus invitant à associer son compte depuis l'interface web, sans donnée du projet | Motif générique « auteur non habilité » | FR-165 |
| 15.k : approbation d'un changement du dépôt d'usine | Comptes GitHub qui fusionnent la demande, l'approuvent sur sa dernière révision ou poussent directement, résolus en concepteurs d'usine ; identité Git limitée à l'attribution ; dépôt d'usine sur GitHub au MVP | Adresse d'auteur ou de validation du commit résolue par l'identité Git ; option retenue plus commits signés et vérifiés | FR-166, FR-020 |
| 15.l : dépôt ciblé par une intention Slack ou web d'un projet à plusieurs dépôts | Dépôt principal désigné par l'opérateur plateforme pour chaque projet | Choix du dépôt dans le formulaire et le message (modifie DD-017) ; un seul dépôt par projet au MVP | FR-148 |
| 15.m : intentions actives d'un dépôt ou canal retiré | Poursuite du traitement, publication sur le canal d'origine | Arrêt avec le motif « rattachement retiré » | FR-149 |
| 15.n : moyens d'accès à l'API au MVP | Jetons personnels de 90 jours au plus, révocables, sans compte de service | Jetons personnels et comptes de service par équipe | FR-158 |
| 15.o : connexions à l'interface web dans le journal d'audit | Connexions réussies et échouées inscrites | Connexions échouées seulement ; aucune (hors BRD_FR-070) | FR-168 |
| 15.p : départ d'un utilisateur | Désactivation sans suppression ; pseudonymisation de ses données d'identification à l'échéance de conservation du journal d'audit (1 an, DD-019) | Suppression sur demande avec pseudonymisation immédiate des entrées d'audit | FR-153 |
| 15.q : détection de l'altération du stockage du journal d'audit | Chaînage des entrées par empreinte, vérifié chaque jour et à chaque export | Copie continue vers un stockage externe en écriture unique ; les deux | NFR-035 |

### EP-008 : fournisseurs de modèles, comptes et quotas

| Question | Arbitrage retenu | Alternatives écartées | Exigences liées |
|----------|------------------|-----------------------|-----------------|
| 16.a : niveaux de modèles nommés | Niveaux « économique », « standard » et « avancé » fournis par Skwad et référencés par les processus de référence ; l'équipe les associe à ses modèles et peut en déclarer d'autres | Niveaux libres déclarés par l'équipe seule ; pas de niveaux au MVP (règles de FR-083) | FR-176 |
| 16.b : recueil de l'attestation de conformité d'un compte | Champ obligatoire du compte dans le dépôt d'usine, attribué au concepteur d'usine qui approuve le changement (FR-020), inscrit à l'audit, attestations de plus de 12 mois signalées | Saisie dans Skwad par l'opérateur pour chaque compte ; aucune attestation, documentation de FR-190 seule | FR-178 |
| 16.c : types de comptes admis au MVP | Comptes d'organisation ou d'entreprise seulement, plus les modèles locaux sans compte | Comptes individuels admis selon l'attestation ; aucun contrôle du type | FR-179 |
| 16.d : granularité d'attribution et comportement après une limite | Attribution par étape ; requête refusée jamais renvoyée avec un autre compte ; étape abandonnée relancée depuis son début dès qu'un compte éligible existe, y compris un autre compte attesté pour l'usage conjoint | Un seul compte pour toute l'exécution, en attente de son quota ; renvoi immédiat avec un autre compte (contournement, BRD_CON-009) | FR-182, FR-183, FR-184 |
| 16.e : répartition entre comptes éligibles | Compte dont la consommation relative de ses quotas est la plus faible | Ordre de préférence déclaré jusqu'à saturation ; tour de rôle | FR-182 |
| 16.f : exécution en longue attente d'un compte | Au-delà de 60 min, configurable par projet, passage à « suspendue », environnement libéré, reprise automatique dès qu'un compte est éligible ou à la demande | Même suspension avec reprise à la demande seulement (FR-049) ; attente illimitée « en attente » avec environnement conservé | FR-186 |
| 16.g : statut d'une exécution dont l'étape attend un compte | « En attente » avec le motif « quota » ou « limite de débit », en étendant DD-024 | « En cours » avec un indicateur d'attente ; nouveau statut « limitée » | FR-185 |
| 16.h : contrôle des requêtes vers les fournisseurs | Contrôle au démarrage de chaque étape (attribution, plafonds, quotas) et suivi de la consommation rapportée ; seule la clé du compte attribué transmise à l'environnement | Point de contrôle de l'usine détenant les clés et relayant toutes les requêtes | FR-183, FR-187 |
| 16.i : moyen d'utiliser un modèle local | Environnement d'agents qui accepte un point d'accès configurable, compatibilité vérifiée au début du MVP | Composant d'agent propre à Skwad pour les modèles locaux ; les deux | FR-175 |
| 16.j : action de test d'un modèle déclaré | Oui : étape agent de test imputée au budget de l'équipe et inscrite à l'audit | Non : validation connectée (FR-027) seule, sans requête au modèle | FR-191 |
| 16.k : déclaration des quotas | Par compte, par groupe de comptes partageant une limite et par fournisseur, en requêtes ou tokens par minute, jour ou mois, plus un plafond d'étapes simultanées | Par compte seulement ; plafond d'étapes simultanées seul | FR-181 |

## DD-029 : arbitrages d'EP-009 à EP-011, EP-021, EP-018 à EP-020, EP-016, NFR et repli

### EP-009 à EP-011 : budgets, coûts et observabilité des exécutions

| Question | Arbitrage retenu | Alternatives écartées | Exigences liées |
|----------|------------------|-----------------------|-----------------|
| 17.a : démarrage sans budget par exécution déclaré | Impossible : définition refusée à l'activation tant qu'aucun budget par exécution ne s'applique à un projet doté d'un processus actif | Budget par exécution par défaut fourni par Skwad ; budget d'équipe ou de projet suffisant | FR-206 |
| 17.b : période des budgets d'équipe et de projet | Mois civil dans le fuseau horaire de l'équipe, pour les deux budgets | Période au choix (jour, semaine, mois) ; budget de projet cumulé sans période | FR-203, FR-204 |
| 17.c : devise et précision des coûts | USD seulement au MVP, calcul à 6 décimales, affichage au centime (AC-121, AC-280) | Devise d'instance sans conversion ; devise par équipe avec conversion | FR-198, FR-201, NFR-044 |
| 17.d : relèvement d'un budget pour reprendre une exécution suspendue | Budgets et barème lus dans la version active de la définition à chaque contrôle, le reste restant celui de l'exécution ; relèvement par changement approuvé du dépôt d'usine, budget d'équipe par l'opérateur | Rallonge propre à l'exécution saisie à la reprise ; budgets figés au démarrage, arrêt et relance obligatoires | FR-207, FR-215 |
| 17.e : coût d'une étape tenu pour mesurable | Coût ou volumes rapportés requête par requête (avec un barème), ou plafond de dépense fixé par l'usine au reste du budget le plus contraignant ; sinon « coût non mesurable », y compris en cours d'étape | Coût rapporté en fin d'étape suffisant ; barème obligatoire pour tout modèle | FR-208, FR-212, FR-213 |
| 17.f : dépassement toléré à l'atteinte d'un budget | Seulement la requête déjà émise, affichée comme dépassement | Réservation préalable du coût maximal estimé ; marge fixe déclarée par budget | FR-210, NFR-041 |
| 17.g : étape affectée à un modèle sans barème dont l'environnement ne rapporte pas le coût | Activation refusée | Activation avec avertissement et étape refusée à l'exécution ; aucun contrôle | FR-202 |
| 17.h : unités du barème de prix | USD par million de tokens d'entrée, de sortie, d'entrée lus en cache et écrits en cache, et par requête | Tokens d'entrée et de sortie seulement ; prix unique par requête | FR-201 |
| 17.i : total mêlant coûts mesurés, estimés et non mesurés | Somme des coûts connus, mention « estimé » si elle contient une estimation et « incomplet » avec le nombre d'étapes non mesurées | Total entier « non mesuré » ; deux totaux séparés | FR-199 |
| 17.j : accès aux journaux d'étape | Tous les membres de l'équipe du projet et l'opérateur plateforme, comme la chronologie | Opérateur et concepteurs d'usine seulement ; délégués hors équipe en plus | FR-195 |
| 17.k : valeurs masquées | Tous les secrets administrés par Skwad (équipe, projet, clés des comptes, identifiants de l'instance), valeurs remplacées pendant la conservation, formes base64 et URL comprises | Secrets déclarés pour l'étape seulement ; option retenue plus détection de motifs inconnus | FR-196 |
| 17.l : canal de notification des opérateurs et concepteurs d'usine | Liste de notifications dans l'interface web et l'API, plus message direct Slack si le compte est associé | Liste de notifications seule ; courriel | FR-216 |
| 17.m : journal d'une étape en cours en direct | Oui, p95 ≤ 5 s, MUST au MVP | Oui, p95 ≤ 2 s comme NFR-001 ; journal consultable en fin d'étape seulement | FR-195, NFR-042 |
| 17.n : conservation de la chronologie, des coûts et des journaux | Chronologie et coûts 1 an comme les dossiers de preuves ; journaux détaillés 7 jours depuis la fin de l'exécution | Tout 7 jours ; journaux 7 jours depuis leur écriture | FR-192, FR-197 |
| 17.o : destinataires de la notification de budget atteint | Porteur, opérateurs plateforme et concepteurs d'usine de l'équipe | Porteur et opérateurs seulement ; destinataires selon le niveau du budget | FR-211 |
| 17.p : exécution démarrant avec un budget de projet ou d'équipe déjà atteint | Démarrage puis suspension au début de la première étape agent, sans requête | Maintien « en attente » jusqu'au relèvement ou à la période suivante ; demande refusée | FR-209 |

### EP-021 : boucle d'amélioration de l'usine

| Question | Arbitrage retenu | Alternatives écartées | Exigences liées |
|----------|------------------|-----------------------|-----------------|
| 18.a : identification d'une version de processus | Empreinte du contenu assemblé du processus pour un projet, un changement sans rapport ne créant pas de version (cohérent avec FR-084) | Révision Git de toute la définition ; numéro de version déclaré à la main | FR-219, FR-222 |
| 18.b : population des rejets et niveau du seuil | Par version de processus sur tous les projets de l'équipe qui la partagent, rejets déjà cités exclus, seuil par équipe et par processus, 3 par défaut | Par projet et par version, seuil aussi par projet ; sans exclusion des rejets déjà cités | FR-222, FR-223 |
| 18.c : analyse à la demande et justification sans rejet | Oui, analyse à la demande au MVP, justifiée par toute donnée d'apprentissage (échecs, boucles, coûts) | Seulement si la version compte au moins un rejet ; seuil de rejets uniquement (BRD_FR-061) | FR-224, FR-239 |
| 18.d : analyse périodique des données d'apprentissage | Non au MVP : déclenchement par les rejets et par la demande du concepteur, sans calendrier (DD-027, P15) | Analyse hebdomadaire bornée par un budget, qui rouvre l'exclusion des exécutions planifiées | FR-222, FR-224 |
| 18.e : nouveau rejet de même catégorie pendant une proposition en cours | Ajout aux preuves de la proposition ouverte, sans nouvelle analyse | Nouvelle proposition à chaque seuil atteint ; rejet ignoré jusqu'à la clôture | FR-225 |
| 18.f : entrées et configuration de l'étape d'analyse | Extrait des données d'apprentissage et copie des seuls fichiers de la version analysée, sans scénarios ni journaux détaillés ; instructions et modèle déclarés dans la définition, valeurs de référence fournies par Skwad ; plafond de l'instance seulement | Extraits des journaux détaillés en plus ; lecture de tout le dépôt d'usine (contraire à FR-029) | FR-226, FR-029 |
| 18.g : budget d'une analyse d'amélioration | Budget par analyse déclarable par équipe, 5 USD par défaut, imputé au budget de l'équipe | Budget mensuel dédié par équipe ; budget de l'équipe seul | FR-227 |
| 18.h : éléments modifiables par une proposition | Processus, instructions, skills et affectations de modèles seulement, l'étape d'analyse étant exclue | Tout élément de la définition (affaiblissements refusés par FR-022) ; instructions et skills seulement | FR-229 |
| 18.i : niveau de définition où écrire une modification | Niveau où l'élément est déclaré, niveau de l'équipe pour un élément fourni par Skwad | Toujours le projet de la dernière livraison rejetée ; niveau choisi par l'agent d'analyse | FR-230 |
| 18.j : proposition dont les fichiers ont changé depuis la version analysée | Non soumise, statut « périmée », nouvelle analyse à la demande possible | Soumission avec conflits ; relance automatique de l'analyse | FR-232 |
| 18.k : retour à la version précédant une amélioration | Demande d'annulation ouverte par l'usine depuis Skwad et intégrée par le concepteur, annulation manuelle toujours possible | Annulation manuelle dans Git seulement (AC-025) ; intégration directe par l'usine (contraire à FR-166) | FR-236 |
| 18.l : mesure de l'effet au MVP | Effet indicatif par proposition appliquée (version issue et version analysée côte à côte, avec effectif), sans conclusion automatique | Synthèses par version seules (FR-221) ; comparaison avant/après complète de BRD_FR-063 avancée au MVP | FR-238 |
| 18.m : début du 1er mois d'usage d'une équipe pour GOAL-006 | Réception de la première intention d'un projet de l'équipe | Déclaration du dépôt d'usine ; date commune au 2027-01-26 | FR-239, GOAL-006 |
| 18.n : accès aux données d'apprentissage | Concepteurs d'usine et responsables d'équipe de l'équipe, opérateurs plateforme ; le porteur garde l'accès à la page de son intention | Tout membre, observateurs compris ; concepteurs d'usine seuls | FR-220, FR-221, FR-156 |
| 18.o : conservation des données d'apprentissage et des propositions | 1 an par défaut comme les dossiers de preuves, jamais moins de 3 mois | 7 jours comme les journaux détaillés ; sans limite | NFR-047 |
| 18.p : délai entre le rejet de seuil et la soumission de la proposition | p90 ≤ 30 min hors attente de capacité | p90 ≤ 4 h ; aucun engagement au MVP | NFR-045 |

### EP-018 à EP-020 : mesure de la valeur et provenance

| Question | Arbitrage retenu | Alternatives écartées | Exigences liées |
|----------|------------------|-----------------------|-----------------|
| 19.a : événement datant la mise en production | Premier déploiement GitHub réussi, vers l'environnement de production déclaré par projet, d'une révision contenant la révision fusionnée | Statut de commit ou vérification nommée en plus ; fusion seule au MVP avec mention d'approximation | FR-243, FR-244 |
| 19.b : livraison fusionnée sans déploiement observé | Après 14 jours, modifiables par projet, datation par la fusion avec la mention « déploiement non observé » et signalement | Exclusion de la médiane tant qu'aucun déploiement n'est observé ; datation immédiate par la fusion, remplacée ensuite | FR-246 |
| 19.c : population et point de départ du délai médian | Départ à l'horodatage de la demande source ; intentions de correction automatiques et fusions sans acceptation exclues avec leur nombre affiché ; une relance part de sa propre soumission | Toutes les intentions sans exclusion ; départ à l'enregistrement par Skwad et relance rattachée à l'intention d'origine | FR-247, FR-248 |
| 19.d : date et méthode d'enregistrement de la référence de délai | Saisie manuelle par le responsable d'équipe, date d'adoption proposée égale à la première intention, période de 90 jours, signalement dès la première intention, échéance du 2027-01-25 pour les pilotes | Même saisie assistée par un calcul sur les issues et demandes de fusion GitHub ; saisie libre sans échéance | FR-240, FR-241 |
| 19.e : remplacement de la référence | Possible avec motif, historique conservé, écart de chaque période calculé avec la version en vigueur à sa fin | Possible jusqu'à la première fenêtre de mesure puis verrouillée ; une seule référence par équipe | FR-242 |
| 19.f : rattachement aux périodes et seuil d'effectif | Délai et coûts par date de mise en production, premier essai par date de première décision, budgets par date de fin d'exécution ; mention « effectif insuffisant » sous 10 livraisons | Toutes les mesures par date de mise en production ; aucun seuil d'effectif | FR-247, FR-260, FR-261, FR-262, FR-263, FR-264 |
| 19.g : règles du taux de validation au premier essai | Une livraison par intention, validée au premier essai sans rejet enregistré ; acceptation invalidée par FR-113 puis renouvelée non comptée comme renvoi ; corrections automatiques comprises | Toute nouvelle demande de validation comptée comme essai ; corrections automatiques exclues | FR-260 |
| 19.h : reconnaissance d'un commit dont l'auteur n'est pas l'usine | Registre de provenance des commits poussés par l'usine, contrôlé sur la plage de la livraison à chaque poussée et avant toute demande de validation ou fusion ; métadonnées des messages informatives | Adresse d'auteur réservée à l'usine (usurpable, RSK-012) ; signature cryptographique des commits | FR-252, FR-254 |
| 19.i : livraison bloquée par un commit externe | Suspension de l'exécution, puis restauration de la branche sur la dernière révision de l'usine par un concepteur d'usine ou l'opérateur, suivie du cycle complet de vérification ; arrêt toujours possible | Blocage seul, issue par arrêt et relance (FR-012) ; retrait automatique du commit externe | FR-256, FR-257 |
| 19.j : part des lignes livrées par des agents | Lignes ajoutées ou modifiées par les commits de la plage livrée, commit de fusion compté pour ses lignes propres ; part des lignes des commits inscrits au registre | Part des commits ; comparaison de la révision fusionnée à la dernière révision de l'usine | FR-258 |
| 19.k : livraisons et coûts des indicateurs de coût | Livraisons mises en production dans la période, coût de toutes les exécutions de l'intention, part mesurée aussi sur la population cible, coût total et médian affichés | Livraisons acceptées dans la période avec les seules parts de BRD_FR-079 ; toutes les intentions terminées | FR-262, FR-263 |
| 19.l : décomposition du délai par phase et suivi des demandes de validation au MVP | Oui, sans cible, pour suivre RSK-003, RSK-009, R-021 et tester A-011 | Nombre de demandes de validation par livraison seul ; aucun au MVP | FR-250, FR-251 |
| 19.m : export des indicateurs | JSON Lines, une ligne par indicateur et par livraison, sans texte libre ni donnée personnelle, par le responsable d'équipe pour son équipe et l'opérateur pour l'instance | CSV en plus ; valeurs agrégées seulement (vérification de NFR-049 impossible) | FR-266 |
| 19.n : priorité de la mesure des processus enchaînés (DD-012) | SHOULD (1.0), livrée avec les processus enchaînés, règle fixée dès maintenant | MUST au MVP sans processus enchaîné | FR-249 |
| 19.o : conservation des données de mesure et du registre de provenance | Au moins 1 an comme les dossiers de preuves (DD-019), modifiable à la hausse | 13 mois ; aussi longtemps que l'équipe existe | NFR-051 |
| 19.p : délai de prise en compte des événements dans les indicateurs | 15 min au plus au 95e centile, calcul en différé | Temps réel avec la latence de NFR-001 ; calcul quotidien | NFR-048 |

### EP-016 : domaine réglementé et signal d'adoption

| Question | Arbitrage retenu | Alternatives écartées | Exigences liées |
|----------|------------------|-----------------------|-----------------|
| 20.a : déclaration d'un domaine réglementé | Par l'opérateur plateforme à la création ou modification du projet, réponse oui ou non obligatoire sans valeur présélectionnée, libellé libre facultatif | Valeur par défaut « non » ; responsable d'équipe en plus ; liste fermée de domaines | FR-267 |
| 20.b : emplacements de l'avertissement | Pages de l'intention et de la livraison, API, dossier de preuves figé et description de la demande de fusion, texte fixe fourni par Skwad | Messages des canaux en plus ; pages de l'intention et de la livraison seules | FR-268, FR-269, FR-270, FR-271 |
| 20.c : autres effets de la déclaration au MVP | Aucun, avertissement seul (BRD_DD-012, BRD_DD-042) | Mode « fusion par l'équipe » imposé ; second validateur exigé | FR-267 |
| 20.d : activation du signal d'adoption | Par l'opérateur plateforme seul, depuis l'aperçu dans l'interface web ou par l'API en confirmant l'aperçu, jamais par configuration ni variable d'environnement | Option de déploiement automatisé sans aperçu garanti (contraire à BRD_FR-098) | FR-273 |
| 20.e : règles de consentement après activation | Désactivation immédiate à tout moment, tentatives en attente comprises ; état conservé à la mise à jour sans jamais activer ; nouvelle activation si le contenu change ; aucune autre communication sans action de l'opérateur | Désactivation au mois suivant ; consentement redemandé à chaque mise à jour | FR-272, FR-275, NFR-052 |
| 20.f : gestion de l'identifiant anonyme d'instance | Valeur aléatoire générée à l'installation, conservée à la désactivation et à la mise à jour, régénérable par l'opérateur avec inscription à l'audit | Régénérée à chaque activation ; non régénérable | FR-277 |
| 20.g : intention validée dans le mois | Intention distincte ayant reçu dans le mois une acceptation encore valide à la fin du mois, comptée une fois | Toute acceptation du mois, même invalidée ; livraison fusionnée dans le mois | FR-278 |
| 20.h : moment et mode de transmission du signal | Mois en UTC ; envoi dans les 24 h suivant la fin du mois à un instant aléatoire, même à zéro ; transport chiffré sans en-tête identifiant via le mandataire sortant ; nouvelles tentatives 7 jours puis abandon ; destination et fréquence affichées dans l'aperçu | Mois dans le fuseau de la première équipe avec tentatives jusqu'au mois suivant ; aucun signal à zéro | FR-274, FR-276, FR-279 |
| 20.i : historique local des signaux | Historique consultable par l'opérateur plateforme seul (date, contenu exact, résultat), conservé 1 an | Inscription au journal d'audit sans historique dédié ; aucun historique | FR-280 |
| 20.j : engagements du service de réception du mainteneur | Aucune adresse IP ni en-tête conservé, un signal compté par identifiant et par mois, politique publiée et référencée par l'aperçu, service opérationnel au plus tard le 2027-02-01 | Adresses IP conservées 30 jours ; aucun engagement formalisé | NFR-053 |
| 20.k : mesure de GOAL-005 au 2027-02-26 | Signaux de janvier complétés par le nombre de février relevé dans l'historique local et communiqué volontairement par les pilotes, sans changer le signal | Mesure reportée au 2027-03-05 ; signal hebdomadaire pendant la phase pilote (modifie BRD_FR-099) | FR-276, FR-280, GOAL-005 |
| 20.l : contrainte produit pour les obligations réglementaires | Pas de contrainte immédiate : TODO de la section « Contraintes » reformulé, risque de qualification tardive ajouté, conseil saisi pour une réponse au plus tard le 2027-03-26 | Contrainte provisoire fondée sur une lecture interne du CRA et de l'AI Act | FR-267 à FR-271, BRD_OQ-005, BRD_OQ-019 |

### NFR : sécurité, observabilité, langues et compatibilité

| Question | Arbitrage retenu | Alternatives écartées | Exigences liées |
|----------|------------------|-----------------------|-----------------|
| 21.a : version de l'ASVS et vérification du niveau 1 | ASVS 5.0.0, grille publiée à chaque version reliant chaque exigence à un test ou une revue, revue indépendante avant l'ouverture aux pilotes | ASVS 5.0.0 en autoévaluation seule ; ASVS 4.0.3 | NFR-054 |
| 21.b : composition de la campagne de tests d'injection | Au moins 30 cas sur 6 vecteurs, chacun joué avec les deux environnements d'agents et des modèles réels, corpus versionné enrichi des incidents | 30 cas avec un seul environnement ; modèle simulé uniquement | NFR-055 |
| 21.c : moment de la détection des secrets | Avant chaque envoi de commit et sur la livraison candidate | Livraison candidate seule ; avant chaque envoi seulement | NFR-056 |
| 21.d : secrets hérités et faux positifs | Secret hérité signalé sans sa valeur dans le dossier de preuves et notifié au concepteur d'usine, sans blocage ; faux positifs exclus par empreinte dans la définition, jamais pour un secret enregistré | Secret hérité traité comme vulnérabilité avec intention de correction automatique ; aucune exclusion de faux positif | NFR-056 |
| 21.e : format des événements diffusés par l'API | CloudEvents 1.0 en JSON, reprise d'un abonnement possible pendant 7 jours | Format JSON propre à Skwad ; enregistrements de journaux OTLP | NFR-057 |
| 21.f : format et catalogue des métriques | OpenMetrics exposé par l'API, catalogue minimal, fraîcheur 15 s | Métriques OTLP poussées dès le MVP ; JSON par l'API seulement | NFR-058 |
| 21.g : traces au MVP | Oui, MUST, consultables par l'API en OTLP JSON avec identifiant W3C Trace Context | Identifiant de corrélation seul au MVP ; aucune trace avant la 1.0 | NFR-059 |
| 21.h : envoi vers un collecteur OTLP de l'adoptant | À la 1.0, conformément à BRD_NFR-017 | Dès le MVP | NFR-058, NFR-059 |
| 21.i : point de vérification de santé | Oui : état global public, détail des dépendances réservé à l'opérateur plateforme, signalement en 60 s | État global seul ; aucune exigence au MVP | NFR-060 |
| 21.j : choix de la langue | Web : préférence de l'utilisateur, puis navigateur, puis instance ; canaux : langue du projet, puis instance ; anglais par défaut, modifiable par l'opérateur | Même règle avec le français par défaut ; messages des canaux dans les deux langues | NFR-061 |
| 21.k : langue des contenus d'agents publiés sur les canaux | Langue du projet exigée, MUST au MVP, ≥ 95 % sur échantillon | SHOULD à la 1.0 ; aucune exigence | NFR-062 |
| 21.l : langues de la documentation de la définition et des messages de l'API | Documentation en anglais au MVP ; messages de l'API dans la langue demandée, codes d'erreur stables | Documentation bilingue dès le MVP ; documentation et API en anglais seulement | NFR-061, FR-028 |
| 21.m : compatibilité continue avec GitHub.com et Slack | Suite de bout en bout à chaque version et chaque semaine, sur les seules API documentées et non retirées | Suite à chaque version seulement | NFR-063 |
| 21.n : installations Slack prises en charge au MVP | Par espace de travail, y compris dans une organisation à plusieurs espaces ; installation au niveau de l'organisation à la 1.0 | Espaces isolés uniquement ; installation au niveau de l'organisation dès le MVP | NFR-063 |
| 21.o : détection de la mise en production sans modifier le pipeline | Événements de déploiement du dépôt s'ils existent, sinon fusion dans une branche déclarée pour le projet | Appel de l'API de Skwad par le pipeline (contraire à BRD_NFR-016) ; déclaration manuelle par le porteur | NFR-064, FR-243 |
| 21.p : pipelines de vérification de NFR-064 | Workflows du dépôt GitHub et un service d'intégration continue externe publiant ses statuts | Workflows du dépôt GitHub seulement | NFR-064 |

### BRD_OQ-024 : liste de repli

| Question | Arbitrage retenu | Alternatives écartées | Exigences liées |
|----------|------------------|-----------------------|-----------------|
| 22.a : application du principe « non rétrogradable si l'exigence porte une règle BRD_BR » | Rétrogradable seulement si la règle reste garantie par d'autres MUST conservées ou si son contexte disparaît du MVP, la garantie restante étant citée | Lecture stricte, liste réduite à 6 entrées | BRD_OQ-024 (principe 1, rangs 2, 3, 5, 6, 8, 9 et 12) |
| 22.b : critère d'ordre de la liste | Effet sur les objectifs croissant, puis effort libéré décroissant | Effort libéré décroissant d'abord (touche plus tôt GOAL-001 et GOAL-006) | BRD_OQ-024 |
| 22.c : unité du seuil de 60 % | BRD_FR MUST terminées sur le périmètre courant ; NFR MUST en indicateur secondaire | BRD_FR et NFR MUST ensemble ; FR du PRD terminées | BRD_DD-047 |
| 22.d : revues encadrant le jalon | Alerte au 2026-12-01 (45 %), confirmation au 2027-01-05 (85 %), gel au 2027-01-12 | Seul jalon du 2026-12-15 | BRD_DD-047 |
| 22.e : nombre d'entrées rétrogradées au déclenchement | Plus court préfixe couvrant l'écart projeté jusqu'au gel, majoré de 20 %, calculé en FR du PRD | Toute la liste d'un coup ; nombre libre choisi par le sponsor | BRD_DD-047 |
| 22.f : absence de DD dans les deux jours ouvrés suivant la revue | Rétrogradation calculée appliquée d'office, le calendrier étant fixe | Aucune rétrogradation sans DD | BRD_DD-013 |
| 22.g : planification des lots | En ordre inverse de la liste : non rétrogradables d'abord, puis rangs 12 à 1, travail entamé conservé désactivé | Ordre par épic sans tenir compte de la liste | BRD_OQ-024 |
| 22.h : FR-115 et FR-118 si le mode fusion par l'équipe est rétrogradé (rang 6) | Conservées au MVP en mode fusion par l'usine (DD-028), reformulées sans condition de mode | Retirées avec le mode | FR-115, FR-118 |
| 22.i : contournement des intentions de correction automatiques (rang 2) | Signalement dans le dossier de preuves et notification au concepteur d'usine du projet, qui ouvre l'intention | Signalement dans le dossier de preuves seul | FR-076 à FR-078 |
| 22.j : maintien des rangs 11 et 12 | Oui, en derniers recours, chacun sur DD motivée par l'écart mesuré et assortie de l'ajustement du KPI touché | Retrait, liste plafonnée à 16 BRD_FR (rangs 1 à 10) | BRD_OQ-024, GOAL-006 |
| 22.k : signal d'adoption non rétrogradable malgré un GOAL-005 SHOULD | Oui, seule source de mesure de BG-005 (BRD_DD-023) avant la révision de la cible au 2027-02-26, pour un effort faible | Ajout entre les rangs 8 et 9 avec recensement direct des pilotes | BRD_FR-082, BRD_FR-098, BRD_FR-099, GOAL-005 |
| 22.l : allègements propres au PRD (A à D) | Second levier, décidé par DD du PRD seule, mobilisable avant le rang 6 | Intégration à la liste BRD_OQ-024 ; aucun allègement prévu | BRD_OQ-024 |
| 22.m : consignation d'une rétrogradation | DD du PRD citant BRD_DD-047, mise à jour des tableaux du PRD, report dans le BRD à sa prochaine révision | Révision immédiate du BRD à chaque rétrogradation | BRD_DD-047 |
| 22.n : référence du « calendrier fixe » | BRD_DD-013 pour les échéances fixes, BRD_DD-015 pour la correspondance MoSCoW-jalons | BRD_DD-015 seule | BRD_DD-013, BRD_DD-015 |

## DD-030 : arbitrages de fin de Build

### Fin de Build : gel, liste de repli, personas et squelette

| Question | Arbitrage retenu | Alternatives écartées | Exigences liées |
|----------|------------------|-----------------------|-----------------|
| 23.a : usage de la période entre le gel (2027-01-12) et le MVP (2027-01-26) | Aucune FR nouvelle ; campagnes finales (RSK-001 rejoué, NFR-054, NFR-055, NFR-024, NFR-063 dans les deux langues), correction des anomalies et intégration des équipes pilotes (RSK-013, RSK-021, RSK-024, RSK-008) | Développement des rangs 1 à 6 prolongé jusqu'au 2027-01-19 ; campagnes gérées par chaque lot sans période dédiée | NFR-024, NFR-054, NFR-055, NFR-063 |
| 23.b : rattachement à l'entrée 11 des FR de BRD_FR-062 dépendant d'une proposition | Entrée 11 complétée par FR-230 à FR-232, FR-234 à FR-236 et FR-238 ; BRD_FR-062 réalisée par FR-019, FR-020, FR-024, FR-166 et FR-239, comptée terminée au lot L4 | Réalisation de ces FR au lot L4 avant le rang 12 ; liste inchangée, BRD_FR-062 terminée au lot L5 | FR-230 à FR-232, FR-234 à FR-236, FR-238, BRD_FR-062 |
| 23.c : statut de l'observateur | Rôle de consultation sans parcours critique propre ni persona (sert notamment SH-06 et SH-07) | Cinquième persona « observateur » avec parcours critique | FR-154, FR-156 |
| 23.d : environnement d'agents du squelette du lot L1 | Celui dont la remontée des volumes ou du coût requête par requête est vérifiée en premier, la vérification de BRD A-007 (RSK-015) étant avancée au lot L1 | GitHub Copilot SDK imposé d'emblée ; Claude Agent SDK imposé d'emblée | FR-172, NFR-037 |

## DD-031 : arbitrages de la revue qualité de Validate

### Revue de Validate : constats PRD_STANDARD_FINDINGS_V1

| Question | Arbitrage retenu | Alternatives écartées | Exigences liées |
|----------|------------------|-----------------------|-----------------|
| 24.a : fenêtre d'évaluation de GOAL-002 et GOAL-004 | Du 2027-01-26 au 2027-02-24 inclus, comme GOAL-003 | Fenêtre de GOAL-001 (2027-01-26 au 2027-02-08) ; du 2027-01-26 à la 1.0 | GOAL-002, GOAL-004 |
| 24.b : disposition de BRD_BR-011 au MVP | Refus d'activer toute action à effet externe irréversible hors de celles de l'usine ; plan des effets à la 1.0 | Simple disposition traçant FR-109 et FR-096 | FR-281, AC-426, FR-062 |
| 24.c : purge des journaux et des prompts | Purge à 7 jours dès le MVP, 24 h au plus après l'échéance | Purge à la 1.0, conditions reformulées et risque consigné | NFR-012, FR-197 |
| 24.d : demande de validation après expiration de la démonstration | Relances signalant l'expiration ; redéploiement de la même révision à la demande | Décision possible sans démonstration ; expiration de la demande | FR-282, AC-427, AC-428, FR-139 |
| 24.e : règles implicites des champs descriptifs | Promotion en FR avec AC des règles des 8 FR les plus chargées | Report à Finalize ; aucun changement | FR-049, FR-186, FR-209, FR-247, FR-258, FR-260, FR-262, FR-279 |
| 24.f : traçabilité de DD-028 et DD-029 | Registre détaillé dans ce fichier compagnon | Une DD par épic ou par décision structurante ; aucun changement | DD-028, DD-029, DD-030 |
| 24.g : avancement partiel de BRD_FR-013 | Avancement confirmé, dernières propositions converties en décisions | Retrait de l'avance du MVP | FR-021, FR-025, NFR-010 |
| 24.h : CON-002 et contraintes réglementaires | CON-002 maintenue pour le MVP ; contraintes réglementaires suivies avec BRD_OQ-005 et BRD_OQ-019 (2027-03-26) | Requalification de CON-002 en décision | CON-002 |
| 24.i : accès à la démonstration sur l'infrastructure de l'équipe | Lien nominatif obligatoire, lien signé interdit | Lien signé autorisé, NFR-026 limitée au mandataire | FR-098, NFR-026 |
| 24.j : accessibilité au MVP | Zéro violation WCAG 2.2 de niveau A sur les parcours critiques ; AA à la 1.0 | Report complet à la 1.0 | NFR-065 |
| 24.k : approbateurs technique et qualité | Dérogation W-001 : cumul des rôles par le sponsor jusqu'à désignation | Désignation d'autres approbateurs | W-001 |
| 24.l : mutants équivalents | Exclusion déclarée, justifiée dans le dossier de preuves et confirmée par un agent juge | Aucune exclusion | NFR-007, NFR-008, NFR-009 |
