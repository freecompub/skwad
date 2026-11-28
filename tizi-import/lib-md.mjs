// Lecture du Markdown de skraft : sections, puces à sous-champs, tableaux.
// Aucune déduction ici : ces fonctions ne font que découper ce qui est écrit.
import { readFileSync } from 'node:fs';

export const lines = p => readFileSync(p, 'utf8').split('\n');

// Front matter YAML brut (texte), sans l'interpréter.
export function frontMatter(ls) {
  if (ls[0] !== '---') return '';
  const end = ls.indexOf('---', 1);
  return end < 0 ? '' : ls.slice(1, end).join('\n');
}

// Toutes les sections : { level, title, from, to } — `from` est la ligne du titre, `to` exclusive.
export function sections(ls) {
  const out = [];
  ls.forEach((l, i) => {
    const m = /^(#{1,6})\s+(.*)$/.exec(l);
    if (m) out.push({ level: m[1].length, title: m[2].trim(), from: i, to: ls.length });
  });
  out.forEach((s, i) => {
    for (let j = i + 1; j < out.length; j++) if (out[j].level <= s.level) { s.to = out[j].from; break; }
  });
  return out;
}

export const section = (ls, pred) => sections(ls).find(pred);

// Puces de la forme :
//   * `ID-001` : énoncé (éventuellement sur plusieurs lignes)
//     * Champ : valeur
// Rend [{ id, statement, fields: { Champ: valeur } , line }]
export function bullets(ls, from, to, idRe = /^[A-Z_]+-\d+$/) {
  const out = [];
  let cur = null, lastField = null;
  for (let i = from; i < to; i++) {
    const l = ls[i];
    const head = /^\*\s+`([^`]+)`\s*:\s*(.*)$/.exec(l);
    if (head && idRe.test(head[1])) {
      if (cur) out.push(cur);
      cur = { id: head[1], statement: head[2].trim(), fields: {}, line: i + 1 };
      lastField = null;
      continue;
    }
    if (!cur) continue;
    if (/^\*\s/.test(l)) { out.push(cur); cur = null; lastField = null; continue; }   // autre puce de premier niveau
    const sub = /^\s{2,3}\*\s+([^:]{2,60}?)\s*:\s*(.*)$/.exec(l);
    if (sub) { lastField = sub[1].trim(); cur.fields[lastField] = sub[2].trim(); continue; }
    const subsub = /^\s{4,}\*\s+(.*)$/.exec(l);                                       // sous-liste d'un champ
    if (subsub && lastField) { cur.fields[lastField] += (cur.fields[lastField] ? ' ' : '') + subsub[1].trim(); continue; }
    const cont = /^\s*\S/.test(l) ? l.trim() : '';                                    // continuation d'énoncé
    if (cont && !lastField) cur.statement += ' ' + cont;
    else if (cont && lastField) cur.fields[lastField] += ' ' + cont;
  }
  if (cur) out.push(cur);
  return out;
}

// Lignes d'un tableau Markdown : rend [[cellules]] sans l'en-tête ni le séparateur.
export function table(ls, from, to) {
  const rows = [];
  let seenHeader = false;
  for (let i = from; i < to; i++) {
    const l = ls[i].trim();
    if (!l.startsWith('|')) { if (seenHeader && rows.length) break; continue; }
    const cells = l.replace(/^\|/, '').replace(/\|$/, '').split('|').map(c => c.trim());
    if (cells.every(c => /^:?-{2,}:?$/.test(c))) { seenHeader = true; continue; }
    if (!seenHeader) continue;
    rows.push(cells);
  }
  return rows;
}

export const ids = (txt, prefix) => {
  const re = new RegExp(`\\b${prefix}-\\d+\\b`, 'g');
  return [...new Set(String(txt ?? '').match(re) ?? [])];
};

// Identifiants d'un préfixe SANS le préfixe BRD_ devant (FR-001 mais pas BRD_FR-001).
export const idsOwn = (txt, prefix) => {
  const re = new RegExp(`(^|[^A-Z_])(${prefix}-\\d+)\\b`, 'g');
  const out = [];
  let m;
  while ((m = re.exec(String(txt ?? ''))) !== null) out.push(m[2]);
  return [...new Set(out)];
};
