// Runs the skraft-backlog `skraft-prd-backlog` dynamic workflow (plugins/skraft-backlog/prd-backlog/workflow.mjs)
// inside a GitHub Agentic Workflow. The plugin's own workflow body decides everything; this driver
// only stands in for the Copilot CLI dynamic-workflow host (`ctx`):
//
//   ctx.agent   writes the brief to <state>/requests/, then waits for the gh-aw agent to dispatch the
//               named sub-agent and write its reply to <state>/answers/ (file exchange)
//   ctx.pause   'framing-answered' and 'story-map-approved' do not pause: the pull request this run
//               opens is the human review; 'handoff-reviewed' ends the run (publication at merge)
//   ctx.step    an in-process journal; ctx.parallel never rejects (null for a failed thunk)
//
// Commands:
//   start  --prd PATH --repo OWNER/REPO [--slug S] [--epics EP-001,EP-002] [--branch main]
//          [--server-url URL] [--issue N] [--plugin DIR] [--state DIR]   start the run in a detached process
//          --issue: the skraft-slice issue that asked for the run (Refs #N, comment, publication report)
//   wait   [--state DIR] [--timeout 25]                       the briefs to dispatch now, or the outcome
//   run    (internal) the detached process
import { spawn } from 'node:child_process'
import { closeSync, existsSync, openSync, readFileSync, statSync } from 'node:fs'
import { mkdir, readFile, readdir, rename, rm, writeFile } from 'node:fs/promises'
import { basename, join, resolve } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/
const EPICS = /^EP-\d{3,}(?:,EP-\d{3,})*$/
const DEFAULT_STATE = '/tmp/gh-aw/agent/skraft-slice'
const DEFAULT_PLUGIN = '/tmp/gh-aw/skraft-plugin/plugins/skraft-backlog'
/** Briefs created within this delay are handed out together (the workflow dispatches in parallel). */
const SETTLE_MS = 4000
const POLL_MS = 1000
/** The workflow runs at most 8 agents at once (MAX_CONCURRENT_AGENTS). */
const MAX_OPEN = 8
const MAX_BODY = 60000

/** @param {string[]} argv */
export const parseArgs = (argv) => {
  const [command, ...rest] = argv
  const options = {}
  for (let index = 0; index < rest.length; index += 1) {
    const key = rest[index]
    if (!key.startsWith('--')) throw new Error(`unexpected argument: ${key}`)
    const value = rest[index + 1]
    if (value === undefined || value.startsWith('--')) throw new Error(`${key} needs a value`)
    options[key.slice(2)] = value
    index += 1
  }
  return { command, options }
}

const sleep = (ms) => new Promise((done) => setTimeout(done, ms))
const readJson = async (path) => JSON.parse(await readFile(path, 'utf8'))
const readJsonOr = async (path, fallback) => readJson(path).catch(() => fallback)
const writeAtomic = async (path, text) => {
  await writeFile(`${path}.tmp`, text, 'utf8')
  await rename(`${path}.tmp`, path)
}
const alive = (pid) => {
  try { process.kill(pid, 0); return true } catch { return false }
}

/** @param {Record<string, string>} options */
export const configOf = (options) => {
  const prd = options.prd ?? ''
  if (!/^[A-Za-z0-9._/-]+\.md$/.test(prd) || prd.split('/').includes('..') || prd.startsWith('/')) throw new Error('--prd: a relative path of a .md file is required')
  if (options.slug && !SLUG.test(options.slug)) throw new Error('--slug: kebab-case expected')
  if (options.epics && !EPICS.test(options.epics)) throw new Error('--epics: EP-001,EP-002 expected')
  if (!/^[A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+$/.test(options.repo ?? '')) throw new Error('--repo: owner/repo is required')
  if (options.issue && !/^[1-9]\d*$/.test(options.issue)) throw new Error('--issue: an issue number is required')
  return {
    cwd: resolve(options.cwd ?? process.cwd()),
    plugin: resolve(options.plugin ?? process.env.SKRAFT_BACKLOG_PLUGIN ?? DEFAULT_PLUGIN),
    prd,
    slug: options.slug || null,
    epics: options.epics ? options.epics.split(',') : null,
    repo: options.repo,
    branch: options.branch || 'main',
    serverUrl: (options['server-url'] || 'https://github.com').replace(/\/+$/, ''),
    issue: options.issue ? Number(options.issue) : null,
  }
}

// ── start ──────────────────────────────────────────────────────────────────────────────────────

const start = async (options) => {
  const state = resolve(options.state ?? DEFAULT_STATE)
  const config = configOf(options)
  if (!existsSync(join(config.plugin, 'prd-backlog', 'workflow.mjs'))) throw new Error(`--plugin: no prd-backlog/workflow.mjs under ${config.plugin}`)
  if (!existsSync(join(config.cwd, config.prd))) throw new Error(`--prd: ${config.prd} does not exist in ${config.cwd}`)
  const pidFile = join(state, 'daemon.pid')
  if (existsSync(join(state, 'result.json'))) return { status: 'done', state }
  if (existsSync(pidFile) && alive(Number(readFileSync(pidFile, 'utf8')))) return { status: 'running', state }
  await mkdir(join(state, 'requests'), { recursive: true })
  await mkdir(join(state, 'answers'), { recursive: true })
  await writeFile(join(state, 'config.json'), `${JSON.stringify(config, null, 2)}\n`)
  const log = openSync(join(state, 'run.log'), 'a')
  const child = spawn(process.execPath, [fileURLToPath(import.meta.url), 'run', '--state', state], {
    cwd: config.cwd, detached: true, stdio: ['ignore', log, log],
  })
  child.unref()
  closeSync(log)
  await writeFile(pidFile, String(child.pid))
  return { status: 'started', state, pid: child.pid }
}

// ── wait ───────────────────────────────────────────────────────────────────────────────────────

/** @param {string} state */
const openRequests = async (state) => {
  const names = (await readdir(join(state, 'requests')).catch(() => [])).filter((n) => n.endsWith('.json')).sort()
  const open = []
  for (const name of names) {
    const request = await readJsonOr(join(state, 'requests', name), null)
    if (request && !existsSync(request.answer)) open.push({ ...request, createdAt: statSync(join(state, 'requests', name)).mtimeMs })
  }
  return open
}

const wait = async (options) => {
  const state = resolve(options.state ?? DEFAULT_STATE)
  const deadline = Date.now() + Number(options.timeout ?? 25) * 1000
  for (;;) {
    if (existsSync(join(state, 'result.json'))) {
      const { status, body, comment, ...result } = await readJson(join(state, 'result.json'))
      return { status: 'done', outcome: status, ...result, body: join(state, 'pr-body.md'), comment: join(state, 'issue-comment.md') }
    }
    const open = await openRequests(state)
    const newest = Math.max(0, ...open.map((r) => r.createdAt))
    if (open.length && (open.length >= MAX_OPEN || Date.now() - newest >= SETTLE_MS)) {
      return { status: 'dispatch', requests: open.map(({ createdAt, ...request }) => request) }
    }
    const pid = Number(await readFile(join(state, 'daemon.pid'), 'utf8').catch(() => '0'))
    if (!pid || !alive(pid)) {
      if (existsSync(join(state, 'result.json'))) continue
      const log = await readFile(join(state, 'run.log'), 'utf8').catch(() => '')
      return { status: 'crashed', reason: 'the run process ended without an outcome; run start again to resume from the files on disk', log: log.split('\n').slice(-30).join('\n') }
    }
    if (Date.now() >= deadline) return { status: 'running', open: open.length }
    await sleep(POLL_MS)
  }
}

// ── run (the detached process) ─────────────────────────────────────────────────────────────────

/** The host pausing the run at the handoff: the run ends there, the pull request is the review. */
export class HandoffReached extends Error {
  constructor() { super('handoff written: the pull request is the human review') }
}

/** A reply wrapped as a whole in one Markdown fence is unwrapped: the lens parser reads bare YAML. @param {string} text */
export const unfence = (text) => {
  const match = /^\s*```[a-zA-Z]*\r?\n([\s\S]*?)\r?\n```\s*$/.exec(text)
  return match ? match[1] : text
}

/**
 * The `ctx` of the dynamic-workflow host, over files.
 * @param {{ state: string, args: object, log: (line: string) => void }} context
 */
export const fileContext = ({ state, args, log }) => {
  const journal = new Map()
  const counter = { n: 0 }
  return {
    args,
    log,
    phase: (title) => log(`phase ${title}`),
    agent: async (prompt, { label, agent }) => {
      counter.n += 1
      const id = `r${String(counter.n).padStart(4, '0')}`
      const name = String(agent ?? '').replace(/^[^:]+:/, '')
      const promptPath = join(state, 'requests', `${id}.md`)
      const answer = join(state, 'answers', `${id}.md`)
      await writeFile(promptPath, prompt, 'utf8')
      await writeAtomic(join(state, 'requests', `${id}.json`), `${JSON.stringify({ id, agent: name, label, prompt: promptPath, answer }, null, 2)}\n`)
      log(`dispatch ${id} ${name}: ${label}`)
      while (!existsSync(answer)) await sleep(POLL_MS)
      await sleep(200)
      const text = await readFile(answer, 'utf8')
      log(`answer ${id}: ${text.trim() ? text.trim().split('\n')[0].slice(0, 120) : '(empty)'}`)
      return unfence(text)
    },
    step: async (key, produce) => {
      if (journal.has(key)) return structuredClone(journal.get(key))
      const value = await produce()
      journal.set(key, structuredClone(value))
      return value
    },
    parallel: (thunks) => Promise.all(thunks.map(async (thunk) => {
      try { return await thunk() } catch (error) { if (error instanceof HandoffReached) throw error; return null }
    })),
    pause: async (key) => {
      if (key === 'handoff-reviewed') throw new HandoffReached()
      log(`pause ${key}: not taken — ${key === 'framing-answered' ? 'unanswered framing questions take their recommendation' : 'the story map is reviewed in the pull request'}`)
    },
  }
}

/** The repository the backlog is published to, answered without calling GitHub from the sandbox. */
const offlineGh = (repo, branch) => async (args) => (args[0] === 'repo' && args[1] === 'view'
  ? { status: 0, stdout: JSON.stringify({ nameWithOwner: repo, defaultBranchRef: { name: branch } }), stderr: '' }
  : { status: 1, stdout: '', stderr: 'gh is not available while slicing' })

/**
 * Runs the plugin's workflow to the handoff, then writes the outcome and the pull-request body.
 * @param {ReturnType<typeof configOf>} config
 * @param {{ state: string, ctx?: object, log?: (line: string) => void }} io
 */
export const runSlice = async (config, { state, log = (line) => console.log(`[${new Date().toISOString()}] ${line}`), ctx } = {}) => {
  const { runPrdBacklogWorkflow } = await import(pathToFileURL(join(config.plugin, 'prd-backlog', 'workflow.mjs')).href)
  const args = { prd: config.prd, repo: config.repo, ...(config.slug ? { slug: config.slug } : {}), ...(config.epics ? { epics: config.epics } : {}) }
  const context = ctx ?? fileContext({ state, args, log })
  let outcome
  try {
    outcome = await runPrdBacklogWorkflow(context, { cwd: config.cwd, gh: offlineGh(config.repo, config.branch) })
  } catch (error) {
    if (!(error instanceof HandoffReached)) throw error
    outcome = { status: 'handoff', reason: error.message }
  }
  const slug = outcome.slug ?? config.slug ?? slugOf(config.prd)
  const result = await finish(config, slug, outcome)
  await mkdir(state, { recursive: true })
  await writeFile(join(state, 'pr-body.md'), result.body, 'utf8')
  await writeFile(join(state, 'issue-comment.md'), result.comment, 'utf8')
  await writeAtomic(join(state, 'result.json'), `${JSON.stringify(result, null, 2)}\n`)
  log(`outcome ${result.status}: ${result.reason ?? ''}`)
  return result
}

/** The slug the plugin derives from the PRD file name (workflow.mjs slugOf). @param {string} path */
const slugOf = (path) => basename(path).replace(/\.md$/i, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'backlog'

const backlogDirOf = (cwd, slug) => join(cwd, '.copilot-tracking', 'skraft-plans', slug, 'backlog')
const handoffDirOf = (cwd, slug) => join(cwd, '.copilot-tracking', 'github-issues', 'prds', slug)

/**
 * After the run: links to the PRD point at the forge's host (the plugin writes github.com), a plan
 * the run did not hand off is removed (publication only follows a complete handoff), and the
 * pull-request body is written.
 */
const finish = async (config, slug, outcome) => {
  const backlog = backlogDirOf(config.cwd, slug)
  const handoff = handoffDirOf(config.cwd, slug)
  const handedOff = outcome.status === 'handoff'
  if (!handedOff) await rm(join(backlog, 'plan.json'), { force: true })
  if (config.serverUrl !== 'https://github.com') {
    const from = `https://github.com/${config.repo}/`
    const to = `${config.serverUrl}/${config.repo}/`
    const files = [join(backlog, 'plan.json'), ...(await readdir(handoff).catch(() => [])).map((name) => join(handoff, name))]
    for (const file of files) {
      const text = await readFile(file, 'utf8').catch(() => null)
      if (text !== null && text.includes(from)) await writeFile(file, text.split(from).join(to), 'utf8')
    }
  }
  // Read by skraft-slice-publish to report the publication on the issue that asked for it.
  if (config.issue && existsSync(handoff)) {
    await writeFile(join(handoff, 'slice-request.json'), `${JSON.stringify({ version: 1, issue: config.issue, prd: config.prd, slug }, null, 2)}\n`, 'utf8')
  }
  return {
    status: outcome.status,
    reason: outcome.reason ?? null,
    phase: outcome.phase ?? null,
    problems: outcome.problems ?? [],
    slug,
    files: existsSync(join(backlog, 'story-map.json')),
    title: `backlog(${slug}): story map and stories from ${config.prd}${handedOff ? '' : ` [${outcome.status}]`}`,
    body: await pullRequestBody(config, slug, outcome),
    comment: await issueComment(config, slug, outcome),
    paths: [`.copilot-tracking/skraft-plans/${slug}`, `.copilot-tracking/github-issues/prds/${slug}`],
  }
}

const cell = (value) => String(value ?? '').replace(/\|/g, '\\|').replace(/\r?\n/g, ' ').trim()

/** The verdict of the last review round of an epic. @param {string} dir */
const lastReview = async (dir) => {
  const rounds = (await readdir(dir).catch(() => [])).map((name) => Number(/^discuss-review-(\d+)\.json$/.exec(name)?.[1] ?? 0)).filter(Boolean)
  if (!rounds.length) return null
  return (await readJsonOr(join(dir, `discuss-review-${Math.max(...rounds)}.json`), null))?.verdict ?? null
}

/**
 * The pull-request body: what merging publishes, the framing answers taken, the verdict of every
 * epic and story, and what is held back.
 */
export const pullRequestBody = async (config, slug, outcome) => {
  const backlog = backlogDirOf(config.cwd, slug)
  const rel = (path) => path.slice(config.cwd.length + 1)
  const map = await readJsonOr(join(backlog, 'story-map.json'), null)
  const plan = await readJsonOr(join(backlog, 'plan.json'), null)
  const framing = await readJsonOr(join(backlog, 'framing.json'), null)
  const proposals = await readJsonOr(join(backlog, 'slice-proposals.json'), null)
  const storyMapLink = `${config.serverUrl}/${config.repo}/blob/${config.branch}/${rel(join(backlog, 'story-map.md'))}`
  const lines = [`## SKRAFT backlog — \`${slug}\``, '', ...(config.issue ? [`Refs #${config.issue}`, ''] : []),
    `PRD: \`${config.prd}\` · run outcome: **${outcome.status}**${outcome.reason && outcome.status !== 'handoff' ? ` — ${cell(outcome.reason)}` : ''}`, '']
  if (plan) {
    const count = (kind) => plan.issues.filter((i) => i.kind === kind).length
    lines.push(`**Merging this pull request publishes** ${count('epic')} epic tracking issue(s), ${count('story')} story sub-issue(s) and ${plan.links.length} link(s) on \`${config.repo}\` (workflow \`skraft-slice-publish\`, from \`${rel(join(backlog, 'plan.json'))}\`). Closing it publishes nothing.`, '')
  } else {
    lines.push('**Merging this pull request publishes nothing**: the run did not reach a complete handoff (no `plan.json`). Merge it to keep the work for a new `/skraft-slice` run (it resumes from these files), or close it.', '')
  }
  if (outcome.problems?.length) lines.push('### Problems', '', ...outcome.problems.slice(0, 30).map((p) => `- ${cell(p)}`), '')
  lines.push('### What to review', '',
    `- Story map: \`${rel(join(backlog, 'story-map.md'))}\` (checks, build order; [on ${config.branch} after merge](${storyMapLink})) and \`story-map.json\``,
    `- Planned issues: \`${rel(join(handoffDirOf(config.cwd, slug), 'issues-plan.md'))}\` (every issue body) and \`handoff.md\` (operations)`,
    '- Stories: `stories/<id>.json`; planning-lens reviews: `reviews/<epic>/`',
    '- Approving and merging this pull request is the human review: the review box of `handoff.md` is not used.', '')
  if (framing?.questions?.length) {
    lines.push('### Framing answers taken', '', 'No framing pause in this workflow: every question took its recommended answer.', '')
    for (const q of framing.questions) {
      const answer = framing.answers?.[q.id]?.text
      lines.push(`- ${cell(q.question)} → **${cell(answer ?? q.options?.[q.recommended])}**${answer ? '' : ' _(recommended)_'}`)
    }
    lines.push('')
  }
  if (map?.epics) {
    const ready = new Set((plan?.issues ?? []).filter((i) => i.kind === 'story').map((i) => i.id))
    const notReady = plan?.notReady ?? {}
    const rows = []
    lines.push('### Epics', '', '| Epic | Title | Stories | Ready | Last review |', '|---|---|---|---|---|')
    for (const epic of map.epics) {
      lines.push(`| ${epic.id} | ${cell(epic.title)} | ${epic.stories.length} | ${epic.stories.filter((s) => ready.has(s.id)).length} | ${(await lastReview(join(backlog, 'reviews', epic.id))) ?? '—'} |`)
      const verdicts = await readJsonOr(join(backlog, 'reviews', epic.id, 'stories.json'), {})
      for (const story of epic.stories) {
        const file = await readJsonOr(join(backlog, 'stories', `${story.id}.json`), null)
        const status = ready.has(story.id) ? '✅ ready' : notReady[story.id] ? '⏸ held' : file ? '—' : 'not written'
        rows.push(`| ${story.id}${story.tracer ? ' (tracer)' : ''} | ${cell(file?.title ?? story.title)} | ${file?.effort?.points ?? story.effort ?? ''} | ${cell(story.milestone)} | ${verdicts[story.id]?.verdict ?? '—'} | ${status} |`)
      }
    }
    lines.push('', '### Stories', '', '| Story | Title | Points | Milestone | Review | Status |', '|---|---|---|---|---|---|', ...rows, '')
    const held = Object.entries(notReady)
    if (held.length) lines.push('### Held back (not published)', '', ...held.map(([id, reasons]) => `- **${id}**: ${cell((reasons ?? []).join('; '))}`), '')
  }
  if (proposals?.proposals?.length) lines.push('### Dependency proposals for the story map', '', `${proposals.proposals.length} proposal(s) in \`${rel(join(backlog, 'slice-proposals.json'))}\`.`, '')
  lines.push('---', '_Generated by the `skraft-slice` agentic workflow, which runs the skraft-backlog plugin\'s `prd-backlog/workflow.mjs`. AI-assisted content: review it before merging._')
  const body = lines.join('\n')
  return body.length > MAX_BODY ? `${body.slice(0, MAX_BODY)}\n\n_…truncated: see story-map.md and issues-plan.md._` : body
}

/**
 * The comment for the issue that asked for the run: the outcome in a few lines; the agent adds the
 * link to the pull request.
 */
export const issueComment = async (config, slug, outcome) => {
  const backlog = backlogDirOf(config.cwd, slug)
  const map = await readJsonOr(join(backlog, 'story-map.json'), null)
  const plan = await readJsonOr(join(backlog, 'plan.json'), null)
  const stories = map?.epics?.flatMap((e) => e.stories) ?? []
  const lines = [`**skraft-slice** — \`${config.prd}\` → backlog \`${slug}\`: **${outcome.status}**`, '']
  if (map) lines.push(`- Story map: ${map.epics.length} epic(s), ${stories.length} stor${stories.length === 1 ? 'y' : 'ies'}${config.epics ? ` (elaborated: ${config.epics.join(', ')})` : ''}`)
  if (plan) {
    const ready = plan.issues.filter((i) => i.kind === 'story').length
    lines.push(`- Ready to publish: ${plan.issues.filter((i) => i.kind === 'epic').length} epic(s), ${ready} stor${ready === 1 ? 'y' : 'ies'}; held back: ${Object.keys(plan.notReady ?? {}).length}`,
      '- Review the pull request below; **merging it publishes the issues**, closing it publishes nothing.')
  } else if (outcome.status !== 'handoff') {
    lines.push(`- ${cell(outcome.reason)}`, ...(outcome.problems ?? []).slice(0, 10).map((p) => `  - ${cell(p)}`))
  }
  return lines.join('\n')
}

const run = async (options) => {
  const state = resolve(options.state ?? DEFAULT_STATE)
  const config = await readJson(join(state, 'config.json'))
  try {
    await runSlice(config, { state })
  } catch (error) {
    console.error(error)
    await writeFile(join(state, 'issue-comment.md'), `**skraft-slice** — \`${config.prd}\`: **error** — the driver stopped on an unexpected error (see the workflow run).`, 'utf8')
    await writeAtomic(join(state, 'result.json'), `${JSON.stringify({ status: 'error', reason: 'the driver stopped on an unexpected error (see run.log)', problems: [], slug: config.slug, files: false }, null, 2)}\n`)
    process.exitCode = 1
  }
}

const main = async (argv) => {
  const { command, options } = parseArgs(argv)
  const commands = { start, wait, run }
  if (!commands[command]) throw new Error('usage: skraft-slice.mjs start|wait|run [--options]')
  const answer = await commands[command](options)
  if (answer !== undefined) console.log(JSON.stringify(answer, null, 2))
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  main(process.argv.slice(2)).catch((error) => {
    console.log(JSON.stringify({ status: 'error', reason: error.message }))
    process.exitCode = 1
  })
}
