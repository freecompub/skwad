#!/usr/bin/env node
// Pose la conception de skwad dans la forme d'état d'un SAD Tizi.
//
// Sources, toutes citées élément par élément dans `sources` et `evidence` :
//   - docs/project-planning/skwad-prd-domain-model.md : contextes délimités, carte, commandes,
//     requêtes, événements de domaine, points ouverts. C'est un dossier de conception, pas un PRD.
//   - docs/project-planning/skwad-prd.md : NFR et leur vérification, contraintes, décisions, risques.
//   - le dépôt lui-même : src/backend (clean architecture .NET), src/web (React), les configs skraft.
//   - docs/design/ : écrans et système de design.
// Rien n'est ajouté qui ne vienne de l'une d'elles. Les rapprochements sont marqués « DÉCISION ».
import { mkdirSync, writeFileSync, existsSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import yaml from '/home/diabeo/Projets/Tizi/skills/sad-builder/scripts/lib/vendor/js-yaml.mjs';
import { lines, sections, section, bullets, table, ids, idsOwn } from './lib-md.mjs';
import { readFileSync } from 'node:fs';

const [repo, out] = process.argv.slice(2);
if (!repo || !out) { console.error('Usage : node import-sad.mjs <dépôt skwad> <dossier de sortie>'); process.exit(2); }

const DM = join(repo, 'docs/project-planning/skwad-prd-domain-model.md');
const dm = lines(DM);
const prdState = yaml.load(readFileSync(join(out, 'prd/skwad/state.yaml'), 'utf8'));
const handoffPath = 'prd/skwad/handoff/v1.1/handoff.yaml';
const handoff = yaml.load(readFileSync(join(out, handoffPath), 'utf8'));
const handoffSha = readFileSync(join(out, handoffPath + '.sha256'), 'utf8').trim().split(/\s+/)[0];

const notes = [];
const note = t => notes.push(t);
const clean = t => String(t ?? '').replace(/\s+/g, ' ').trim();
const sec = (ls, re, level = 2) => section(ls, s => s.level === level && re.test(s.title));
const bq = t => clean(t).replace(/`/g, '');
const today = new Date().toISOString().slice(0, 10);

// ─────────────── sources (preuves techniques) ───────────────
const sources = [
  { id: 'SRC-T01', type: 'document', ref: 'docs/project-planning/skwad-prd-domain-model.md', date: '', note: "Modèle de domaine : contextes délimités, agrégats, commandes, requêtes, événements, points ouverts." },
  { id: 'SRC-T02', type: 'document', ref: 'docs/project-planning/skwad-prd.md', date: '', note: "PRD : NFR avec leur moyen de vérification, contraintes CON-001 et CON-002, décisions, registre des risques." },
  { id: 'SRC-T03', type: 'code', ref: 'src/backend — Skwad.Api, Skwad.Application, Skwad.Domain, Skwad.Infrastructure (Skwad.slnx)', date: '', note: "Découpage en couches déjà posé dans le dépôt, avec ses projets de tests unitaires et d'intégration." },
  { id: 'SRC-T04', type: 'code', ref: 'src/web — React + TypeScript, règle eslint clean-architecture', date: '', note: "Application web et sa règle de dépendances outillée." },
  { id: 'SRC-T05', type: 'configuration', ref: 'skraft-deliver-config.json, skraft-design-config.json', date: '', note: "Composants déclarés pour la livraison : backend dotnet (dotnet build/test, Reqnroll) et web react (npm build/lint/test, cucumber-js)." },
  { id: 'SRC-T06', type: 'document', ref: 'docs/design/README.md, DESIGN.md, design.json', date: '', note: "Cinq écrans (Décisions, Intention, Exécution, Livraison, Flotte) et le système de design, avec les exigences que chaque écran sert." },
];

// ─────────────── contextes délimités ───────────────
const ctxSec = sec(dm, /^Contextes\s*:/);
const ctxRows = table(dm, ctxSec.from, ctxSec.to);
// Épics de chaque contexte : lus dans les étiquettes du diagramme de la carte (« Intentions<br/>EP-004, EP-006 »).
const carte = sec(dm, /^Carte des contextes/);
const epicsOfCtx = {};
for (let i = carte.from; i < carte.to; i++) {
  const m = /\["([^"<]+)<br\/>((?:EP-\d+(?:, )?)+)"\]/.exec(dm[i]);
  if (m) epicsOfCtx[clean(m[1])] = ids(m[2], 'EP');
}
const TYPE = { 'Cœur': 'coeur', 'Support': 'support', 'Générique': 'generique' };

// Commandes, requêtes et événements par contexte.
const cmdRoot = sec(dm, /^Commandes/);
const cmdByCtx = {}, opRows = [];
for (const s of sections(dm).filter(s => s.level === 3 && s.from > cmdRoot.from && s.to <= cmdRoot.to)) {
  const ctx = clean(s.title);
  cmdByCtx[ctx] = [];
  for (const r of table(dm, s.from, s.to)) {
    const name = bq(r[0]);
    cmdByCtx[ctx].push(name);
    opRows.push({ kind: 'commande', ctx, name, actor: clean(r[1]), aggregate: bq(r[2]), effect: clean(r[3]), epic: clean(r[4]), frs: idsOwn(r[3], 'FR') });
  }
}
const qrySec = sec(dm, /^Requêtes/);
for (const r of table(dm, qrySec.from, qrySec.to)) {
  opRows.push({ kind: 'requête', ctx: '', name: bq(r[0]), actor: clean(r[1]), effect: clean(r[2]), epic: clean(r[4] ?? ''), frs: idsOwn(r[2], 'FR') });
}
const evtSec = sec(dm, /^Événements de domaine/);
const evtByCtx = {};
for (const r of table(dm, evtSec.from, evtSec.to)) evtByCtx[clean(r[0])] = bq(r[1]).split(/\s*,\s*/).filter(Boolean);

const contexts = ctxRows.map((r, i) => {
  const name = clean(r[0]);
  const aggs = bq(r[2]).split(/\s*;\s*/).filter(a => a && !/^Aucun/i.test(a));
  return {
    id: `CTX-${String(i + 1).padStart(2, '0')}`,
    name,
    kind: TYPE[clean(r[1])] ?? clean(r[1]).toLowerCase(),
    responsibility: `${clean(r[1])} — épics ${(epicsOfCtx[name] ?? []).join(', ') || '—'}`,
    terms: clean(r[3]).split(/\s*,\s*/).filter(Boolean),
    aggregates: aggs.map(a => ({
      name: a,
      invariants: [],
      commands: (cmdByCtx[name] ?? []).filter(c => opRows.find(o => o.name === c && o.aggregate === a)),
      events: (evtByCtx[name] ?? []),
    })),
    status: 'validé',
  };
});
const ctxByName = Object.fromEntries(contexts.map(c => [c.name, c.id]));
note("Contextes délimités : les 11 contextes de la table « Contextes : agrégats et langage », avec leur type (Cœur, Support, Générique), leurs agrégats, leur langage propre, et les commandes et événements que les tables du même document leur attribuent. Les épics de chaque contexte sont lus dans les étiquettes du diagramme de la carte. `invariants` reste vide : le document ne rattache aucune règle métier BR à un agrégat.");

// ─────────────── carte des contextes ───────────────
const MOTIF = [
  [/anticorruption/i, 'anticorruption_layer'], [/langage publié/i, 'published_language'],
  [/client.*fournisseur/i, 'customer_supplier'], [/conformiste/i, 'conformist'],
  [/adaptateur/i, 'anticorruption_layer'], [/noyau partagé/i, 'shared_kernel'],
  [/amont.*aval/i, 'customer_supplier'], [/lecture seule/i, 'customer_supplier'],
];
const relSec = section(dm, s => /^\| Relation \|/.test(dm[s.from] ?? '')) ?? null;
const context_map = [];
for (const r of table(dm, carte.from, carte.to)) {
  if (r.length < 3) continue;
  const [rel, sens, motif] = r;
  const parts = clean(rel).split(/\s*→\s*/);
  if (parts.length < 2) continue;
  const up = ctxByName[clean(parts[0])];
  for (const d of clean(parts[1]).split(/\s*,\s*/)) {
    const down = ctxByName[clean(d)];
    if (!up || !down) continue;
    context_map.push({ upstream: up, downstream: down, pattern: (MOTIF.find(([re]) => re.test(motif) || re.test(sens)) ?? [, 'customer_supplier'])[1], note: clean(motif) });
  }
}
note("Carte des contextes : les relations de la table « Relation / Sens / Motif ». Les motifs du document sont transposés dans l'énumération de Tizi — « Couche anticorruption » et « Adaptateur » vont tous deux sur `anticorruption_layer`, « Langage publié » sur `published_language`, « Noyau partagé » sur `shared_kernel`, « Client → fournisseur », « Amont → aval » et « Lecture seule » sur `customer_supplier`. Les relations dont un bout n'est pas un contexte nommé (systèmes externes) ne sont pas des relations de carte : elles sont des relations C4.");

// ─────────────── éléments C4 ───────────────
const personas = (handoff.personas ?? []).map((p, i) => ({
  id: `PER-${String(i + 1).padStart(2, '0')}`, kind: 'person', name: p.name, description: p.role,
  persona: p.id, external: false, lifecycle: 'nouveau', evidence: ['SRC-T02'], status: 'validé',
}));
const elements = [
  ...personas,
  { id: 'SYS-01', kind: 'system', name: 'Skwad', description: "Usine logicielle autonome auto-hébergée : de l'intention au changement fusionné.", external: false, lifecycle: 'nouveau', evidence: ['SRC-T02'], status: 'validé' },
  { id: 'SYS-02', kind: 'system', name: 'GitHub', description: "Forge : issues, branches, demandes de fusion, statuts, déploiements.", external: true, lifecycle: 'existant_conservé', evidence: ['SRC-T01', 'SRC-T02'], status: 'validé' },
  { id: 'SYS-03', kind: 'system', name: 'Slack', description: "Canal de soumission, de notification et de décision.", external: true, lifecycle: 'existant_conservé', evidence: ['SRC-T01', 'SRC-T02'], status: 'validé' },
  { id: 'SYS-04', kind: 'system', name: 'Fournisseurs de modèles', description: "Fournisseurs d'IA et modèles locaux, appelés par les étapes agent.", external: true, lifecycle: 'existant_conservé', evidence: ['SRC-T01'], status: 'validé' },
  { id: 'SYS-05', kind: 'system', name: "Environnements d'exécution d'agents", description: "GitHub Copilot SDK et Claude Agent SDK : un tour d'agent, sans session ni journal propre (DD-034).", external: true, lifecycle: 'existant_conservé', evidence: ['SRC-T01', 'SRC-T02'], status: 'validé' },
  { id: 'SYS-06', kind: 'system', name: "Fournisseur d'identité OIDC", description: "Authentification de l'organisation adoptante (FR-150, FR-152).", external: true, lifecycle: 'existant_conservé', evidence: ['SRC-T02'], status: 'validé' },
  { id: 'SYS-07', kind: 'system', name: 'Moteur de conteneurs', description: "Moteur de conteneurs de l'hôte : environnements isolés et démonstrations (CON-002, NFR-060).", external: true, lifecycle: 'existant_conservé', evidence: ['SRC-T02'], status: 'validé' },
  { id: 'CT-01', kind: 'container', subtype: 'web', name: 'Interface web', description: "Cinq écrans : Décisions, Intention, Exécution, Livraison, Flotte.", technology: 'React, TypeScript, Vite', parent: 'SYS-01', lifecycle: 'nouveau', evidence: ['SRC-T04', 'SRC-T06'], contexts: [], frs: [], status: 'validé' },
  { id: 'CT-02', kind: 'container', subtype: 'api', name: 'API et application', description: "API publique documentée (NFR-023) et cas d'usage : toute action de l'interface web y passe.", technology: 'ASP.NET Core, .NET (CON-001)', parent: 'SYS-01', lifecycle: 'nouveau', evidence: ['SRC-T03', 'SRC-T02'], contexts: [], frs: [], status: 'validé' },
  { id: 'CT-03', kind: 'container', subtype: 'worker', name: "Moteur d'exécution", description: "Exécute le graphe de processus figé : étapes, boucles bornées, branches parallèles, reprises.", technology: '.NET', parent: 'SYS-01', lifecycle: 'nouveau', evidence: ['SRC-T02', 'SRC-T01'], contexts: [], frs: [], status: 'validé' },
  { id: 'CT-04', kind: 'container', subtype: 'datastore', name: 'Base de données', description: "Source de vérité des agrégats, du journal d'exécution et du journal d'audit (dépendance déclarée par NFR-060).", technology: 'base relationnelle', parent: 'SYS-01', lifecycle: 'nouveau', evidence: ['SRC-T02'], contexts: [], frs: [], status: 'validé' },
];
// Un composant par contexte délimité, dans l'application.
const frEpic = Object.fromEntries((prdState.functional_requirements ?? []).map(f => [f.id, f.epic]));
const frRelease = Object.fromEntries((prdState.functional_requirements ?? []).map(f => [f.id, f.release]));
// DÉCISION : une FR est allouée au composant du contexte dont le document attribue l'épic. Un épic
// cité par plusieurs contextes va au contexte qui porte le plus de commandes de cet épic ; à égalité,
// au premier contexte du document. Le détail est écrit dans import/allocation-fr.yaml.
const epicCtx = {};
for (const c of contexts) {
  for (const ep of (epicsOfCtx[c.name] ?? [])) {
    const poids = opRows.filter(o => o.ctx === c.name && o.epic.includes(ep)).length;
    if (!epicCtx[ep] || poids > epicCtx[ep].poids) epicCtx[ep] = { ctx: c.id, poids };
  }
}
const composants = contexts.map((c, i) => ({
  id: `CP-${String(i + 1).padStart(2, '0')}`, kind: 'component', name: `Contexte ${c.name}`,
  description: c.responsibility, technology: '.NET', parent: 'CT-02', lifecycle: 'nouveau',
  evidence: ['SRC-T01'], contexts: [c.id], frs: [], status: 'validé',
}));
const cpOfCtx = Object.fromEntries(composants.map((cp, i) => [contexts[i].id, cp.id]));
const nonAlloue = [];
for (const [fr, ep] of Object.entries(frEpic)) {
  const cible = epicCtx[ep] ? composants.find(cp => cp.id === cpOfCtx[epicCtx[ep].ctx]) : null;
  if (cible) cible.frs.push(fr); else nonAlloue.push({ fr, epic: ep });
}
// Les épics qu'aucun contexte ne réclame (socle, transverses) vont au composant du socle.
const socle = { id: `CP-${String(contexts.length + 1).padStart(2, '0')}`, kind: 'component', name: 'Socle et plateforme', description: "Ce qu'aucun contexte délimité ne réclame : socle, administration transverse, exigences de plateforme (EP-000 et les épics non rattachés par le modèle de domaine).", technology: '.NET', parent: 'CT-02', lifecycle: 'nouveau', evidence: ['SRC-T02', 'SRC-T03'], contexts: [], frs: nonAlloue.map(x => x.fr), status: 'validé' };
elements.push(...composants, socle);
note(`Éléments C4 : 4 personas, 1 système interne, 6 systèmes externes nommés par les documents (GitHub, Slack, fournisseurs de modèles, environnements d'agents, OIDC, moteur de conteneurs), 4 conteneurs lus dans le dépôt et les NFR (interface web React, API et application .NET, moteur d'exécution, base de données déclarée par NFR-060), et ${composants.length + 1} composants : un par contexte délimité, plus « Socle et plateforme ». DÉCISION : une FR est allouée au composant du contexte dont le modèle de domaine attribue l'épic ; un épic cité par deux contextes va à celui qui porte le plus de ses commandes. Les ${nonAlloue.length} FR d'épics qu'aucun contexte ne réclame vont au socle. Détail dans import/allocation-fr.yaml.`);

// ─────────────── relations C4 ───────────────
const relations = [
  { id: 'LNK-001', from: 'PER-01', to: 'SYS-02', description: "Soumet une intention par une issue étiquetée et décide par commande `/skwad`", style: 'sync', lifecycle: 'nouveau', evidence: ['SRC-T02'], status: 'validé' },
  { id: 'LNK-002', from: 'PER-01', to: 'SYS-03', description: "Soumet une intention par mention et décide par les boutons du fil", style: 'sync', lifecycle: 'nouveau', evidence: ['SRC-T02'], status: 'validé' },
  { id: 'LNK-003', from: 'PER-01', to: 'CT-01', description: "Suit l'intention, éprouve la démonstration, décide depuis la page de la livraison", style: 'sync', lifecycle: 'nouveau', evidence: ['SRC-T06'], status: 'validé' },
  { id: 'LNK-004', from: 'CT-01', to: 'CT-02', description: "Toute action de l'interface passe par l'API publique (NFR-023)", technology: 'HTTPS, API publique documentée', style: 'sync', lifecycle: 'nouveau', evidence: ['SRC-T02'], status: 'validé' },
  { id: 'LNK-005', from: 'SYS-02', to: 'CT-02', description: "Événements du dépôt : issues, commentaires, statuts, déploiements", style: 'async', lifecycle: 'nouveau', evidence: ['SRC-T01'], status: 'validé' },
  { id: 'LNK-006', from: 'SYS-03', to: 'CT-02', description: "Événements de canal : mentions, clics sur boutons", style: 'async', lifecycle: 'nouveau', evidence: ['SRC-T01'], status: 'validé' },
  { id: 'LNK-007', from: 'CT-02', to: 'CT-04', description: "Agrégats, journal d'exécution et journal d'audit", style: 'sync', lifecycle: 'nouveau', evidence: ['SRC-T02'], status: 'validé' },
  { id: 'LNK-008', from: 'CT-03', to: 'CT-04', description: "Journal d'exécution relu après un redémarrage (NFR-014)", style: 'sync', lifecycle: 'nouveau', evidence: ['SRC-T02'], status: 'validé' },
  { id: 'LNK-009', from: 'CT-03', to: 'SYS-05', description: "Un tour d'agent par le contrat d'adaptateur (FR-172, DD-034)", style: 'sync', lifecycle: 'nouveau', evidence: ['SRC-T01'], status: 'validé' },
  { id: 'LNK-010', from: 'SYS-05', to: 'SYS-04', description: "Requêtes vers les modèles, coûts et volumes rapportés", style: 'sync', lifecycle: 'existant_conservé', evidence: ['SRC-T02'], status: 'validé' },
  { id: 'LNK-011', from: 'CT-03', to: 'SYS-07', description: "Environnements isolés et démonstrations créés et détruits (CON-002)", style: 'sync', lifecycle: 'nouveau', evidence: ['SRC-T02'], status: 'validé' },
  { id: 'LNK-012', from: 'CT-02', to: 'SYS-06', description: "Authentification OIDC de l'organisation (FR-150, FR-152)", style: 'sync', lifecycle: 'nouveau', evidence: ['SRC-T02'], status: 'validé' },
  { id: 'LNK-013', from: 'CT-02', to: 'SYS-02', description: "Branches, demandes de fusion, commentaires, statuts, réexécution des vérifications — sans toucher au pipeline (NFR-064)", style: 'sync', lifecycle: 'nouveau', evidence: ['SRC-T02'], status: 'validé' },
];

// ─────────────── contrats ───────────────
const opId = (() => { let n = 0; return () => `OP-${String(++n).padStart(3, '0')}`; })();
const cmdOps = opRows.filter(o => o.kind === 'commande').map(o => ({
  id: opId(), name: o.name, purpose: `${o.effect} (${o.epic})`, frs: o.frs, data: [], auth: o.actor,
}));
const qryOps = opRows.filter(o => o.kind === 'requête').map(o => ({
  id: opId(), name: o.name, purpose: `${o.effect} (${o.epic})`, frs: o.frs, data: [], auth: o.actor,
}));
const evtOps = Object.entries(evtByCtx).flatMap(([ctx, evts]) => evts.map(e => ({
  id: opId(), name: e, purpose: `Événement de domaine du contexte ${ctx}`, frs: [], data: [], auth: '',
})));
const interfaces = [
  { id: 'API-01', kind: 'openapi', name: "API publique de Skwad — commandes", provider: 'CT-02', consumers: ['CT-01', 'SYS-02', 'SYS-03'], lifecycle: 'nouveau', operations: cmdOps, status: 'validé' },
  { id: 'API-02', kind: 'openapi', name: "API publique de Skwad — requêtes et projections", provider: 'CT-02', consumers: ['CT-01'], lifecycle: 'nouveau', operations: qryOps, status: 'validé' },
  { id: 'API-03', kind: 'asyncapi', name: "Flux d'événements de domaine (CloudEvents 1.0 en JSON, NFR-057)", provider: 'CT-02', consumers: ['CT-01'], lifecycle: 'nouveau', operations: evtOps, status: 'validé' },
  { id: 'API-04', kind: 'autre:contrat interne', name: "Contrat d'adaptateur d'environnement d'exécution d'agents (FR-172, DD-034)", provider: 'CT-03', consumers: ['SYS-05'], lifecycle: 'nouveau', operations: [{ id: opId(), name: "ExecuteAgentTurn", purpose: "Un tour d'agent : effort de raisonnement, profil d'outils, résultat structuré, report ou estimation des coûts", frs: ['FR-172'], data: [], auth: '' }], status: 'validé' },
];
note(`Contrats : les ${cmdOps.length} commandes et ${qryOps.length} requêtes du modèle de domaine deviennent les opérations de l'API publique, que NFR-023 rend obligatoire pour toute action de l'interface ; les ${evtOps.length} événements de domaine deviennent les opérations du flux CloudEvents de NFR-057 ; le contrat d'adaptateur de FR-172 et DD-034 fait le quatrième. Les FR d'une opération sont celles que la colonne « Effet » cite nommément — souvent aucune, et c'est alors vide plutôt que deviné.`);

// ─────────────── entités de données ───────────────
const PERSO = /^(Team|Project|User)$/;
const data_entities = contexts.flatMap(c => c.aggregates.map((a, i) => ({
  id: `DAT-${c.id.slice(4)}${i + 1}`, name: a.name, context: c.id, store: 'CT-04',
  classification: PERSO.test(a.name) ? 'personnelle' : 'interne',
  retention: c.name === 'Exécution' ? "journaux détaillés 7 jours (DD-019)" : '',
  lifecycle: 'nouveau', status: 'validé',
})));
note("Entités de données : un agrégat, une entité, rattachée à son contexte et détenue par la base. DÉCISION : `classification` vaut `personnelle` pour Team, Project et User (ils portent les identités et les comptes associés, FR-159 et FR-160) et `interne` partout ailleurs — le document ne classe pas ses données. `retention` n'est renseignée que là où une décision la donne (journaux détaillés à 7 jours, DD-019).");

// ─────────────── réponses aux NFR ───────────────
const METHODE = [
  [/test de charge|charge instrument/i, 'test_charge'], [/endurance/i, 'test_endurance'],
  [/injection de panne|redémarrage|restauration|reprise/i, 'test_restauration'],
  [/pénétration|intrusion|sécurit/i, 'test_securite'],
  [/analyse statique|inspection|contrôle de couverture|contrôle automatisé|contrôle déterministe/i, 'analyse_statique'],
  [/revue|audit/i, 'revue'], [/mesure instrumentée|monitoring|relevé/i, 'monitoring'],
];
const catOfNfr = Object.fromEntries((handoff.non_functional ?? []).map(n => [n.id, n.category]));
const nfr_responses = (handoff.non_functional ?? []).map((n, i) => {
  const txt = `${n.measurement ?? ''}`;
  const m = METHODE.find(([re]) => re.test(txt));
  const stage = /intégration continue/i.test(txt) ? 'integration' : /exploitation|monitoring/i.test(txt) ? 'exploitation' : /échantillon|pilote|indépendant/i.test(txt) ? 'recette' : 'tests';
  return {
    id: `NR-${String(i + 1).padStart(2, '0')}`, nfr: n.id,
    drivers: [],   // rempli après la construction des moteurs : voir plus bas
    tactics: [], elements: [], decisions: [],
    verification: { method: m ? m[1] : 'fitness_function', description: clean(txt).slice(0, 400), stage },
    status: 'validé',
  };
});
note(`Réponses aux NFR : une par NFR du PRD (${nfr_responses.length}), la méthode étant déduite du champ « Vérification » du document par un lexique (test de charge, injection de panne, analyse statique, revue, mesure instrumentée…), et l'étape de la mention d'intégration continue, d'exploitation ou d'échantillon. DÉCISION : à défaut de correspondance, la méthode est \`fitness_function\`. \`tactics\`, \`drivers\` et \`elements\` restent vides : la tactique architecturale qui répond à une NFR n'est écrite nulle part chez skwad, et c'est précisément ce qu'une conception ajoute.`);

// ─────────────── décisions d'architecture ───────────────
const prdDD = prdState.design_decisions ?? [];
const TECH = /conteneur|Kubernetes|SDK|adaptateur|schéma|API|événement|CloudEvents|OTLP|agrégat|base de données|\.NET|TypeScript|stockage|journal|empreinte|parallèle|moteur/i;
const decisions = prdDD.filter(d => TECH.test(d.decision)).map(d => ({
  id: `ADR-${d.id.replace('DD-', '')}`, title: clean(d.decision).slice(0, 110),
  status: 'accepté', context: clean(d.rationale), drivers: [], options: [],
  outcome: clean(d.decision).slice(0, 200), justification: clean(d.rationale),
  consequences: { good: [], bad: [] }, prevents: '', rule: '', confirmation: '',
  elements: [], decided_by: d.decided_by ?? 'SH-01', date: d.date ?? '',
}));
note(`Décisions d'architecture : ${decisions.length} décisions du PRD retenues sur un lexique technique (conteneur, SDK, adaptateur, schéma, API, événement, agrégat, base de données, .NET, TypeScript, parallèle, moteur…) et transposées en ADR. Quatre champs que Tizi réclame restent vides parce que le document ne les porte pas : \`options\` (au moins deux), \`prevents\`, \`rule\` et \`confirmation\`. Ce dernier trio est ce qui rend une ADR vérifiable : sans lui, une décision est une intention. C'est le vrai manque, et il se lira dans les constats.`);

// ─────────────── spikes et points ouverts ───────────────
const dmOpen = sec(dm, /^Points ouverts/);
const ouverts = table(dm, dmOpen.from, dmOpen.to).filter(r => !/^Tranché/i.test(clean(r[2])));
const hypotheses = [
  { id: 'H-T01', text: "GitHub Copilot SDK et Claude Agent SDK exposent le coût ou les volumes de chaque requête (hypothèse A-007 du BRD, partiellement contredite par C84).", basis: "PRD, hypothèses clés : « Partially supported » ; la vérification est avancée au lot L1 (RSK-015, DD-030).", kind: 'faisabilite', risk: 'fort', status: 'à vérifier', validation: 'spike', spike: "Appeler les deux SDK sur une étape de référence et relever ce que chacun rapporte, requête par requête.", test: { method: 'bd_conception', source: 'SRC-T02' } },
  { id: 'H-T02', text: "La configuration de référence (8 vCPU, 32 Go) tient 50 exécutions simultanées et les démonstrations provisionnées sans dégrader la latence de la chronologie (RSK-001).", basis: "PRD, registre des risques RSK-001 ; test de charge prévu au lot d'orchestration puis rejoué au lot 3.", kind: 'faisabilite', risk: 'fort', status: 'à vérifier', validation: 'spike', spike: "Test de charge instrumenté sur la configuration de référence, journaux en direct et flux d'événements compris.", test: { method: 'bd_conception', source: 'SRC-T02' } },
  { id: 'H-T03', text: "Un modèle exécuté localement est utilisable par une étape agent sans dépendance à un fournisseur cloud (NFR-038, RSK-014).", basis: "PRD, NFR-038 et registre des risques.", kind: 'faisabilite', risk: 'moyen', status: 'à vérifier', validation: 'spike', spike: "Brancher un modèle local sur le contrat d'adaptateur et exécuter une étape agent, réseau sortant limité.", test: { method: 'bd_conception', source: 'SRC-T02' } },
  ...ouverts.map((r, i) => ({
    id: `H-T${String(i + 4).padStart(2, '0')}`, text: `${clean(r[0])} — ${clean(r[1])}`,
    basis: `Modèle de domaine, points ouverts : ${clean(r[2])}`, kind: 'faisabilite', risk: 'moyen',
    status: 'à vérifier', validation: 'spike', spike: "Point ouvert du modèle de domaine, à trancher avant les tâches qui en dépendent.",
    test: { method: 'bd_conception', source: 'SRC-T01' },
  })),
];
note(`Spikes : trois vérifications que les documents nomment eux-mêmes comme devant précéder le reste (le report des coûts par les deux SDK, le test de charge de RSK-001, le modèle local), et les ${ouverts.length} points ouverts du modèle de domaine encore non tranchés. Ce sont les seuls \`hypotheses\` à \`spike\` : ce sont eux que le handoff transmet au plan.`);

// ─────────────── moteurs architecturaux ───────────────
const parCat = {};
for (const n of (handoff.non_functional ?? [])) (parCat[n.category] ??= []).push(n.id);
const CAT_AD = { performance: 'performance', fiabilite: 'disponibilite', securite: 'securite', confidentialite: 'conformite', maintenabilite: 'maintenabilite', observabilite: 'observabilite', compatibilite: 'interoperabilite', portabilite: 'evolutivite', utilisabilite: 'utilisabilite', accessibilite: 'utilisabilite' };
const drivers = Object.entries(parCat).map(([cat, list], i) => ({
  id: `AD-${String(i + 1).padStart(2, '0')}`, kind: CAT_AD[cat] ?? 'maintenabilite',
  origin: list,
  scenario: { source: '', stimulus: '', environment: '', artifact: '', response: '', measure: list.map(id => (handoff.non_functional.find(n => n.id === id)?.target ?? '')).filter(Boolean).slice(0, 2).join(' ; ').slice(0, 300) },
  importance: 'haute', difficulty: 'haute', status: 'validé',
}));
for (const r of nfr_responses) {
  const cat = catOfNfr[r.nfr];
  const ad = drivers.find(d => (parCat[cat] ?? []).includes(r.nfr));
  if (ad) r.drivers = [ad.id];
}
note("Moteurs architecturaux : un par famille de NFR, dont l'origine est la liste des NFR de la famille et dont la `measure` reprend leurs seuils. Les autres champs du scénario de qualité (source, stimulus, environnement, artefact, réponse) restent vides : skwad écrit ses NFR en exigences chiffrées, pas en scénarios de qualité. Un scénario inventé ici serait une invention pure.");

// ─────────────── assemblage ───────────────
const state = {
  document: 'sad',
  initiative: { name: prdState.initiative?.name ?? 'Skwad', slug: 'skwad' },
  context_mode: 'greenfield',
  phase: 'design',
  phase_log: [],
  created: today,
  updated: today,
  imported_from: {
    outil: 'skraft (skraft-plugin / SebastienDegodez)',
    documents: ['docs/project-planning/skwad-prd-domain-model.md', 'docs/project-planning/skwad-prd.md', 'src/ (dépôt)', 'docs/design/'],
    importe_le: today,
    avertissement: "Conception posée depuis le modèle de domaine de skwad, ses NFR et l'arborescence du dépôt. Les éléments C4, les relations et l'allocation des FR sont des rapprochements de l'import, documentés dans import/notes-import-sad.md — pas une conception relue par les lentilles de Tizi.",
  },
  source_prd: { path: handoffPath, version: '1.1', sha256: handoffSha, status: handoff.source?.status ?? 'brouillon' },
  prd_ref: {
    problem: handoff.problem ?? '', vision: handoff.vision ?? '',
    functional_requirements: (handoff.releases ?? []).flatMap(r => (r.functional_requirements ?? []).map(f => ({ id: f.id, statement: f.statement, priority: f.priority, release: r.id, business_rules: f.business_rules ?? [] }))),
    nfrs: handoff.non_functional ?? [],
    constraints: handoff.constraints ?? [],
    business_rules: handoff.business_rules ?? [],
    personas: handoff.personas ?? [],
  },
  decision_rights: [
    { domain: 'architecture', decider: 'SH-01', escalation: '', confirmed_by: '' },
    { domain: 'acceptation_risque_securite', decider: 'SH-01', escalation: '', confirmed_by: '' },
  ],
  sources,
  existing: { repositories: [], scope: '' },
  drivers,
  contexts, context_map, elements, relations,
  constitution_check: { before: { date: '', by: '' }, after: { date: '', by: '' }, conflicts: [] },
  decisions, nfr_responses, data_entities, interfaces,
  trust_boundaries: [
    { id: 'TB-01', name: "Internet / zone applicative", elements: ['CT-01', 'CT-02'] },
    { id: 'TB-02', name: "Zone applicative / environnements d'agents isolés", elements: ['CT-03', 'SYS-07'] },
  ],
  threats: [],
  security_catalogs: [],
  architecture_review: [],
  tech_debt: [],
  constraints: [],
  hypotheses,
  risks: [],
  dependencies: [],
  glossary: prdState.glossary ?? [],
  shadow_zones: [], questions: [], council_runs: [],
  sad_sections: { context: 'proposé', drivers: 'proposé', elements: 'proposé', decisions: 'proposé', nfr: 'proposé', data: 'proposé', interfaces: 'proposé', security: 'à rédiger' },
  langue: 'français', connecteurs: null, relance: {}, thresholds: {}, waivers: [],
  governance: { version: '0.1', status: 'brouillon', reviewers: [{ who: 'SH-01', role: 'approbateur' }], review_rounds: [], comments: [], approvals: [], baselines: [], change_requests: [] },
  session: { next_action: '' },
};

const dest = join(out, 'sad/skwad');
mkdirSync(join(dest, 'import'), { recursive: true });
writeFileSync(join(dest, 'state.yaml'), `# État conception (SAD) — IMPORTÉ depuis le modèle de domaine de skwad et son dépôt.\n# Les rapprochements sont dans import/notes-import-sad.md. Aucune porte de Tizi n'a été franchie.\n${yaml.dump(state, { lineWidth: 140, noRefs: true })}`);
writeFileSync(join(dest, 'import/allocation-fr.yaml'), yaml.dump({
  note: "Allocation des FR aux composants : épic de la FR → contexte délimité que le modèle de domaine lui attribue → composant.",
  epic_vers_contexte: Object.fromEntries(Object.entries(epicCtx).map(([ep, v]) => [ep, v.ctx])),
  par_composant: Object.fromEntries([...composants, socle].map(cp => [cp.id, { nom: cp.name, fr: cp.frs.length, ids: cp.frs }])),
  epics_sans_contexte: [...new Set(nonAlloue.map(x => x.epic))],
}, { lineWidth: 140 }));

const rapport = [
  `# Import de la conception de skwad dans la forme d'état de Tizi`,
  ``,
  `Construit le ${today} par \`tizi-import/import-sad.mjs\`, sur le PRD importé v1.1 (handoff \`${handoffSha.slice(0, 16)}…\`, statut amont : ${state.source_prd.status}).`,
  ``,
  `## Ce qui est entré`,
  ``,
  `| Élément | Compte |`,
  `|---|---|`,
  `| Contextes délimités | ${contexts.length} |`,
  `| Relations de carte | ${context_map.length} |`,
  `| Éléments C4 | ${elements.length} (dont ${elements.filter(e => e.kind === 'container').length} conteneurs et ${elements.filter(e => e.kind === 'component').length} composants) |`,
  `| Relations C4 | ${relations.length} |`,
  `| Contrats | ${interfaces.length} (${interfaces.reduce((n, a) => n + a.operations.length, 0)} opérations) |`,
  `| Entités de données | ${data_entities.length} |`,
  `| Réponses aux NFR | ${nfr_responses.length} |`,
  `| Décisions d'architecture | ${decisions.length} |`,
  `| Spikes | ${hypotheses.length} |`,
  `| Moteurs architecturaux | ${drivers.length} |`,
  `| Menaces (STRIDE) | 0 |`,
  ``,
  `## Ce qui manque, et que l'import ne peut pas inventer`,
  ``,
  `- **Aucune menace STRIDE** : skwad écrit des NFR de sécurité (chiffrement, isolation, habilitations) mais ne tient pas d'analyse de menaces par élément. La couverture sécurité de Tizi sera « non mesurée », pas « atteinte ».`,
  `- **Aucune ADR vérifiable** : ${decisions.length} décisions transposées, zéro \`rule\` et zéro \`confirmation\`. Une décision sans règle vérifiable ne tient pas deux semaines de travail d'agents.`,
  `- **Aucune tactique architecturale** : les ${nfr_responses.length} réponses aux NFR disent comment on VÉRIFIE, jamais comment on TIENT le seuil. C'est le travail de conception qui reste à faire.`,
  `- **Aucun scénario de qualité** : les moteurs portent un seuil, pas un scénario (source, stimulus, environnement, artefact, réponse, mesure).`,
  ``,
  `## Décisions de correspondance`,
  ``,
  ...notes.map(n => `- ${n}`),
  ``,
].join('\n');
writeFileSync(join(dest, 'import/notes-import-sad.md'), rapport);
console.log(rapport);
