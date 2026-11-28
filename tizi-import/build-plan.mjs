#!/usr/bin/env node
// Construit le plan (backlog) Tizi de skwad : stories sous la story map, example mapping tiré des
// critères d'acceptation, tâches, itérations.
//
// Tout vient des documents : le découpage des épics préparé par le PRD (résultat, contrôles de fin,
// fil traceur), les lots L1 à L6 et leur contenu, la table des NFR par épic, et le handoff de la
// conception (composants, opérations de contrat, vérifications, spikes).
// Les rapprochements sont marqués « DÉCISION » et récapitulés dans import/notes-plan.md.
import { mkdirSync, writeFileSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import yaml from '/home/diabeo/Projets/Tizi/skills/plan-builder/scripts/lib/vendor/js-yaml.mjs';
import { riskSize } from '/home/diabeo/Projets/Tizi/skills/plan-builder/scripts/lib/rules.mjs';
import { lines, sections, section, bullets, table, ids, idsOwn } from './lib-md.mjs';

const [repo, out] = process.argv.slice(2);
if (!repo || !out) { console.error('Usage : node build-plan.mjs <dépôt skwad> <dossier de sortie>'); process.exit(2); }

const prd = lines(join(repo, 'docs/project-planning/skwad-prd.md'));
const prdState = yaml.load(readFileSync(join(out, 'prd/skwad/state.yaml'), 'utf8'));
const prdHandoff = yaml.load(readFileSync(join(out, 'prd/skwad/handoff/v1.1/handoff.yaml'), 'utf8'));
const sadHandoff = yaml.load(readFileSync(join(out, 'sad/skwad/handoff/v0.1/handoff.yaml'), 'utf8'));
const notes = [];
const note = t => notes.push(t);
const clean = t => String(t ?? '').replace(/\s+/g, ' ').trim();
const sec = (ls, re, level = 2) => section(ls, s => s.level === level && re.test(s.title));
const today = new Date().toISOString().slice(0, 10);

const frs = prdState.functional_requirements.filter(f => f.release === 'REL-MVP');
const acs = prdState.acceptance_criteria;
const acOf = fr => acs.filter(a => a.fr === fr);
const frById = Object.fromEntries(prdState.functional_requirements.map(f => [f.id, f]));

// ─────────────── préparation du découpage, lue dans le PRD ───────────────
const prepSec = section(prd, s => /^Résultat, contrôles de fin et fil traceur/.test(s.title));
const prep = {};
for (const r of table(prd, prepSec.from, prepSec.to)) {
  prep[clean(r[0])] = { title: clean(r[1]), lots: ids(r[2], 'L').length ? ids(r[2], 'L') : clean(r[2]).split(/\s*,\s*/), outcome: clean(r[3]), done_when: clean(r[4]), tracer: clean(r[5]) };
}
const nfrSec = section(prd, s => /^Exigences non fonctionnelles et contraintes par épic/.test(s.title));
const nfrOfEpic = {};
for (const r of table(prd, nfrSec.from, nfrSec.to)) nfrOfEpic[clean(r[0])] = idsOwn(r[2], 'NFR');

// Lots : contenu en FR, avec les plages « FR-147 à FR-170 » développées.
const expand = txt => {
  const out = new Set();
  const t = String(txt);
  for (const m of t.matchAll(/FR-(\d+)\s+à\s+FR-(\d+)/g)) {
    for (let i = +m[1]; i <= +m[2]; i++) out.add(`FR-${String(i).padStart(3, '0')}`);
  }
  for (const m of t.matchAll(/(^|[^A-Z_])FR-(\d+)/g)) out.add(`FR-${m[2].padStart(3, '0')}`);
  return [...out];
};
const lots = [];
for (let i = 0; i < prd.length; i++) {
  const m = /^\*\*(L\d)\s*:\s*(.+?)\*\*\s*\((.+?)\)/.exec(prd[i]);
  if (!m) continue;
  let contenu = '';
  for (let j = i + 1; j < prd.length; j++) {
    if (/^\*\*(L\d)\s*:/.test(prd[j])) break;
    if (/^\s*\*\s+Critère de fin/.test(prd[j])) break;
    contenu += ' ' + prd[j];
  }
  lots.push({ id: m[1], title: clean(m[2]), window: clean(m[3]), frs: expand(contenu) });
}
const lotOfFr = {};
for (const l of lots) for (const f of l.frs) if (!lotOfFr[f]) lotOfFr[f] = l.id;

// ─────────────── conception : composants, opérations, vérifications ───────────────
const compOfFr = {};
for (const w of sadHandoff.work_items ?? []) for (const f of w.frs ?? []) compOfFr[f] = w.id;
const opsOfFr = {};
for (const a of sadHandoff.interfaces ?? []) for (const o of a.operations ?? []) for (const f of o.frs ?? []) (opsOfFr[f] ??= []).push(o.id);
const nrOfNfr = Object.fromEntries((sadHandoff.verifications ?? []).map(v => [v.nfr, v.id]));

// ─────────────── découpage en stories ───────────────
// Les sous-sections `####` d'un épic sont ses groupes naturels ; à défaut, l'ordre des FR.
// Chaque groupe est tranché à 4 FR au plus (règle du PRD : « une story couvre au plus 4 FR »).
const epicSections = sections(prd).filter(s => s.level === 3 && /^EP-\d+\s*:/.test(s.title));
const groupesParEpic = {};
for (const s of epicSections) {
  const ep = /^(EP-\d+)/.exec(s.title)[1];
  const subs = sections(prd).filter(x => x.level === 4 && x.from > s.from && x.to <= s.to);
  const zones = subs.length ? subs.map(x => ({ nom: clean(x.title), from: x.from, to: x.to })) : [{ nom: '', from: s.from, to: s.to }];
  groupesParEpic[ep] = zones.map(z => ({ nom: z.nom, frs: bullets(prd, z.from, z.to, /^FR-\d+$/).map(b => b.id).filter(id => frById[id]?.release === 'REL-MVP') })).filter(z => z.frs.length);
}

const SQUELETTE = ['EP-006', 'EP-007', 'EP-008', 'EP-012', 'EP-013', 'EP-014', 'EP-017'];
const PERSONA_RE = [[/porteur d'intention/i, 'PER-01'], [/concepteur d'usine/i, 'PER-02'], [/opérateur plateforme/i, 'PER-03'], [/responsable d'équipe/i, 'PER-04']];
const perOfName = Object.fromEntries((prdHandoff.personas ?? []).map(p => [p.id, p.name]));
// « afin de <pourquoi> » demande un infinitif, et le PRD écrit ses résultats d'épic à l'indicatif
// (« L'opérateur plateforme ouvre l'instance… »). La transformation est déclarée ici, sujet par sujet et
// verbe par verbe : le sujet est retiré, le verbe passé à l'infinitif, le reste de la phrase intact.
// Un sujet ou un verbe hors de ces deux tables ARRÊTE le script — une correspondance muette finirait
// par écrire du français faux dans 94 issues.
const SUJETS = [
  "L'équipe qui développe Skwad", "Une équipe qui n'a rien déclaré", "Une équipe qui fusionne elle-même",
  "L'opérateur plateforme", "Le concepteur d'usine", "Le porteur d'intention", "Le responsable d'équipe",
  "L'équipe",
];
const VERBES = {
  dispose: 'disposer', ouvre: 'ouvrir', décrit: 'décrire', soumet: 'soumettre', sait: 'savoir',
  obtient: 'obtenir', voit: 'voir', branche: 'brancher', suit: 'suivre', connaît: 'connaître',
  est: 'être', reçoit: 'recevoir', éprouve: 'éprouver', garde: 'garder', accepte: 'accepter',
  mesure: 'mesurer', prouve: 'prouver', consulte: 'consulter',
  // Verbes coordonnés : « soumet … ET SUIT son avancement » demande le même infinitif que le premier.
  peut: 'pouvoir', lit: 'lire', fixe: 'fixer', reprend: 'reprendre', rejette: 'rejeter',
  exporte: 'exporter', applique: 'appliquer',
};
// Un verbe coordonné au premier ne se conjugue qu'après « et » ou « ou », éventuellement derrière un
// pronom objet. « et LE PORTEUR est averti » ou « et UN COMMIT … bloque » ouvrent une proposition avec
// son propre sujet : le mot qui suit n'est pas dans la table, et la phrase reste intacte.
const coordonne = t => t.replace(/\b(et|ou)\s+((?:les?|la|l')\s*)?([a-zéèêàçîû]+)\b/gi, (m, c, pron, v) => {
  const inf = VERBES[v.toLowerCase()];
  return inf ? `${c} ${pron ? pron.trim() + ' ' : ''}${inf}` : m;
});
const pourquoi = (res, ep) => {
  const r = clean(res);
  if (!r) return '';
  const suj = SUJETS.find(x => r.startsWith(x));
  if (!suj) { console.error(`Sujet non reconnu dans le résultat de ${ep} : « ${r.slice(0, 60)}… » — ajoute-le à SUJETS.`); process.exit(1); }
  const reste = r.slice(suj.length).trim();
  const verbe = reste.split(/\s+/)[0];
  const inf = VERBES[verbe];
  if (!inf) { console.error(`Verbe non reconnu dans le résultat de ${ep} : « ${verbe} » — ajoute-le à VERBES.`); process.exit(1); }
  return coordonne(clean(`${inf} ${reste.slice(verbe.length).trim()}`)).replace(/\.$/, '');
};

// Coupe sur une frontière de mot : un titre d'issue tronqué en plein mot se relit mal et se cherche mal.
const coupe = (t, n) => {
  const c = clean(t).replace(/\.$/, '');
  if (c.length <= n) return c;
  const d = c.slice(0, n);
  const i = d.lastIndexOf(' ');
  return (i > n * 0.6 ? d.slice(0, i) : d).replace(/[,;:]$/, '');
};
const clauseEntiere = frList => {
  const st = frById[frList[0]]?.statement ?? '';
  return clean(st.replace(/^(Lorsqu'|Lorsque |Quand |Si |Dès qu')/i, '').replace(/^.*?,\s*Skwad doit\s*/i, '').replace(/^Skwad doit\s*/i, '').replace(/^L'usine doit\s*/i, '')
    // « permettre à <acteur> de faire X » est le devoir du système ; ce que la story veut, c'est X.
    .replace(/^permettre (?:à|aux) [^,]{3,60}? de\s+/i, ''))
    .replace(/\.$/, '');
};
const titreCourt = frList => {
  const st = frById[frList[0]]?.statement ?? '';
  const c = st.replace(/^(Lorsqu'|Lorsque |Quand |Si |Dès qu')/i, '').replace(/^.*?,\s*Skwad doit\s*/i, '').replace(/^Skwad doit\s*/i, '').replace(/^L'usine doit\s*/i, '');
  return coupe(c, 90);
};

let usN = 0, exN = 0, tkN = 0;
const stories = [], examples = [], tasks = [];
const sansLot = [];

for (const s of epicSections) {
  const ep = /^(EP-\d+)/.exec(s.title)[1];
  const p = prep[ep] ?? {};
  const tracerFrs = idsOwn(p.tracer ?? '', 'FR').filter(id => frById[id]?.release === 'REL-MVP');
  const dejaVues = new Set();
  const lots_ = [];

  // 1. Le fil traceur devient la première story de l'épic, quand le PRD en nomme les FR.
  if (tracerFrs.length) { lots_.push({ nom: 'Fil traceur', frs: tracerFrs.slice(0, 4), tracer: true }); tracerFrs.slice(0, 4).forEach(f => dejaVues.add(f)); }
  // 2. Puis les groupes, par tranches de 4 FR au plus.
  for (const g of (groupesParEpic[ep] ?? [])) {
    const restantes = g.frs.filter(f => !dejaVues.has(f));
    for (let i = 0; i < restantes.length; i += 4) {
      const paquet = restantes.slice(i, i + 4);
      paquet.forEach(f => dejaVues.add(f));
      lots_.push({ nom: g.nom, frs: paquet, tracer: false });
    }
  }

  for (const g of lots_) {
    const id = `US-${String(++usN).padStart(3, '0')}`;
    const hit = PERSONA_RE.find(([re]) => re.test(clean(p.outcome ?? '').split('.')[0]));
    const acteurFr = g.frs.map(f => frById[f]?.actor).find(Boolean);
    const persona = acteurFr || (hit ? hit[1] : '');
    const lot = lotOfFr[g.frs[0]] ?? lotOfFr[g.frs.find(f => lotOfFr[f])] ?? '';
    if (!lot) sansLot.push(id);
    const rang = lot ? +lot.slice(1) : 0;

    const regles = g.frs.map(f => ({ ref: f, text: clean(frById[f]?.statement ?? ''), examples: [] }));
    for (const r of regles) {
      for (const a of acOf(r.ref)) {
        const exId = `EX-${String(++exN).padStart(3, '0')}`;
        r.examples.push(exId);
        examples.push({ id: exId, story: id, rule: r.ref, title: clean(a.scenario), given: a.given, when: a.when, then: a.then, ac: a.id, status: 'validé' });
      }
    }
    stories.push({
      id,
      title: coupe(`${ep} — ${g.tracer ? 'fil traceur : ' : ''}${g.nom && !g.tracer ? g.nom + ' : ' : ''}${titreCourt(g.frs)}`, 100),
      who: persona ? perOfName[persona] ?? persona : coupe((p.outcome ?? '').split(/\s+/).slice(0, 3).join(' '), 40),
      what: clauseEntiere(g.frs),
      why: pourquoi(p.outcome, ep),
      persona,
      lane: 'standard',
      map_task: ep.replace('EP-', 'T-'),
      frs: g.frs,
      game: rang <= 1 ? 'ouverture' : rang <= 4 ? 'milieu' : 'fin',
      demo: g.tracer ? clean(p.tracer ?? '') : '',
      release: 'REL-MVP',
      skeleton: g.tracer && SQUELETTE.includes(ep),
      depends_on: [],
      example_map: { session: { date: '', participants: [] }, rules: regles, questions: [] },
      status: 'validé',
    });

    // Une tâche de développement par story : une PR, un composant, ses opérations de contrat.
    const elements = [...new Set(g.frs.map(f => compOfFr[f]).filter(Boolean))];
    const operations = [...new Set(g.frs.flatMap(f => opsOfFr[f] ?? []))];
    const verifications = g.tracer ? [...new Set((nfrOfEpic[ep] ?? []).map(n => nrOfNfr[n]).filter(Boolean))] : [];
    tasks.push({
      id: `TK-${String(++tkN).padStart(3, '0')}`, kind: 'dev',
      title: coupe(`${ep} — ${g.nom ? g.nom + ' : ' : ''}${titreCourt(g.frs)}`, 100),
      story: id, elements, operations, threats: [], verifications, depends_on: [],
      assignee_type: 'humain', iteration: lot ? `IT-${rang}` : '', status: 'proposé',
    });
  }
}

// Spikes : ceux que le handoff de la conception transmet.
const spikeTasks = (sadHandoff.spikes ?? []).map((h, i) => ({
  id: `TK-${String(++tkN).padStart(3, '0')}`, kind: 'spike',
  title: clean(h.text).slice(0, 110), story: '', spike_of: h.id,
  elements: [], operations: [], threats: [], verifications: [], depends_on: [],
  assignee_type: 'humain', iteration: i < 1 ? 'IT-1' : 'IT-2', status: 'proposé',
}));
tasks.push(...spikeTasks);

// Taille de chaque tâche : calculée par riskSize() de Tizi, jamais déclarée.
const planPartiel = { stories, examples, tasks };
const refsPartiel = { sad: sadHandoff };
for (const t of tasks) {
  const r = riskSize(t, planPartiel, refsPartiel);
  t.size = r.size;
  t.review_size = r.size === 'XL' ? 'L' : r.size === 'L' ? 'M' : 'S';
}

// Itérations : les six lots du PRD, sans date — DD-042 dit que leurs dates sont indicatives et que
// les jalons du backlog n'en portent pas.
const iterations = lots.map(l => ({
  id: `IT-${l.id.slice(1)}`, goal: `${l.id} — ${l.title}`, start: '', end: '', capacity: 0,
  status: 'proposé',
}));

// ─────────────── état du plan ───────────────
const state = {
  document: 'plan',
  initiative: { name: prdState.initiative?.name ?? 'Skwad', slug: 'skwad' },
  phase: 'schedule',
  phase_log: [],
  created: today,
  updated: today,
  imported_from: {
    outil: 'skraft (skraft-plugin / SebastienDegodez)',
    avertissement: "Backlog construit mécaniquement depuis le PRD et le modèle de domaine de skwad, par tizi-import/build-plan.mjs. Aucun example mapping n'a eu lieu : les règles et les exemples de chaque story sont les FR et les critères d'acceptation du document, pas le produit d'un atelier. Aucune story n'est donc « prête » au sens de la Definition of Ready, et le plan le dit.",
    importe_le: today,
  },
  sources_handoff: { prd: 'prd/skwad/handoff/v1.1/handoff.yaml', sad: 'sad/skwad/handoff/v0.1/handoff.yaml' },
  settings: {
    cadence: 'sprint', release: 'REL-MVP', story_format: 'phrase',
    sizes: { S: 1, M: 2, L: 3, XL: 5 }, max_rules_per_story: 4, agent_max_size: 'M',
    export: { proof: false }, context_budget: { target: 1600, max: 3000 },
    attention_capacity: 0, attention: { validation: 15, question: 10, revue: 30 }, attention_by_size: {},
    sprint: { length_days: 10, capacity: 0 }, flow: { wip_limit: 0, replenish_batch: 0 },
    github: { repo: 'freecompub/skwad' },
    jira: { project_key: '', epic_from: 'activity', use_fix_versions: false, issue_types: { epic: 'Epic', story: 'Story', subtask: 'Sub-task', task: 'Task' } },
  },
  definition_of_ready: [
    "La story est rattachée à une tâche de la story map et à au moins une FR.",
    "L'example mapping a eu lieu avec le métier, le développement et le test.",
    "Chaque règle a au moins un exemple ; aucune question n'est ouverte.",
    "Les spikes dont elle dépend sont terminés.",
  ],
  definition_of_done: [
    "Le code est revu et fusionné par une PR qui cite la tâche.",
    "Les exemples de la story passent en test automatisé.",
    "Les vérifications de NFR prévues à l'étape « tests » pour les éléments touchés passent.",
    "Les ADR concernés sont respectés (moyen de confirmation appliqué).",
    "La documentation touchée est à jour ; le changement est déployable.",
  ],
  stories, examples, tasks, iterations,
  replenishments: [], release_tracking: [], hypotheses: [], risks: [],
  // Ce que la construction du backlog a découvert et que rien d'autre ne garderait. Un écart ne se
  // corrige pas dans le plan : il s'inscrit ici et il remonte en demande de changement (SKILL.md,
  // « Hors périmètre »). Les deux zones sont dans le générateur, pas ajoutées à la main dans l'état :
  // une régénération ne doit pas les effacer.
  shadow_zones: [
    {
      id: 'ZO-001', type: 'conflit_amont', blocking: true, status: 'ouverte', ask_to: 'SH-01',
      question: "À quel niveau la story map doit-elle porter l'épic ? Le PRD exige « un épic du PRD donne un épic du backlog, avec le même identifiant et le même titre » (préparation du découpage, DD-041), mais ce backlog met les 22 épics au niveau des TÂCHES de story map (T-001 à T-021) et les 5 groupes d'ordonnancement du PRD au niveau des ACTIVITÉS. Or l'export de Tizi ne sort que l'activité (label `activite:<ACT>` sur GitHub, Epic sur Jira) : les 22 épics ne sortent donc nulle part, et ce sont eux que l'équipe nomme. Trois issues : (1) refaire le découpage avec l'épic comme activité et la sous-section `####` du PRD comme tâche — la story map vit dans le PRD, donc cascade PRD v1.2, conception, plan, issues ; (2) faire sortir aussi la tâche de story map en label, ce qui demande un changement de Tizi (`plan-operations.mjs`) ; (3) assumer que l'épic ne se lise que dans le titre de chaque issue.",
      resolution: '', posee: [],
    },
    {
      id: 'ZO-002', type: 'mesure_non_planifiee', blocking: false, status: 'ouverte', ask_to: 'SH-01',
      question: "29 vérifications de NFR de l'étape « tests » ne sont planifiées dans aucune tâche (couverture 19/48, soit 39,6 %). La cause est structurelle : EP-000 porte 16 NFR transverses et AUCUNE FR, par construction du PRD — un découpage piloté par les FR ne lui donne donc aucune story, et rien ne vérifie ce qu'il devait vérifier. Faut-il une story de socle sans FR (ce que Tizi refuse : « une story repose sur au moins une FR »), des FR pour EP-000 dans le PRD, ou des tâches de vérification rattachées aux stories qui touchent les éléments concernés ?",
      resolution: '', posee: [],
    },
  ],
  questions: [], council_runs: [],
  plan_sections: { story_map: 'proposé', stories: 'proposé', tasks: 'proposé', schedule: 'proposé', dod: 'proposé' },
  langue: 'français', thresholds: {}, waivers: [],
  governance: {
    version: '0.1', status: 'brouillon', reviewers: [{ who: 'SH-01', role: 'approbateur' }],
    review_rounds: [], comments: [], approvals: [], baselines: [],
    // La planification ne modifie pas le PRD : elle demande. CR-001 est la demande que ZO-001 appelle.
    change_requests: [
      {
        id: 'CR-001', target: 'prd', raised_by: 'SH-01', date: today, status: 'en_attente',
        concerns: ['ZO-001'],
        request: "Porter l'épic au niveau des activités de la story map du PRD. Aujourd'hui la story map du PRD a 5 activités (les groupes d'ordonnancement du « Principe d'ordonnancement ») et 22 tâches (les épics). La doctrine du PRD lui-même demande l'inverse : l'épic est l'unité que le backlog reprend « avec le même identifiant et le même titre ». Proposition : activité = épic (22, de EP-000 à EP-021), tâche de story map = sous-section `####` de l'épic dans le PRD (« Chronologie », « Budgets », « Reprise et notifications »…), story = 4 FR au plus. Les 5 groupes d'ordonnancement ne sont pas perdus : ils sont déjà portés par les itérations IT-1 à IT-6, qui sont les lots L1 à L6.",
        impact: "La story map vient du PRD et le plan ne la refait pas : la demande vaut une version du PRD (v1.2), un nouveau handoff, la régénération de la conception et du plan, et la mise à jour des 94 issues. Sans elle, les 22 épics n'existent dans GitHub que dans le titre des issues.",
      },
    ],
    backlog_approvals: [],
  },
  // `depends_on` est vide partout, et ce n'est pas un oubli : le PRD référence ses exigences (« ou »,
  // « notamment », « hors … traités par ») mais ne déclare aucun ordre, et sa propre règle interdit la
  // dépendance qui ne fait que redire l'ordre de construction. L'ordonnancement se tranche en séance,
  // pas par déduction — et `S72` dit où : 17 couples (itération, composant) où plusieurs tâches se
  // marchent dessus sans ordre déclaré.
  session: { next_action: "Trancher les dépendances réelles entre tâches : 17 couples (itération, composant) portent 265 constats S72, le plus chargé étant IT-2 / CP-07 avec 14 tâches sur le même composant. À faire avec ZO-001 (le niveau de l'épic), puisque les deux changent le découpage." },
};

const dest = join(out, 'plan/skwad');
mkdirSync(join(dest, 'import'), { recursive: true });
writeFileSync(join(dest, 'state.yaml'), `# État du plan — backlog construit depuis les documents de skwad par tizi-import/build-plan.mjs.\n# Aucune porte de Tizi n'a été franchie, aucun example mapping n'a eu lieu.\n${yaml.dump(state, { lineWidth: 140, noRefs: true })}`);

// ─────────────── rapport ───────────────
const parTaille = t => tasks.filter(x => x.size === t).length;
const parLot = l => tasks.filter(t => t.iteration === `IT-${l.slice(1)}`).length;
const frCouvertes = new Set(stories.flatMap(s => s.frs));
const frOubliees = frs.filter(f => !frCouvertes.has(f.id));
note("Forme des stories : `story_format: phrase` — « En tant que …, je veux …, afin de … » —, demandée par l'utilisateur. Le `pourquoi` est le résultat de l'épic tel que le PRD l'écrit, mis à l'infinitif que « afin de » exige : son sujet est retiré et son premier verbe conjugué, par deux tables déclarées dans le convertisseur (8 sujets, 18 verbes). Un sujet ou un verbe hors de ces tables arrête le script au lieu d'écrire du français faux. Le résultat original de chaque épic est en regard dans import/pourquoi-des-epics.md.");
note("Limite à connaître sur le `quoi` : c'est la clause de la première FR de la story, et une FR dit ce que le SYSTÈME doit faire. « Skwad doit permettre à l'opérateur plateforme de créer un compte » devient « créer un compte » — le vouloir de la personne —, mais « Skwad doit afficher une page » reste « afficher une page », qui se lit comme un devoir du système et non comme un souhait d'utilisateur. Le réécrire story par story serait réécrire le document : c'est le signe que ces stories sont dérivées d'exigences système, pas rédigées comme des stories.");
note(`Stories : ${stories.length}, découpées épic par épic. Le fil traceur que le PRD propose pour chaque épic devient sa première story (${stories.filter(s => /fil traceur/.test(s.title)).length} épics en nomment un) ; les sous-sections \`####\` du PRD servent de groupes, et chaque groupe est tranché à 4 FR au plus, comme le PRD le demande. ${stories.filter(s => s.skeleton).length} stories portent le squelette de bout en bout du lot L1.`);
note(`Example mapping : les règles d'une story sont ses FR (jamais une règle inventée ici), et ses exemples sont les critères d'acceptation du PRD, repris tels quels avec leur identifiant (${examples.length} exemples). DÉCISION, et c'est la limite du procédé : \`example_map.session.date\` reste VIDE. Aucun atelier n'a eu lieu, donc aucune story n'est « prête » au sens calculé de Tizi. Remplir cette date ferait passer ${stories.length} stories pour prêtes sur une formalité.`);
note(`Tâches : une tâche de développement par story, plus ${spikeTasks.length} spikes transmis par le handoff de la conception. Les éléments touchés viennent de l'allocation des FR aux composants, les opérations de contrat des FR citées par chaque opération, et les vérifications de NFR de la table « NFR par épic » du PRD, portées par le fil traceur de l'épic.`);
note(`Tailles : calculées par \`riskSize()\` de Tizi — ${parTaille('S')} S, ${parTaille('M')} M, ${parTaille('L')} L, ${parTaille('XL')} XL. Personne ne déclare de taille chez skwad ; celles-ci sont donc un calcul, pas une estimation d'équipe.`);
note(`Itérations : les six lots du PRD, SANS DATE. DD-042 du PRD le dit explicitement — « seul l'ordre des lots est repris : leurs dates sont indicatives et les jalons du backlog n'ont pas d'échéance ». Les dates de L1 et L2 sont d'ailleurs déjà passées. \`capacity: 0\` : aucune capacité d'équipe n'est déclarée dans les documents.`);
note(`Affectation : toutes les tâches sont \`humain\`. Les confier à un agent est une décision d'équipe, et Tizi la refuserait de toute façon sur une story non prête (S45).`);

const rapport = [
  `# Backlog de skwad construit par Tizi`,
  ``,
  `Construit le ${today} par \`tizi-import/build-plan.mjs\`, sur le handoff du PRD v1.1 et celui de la conception v0.1.`,
  ``,
  `## Ce que contient le plan`,
  ``,
  `| Élément | Compte |`,
  `|---|---|`,
  `| Stories | ${stories.length} |`,
  `| Exemples (critères d'acceptation repris) | ${examples.length} |`,
  `| Tâches | ${tasks.length} (dont ${spikeTasks.length} spikes) |`,
  `| Itérations | ${iterations.length} |`,
  `| FR du MVP couvertes | ${frCouvertes.size} sur ${frs.length} |`,
  ``,
  `### Tâches par lot`,
  ``,
  `| Itération | Lot | Tâches |`,
  `|---|---|---|`,
  ...lots.map(l => `| IT-${l.id.slice(1)} | ${l.title} | ${parLot(l.id)} |`),
  ``,
  `### Tailles calculées`,
  ``,
  `| S | M | L | XL |`,
  `|---|---|---|---|`,
  `| ${parTaille('S')} | ${parTaille('M')} | ${parTaille('L')} | ${parTaille('XL')} |`,
  ``,
  frOubliees.length ? `**${frOubliees.length} FR du MVP ne sont portées par aucune story** : ${frOubliees.slice(0, 20).map(f => f.id).join(', ')}${frOubliees.length > 20 ? ` … (+${frOubliees.length - 20})` : ''}` : `Toutes les FR du MVP sont portées par une story.`,
  sansLot.length ? `\n**${sansLot.length} stories ne tombent dans aucun lot du PRD** : ${sansLot.slice(0, 15).join(', ')}${sansLot.length > 15 ? ' …' : ''}` : '',
  ``,
  `## Décisions de correspondance`,
  ``,
  ...notes.map(n => `- ${n}`),
  ``,
].join('\n');
writeFileSync(join(dest, 'import/notes-plan.md'), rapport);
writeFileSync(join(dest, 'import/pourquoi-des-epics.md'), [
  "# Le « pourquoi » de chaque story, épic par épic",
  "",
  "`afin de <pourquoi>` demande un infinitif. Voici, pour les 22 épics, le résultat tel que le PRD l'écrit",
  "et l'infinitif que le convertisseur en tire. À relire : c'est la seule réécriture de l'import.",
  "",
  "| Épic | Résultat du PRD | « afin de … » |",
  "|---|---|---|",
  ...Object.entries(prep).map(([ep, p]) => `| ${ep} | ${clean(p.outcome)} | ${pourquoi(p.outcome, ep)} |`),
  "",
].join('\n'));
console.log(rapport);
