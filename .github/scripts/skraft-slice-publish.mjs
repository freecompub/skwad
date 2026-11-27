// Publishes a merged skraft-backlog handoff: the plan.json the `skraft-slice` pull request carried,
// through the plugin's own idempotent publisher (prd-backlog/publish.mjs). Epics become tracking
// issues, stories sub-issues, with blocked-by links, milestones and labels; every issue carries the
// plugin's hidden marker, so a second run finds it and creates nothing twice.
//
//   node skraft-slice-publish.mjs --slug S --repo OWNER/REPO [--dry-run true] [--server-url URL] [--plugin DIR]
//
// Writes handoff-logs.md (or handoff-dryrun.md) and published.json in the working copy (never
// committed: the caller uploads them as an artifact) and prints the log for the job summary. When
// the slice was asked for by an issue (slice-request.json, written by skraft-slice), a real
// publication comments the created epics on that issue.
import { appendFile, mkdir, readFile, writeFile } from 'node:fs/promises'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/
const REPO = /^[A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+$/

/**
 * @param {{ cwd: string, plugin: string, slug: string, repo: string, dryRun: boolean, serverUrl?: string,
 *   gh?: (args: string[], input?: string) => any, now?: () => string }} request gh: a stand-in for the gh CLI (tests)
 * @returns {Promise<{ status: 'nothing' | 'refused' | 'published' | 'simulated' | 'blocked', reason: string, log?: string, report?: object }>}
 */
export const publishBacklog = async ({ cwd, plugin, slug, repo, dryRun, serverUrl = 'https://github.com', gh, now = () => new Date().toISOString() }) => {
  if (!SLUG.test(slug)) return { status: 'refused', reason: `${slug} is not a backlog slug` }
  if (!REPO.test(repo)) return { status: 'refused', reason: `${repo} is not owner/repo` }
  const load = (name) => import(pathToFileURL(join(plugin, 'prd-backlog', name)).href)
  const { PublishBlocked, createGitHub, ghCli, publish, publishedItems, renderHandoffLogs } = await load('publish.mjs')
  const { planProblems } = await load('handoff.mjs')
  const backlog = join(cwd, '.copilot-tracking', 'skraft-plans', slug, 'backlog')
  const handoff = join(cwd, '.copilot-tracking', 'github-issues', 'prds', slug)
  const text = await readFile(join(backlog, 'plan.json'), 'utf8').catch(() => null)
  if (text === null) return { status: 'nothing', reason: `${slug}: no plan.json, nothing to publish` }
  const stored = JSON.parse(text)
  if (stored.repo && String(stored.repo).toLowerCase() !== repo.toLowerCase()) {
    return { status: 'refused', reason: `${slug}: the plan was made for ${stored.repo}, not ${repo}` }
  }
  const plan = { ...stored, notReady: new Map(Object.entries(stored.notReady ?? {})) }
  const problems = planProblems(plan)
  if (problems.length) return { status: 'refused', reason: `${slug}: the plan cannot be published — ${problems.join('; ')}` }
  const run = gh ?? ghCli(cwd)
  let report
  try {
    report = await publish({ plan, repo, github: createGitHub(run), dryRun })
  } catch (error) {
    if (error instanceof PublishBlocked) return { status: 'blocked', reason: `${slug}: ${error.message}` }
    throw error
  }
  const log = renderHandoffLogs(report, { slug, now: now(), dryRun })
  await mkdir(handoff, { recursive: true })
  await writeFile(join(handoff, dryRun ? 'handoff-dryrun.md' : 'handoff-logs.md'), log, 'utf8')
  if (!dryRun) {
    const items = Object.fromEntries(Object.entries(publishedItems(plan, report, repo))
      .map(([id, item]) => [id, { ...item, url: `${serverUrl.replace(/\/+$/, '')}/${repo}/issues/${item.number}` }]))
    await writeFile(join(backlog, 'published.json'), `${JSON.stringify({ version: 1, stories: items }, null, 2)}\n`, 'utf8')
  }
  const created = report.operations.filter((o) => o.status === 'created').length
  const status = report.failed + report.skipped ? 'blocked' : dryRun ? 'simulated' : 'published'
  const reason = `${slug}: ${created} created, ${report.failed} failed, ${report.skipped} skipped${dryRun ? ' (dry run)' : ''}`
  const request = JSON.parse(await readFile(join(handoff, 'slice-request.json'), 'utf8').catch(() => '{}'))
  let commented = null
  if (!dryRun && Number.isInteger(request.issue)) {
    const body = publicationComment(plan, report, { slug, status, reason })
    const answer = await run(['issue', 'comment', String(request.issue), '--repo', repo, '--body-file', '-'], body)
    commented = answer.status === 0 ? request.issue : null
  }
  return { status, reason, log, report, commented }
}

/** The publication, for the issue that asked for the slice. */
export const publicationComment = (plan, report, { slug, status, reason }) => {
  const number = (issue) => report.mapping[issue.temp] ?? 'not created'
  const stories = plan.issues.filter((i) => i.kind === 'story')
  return [
    `**skraft-slice-publish** — backlog \`${slug}\`: **${status}** (${reason.replace(`${slug}: `, '')})`, '',
    '| Epic | Issue | Stories |', '|---|---|---|',
    ...plan.issues.filter((i) => i.kind === 'epic').map((epic) => `| ${epic.title.replace(/\|/g, '\\|')} | ${number(epic)} | ${stories.filter((s) => s.parentId === epic.id).length} |`),
    '', `${stories.filter((s) => report.mapping[s.temp]).length} of ${stories.length} stories are issues, each a sub-issue of its epic.`,
  ].join('\n')
}

const parse = (argv) => {
  const options = {}
  for (let index = 0; index < argv.length; index += 2) {
    if (!argv[index].startsWith('--') || argv[index + 1] === undefined) throw new Error(`unexpected argument: ${argv[index]}`)
    options[argv[index].slice(2)] = argv[index + 1]
  }
  return options
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const options = parse(process.argv.slice(2))
  const result = await publishBacklog({
    cwd: process.cwd(),
    plugin: resolve(options.plugin ?? process.env.SKRAFT_BACKLOG_PLUGIN ?? join(dirname(fileURLToPath(import.meta.url)), 'skraft-backlog')),
    slug: options.slug ?? '',
    repo: options.repo ?? '',
    dryRun: options['dry-run'] === 'true',
    serverUrl: options['server-url'],
  })
  console.log(`${result.status}: ${result.reason}${result.commented ? ` (reported on #${result.commented})` : ''}`)
  if (process.env.GITHUB_STEP_SUMMARY) {
    await appendFile(process.env.GITHUB_STEP_SUMMARY, `### ${options.slug}: ${result.status}\n\n${result.reason}\n\n${result.log ? result.log.replace(/<!--[^>]*-->\n?/g, '') : ''}\n`)
  }
  if (!['nothing', 'published', 'simulated'].includes(result.status)) process.exitCode = 1
}
