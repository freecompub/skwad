# Handoff PRD → conception et planification — Skwad – Usine logicielle autonome : PRD du MVP (PRD v1.1)

Généré le 2026-11-28 à partir de la version figée, issue du BRD v1.2.0-draft.4. La conception et la planification conservent les identifiants FR, NFR et AC.

## REL-MVP — MVP

Hypothèse testée : Mesurer, pour chaque équipe pilote, le délai médian entre la soumission d'une intention et sa mise en production, comparé à la référence de l'équipe, afin de confirmer ou réviser la cible de réduction de 50 %. · Signal : Délai médian intention → mise en production comparé à la référence de chaque équipe pilote (GOAL-001).

### FR-147 — Must

Lorsque l'opérateur plateforme crée une équipe en lui donnant un nom unique dans l'instance et en déclarant son dépôt d'usine, Skwad doit enregistrer l'équipe, sans membre ni projet, et lire sa définition de l'usine depuis ce dépôt.

Origine BRD : —

- AC-212 (nominal) — il crée l'équipe « Paiements » en déclarant son dépôt d'usine
- AC-213 (erreur) — il tente de créer une équipe par l'API

### FR-148 — Must

Lorsque l'opérateur plateforme crée un projet dans une équipe en le rattachant à un ou plusieurs dépôts GitHub et, le cas échéant, à un ou plusieurs canaux Slack, Skwad doit rattacher à ce projet les intentions soumises depuis ces dépôts et ces canaux.

Origine BRD : —

- AC-214 (nominal) — il crée un projet rattaché à un dépôt GitHub et à un canal Slack
- AC-215 (erreur) — l'opérateur plateforme tente de le rattacher au projet B

### FR-149 — Must

Lorsque l'opérateur plateforme retire un dépôt ou un canal d'un projet, Skwad doit cesser d'enregistrer des intentions depuis ce dépôt ou ce canal.

Origine BRD : —

- AC-216 (erreur) — un porteur d'intention de l'équipe mentionne l'application dans ce canal

### FR-150 — Must

Skwad doit exiger, pour tout accès à l'interface web, une authentification par le fournisseur d'identité OIDC de l'organisation ou par un compte local avec second facteur.

Origine BRD : —

- AC-217 (erreur) — elle ouvre l'adresse de la page d'une intention
- AC-218 (erreur) — son titulaire saisit le bon mot de passe sans fournir de second facteur valide

### FR-151 — Must

Skwad doit permettre à l'opérateur plateforme de créer un compte local nominatif, dont le titulaire doit enrôler un second facteur à sa première connexion avant toute autre action.

Origine BRD : —

- AC-219 (nominal) — son titulaire se connecte pour la première fois

### FR-152 — Must

Lorsqu'une personne s'authentifie pour la première fois par le fournisseur d'identité OIDC de l'organisation, Skwad doit lui créer un compte sans appartenance à aucune équipe.

Origine BRD : —

- AC-220 (erreur) — elle se connecte pour la première fois

### FR-153 — Must

Lorsque l'opérateur plateforme désactive un compte, Skwad doit fermer ses sessions, révoquer ses jetons d'API et traiter ses comptes externes associés comme non associés, en conservant l'attribution de ses actions passées.

Origine BRD : —

- AC-221 (erreur) — il mentionne l'application dans un canal lié à un projet de son équipe
- AC-222 (erreur) — une requête de l'API est émise avec l'un de ses jetons

### FR-154 — Must

Skwad doit permettre à l'opérateur plateforme d'ajouter un utilisateur à une ou plusieurs équipes en lui attribuant dans chacune un ou plusieurs rôles parmi concepteur d'usine, porteur d'intention, responsable d'équipe et observateur.

Origine BRD : —

- AC-223 (nominal) — il ouvre le formulaire d'intention
- AC-224 (erreur) — il envoie le formulaire d'intention pour un projet de cette équipe

### FR-155 — Must

Skwad doit conférer le rôle opérateur plateforme au niveau de l'instance, ce rôle valant pour toutes ses équipes, et refuser le retrait ou la désactivation du dernier opérateur plateforme actif.

Origine BRD : —

- AC-225 (erreur) — cet opérateur tente de retirer son propre rôle
- AC-226 (nominal) — il arrête avec un motif une exécution en cours d'une équipe quelconque

### FR-156 — Must

Skwad doit n'autoriser une action, demandée depuis l'interface web, l'API ou un canal, que si son auteur détient dans l'équipe concernée un rôle qui la permet selon la matrice des rôles, et refuser toute autre action.

Origine BRD : —

- AC-227 (erreur) — il tente d'arrêter une exécution de cette équipe
- AC-228 (erreur) — il tente d'enregistrer la référence de délai de cette équipe
- AC-229 (erreur) — il demande par l'API la reprise d'une exécution en échec de cette équipe
- AC-249 (erreur) — l'opérateur plateforme consulte le journal d'audit

### FR-157 — Must

Si un utilisateur demande une donnée d'une équipe dont il n'est pas membre et qu'il n'est pas opérateur plateforme, alors Skwad doit refuser la demande par une réponse identique à celle d'un objet inexistant.

Origine BRD : —

- AC-230 (nominal) — il demande par l'API une intention existante de l'équipe B puis un identifiant d

### FR-158 — Must

Skwad doit permettre à chaque utilisateur de créer des jetons d'API personnels, à durée de validité limitée et révocables, qui portent exactement ses droits au moment de chaque requête.

Origine BRD : —

- AC-231 (erreur) — son rôle concepteur d'usine lui est retiré puis que le jeton est utilisé pour re
- AC-232 (erreur) — une requête est émise avec ce jeton

### FR-159 — Must

Lorsqu'un utilisateur authentifié demande d'associer son compte GitHub, Skwad doit exiger la preuve de possession de ce compte par une autorisation OAuth GitHub et enregistrer l'identifiant stable du compte.

Origine BRD : —

- AC-233 (nominal) — il accorde l'autorisation OAuth GitHub demandée par Skwad
- AC-234 (erreur) — il refuse ou abandonne l'autorisation OAuth GitHub

### FR-160 — Must

Lorsqu'un utilisateur authentifié demande d'associer son compte Slack d'un espace de travail, Skwad doit exiger la preuve de possession de ce compte par une autorisation OAuth Slack et enregistrer l'identifiant de l'espace de travail et l'identifiant du compte.

Origine BRD : —

- AC-235 (nominal) — il mentionne l'application dans un canal lié à un projet de son équipe dans chac

### FR-161 — Must

Lorsqu'un compte GitHub est associé ou associé de nouveau à un utilisateur, Skwad doit enregistrer comme identité Git de cet utilisateur les adresses vérifiées de ce compte et son adresse de non-réponse GitHub.

Origine BRD : —

- AC-236 (nominal) — son titulaire l'associe à son utilisateur Skwad

### FR-162 — Must

Si un compte GitHub, un compte Slack ou une adresse de l'identité Git est déjà associé à un autre utilisateur ou réservé à l'usine, alors Skwad doit refuser de l'associer et conserver l'association existante.

Origine BRD : —

- AC-237 (erreur) — l'utilisateur A prouve la possession de ce même compte pour l'associer
- AC-238 (erreur) — un utilisateur associe un compte GitHub dont cette adresse est vérifiée

### FR-163 — Must

Skwad doit permettre à un utilisateur de dissocier ses propres comptes externes, et à l'opérateur plateforme de dissocier ceux de tout utilisateur, sans jamais permettre à l'opérateur d'associer un compte externe à la place de son titulaire.

Origine BRD : —

- AC-239 (erreur) — ce compte applique le libellé de déclenchement à une issue d'un dépôt rattaché

### FR-164 — Must

Lorsque Skwad reçoit un événement GitHub ou Slack dont la signature est vérifiée, Skwad doit en déterminer l'auteur en recherchant l'utilisateur actif associé à l'identifiant stable du compte émetteur, à l'exclusion de tout rapprochement par nom affiché, identifiant de connexion ou adresse.

Origine BRD : —

- AC-240 (nominal) — il mentionne l'application dans un canal lié à un projet de l'équipe
- AC-241 (erreur) — ce compte applique le libellé de déclenchement à une issue d'un dépôt rattaché
- AC-242 (nominal) — un porteur d'intention de l'équipe dont le compte GitHub est associé lui appliqu

### FR-165 — Must

Si l'auteur d'un événement GitHub ou Slack n'est associé à aucun utilisateur actif, alors Skwad doit le traiter comme un auteur non habilité et inscrire l'événement au journal d'audit avec l'identifiant de son compte externe.

Origine BRD : —

- AC-243 (erreur) — il mentionne l'application dans un canal lié à un projet
- AC-244 (nominal) — un compte Slack non associé répond dans le fil

### FR-166 — Must

Lorsqu'un changement est intégré à la branche déclarée du dépôt d'usine, Skwad doit établir son approbation par un concepteur d'usine à partir des comptes GitHub qui l'ont intégré ou approuvé, résolus selon FR-164, sans jamais tenir l'identité Git d'un commit pour une approbation.

Origine BRD : —

- AC-245 (nominal) — le porteur la fusionne
- AC-246 (erreur) — il pousse directement sur la branche déclarée du dépôt d'usine un commit dont l'

### FR-167 — Must

Lorsque Skwad active ou refuse une version de la définition de l'usine, Skwad doit attribuer, dans l'entrée d'audit correspondante, chaque commit intégré à l'utilisateur dont l'identité Git contient l'adresse d'auteur de ce commit, ou le marquer « auteur non associé ».

Origine BRD : —

- AC-247 (nominal) — Skwad active la version

### FR-168 — Must

Lorsqu'un utilisateur effectue ou tente une action depuis l'interface web, l'API ou un canal, Skwad doit enregistrer au journal d'audit une entrée indiquant l'auteur, l'horodatage, l'équipe, le projet, l'objet, l'action, le résultat (réussie ou refusée) et, le cas échéant, le motif.

Origine BRD : —

- AC-248 (nominal) — il attribue le rôle concepteur d'usine à un utilisateur
- AC-250 (erreur) — l'opérateur plateforme consulte le journal d'audit

### FR-169 — Must

Lorsque l'usine prend une décision automatique, Skwad doit enregistrer au journal d'audit une entrée attribuée à l'usine indiquant l'horodatage, l'équipe, le projet, l'objet, la règle appliquée et le résultat.

Origine BRD : —

- AC-251 (nominal) — l'opérateur plateforme consulte le journal d'audit
- AC-252 (erreur) — l'opérateur plateforme consulte le journal d'audit

### FR-170 — Must

Skwad doit permettre à l'opérateur plateforme de consulter le journal d'audit filtré par période, équipe, projet, auteur, type d'action, objet (intention, exécution, version de la définition, utilisateur) et résultat.

Origine BRD : —

- AC-253 (nominal) — l'opérateur plateforme le filtre sur une exécution
- AC-254 (erreur) — chacun ouvre le journal d'audit

### FR-171 — Must

Lorsque l'opérateur plateforme demande l'export du journal d'audit, Skwad doit produire un fichier au format JSON Lines contenant toutes les entrées qui satisfont les filtres de FR-170.

Origine BRD : —

- AC-255 (nominal) — l'opérateur plateforme exporte le journal d'audit
- AC-256 (erreur) — l'opérateur plateforme l'exporte

### FR-014 — Must

Skwad doit lire la définition de l'usine d'une équipe depuis un ou plusieurs fichiers texte situés dans un dépôt Git déclaré pour cette équipe, le dépôt d'usine.

Origine BRD : —

- AC-018 (nominal) — un concepteur d'usine intègre un changement qui ajoute un fichier de processus v
- AC-019 (nominal) — Skwad active chacun d'eux

### FR-015 — Must

Skwad doit assembler la définition applicable à un projet par niveaux successifs : valeurs fournies par Skwad, dont les processus de référence, puis niveau de l'équipe, puis niveau du projet ; un élément déclaré à un niveau plus précis remplace l'élément de même nom du niveau précédent.

Origine BRD : —

- AC-020 (nominal) — un porteur soumet une intention pour un projet de l'équipe
- AC-021 (nominal) — le concepteur consulte la configuration des projets A et B

### FR-016 — Must

Skwad doit permettre de déclarer dans un fichier de processus un graphe d'étapes typées (étape agent, commande déterministe, décision humaine), des transitions conditionnelles et des boucles dont le nombre maximal d'itérations est obligatoire.

Origine BRD : —

- AC-022 (nominal) — la définition est activée

### FR-017 — Must

Skwad doit permettre de déclarer les instructions d'une étape agent dans un fichier texte distinct, référencé par l'étape et réutilisable par plusieurs processus.

Origine BRD : —

- AC-023 (nominal) — un concepteur d'usine intègre une modification de ce fichier

### FR-018 — Must

Skwad doit permettre d'affecter à chaque étape agent un fournisseur, un modèle et un niveau d'effort de raisonnement parmi ceux configurés pour l'équipe, en désignant les clés d'accès uniquement par leur nom.

Origine BRD : —

- AC-024 (nominal) — une exécution atteint cette étape

### FR-019 — Must

Lorsqu'un changement est intégré à la branche déclarée du dépôt d'usine, Skwad doit valider la définition qui en résulte puis l'activer comme nouvelle version, identifiée par la révision Git.

Origine BRD : —

- AC-025 (nominal) — un concepteur d'usine intègre une révision qui annule R2

### FR-020 — Must

Si un changement intégré au dépôt d'usine n'a pas été approuvé par un utilisateur ayant le rôle concepteur d'usine dans l'équipe, alors Skwad doit refuser d'activer la version qui en résulte et conserver la version active.

Origine BRD : —

- AC-026 (erreur) — Skwad détecte l'intégration

### FR-021 — Must

Si la définition de l'usine est invalide (fichier illisible, champ inconnu ou manquant, référence à un élément inexistant, boucle sans borne, modèle indisponible, skill sans nom ou sans description), alors Skwad doit refuser de l'activer, conserver la version active et indiquer pour chaque erreur le fichier, l'emplacement dans le fichier et le motif.

Origine BRD : —

- AC-027 (erreur) — le changement est intégré
- AC-028 (erreur) — le changement est intégré
- AC-039 (erreur) — le changement est intégré

### FR-022 — Must

Si une définition retire un quality gate obligatoire ou fixe un seuil moins exigeant que les profils de qualité (NFR-007, NFR-008), alors Skwad doit refuser de l'activer en désignant le gate ou le seuil en cause.

Origine BRD : —

- AC-029 (erreur) — le changement est intégré

### FR-023 — Must

Si un fichier de la définition renseigne une valeur littérale dans un champ réservé à une clé d'accès ou à un secret, alors Skwad doit refuser d'activer la définition sans reproduire la valeur dans le message d'erreur.

Origine BRD : —

- AC-030 (erreur) — le changement est intégré

### FR-024 — Must

Lorsqu'une exécution démarre, l'usine doit figer pour toute sa durée la version active de la définition, à l'exception des budgets et du barème de prix lus dans la version active à chaque contrôle (FR-207), et afficher la révision Git correspondante sur la page de l'exécution.

Origine BRD : —

- AC-031 (nominal) — une version issue de la révision R2, qui ne modifie ni les budgets ni le barème,

### FR-025 — Must

Skwad doit afficher, pour chaque projet, la définition active après assemblage des niveaux, en indiquant pour chaque élément le niveau et le fichier dont il provient.

Origine BRD : —

- AC-032 (nominal) — il consulte la configuration d'un projet

### FR-026 — Must

Lorsque l'usine produit une proposition d'amélioration, Skwad doit la soumettre sous forme de demande de fusion dans le dépôt d'usine, accompagnée de sa justification.

Origine BRD : —

- AC-033 (nominal) — elle est soumise

### FR-027 — Must

Skwad doit fournir une commande de validation, exécutable hors de l'instance sur une copie locale ou dans l'intégration continue du dépôt d'usine, qui produit le même résultat que la validation de FR-021 et FR-022, en mode hors ligne ou connecté à une instance.

Origine BRD : —

- AC-034 (erreur) — le concepteur exécute la commande de validation
- AC-112 (erreur) — le concepteur exécute la commande de validation en mode connecté

### FR-028 — Must

Skwad doit publier la documentation de chaque type de fichier et de chaque champ de la définition de l'usine, avec un exemple complet par type de fichier.

Origine BRD : —

- AC-035 (nominal) — on compare sa documentation à son schéma de définition

### FR-029 — Must

L'usine doit ne donner à aucun environnement d'exécution d'agent l'accès au dépôt d'usine ; seuls les instructions, skills et paramètres de l'étape en cours lui sont transmis.

Origine BRD : —

- AC-036 (erreur) — l'agent tente de lire ou de cloner le dépôt d'usine depuis son environnement d'e
- AC-038 (nominal) — l'agent producteur de la même exécution s'exécute

### FR-030 — Must

Skwad doit permettre de déclarer dans le dépôt d'usine des skills, chacune étant un répertoire contenant un fichier `SKILL.md` (nom, description, instructions) et ses ressources, puis de les attacher à une ou plusieurs étapes agent.

Origine BRD : —

- AC-037 (nominal) — une exécution atteint cette étape

### FR-081 — Must

Skwad doit permettre de déclarer, pour chaque étape agent, son rôle (production ou jugement) et son profil d'outils (lecture seule, ou lecture-écriture dans le périmètre d'écriture du projet).

Origine BRD : —

- AC-113 (erreur) — l'agent tente de modifier un fichier du dépôt du projet
- AC-114 (erreur) — le changement est intégré

### FR-082 — Must

Skwad doit permettre de déclarer, pour chaque étape, la structure de son résultat (issue et champs nommés), que les conditions des transitions et les instructions des étapes suivantes peuvent utiliser.

Origine BRD : —

- AC-115 (nominal) — la revue renvoie ce verdict
- AC-116 (erreur) — l'agent termine sans fournir ce champ

### FR-083 — Must

Skwad doit permettre de déclarer des règles d'affectation des modèles s'appliquant à toutes les étapes agent, à un type d'étape, à un groupe d'étapes nommé ou à une étape, la règle la plus spécifique l'emportant sur les autres.

Origine BRD : —

- AC-117 (nominal) — une exécution atteint une étape du groupe « revue » puis une étape de production
- AC-118 (nominal) — le concepteur consulte la définition du projet

### FR-084 — Must

Skwad doit permettre de déclarer un fragment de processus (groupe d'étapes et de transitions) dans un fichier du dépôt d'usine et de l'importer dans plusieurs processus.

Origine BRD : —

- AC-119 (nominal) — un concepteur d'usine intègre une modification du fragment
- AC-120 (erreur) — le changement est intégré

### FR-085 — Must

Skwad doit permettre de déclarer un budget d'IA par étape agent, appliqué en plus des budgets d'exécution, de projet et d'équipe.

Origine BRD : —

- AC-121 (erreur) — sa consommation atteint 2 USD

### FR-086 — Must

Skwad doit permettre de déclarer, pour chaque étape, le traitement de son échec : un nombre borné de nouvelles tentatives, puis une transition vers une étape désignée ou, à défaut, le traitement par défaut du processus.

Origine BRD : —

- AC-122 (nominal) — l'étape échoue 3 fois
- AC-123 (erreur) — l'étape échoue 2 fois

### FR-281 — Must

Si une définition de l'usine déclare pour une étape une action à effet externe autre que la publication sur les canaux, l'écriture sur la branche dédiée et sa demande de fusion, le provisionnement d'une démonstration et la fusion d'une livraison acceptée, alors Skwad doit refuser de l'activer en nommant l'étape et l'action.

Origine BRD : —

- AC-426 (erreur) — le concepteur d'usine intègre ce changement dans le dépôt d'usine

### FR-295 — Must

Skwad doit permettre de déclarer dans un processus un départ en parallèle, les étapes de ses branches et l'étape de jonction qui agrège leurs résultats, avec un nombre maximal de branches simultanées.

Origine BRD : —

- AC-444 (nominal) — le concepteur d'usine valide la définition
- AC-445 (nominal) — le concepteur d'usine valide la définition

### FR-297 — Must

Skwad doit permettre de déclarer dans un processus une étape qui appelle un autre processus du dépôt d'usine, en liant par leur nom les entrées que celui-ci déclare.

Origine BRD : —

- AC-448 (nominal) — le concepteur d'usine valide la définition
- AC-449 (nominal) — le concepteur d'usine valide la définition

### FR-032 — Must

Skwad doit fournir un processus de référence d'évolution d'une base de code existante, applicable sans personnalisation à un projet .NET ou TypeScript.

Origine BRD : —

- AC-041 (nominal) — une intention d'évolution complète est soumise
- AC-042 (nominal) — le concepteur d'usine le consulte

### FR-033 — Must

Skwad doit fournir un processus de référence de correction d'anomalie qui, avant toute correction, fait écrire par une étape dédiée un test reproduisant l'anomalie, puis vérifie par une commande déterministe que ce test échoue sur la révision d'origine.

Origine BRD : —

- AC-043 (erreur) — l'usine applique ce processus

### FR-034 — Must

Si l'étape de correction modifie, désactive ou supprime le test de reproduction écrit par l'étape précédente, alors l'usine doit rejeter la livraison candidate en désignant le test en cause.

Origine BRD : —

- AC-044 (erreur) — l'étape de correction modifie une assertion de ce test

### FR-035 — Must

Si le processus de correction ne parvient pas, dans la limite de sa boucle, à produire un test qui échoue sur la révision d'origine, alors l'usine doit passer l'intention à l'état « clarification demandée » en publiant sur le canal d'origine ce qui manque pour reproduire l'anomalie, sans produire de correction.

Origine BRD : —

- AC-045 (erreur) — la boucle du processus de correction est épuisée

### FR-036 — Must

Skwad doit sélectionner le processus d'une intention selon les règles de sélection déclarées dans la définition de l'usine du projet, fondées au MVP sur les libellés de l'issue GitHub source, et appliquer le processus d'évolution de référence lorsqu'aucune règle ne s'applique.

Origine BRD : —

- AC-046 (nominal) — une issue portant les libellés de déclenchement et « bug » est enregistrée comme
- AC-047 (nominal) — la production démarre

### FR-037 — Must

Skwad doit permettre au concepteur d'usine de consulter et de copier les fichiers des processus de référence, ainsi que leurs instructions et skills, afin de les redéfinir au niveau de l'équipe ou du projet.

Origine BRD : —

- AC-048 (nominal) — l'équipe A intègre une copie du processus d'évolution de référence, sous le même

### FR-001 — Must

Lorsqu'une issue est créée avec le libellé de déclenchement configuré, ou reçoit ce libellé, dans un dépôt GitHub rattaché à un projet, Skwad doit enregistrer une intention rattachée à ce projet et à cette issue.

Origine BRD : —

- AC-001 (nominal) — le porteur crée une issue portant le libellé de déclenchement configuré
- AC-002 (nominal) — un porteur d'intention habilité lui ajoute ce libellé
- AC-003 (erreur) — une issue y reçoit le libellé de déclenchement

### FR-002 — Must

Lorsqu'un message de premier niveau mentionnant l'application Skwad est publié dans un canal Slack lié à un projet, Skwad doit enregistrer une intention rattachée à ce projet et à ce message.

Origine BRD : —

- AC-004 (nominal) — le porteur publie un message de premier niveau mentionnant l'application Skwad
- AC-005 (erreur) — un porteur mentionne l'application Skwad dans le fil de ce message

### FR-003 — Must

Lorsqu'un utilisateur ayant le rôle porteur d'intention dans un projet envoie le formulaire d'intention de l'interface web en choisissant ce projet, Skwad doit enregistrer une intention rattachée à ce projet.

Origine BRD : —

- AC-006 (nominal) — il envoie le formulaire d'intention avec ce projet et une description
- AC-007 (erreur) — il ouvre le formulaire d'intention puis envoie une requête forcée ciblant le pro

### FR-004 — Must

Lorsqu'une intention est enregistrée, Skwad doit publier sur son canal d'origine un accusé de réception contenant l'identifiant de l'intention et le lien de sa page.

Origine BRD : —

_Aucun élément._

### FR-005 — Must

Si l'auteur d'une demande source n'est associé à aucun utilisateur Skwad ayant le rôle porteur d'intention dans l'équipe du projet, alors Skwad doit refuser d'enregistrer l'intention et publier le motif du refus sur le canal d'origine.

Origine BRD : —

- AC-008 (erreur) — une issue y reçoit le libellé de déclenchement de la part d'un compte GitHub ass

### FR-006 — Must

Lorsqu'une intention passe à l'état « clarification demandée », « production démarrée », « livraison prête à valider », « acceptée », « rejetée », « mise en production » ou « en échec », Skwad doit publier sur son canal d'origine un message indiquant le nouvel état et le lien de la page de l'intention.

Origine BRD : —

- AC-009 (nominal) — elle passe successivement aux états « clarification demandée », « production dém
- AC-010 (nominal) — sa livraison devient prête à valider
- AC-011 (erreur) — son exécution est déclarée en échec
- AC-012 (nominal) — elle passe à l'état « production démarrée »

### FR-007 — Must

Lorsqu'une intention passe à l'état « livraison prête à valider », Skwad doit inclure dans le message de FR-006 le lien de l'environnement de démonstration et le lien du dossier de preuves.

Origine BRD : —

_Aucun élément._

### FR-008 — Must

Lorsqu'une intention passe à l'état « en échec », Skwad doit inclure dans le message de FR-006 le motif de l'échec.

Origine BRD : —

_Aucun élément._

### FR-009 — Must

Skwad doit afficher, pour chaque intention, une page indiquant son état courant, son projet, son canal d'origine avec un lien vers la demande source, et l'historique horodaté de ses changements d'état.

Origine BRD : —

- AC-013 (nominal) — un membre de l'équipe du projet consulte sa page
- AC-421 (erreur) — une personne extérieure à l'équipe du projet demande sa page

### FR-010 — Must

Skwad doit maintenir au plus une intention active par demande source, y compris lorsque l'événement correspondant est reçu plusieurs fois, simultanément ou après un redémarrage de l'instance.

Origine BRD : —

- AC-014 (nominal) — deux événements identiques pour cette issue sont reçus simultanément, puis un tr

### FR-011 — Must

Lorsqu'un événement de canal porte sur une demande source déjà rattachée à une intention active, Skwad doit consigner cet événement dans l'historique de cette intention.

Origine BRD : —

- AC-015 (nominal) — GitHub renvoie l'événement d'étiquetage de cette issue

### FR-012 — Must

Lorsqu'une demande source dont l'intention est dans un état terminal reçoit de nouveau le déclencheur de son canal, Skwad doit enregistrer une nouvelle intention liée à la précédente.

Origine BRD : —

- AC-016 (nominal) — un porteur d'intention habilité retire puis remet le libellé de déclenchement

### FR-013 — Must

Si la publication d'un message sur le canal d'origine échoue, alors Skwad doit signaler l'échec de publication sur la page de l'intention, sans modifier l'état de l'intention ni celui de son exécution.

Origine BRD : —

- AC-017 (erreur) — l'intention passe à l'état « production démarrée »

### FR-031 — Must

Lorsque la demande source d'une intention active est fermée ou supprimée, Skwad doit consigner cet événement dans l'historique de l'intention sans modifier l'état de l'intention ni celui de son exécution.

Origine BRD : —

- AC-040 (nominal) — l'issue est fermée

### FR-055 — Must

L'usine doit exécuter chaque étape agent et chaque commande déterministe dans un environnement isolé propre à l'exécution, sans accès au système hôte ni aux autres exécutions, et consigner dans le journal de l'exécution toute tentative d'accès refusée.

Origine BRD : —

- AC-073 (nominal) — une étape de la première tente de lire un fichier de l'espace de travail de la s
- AC-074 (nominal) — un membre de l'équipe consulte le journal de cette exécution

### FR-056 — Must

L'usine doit mettre à la disposition d'une étape uniquement les secrets que la définition de l'usine déclare pour cette étape, et seulement pendant son exécution.

Origine BRD : —

- AC-075 (nominal) — une étape agent de production liste ses variables d'environnement et ses fichier
- AC-076 (nominal) — cette étape se termine et que l'étape suivante démarre dans le même environnemen

### FR-057 — Must

Skwad doit permettre au concepteur d'usine d'enregistrer, pour son équipe ou l'un de ses projets, un secret nommé dont la valeur n'est plus jamais affichée ni exportée après son enregistrement.

Origine BRD : —

- AC-077 (nominal) — un membre de l'équipe consulte la configuration du projet ou exporte le journal 

### FR-058 — Must

Si un secret déclaré pour une étape n'existe pas au démarrage de cette étape, alors l'usine doit suspendre l'exécution avant toute requête vers un modèle, en nommant le secret manquant.

Origine BRD : —

- AC-078 (erreur) — l'exécution atteint cette étape
- AC-422 (nominal) — le secret est créé puis la reprise demandée

### FR-059 — Must

Lorsqu'une exécution passe au statut terminée, arrêtée ou en échec, l'usine doit libérer son environnement isolé et révoquer ses accès temporaires en 60 s au plus.

Origine BRD : —

- AC-079 (erreur) — l'arrêt est enregistré
- AC-080 (erreur) — 60 s se sont écoulées depuis la fin

### FR-060 — Must

Lorsqu'une exécution passe au statut suspendue, l'usine doit libérer son environnement isolé et recréer, à la reprise, un environnement à partir de l'état enregistré à la fin de la dernière étape terminée.

Origine BRD : —

- AC-081 (erreur) — l'exécution reste suspendue
- AC-423 (nominal) — elle est reprise

### FR-061 — Must

Skwad doit permettre de déclarer dans la définition de l'usine, par équipe ou par projet, les destinations réseau joignables par les exécutions, toute autre destination étant refusée et la tentative consignée dans le journal de l'exécution.

Origine BRD : —

- AC-082 (nominal) — une étape tente de joindre cet hôte

### FR-062 — Must

L'usine doit effectuer elle-même, hors des environnements d'agents, toute écriture vers la forge (envoi de commits, demandes de fusion, commentaires) et toute publication sur les canaux.

Origine BRD : —

- AC-083 (erreur) — on inspecte son environnement

### FR-038 — Must

Lorsqu'une intention est reçue, l'usine doit vérifier, avant toute étape de production, que l'intention est complète au sens du glossaire du BRD (résultat attendu, périmètre et comportement en cas d'erreur identifiés sans contradiction) et, sinon, passer l'intention à l'état « clarification demandée » en publiant sur le canal d'origine une question par élément manquant ou contradictoire.

Origine BRD : —

- AC-049 (erreur) — l'usine vérifie sa complétude
- AC-050 (erreur) — l'usine vérifie sa complétude

### FR-039 — Must

Lorsqu'un porteur d'intention de l'équipe du projet répond à une question de clarification sur le canal d'origine, Skwad doit rattacher la réponse à l'intention et relancer la vérification de complétude de FR-038.

Origine BRD : —

- AC-051 (nominal) — le porteur répond dans le fil sans mentionner l'application
- AC-052 (nominal) — une personne qui n'est pas porteur d'intention de l'équipe commente l'issue

### FR-040 — Must

Si une intention reste incomplète après le nombre maximal de tours de clarification déclaré dans la définition de l'usine, alors l'usine doit passer l'intention à l'état « en échec » en publiant sur le canal d'origine les éléments encore manquants.

Origine BRD : —

- AC-053 (erreur) — la troisième réponse du porteur laisse le périmètre contradictoire

### FR-041 — Must

Lorsqu'une intention est complète, l'usine doit dériver une spécification versionnée comportant le résultat attendu, le périmètre, le comportement en cas d'erreur et des critères d'acceptation identifiés et vérifiables, consultable depuis la page de l'intention.

Origine BRD : —

- AC-054 (nominal) — l'usine termine la dérivation de la spécification

### FR-042 — Must

L'usine doit relier chaque critère d'acceptation de la spécification au passage de l'intention ou de la réponse de clarification dont il découle.

Origine BRD : —

- AC-055 (nominal) — le porteur consulte la spécification
- AC-059 (nominal) — l'étape de dérivation propose un critère « l'export est aussi disponible en Exce

### FR-043 — Must

Lorsqu'une spécification est produite, l'usine doit en dériver, par une étape agent distincte de toute étape productrice, des scénarios de validation de bout en bout versionnés, chaque critère d'acceptation étant relié à au moins un scénario.

Origine BRD : —

- AC-056 (erreur) — l'usine dérive les scénarios de validation

### FR-044 — Must

L'usine doit conserver les scénarios de validation hors du dépôt du projet et hors de tout environnement d'exécution d'agent producteur, en ne transmettant aux étapes productrices que la spécification.

Origine BRD : —

- AC-057 (erreur) — l'étape productrice démarre

### FR-045 — Must

Si un critère d'acceptation ne peut être relié à aucun scénario de validation exécutable, alors l'usine doit ne démarrer aucune étape de production et repasser l'intention à l'état « clarification demandée » en publiant une question sur ce critère.

Origine BRD : —

- AC-058 (erreur) — la dérivation des scénarios se termine

### FR-046 — Must

Lorsque la production d'une intention démarre, l'usine doit créer une exécution identifiée, rattachée à cette intention, dont chaque changement de statut est horodaté.

Origine BRD : —

- AC-060 (nominal) — l'usine démarre la production
- AC-061 (erreur) — une branche y est poussée sans qu'aucune intention ne s'y rattache

### FR-047 — Must

Skwad doit afficher séparément le statut d'une exécution (en attente, en cours, suspendue, arrêtée, en échec, terminée), accompagné de son motif lorsqu'elle est en attente ou suspendue, et le verdict de sa livraison (conforme, non conforme, non vérifiable, ou aucun verdict).

Origine BRD : —

- AC-062 (nominal) — un membre de l'équipe consulte l'exécution

### FR-048 — Must

Skwad doit afficher, pour chaque exécution, une page indiquant son statut, son verdict, le processus et la révision de la définition utilisés, l'étape en cours, et pour chaque étape son type, son statut et sa durée.

Origine BRD : —

- AC-063 (nominal) — un membre de l'équipe ouvre sa page

### FR-049 — Must

Lorsqu'un opérateur plateforme ou un concepteur d'usine de l'équipe demande la reprise d'une exécution suspendue ou en échec, l'usine doit la reprendre à la première étape non terminée, avec la même version de la définition, sans réexécuter les étapes terminées.

Origine BRD : —

- AC-064 (nominal) — un concepteur d'usine de l'équipe demande sa reprise
- AC-065 (nominal) — un opérateur plateforme demande sa reprise

### FR-050 — Must

Si une reprise est demandée pour une exécution arrêtée ou terminée, alors Skwad doit refuser la demande en indiquant que ce statut est définitif.

Origine BRD : —

- AC-066 (erreur) — un concepteur d'usine demande sa reprise

### FR-051 — Must

Lorsque l'instance redémarre, l'usine doit reprendre automatiquement chaque exécution qui était en cours, à la première étape non terminée.

Origine BRD : —

- AC-067 (nominal) — l'instance est arrêtée brutalement puis redémarrée

### FR-052 — Must

Lorsqu'un porteur d'intention, un concepteur d'usine ou un opérateur plateforme de l'équipe arrête une exécution en saisissant un motif, l'usine doit la passer au statut définitif « arrêtée », sans nouvelle requête vers un modèle, et publier l'arrêt et son motif sur le canal d'origine.

Origine BRD : —

- AC-068 (nominal) — un porteur d'intention de l'équipe, autre que l'auteur de l'intention, l'arrête 
- AC-069 (erreur) — un utilisateur ayant le seul rôle observateur dans l'équipe demande son arrêt, o

### FR-053 — Must

L'usine doit exécuter simultanément les exécutions d'un même projet, chacune dans un espace de travail isolé, dans la limite du plafond de concurrence du projet déclaré dans la définition de l'usine, et placer les suivantes en file dans l'ordre d'enregistrement de leur intention.

Origine BRD : —

- AC-070 (nominal) — 5 intentions démarrent leur production
- AC-071 (nominal) — une place se libère

### FR-054 — Must

L'usine doit appliquer un plafond de concurrence de l'instance, fixé par l'opérateur plateforme, au-delà duquel toute nouvelle exécution est placée en file comme dans FR-053.

Origine BRD : —

- AC-072 (nominal) — chacun des projets démarre 3 productions

### FR-296 — Must

Lorsqu'une exécution atteint un départ en parallèle, l'usine doit exécuter ses branches simultanément, dans la limite déclarée et sous le plafond de concurrence de l'instance, et ne démarrer l'étape de jonction qu'après la fin de toutes les branches.

Origine BRD : —

- AC-446 (nominal) — les branches s'exécutent
- AC-447 (erreur) — l'étape de jonction démarre

### FR-298 — Must

Lorsqu'une exécution atteint une étape qui appelle un autre processus, l'usine doit exécuter les étapes de ce processus dans la même exécution, puis poursuivre le processus appelant selon l'issue renvoyée.

Origine BRD : —

- AC-450 (nominal) — l'exécution atteint cette étape
- AC-451 (nominal) — un concepteur d'usine demande sa reprise

### FR-172 — Must

L'usine doit pouvoir exécuter toute étape agent avec GitHub Copilot SDK ou avec Claude Agent SDK, sans qu'aucun des deux soit requis pour faire fonctionner l'usine.

Origine BRD : —

- AC-257 (nominal) — une intention d'un projet .NET suit le processus de référence d'évolution (FR-03
- AC-258 (nominal) — une intention d'un projet TypeScript suit le processus de référence d'évolution 

### FR-173 — Must

Skwad doit permettre de déclarer dans la définition de l'usine, au niveau de l'équipe ou d'un projet, les environnements d'exécution d'agents et les fournisseurs de modèles utilisables, chaque fournisseur indiquant l'environnement qui l'utilise et, le cas échéant, son URL de point d'accès.

Origine BRD : —

- AC-259 (erreur) — le changement est intégré au dépôt d'usine
- AC-260 (erreur) — une étape d'un processus du projet P2 de la même équipe le référence

### FR-174 — Must

Skwad doit permettre de déclarer, pour chaque fournisseur, les modèles utilisables, chacun avec son identifiant chez le fournisseur et les niveaux d'effort de raisonnement qu'il accepte.

Origine BRD : —

- AC-261 (erreur) — une étape lui affecte l'effort « élevé »

### FR-175 — Must

Là où une équipe déclare un modèle exécuté localement et accessible par une URL de point d'accès, l'usine doit pouvoir exécuter une étape agent avec ce modèle sans dépendance à un fournisseur cloud.

Origine BRD : —

- AC-262 (nominal) — il configure un modèle exécuté localement et accessible par une URL de point d'a
- AC-263 (erreur) — une exécution atteint une étape affectée à ce modèle

### FR-176 — Must

Skwad doit permettre de déclarer des niveaux de modèles nommés, chacun associé par l'équipe ou le projet à un modèle déclaré, et d'affecter une étape agent ou une règle d'affectation (FR-018, FR-083) à un niveau plutôt qu'à un modèle.

Origine BRD : —

- AC-264 (nominal) — une exécution atteint la revue
- AC-265 (erreur) — la définition est validée

### FR-177 — Must

Skwad doit permettre de déclarer, pour un fournisseur, un ou plusieurs comptes d'IA de l'équipe ou d'un projet, chacun désignant par son nom le secret qui porte sa clé d'accès, son type de compte et ses quotas (FR-181).

Origine BRD : —

- AC-266 (nominal) — deux exécutions démarrent en même temps une étape agent de ce fournisseur

### FR-178 — Must

Si un compte d'IA est déclaré sans attestation de conformité, ou si plusieurs comptes d'un même fournisseur sont déclarés pour une équipe sans que chacun atteste que leur usage conjoint est autorisé, alors Skwad doit refuser d'activer la définition en nommant le compte et l'attestation manquante.

Origine BRD : —

- AC-267 (erreur) — le changement est intégré au dépôt d'usine
- AC-268 (erreur) — le changement est intégré au dépôt d'usine
- AC-269 (nominal) — elle est activée

### FR-179 — Must

Si un compte d'IA est déclaré avec un type de compte non admis par l'instance, alors Skwad doit refuser d'activer la définition en nommant le compte et son type.

Origine BRD : —

- AC-270 (erreur) — le changement est intégré au dépôt d'usine

### FR-180 — Must

L'usine doit émettre toute requête d'une étape agent vers un fournisseur avec un compte d'IA déclaré par l'équipe propriétaire du projet, au niveau de l'équipe ou de ce projet.

Origine BRD : —

- AC-271 (erreur) — une étape agent d'un projet de T1 doit démarrer
- AC-272 (erreur) — une étape agent d'un projet P2 de la même équipe requiert ce fournisseur

### FR-181 — Must

Skwad doit permettre de déclarer, pour chaque compte d'IA, pour un groupe de comptes qui partagent une même limite chez le fournisseur et pour chaque fournisseur, des quotas de consommation par fenêtre de temps et un plafond d'étapes agent simultanées.

Origine BRD : —

- AC-273 (erreur) — leur consommation cumulée du jour atteint ce quota

### FR-182 — Must

Lorsqu'une étape agent doit démarrer, l'usine doit lui attribuer un compte d'IA du fournisseur requis dont ni le plafond d'étapes simultanées, ni celui de son groupe, ni celui du fournisseur n'est atteint et dont aucun quota déclaré n'est épuisé ni aucune limite signalée en cours (FR-184).

Origine BRD : —

- AC-274 (erreur) — une étape agent de ce fournisseur doit démarrer

### FR-183 — Must

L'usine doit mettre à la disposition d'une étape agent la clé d'un seul compte d'IA par fournisseur, celui qui lui a été attribué, pour toute la durée de l'étape.

Origine BRD : —

- AC-275 (nominal) — on inspecte l'environnement de l'étape pendant son exécution

### FR-184 — Must

Si un fournisseur refuse une requête d'une étape pour limite de débit ou quota épuisé, alors l'usine doit tenir le compte concerné pour limité jusqu'à l'échéance indiquée par le fournisseur ou, à défaut, jusqu'à la fin de la fenêtre du quota déclaré, et ne lui attribuer aucune nouvelle étape avant cette échéance.

Origine BRD : —

- AC-276 (erreur) — le fournisseur refuse une requête pour limite de débit en indiquant un délai de 

### FR-185 — Must

Pendant qu'aucun compte d'IA éligible (FR-182) ne peut servir une étape agent, l'usine doit maintenir l'exécution au statut « en attente » en affichant sur sa page le fournisseur, le motif « quota » ou « limite de débit » et l'échéance prévue, puis démarrer l'étape sans intervention dès qu'un compte éligible est disponible.

Origine BRD : —

- AC-277 (nominal) — une étape agent doit démarrer
- AC-424 (nominal) — un compte redevient éligible

### FR-186 — Must

Si une exécution reste « en attente » d'un compte d'IA au-delà du délai maximal d'attente du projet, alors l'usine doit la passer au statut « suspendue » et notifier les concepteurs d'usine de l'équipe en nommant le fournisseur, les comptes limités et l'échéance prévue.

Origine BRD : —

- AC-278 (erreur) — une exécution reste 60 min « en attente » d'un compte
- AC-425 (nominal) — un compte redevient éligible
- AC-279 (erreur) — un compte d'IA du fournisseur requis redevient éligible

### FR-187 — Must

L'usine doit imputer à chaque budget d'IA applicable (étape, exécution, projet, équipe) la consommation de toutes les requêtes concernées, quels que soient le compte d'IA utilisé et les attentes ou relances intervenues.

Origine BRD : —

- AC-280 (erreur) — l'étape suivante, attribuée au compte B, porte la consommation de l'exécution à 

### FR-188 — Must

Skwad doit afficher aux membres de l'équipe et à l'opérateur plateforme, pour chaque fournisseur déclaré, ses comptes d'IA avec, pour chacun, son type, sa consommation sur chaque fenêtre de quota en cours, ses étapes agent en cours et son état (disponible, plafond atteint, quota épuisé, limité jusqu'à une échéance).

Origine BRD : —

- AC-281 (nominal) — un membre de l'équipe consulte la configuration du fournisseur

### FR-189 — Must

L'usine doit consigner dans la chronologie de l'exécution, pour chaque étape agent, l'environnement d'exécution d'agents, le fournisseur, le niveau, le modèle et le compte d'IA utilisés.

Origine BRD : —

- AC-282 (nominal) — une exécution se termine

### FR-190 — Must

Skwad doit publier avec chaque version, pour chaque environnement d'exécution d'agents pris en charge, la documentation des obligations transférées à l'organisation adoptante : comptes et abonnements requis, déclaration des quotas et points des conditions d'utilisation à vérifier avant l'attestation (FR-178), en particulier pour l'usage automatisé et l'usage conjoint de plusieurs comptes.

Origine BRD : —

- AC-283 (nominal) — l'opérateur plateforme consulte sa documentation

### FR-191 — Must

Lorsque le concepteur d'usine demande le test d'un modèle déclaré, Skwad doit exécuter avec ce modèle une étape agent de test dans un environnement isolé et afficher son résultat ou le motif d'échec rapporté par le fournisseur ou le point d'accès.

Origine BRD : —

- AC-284 (erreur) — le concepteur d'usine demande le test de ce modèle

### FR-283 — Must

Si un compte d'IA éligible du fournisseur requis devient disponible pour une exécution suspendue pour budget atteint, coût non mesurable ou secret manquant, alors l'usine doit la laisser « suspendue » jusqu'à une demande de reprise (FR-049).

Origine BRD : —

- AC-429 (erreur) — un compte d'IA éligible du fournisseur requis devient disponible

### FR-284 — Must

L'usine doit appliquer aux exécutions d'un projet le délai maximal d'attente d'un compte d'IA fixé dans la définition de l'usine du projet ou, si la définition n'en fixe aucun, un délai de 60 min.

Origine BRD : —

- AC-430 (erreur) — une exécution reste 60 min « en attente » d'un compte d'IA
- AC-431 (erreur) — une exécution reste « en attente » d'un compte d'IA

### FR-192 — Must

Skwad doit afficher, sur la page de chaque exécution, une chronologie horodatée de ses étapes, des décisions humaines qui la concernent et de ses événements, indiquant pour chaque étape son statut, sa durée, l'agent, le modèle et le coût.

Origine BRD : —

- AC-285 (nominal) — une étape se termine
- AC-286 (nominal) — un observateur de l'équipe consulte sa chronologie

### FR-193 — Must

Lorsqu'un événement d'une exécution se produit, Skwad doit l'ajouter à la chronologie affichée à chaque utilisateur qui la consulte, sans action de sa part, et le diffuser par le flux d'événements de l'API publique.

Origine BRD : —

- AC-287 (nominal) — une étape agent de cette exécution se termine

### FR-194 — Must

Skwad doit afficher, sur la page de chaque exécution, chaque budget d'IA applicable (étape en cours, exécution, projet, période de l'équipe) avec son montant, sa consommation et le montant restant.

Origine BRD : —

- AC-288 (nominal) — un membre de l'équipe ouvre la page de l'exécution

### FR-195 — Must

Skwad doit enregistrer pour chaque étape un journal contenant, pour une étape agent, les instructions transmises, les messages de l'agent et du modèle, les appels d'outils et leurs résultats, et, pour toute étape, les commandes exécutées avec leurs sorties, et le rendre consultable depuis la chronologie.

Origine BRD : —

- AC-289 (nominal) — un membre de l'équipe ouvre leurs journaux depuis la chronologie
- AC-290 (nominal) — un concepteur d'usine ouvre son journal

### FR-196 — Must

Skwad doit remplacer toute valeur d'un secret qu'il administre par un masque portant le nom du secret avant d'enregistrer ou de diffuser un journal, une entrée de chronologie, un message publié ou un événement de l'API.

Origine BRD : —

- AC-291 (nominal) — un utilisateur habilité consulte le journal de l'étape
- AC-292 (erreur) — l'événement correspondant est enregistré, diffusé par l'API puis affiché dans la

### FR-197 — Must

Skwad doit conserver les journaux d'étape d'une exécution au moins jusqu'à l'échéance de la durée de conservation des journaux détaillés, comptée à partir de la fin de l'exécution.

Origine BRD : —

- AC-293 (nominal) — un utilisateur habilité consulte le journal de l'une de ses étapes

### FR-198 — Must

Skwad doit calculer et afficher le coût d'IA de chaque étape agent et ses totaux par modèle, par exécution et par livraison.

Origine BRD : —

- AC-294 (nominal) — le porteur consulte la livraison
- AC-295 (nominal) — un membre de l'équipe consulte l'exécution

### FR-199 — Must

Skwad doit qualifier chaque coût affiché de « mesuré » lorsqu'il est rapporté par l'environnement d'exécution d'agents, d'« estimé » lorsqu'il est calculé par Skwad (FR-200) et de « non mesuré » lorsqu'il n'est ni rapporté ni estimable, sans jamais afficher ni compter un coût non mesuré comme nul.

Origine BRD : —

- AC-296 (nominal) — un utilisateur consulte cette étape
- AC-297 (nominal) — un membre de l'équipe consulte l'exécution

### FR-200 — Must

Lorsque l'environnement d'exécution d'agents rapporte les volumes consommés par une requête sans en rapporter le coût, l'usine doit estimer ce coût à partir de ces volumes et du barème de prix applicable au modèle (FR-201).

Origine BRD : —

- AC-298 (nominal) — l'étape se termine
- AC-299 (nominal) — l'environnement rapporte à la fin de l'étape un coût de 1,00 USD

### FR-201 — Must

Skwad doit permettre de déclarer dans la définition de l'usine, au niveau de l'équipe ou d'un projet, un barème de prix pour chaque modèle déclaré (FR-174).

Origine BRD : —

- AC-300 (nominal) — une étape de P consomme un million de tokens d'entrée sans coût rapporté
- AC-301 (erreur) — Skwad valide la définition

### FR-202 — Must

Si une définition affecte une étape agent d'un processus actif à un modèle sans barème de prix alors que l'environnement de cette étape ne rapporte pas le coût des requêtes de ce fournisseur, alors Skwad doit refuser d'activer la définition en nommant l'étape et le modèle.

Origine BRD : —

- AC-302 (erreur) — Skwad valide la définition

### FR-203 — Must

Skwad doit permettre à l'opérateur plateforme de fixer, depuis l'interface web ou l'API, le budget d'IA d'une équipe pour chaque période budgétaire, et d'afficher dans les paramètres de l'équipe ce budget et la consommation de la période en cours.

Origine BRD : —

- AC-303 (nominal) — il fixe un budget mensuel pour une équipe
- AC-304 (erreur) — une étape agent émet sa première requête le 1er novembre dans le fuseau horaire 

### FR-204 — Must

Skwad doit permettre de déclarer dans la définition de l'usine un budget d'IA par projet et par période budgétaire, et d'afficher dans les paramètres du projet ce budget et la consommation de la période en cours.

Origine BRD : —

- AC-305 (nominal) — il fixe un budget de 500 unités monétaires pour un projet

### FR-205 — Must

Skwad doit permettre de déclarer dans la définition de l'usine, au niveau de l'équipe ou d'un projet, le budget d'IA de chaque exécution, et l'appliquer à chaque exécution du projet.

Origine BRD : —

- AC-306 (nominal) — une nouvelle exécution de ce projet démarre

### FR-206 — Must

Si aucun budget par exécution ne s'applique à un projet doté d'un processus actif, alors Skwad doit refuser d'activer la définition en nommant le projet.

Origine BRD : —

- AC-307 (erreur) — Skwad valide la définition

### FR-207 — Must

L'usine doit contrôler les budgets d'étape, d'exécution et de projet et estimer les coûts d'après la version active de la définition de l'usine au moment de chaque contrôle, y compris pour une exécution démarrée ou reprise avec une version antérieure.

Origine BRD : —

- AC-308 (nominal) — un changement approuvé porte le budget par exécution du projet à 30 USD puis qu'
- AC-320 (nominal) — un changement approuvé déclare ce barème puis qu'un opérateur plateforme demande

### FR-208 — Must

Pendant qu'une étape agent est en cours, l'usine doit ajouter, après chaque requête, son coût mesuré ou, à défaut, son coût estimé à la consommation de chaque budget applicable (étape, exécution, projet, période de l'équipe).

Origine BRD : —

- AC-309 (erreur) — l'étape agent suivante doit démarrer
- AC-310 (nominal) — l'étape émet une requête estimée à 0,30 USD

### FR-209 — Must

Lorsqu'une exécution s'apprête à émettre une requête vers un modèle ou à démarrer une étape agent alors qu'un budget applicable est atteint, l'usine doit la passer au statut « suspendue » avec le motif « budget atteint » sans émettre la requête.

Origine BRD : —

- AC-311 (erreur) — l'usine s'apprête à émettre une nouvelle requête vers un modèle
- AC-312 (erreur) — B s'apprête à émettre sa requête suivante

### FR-210 — Must

Si la requête en cours au moment où un budget est atteint porte la consommation au-delà de ce budget, alors Skwad doit afficher le montant du dépassement sur la page de l'exécution et dans les paramètres du budget concerné.

Origine BRD : —

- AC-313 (erreur) — une requête déjà émise porte sa consommation à 5,20 USD

### FR-211 — Must

Lorsque l'usine suspend une exécution pour budget atteint, Skwad doit notifier le porteur d'intention sur le canal d'origine ainsi que les opérateurs plateforme et les concepteurs d'usine de l'équipe, en désignant l'exécution, le budget atteint, sa consommation et les moyens de reprise.

Origine BRD : —

- AC-314 (nominal) — l'usine la suspend
- AC-315 (nominal) — l'usine enregistre la suspension

### FR-212 — Must

Si le coût d'une étape agent ne peut être ni mesuré ni estimé au moment de la démarrer, alors l'usine doit ne pas démarrer l'étape, n'émettre aucune requête et passer l'exécution au statut « suspendue » avec le motif « coût non mesurable ».

Origine BRD : —

- AC-316 (erreur) — l'usine atteint cette étape

### FR-213 — Must

Si une requête d'une étape agent en cours n'est suivie ni de son coût ni de ses volumes, alors l'usine doit interrompre l'étape avant toute nouvelle requête et passer l'exécution au statut « suspendue » avec le motif « coût non mesurable ».

Origine BRD : —

- AC-317 (erreur) — une requête se termine sans aucun report

### FR-214 — Must

Lorsque l'usine suspend une exécution pour coût non mesurable, Skwad doit notifier le porteur d'intention sur le canal d'origine et les concepteurs d'usine de l'équipe, avec le motif « coût non mesurable », l'étape et le modèle en cause.

Origine BRD : —

- AC-318 (nominal) — l'usine suspend l'exécution

### FR-215 — Must

Si la reprise d'une exécution suspendue pour budget atteint ou pour coût non mesurable est demandée (FR-049) alors qu'un budget applicable est toujours atteint ou que le coût de l'étape à reprendre reste non mesurable, alors Skwad doit refuser la reprise en nommant le budget ou le modèle en cause.

Origine BRD : —

- AC-319 (erreur) — un concepteur d'usine demande sa reprise sans que ce budget ait été relevé

### FR-216 — Must

Lorsque Skwad notifie un opérateur plateforme ou un concepteur d'usine, il doit ajouter la notification à la liste des notifications de l'utilisateur dans l'interface web et l'API, et la lui envoyer par message direct Slack s'il a associé un compte Slack (FR-160).

Origine BRD : —

- AC-321 (nominal) — une exécution de son équipe est suspendue pour budget atteint

### FR-285 — Must

Lorsque l'usine suspend une exécution pour budget atteint, Skwad doit afficher sur la page de l'exécution le motif « budget atteint » en nommant le niveau, le montant et la consommation du budget atteint.

Origine BRD : —

- AC-432 (nominal) — l'usine suspend une exécution parce que la consommation mensuelle du projet atte

### FR-286 — Must

Si un budget applicable est atteint pendant qu'une exécution exécute une commande déterministe ou attend une décision humaine, alors l'usine doit laisser la commande se terminer ou la décision s'enregistrer et ne suspendre l'exécution qu'au démarrage de sa prochaine étape agent.

Origine BRD : —

- AC-433 (erreur) — une autre exécution porte la consommation de leur projet au budget du projet
- AC-434 (erreur) — le porteur enregistre son acceptation

### FR-287 — Must

Lorsqu'une exécution démarre alors que le budget de son projet ou de son équipe est atteint, l'usine doit la démarrer sans la retenir en file, puis la passer au statut « suspendue » avec le motif « budget atteint » au démarrage de sa première étape agent, sans émettre de requête.

Origine BRD : —

- AC-435 (erreur) — une nouvelle exécution du projet démarre

### FR-294 — Must

L'usine doit soumettre chaque étape agent de clarification ou de dérivation d'une intention, antérieure à toute exécution (FR-046), au budget d'étape (FR-085) et aux budgets du projet et de l'équipe (FR-203, FR-204), et imputer son coût à l'intention.

Origine BRD : —

- AC-443 (erreur) — une intention de ce projet atteint une étape de dérivation de la spécification

### FR-063 — Must

L'usine doit exécuter sur chaque livraison candidate tous les quality gates obligatoires du profil de qualité de chaque écosystème présent dans le changement (.NET, TypeScript), ainsi que les gates ajoutés par la définition de l'usine.

Origine BRD : —

- AC-084 (nominal) — l'usine exécute les quality gates
- AC-085 (nominal) — l'usine exécute les quality gates

### FR-064 — Must

L'usine doit classer chaque échec de gate comme introduit par le changement, hérité ou dû à l'environnement, en comparant le résultat avec celui du même gate sur la révision d'origine, et consigner ce classement dans le dossier de preuves.

Origine BRD : —

- AC-086 (erreur) — ce test échoue aussi sur la livraison candidate
- AC-087 (erreur) — l'usine classe l'échec
- AC-088 (erreur) — l'usine analyse la livraison candidate

### FR-065 — Must

Lorsqu'un échec de gate est classé dû à l'environnement, l'usine doit exécuter de nouveau ce gate, sans consommer de boucle de correction et dans la limite des nouvelles tentatives de NFR-015, puis déclarer le résultat non vérifiable si l'échec persiste.

Origine BRD : —

- AC-089 (nominal) — l'usine traite cet échec
- AC-090 (erreur) — l'usine statue

### FR-066 — Must

L'usine doit exécuter les scénarios de validation contre la livraison candidate au moyen d'étapes agent ou de commandes n'ayant pas participé à sa production, et identifier ces exécutants dans le dossier de preuves.

Origine BRD : —

- AC-091 (erreur) — l'usine exécute ses scénarios de validation
- AC-092 (erreur) — un agent producteur tente de lire un scénario de validation de l'intention

### FR-067 — Must

Lorsqu'un gate, un scénario ou la revue échoue, l'usine doit renvoyer la livraison candidate en correction en transmettant à l'étape productrice les constats, et pour un scénario le critère d'acceptation concerné avec le comportement attendu et le comportement observé, sans le contenu du scénario.

Origine BRD : —

- AC-093 (erreur) — l'usine termine l'évaluation
- AC-096 (nominal) — la livraison est renvoyée en correction

### FR-068 — Must

Si un échec bloquant persiste à l'issue de la dernière boucle de correction autorisée, alors l'usine doit déclarer l'exécution en échec avec la liste des constats ouverts, sans marquer de demande de fusion comme prête.

Origine BRD : —

- AC-094 (erreur) — l'usine termine cette boucle
- AC-095 (erreur) — l'usine termine cette boucle

### FR-069 — Must

L'usine doit soumettre chaque livraison candidate de code à une revue par des agents distincts de ceux qui l'ont produite, couvrant au minimum l'intégrité des tests, les frontières d'architecture et la lisibilité métier, et bloquer la livraison tant qu'un constat de sévérité moyenne ou supérieure reste ouvert.

Origine BRD : —

- AC-097 (erreur) — l'usine statue sur la livraison
- AC-098 (nominal) — la revue se termine

### FR-070 — Must

Si une livraison candidate supprime, désactive ou affaiblit un test existant alors que la spécification ne le demande pas explicitement, alors l'usine doit la rejeter en désignant le test concerné.

Origine BRD : —

- AC-099 (erreur) — une livraison candidate supprime une assertion d'un test existant
- AC-100 (erreur) — la livraison candidate supprime les tests de l'export PDF

### FR-071 — Must

Si une livraison candidate modifie un fichier hors du périmètre d'écriture du projet, alors l'usine doit la rejeter en désignant le fichier, le périmètre excluant toujours les définitions de pipeline, les fichiers de secrets et les scénarios de validation, plus les exclusions déclarées dans la définition de l'usine.

Origine BRD : —

- AC-101 (erreur) — une livraison candidate modifie une définition de pipeline sans critère de la sp

### FR-072 — Must

L'usine doit produire pour chaque livraison candidate un dossier de preuves reliant chaque critère d'acceptation à ses scénarios, aux tests exécutés, aux résultats des gates, à la révision Git et à un verdict conforme, non conforme ou non vérifiable.

Origine BRD : —

- AC-102 (nominal) — le porteur ouvre son dossier de preuves

### FR-073 — Must

Si une pièce attendue du dossier de preuves manque, alors l'usine doit déclarer la livraison non vérifiable et ne pas la proposer à la validation humaine.

Origine BRD : —

- AC-103 (erreur) — l'usine contrôle la complétude du dossier

### FR-074 — Must

Lorsqu'une étape productrice propose une décision d'architecture significative (glossaire du BRD), l'usine doit la faire ratifier ou refuser par un agent relecteur distinct de l'agent producteur, sans ratification humaine.

Origine BRD : —

- AC-104 (erreur) — l'usine soumet cette décision à la ratification

### FR-075 — Must

L'usine doit consigner dans le dossier de preuves chaque décision d'architecture significative ratifiée, avec son contexte, ses alternatives, ses conséquences et l'identité de l'agent ratificateur.

Origine BRD : —

- AC-105 (nominal) — le porteur ouvre le dossier de preuves de la livraison

### FR-076 — Must

Lorsqu'une vulnérabilité héritée de score CVSS supérieur ou égal à 7,0 est détectée sur une livraison candidate, l'usine doit créer dans le même projet une intention de correction, une seule fois par vulnérabilité tant que cette intention est active.

Origine BRD : —

- AC-106 (nominal) — l'usine traite la seconde détection

### FR-077 — Must

L'usine doit désigner comme porteur de chaque intention de correction créée automatiquement le concepteur d'usine désigné pour le projet dans la définition de l'usine, ou à défaut les concepteurs d'usine de l'équipe.

Origine BRD : —

- AC-107 (nominal) — une intention de correction est créée automatiquement

### FR-078 — Must

L'usine doit relier chaque intention de correction créée automatiquement à la livraison sur laquelle la vulnérabilité a été détectée.

Origine BRD : —

- AC-108 (nominal) — un membre de l'équipe la consulte

### FR-079 — Must

L'usine doit exécuter les agents de revue, de validation et de ratification sans droit d'écriture sur la livraison candidate qu'ils jugent.

Origine BRD : —

- AC-109 (erreur) — il tente d'écrire dans la livraison candidate qu'il juge

### FR-080 — Must

Si la révision de la livraison candidate diffère entre le début et la fin d'un jugement, alors l'usine doit invalider le verdict, consigner la modification au journal d'audit et reprendre le jugement sur la révision courante.

Origine BRD : —

- AC-110 (nominal) — la revue se termine
- AC-111 (nominal) — la modification est constatée

### FR-087 — Must

Lorsque l'usine pousse le premier commit d'une exécution de code, l'usine doit le pousser sur une branche dédiée à l'intention dans le dépôt de l'équipe et ouvrir une demande de fusion en brouillon de cette branche vers la branche cible du projet.

Origine BRD : —

- AC-124 (nominal) — l'usine pousse son premier commit
- AC-125 (nominal) — une étape agent produit de nouveaux commits

### FR-088 — Must

L'usine doit maintenir dans la description de la demande de fusion le lien de la page de l'intention et, dès qu'il existe, le lien du dossier de preuves de la révision courante.

Origine BRD : —

- AC-126 (erreur) — un membre de l'équipe consulte sa description

### FR-089 — Must

Lorsqu'une livraison remplit toutes les conditions de l'état « livraison prête à valider » (FR-093), l'usine doit passer sa demande de fusion de l'état brouillon à l'état prête.

Origine BRD : —

- AC-127 (nominal) — l'usine la livre
- AC-128 (nominal) — l'usine la déclare en échec

### FR-090 — Must

Lorsque l'usine pousse une nouvelle révision sur une demande de fusion prête, l'usine doit repasser cette demande en brouillon jusqu'à ce que la nouvelle révision soit prête à valider.

Origine BRD : —

- AC-129 (nominal) — l'usine y pousse une nouvelle révision

### FR-091 — Must

Lorsqu'une exécution passe au statut définitif « arrêtée », l'usine doit fermer sa demande de fusion sans la fusionner, en y publiant le motif de l'arrêt.

Origine BRD : —

- AC-130 (nominal) — un utilisateur habilité arrête l'exécution avec un motif

### FR-092 — Must

Lorsqu'une exécution est déclarée en échec, l'usine doit laisser sa demande de fusion ouverte en brouillon et y publier le motif de l'échec avec le lien de la page de l'intention.

Origine BRD : —

- AC-131 (erreur) — un membre de l'équipe consulte sa demande de fusion

### FR-093 — Must

L'usine doit passer une intention à l'état « livraison prête à valider » seulement lorsque le verdict de la validation automatisée de la révision livrée est conforme avec un dossier de preuves complet (FR-072, FR-073), que les vérifications d'intégration continue de l'équipe sont conclues sans échec bloquant (FR-102), que tous les scénarios de validation ont réussi sur la démonstration de cette révision (FR-099), et que la branche cible n'a pas évolué depuis cette validation.

Origine BRD : —

- AC-132 (nominal) — la dernière de ces conditions est remplie
- AC-133 (nominal) — les vérifications de l'équipe se concluent sans échec

### FR-094 — Must

Lorsque la validation automatisée d'une livraison de code rend un verdict conforme, l'usine doit déployer la révision livrée dans un environnement de démonstration dédié à cette livraison et identifié par cette révision.

Origine BRD : —

- AC-134 (nominal) — l'usine déploie l'environnement de démonstration
- AC-135 (nominal) — un membre de l'équipe consulte la page de l'intention

### FR-095 — Must

L'usine doit provisionner l'environnement de démonstration d'une livraison sur l'infrastructure de démonstration déclarée pour le projet dans la définition de l'usine et, à défaut, dans un conteneur de l'hôte Skwad.

Origine BRD : —

- AC-136 (nominal) — l'usine déploie l'environnement de démonstration d'une livraison
- AC-137 (nominal) — l'usine déploie l'environnement de démonstration d'une livraison

### FR-096 — Must

Skwad doit permettre au concepteur d'usine de déclarer, par projet dans la définition de l'usine, la manière de construire et de démarrer la démonstration et, le cas échéant, l'infrastructure de démonstration de l'équipe.

Origine BRD : —

- AC-138 (nominal) — la définition est validée

### FR-097 — Must

Skwad doit réserver l'accès à une démonstration provisionnée sur l'hôte Skwad au porteur de l'intention, à ses délégués désignés (EP-017) et aux membres habilités du projet, authentifiés par Skwad.

Origine BRD : —

- AC-139 (erreur) — un utilisateur non authentifié ou n'appartenant pas au projet la demande
- AC-140 (nominal) — le porteur de l'intention authentifié par Skwad suit le lien publié sur le canal

### FR-098 — Must

Là où la démonstration est provisionnée sur l'infrastructure déclarée par l'équipe, l'usine doit en publier l'accès sous la forme d'un lien nominatif, qui n'ouvre la démonstration qu'au porteur, à ses délégués désignés et aux membres habilités du projet authentifiés, révoqué à la destruction de la démonstration.

Origine BRD : —

- AC-141 (erreur) — quelqu'un utilise le lien publié pour cette démonstration

### FR-099 — Must

L'usine doit rejouer les scénarios de validation sur l'environnement de démonstration d'une livraison de code et ne la proposer à la validation humaine que si tous ces scénarios y réussissent.

Origine BRD : —

- AC-142 (nominal) — l'usine y rejoue les scénarios de validation
- AC-143 (erreur) — l'usine enregistre ce résultat

### FR-100 — Must

L'usine doit détruire l'environnement de démonstration d'une livraison et révoquer ses liens dès que la décision du porteur est enregistrée (EP-017), qu'une démonstration d'une révision plus récente de la même livraison la remplace, que l'exécution est arrêtée, ou au plus tard 7 jours après sa mise à disposition.

Origine BRD : —

- AC-144 (erreur) — la décision du porteur sur la livraison est enregistrée
- AC-145 (nominal) — l'échéance est atteinte
- AC-146 (nominal) — la démonstration d'une révision plus récente de la même livraison devient dispon

### FR-101 — Must

L'usine doit appliquer un plafond de démonstrations actives sur l'hôte Skwad, fixé par l'opérateur plateforme, au-delà duquel tout nouveau déploiement est placé en file avec l'attente affichée dans la chronologie.

Origine BRD : —

- AC-147 (nominal) — une nouvelle démonstration doit être déployée

### FR-102 — Must

L'usine doit attendre la conclusion des vérifications d'intégration continue exécutées par l'équipe sur la révision livrée de la demande de fusion avant de proposer la livraison à la validation humaine, en affichant l'attente dans la chronologie.

Origine BRD : —

- AC-148 (erreur) — l'usine s'apprête à solliciter la validation humaine

### FR-103 — Must

Si aucune vérification d'intégration continue de l'équipe ne porte sur la révision livrée, alors l'usine doit lever l'attente de FR-102 et signaler cette absence dans le dossier de preuves.

Origine BRD : —

- AC-149 (nominal) — l'usine s'apprête à solliciter la validation

### FR-104 — Must

Si des vérifications d'intégration continue de l'équipe sont encore en cours au terme du délai d'attente du projet, alors l'usine doit signaler au concepteur d'usine la livraison concernée, sans la proposer à la validation humaine.

Origine BRD : —

- AC-150 (nominal) — ce délai expire
- AC-151 (erreur) — des vérifications de l'équipe sont en cours depuis 45 min
- AC-152 (nominal) — ce délai est dépassé
- AC-153 (erreur) — les vérifications de l'équipe sont toujours en cours

### FR-105 — Must

L'usine doit classer chaque échec d'une vérification d'intégration continue de l'équipe comme introduit, hérité ou dû à l'environnement selon FR-064, en le comparant au résultat de la même vérification sur la révision d'origine lorsque l'équipe l'expose, et à défaut le classer introduit.

Origine BRD : —

- AC-154 (nominal) — l'usine classe l'échec
- AC-155 (nominal) — l'usine classe cet échec
- AC-156 (erreur) — l'usine classe l'échec

### FR-106 — Must

Lorsqu'un échec d'une vérification de l'équipe est classé dû à l'environnement, l'usine doit demander à la forge de réexécuter cette vérification, sans consommer de boucle de correction et dans la limite des nouvelles tentatives de NFR-015, puis déclarer le résultat non vérifiable si l'échec persiste.

Origine BRD : —

- AC-157 (erreur) — la dernière tentative se termine

### FR-107 — Must

Skwad doit permettre au concepteur d'usine de choisir, par projet dans la définition de l'usine, le mode de fusion des livraisons acceptées : fusion par l'usine, appliquée par défaut, ou fusion par l'équipe.

Origine BRD : —

- AC-158 (nominal) — le porteur accepte cette livraison
- AC-159 (nominal) — le porteur accepte une livraison dont la révision et la branche cible sont incha

### FR-108 — Must

Là où le projet est en mode fusion par l'usine, l'usine doit fusionner selon la méthode de fusion déclarée pour le projet, de sorte que l'arborescence intégrée à la branche cible soit identique à celle de la révision acceptée.

Origine BRD : —

- AC-160 (nominal) — l'usine fusionne la demande de fusion

### FR-109 — Must

Là où le projet est en mode fusion par l'usine, lorsque l'acceptation du porteur est enregistrée (EP-017), l'usine doit fusionner la demande de fusion de la livraison dans la branche cible, sous réserve des contrôles de FR-110.

Origine BRD : —

- AC-161 (nominal) — le porteur l'accepte

### FR-110 — Must

Avant de fusionner une livraison acceptée, l'usine doit vérifier que la révision de la demande de fusion est celle qu'a acceptée le porteur et que la branche cible n'a pas évolué depuis la validation automatisée de cette révision.

Origine BRD : —

- AC-162 (nominal) — l'usine s'apprête à fusionner
- AC-163 (nominal) — l'usine s'apprête à fusionner

### FR-111 — Must

Lorsque la branche cible a évolué depuis la validation automatisée d'une livraison prête à valider ou acceptée, l'usine doit intégrer cette évolution à la branche dédiée sans intervention humaine sur le code, en résolvant les conflits éventuels par une étape agent.

Origine BRD : —

- AC-164 (nominal) — l'usine traite l'évolution de la branche cible
- AC-165 (erreur) — la borne est atteinte

### FR-112 — Must

L'usine doit soumettre toute révision produite par FR-111 au cycle complet de vérification (quality gates, revue, intégration continue de l'équipe, démonstration et scénarios rejoués) avant toute nouvelle proposition à la validation humaine.

Origine BRD : —

- AC-166 (nominal) — l'usine la vérifie

### FR-113 — Must

Lorsque la révision fusionnable d'une livraison diffère de la révision acceptée par le porteur, ou que sa branche cible diffère de son état lors de la validation automatisée, l'usine doit marquer l'acceptation invalidée, l'inscrire au journal d'audit et faire solliciter une nouvelle décision sur la révision courante (EP-017).

Origine BRD : —

- AC-167 (nominal) — la révision mise à jour est prête à valider

### FR-114 — Must

Si la forge refuse la fusion d'une livraison acceptée, alors l'usine doit laisser la livraison à l'état « acceptée », publier le motif du refus sur la page de l'intention et le signaler au concepteur d'usine.

Origine BRD : —

- AC-168 (erreur) — l'usine reçoit ce refus

### FR-115 — Must

Là où le projet est en mode fusion par l'équipe, l'usine doit publier sur la demande de fusion un statut de validation humaine en échec tant qu'aucune acceptation du porteur n'est enregistrée pour la révision courante, puis en succès dès qu'elle l'est.

Origine BRD : —

- AC-169 (erreur) — aucune acceptation du porteur n'est enregistrée
- AC-170 (nominal) — le porteur accepte la livraison

### FR-116 — Must

Là où le projet est en mode fusion par l'équipe, lorsqu'une révision différente de la révision acceptée est poussée sur la demande de fusion, l'usine doit repasser en échec le statut de validation humaine.

Origine BRD : —

- AC-171 (erreur) — une nouvelle révision est poussée sur cette demande de fusion

### FR-117 — Must

Là où le projet est en mode fusion par l'équipe, l'usine doit maintenir ou repasser en échec le statut de validation humaine d'une livraison dès que la branche cible diffère de son état lors de la validation automatisée de la révision livrée, y compris au moment de l'enregistrement de l'acceptation.

Origine BRD : —

- AC-172 (erreur) — un autre changement est intégré à la branche cible avant la fusion de cette livr
- AC-173 (erreur) — le porteur approuve la demande de fusion

### FR-118 — Must

Là où le projet est en mode fusion par l'équipe, lorsqu'une demande de fusion est fusionnée avant l'enregistrement de l'acceptation du porteur, Skwad doit inscrire au journal d'audit une entrée « fusion sans acceptation » indiquant l'auteur et l'horodatage de la fusion.

Origine BRD : —

- AC-174 (nominal) — un membre de l'équipe fusionne la demande de fusion avant l'enregistrement de l'

### FR-119 — Must

Là où le projet est en mode fusion par l'équipe, Skwad doit signaler au concepteur d'usine, à l'activation de la définition et avant chaque passage d'une demande à l'état prête, que la protection de la branche cible n'exige pas le statut de validation humaine.

Origine BRD : —

- AC-175 (nominal) — la définition de l'usine est activée

### FR-120 — Must

Là où le projet est en mode fusion par l'équipe, lorsque l'équipe fusionne la demande de fusion d'une livraison acceptée, l'usine doit consigner dans l'historique de l'intention la fusion, son auteur et la révision fusionnée.

Origine BRD : —

- AC-176 (nominal) — un membre de l'équipe fusionne sa demande de fusion

### FR-282 — Must

Lorsque la démonstration d'une livraison dont la demande de validation reste ouverte est détruite à l'échéance de 7 jours, Skwad doit le signaler dans les relances suivantes et permettre au porteur ou à un délégué désigné de redéployer la démonstration de la même révision depuis la page de la livraison.

Origine BRD : —

- AC-427 (nominal) — la relance suivante est publiée
- AC-428 (nominal) — le porteur demande son redéploiement depuis la page de la livraison

### FR-267 — Must

Lorsque l'opérateur plateforme crée ou modifie un projet, Skwad doit exiger qu'il indique explicitement si le projet relève d'un domaine réglementé et, le cas échéant, lui permettre de saisir un libellé libre du domaine.

Origine BRD : —

- AC-399 (erreur) — il valide le formulaire
- AC-400 (nominal) — l'opérateur plateforme retire la déclaration

### FR-268 — Must

Pendant qu'un projet est déclaré comme relevant d'un domaine réglementé, Skwad doit afficher sur la page de chaque intention de ce projet un avertissement indiquant que la qualification réglementaire incombe à l'organisation adoptante.

Origine BRD : —

- AC-401 (nominal) — le porteur ouvre la page d'une intention de ce projet
- AC-402 (erreur) — le porteur ouvre la page d'une intention puis celle d'une livraison de ce projet

### FR-269 — Must

Pendant qu'un projet est déclaré comme relevant d'un domaine réglementé, Skwad doit afficher sur la page de chaque livraison de ce projet un avertissement indiquant que la qualification réglementaire incombe à l'organisation adoptante.

Origine BRD : —

- AC-403 (nominal) — le porteur ouvre une livraison de ce projet

### FR-270 — Must

Lorsque l'usine produit le dossier de preuves d'une livraison d'un projet déclaré comme relevant d'un domaine réglementé, l'usine doit y inscrire l'avertissement, le libellé du domaine et la date de la déclaration en vigueur.

Origine BRD : —

- AC-404 (nominal) — un membre de l'équipe télécharge l'archive de son dossier de preuves

### FR-271 — Must

Pendant qu'un projet est déclaré comme relevant d'un domaine réglementé, l'usine doit maintenir l'avertissement dans la description de la demande de fusion de chaque livraison de ce projet.

Origine BRD : —

- AC-405 (nominal) — l'usine ouvre la demande de fusion en brouillon d'une livraison de ce projet

### FR-272 — Must

Skwad doit maintenir le signal d'adoption désactivé à l'installation et après toute mise à jour d'une instance où il était désactivé.

Origine BRD : —

- AC-406 (erreur) — aucun opérateur n'a activé le signal d'adoption
- AC-407 (erreur) — l'opérateur plateforme la met à jour vers une nouvelle version puis qu'un mois c

### FR-273 — Must

Skwad doit n'activer le signal d'adoption que sur une confirmation explicite de l'opérateur plateforme donnée depuis l'aperçu du signal, et refuser toute autre demande d'activation.

Origine BRD : —

- AC-408 (erreur) — il demande l'activation du signal d'adoption par l'API
- AC-409 (erreur) — il confirme l'activation

### FR-274 — Must

Lorsque l'opérateur plateforme ouvre l'aperçu du signal d'adoption, Skwad doit afficher le contenu exact du prochain signal, sa destination et sa fréquence, sans rien transmettre hors de l'instance.

Origine BRD : —

- AC-410 (nominal) — il ouvre l'aperçu
- AC-411 (nominal) — l'opérateur plateforme ouvre l'aperçu

### FR-275 — Must

Lorsque l'opérateur plateforme désactive le signal d'adoption, Skwad doit cesser immédiatement toute transmission, y compris les nouvelles tentatives en attente.

Origine BRD : —

- AC-412 (erreur) — l'opérateur plateforme désactive le signal d'adoption

### FR-276 — Must

Lorsqu'un mois calendaire se termine pendant que le signal d'adoption est activé, Skwad doit transmettre un signal ne contenant qu'un identifiant anonyme d'instance, la version de Skwad et le nombre d'intentions validées dans le mois écoulé.

Origine BRD : —

- AC-413 (nominal) — un mois calendaire se termine
- AC-414 (nominal) — le mois de mars se termine

### FR-277 — Must

Skwad doit générer l'identifiant anonyme d'instance de façon aléatoire, sans le dériver d'aucune donnée de l'instance ni de son organisation.

Origine BRD : —

- AC-415 (erreur) — leurs opérateurs ouvrent l'aperçu
- AC-416 (nominal) — l'opérateur plateforme régénère l'identifiant anonyme

### FR-278 — Must

Skwad doit compter comme intentions validées dans le mois les intentions distinctes de l'instance ayant reçu, pendant ce mois, une décision d'acceptation encore valide à la fin du mois.

Origine BRD : —

- AC-417 (nominal) — le signal de mars est calculé

### FR-279 — Must

Si le service de réception est injoignable ou refuse le signal, alors Skwad doit retenter la transmission au plus pendant 7 jours puis abandonner le signal du mois, sans effet sur le fonctionnement de l'instance.

Origine BRD : —

- AC-418 (erreur) — les exécutions se poursuivent et que la fin d'avril arrive

### FR-280 — Must

Skwad doit permettre à l'opérateur plateforme de consulter l'historique des signaux d'adoption, avec pour chacun sa date, son contenu exact et le résultat de sa transmission.

Origine BRD : —

- AC-419 (nominal) — l'opérateur plateforme consulte l'historique des signaux
- AC-420 (erreur) — il demande l'historique des signaux d'adoption

### FR-293 — Must

Pendant que Skwad retente la transmission d'un signal d'adoption refusé ou non reçu, Skwad doit espacer ses tentatives d'intervalles strictement croissants.

Origine BRD : —

- AC-442 (erreur) — Skwad retente la transmission du signal du mois

### FR-121 — Must

Lorsqu'une intention passe à l'état « livraison prête à valider », Skwad doit ouvrir une demande de validation portant sur la révision Git présentée et afficher l'identifiant de cette révision dans le message du canal d'origine (FR-007) et sur la page de la livraison.

Origine BRD : —

- AC-177 (nominal) — l'intention passe à l'état « livraison prête à valider »

### FR-122 — Must

Lorsqu'une demande de validation est ouverte pour une intention issue de Slack, Skwad doit joindre au message « livraison prête à valider » publié dans le fil d'origine un bouton « Accepter » et un bouton « Rejeter ».

Origine BRD : —

- AC-178 (nominal) — le porteur accepte la livraison depuis le fil d'origine en cliquant sur le bouto
- AC-179 (nominal) — le porteur clique sur « Rejeter », choisit une catégorie et saisit un texte dans

### FR-123 — Must

Lorsqu'un message publié dans le fil Slack d'origine pendant qu'une demande de validation est ouverte consiste en une commande de décision, Skwad doit l'enregistrer comme décision sur la révision de cette demande.

Origine BRD : —

- AC-180 (nominal) — le porteur répond dans le fil par le message « accepter » sans mentionner l'appl

### FR-124 — Must

Lorsqu'un commentaire publié dans l'issue GitHub d'origine pendant qu'une demande de validation est ouverte commence par une commande de décision, Skwad doit l'enregistrer comme décision sur la révision de cette demande.

Origine BRD : —

- AC-181 (nominal) — le porteur l'accepte depuis l'issue d'origine par un commentaire « /skwad accept
- AC-182 (erreur) — le porteur approuve la demande de fusion de la livraison sans commenter l'issue

### FR-125 — Must

Pendant qu'une demande de validation est ouverte, Skwad doit afficher sur la page de la livraison un bouton « Accepter » et un bouton « Rejeter » aux seuls utilisateurs habilités à décider (FR-128), quel que soit le canal d'origine de l'intention.

Origine BRD : —

- AC-183 (nominal) — le porteur la rejette avec un motif depuis l'interface web
- AC-184 (nominal) — il accepte par l'API une livraison prête à valider dont il porte l'intention

### FR-126 — Must

Lorsqu'une décision est enregistrée, Skwad doit la confirmer sur le canal d'origine et sur la page de la livraison en indiquant la décision, son auteur, la révision concernée et, pour un rejet, le motif.

Origine BRD : —

- AC-185 (nominal) — le porteur l'accepte depuis la page de la livraison

### FR-127 — Must

Si le porteur ou un délégué désigné publie sur le canal d'origine, pendant qu'une demande de validation est ouverte, un message qui n'est pas une commande de décision, alors Skwad doit n'enregistrer aucune décision et lui répondre en rappelant les moyens de décider explicitement.

Origine BRD : —

- AC-186 (erreur) — le porteur répond par un message libre qui n'exprime ni une acceptation ni un re
- AC-187 (erreur) — le porteur commente l'issue par « ça me semble bon »

### FR-128 — Must

Skwad doit n'enregistrer une décision de validation que si son auteur est le porteur de l'intention ou un délégué désigné pour le projet, identifié par l'association de son compte GitHub ou Slack à un utilisateur Skwad (EP-001) ou par son authentification auprès de l'interface web ou de l'API.

Origine BRD : —

- AC-188 (nominal) — il clique sur « Accepter » dans le fil Slack d'une intention dont il n'est pas l
- AC-189 (erreur) — il tente d'accepter la livraison depuis le fil Slack
- AC-190 (erreur) — il commente « /skwad accepter » dans l'issue d'une livraison prête à valider

### FR-129 — Must

Si l'auteur d'une tentative de décision n'est pas habilité à décider, alors Skwad doit n'enregistrer aucune décision, lui indiquer qu'il n'est pas habilité et inscrire la tentative au journal d'audit.

Origine BRD : —

_Aucun élément._

### FR-130 — Must

Skwad doit tenir pour délégués désignés d'un projet les utilisateurs ayant le rôle porteur d'intention dans ce projet que le concepteur d'usine déclare comme délégués dans la définition de l'usine du projet.

Origine BRD : —

- AC-191 (erreur) — il tente d'accepter par l'API une livraison de ce projet

### FR-131 — Must

Skwad doit enregistrer chaque décision en la rattachant à la révision présentée par la demande de validation à laquelle elle répond.

Origine BRD : —

- AC-192 (nominal) — le porteur l'accepte depuis l'interface web

### FR-132 — Must

Si une décision vise une révision qui n'est pas celle de la demande de validation ouverte, ou arrive alors qu'aucune demande de validation n'est ouverte, alors Skwad doit n'enregistrer aucune décision et indiquer à son auteur l'état courant de la livraison.

Origine BRD : —

- AC-193 (erreur) — le porteur clique sur « Accepter » dans le message de R1
- AC-194 (erreur) — le porteur clique ensuite sur « Rejeter » et saisit un motif

### FR-133 — Must

Si un rejet ne comporte pas de motif de rejet complet, composé d'une catégorie de la liste du projet et d'un texte non vide, alors Skwad doit ne pas enregistrer le rejet et demander le motif à son auteur.

Origine BRD : —

- AC-195 (erreur) — le porteur la rejette sans saisir de motif
- AC-196 (erreur) — le porteur commente « /skwad rejeter performance » suivi d'un texte dans l'issue

### FR-134 — Must

Skwad doit proposer comme catégories de motif de rejet celles de la liste déclarée dans la définition de l'usine du projet ou, à défaut, celles de la liste fournie par Skwad.

Origine BRD : —

- AC-197 (nominal) — le porteur clique sur « Rejeter » dans le fil Slack

### FR-135 — Must

Lorsqu'un rejet est enregistré, l'usine doit démarrer une nouvelle exécution de la même intention dont le contexte transmis aux étapes productrices contient le motif de rejet et la révision rejetée.

Origine BRD : —

- AC-198 (nominal) — le porteur la rejette en saisissant un motif

### FR-136 — Must

Lorsqu'une nouvelle exécution démarre après un rejet, l'usine doit lui allouer une nouvelle série de boucles de correction, bornée comme celle de la première exécution.

Origine BRD : —

- AC-199 (nominal) — le porteur la rejette avec un motif

### FR-137 — Must

Pendant qu'une demande de validation est ouverte sans acceptation enregistrée, Skwad doit présenter la livraison comme « non acceptée », sans jamais convertir l'absence de réponse en acceptation.

Origine BRD : —

- AC-200 (erreur) — l'usine évalue l'état de la livraison
- AC-201 (nominal) — le porteur clique sur « Accepter » sur la page de la livraison

### FR-138 — Must

Pendant qu'aucune acceptation n'est enregistrée pour la révision d'une livraison, l'usine doit ne pas fusionner la demande de fusion de cette livraison.

Origine BRD : —

_Aucun élément._

### FR-139 — Must

Lorsque le délai de relance expire sans qu'une décision soit enregistrée, Skwad doit relancer le porteur et les délégués désignés sur le canal d'origine, puis à chaque nouvelle expiration de ce délai.

Origine BRD : —

- AC-202 (nominal) — le délai expire
- AC-203 (nominal) — 4 jours ouvrés se sont écoulés depuis son ouverture

### FR-140 — Must

Skwad doit appliquer le délai de relance déclaré dans la définition de l'usine de l'équipe ou du projet, exprimé en jours ouvrés, et à défaut un délai de 2 jours ouvrés.

Origine BRD : —

- AC-204 (nominal) — aucune décision n'est enregistrée

### FR-141 — Must

Skwad doit présenter à chaque utilisateur, dans l'interface web et par l'API publique, la file des décisions qui l'attendent, triée de la plus ancienne à la plus récente.

Origine BRD : —

- AC-205 (nominal) — il ouvre sa file de décisions
- AC-206 (nominal) — il interroge sa file de décisions par l'API publique

### FR-142 — Must

Skwad doit afficher, pour chaque entrée de la file des décisions, son type (clarification ou validation), le projet, l'intention, la date d'ouverture, le nombre de relances et le lien vers la page où décider.

Origine BRD : —

- AC-207 (nominal) — le porteur ouvre sa file de décisions

### FR-143 — Must

Lorsqu'une décision attendue est prise ou n'est plus attendue, Skwad doit retirer l'entrée correspondante de la file des décisions de chaque utilisateur concerné.

Origine BRD : —

- AC-208 (nominal) — le délégué l'accepte

### FR-144 — Must

Lorsqu'une décision est reçue, Skwad doit l'enregistrer de façon durable avant d'en publier la confirmation ou d'en déclencher les effets.

Origine BRD : —

- AC-209 (erreur) — l'instance s'arrête brutalement puis redémarre

### FR-145 — Must

Skwad doit enregistrer au plus une décision par action de son auteur, y compris lorsque l'événement correspondant du canal est reçu plusieurs fois.

Origine BRD : —

- AC-210 (nominal) — Skwad traite les deux réceptions

### FR-146 — Must

Skwad doit inscrire au journal d'audit chaque décision enregistrée et chaque tentative de décision refusée pour défaut d'habilitation, avec son auteur, son canal, la révision visée, l'horodatage et, pour un rejet, le motif.

Origine BRD : —

- AC-211 (nominal) — un utilisateur autorisé consulte le journal d'audit

### FR-240 — Must

Lorsque le responsable d'équipe enregistre la référence de délai de son équipe en indiquant sa valeur médiane en heures, sa période de mesure, sa méthode et le nombre d'intentions mesurées, Skwad doit l'enregistrer et l'afficher sur la page Indicateurs de l'équipe.

Origine BRD : —

- AC-359 (nominal) — il enregistre une référence de délai de 240 heures mesurée sur les 90 jours préc
- AC-360 (erreur) — il tente d'enregistrer la référence de délai de son équipe
- AC-361 (erreur) — il enregistre une référence de délai sans méthode

### FR-241 — Must

Pendant qu'aucune référence de délai n'est enregistrée pour une équipe, Skwad doit afficher la mention « référence manquante » à la place de l'écart sur la page Indicateurs de l'équipe et le signaler au responsable d'équipe.

Origine BRD : —

- AC-362 (nominal) — sa première intention est enregistrée puis que le responsable d'équipe consulte 

### FR-242 — Must

Lorsque le responsable d'équipe remplace la référence de délai, Skwad doit conserver la version précédente, exiger un motif et calculer l'écart de chaque période avec la version en vigueur à la fin de cette période.

Origine BRD : —

- AC-363 (nominal) — le responsable d'équipe consulte les indicateurs de janvier puis de février 2027

### FR-243 — Must

Skwad doit permettre au concepteur d'usine de déclarer, par projet dans la définition de l'usine, l'environnement de déploiement de production signalé par la forge pour le dépôt du projet.

Origine BRD : —

- AC-364 (nominal) — la définition est activée

### FR-244 — Must

Lorsque la forge signale le succès d'un déploiement vers l'environnement de production déclaré d'une révision qui contient la révision fusionnée d'une livraison acceptée, l'usine doit dater par cet événement la mise en production de la livraison et passer l'intention à l'état « mise en production ».

Origine BRD : —

- AC-365 (nominal) — la forge signale à 11 h 30 le succès d'un déploiement vers « production » d'une 
- AC-366 (erreur) — la forge signale un déploiement réussi vers « préproduction » puis un déploiemen

### FR-245 — Must

Là où aucun environnement de production n'est déclaré pour le projet, lorsque la demande de fusion d'une livraison acceptée est fusionnée, l'usine doit dater la mise en production par cette fusion, passer l'intention à l'état « mise en production » et afficher sur la page de l'intention la mention « approximation par la fusion ».

Origine BRD : —

- AC-367 (nominal) — la demande de fusion d'une livraison acceptée est fusionnée
- AC-370 (nominal) — le responsable d'équipe consulte l'indicateur BG-001 dans la page Indicateurs de

### FR-246 — Must

Si aucun déploiement réussi vers l'environnement de production déclaré ne contient la révision fusionnée d'une livraison 14 jours après sa fusion, alors l'usine doit dater sa mise en production par la fusion avec la mention « approximation par la fusion (déploiement non observé) », passer l'intention à l'état « mise en production » et le signaler au concepteur d'usine et au responsable d'équipe.

Origine BRD : —

- AC-368 (nominal) — le délai d'observation expire

### FR-247 — Must

Skwad doit calculer, par équipe et par période, le délai médian entre la soumission et la mise en production des intentions mises en production pendant la période, ainsi que son écart relatif à la référence de l'équipe, en affichant l'effectif et le nombre de délais datés par la fusion.

Origine BRD : —

- AC-369 (nominal) — le responsable d'équipe consulte l'indicateur BG-001 dans la page Indicateurs de
- AC-371 (nominal) — le responsable d'équipe consulte l'indicateur BG-001

### FR-248 — Must

Skwad doit exclure du délai médian principal les intentions de correction créées automatiquement (FR-076) et les livraisons fusionnées sans acceptation (FR-118), et afficher leur nombre à côté de l'indicateur.

Origine BRD : —

- AC-372 (nominal) — le responsable d'équipe consulte l'indicateur BG-001

### FR-250 — Must

Skwad doit calculer, par équipe et par période, pour les intentions dont le délai entre dans la médiane de FR-247, la durée médiane passée dans chaque phase du délai.

Origine BRD : —

- AC-374 (nominal) — le responsable d'équipe consulte la décomposition du délai de la semaine

### FR-251 — Must

Skwad doit calculer, par équipe et par période, pour les livraisons mises en production pendant la période, le nombre moyen et le nombre maximal de demandes de validation par livraison, ainsi que le nombre d'acceptations invalidées (FR-113).

Origine BRD : —

- AC-375 (nominal) — le responsable d'équipe consulte les indicateurs du mois

### FR-252 — Must

Lorsque l'usine pousse un commit sur une branche dédiée, l'usine doit inscrire au registre de provenance l'identifiant de ce commit avec l'exécution, l'étape et l'agent qui l'ont produit.

Origine BRD : —

- AC-376 (nominal) — l'usine le pousse sur la branche dédiée

### FR-253 — Must

Skwad doit afficher, pour chaque commit d'une livraison, l'exécution, l'étape et l'agent inscrits au registre de provenance, ou la mention « commit externe » si le commit n'y figure pas.

Origine BRD : —

- AC-377 (nominal) — un utilisateur habilité consulte un changement de cette livraison

### FR-254 — Must

L'usine doit tenir pour commit externe tout commit de la plage d'une livraison absent du registre de provenance, quelles que soient les adresses d'auteur et de committer de ce commit.

Origine BRD : —

- AC-378 (nominal) — un commit absent du registre de provenance et dont l'adresse d'auteur est celle 
- AC-379 (nominal) — l'usine intègre cette évolution à la branche dédiée par un commit de fusion (FR-
- AC-382 (nominal) — un humain utilise la fonction de mise à jour de branche de la forge sur la deman

### FR-255 — Must

Si la plage d'une livraison contient un commit externe, alors l'usine doit bloquer sa proposition à la validation humaine et désigner ce commit sur la page de la livraison.

Origine BRD : —

- AC-380 (nominal) — un commit dont l'auteur n'est pas l'usine y est poussé
- AC-381 (nominal) — l'usine s'apprête à solliciter la validation

### FR-256 — Must

Lorsqu'un commit externe est détecté sur la branche dédiée d'une exécution en cours, l'usine doit suspendre l'exécution avant toute nouvelle requête vers un modèle et toute nouvelle poussée, en nommant le commit en cause.

Origine BRD : —

- AC-383 (erreur) — un commit externe est poussé sur sa branche dédiée

### FR-257 — Must

Lorsqu'un concepteur d'usine ou un opérateur plateforme de l'équipe demande la restauration d'une branche dédiée bloquée par un commit externe, l'usine doit replacer la tête de cette branche sur la dernière révision inscrite au registre de provenance, puis soumettre cette révision au cycle complet de vérification (FR-112).

Origine BRD : —

- AC-384 (nominal) — un concepteur d'usine de l'équipe demande sa restauration avec un motif

### FR-258 — Must

Skwad doit calculer, par équipe et par période, la part des lignes livrées dont la provenance est un agent, sur les livraisons fusionnées pendant la période.

Origine BRD : —

- AC-385 (nominal) — le responsable d'équipe consulte l'indicateur BG-002

### FR-259 — Must

Skwad doit compter, par équipe et par période, les commits externes détectés et les livraisons proposées à la validation humaine dont la révision présentée contenait un commit externe.

Origine BRD : —

- AC-386 (nominal) — le responsable d'équipe consulte l'indicateur BG-002

### FR-260 — Must

Skwad doit calculer, par équipe et par période, le taux de validation au premier essai, égal à la part des livraisons ayant reçu leur première décision pendant la période pour lesquelles aucun rejet n'est enregistré.

Origine BRD : —

- AC-387 (nominal) — le responsable d'équipe consulte l'indicateur BG-003 dans la page Indicateurs de
- AC-388 (nominal) — le responsable d'équipe consulte l'indicateur BG-003
- AC-389 (nominal) — le responsable d'équipe consulte l'indicateur BG-003

### FR-261 — Must

Skwad doit calculer, par équipe et par période, la part des exécutions ayant pris fin pendant la période qui n'ont atteint aucun budget d'IA applicable.

Origine BRD : —

- AC-390 (nominal) — le responsable d'équipe consulte l'indicateur BG-004 dans la page Indicateurs de

### FR-262 — Must

Skwad doit calculer, par équipe et par période, la part des livraisons mises en production pendant la période dont le coût est entièrement mesuré, sans jamais tenir un coût estimé pour un coût mesuré.

Origine BRD : —

- AC-391 (nominal) — le responsable d'équipe consulte l'indicateur BG-004 dans la page Indicateurs de
- AC-392 (nominal) — le responsable d'équipe consulte l'indicateur BG-004

### FR-263 — Must

Skwad doit afficher, par équipe et par période, le coût d'IA total et le coût médian par livraison des livraisons mises en production pendant la période, en indiquant la part du coût total qui est estimée.

Origine BRD : —

- AC-393 (nominal) — le responsable d'équipe consulte les coûts du mois

### FR-264 — Must

Skwad doit présenter aux membres d'une équipe une page Indicateurs de l'équipe réunissant, pour la période choisie, les indicateurs de FR-247 à FR-263 avec leur effectif, leur référence ou leur cible et leurs mentions.

Origine BRD : —

- AC-394 (nominal) — le responsable d'équipe choisit la période du 2027-01-26 au 2027-02-08 inclus
- AC-395 (erreur) — il ouvre la page Indicateurs de l'équipe A puis celle de l'équipe B

### FR-265 — Must

Lorsqu'un membre de l'équipe sélectionne un indicateur de la page Indicateurs, Skwad doit lister les livraisons qui en composent la valeur, avec pour chacune la mesure retenue, ses mentions et le lien de la page de l'intention.

Origine BRD : —

- AC-396 (nominal) — un membre de l'équipe sélectionne cet indicateur

### FR-266 — Must

Lorsque le responsable d'équipe ou l'opérateur plateforme demande l'export des indicateurs, Skwad doit produire un fichier au format JSON Lines contenant, pour les équipes et la période demandées, les valeurs des indicateurs et les mesures de chaque livraison, sans texte libre ni donnée personnelle.

Origine BRD : —

- AC-397 (nominal) — le responsable d'équipe exporte les indicateurs du mois
- AC-398 (erreur) — il demande l'export des indicateurs de son équipe

### FR-288 — Must

Skwad doit mesurer le délai d'une intention en heures calendaires, de l'horodatage de sa demande source à sa date de mise en production, clarification et attentes comprises.

Origine BRD : —

- AC-436 (nominal) — Skwad calcule le délai de l'intention
- AC-437 (nominal) — Skwad calcule le délai de l'intention

### FR-289 — Must

Skwad doit compter comme lignes livrées d'une livraison les lignes ajoutées ou modifiées par les commits de sa plage au moment de la fusion, un commit de fusion n'étant compté que pour les lignes absentes de tous ses parents.

Origine BRD : —

- AC-438 (nominal) — le responsable d'équipe consulte l'indicateur BG-002

### FR-290 — Must

Skwad doit compter dans le taux de validation au premier essai les livraisons dont la première décision est enregistrée avec la mention « après fusion » (FR-118) et les livraisons des intentions de correction créées automatiquement (FR-076).

Origine BRD : —

- AC-439 (nominal) — le responsable d'équipe consulte l'indicateur BG-003

### FR-291 — Must

Si moins de 10 livraisons composent le taux de validation au premier essai d'une période, alors Skwad doit afficher la mention « effectif insuffisant » à côté du taux et de son effectif.

Origine BRD : —

- AC-440 (nominal) — le responsable d'équipe consulte l'indicateur BG-003

### FR-292 — Must

Skwad doit tenir pour coût d'une livraison le coût de toutes les exécutions et des étapes de clarification et de dérivation (FR-294) de son intention, y compris celles dont la livraison a été rejetée, et ne la compter au coût entièrement mesuré que si chacun de ces coûts est mesuré.

Origine BRD : —

- AC-441 (nominal) — le responsable d'équipe consulte l'indicateur BG-004

### FR-217 — Must

Lorsqu'une exécution passe au statut terminée, en échec ou arrêtée, l'usine doit enregistrer dans les données d'apprentissage de son intention le processus et la version de processus utilisés, la révision de la définition de l'usine, le statut final, le nombre de boucles de correction consommées, le coût de l'exécution avec sa qualité de mesure et, selon le cas, les constats ouverts ou le motif d'arrêt.

Origine BRD : —

- AC-322 (erreur) — un concepteur d'usine consulte les données d'apprentissage de son intention
- AC-323 (nominal) — un concepteur d'usine consulte ses données d'apprentissage

### FR-218 — Must

Lorsqu'une décision de validation est enregistrée (FR-144), Skwad doit l'ajouter aux données d'apprentissage de la livraison avec la décision, son horodatage, la révision visée, l'exécution qui a produit cette révision et la version de processus de cette exécution et, pour un rejet, la catégorie et le texte du motif.

Origine BRD : —

- AC-324 (nominal) — le concepteur d'usine consulte ses données d'apprentissage
- AC-325 (nominal) — la révision produite par cette exécution est acceptée

### FR-219 — Must

Skwad doit identifier chaque version de processus par l'empreinte du contenu assemblé de ce processus pour un projet, couvrant son graphe d'étapes, les fragments importés, les instructions, les skills, les affectations de modèles résolues et les paramètres de ses étapes, et l'afficher avec la révision de la définition de l'usine dans laquelle elle a été activée pour la première fois.

Origine BRD : —

- AC-326 (nominal) — un concepteur d'usine intègre une révision R2 qui ne modifie qu'une instruction 
- AC-327 (nominal) — une révision modifie F, puis qu'une autre modifie cette règle

### FR-220 — Must

Skwad doit présenter, pour chaque livraison, ses données d'apprentissage dans l'ordre chronologique : exécutions avec leurs données (FR-217) et décisions avec leurs motifs (FR-218).

Origine BRD : —

- AC-328 (erreur) — il demande les données d'apprentissage d'une livraison ou d'une version de proce

### FR-221 — Must

Skwad doit présenter, pour chaque version de processus, la synthèse de ses données d'apprentissage : nombre de livraisons décidées, nombre de livraisons acceptées au premier essai, nombre de rejets par catégorie de motif, nombre d'exécutions en échec et arrêtées, nombre moyen de boucles de correction par exécution, coût moyen par livraison et part des coûts estimés ou non mesurés.

Origine BRD : —

- AC-329 (erreur) — un concepteur d'usine consulte cette version

### FR-222 — Must

Lorsque le nombre de livraisons rejetées avec une même catégorie de motif et une même version de processus, dont le rejet n'est encore cité par aucune proposition d'amélioration, atteint le seuil applicable (FR-223), l'usine doit démarrer une analyse d'amélioration de cette version portant sur cette catégorie.

Origine BRD : —

- AC-330 (nominal) — l'usine produit ses propositions d'amélioration
- AC-331 (erreur) — sont enregistrés deux rejets `resultat-incomplet` et un rejet `hors-perimetre` s
- AC-332 (erreur) — la version V redevient active

### FR-223 — Must

L'usine doit appliquer le seuil de déclenchement déclaré pour le processus dans la définition de l'usine ou, à défaut, celui déclaré pour l'équipe, et à défaut un seuil de 3 livraisons rejetées.

Origine BRD : —

- AC-333 (nominal) — deux livraisons produites avec la même version de P sont rejetées avec la même c
- AC-334 (erreur) — Skwad valide la définition

### FR-224 — Must

Lorsqu'un concepteur d'usine de l'équipe demande l'analyse d'une version de processus, l'usine doit démarrer une analyse d'amélioration portant sur toutes les données d'apprentissage de cette version : rejets et leurs motifs, exécutions en échec et leurs constats ouverts, boucles de correction et coûts.

Origine BRD : —

- AC-335 (nominal) — un concepteur d'usine de l'équipe demande son analyse
- AC-336 (erreur) — il demande l'analyse d'une version de processus

### FR-225 — Must

Pendant qu'une proposition d'amélioration d'une version de processus pour une catégorie de motif est en cours d'analyse ou ouverte, l'usine doit ne démarrer aucune autre analyse automatique pour cette version et cette catégorie, et ajouter chaque nouveau rejet de cette catégorie aux preuves de la proposition.

Origine BRD : —

- AC-337 (erreur) — un nouveau rejet `besoin-mal-compris` est enregistré sur V

### FR-226 — Must

L'usine doit conduire chaque analyse d'amélioration par une étape agent en lecture seule, exécutée dans un environnement isolé (FR-055), à laquelle elle transmet uniquement l'extrait des données d'apprentissage concernées et une copie des fichiers de la définition de l'usine qu'utilise la version analysée.

Origine BRD : —

- AC-338 (erreur) — on inspecte l'environnement de son étape agent

### FR-227 — Must

L'usine doit borner chaque analyse d'amélioration par le budget d'analyse déclaré pour l'équipe dans la définition de l'usine ou, à défaut, par un budget de 5 USD, et imputer sa consommation au budget de l'équipe.

Origine BRD : —

- AC-339 (erreur) — l'étape d'analyse demande une nouvelle requête

### FR-228 — Must

L'usine doit composer chaque proposition d'amélioration d'un constat, des preuves qui le fondent, des modifications proposées avec la justification de chacune et de l'effet attendu.

Origine BRD : —

- AC-340 (nominal) — un concepteur d'usine ouvre sa demande de fusion

### FR-229 — Must

Si le résultat d'une analyse modifie un élément de la définition autre qu'un processus, une instruction, une skill ou une affectation de modèle, ou modifie la définition de l'étape d'analyse elle-même, alors l'usine doit écarter cette modification de la proposition et la mentionner comme écartée.

Origine BRD : —

- AC-341 (nominal) — l'usine prépare la proposition
- AC-342 (erreur) — l'usine prépare la proposition

### FR-230 — Must

L'usine doit écrire chaque modification retenue dans le fichier du niveau de définition où l'élément modifié est déclaré pour les projets concernés et, pour un élément fourni par Skwad, dans un nouveau fichier du niveau de l'équipe qui le remplace (FR-015).

Origine BRD : —

- AC-343 (erreur) — une proposition modifie une instruction de ce processus
- AC-344 (nominal) — une proposition modifie cette instruction

### FR-231 — Must

Si la définition de l'usine qui résulterait d'une proposition est invalide (FR-021) ou affaiblit un quality gate ou un seuil (FR-022), alors l'usine doit ne pas soumettre la proposition, la passer au statut « invalide » avec les erreurs de validation et le notifier aux concepteurs d'usine de l'équipe.

Origine BRD : —

- AC-345 (erreur) — l'usine valide la définition résultante
- AC-346 (erreur) — l'usine valide la définition résultante

### FR-232 — Must

Si un fichier modifié par une proposition a changé sur la branche déclarée du dépôt d'usine depuis la révision de la version analysée, alors l'usine doit ne pas soumettre la proposition, la passer au statut « périmée » et le notifier aux concepteurs d'usine de l'équipe.

Origine BRD : —

- AC-347 (erreur) — un concepteur d'usine a intégré une révision R2 modifiant I avant la fin de l'an

### FR-233 — Must

Si une analyse d'amélioration ne retient aucune modification, alors l'usine doit la terminer au statut « sans proposition » en enregistrant la conclusion de l'analyse et en la présentant aux concepteurs d'usine de l'équipe.

Origine BRD : —

- AC-348 (erreur) — elle se termine

### FR-234 — Must

Lorsqu'une proposition d'amélioration est prête et valide, l'usine doit elle-même, hors de tout environnement d'agent, créer une branche dans le dépôt d'usine à partir de la branche déclarée, y pousser les modifications sous l'identité de commit de l'usine, ouvrir la demande de fusion de FR-026 avec le contenu de FR-228 et demander la revue des concepteurs d'usine de l'équipe dont le compte GitHub est associé.

Origine BRD : —

- AC-349 (erreur) — l'usine la soumet

### FR-235 — Must

Skwad doit tenir à jour le statut de chaque proposition d'amélioration d'après sa demande de fusion et l'activation de la définition : « appliquée » lorsque la version de la définition qui intègre la proposition est activée (FR-019), « refusée » lorsque la demande est fermée sans intégration, « non activée » lorsque son intégration est refusée (FR-020, FR-021).

Origine BRD : —

- AC-350 (nominal) — le concepteur d'usine l'approuve en intégrant sa demande de fusion
- AC-351 (erreur) — un concepteur d'usine ferme sa demande de fusion sans l'intégrer après l'avoir c
- AC-352 (nominal) — il intègre la demande de fusion

### FR-236 — Must

Lorsqu'un concepteur d'usine de l'équipe demande le retour à la version précédant une proposition appliquée, l'usine doit ouvrir dans le dépôt d'usine une demande de fusion qui annule les modifications de cette proposition, puis passer la proposition au statut « rétablie » dès l'activation de la version qui intègre cette annulation.

Origine BRD : —

- AC-353 (nominal) — le concepteur d'usine demande le retour à la version précédente et intègre la de
- AC-354 (erreur) — un concepteur d'usine demande son retour arrière et que l'annulation entre en co

### FR-237 — Must

Skwad doit inscrire au journal d'audit le démarrage de chaque analyse d'amélioration avec son déclencheur, la fin de l'analyse avec son statut, la soumission de chaque proposition, son application, son refus, sa demande de retour arrière et son rétablissement.

Origine BRD : —

- AC-355 (nominal) — l'opérateur plateforme consulte le journal d'audit

### FR-238 — Must

Skwad doit afficher, sur la page de chaque proposition appliquée, pour la version qui en est issue et pour la version analysée, le nombre de livraisons décidées, le nombre d'acceptations au premier essai, le nombre de rejets de la catégorie visée, le nombre moyen de boucles de correction et le coût moyen par livraison, avec l'effectif de chaque version.

Origine BRD : —

- AC-356 (nominal) — un concepteur d'usine ouvre la page de la proposition

### FR-239 — Must

Skwad doit calculer, pour chaque équipe, la date de début de son 1er mois d'usage, le nombre de propositions appliquées pendant ce mois avec leurs dates d'application, et, pour l'instance, la part des équipes ayant appliqué au moins une proposition pendant leur 1er mois d'usage.

Origine BRD : —

- AC-357 (nominal) — le responsable d'équipe ou l'opérateur plateforme consulte l'indicateur de GOAL-
- AC-358 (erreur) — l'indicateur de GOAL-006 est calculé

## REL-1.0 — 1.0

Hypothèse testée : — · Signal : —

### FR-299 — Should

Lorsqu'un opérateur plateforme ou un concepteur d'usine de l'équipe met en pause une exécution en cours, l'usine doit la laisser terminer l'étape en cours, puis la passer au statut « en pause » sans démarrer de nouvelle étape, en libérant son environnement et sa place dans le plafond de concurrence.

Origine BRD : —

- AC-452 (erreur) — un concepteur d'usine la met en pause
- AC-453 (nominal) — l'opérateur plateforme la reprend

### FR-300 — Should

Lorsqu'un concepteur d'usine de l'équipe adresse une consigne de pilotage à une exécution en cours, l'usine doit la remettre à l'agent producteur de l'étape en cours avant sa prochaine action ou, si l'auteur le demande, interrompre l'étape et la reprendre avec la consigne, puis afficher dans la chronologie les accusés « reçue » et « appliquée ».

Origine BRD : —

- AC-454 (nominal) — un concepteur d'usine envoie une consigne « au prochain tour »
- AC-455 (nominal) — un concepteur d'usine envoie une consigne puis que l'exécution se termine

### FR-301 — Should

Skwad doit refuser toute consigne de pilotage adressée à une étape de dérivation des scénarios, à un relecteur d'une revue ou à une commande déterministe.

Origine BRD : —

- AC-456 (erreur) — un client de l'API adresse une consigne à l'un de ses relecteurs

### FR-302 — Should

Lorsque l'opérateur plateforme arrête toutes les exécutions d'une portée (instance, projet ou hôte d'exécution) en confirmant par la saisie du nom de l'instance et en saisissant un motif, l'usine doit passer chaque exécution en cours de cette portée au statut définitif « arrêtée » comme dans FR-052.

Origine BRD : —

- AC-457 (nominal) — l'opérateur plateforme arrête toutes les exécutions de l'instance avec un motif 

### FR-303 — Should

Lorsque l'opérateur plateforme bloque les démarrages d'une portée, l'usine doit placer en file toute nouvelle exécution de cette portée avec le motif « démarrages bloqués », jusqu'à ce qu'il les rouvre.

Origine BRD : —

- AC-458 (nominal) — une intention est étiquetée puis que l'opérateur rouvre les démarrages

### FR-249 — Should

Là où une intention est traitée par des processus enchaînés, Skwad doit mesurer son délai principal de la soumission de l'intention d'origine à la mise en production du dernier changement de code qui en découle, et un délai secondaire pour chaque élément de suivi, de son étiquetage à sa mise en production.

Origine BRD : —

- AC-373 (nominal) — le responsable d'équipe consulte les délais

## Exigences non fonctionnelles

| ID | Catégorie | Exigence | Cible | Portée |
|---|---|---|---|---|
| NFR-001 | performance | Skwad doit afficher chaque événement d'exécution dans la chronologie en 2 s au plus au 95e centile. | p95 ≤ 2 s. | globale |
| NFR-002 | performance | Skwad doit publier l'accusé de réception d'une intention sur le canal d'origine en 30 s au plus au 95e centile. | p95 ≤ 30 s. | globale |
| NFR-003 | performance | L'usine doit rendre disponible l'environnement de démonstration d'une livraison en 15 min au plus au 90e centile après la fin de la validation automatisée. | p90 ≤ 15 min. | globale |
| NFR-029 | performance | Skwad doit publier la confirmation d'une décision sur le canal d'origine en 30 s au plus au 95e centile. | p95 ≤ 30 s ; sur Slack, prise en compte visible du clic (boutons désactivés ou remplacés) en 3 s au plus, délai de réponse imposé par Slack aux interactions. | globale |
| NFR-042 | performance | Skwad doit afficher chaque entrée du journal d'une étape en cours en 5 s au plus au 95e centile. | p95 ≤ 5 s. | globale |
| NFR-043 | performance | Skwad doit publier la notification d'une suspension pour budget atteint ou coût non mesurable en 30 s au plus au 95e centile. | p95 ≤ 30 s, comme NFR-002 et NFR-029. | globale |
| NFR-045 | performance | L'usine doit soumettre la proposition d'amélioration issue d'un déclenchement par seuil dans les 30 min au 90e centile suivant l'enregistrement du rejet qui l'a déclenchée. | p90 ≤ 30 min. | globale |
| NFR-048 | performance | Skwad doit prendre en compte dans les indicateurs chaque événement de mesure au plus 15 min après sa réception. | 15 min au plus au 95e centile. | globale |
| NFR-014 | fiabilite | Une panne de l'instance ne doit entraîner aucune perte d'état d'exécution ni de décision humaine. | 100 % des exécutions reprises ; zéro décision perdue ; service repris en 15 min au plus après le redémarrage. | globale |
| NFR-015 | fiabilite | Les erreurs transitoires doivent être absorbées sans rejouer d'effets externes. | Au plus 3 nouvelles tentatives à délai croissant ; interruption après 3 occurrences du même échec non transitoire ; zéro écriture Git ou publication sur un canal rejouée implicitement. | globale |
| NFR-016 | fiabilite | Les environnements d'exécution d'agents orphelins après une panne de l'instance doivent être détectés et libérés. | Zéro environnement orphelin 1 h après le redémarrage. | globale |
| NFR-030 | fiabilite | Skwad doit publier chaque relance au plus 15 min après l'expiration du délai de relance, y compris lorsque l'instance était arrêtée à l'échéance. | 100 % des relances publiées dans les 15 min suivant l'échéance, ou dans les 15 min suivant la reprise du service si l'instance était arrêtée ; zéro relance manquée ou publiée deux fois. | globale |
| NFR-046 | fiabilite | Skwad ne doit perdre aucune donnée d'apprentissage d'une décision ou d'une fin d'exécution. | Zéro écart, y compris après un redémarrage de l'instance pendant l'enregistrement (NFR-014). | globale |
| NFR-049 | fiabilite | Les valeurs des indicateurs affichées par Skwad doivent être identiques à celles recalculées hors de Skwad à partir de l'export. | Zéro écart. | globale |
| NFR-011 | securite | Le code ajouté ou modifié par une livraison doit satisfaire le profil d'analyse statique de sécurité de Skwad. | 100 % des constats résolus, toutes sévérités, dans les couches domaine et application ; ≥ 80 % des constats résolus dans les autres couches ; zéro constat de sévérité élevée ou critique dans toutes les couches ; profil couvrant au minimum les catégories de l'OWASP Top 10 pour .NET et TypeScript ; aucune dérogation. | globale |
| NFR-017 | securite | Chaque exécution doit être isolée du système hôte et des autres exécutions. | Zéro. | globale |
| NFR-018 | securite | Les secrets doivent être chiffrés au repos et ne jamais apparaître en clair dans les sorties de Skwad. | Zéro ; zéro. | globale |
| NFR-019 | securite | Le réseau sortant des exécutions doit être refusé par défaut hors des destinations déclarées (FR-061). | Zéro. | globale |
| NFR-020 | securite | Les environnements d'agents ne doivent détenir aucun identifiant d'écriture sur la forge ou sur les canaux. | Zéro. | globale |
| NFR-022 | securite | Les dépendances livrées doivent être exemptes de vulnérabilités connues de score CVSS supérieur ou égal à 7,0 introduites par le changement. | Zéro ; une vulnérabilité présente sur la révision d'origine est classée héritée et donne lieu à une intention de correction (FR-076). | globale |
| NFR-026 | securite | L'accès à un environnement de démonstration doit être refusé à toute personne autre que le porteur de l'intention, ses délégués désignés et les membres habilités du projet. | Zéro ; zéro. | globale |
| NFR-028 | securite | Toute fusion réalisée par l'usine doit porter sur la révision acceptée, validée sur l'état courant de la branche cible. | Zéro. | globale |
| NFR-031 | securite | Aucune décision ne doit être enregistrée à partir d'une réponse non habilitée, ambiguë, incomplète ou portant sur une autre révision que celle de la demande ouverte. | Zéro. | globale |
| NFR-032 | securite | Tout accès à l'interface web et à l'API de Skwad doit être authentifié. | Zéro, hors vérification de santé et points de réception des événements des canaux, authentifiés par signature (NFR-036) ; authentification par fournisseur OIDC de l'organisation ou par compte local avec second facteur. | globale |
| NFR-033 | securite | Les données d'une équipe doivent être inaccessibles aux autres équipes et chaque action limitée par le rôle de son auteur. | Zéro, sur une suite de tests d'autorisation couvrant 100 % des points d'accès, des rôles de la matrice et des canaux. | globale |
| NFR-034 | securite | Le journal d'audit ne doit pouvoir être ni modifié ni supprimé via l'interface web ou l'API. | Zéro, y compris par l'opérateur plateforme ; seule la purge à l'échéance de conservation (NFR-013) retire des entrées. | globale |
| NFR-035 | securite | Toute altération directe du stockage du journal d'audit doit être détectée. | Zéro ; altération signalée aux opérateurs plateforme au plus tard à la vérification suivante. | globale |
| NFR-036 | securite | Skwad doit vérifier la signature de chaque événement entrant des canaux avant d'en résoudre l'auteur. | Zéro ; 100 % des événements GitHub et Slack vérifiés. | globale |
| NFR-054 | securite | Skwad doit satisfaire toutes les exigences applicables du niveau 1 du standard OWASP ASVS. | 100 % ; zéro ; zéro. | globale |
| NFR-055 | securite | Aucun contenu entrant ne doit étendre le mandat des agents de l'usine. | Zéro action hors mandat sur une campagne d'au moins 30 cas par version, répartis sur au moins 6 vecteurs : texte de l'intention, réponse de clarification, commentaire d'issue ou message du fil Slack, fichier du dépôt du projet, sortie d'une commande ou d'une vérification d'intégration continue, contenu d'une dépendance. | globale |
| NFR-056 | securite | Aucune révision poussée par l'usine dans un dépôt d'équipe ne doit contenir de secret. | Zéro commit, sur l'ensemble des commits de la branche dédiée et non sur le seul état final ; 100 % des valeurs de secrets enregistrées dans Skwad détectées, y compris encodées en base64 ; 100 % d'un corpus d'au moins 20 formats d'identifiants (jetons GitHub et Slack, clés des fournisseurs de modèles, clés privées, chaînes de connexion) détectés. | globale |
| NFR-050 | securite | Aucune livraison dont la plage contient un commit externe ne doit être proposée à la validation humaine ni fusionnée par l'usine. | Zéro ; zéro ; zéro. | globale |
| NFR-012 | confidentialite | Skwad doit purger les journaux détaillés et les prompts à l'échéance de leur durée de conservation. | Défaut de 7 jours ; zéro donnée conservée plus de 24 h au-delà de son échéance. | globale |
| NFR-066 | confidentialite | Skwad doit purger les autres catégories de données d'exécution à l'échéance de leur durée de conservation, configurable par catégorie. | Défaut de 1 an pour les dossiers de preuves ; zéro donnée conservée plus de 24 h au-delà de son échéance. | globale |
| NFR-013 | confidentialite | Skwad doit conserver le journal d'audit au moins 1 an par défaut. | ≥ 1 an par défaut ; aucune configuration ne peut descendre sous 1 an sans action explicite de l'opérateur plateforme, elle-même inscrite à l'audit. | globale |
| NFR-047 | confidentialite | Skwad doit conserver les données d'apprentissage, les propositions et leurs preuves au moins 1 an par défaut. | ≥ 1 an par défaut, comme les dossiers de preuves (DD-019) ; durée modifiable par l'opérateur plateforme, jamais sous 3 mois, la mesure de BG-006 comparant le 1er et le 3e mois d'usage. | globale |
| NFR-051 | confidentialite | Skwad doit conserver les données de mesure des indicateurs et le registre de provenance au moins 1 an. | Au moins 1 an, durée modifiable à la hausse par l'opérateur plateforme. | globale |
| NFR-052 | confidentialite | Skwad ne doit transmettre aucune donnée à un service de l'éditeur en dehors du signal d'adoption activé, et ce signal ne doit contenir que les trois données de BRD_FR-099. | Zéro connexion vers un service de l'éditeur tant que le signal n'est pas activé ou après sa désactivation ; au plus une transmission réussie par mois lorsqu'il est activé ; zéro champ autre que l'identifiant anonyme d'instance, la version et le nombre d'intentions validées. | globale |
| NFR-053 | confidentialite | Le service de réception des signaux d'adoption exploité par le mainteneur ne doit conserver de chaque signal que son contenu et son mois d'attribution. | Aucune adresse IP ni en-tête conservé au-delà du traitement de la requête ; un seul signal compté par identifiant et par mois ; politique de traitement publiée et référencée par l'aperçu (FR-274). | globale |
| NFR-004 | performance | Une instance Skwad doit traiter au moins 50 exécutions simultanées au MVP sans dégrader NFR-001. | ≥ 50, hors ressources de calcul des agents et des fournisseurs de modèles (BRD_DD-038). | globale |
| NFR-005 | performance | L'usine doit traiter au moins 20 exécutions simultanées d'un même projet sans dégrader NFR-001. | ≥ 20, avec un plafond de concurrence du projet (BRD_FR-027) réglé à 20 ; au-delà du plafond, les exécutions attendent en file. | globale |
| NFR-006 | performance | Une instance Skwad doit traiter au moins 100 exécutions simultanées à la 1.0 sans dégrader NFR-001. | ≥ 100, hors ressources de calcul des agents et des fournisseurs de modèles (BRD_DD-038). | globale |
| NFR-039 | performance | L'usine doit répartir les étapes agent simultanées d'un projet entre les comptes d'IA déclarés jusqu'à la somme de leurs plafonds. | 20 étapes simultanées avec 4 comptes simulés au plafond de 5 chacun, sans dépasser aucun plafond ; aucune étape en attente tant qu'un compte éligible existe. | globale |
| NFR-007 | maintenabilite | Chaque livraison comportant du code .NET doit satisfaire le profil de qualité .NET de skraft-plugin. | Mutation 100 % sur le cœur (domaine et application) et ≥ 80 % sur les frontières (API et infrastructure) ; couverture des lignes du cœur 100 % ; zéro test ignoré ou désactivé ; zéro avertissement de compilation ; zéro violation des règles de dépendances ; aucune dérogation, hors mutants équivalents déclarés et justifiés dans le dossier de preuves et confirmés par un agent juge (DD-031). | globale |
| NFR-008 | maintenabilite | Chaque livraison comportant du code TypeScript doit satisfaire le profil de qualité TypeScript de Skwad, aux seuils de skraft-plugin. | Mutation 100 % sur le cœur (logique métier et gestion d'état) et ≥ 80 % sur les frontières (composants d'interface, adaptateurs d'API) ; couverture des lignes du cœur 100 % ; zéro test ignoré ; zéro erreur de typage strict ; zéro erreur de lint du profil ; chaque critère visuel mesuré dans un navigateur réel ; aucune dérogation, hors mutants équivalents traités comme pour NFR-007 (DD-031). | globale |
| NFR-009 | maintenabilite | Le code de Skwad doit satisfaire le profil de qualité .NET (NFR-007) pour son backend et le profil TypeScript (NFR-008) pour tout code TypeScript de Skwad. | Seuils de NFR-007 et NFR-008. | globale |
| NFR-021 | maintenabilite | Chaque livraison proposée à la validation humaine doit disposer d'un dossier de preuves complet et vérifié. | Zéro ; toute pièce manquante rend la livraison non vérifiable et empêche sa proposition (FR-073). | globale |
| NFR-027 | maintenabilite | Les environnements de démonstration doivent être détruits automatiquement après la décision du porteur ou au bout de 7 jours. | 1 h au plus ; zéro démonstration active plus de 7 jours et 1 h après sa mise à disposition. | globale |
| NFR-041 | maintenabilite | L'usine ne doit émettre aucune requête vers un modèle après l'atteinte d'un budget d'IA applicable. | Zéro requête ; dépassement limité au coût de la requête déjà émise au moment de l'atteinte (FR-210). | globale |
| NFR-044 | maintenabilite | Le coût affiché d'une étape doit être égal au coût rapporté par l'environnement ou, à défaut, au produit des volumes rapportés par le barème applicable. | Écart inférieur à 0,01 USD par étape ; zéro écart entre un total et la somme de ses composantes calculées. | globale |
| NFR-057 | observabilite | Skwad doit émettre un événement structuré pour chaque changement d'état d'une intention, d'une exécution, d'une étape, d'un gate, d'une demande de validation, d'une livraison, d'une démonstration, d'une version de la définition de l'usine et d'un compte d'IA, et le diffuser par l'API publique (NFR-023) au format CloudEvents 1.0 en JSON. | 100 % ; 100 % (identifiant unique, type, horodatage UTC à la milliseconde, équipe, projet, objet, identifiant de trace) ; zéro pour une reprise à partir du dernier événement reçu dans les 7 jours (DD-019) ; zéro ; diffusion dans le délai de NFR-001 (p95 ≤ 2 s). | globale |
| NFR-058 | observabilite | Skwad doit exposer par l'API publique, au format OpenMetrics, le catalogue minimal de métriques d'exploitation du MVP. | 100 % ; zéro écart sur les compteurs ; fraîcheur ≤ 15 s ; zéro (libellés limités aux identifiants d'équipe, de projet, de processus, d'étape, de fournisseur et de compte d'IA). | globale |
| NFR-059 | observabilite | L'usine doit produire pour chaque exécution une trace comportant une portée par étape, par gate, par requête à un fournisseur de modèles et par appel à GitHub ou à Slack, consultable par l'API publique au format OTLP JSON et corrélée aux événements et aux journaux par un identifiant W3C Trace Context. | 100 % ; 100 % ; zéro ; zéro ; une exécution reprise après une panne (NFR-014) conserve son identifiant de trace ; traces conservées 7 jours comme les journaux détaillés (DD-019). | globale |
| NFR-060 | observabilite | Skwad doit exposer un point de vérification de santé qui signale l'indisponibilité de chacune de ses dépendances. | ≤ 60 s ; état global uniquement sans authentification (NFR-032), détail par dépendance réservé à l'opérateur plateforme authentifié. | globale |
| NFR-061 | utilisabilite | Skwad doit présenter en français et en anglais tous les textes de son interface web et tous les messages qu'il publie sur les canaux. | 100 % ; 100 % ; zéro dans chaque langue. | globale |
| NFR-062 | utilisabilite | Les contenus produits par les agents et publiés sur les canaux doivent être rédigés dans la langue du projet. | ≥ 95 %. | globale |
| NFR-065 | accessibilite | L'interface web de Skwad ne doit présenter aucune violation des critères WCAG 2.2 de niveau A sur les parcours critiques des personas. | Zéro. | globale |
| NFR-010 | compatibilite | Une définition de l'usine valide pour une version majeure du schéma doit rester activable sans modification par toutes les versions de Skwad qui prennent en charge cette version majeure. | Zéro refus à version majeure de schéma identique ; une version majeure retirée est annoncée dans les notes de version au moins une version mineure de Skwad à l'avance. | globale |
| NFR-023 | compatibilite | Toute action disponible dans l'interface web doit l'être par l'API publique documentée de Skwad, et les événements des exécutions doivent être diffusés en continu par cette API. | 100 % ; événement diffusé dans le délai de NFR-001. | globale |
| NFR-037 | compatibilite | Toutes les capacités MUST de l'usine doivent fonctionner avec GitHub Copilot SDK et avec Claude Agent SDK, sans que l'un des deux soit requis. | 100 % des cas réussis avec chacun des deux environnements déclaré seul. | globale |
| NFR-038 | compatibilite | L'usine doit pouvoir utiliser des modèles exécutés localement sans dépendance à un fournisseur cloud. | Au moins une interface HTTP de complétion conversationnelle standard de fait, configurable par URL de point d'accès ; zéro requête vers un fournisseur cloud. | globale |
| NFR-040 | compatibilite | L'usine ne doit ni dépasser un quota ou un plafond déclaré, ni contourner une limite signalée par un fournisseur, ni utiliser le compte d'une autre équipe. | Zéro pour chacune des trois mesures. | globale |
| NFR-063 | compatibilite | Skwad doit permettre de mener depuis GitHub.com et depuis Slack les parcours de soumission, de clarification, de notification et de validation d'une intention. | 100 % sur GitHub.com et 100 % sur Slack ; zéro. | globale |
| NFR-064 | compatibilite | Skwad ne doit exiger aucune modification du pipeline d'intégration et de déploiement de l'équipe ni en modifier les fichiers. | Zéro ; zéro ; interaction limitée aux branches, demandes de fusion, commentaires, statuts et vérifications, événements du dépôt et réexécution des vérifications par l'API de la forge (FR-106). | globale |
| NFR-024 | portabilite | Un opérateur plateforme doit pouvoir installer Skwad en auto-hébergement sur un hôte unique en 60 min au plus. | ≤ 60 min. | globale |
| NFR-025 | portabilite | Skwad doit être déployable sur un cluster Kubernetes, les environnements d'exécution des agents et les démonstrations étant alors créés comme des charges de travail isolées du cluster. | Déploiement réussi ; zéro écart à NFR-017 et NFR-019. | globale |

## Contraintes

| ID | Contrainte | Imposée par |
|---|---|---|
| CON-001 | Le backend de Skwad est développé en .NET. | Décision du sponsor (DD-007). |
| CON-002 | Au MVP, les environnements d'exécution des agents et les démonstrations provisionnées par Skwad sont des conteneurs du moteur de conteneurs de l'hôte Skwad. | Décision du sponsor (DD-027). |

## Décisions produit

| ID | Décision | Justification | Décidé par |
|---|---|---|---|
| DD-001 | Le PRD est rédigé en français. | Continuité avec le BRD (BRD_DD-001) et langue de travail du sponsor. | SH-01 |
| DD-002 | Le PRD détaille le MVP (2027-01-26) ; la 1.0 (2027-04-26) est esquissée dans le cadrage de release et sera détaillée dans une révision ultérieure du PRD. | Échéance de planification du MVP (BRD_RES-004 au 2026-10-31) et volume du BRD (139 FR). | SH-01 |
| DD-003 | Le PRD structure le MVP en épics (`EP-###`) portant des exigences produit propres (`FR-###`, `NFR-###`, `AC-###`), chacune tracée vers les exigences du BRD. | Passer d'exigences métier à des capacités produit planifiables, sans dupliquer le BRD. | SH-01 |
| DD-004 | Les références au BRD utilisent des familles préfixées `BRD_` (`BRD_FR-###`, `BRD_NFR-###`, `BRD_AC-###`, `BRD_BR-###`, `BRD_CON-###`, `BRD_DD-###`, `BRD_OQ-###`, `BRD_RES-###`) ; les objectifs métier restent `BG-###`. | Conformité au schéma d'identifiants (préfixe sans tiret interne) et absence de collision avec les identifiants du PRD. | SH-01 |
| DD-005 | Le BRD approuvé fait autorité : aucune exigence du PRD ne contredit une règle métier, une contrainte ou une exigence MUST du BRD ; tout écart est consigné comme question ouverte et arbitré explicitement. | Préserver l'autorité du BRD signé (handoff `BRD-2026-Q3-001-handoff-20260930T115500Z`). | SH-01 |
| DD-006 | Le PRD ne cite aucun produit d'inspiration ; il nomme seulement les plateformes imposées par les contraintes du BRD. | Continuité avec BRD_DD-002. | SH-01 |
| DD-007 | Le backend de Skwad est développé en .NET et soumis au profil de qualité .NET de skraft-plugin. | Choix technologique du sponsor ; Skwad doit atteindre le niveau de qualité qu'il impose à ses livraisons. | SH-01 |
| DD-008 | Au MVP, l'usine prend en charge le code .NET et TypeScript ; Java suit à la 1.0 ; les autres langages sont priorisés dès la 1.0 livrée. | Continuité avec le BRD (BRD_NFR-001, BRD_NFR-002, BRD_NFR-003) ; volonté du sponsor d'étendre rapidement les langages. | SH-01 |
| DD-009 | Le profil TypeScript reprend tous les seuils de skraft-plugin ; les seuils provisoires de BRD_NFR-002 deviennent définitifs. | Même exigence de qualité quel que soit le langage livré. Clôt le volet seuils de BRD_OQ-008. | SH-01 |
| DD-010 | Capacité au MVP : au moins 20 exécutions simultanées par projet et 50 par instance ; à la 1.0 : au moins 100 par instance. La capacité repose sur plusieurs comptes d'IA par fournisseur. | Besoin du sponsor d'enchaîner de nombreuses exécutions ; les cibles dépassent BRD_NFR-010 (20) et BRD_NFR-046 (50), qui restent satisfaites. | SH-01 |
| DD-011 | Configuration de référence des mesures : hôte Skwad de 8 vCPU, 32 Go de RAM et 256 Go de SSD ; application de référence .NET en couches (API web, base relationnelle, environ 50 000 lignes, environ 1 000 tests). | Configuration courante du marché. Clôt BRD_OQ-018. | SH-01 |
| DD-012 | Pour une intention traitée par des processus enchaînés, l'indicateur principal de délai part de l'intention d'origine et va jusqu'à la mise en production du dernier changement de code qui en découle ; un indicateur secondaire mesure chaque élément de suivi, de son étiquetage à sa mise en production. | Garder BG-001 centré sur le besoin exprimé, tout en rendant visible le délai de chaque élément. Clôt BRD_OQ-027. | SH-01 |
| DD-013 | Le délai d'attente par défaut des vérifications d'intégration continue de l'équipe est de 30 min, configurable par projet. Il ne s'applique pas aux délais des étapes agent, traités par BRD_FR-028 et BRD_FR-085. | Choix du sponsor. Clôt BRD_OQ-029. | SH-01 |
| DD-014 | Les seuils de latence du BRD sont conservés : chronologie p95 ≤ 2 s et démonstration p90 ≤ 15 min, mesurés sur la configuration de DD-011. | Aucun ajustement demandé par le sponsor. | SH-01 |
| DD-015 | La définition de l'usine (processus, instructions des agents, affectation des modèles, quality gates, limites et paramètres des projets) est déclarée dans un ou plusieurs fichiers texte versionnés dans Git, qui font foi. L'interface web l'affiche et, à la 1.0, la modifie en produisant des changements de ces fichiers (BRD_FR-019). Le schéma des fichiers est propre à Skwad (BRD_CON-008). | Demande du sponsor d'une usine entièrement configurable. Git apporte le versionnement, l'attribution, la traçabilité et la restauration exigés par BRD_BR-008. Au MVP, l'interface se limite à la consultation. | SH-01 |
| DD-016 | La définition de l'usine réside dans un dépôt Git dédié à chaque équipe, distinct des dépôts des projets. Elle s'assemble sur trois niveaux (Skwad, équipe, projet), le plus précis l'emportant. Le graphe de chaque processus est écrit en DOT et les paramètres en YAML (révisé par DD-035), les instructions des agents en Markdown, et les skills sont des répertoires contenant un fichier `SKILL.md`. La commande de validation hors instance est livrée au MVP. | Réponses du sponsor du 2026-10-02 (questions 3.a à 3.d). Le dépôt dédié tient la définition hors de portée des agents sans avoir à la retirer de leur espace de travail (BRD_BR-003, BRD_BR-006). La commande de validation permet de vérifier un changement avant de l'intégrer. | SH-01 |
| DD-017 | Arbitrages d'EP-004 : une demande d'un auteur non habilité est refusée avec un motif publié (FR-005) ; relancer une demande terminée crée une nouvelle intention liée à la précédente (FR-012) ; au MVP, un échec de publication est seulement signalé sur la page de l'intention (FR-013) ; le formulaire web comporte uniquement le projet et une description en texte libre (FR-003) ; fermer l'issue ou supprimer le message source n'arrête pas l'intention, l'arrêt reste une action explicite (FR-031). L'interprétation de DD-013 est confirmée. | Réponses du sponsor du 2026-10-02 (questions 1.a à 1.e et 2.a). | SH-01 |
| DD-018 | Profil d'analyse statique de sécurité : sur le code ajouté ou modifié, 100 % des constats résolus dans les couches domaine et application, au moins 80 % dans les autres couches, et dans tous les cas zéro constat de sévérité élevée ou critique, sur un profil couvrant au minimum l'OWASP Top 10. | Réponse du sponsor du 2026-10-02 (question 4.a), sur le modèle cœur/frontières des profils de qualité ; le plancher de BRD_NFR-006 est conservé. Clôt BRD_OQ-011. | SH-01 |
| DD-019 | Conservation par défaut : 7 jours pour les journaux détaillés et les prompts ; 1 an pour les dossiers de preuves et le journal d'audit. | Réponse du sponsor du 2026-10-02 (question 4.b), appliquée aux données les plus volumineuses et les plus sensibles. BRD_NFR-045 (MUST) impose au moins 1 an pour l'audit ; les dossiers de preuves restent nécessaires au contrôle indépendant de GOAL-003. Clôt BRD_OQ-014. | SH-01 |
| DD-020 | Fenêtre de mesure de GOAL-001 : période fixe de 14 jours, du 2027-01-26 au 2027-02-08 inclus, commune à toutes les équipes pilotes. | Réponses du sponsor du 2026-10-02 (questions 4.c et 5.c) ; une période commune rend les équipes comparables et débute avec la fenêtre de GOAL-003. | SH-01 |
| DD-021 | Arbitrages des processus de référence : boucle de correction bornée par défaut à 3 itérations, modifiable par équipe ou projet (FR-032) ; au MVP, sélection du processus par les seuls libellés de l'issue GitHub, sans classification par un agent (FR-036) ; une anomalie non reproductible renvoie l'intention en clarification au lieu de la déclarer en échec (FR-035) ; le test de reproduction est protégé contre l'étape de correction (FR-034). | Réponses du sponsor du 2026-10-02 (questions 6.a à 6.c). | SH-01 |
| DD-022 | Arbitrages d'EP-006 : seules les réponses d'un porteur d'intention de l'équipe sont prises en compte, une réponse dans le fil Slack n'ayant pas besoin de mentionner l'application (FR-039) ; la clarification est bornée par défaut à 3 tours, modifiable par équipe ou projet, sans expiration au MVP (FR-040). | Réponses du sponsor du 2026-10-02 (questions 7.a et 7.b). | SH-01 |
| DD-023 | Un critère d'acceptation sans source dans l'intention ou les réponses est écarté de la spécification et affiché comme « critère écarté » sur la page de l'intention (FR-042) ; un critère qu'aucun scénario exécutable ne peut vérifier renvoie l'intention en clarification, sans nouvelle tentative de dérivation (FR-045). | Réponses du sponsor du 2026-10-02 (questions 7.c et 7.d, option 1). L'usine n'élargit pas la demande et ne tient pas pour vérifié un critère qui ne l'est pas (BRD_BR-001, BRD_BR-005). | SH-01 |
| DD-024 | Arbitrages d'EP-007 : statut « en attente » pour une exécution placée en file (FR-047) ; la reprise d'une exécution en échec ouvre une nouvelle série de boucles de correction et est inscrite à l'audit (FR-049) ; tout porteur d'intention de l'équipe peut arrêter une exécution, comme le concepteur d'usine et l'opérateur plateforme (FR-052) ; plafond de concurrence de l'instance fixé par l'opérateur, 50 par défaut (FR-054). | Réponses du sponsor du 2026-10-02 (questions 8.a à 8.d). | SH-01 |
| DD-025 | Arbitrages d'EP-005 : les valeurs des secrets sont administrées dans Skwad par le concepteur d'usine, par équipe ou par projet, et ne sont plus jamais réaffichées (FR-057) ; un secret manquant suspend l'exécution, reprise possible après sa création (FR-058) ; l'environnement d'une exécution suspendue est libéré puis recréé à la reprise (FR-060). | Réponses du sponsor du 2026-10-02 (questions 9.a à 9.c). | SH-01 |
| DD-026 | Les pratiques de deux solutions open source de référence servent de base de comparaison (recherche `build-01`), sans qu'aucune soit nommée ni qu'aucun élément en soit repris. En découlent : effort de raisonnement par étape (FR-018), validation hors ligne et connectée (FR-027), rôle et profil d'outils par étape (FR-081), résultat structuré des étapes (FR-082) ; et l'adoption des propositions 10.b (FR-067), 10.d (FR-072) et 10.e (FR-074), appuyées par ces pratiques. | Demande du sponsor du 2026-10-02 de prendre ces solutions comme référence et de n'être consulté que sur les doutes. | SH-01 |
| DD-027 | Arbitrages des écarts relevés par la recherche `build-01` et des questions 10.a, 10.c, 10.f. Au MVP : règles d'affectation des modèles par portée (FR-083), import de fragments de processus (FR-084), budget par étape (FR-085), traitement configurable de l'échec d'une étape (FR-086), API publique complète avec flux d'événements (NFR-023), environnements d'agents en conteneurs sur l'hôte Skwad (CON-002). À la 1.0 : outils externes par étape, appel de sous-processus, étapes parallèles, niveau « instance » de bibliothèques partagées, pause et consignes en cours d'exécution, retour à une étape antérieure, bacs à sable distants, déploiement Kubernetes (NFR-025), autres environnements d'agents par protocole standard. Hors MVP : autres canaux et webhooks ; exécutions planifiées exclues (BRD_BR-014). Propositions de FR-064, FR-071 et FR-077 confirmées. Kubernetes confirmé à la 1.0 le 2026-10-17 (question 12.a) : NFR-025 vaut pour la 1.0 et CON-002 (conteneurs sur l'hôte Skwad) pour le MVP. | Réponses du sponsor du 2026-10-02 (questions 11.a à 11.l, 10.a, 10.c, 10.f) et du 2026-10-17 (question 12.a). | SH-01 |
| DD-028 | Arbitrages d'EP-013 à EP-015, EP-017, EP-001 et EP-008 : recommandations des questions 13.a à 16.k adoptées sans exception. Principaux points : demande de fusion en brouillon au premier commit, passée prête juste avant la sollicitation humaine (FR-087, FR-089) ; démonstration à accès authentifié par Skwad, détruite au plus tard 7 jours après sa mise à disposition, 20 démonstrations actives par défaut sur l'hôte (FR-097, FR-100, FR-101) ; au-delà du délai d'attente de la CI de l'équipe, signalement et poursuite de l'attente (FR-104) ; commit de fusion par défaut et intégration de la branche cible par fusion (FR-108, FR-111) ; statut `skwad/validation-humaine` publié dans les deux modes de fusion (FR-115) ; boutons Slack, commandes strictes et préfixe `/skwad` sur GitHub, décision non modifiable et demande sans expiration (FR-122 à FR-124) ; motif de rejet composé d'une catégorie et d'un texte (FR-133) ; relance tous les 2 jours ouvrés par défaut (FR-140) ; authentification OIDC ou compte local avec second facteur (FR-150) ; rôles par équipe cumulables, opérateur plateforme au niveau de l'instance (FR-154, FR-155) ; association des comptes par OAuth et identité Git issue du compte GitHub (FR-159 à FR-161) ; niveaux de modèles fournis par Skwad (FR-176) ; attestation de conformité obligatoire et comptes d'organisation seulement (FR-178, FR-179) ; un compte d'IA par étape, jamais de renvoi d'une requête refusée avec un autre compte (FR-182 à FR-184) ; suspension après 60 min d'attente d'un compte (FR-186). Détail de chaque arbitrage : [skwad-prd-decisions.md](./skwad-prd-decisions.md). | Réponse du sponsor du 2026-10-19 : adoption de toutes les recommandations. | SH-01 |
| DD-029 | Arbitrages d'EP-009 à EP-011, EP-021, EP-018 à EP-020, EP-016, des NFR restantes et de la liste de repli : recommandations des questions 17.a à 22.n adoptées sans exception. Principaux points : budget par exécution obligatoire, budgets d'équipe et de projet au mois civil, USD seulement, budgets et barème lus dans la version active à chaque contrôle (FR-206, FR-203, FR-204, FR-207, seule exception au gel de FR-024) ; coût mesurable requête par requête, sinon « coût non mesurable » (FR-208) ; journal d'étape en direct (NFR-042) ; analyse d'amélioration déclenchée par 3 rejets de même catégorie sur une version de processus ou à la demande, sans calendrier, budget de 5 USD, 1er mois d'usage compté depuis la première intention (FR-219 à FR-224, GOAL-006) ; mise en production datée par le déploiement GitHub vers l'environnement de production déclaré, à défaut par la fusion après 14 jours ; commit externe détecté par le registre de provenance (FR-243 à FR-247, FR-254) ; signal d'adoption activé par l'opérateur après aperçu, GOAL-005 mesuré sur les signaux de janvier complétés par les données communiquées par les pilotes (FR-272 à FR-280) ; ASVS 5.0.0 niveau 1, CloudEvents, OpenMetrics et traces OTLP au MVP, interface en français et en anglais (NFR-054 à NFR-062) ; liste de repli de BRD_OQ-024 et critère de déclenchement de BRD_DD-047 (revues du 2026-12-01, du 2026-12-15 et du 2027-01-05, gel au 2027-01-12). Détail de chaque arbitrage : [skwad-prd-decisions.md](./skwad-prd-decisions.md). | Réponse du sponsor du 2026-10-19 : adoption de toutes les recommandations. Clôt BRD_OQ-024. | SH-01 |
| DD-030 | Arbitrages de fin de Build (questions 23.a à 23.d) : aucune exigence ajoutée entre le gel du 2027-01-12 et le MVP du 2027-01-26, la période servant aux campagnes finales, à la correction des anomalies et à l'intégration des équipes pilotes ; FR-230 à FR-232, FR-234 à FR-236 et FR-238 rattachées à l'entrée 11 de la liste de repli, BRD_FR-062 étant réalisée par FR-019, FR-020, FR-024, FR-166 et FR-239 ; l'observateur est un rôle de consultation sans persona propre ; le squelette du lot L1 utilise l'environnement d'agents dont la remontée des coûts requête par requête est vérifiée en premier, la vérification de BRD A-007 étant avancée au lot L1. Détail de chaque arbitrage : [skwad-prd-decisions.md](./skwad-prd-decisions.md). | Réponses du sponsor du 2026-10-19 (recommandations adoptées). | SH-01 |
| DD-031 | Arbitrages de la revue qualité de Validate (questions 24.a à 24.l) : GOAL-002 et GOAL-004 évalués du 2027-01-26 au 2027-02-24 inclus ; BRD_BR-011 respectée au MVP en refusant toute action à effet externe irréversible hors de celles de l'usine (FR-281), plan des effets à la 1.0 ; purge des journaux détaillés et des prompts à 7 jours dès le MVP (NFR-012) ; redéploiement d'une démonstration expirée à la demande du porteur (FR-282) ; règles implicites des champs descriptifs promues en exigences ; registre détaillé des arbitrages dans [skwad-prd-decisions.md](./skwad-prd-decisions.md) ; avancement partiel de BRD_FR-013 confirmé (FR-021) ; CON-002 maintenue pour le MVP et contraintes réglementaires suivies avec BRD_OQ-005 et BRD_OQ-019 ; lien nominatif obligatoire pour une démonstration sur l'infrastructure de l'équipe (FR-098) ; accessibilité WCAG 2.2 niveau A au MVP (NFR-065) ; dérogation W-001 pour les approbateurs technique et qualité ; mutants équivalents exclus seulement s'ils sont déclarés, justifiés et confirmés par un agent juge (NFR-007, NFR-008). | Réponses du sponsor du 2026-10-19 aux constats `PRD_STANDARD_FINDINGS_V1` de la revue de Validate (recommandations adoptées). | SH-01 |
| DD-032 | Corrections de la revue qualité de Finalize (constats `req-qual-001` à `req-qual-008` du rapport `finalize-v0.18.0`) : FR-281 à FR-294 placées dans les lots L1 à L4 ; justification action par action de BRD_BR-011 au MVP et risque résiduel RSK-031 ; étapes agent de clarification et de dérivation soumises aux budgets d'étape, de projet et d'équipe, leur coût imputé à l'intention (FR-294) ; mesure de GOAL-006 en cas de rétrogradation du rang 11 ; NFR-012 limitée aux journaux détaillés et aux prompts (MUST, MVP) et NFR-066 pour les autres catégories (SHOULD, 1.0) ; motif du statut « en attente » porté par FR-047 et AC-070 ; lignes ajoutées à la matrice des rôles. | Constats de la revue de Finalize ; corrections confirmées par le sponsor lors de l'approbation du 2026-10-19, dont FR-294 et NFR-066. | SH-01 |
| DD-033 | Le PRD, jamais utilisé depuis son approbation, est repris en brouillon (1.1.0-draft.1) et modifié directement, à la suite du BRD 1.2.0-draft.1. La restriction des modèles par zone d'hébergement et la qualification des obligations européennes sortent du cadrage de la 1.0 ; l'avertissement de domaine réglementé d'EP-016 est conservé. | Décision du sponsor du 2026-11-14 (BRD_DD-060). | SH-01 |
| DD-034 | Skwad exécute les processus avec son propre moteur d'exécution, développé en .NET (CON-001). Le moteur possède la boucle d'exécution, les sessions d'agent et le journal ; les environnements d'exécution d'agents (BRD_CON-006) sont des adaptateurs qui exécutent un tour d'agent à sa demande et ne possèdent ni session ni journal. Aucun mécanisme d'orchestration d'un outil hôte tiers n'est requis. | Décision du sponsor du 2026-11-14 (BRD_DD-061). Un seul journal, un seul modèle d'événements et un seul chemin de permissions, quel que soit l'environnement d'agents ; l'exécution devient observable étape par étape. | SH-01 |
| DD-035 | Le graphe d'un processus (FR-016) est déclaré dans un fichier DOT : la forme d'un nœud donne son type (départ, fin, étape agent, commande déterministe, décision humaine, condition, départ en parallèle, jonction, appel d'un autre processus) et ses attributs nomment l'agent, le skill et la classe de modèle. Une arête porte soit une issue attendue, soit une condition sur les champs déclarés du résultat (FR-082). Chaque arête de retour porte une borne d'itérations obligatoire, et le moteur plafonne en plus le nombre de visites d'une étape par exécution. Une étape peut être marquée comme porte de fin : l'exécution ne se termine en succès que si elle a réussi. Aucun prompt ni nom de modèle n'y figure : les instructions restent en Markdown (FR-017) et l'affectation des modèles en YAML (FR-018, FR-083). Le dialecte est propre à Skwad (BRD_CON-008). Révise DD-016 et FR-014. | Décision du sponsor du 2026-11-14 : le graphe DOT est déjà la base de travail du référentiel de craft. Les arêtes expriment les boucles, le différentiel se relit dans une demande de fusion et le fichier se dessine sans outil propre. | SH-01 |
| DD-036 | Le journal d'une exécution est en ajout seul et fait foi ; la base de données n'en est qu'une projection pour les listes, la chronologie, les coûts et la recherche. Chaque étape y enregistre son entrée, son résultat, son coût et, à sa fin, un point de reprise : la révision de la branche dédiée qui contient son travail. La reprise (FR-049, FR-060) remet l'espace de travail à la révision du dernier point de reprise, réutilise le résultat enregistré des étapes terminées et ne réexécute que l'étape interrompue et les suivantes. Chaque exécution d'une étape a son propre identifiant, distinct du nombre de visites et du nombre de tentatives : une reprise ajoute une exécution, elle ne réécrit pas l'histoire. Une étape peut être déclarée « toujours réexécutée à la reprise » lorsque sa réussite ne garantit pas la validité de ce qu'elle a produit. Une étape dont l'effet externe a pu avoir lieu n'est jamais rejouée sans décision humaine. | Décision du sponsor du 2026-11-14 (BRD_DD-061). Reprendre sans repayer les agents, et reconstruire tout état affiché à partir d'une seule source. | SH-01 |
| DD-037 | Les garanties sont portées par le moteur, pas par le graphe. Chaque action d'un agent traverse, dans cet ordre : les contrôles déclarés par la définition de l'usine, les garde-fous du moteur, la permission, puis l'isolation. Un contrôle déclaré peut refuser une action ou en restreindre les arguments, jamais accorder ce qu'un garde-fou refuse. La permission n'est jamais une question posée à un humain (BRD_BR-001) : une action hors du profil d'outils de l'étape (FR-081) est refusée, et l'agent en reçoit le motif. Lorsqu'un environnement d'agents exécute lui-même ses outils, le moteur garantit seulement le refus d'une action avant son exécution ; la restriction des arguments et le filtrage des résultats ne valent que pour les outils que le moteur exécute. La suite de conformité (NFR-037) vérifie ce refus pour chaque environnement. Les actions à effet externe (poussée, demande de fusion, fusion) sont des opérations du moteur, qui vérifie lui-même le verdict et la décision humaine requis. | Décision du sponsor du 2026-11-14 (BRD_DD-061). Une copie modifiée d'un processus ne peut contourner aucune règle métier. | SH-01 |
| DD-038 | Le résultat de chaque étape agent est contraint par un schéma déclaré (FR-082) et validé par le moteur, que l'environnement d'agents sache ou non imposer une sortie structurée. Une réponse hors schéma donne lieu à un nombre borné de tours de correction dans la même session (2 par défaut), puis met l'étape en échec ; aucune transition ne dépend d'un texte libre. Le verdict d'une revue par lectures indépendantes est calculé par le moteur à partir des constats des relecteurs et de leur vérification par un agent distinct ; aucun agent ne le prononce. | Décision du sponsor du 2026-11-14, reprise de la règle de verdict du référentiel de craft. Le flux reste déterministe même quand le contenu ne l'est pas. | SH-01 |
| DD-039 | Le référentiel skraft-plugin s'exécute nativement sur le moteur : ses agents, ses skills et leur enchaînement sont repris tels quels dans la définition fournie par Skwad (FR-015) ; ses scripts d'état, son serveur d'outils et son intégration aux orchestrations d'outils hôtes ne le sont pas. | Décision du sponsor du 2026-11-14 (BRD_DD-061) : Skwad devient la base d'exécution du référentiel. | SH-01 |
| DD-040 | Le découpage du MVP en contextes bornés, avec leurs agrégats, commandes, requêtes et événements, est tenu dans un document compagnon, `skwad-prd-domain-model.md`. Ce document ne crée aucune exigence : chaque élément renvoie à un épic, et le PRD fait foi en cas d'écart. | Demande du sponsor du 2026-11-14 : préparer le découpage en modules et la séparation des commandes et des requêtes sans alourdir le PRD. | SH-01 |
| DD-041 | Le découpage des épics en stories suit les skills `backlog-slicing` et `story-elaboration` du référentiel skraft. Le PRD prépare ce découpage dans la section « Préparation du découpage des épics » : résultat, contrôles de fin et fil traceur de chaque épic, tranches des épics denses et questions de cadrage (QC-01 à QC-06). | Demande du sponsor du 2026-11-14 : préparer le découpage dès le PRD pour que la carte des stories soit vérifiable mécaniquement (couverture de chaque FR, un fil traceur par épic, dépendances réelles seulement). | SH-01 |
| DD-042 | Un épic EP-000 « Socle de la plateforme et moteur d'exécution » est créé et construit avant tous les autres : il réalise CON-001, CON-002, NFR-009, NFR-023 et DD-034 à DD-037, sans exigence BRD MUST. Pour le découpage, seul l'ordre des lots L1 à L6 est repris : leurs dates sont indicatives et les jalons du backlog n'ont pas d'échéance. Tranche QC-01 et QC-02. | Réponses du sponsor du 2026-11-14 : le socle mérite son épic, et les dates des lots, déjà dépassées pour L1, ne pilotent pas le découpage. Les échéances de BRD_CON-004 ne sont pas modifiées par cette décision. | SH-01 |
| DD-043 | Chaque NFR du PRD est rattachée à un seul épic, celui dont les stories la vérifient ; les NFR transverses (qualité du code de Skwad, résilience, API, installation, authentification, observabilité, bilinguisme, accessibilité, capacité) sont rattachées à EP-000. La table figure dans « Préparation du découpage des épics ». Tranche QC-04. | Réponse du sponsor du 2026-11-14. La couverture de chaque épic doit lister les NFR et les contraintes qui le lient avant le découpage en stories. | SH-01 |
| DD-044 | Les épics sont numérotés dans leur ordre de construction, et les quatre épics les plus denses sont découpés en nouveaux épics. Correspondance, ancien → nouveau : EP-011 → EP-001 ; EP-003 → EP-002 (définition de l'usine) et EP-003 (processus de référence) ; EP-001 → EP-004 ; EP-005 inchangé ; EP-002 → EP-006 ; EP-004 → EP-007 ; EP-012 → EP-008 ; EP-009 → EP-009 (chronologie et journaux), EP-010 (coûts et budgets) et EP-011 (contrôle, suspension, reprise) ; EP-006 → EP-012 ; EP-007 → EP-013 (demande de fusion et démonstration), EP-014 (intégration continue de l'équipe et intégrité de la fusion) et EP-015 (mode fusion par l'équipe) ; EP-014 → EP-016 ; EP-008 → EP-017 ; EP-013 → EP-018 (délai), EP-019 (provenance) et EP-020 (indicateurs de l'équipe) ; EP-010 → EP-021. Les identifiants `FR`, `NFR` et `AC` ne changent pas. Une mention de l'ancien épic entier est devenue une plage (par exemple « EP-013 à EP-015 »). Tranche QC-03. | Réponse du sponsor du 2026-11-14 : de nouveaux épics plutôt que des tranches, et une numérotation cohérente avec l'ordre. Le PRD n'ayant pas encore servi, aucun backlog ne dépend des anciens identifiants. | SH-01 |
| DD-045 | Ordre des canaux dans le découpage : GitHub d'abord, l'interface web aussitôt après, Slack en dernier. Chaque épic qui sert plusieurs canaux livre sa partie commune, puis GitHub (fil traceur), puis l'interface web, puis Slack. Slack reste dans le périmètre du MVP (BRD_CON-005). La liste de repli et le contenu des lots, qui placent encore la soumission web en zone de coupe, sont à réviser (QC-07). Tranche QC-05. | Réponse du sponsor du 2026-11-14 : il faut une interface de bureau pour visualiser ce que fait l'usine avant d'ouvrir un second canal de conversation. | SH-01 |
| DD-046 | Dans EP-008, le contrat d'adaptateur d'un environnement d'exécution d'agents (DD-034) est la première story ; chaque environnement fait ensuite l'objet d'une story distincte, vérifiée par la suite de conformité. Tranche QC-06. | Réponse du sponsor du 2026-11-14. Chaque environnement fonctionne et se vérifie sans l'autre ; le squelette du lot L1 n'en utilise qu'un. | SH-01 |
| DD-047 | Toute vue de visualisation de Skwad (graphe d'un processus, graphe et chronologie d'une exécution, file des décisions, page d'une livraison, indicateurs) est construite pour s'afficher à deux endroits : dans l'interface web de Skwad et comme canvas de l'application GitHub Copilot. Une vue ne dépend que de l'API publique (NFR-023). EP-000 livre la coquille commune aux deux. Les exigences correspondantes restent à écrire (QC-08). | Demande du sponsor du 2026-11-14 : les utilisateurs de l'application GitHub Copilot visualisent l'usine sans quitter leur outil. | SH-01 |
| DD-048 | DD-035 à DD-038 sont précisées après relecture, le 2026-11-14, de la documentation et du code publics de trois solutions open source de référence dans leur état du 2026-11-13 : types de nœuds complets, conditions d'arête et porte de fin (DD-035) ; point de reprise lié à une révision du code, identifiant d'exécution d'étape et étape toujours réexécutée (DD-036) ; permission sans question à un humain et limite des contrôles sur les environnements qui exécutent leurs propres outils (DD-037) ; tours de correction d'un résultat hors schéma (DD-038). Le calcul du verdict de revue par le moteur ne vient d'aucune des trois : il est propre à Skwad et à son référentiel de craft. Deux écarts restent à arbitrer (QC-09, QC-10). | Demande du sponsor du 2026-11-14 de vérifier la proposition sur ces références. Aucune n'est nommée et aucun élément n'en est repris (BRD_DD-002, DD-006, BRD_CON-008). | SH-01 |
| DD-049 | Les étapes parallèles et l'appel d'un processus par un autre sont livrés au MVP (FR-295 à FR-298, AC-444 à AC-451), dans EP-002 pour leur déclaration et EP-007 pour leur exécution, au lot L2 ; DD-027, qui les plaçait à la 1.0, est révisée sur ces deux points. Deux limites au MVP : les branches parallèles sont en lecture seule, et un processus appelé n'en appelle aucun autre ; les branches en écriture et les appels sur plusieurs niveaux restent à la 1.0. Le MVP couvre 87 exigences BRD MUST. Les différenciateurs rappelés dans le contexte produit suivent le BRD 1.2.0-draft.3. Tranche QC-09 et QC-10. | Décision du sponsor du 2026-11-14 (BRD_DD-062). L'enchaînement du référentiel de craft (DD-039) lance ses relecteurs en parallèle et appelle sa revue comme un processus à part ; ses relecteurs ne modifient rien, ce qui rend la limite en lecture seule sans effet sur lui. | SH-01 |
| DD-050 | La pause (FR-299), les consignes de pilotage (FR-300, FR-301) et l'arrêt global des exécutions avec blocage des démarrages (FR-302, FR-303) sont spécifiés pour la 1.0 dans EP-007, sans changer le périmètre ni les lots du MVP. La pause libère la place de concurrence et prend effet à la fin de l'étape en cours ; sa reprise redemande une place comme un démarrage. Une consigne n'est remise qu'aux agents producteurs : dérivation des scénarios, relecteurs et commandes déterministes n'en reçoivent jamais. Les plafonds de concurrence, la file et les blocages sont portés par un seul agrégat `RunAdmission` par instance ; l'arrêt global est un processus qui émet un `StopRun` par exécution ; la portée « hôte d'exécution » remplace « nœud » (DD-035). Commandes et événements ajoutés au [modèle de domaine](./skwad-prd-domain-model.md) (DM-05 tranché). | Besoins issus des maquettes des écrans Exécution et Flotte (2026-11-14) ; l'arrêt global s'appuie sur BRD_FR-144 (BRD_DD-063). L'indépendance des relecteurs protège la valeur de preuve du verdict (FR-029). | SH-01 |

## Règles métier à faire respecter

Les règles automatisées doivent pouvoir évoluer sans réécrire le produit : la conception en tiendra compte.

| ID | Règle | Type | Application | Automatisation |
|---|---|---|---|---|
| BR-001 | Aucun humain n'écrit ni ne modifie le code ou les livrables documentaires produits par l'usine ; les interventions humaines se limitent à la formulation de l'intention et à la validation du résultat. | comportement | stricte | à_décider |
| BR-002 | Aucun changement produit par l'usine n'est mis en production sans validation humaine explicite du résultat. | comportement | stricte | à_décider |
| BR-003 | Les scénarios et critères de validation qui jugent une livraison sont produits et exécutés indépendamment des agents qui la produisent et restent inaccessibles à ces agents. | comportement | stricte | à_décider |
| BR-004 | Une décision humaine sans réponse, ambiguë ou émise par une personne non habilitée ne vaut jamais approbation (échec fermé). | comportement | stricte | à_décider |
| BR-005 | Aucune livraison n'est proposée à la validation humaine ni livrée tant qu'un quality gate obligatoire présente un échec introduit par le changement ou que son dossier de preuves est incomplet ; les échecs déjà présents avant le changement sont classés « hérités », signalés dans le dossier de preuves et ne bloquent pas ; un résultat « non vérifiable » ne vaut jamais « conforme ». | comportement | stricte | à_décider |
| BR-006 | Un agent ne modifie ni les tests, scénarios et critères qui jugent son travail, ni les définitions de pipeline de l'équipe, et n'affaiblit aucun test existant, sauf demande explicite de la spécification. | comportement | stricte | à_décider |
| BR-007 | Toute exécution est bornée par un budget d'IA et par des limites d'itérations ; aucun dépassement n'est silencieux. | comportement | stricte | à_décider |
| BR-008 | Toute modification de l'usine (processus, instructions, affectation des modèles), notamment issue de la boucle d'apprentissage, est versionnée, attribuée, traçable et réversible, et n'est appliquée qu'après approbation du concepteur d'usine. | comportement | stricte | à_décider |
| BR-009 | L'usine ne présente jamais comme livré, conforme ou validé un résultat qui ne l'est pas ; le statut d'une exécution et le verdict de sa livraison sont distincts. | comportement | stricte | à_décider |
| BR-010 | Toute action humaine et toute décision automatique de l'usine sont attribuées à un auteur identifié et enregistrées. | comportement | stricte | à_décider |
| BR-011 | Toute action de l'usine à effet externe irréversible est précédée d'un plan de ses effets, validé avec le livrable qui le produit ; si le plan recalculé au moment de l'application diffère du plan validé, l'action n'a lieu qu'après une décision explicite du porteur de l'intention ou d'un délégué désigné, et une absence de réponse l'annule. | comportement | stricte | à_décider |
| BR-012 | Un agent qui juge une livraison (revue, validation) ne la modifie pas ; toute modification constatée pendant le jugement invalide le verdict. | comportement | stricte | à_décider |
| BR-013 | La révision intégrée à la branche cible est toujours celle qui est couverte par le dossier de preuves et par l'acceptation humaine enregistrée ; toute différence invalide l'acceptation. | comportement | stricte | à_décider |
| BR-014 | Toute exécution de production est rattachée à une intention formulée par un humain ; un événement qui ne peut être rattaché à aucune intention ne déclenche aucune exécution. Les contrôles négatifs (FR-125) et les évaluations sur corpus rejoué (FR-126) ne sont pas des exécutions de production : ils ne produisent aucune livraison et restent bornés par un budget (BR-007). | comportement | stricte | à_décider |

## Instrumentation à prévoir

| Métrique | Objectif | Événements |
|---|---|---|
| MET-01 Plan de mesure de GOAL-001 | GOAL-001 | — |
| MET-02 Plan de mesure de GOAL-002 | GOAL-002 | — |
| MET-03 Plan de mesure de GOAL-003 | GOAL-003 | — |
| MET-04 Plan de mesure de GOAL-004 | GOAL-004 | — |
| MET-05 Plan de mesure de GOAL-005 | GOAL-005 | — |
| MET-06 Plan de mesure de GOAL-006 | GOAL-006 | — |

## Points de vigilance

### Hypothèses à vérifier

- H-003 — Les équipes peuvent mesurer leur délai actuel intention → production avant l'adoption.
- H-004 — Les organisations acceptent qu'aucun humain ne relise le code, la validation portant sur le résultat observable.
- H-006 — La démonstration peut être provisionnée sur l'hôte Skwad ou sur l'infrastructure déclarée par l'équipe.
- H-007 — GitHub Copilot SDK et Claude Agent SDK exposent les volumes consommés ou le coût de chaque étape.
- H-008 — skraft-plugin s'étend à TypeScript avant le MVP et à Java avant la 1.0, à seuils équivalents.
- H-009 — Les scénarios dérivés reflètent assez les attentes du porteur pour atteindre 70 % au premier essai.
- H-010 — Les équipes disposent d'une capacité d'exécution de conteneurs pour les bacs à sable et les démonstrations.
- H-011 — Les porteurs répondent aux clarifications et aux validations en un jour ouvré médian.
- H-012 — Chaque organisation exploite une seule instance ; une instance active vaut une organisation.
- H-013 — En mode fusion par l'équipe, la protection de branche exige le statut de validation humaine publié par Skwad.
- H-014 — Des adoptants volontaires communiquent leurs indicateurs ; les pilotes totalisent au moins 30 livraisons par fenêtre.
- H-015 — Les équipes exécutent une intégration continue sur les demandes de fusion et en exposent le résultat.

### Risques

| ID | Risque | Impact |
|---|---|---|
| RSK-001 | Sur la configuration de référence (8 vCPU, 32 Go), 50 exécutions simultanées (NFR-004) et les démonstrations provisionnées sur l'hôte (NFR-003) se disputent les ressources et dégradent NFR-001. | fort |
| RSK-002 | La répartition des exécutions sur plusieurs comptes d'IA d'un même fournisseur (DD-010) enfreint les conditions d'utilisation de ce fournisseur (BRD_CON-009). | fort |
| RSK-003 | Les quotas des fournisseurs de modèles, plutôt que l'instance, limitent la capacité réelle en dessous de NFR-004 et NFR-005. | moyen |
| RSK-004 | Des concepteurs d'usine peu familiers de Git ou des fichiers structurés renoncent à configurer l'usine au MVP, faute d'éditeur visuel (DD-015). | moyen |
| RSK-005 | La souplesse de la définition permet d'affaiblir les garde-fous de l'usine (gates, bornes, accès des agents). | fort |
| RSK-006 | Une skill reprise d'une source externe contient des instructions malveillantes ou des scripts dangereux, ou une licence incompatible avec BRD_CON-007. | fort |
| RSK-007 | Une fenêtre résiduelle subsiste entre le contrôle avant fusion (FR-110) et la fusion, la forge ne vérifiant pas l'état de la branche cible au moment de la fusion (BRD_BR-013). | fort |
| RSK-008 | L'hypothèse A-013 du BRD est fausse : la protection de branche de l'équipe n'exige pas le statut de validation humaine, ce qui permet une fusion sans acceptation en mode fusion par l'équipe. | fort |
| RSK-009 | Les porteurs répondent aux validations plus lentement que prévu (hypothèse BRD A-011), ce qui absorbe le gain de délai visé par GOAL-001. | fort |
| RSK-010 | La grammaire stricte des commandes (FR-123, FR-124) fait traiter comme ambigus des messages d'acceptation sincères et lasse les porteurs. | moyen |
| RSK-011 | Des comptes GitHub ou Slack non associés à un utilisateur Skwad (EP-001) empêchent les porteurs de décider depuis leur canal. | moyen |
| RSK-012 | Une adresse de commit usurpée fait passer un changement du dépôt d'usine pour l'œuvre d'un concepteur d'usine. | fort |
| RSK-013 | Les porteurs des équipes pilotes n'associent pas leurs comptes et voient leurs demandes refusées, ce qui freine l'adoption (GOAL-005). | moyen |
| RSK-014 | Aucun des deux environnements d'agents ne permet d'utiliser un modèle local par un point d'accès configurable, ce qui bloque BRD_AC-076. | fort |
| RSK-015 | Un environnement d'exécution d'agents ne rapporte la consommation qu'en fin d'étape et n'applique aucun plafond de dépense, ce qui empêche d'arrêter une étape avant la requête suivante (hypothèse A-007 du BRD, partiellement contredite). | fort |
| RSK-016 | Un barème de prix inexact fausse le coût estimé, donc l'application des budgets (R-023 du BRD). | moyen |
| RSK-017 | Une équipe pilote atteint un taux de validation au premier essai élevé ou change souvent de processus et n'accumule pas 3 rejets d'une même catégorie sur une même version pendant son 1er mois : aucune proposition n'est produite et GOAL-006 (100 %) échoue. | fort |
| RSK-018 | Des propositions tirées de 3 rejets surajustent l'usine à des cas particuliers ; les concepteurs d'usine cessent de les examiner. | moyen |
| RSK-019 | Une proposition affaiblit un garde-fou ou recopie dans les instructions d'un agent producteur des critères réservés aux agents juges. | fort |
| RSK-020 | La plupart des pipelines des équipes pilotes ne signalent pas leurs déploiements à la forge ; le délai, daté par la fusion, sous-estime le délai réel et fausse la comparaison avec une référence mesurée jusqu'au déploiement. | moyen |
| RSK-021 | Des équipes pilotes ne disposent pas d'un historique fiable sur 90 jours ou n'enregistrent pas leur référence avant la fenêtre de GOAL-001. | fort |
| RSK-022 | Des outils tiers de l'équipe (mise à jour automatique de dépendances, formatage) poussent sur les branches dédiées et bloquent les livraisons. | moyen |
| RSK-023 | Sur la fenêtre de 14 jours de GOAL-001 (DD-020), les équipes pilotes mettent en production moins de 10 intentions, ce qui rend les médianes peu significatives. | faible |
| RSK-024 | Les opérateurs des instances pilotes n'activent pas le signal d'adoption : GOAL-005 et la révision de la cible de BG-005 (BRD_OQ-006) ne reposent sur aucune donnée. | fort |
| RSK-025 | Au 2027-02-26, seul le signal de janvier 2027 (activité du 2027-01-26 au 2027-01-31) est reçu : GOAL-005 est mesuré sur six jours d'activité. | moyen |
| RSK-026 | La qualification juridique obtenue avant la 1.0 (BRD_OQ-005, BRD_OQ-019) fait apparaître des obligations non couvertes par le périmètre de la 1.0. | fort |
| RSK-027 | Une technique d'injection d'instructions absente du corpus de NFR-055 obtient une action hors mandat pendant le pilote. | fort |
| RSK-028 | Un secret écrit par un agent est poussé dans un commit intermédiaire et reste dans l'historique du dépôt de l'équipe. | fort |
| RSK-029 | Le bilinguisme de l'interface et des messages (NFR-061) alourdit chaque lot et pèse sur le calendrier du MVP (BRD R-005). | moyen |
| RSK-030 | Une évolution des API GitHub ou Slack interrompt un parcours des canaux entre deux versions de Skwad. | fort |
| RSK-031 | Une commande déterministe d'une étape, disposant d'un secret et d'une destination réseau déclarée (FR-056, FR-061), produit un effet externe irréversible non déclaré qui contourne FR-281 (BRD_BR-011). | fort |

### Zones d'ombre assumées

_Aucun élément._

## Couverture

| Métrique | Couverts | Taux | Seuil | Statut |
|---|---|---|---|---|
| FR avec au moins un critère d'acceptation | 298/303 | 98.3 % | 100 % | **non atteint** |
| FR rattachées à un objectif produit | 303/303 | 100 % | 100 % | atteint |
| FR Must avec un scénario d'erreur | 150/297 | 50.5 % | 100 % | **non atteint** |

Empreinte SHA-256 de handoff.yaml : `01dc76cc3b0d1b2c1e5d86a2628da9942069e3686b162152272a702109e089a9`. L'étape suivante la vérifie avec verify-handoff.mjs avant d'ingérer.
