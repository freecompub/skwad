// Pre-activation of skraft-slice: decides whether the run goes ahead and on which PRD.
//
// Keeps an issue opened with the label `skraft-slice` (the form or free text), the label added
// later, a `/skraft-slice [path]` comment on such an issue, or a dispatch. The PRD is FOUND, in this
// order: (1) the path of the latest `/skraft-slice <path>` comment of a writer on the issue (the
// product owner's answer), (2) the PRD field of the form, (3) discovery — every docs/**/*.md the
// plugin's prd-inventory.mjs reads at least one FR id in. One candidate: the run goes ahead. None,
// several, or a path that is not a PRD: one comment on the issue (in French) asks for the path, and
// the run stops cleanly — never a failed run. The same question is never asked twice (hidden marker).
//
//   node skraft-slice-resolve.mjs --plugin DIR     (event from GITHUB_* and the env of the step)
import { spawnSync } from 'node:child_process'
import { createHash } from 'node:crypto'
import { appendFileSync, existsSync, readFileSync, readdirSync, statSync } from 'node:fs'
import { join, relative, resolve, sep } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const LABEL = 'skraft-slice'
const MARKER = '<!-- skraft-slice:resolve'
const PRD_PATH = /^docs\/[A-Za-z0-9._/-]+\.md$/
const SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/
const EPICS = /^EP-\d{3,}(?:,EP-\d{3,})*$/
const WRITERS = new Set(['admin', 'maintain', 'write'])
const TRUSTED_ASSOCIATIONS = new Set(['OWNER', 'MEMBER', 'COLLABORATOR'])
/** GitHub sends `labeled` with `opened` when the form applies the label: the `opened` run handles it. */
const LABELED_AT_OPENING_MS = 60_000

/** The first line of a form section (`### PRD`), empty when absent or `_No response_`. @param {string} body @param {string} label */
export const formField = (body, label) => {
  const lines = String(body ?? '').split(/\r?\n/)
  const start = lines.findIndex((line) => line.trim().toLowerCase() === `### ${label.toLowerCase()}`)
  if (start < 0) return ''
  const value = (lines.slice(start + 1).find((line) => line.trim() !== '') ?? '').trim()
  return value.startsWith('###') || value === '_No response_' ? '' : value
}

/** `/skraft-slice [path]`: null when the text is not the command, '' without a path. @param {string} body */
export const slashPath = (body) => {
  const match = /^\/skraft-slice(?:\s+(\S+))?\s*(?:\r?\n|$)/.exec(String(body ?? '').trim())
  return match ? cleanPath(match[1] ?? '') : null
}

/** @param {string} path */
const cleanPath = (path) => path.trim().replace(/^`|`$/g, '').replace(/^\.\//, '')

/** @param {string} dir @returns {string[]} */
const markdownFiles = (dir) => readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
  const path = join(dir, entry.name)
  if (entry.isDirectory()) return markdownFiles(path)
  return entry.isFile() && entry.name.endsWith('.md') ? [path] : []
})

/**
 * Every docs/**\/*.md that defines at least one FR id, as the plugin's inventory reads it.
 * @param {string} cwd @param {(text: string) => { epics: unknown[], requirements: { kind: string }[] }} inventoryOf
 */
export const discoverPrds = (cwd, inventoryOf) => {
  const docs = join(cwd, 'docs')
  if (!existsSync(docs)) return []
  return markdownFiles(docs).map((file) => ({ path: relative(cwd, file).split(sep).join('/'), ...countsOf(readFileSync(file, 'utf8'), inventoryOf) }))
    .filter((candidate) => candidate.fr > 0)
    .sort((a, b) => a.path.localeCompare(b.path))
}

/** @param {string} text @param {(text: string) => any} inventoryOf */
const countsOf = (text, inventoryOf) => {
  const inventory = inventoryOf(text)
  return { fr: inventory.requirements.filter((r) => r.kind === 'FR').length, epics: inventory.epics.length }
}

/**
 * Why an explicit path cannot be sliced, or null.
 * @param {string} cwd @param {string} path @param {(text: string) => any} inventoryOf
 */
export const pathProblem = (cwd, path, inventoryOf) => {
  if (!PRD_PATH.test(path) || path.split('/').includes('..')) return 'doit être un fichier `.md` sous `docs/`'
  const file = join(cwd, path)
  if (!existsSync(file) || !statSync(file).isFile()) return "n'existe pas dans le dépôt"
  if (countsOf(readFileSync(file, 'utf8'), inventoryOf).fr === 0) return 'ne définit aucune exigence `FR-###`'
  return null
}

/**
 * The decision of pre-activation, without any call to GitHub.
 * @param {{ event: string, action?: string, addedLabel?: string, issue?: { number: number, isPr: boolean, labels: string[], createdAt: string, body: string } | null,
 *   comment?: string | null, comments?: { body: string, writer: boolean }[], inputs?: { prd?: string, slug?: string, epics?: string },
 *   cwd: string, inventoryOf: (text: string) => any, now?: number }} request comments: the issue's comments, oldest first
 * @returns {{ action: 'skip', why: string } | { action: 'proceed', prd: string, source: string, slug: string, epics: string, issue: string }
 *   | { action: 'ask', kind: 'several' | 'none' | 'invalid', candidates: { path: string, fr: number, epics: number }[], path?: string, problem?: string, issue: string, slug: string, epics: string }}
 */
export const resolveRequest = ({ event, action, addedLabel, issue = null, comment = null, comments = [], inputs = {}, cwd, inventoryOf, now = Date.now() }) => {
  const skip = (why) => ({ action: /** @type {const} */ ('skip'), why })
  let explicit = ''
  let source = ''
  let slug = ''
  let epics = ''
  if (event === 'workflow_dispatch') {
    explicit = cleanPath(inputs.prd ?? '')
    source = 'input'
    slug = (inputs.slug ?? '').trim()
    epics = (inputs.epics ?? '').replace(/\s+/g, '')
  } else {
    if (!issue) return skip('no issue in the event')
    if (issue.isPr) return skip('a pull request')
    if (!issue.labels.includes(LABEL)) return skip(`the issue has no ${LABEL} label`)
    if (event === 'issues' && action === 'labeled') {
      if (addedLabel !== LABEL) return skip('another label')
      if (now - Date.parse(issue.createdAt) < LABELED_AT_OPENING_MS) return skip('label applied when the issue was opened: the opened run handles it')
    }
    if (event === 'issue_comment' && slashPath(comment ?? '') === null) return skip(`not a /${LABEL} comment`)
    const answered = comments.filter((c) => c.writer).map((c) => slashPath(c.body)).filter((path) => path).at(-1)
    if (answered) { explicit = answered; source = 'comment' } else { explicit = cleanPath(formField(issue.body, 'PRD')); source = 'form' }
    slug = formField(issue.body, 'Slug')
    epics = formField(issue.body, 'Epics').replace(/\s+/g, '')
  }
  if (slug && !SLUG.test(slug)) slug = ''
  if (epics && !EPICS.test(epics)) epics = ''
  const issueNumber = issue ? String(issue.number) : ''
  const candidates = () => discoverPrds(cwd, inventoryOf)
  if (explicit) {
    const problem = pathProblem(cwd, explicit, inventoryOf)
    if (!problem) return { action: 'proceed', prd: explicit, source, slug, epics, issue: issueNumber }
    return { action: 'ask', kind: 'invalid', path: explicit, problem, candidates: candidates(), issue: issueNumber, slug, epics }
  }
  const found = candidates()
  if (found.length === 1) return { action: 'proceed', prd: found[0].path, source: 'discovered', slug, epics, issue: issueNumber }
  return { action: 'ask', kind: found.length ? 'several' : 'none', candidates: found, issue: issueNumber, slug, epics }
}

/** The question for the product owner, in French, with a marker that identifies it. @param {Extract<ReturnType<typeof resolveRequest>, { action: 'ask' }>} ask */
export const askComment = (ask) => {
  const key = createHash('sha256').update(JSON.stringify([ask.kind, ask.path ?? '', ask.problem ?? '', ask.candidates])).digest('hex').slice(0, 16)
  const list = ask.candidates.map((c) => `- \`${c.path}\` — ${c.fr} exigence(s) FR, ${c.epics} epic(s)`)
  const lines = [`${MARKER} key=${key} -->`, '**skraft-slice** — quel PRD découper ?', '']
  if (ask.kind === 'invalid') lines.push(`Le chemin \`${ask.path}\` ${ask.problem}.`, '')
  if (ask.kind === 'several') lines.push('Plusieurs documents du dépôt définissent des exigences `FR-###` :', '', ...list, '')
  else if (ask.kind === 'none') lines.push('Aucun PRD trouvé : aucun fichier `.md` sous `docs/` ne définit d’exigence `FR-###`.', '')
  else if (list.length) lines.push('Documents du dépôt qui définissent des exigences `FR-###` :', '', ...list, '')
  lines.push('Répondez par un commentaire `/skraft-slice <chemin>` (par exemple `/skraft-slice docs/project-planning/mon-prd.md`) : le découpage démarre sur ce PRD.')
  return { key, body: lines.join('\n') }
}

/** gh with its input on stdin; never throws. @param {string[]} args @param {string} [input] */
const ghCli = (args, input) => {
  const result = spawnSync('gh', args, { input: input ?? '', encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 })
  return { status: result.status ?? 1, stdout: result.stdout ?? '', stderr: result.stderr ?? '' }
}

/**
 * The comments of an issue, oldest first, each marked writer or not: the author's permission on the
 * repository (admin, maintain, write), or — when the token may not read it — its association.
 * @param {(args: string[], input?: string) => { status: number, stdout: string }} gh @param {string} repo @param {number} issue
 */
export const issueComments = (gh, repo, issue) => {
  const answer = gh(['api', '--paginate', '--slurp', `repos/${repo}/issues/${issue}/comments?per_page=100`])
  if (answer.status !== 0) return []
  const permissions = new Map()
  const writer = (comment) => {
    const login = comment.user?.login
    if (!login || comment.user?.type === 'Bot') return false
    if (!permissions.has(login)) {
      const permission = gh(['api', `repos/${repo}/collaborators/${login}/permission`, '--jq', '.permission'])
      permissions.set(login, permission.status === 0 ? WRITERS.has(permission.stdout.trim()) : TRUSTED_ASSOCIATIONS.has(comment.author_association))
    }
    return permissions.get(login)
  }
  return JSON.parse(answer.stdout || '[]').flat().map((comment) => ({ id: comment.id, body: comment.body ?? '', raw: comment, writer: slashPath(comment.body) ? writer(comment) : false }))
}

/**
 * Posts the question once: a comment with the same marker key already there is not repeated.
 * @returns {'posted' | 'already-asked' | 'failed'}
 */
export const askOnce = (gh, repo, issue, ask, comments) => {
  const { key, body } = askComment(ask)
  if (comments.some((c) => c.body.includes(`${MARKER} key=${key} -->`))) return 'already-asked'
  return gh(['api', '--method', 'POST', `repos/${repo}/issues/${issue}/comments`, '--input', '-'], JSON.stringify({ body })).status === 0 ? 'posted' : 'failed'
}

const outputs = (values) => {
  const text = Object.entries(values).map(([key, value]) => `${key}=${String(value ?? '').replace(/[\r\n]/g, '')}\n`).join('')
  if (process.env.GITHUB_OUTPUT) appendFileSync(process.env.GITHUB_OUTPUT, text)
  else process.stdout.write(text)
}

/** @param {{ env: NodeJS.ProcessEnv, cwd: string, plugin: string, gh?: typeof ghCli, event?: any }} context */
export const main = async ({ env, cwd, plugin, gh = ghCli, event = JSON.parse(readFileSync(env.GITHUB_EVENT_PATH, 'utf8')) }) => {
  const { inventoryOf } = await import(pathToFileURL(join(plugin, 'prd-backlog', 'prd-inventory.mjs')).href)
  const repo = env.GITHUB_REPOSITORY
  const raw = event.issue
  const issue = raw ? { number: raw.number, isPr: Boolean(raw.pull_request), labels: (raw.labels ?? []).map((l) => l.name), createdAt: raw.created_at, body: raw.body ?? '' } : null
  const relevant = issue && !issue.isPr && issue.labels.includes(LABEL)
  const comments = relevant ? issueComments(gh, repo, issue.number) : []
  const decision = resolveRequest({
    event: env.GITHUB_EVENT_NAME, action: event.action, addedLabel: event.label?.name, issue, comment: event.comment?.body ?? null,
    comments, inputs: event.inputs ?? {}, cwd, inventoryOf,
  })
  if (decision.action === 'proceed') {
    console.log(`PRD: ${decision.prd} (${decision.source})`)
    outputs({ todo: 'true', prd: decision.prd, slug: decision.slug, epics: decision.epics, issue: decision.issue })
    return decision
  }
  outputs({ todo: 'false' })
  if (decision.action === 'skip') { console.log(`skip: ${decision.why}`); return decision }
  const { body } = askComment(decision)
  if (decision.issue) {
    const posted = askOnce(gh, repo, decision.issue, decision, comments)
    console.log(`no PRD to slice (${decision.kind}): question ${posted} on #${decision.issue}`)
    return { ...decision, posted }
  }
  console.log(`::warning::no PRD to slice (${decision.kind}); pass the prd input`)
  if (env.GITHUB_STEP_SUMMARY) appendFileSync(env.GITHUB_STEP_SUMMARY, `${body.split('\n').slice(1).join('\n').replace('Répondez par un commentaire `/skraft-slice <chemin>`', 'Relancez avec l’entrée `prd`')}\n`)
  return decision
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const index = process.argv.indexOf('--plugin')
  process.env.GH_HOST ||= new URL(process.env.GITHUB_SERVER_URL ?? 'https://github.com').host
  try {
    await main({ env: process.env, cwd: process.cwd(), plugin: resolve(index > 0 ? process.argv[index + 1] : '/tmp/gh-aw/skraft-plugin/plugins/skraft-backlog') })
  } catch (error) {
    // Never a failed run for the request itself: the run does not go ahead, and says why.
    console.log(`::warning::skraft-slice pre-activation stopped: ${error.message}`)
    outputs({ todo: 'false' })
  }
}
