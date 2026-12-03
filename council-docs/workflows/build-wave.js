export const meta = {
  name: 'council-build-wave',
  description: 'Council build FO-3 — fan out one wave of feature + support crew, parallel, model-tiered, disjoint zones',
  phases: [
    { title: 'Build wave', detail: 'feature builders (Sonnet/Opus) + support crew (Haiku) in parallel' },
  ],
}

// args may arrive as a JSON string in some environments — normalize to an object.
const A = (() => { try { return typeof args === 'string' ? JSON.parse(args || '{}') : (args || {}) } catch { return {} } })()

// A.tasks (required): [{ id, type:'feature'|'support', zone, brief, acceptanceCriteria?, critical? }]
// A.contracts (optional): frozen Wave-0 contracts string.
const tasks = A.tasks || []
const contracts = A.contracts || '(none provided)'
if (!tasks.length) throw new Error('build-wave: args.tasks (non-empty array) is required')

const TASK_SCHEMA = {
  type: 'object',
  required: ['taskId', 'status', 'summary'],
  properties: {
    taskId: { type: 'string' },
    status: { type: 'string', enum: ['done', 'split_recommended', 'blocked'] },
    filesWritten: { type: 'array', items: { type: 'string' } },
    summary: { type: 'string' },
    splitReason: { type: 'string' },
    retryCount: { type: 'integer' },   // fix attempts made on this task (0=clean; cap 3). Data only — no auto-retry.
  },
}

phase('Build wave')
const featureCount = tasks.filter(t => t.type !== 'support').length
const supportCount = tasks.filter(t => t.type === 'support').length
log(`FO-3: fanning out ${tasks.length} crew — ${featureCount} feature (Sonnet/Opus) + ${supportCount} support (Haiku)`)
if (tasks.length > 200) {
  log(`note: wave size ${tasks.length}; engine runs 16 concurrent, lifetime cap 1000 — they queue and drain`)
}

const results = (await parallel(tasks.map(t => () => {
  const isSupport = t.type === 'support'
  // Tiering: support crew -> Haiku; feature builders -> Sonnet, Opus only if flagged critical.
  const model = isSupport ? 'haiku' : (t.critical ? 'opus' : 'sonnet')
  const brief =
    `Build exactly this task. Touch ONLY your zone — never edit a file outside it (the anti-collision rule).\n\n` +
    `TASK ID: ${t.id}\nTYPE: ${t.type || 'feature'}\nZONE (files you own): ${t.zone}\n\n` +
    `GOAL:\n${t.brief}\n\n` +
    `ACCEPTANCE CRITERIA — your work is done ONLY when these are observably true ` +
    `(the Tester will encode these as the pass condition):\n${t.acceptanceCriteria || '(none specified — treat the GOAL as the bar)'}\n\n` +
    `FROZEN CONTRACTS (build against these exactly — do not change them):\n${contracts}\n\n` +
    `Guardrails: stop after 5 read-only actions with no write; cap auto-fixes at 3 then defer; never ` +
    `auto-substitute a failed package install (halt instead). If you can't finish within ~50% of your context ` +
    `window, return status:"split_recommended" with splitReason — do NOT ship a stub, placeholder, "v1", or ` +
    `"basic version". A present-but-stub file counts as failure, not partial success. ` +
    `Report retryCount = the number of fix attempts you made on this task (0 if it built clean; cap 3 then defer).`
  const opts = { model, phase: 'Build wave', label: `${isSupport ? 'support' : 'build'}:${t.id}`, schema: TASK_SCHEMA }
  return agent(brief, opts).then(r => r && { ...r, taskId: r.taskId || t.id })
}))).filter(Boolean)

// Builder (main loop) integrates these results, then runs review-wave.js for FO-4.
return { results }
