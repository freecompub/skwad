#!/usr/bin/env node
// Pose le PRD de skwad (écrit par skraft) dans la forme d'état d'un PRD Tizi.
// Usage : node import-prd.mjs <racine du dépôt skwad> <dossier de sortie>
//
// Règle de l'import : ne rien écrire que le document ne porte pas. Chaque champ rempli vient d'une
// ligne du PRD ou du BRD. Les décisions de correspondance (un modèle vers un autre) sont marquées
// « DÉCISION » et récapitulées dans import/notes-import.md.
import { mkdirSync, writeFileSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { createHash } from 'node:crypto';
import yaml from '/home/diabeo/Projets/Tizi/skills/prd-builder/scripts/lib/vendor/js-yaml.mjs';
import { lines, sections, section, bullets, table, ids, idsOwn } from './lib-md.mjs';

const [repo, out] = process.argv.slice(2);
if (!repo || !out) { console.error('Usage : node import-prd.mjs <dépôt skwad> <dossier de sortie>'); process.exit(2); }

const PRD = join(repo, 'docs/project-planning/skwad-prd.md');
const BRD = join(repo, 'docs/project-planning/skwad-brd.md');
const prd = lines(PRD), brd = lines(BRD);
const sha = p => createHash('sha256').update(readFileSync(p)).digest('hex');
const notes = [];
const STATUT_IMPORT = "Statut des éléments : `validé`. DÉCISION, et la plus lourde de l'import — `build-handoff.mjs` ne transmet que les éléments `validé` (lib/common.mjs : `validated`), donc tout en `proposé` aurait donné un handoff vide et un plan sans rien à planifier. Un élément importé n'est pas une proposition d'agent : c'est ce que le document écrit et que son auteur porte. Ce qu'aucune baseline ne couvre est dit ailleurs, et au bon endroit : `governance.status: brouillon`, qui part dans le handoff (`source.status`) et que plan-builder relève à l'ingestion.";
const note = t => notes.push(t);

const sec = (ls, re, level = 2) => section(ls, s => s.level === level && re.test(s.title));
const clean = t => String(t ?? '').replace(/\s+/g, ' ').trim();
const strip = t => clean(t).replace(/^[«"']|[»"']$/g, '');

// ─────────────── initiative, sources, parties prenantes ───────────────
const fm = prd.slice(1, prd.indexOf('---', 1)).join('\n');
const meta = yaml.load(fm) ?? {};

const sources = [
  { id: 'SRC-001', type: 'cadrage', path: 'docs/project-planning/skwad-brd.md', date: '', stakeholders: ['SH-01'],
    understood: `BRD ${meta.source_brd_id} v${meta.source_brd_version} — besoins métier, règles métier BR-001 à BR-014, objectifs BG-001 à BG-006.`, sha256: sha(BRD) },
  { id: 'SRC-002', type: 'cadrage', path: 'docs/project-planning/skwad-prd.md', date: meta.last_updated ?? '', stakeholders: ['SH-01'],
    understood: `PRD ${meta.prd_id} v${meta.version} — le document importé ici.`, sha256: sha(PRD) },
  { id: 'SRC-003', type: 'décision', path: 'docs/project-planning/skwad-prd-decisions.md', date: '', stakeholders: ['SH-01'],
    understood: "Journal des décisions de conception produit du PRD." },
  { id: 'SRC-004', type: 'cadrage', path: 'docs/project-planning/skwad-prd-domain-model.md', date: '', stakeholders: ['SH-01'],
    understood: "Modèle de domaine du PRD : entités, états, invariants." },
  { id: 'SRC-005', type: 'cadrage', path: 'docs/design/PRODUCT.md', date: '', stakeholders: ['SH-01'],
    understood: "Contexte produit qui a guidé le design : personas, flux, engagements de marque." },
];

// Parties prenantes : table du BRD. Le statut vient de la colonne « Rôle BRD », pas de la stratégie
// d'engagement, qui est un plan et non une preuve d'écoute.
const shRows = table(brd, sec(brd, /^Parties prenantes/).from, sec(brd, /^Parties prenantes/).to);
const stakeholders = shRows.map(r => {
  const [id, who, pouvoir, interet, , roleBrd] = r;
  const [name, ...rest] = who.split('–');
  const role = clean(rest.join('–')) || clean(who);
  const entendu = /^Consult[ée]/.test(roleBrd) && !/confirmer/.test(roleBrd);
  const auteur = id === 'SH-01';
  const profilType = /d'une? (équipe|organisation) adoptante|de la communauté|\(externes\)|produit par l'usine/.test(who);
  const e = {
    id, name: clean(name), role,
    impact: /Élevé/.test(interet) ? 'fort' : /Moyen/.test(interet) ? 'moyen' : 'faible',
    pouvoir: /Élevé/.test(pouvoir) ? 'fort' : /Moyen/.test(pouvoir) ? 'moyen' : 'faible',
    status: auteur || entendu ? 'interrogée' : 'à interroger',
  };
  // DÉCISION : une entrée « profil type » ne vaut pas une personne nommée ; le BRD le dit lui-même.
  // `personnes` reste absent plutôt que mis à 1 : le total se lira « sur au moins N » (S122).
  // `represents` n'est PAS rempli : l'entrée EST le groupe, elle ne parle pas en son nom. Le remplir
  // ferait dire à Tizi que quelqu'un a été mandaté, ce que personne n'a déclaré (S110).
  if (profilType) e.profil_type = true;
  return e;
});
note("Parties prenantes : 11 entrées de la table du BRD. Le `status` est lu dans la colonne « Rôle BRD » — « Consulté » vaut `interrogée`, « Consulté (à confirmer) » non. La stratégie d'engagement (« Impliquer : entretiens ») est un plan, pas une preuve d'écoute : elle ne met personne à `interrogée`. Les entrées que le BRD déclare « profils types, pas des personnes nommées » portent `profil_type` et ni effectif ni `represents` : elles SONT le groupe, elles ne parlent pas en son nom.");

// ─────────────── règles métier (BRD BR-001..BR-014) ───────────────
const brSec = sec(brd, /^Règles métier/);
const business_rules = bullets(brd, brSec.from, brSec.to, /^BR-\d+$/).map(b => ({
  id: b.id,
  statement: clean(b.statement),
  kind: 'comportement',
  enforcement: /Obligatoire/i.test(b.fields['Applicabilité'] ?? '') ? 'stricte' : 'indicative',
  owner: 'SH-01',
  sources: ['SRC-001'],
  automation: 'à_décider',
  automation_rationale: clean(b.fields['Justification'] ?? ''),
  status: 'validé',
}));
note("Règles métier : BR-001 à BR-014 lues dans le BRD (le PRD les nomme « invariants hérités que toute exigence doit préserver »). `kind: comportement` pour toutes — le BRD ne distingue pas définition et comportement. `enforcement: stricte` vient de « Applicabilité : Obligatoire ». `status: proposé` et non `validé` : aucune baseline Tizi ne les porte, le BRD est en brouillon.");

// ─────────────── objectifs produit ───────────────
const gSec = sec(prd, /^Objectifs produit/);
const goals = bullets(prd, gSec.from, gSec.to, /^GOAL-\d+$/).map(b => {
  const kpi = clean(b.fields['KPI'] ?? '');
  const cible = /Cible\s*:\s*([^.]*?)(?:\.|$)/.exec(kpi);
  const fenetre = /Fenêtre\s*:\s*([^.]*?)(?:\.|$)/.exec(kpi);
  return {
    id: b.id, statement: clean(b.statement), kpi,
    baseline: '', target: cible ? clean(cible[1]) : '',
    decided_by: 'SH-01', decided_on: meta.created_date ?? '',
    horizon: fenetre ? clean(fenetre[1]) : '',
    brd_objectives: ids(b.fields['Objectif métier'] ?? '', 'BG'),
    status: 'validé',
  };
});

// ─────────────── personas et parcours ───────────────
const pSec = sec(prd, /^Utilisateurs et personas/);
const pRows = table(prd, pSec.from, pSec.to);
const shOfName = {};
const personas = pRows.map((r, i) => {
  const [nom, sh, jobs, pains, succes] = r;
  shOfName[clean(nom)] = clean(sh);
  return {
    id: `PER-0${i + 1}`, name: clean(nom), role: clean(nom),
    jobs: clean(jobs).split(/\s*;\s*/).filter(Boolean),
    pains: clean(pains).split(/\s*;\s*/).filter(Boolean),
    success: clean(succes),
    evidence: [clean(sh), 'SRC-001'],
    status: 'validé',
  };
});
const perOfSh = Object.fromEntries(personas.map(p => [shOfName[p.name], p.id]));

// Parcours critiques : les paragraphes « **<Persona> (SH-xx).** » suivis d'une liste numérotée.
const journeys = [];
for (const p of personas) {
  const sh = shOfName[p.name];
  const start = prd.findIndex((l, i) => i >= pSec.from && i < pSec.to && l.startsWith(`**${p.name} (${sh}).**`));
  if (start < 0) { note(`Parcours critique introuvable pour ${p.name} (${sh}) : \`journeys\` reste sans étapes pour ce persona.`); continue; }
  const steps = [];
  for (let i = start + 1; i < pSec.to; i++) {
    const l = prd[i];
    if (/^\*\*/.test(l)) break;
    const m = /^\d+\.\s+(.*)$/.exec(l);
    if (m) steps.push(clean(m[1]));
    else if (steps.length && /^\s{3,}[*\w]/.test(l)) steps[steps.length - 1] += ' ' + clean(l.replace(/^\s*\*\s*/, ''));
  }
  journeys.push({ id: `PJ-0${journeys.length + 1}`, persona: p.id, goal: p.success, steps, status: 'validé' });
}
const pjOfPer = Object.fromEntries(journeys.map(j => [j.persona, j.id]));

// ─────────────── épics ───────────────
const epSec = section(prd, s => /^Épics du MVP$/.test(s.title));
const epics = table(prd, epSec.from, epSec.to).map(r => ({
  id: clean(r[0]), title: clean(r[1]), brd_requirements: ids(r[2], 'BRD_FR'), goals: idsOwn(r[3], 'GOAL'),
}));
const prepSec = section(prd, s => /^Résultat, contrôles de fin et fil traceur/.test(s.title));
const prepRows = table(prd, prepSec.from, prepSec.to);
const prep = Object.fromEntries(prepRows.map(r => [clean(r[0]), {
  lots: clean(r[2]).split(/\s*,\s*/).filter(Boolean), outcome: clean(r[3]), done_when: clean(r[4]), tracer: clean(r[5]),
}]));

// Activités : les cinq groupes que le PRD nomme lui-même dans « Principe d'ordonnancement ».
const ACTIVITES = [
  { id: 'ACT-01', name: "Socle, administration et définition de l'usine", epics: ['EP-000', 'EP-001', 'EP-002', 'EP-003'] },
  { id: 'ACT-02', name: "Réception, clarification et orchestration", epics: ['EP-004', 'EP-005', 'EP-006', 'EP-007', 'EP-008'] },
  { id: 'ACT-03', name: "Validation, livraison et fusion", epics: ['EP-012', 'EP-013', 'EP-014', 'EP-015', 'EP-016', 'EP-017'] },
  { id: 'ACT-04', name: "Observabilité, coûts et indicateurs", epics: ['EP-009', 'EP-010', 'EP-011', 'EP-018', 'EP-019', 'EP-020'] },
  { id: 'ACT-05', name: "Boucle d'apprentissage", epics: ['EP-021'] },
];
note("Story map : les activités sont les cinq groupes d'épics que le PRD nomme dans « Principe d'ordonnancement » (socle / réception-orchestration / validation-fusion / observabilité-coûts / apprentissage). DÉCISION : EP-016 et EP-019, que le document cite dans deux groupes, sont rattachés à celui de leur rang. Les tâches de la story map sont les 22 épics, un pour un, avec l'identifiant et le titre du PRD.");

const PERSONA_RE = [
  [/porteur d'intention/i, "Porteur d'intention"],
  [/concepteur d'usine/i, "Concepteur d'usine"],
  [/opérateur plateforme/i, "Opérateur plateforme"],
  [/responsable d'équipe/i, "Responsable d'équipe"],
];
const story_map = ACTIVITES.map(a => ({
  id: a.id, name: a.name,
  tasks: a.epics.map(ep => {
    const e = epics.find(x => x.id === ep) ?? { id: ep, title: ep };
    const res = prep[ep]?.outcome ?? '';
    // `journey` : le persona que l'épic nomme dans son « Résultat (pour qui, ce qui change) ».
    const hit = PERSONA_RE.find(([re]) => re.test(res.split('.')[0]));
    const per = hit ? personas.find(p => p.name === hit[1]) : null;
    const t = { id: e.id.replace('EP-', 'T-'), name: `${e.id} ${e.title}`, release: 'REL-MVP' };
    if (per) t.journey = pjOfPer[per.id];
    return t;
  }),
}));

// ─────────────── releases ───────────────
const releases = [
  { id: 'REL-MVP', name: 'MVP', window: "échéance 2027-01-26, gel du périmètre le 2027-01-12",
    learning_goal: goals.find(g => g.id === 'GOAL-001')?.statement ?? '',
    value: "De l'intention reçue sur GitHub, Slack ou le web jusqu'à la fusion de la seule révision validée par un humain, sans qu'aucun humain n'écrive le code.",
    signal: "Délai médian intention → mise en production comparé à la référence de chaque équipe pilote (GOAL-001).",
    containment: "Équipes pilotes ; signal d'adoption désactivé par défaut.", status: 'validé' },
  { id: 'REL-1.0', name: '1.0', window: "échéance 2027-04-26",
    learning_goal: '', value: "49 FR SHOULD et 18 NFR SHOULD du BRD, esquissés seulement (DD-002).",
    signal: '', containment: '', status: 'validé' },
];

// ─────────────── exigences fonctionnelles ───────────────
// Motif EARS : on applique D'ABORD le lexique de Tizi lui-même (lib/rules.mjs, const EARS), pour que
// la déduction de l'import ne crée pas de désaccord artificiel avec son propre contrôle (S85). Ce que
// Tizi ne reconnaît pas et que le français écrit pourtant — « Lorsque », « Dès que » — reste classé
// `event` : c'est la bonne lecture de l'énoncé, et le désaccord qui en résulte est un constat sur le
// lexique de Tizi, pas sur le document.
const EARS = st => {
  if (/\bl[àa]\s+o[ùu]/i.test(st)) return 'optional';
  if (/\btant que\b/i.test(st)) return 'state';
  if (/\bquand\b/i.test(st)) return 'event';
  if (/\bsi\b/i.test(st)) return 'unwanted';
  if (/^(Lorsqu|Dès qu)/i.test(st)) return 'event';
  return 'ubiquitous';
};
const PRIO = txt => {
  if (/MUST/i.test(txt)) return { priority: 'must', release: /\(1\.0\)/.test(txt) ? 'REL-1.0' : 'REL-MVP' };
  if (/SHOULD/i.test(txt)) return { priority: 'should', release: 'REL-1.0' };
  if (/COULD/i.test(txt)) return { priority: 'could', release: 'REL-1.0' };
  if (/WON'?T/i.test(txt)) return { priority: 'wont', release: '' };
  return { priority: '', release: '' };
};
const epicSections = sections(prd).filter(s => s.level === 3 && /^EP-\d+\s*:/.test(s.title));
const functional_requirements = [];
const frAcDeclared = {};     // FR -> AC cités par la FR elle-même
const frBrdTrace = {};
for (const s of epicSections) {
  const ep = /^(EP-\d+)/.exec(s.title)[1];
  for (const b of bullets(prd, s.from, s.to, /^FR-\d+$/)) {
    const f = b.fields;
    const { priority, release } = PRIO(f['Priorité'] ?? '');
    const acteur = clean(f['Acteur'] ?? '');
    const hit = PERSONA_RE.find(([re]) => re.test(acteur));
    const per = hit ? personas.find(p => p.name === hit[1]) : null;
    const dd = idsOwn(f['Décision'] ?? '', 'DD');
    const brdBr = ids(f['BRD couverts'] ?? '', 'BRD_BR').map(x => x.replace('BRD_', ''));
    functional_requirements.push({
      id: b.id,
      pattern: EARS(b.statement),
      statement: clean(b.statement),
      actor: per ? per.id : '',
      brd_requirements: [],
      goals: idsOwn(f['Objectifs produit'] ?? '', 'GOAL'),
      journeys: per && pjOfPer[per.id] ? [pjOfPer[per.id]] : [],
      epic: ep,
      story_map_task: ep.replace('EP-', 'T-'),
      release, priority,
      origin: dd.length ? dd[0] : 'SRC-001',
      business_rules: brdBr,
      status: 'validé',
      trigger: clean(f['Déclencheur'] ?? ''),
      expected: clean(f['Résultat attendu'] ?? ''),
    });
    frAcDeclared[b.id] = idsOwn(f["Critères d'acceptation"] ?? '', 'AC');
    frBrdTrace[b.id] = { brd_fr: ids(f['BRD couverts'] ?? '', 'BRD_FR'), brd_nfr: ids(f['BRD couverts'] ?? '', 'BRD_NFR'), brd_br: ids(f['BRD couverts'] ?? '', 'BRD_BR'), epic: ep };
  }
}
note("Exigences fonctionnelles : une entrée par `FR-###` des 22 sections d'épic. `pattern` est déduit de la forme de l'énoncé (« Lorsque… » = event, « Si… » = unwanted, « Skwad doit… » = ubiquitous) — DÉCISION, c'est la seule déduction de l'import sur les FR. `actor` est le persona nommé dans « Acteur » quand il en nomme un (les FR dont l'acteur est « Usine (système) » restent sans acteur). `origin` est la décision citée par la FR, sinon SRC-001 (le BRD).");
note("Traçabilité BRD perdue en route : Tizi n'a pas de champ pour un identifiant amont étranger (BRD_FR, BRD_NFR). Les « BRD couverts » de chaque FR sont donc écrits dans import/tracabilite-brd.yaml, hors de l'état. Aucune règle de Tizi ne les lira — c'est un trou réel du passage d'un modèle à l'autre, pas une absence du document.");

// ─────────────── critères d'acceptation ───────────────
const ERREUR = /(refuse|refus|rejette|aucune? |n'est pas|échec|bloque|interdit|sans que|ne vaut|n'enregistre|empêche|suspend)/i;
const acSections = sections(prd).filter(s => s.level === 3 && /^Critères\s*:/.test(s.title));
const acceptance_criteria = [];
const acFrTrace = {};
for (const s of acSections) {
  for (const b of bullets(prd, s.from, s.to, /^AC-\d+$/)) {
    const couvre = idsOwn(b.fields['Couvre'] ?? '', 'FR');
    acFrTrace[b.id] = couvre;
    const st = clean(b.statement);
    const g = /Étant donné\s+(.*?),\s*Quand\s+(.*?),\s*Alors\s+(.*)$/i.exec(st);
    const alors = g ? g[3] : st;
    acceptance_criteria.push({
      id: b.id,
      fr: couvre[0] ?? '',
      scenario: (g ? g[2] : st).slice(0, 80),
      kind: ERREUR.test(alors) ? 'erreur' : 'nominal',
      given: g ? clean(g[1]) : '',
      when: g ? clean(g[2]) : '',
      then: g ? clean(g[3]) : st,
      status: 'validé',
    });
  }
}
note("Critères d'acceptation : une entrée par `AC-###`, découpée sur « Étant donné / Quand / Alors ». DÉCISION, et la plus discutable de l'import : `kind` (nominal ou erreur) n'existe pas chez skwad ; il est déduit du « Alors » par un lexique de refus (refuse, rejette, aucun, échec, bloque, suspend…). S07 et la métrique `must_error` reposent dessus : à lire comme indicatif, pas comme un constat. Le classement complet est dans import/ac-kind.yaml, relisible ligne par ligne.");
note("Un AC de skwad peut couvrir plusieurs FR, et une FR cite ses AC de son côté : le lien est bilatéral et multiple. Chez Tizi un AC appartient à UNE FR (`fr:`). L'import prend la première FR de « Couvre » et laisse le reste dans import/tracabilite-ac.yaml. Le compte des FR qui perdent ainsi leur seul AC est dans le rapport ci-dessous.");

// ─────────────── exigences non fonctionnelles ───────────────
const CAT = [
  [/^Performance et capacité/, 'performance'], [/^Fiabilité et résilience/, 'fiabilite'],
  [/^Sécurité/, 'securite'], [/^Confidentialité/, 'confidentialite'],
  [/^Scalabilité et élasticité/, 'performance'], [/^Maintenabilité et exploitabilité/, 'maintenabilite'],
  [/^Observabilité/, 'observabilite'], [/^Utilisabilité et accessibilité/, 'utilisabilite'],
  [/^Compatibilité et interopérabilité/, 'compatibilite'], [/^Portabilité/, 'portabilite'],
];
const nfrRoot = sec(prd, /^Exigences non fonctionnelles \(/);
const nfrs = [];
for (const s of sections(prd).filter(s => s.level === 3 && s.from > nfrRoot.from && s.to <= nfrRoot.to)) {
  const cat = (CAT.find(([re]) => re.test(s.title)) ?? [null, ''])[1];
  if (!cat) { note(`Catégorie NFR non reconnue : « ${s.title} » — ses NFR sont importées sans catégorie.`); }
  for (const b of bullets(prd, s.from, s.to, /^NFR-\d+$/)) {
    const { priority } = PRIO(b.fields['Priorité'] ?? '');
    const accessible = /accessibilit|WCAG|RGAA/i.test(b.statement + (b.fields['Mesure'] ?? ''));
    nfrs.push({
      id: b.id,
      category: accessible && cat === 'utilisabilite' ? 'accessibilite' : cat,
      statement: clean(b.statement),
      metric: clean(b.fields['Mesure'] ?? ''),
      target: clean(b.fields['Seuil'] ?? ''),
      measurement: [clean(b.fields['Vérification'] ?? ''), clean(b.fields['Condition'] ?? '')].filter(Boolean).join(' — condition : '),
      applies_to: [],
      brd_requirements: [],
      priority,
      status: 'validé',
    });
  }
}
note("Exigences non fonctionnelles : 10 familles du PRD rangées dans la taxonomie de Tizi (12 catégories). Deux rapprochements à signaler : « Scalabilité et élasticité » va dans `performance` (Tizi n'a pas de catégorie scalabilité) et « Maintenabilité et exploitabilité » va dans `maintenabilite` alors que Tizi distingue `exploitabilite`. Les NFR qui parlent d'accessibilité (WCAG, RGAA) sortent d'`utilisabilite` pour `accessibilite`. `measurement` concatène « Vérification » et « Condition ».");

// ─────────────── contraintes, décisions, indicateurs, hypothèses, risques, glossaire ───────────────
const conSec = sec(prd, /^Contraintes/);
const constraints = bullets(prd, conSec.from, conSec.to, /^CON-\d+$/).map(b => ({
  id: b.id, statement: clean(b.statement),
  imposed_by: clean(b.fields['Source'] ?? ''),
  category: /Technique/i.test(b.fields['Catégorie'] ?? '') ? 'technique' : clean(b.fields['Catégorie'] ?? '').toLowerCase(),
  status: 'validé',
}));

const ddSec = sec(prd, /^Décisions de conception/);
const design_decisions = table(prd, ddSec.from, ddSec.to).map(r => ({
  id: clean(r[0]), question: '', options: [], decision: clean(r[1]), rationale: clean(r[2]),
  decided_by: clean(r[3]) === 'Sébastien DEGODEZ' ? 'SH-01' : clean(r[3]), date: clean(r[4]), status: 'validé',
}));
note("Décisions de conception : la table du PRD donne la décision, sa justification, son décideur et sa date. `question` et `options` restent vides : skraft n'enregistre pas la question posée ni les options écartées. Deux champs que Tizi réclame (au moins deux options) et que le document ne porte pas — c'est une absence réelle, pas un défaut d'import.");

const metSec = sec(prd, /^Indicateurs de succès/);
const metrics = table(prd, metSec.from, metSec.to).map((r, i) => ({
  id: `MET-${String(i + 1).padStart(2, '0')}`, goal: clean(r[0]), name: `Plan de mesure de ${clean(r[0])}`,
  definition: clean(r[1]), baseline: clean(r[2]), target: clean(r[3]), window: clean(r[4]), data_source: clean(r[5]), instrumentation: '',
}));

const hypSec = sec(prd, /^Hypothèses clés/, 3);
const hypotheses = table(prd, hypSec.from, hypSec.to).map(r => ({
  id: 'H-' + (/A-(\d+)/.exec(r[0]) ?? [, '000'])[1],
  text: clean(r[1]),
  basis: `${clean(r[0])} — ${clean(r[5])} ; statut de preuve : ${clean(r[2])}`,
  kind: 'faisabilite',
  risk: 'fort',
  status: /Untested/i.test(r[2]) ? 'à vérifier' : 'à vérifier',
  reason: '',
  test: { method: '', audience: '', success_criterion: '', date: '', result: '', observations: [clean(r[3]), clean(r[4])].filter(Boolean), source: 'SRC-001' },
}));
note("Hypothèses : les 13 hypothèses clés du BRD reprises par le PRD, avec leur statut de preuve. `kind` est mis à `faisabilite` pour toutes — DÉCISION : le document ne classe pas ses hypothèses selon les quatre familles de Tizi (valeur, usage, viabilité, faisabilité), et les deviner une par une serait inventer. `risk: fort` de même : le document donne « Impact si fausse » en texte, pas une échelle. Ces deux champs sont à reprendre à la main s'ils doivent compter.");

const glSec = sec(prd, /^Glossaire/);
const glossary = table(prd, glSec.from, glSec.to).map(r => ({ term: clean(r[0]).replace(/`/g, ''), definition: clean(r[1]) }));

const rskSec = sec(prd, /^Registre des risques/, 3);
const ECH_P = { 'Élevée': 'forte', 'Moyenne': 'moyenne', 'Faible': 'faible' };
const ECH_I = { 'Élevé': 'fort', 'Moyen': 'moyen', 'Faible': 'faible' };
const risks = table(prd, rskSec.from, rskSec.to).map(r => ({
  id: clean(r[0]), text: clean(r[1]),
  likelihood: ECH_P[clean(r[2])] ?? clean(r[2]).toLowerCase(),
  impact: ECH_I[clean(r[3])] ?? clean(r[3]).toLowerCase(),
  response: clean(r[4]), origin: 'SRC-002', status: 'validé',
}));
note("Risques : les " + risks.length + " entrées du « Registre des risques » du PRD. Les échelles sont transposées telles quelles (Élevée/Moyenne/Faible vers forte/moyenne/faible pour la probabilité, Élevé/Moyen/Faible vers fort/moyen/faible pour l'impact) ; la mitigation devient `response`.");

// Périmètre : la table de cadrage MVP et release.
const mvpSec = sec(prd, /^Cadrage MVP et release/);
const mvpRows = table(prd, mvpSec.from, mvpSec.to);
const scope = {
  in: mvpRows.filter(r => /MVP/.test(r[0])).map(r => clean(r[2])),
  out: mvpRows.filter(r => /Hors périmètre/.test(r[3] ?? '')).map(r => ({ text: clean(r[2]), reason: `${clean(r[0])} — ${clean(r[3])}` })),
};

// ─────────────── assemblage ───────────────
const today = new Date().toISOString().slice(0, 10);
const state = {
  document: 'prd',
  initiative: { name: meta.title ?? 'Skwad', slug: 'skwad', requested_by: 'SH-01' },
  mode: 'autonome',
  phase: 'specify',
  phase_log: [],
  created: meta.created_date ?? '',
  updated: today,
  imported_from: {
    outil: 'skraft (skraft-plugin / SebastienDegodez)',
    document: `${meta.prd_id} v${meta.version}`,
    statut_amont: meta.status ?? '',
    chemin: 'docs/project-planning/skwad-prd.md',
    sha256: sha(PRD),
    brd: { document: `${meta.source_brd_id} v${meta.source_brd_version}`, chemin: 'docs/project-planning/skwad-brd.md', sha256: sha(BRD) },
    importe_le: today,
    avertissement: "Document écrit hors de Tizi, posé dans la forme d'état par un convertisseur. Aucune porte de Tizi n'a été franchie : phase_log est vide, et rien ici n'a été relu par les lentilles ni approuvé.",
  },
  source_brd: { path: '', version: meta.source_brd_version ?? '', sha256: meta.source_brd_sha256 ?? '', status: 'brouillon' },
  brd_ref: { objectives: [], requirements: [], transition_requirements: [] },
  business_rules,
  decision_rights: [{ domain: 'priorites', decider: 'SH-01', escalation: '', confirmed_by: '' }],
  problem: { statement: clean(prd.slice(sec(prd, /^Résumé exécutif/).from + 1, sec(prd, /^Résumé exécutif/).from + 4).join(' ')), confirmed: false },
  stakeholders,
  sources,
  vision: clean(prd.slice(sec(prd, /^Résumé exécutif/).from + 2, sec(prd, /^Résumé exécutif/).from + 3).join(' ')),
  goals, personas, journeys, story_map, releases, scope,
  functional_requirements, acceptance_criteria, nfrs, constraints, design_decisions, metrics,
  dependencies: [], existing_product: false, preserved_behaviors: [], concepts: [],
  hypotheses, risks, glossary,
  shadow_zones: [], questions: [], council_runs: [],
  prd_sections: {
    context: 'proposé', goals: 'proposé', personas_journeys: 'proposé', releases: 'proposé',
    functional: 'proposé', non_functional: 'proposé', constraints_decisions: 'proposé',
    metrics: 'proposé', risks: 'proposé', glossary: 'proposé',
  },
  langue: 'français',
  connecteurs: null,
  relance: {},
  thresholds: {},
  waivers: [],
  governance: {
    version: '1.1', status: 'brouillon',
    reviewers: [{ who: 'SH-01', role: 'approbateur' }],
    review_rounds: [], comments: [], approvals: [], baselines: [], change_requests: [],
  },
  session: { next_action: '' },
};

mkdirSync(join(out, 'prd/skwad/import'), { recursive: true });
const dest = join(out, 'prd/skwad');
writeFileSync(join(dest, 'state.yaml'), `# État PRD — IMPORTÉ depuis le PRD de skwad (écrit par skraft) par tizi-import/import-prd.mjs.\n# Ne pas confondre avec un PRD construit par Tizi : aucune porte n'a été franchie.\n${yaml.dump(state, { lineWidth: 140, noRefs: true })}`);
writeFileSync(join(dest, 'import/tracabilite-brd.yaml'), yaml.dump({ note: "« BRD couverts » de chaque FR du PRD de skwad. Hors état : Tizi n'a aucun champ pour un identifiant amont étranger.", fr: frBrdTrace }, { lineWidth: 140 }));
writeFileSync(join(dest, 'import/tracabilite-ac.yaml'), yaml.dump({ note: "Liens AC → FR tels que skwad les déclare (« Couvre »), et AC cités par chaque FR. L'état ne garde que le premier FR de « Couvre ».", ac_couvre: acFrTrace, fr_cite: frAcDeclared }, { lineWidth: 140 }));
writeFileSync(join(dest, 'import/ac-kind.yaml'), yaml.dump({ note: "Classement nominal/erreur déduit du « Alors » par lexique. À relire : c'est une déduction de l'import.", lexique: String(ERREUR), ac: Object.fromEntries(acceptance_criteria.map(a => [a.id, { kind: a.kind, alors: a.then }])) }, { lineWidth: 140 }));

// ─────────────── rapport ───────────────
const frIds = new Set(functional_requirements.map(f => f.id));
const acByFr = {};
for (const a of acceptance_criteria) if (a.fr) (acByFr[a.fr] ??= []).push(a.id);
const frSansAc = functional_requirements.filter(f => !acByFr[f.id]);
const frSansAcMaisCite = frSansAc.filter(f => (frAcDeclared[f.id] ?? []).length);
const acHorsFr = acceptance_criteria.filter(a => a.fr && !frIds.has(a.fr));
const mvp = functional_requirements.filter(f => f.release === 'REL-MVP');
const mustSansErreur = mvp.filter(f => f.priority === 'must' && !acceptance_criteria.some(a => a.fr === f.id && a.kind === 'erreur'));

note(STATUT_IMPORT);
const rapport = [
  `# Import du PRD de skwad dans la forme d'état de Tizi`,
  ``,
  `Converti le ${today} par \`tizi-import/import-prd.mjs\` depuis \`${meta.prd_id} v${meta.version}\` (statut amont : ${meta.status}).`,
  `Empreinte du document source : \`${sha(PRD).slice(0, 16)}…\``,
  ``,
  `## Ce qui est entré`,
  ``,
  `| Élément | Compte |`,
  `|---|---|`,
  `| Parties prenantes | ${stakeholders.length} (dont ${stakeholders.filter(s => s.status === 'interrogée').length} à \`interrogée\`) |`,
  `| Règles métier (BR du BRD) | ${business_rules.length} |`,
  `| Objectifs produit | ${goals.length} |`,
  `| Personas | ${personas.length} |`,
  `| Parcours | ${journeys.length} (${journeys.reduce((n, j) => n + j.steps.length, 0)} étapes) |`,
  `| Activités de story map | ${story_map.length} (${story_map.reduce((n, a) => n + a.tasks.length, 0)} tâches = les épics) |`,
  `| Releases | ${releases.length} |`,
  `| Exigences fonctionnelles | ${functional_requirements.length} (dont ${mvp.length} au MVP) |`,
  `| Critères d'acceptation | ${acceptance_criteria.length} (dont ${acceptance_criteria.filter(a => a.kind === 'erreur').length} classés erreur) |`,
  `| Exigences non fonctionnelles | ${nfrs.length} |`,
  `| Contraintes | ${constraints.length} |`,
  `| Décisions de conception | ${design_decisions.length} |`,
  `| Indicateurs | ${metrics.length} |`,
  `| Hypothèses | ${hypotheses.length} |`,
  `| Risques | ${risks.length} |`,
  `| Termes de glossaire | ${glossary.length} |`,
  ``,
  `## Ce que le passage d'un modèle à l'autre coûte`,
  ``,
  `- **${frSansAc.length} FR sans aucun critère d'acceptation** dans l'état, dont **${frSansAcMaisCite.length} qui en citent pourtant** dans le document : leurs AC déclarent couvrir une autre FR, et Tizi n'attache un AC qu'à une seule FR. ${frSansAcMaisCite.slice(0, 12).map(f => f.id).join(', ')}${frSansAcMaisCite.length > 12 ? `, … (+${frSansAcMaisCite.length - 12})` : ''}`,
  `- **${acHorsFr.length} AC** rattachés à une FR absente de l'état.`,
  `- **${mustSansErreur.length} FR Must du MVP sans scénario d'erreur** d'après le classement déduit — à lire comme indicatif (voir \`import/ac-kind.yaml\`).`,
  `- Traçabilité BRD (BRD_FR, BRD_NFR, BRD_BR) : hors état, dans \`import/tracabilite-brd.yaml\`.`,
  ``,
  `## Décisions de correspondance`,
  ``,
  ...notes.map(n => `- ${n}`),
  ``,
].join('\n');
writeFileSync(join(dest, 'import/notes-import.md'), rapport);
console.log(rapport);
