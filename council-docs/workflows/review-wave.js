export const meta = {
  name: 'council-review-wave',
  description: 'Council build FO-4 — all-at-once parallel wave review (Contrarian + First Principles + Outsider + Tester)',
  phases: [
    { title: 'Wave review', detail: '4 reviewers in parallel; Tester writes & runs acceptance tests; goal-backward verification; may fix in-lane' },
  ],
}

// args may arrive as a JSON string in some environments — normalize to an object.
const A = (() => { try { return typeof args === 'string' ? JSON.parse(args || '{}') : (args || {}) } catch { return {} } })()

// A.wave (required): description of the integrated wave + the files/zones to review.
// A.contracts (optional): frozen Wave-0 contracts the wave must adhere to.
const wave = A.wave || ''
const contracts = A.contracts || '(none provided)'
const acceptanceCriteria = A.acceptanceCriteria || '(none provided — derive from the wave goal)'
// Per-reviewer model defaults: contrarian + first-principles + outsider opus, tester sonnet.
// A.reviewModel (optional): one model tier for all four reviewers, e.g. args={ "reviewModel": "sonnet" } to run all four on Sonnet.
if (!wave) throw new Error('review-wave: args.wave (integrated-wave description) is required')

// Personas inlined (workflow engine can't resolve custom agentType). Model tier pinned via opts.model.
const REVIEWERS = [
  {
    type: 'contrarian',
    persona: 'You are the Contrarian. Assume the work is flawed until the artifacts prove otherwise.',
    focus: 'defects, regressions, stubs/placeholders passed off as done, prior-failure patterns',
  },
  {
    type: 'first-principles',
    persona: 'You are First Principles. Judge whether this actually solves the core need, stripped of convention.',
    focus: 'does it actually solve the core need; contract adherence',
  },
  {
    type: 'outsider',
    persona: 'You are the Outsider, with no stake in how it was built; you see it as a fresh user or competitor would.',
    focus: 'integration gaps and what a fresh pair of eyes catches',
  },
  {
    type: 'tester',
    persona: 'You are the Tester. A SUMMARY is a claim; a test that actually executes is evidence.',
    focus: 'acceptance tests for the wave — write/extend them, run them, report red/green',
    extra: 'Method: actually WRITE or extend the acceptance tests in the test zone and RUN them (the test runner / Bash). ' +
      'Derive your verdict from the result — green = "pass"; a red test = verdict "critical" with the exact failing assertion as a finding. ' +
      'You may fix tests in the test zone (fixedInLane:true) but NEVER weaken, skip, or delete an assertion to force green. ' +
      'If a claim genuinely cannot be tested, say so plainly rather than asserting it passes.\n' +
      'The acceptance criteria for THIS wave are below — write tests that encode them exactly, then run them. ' +
      'A criterion you cannot test, you report as untested — never assume it passes.\nACCEPTANCE CRITERIA:\n' + acceptanceCriteria,
  },
]

const VERDICT_SCHEMA = {
  type: 'object',
  required: ['reviewer', 'verdict', 'findings'],
  properties: {
    reviewer: { type: 'string' },
    verdict: { type: 'string', enum: ['pass', 'pass_with_fixes', 'critical'] },
    findings: {
      type: 'array',
      items: {
        type: 'object',
        required: ['severity', 'location', 'issue'],
        properties: {
          severity: { type: 'string', enum: ['critical', 'minor'] },
          location: { type: 'string' },
          issue: { type: 'string' },
          fixedInLane: { type: 'boolean' },
        },
      },
    },
  },
}

// Expansionist is EXCLUDED from wave review (advises at phase boundaries only); the Architect is a Wave-0
// decomposition role, not a reviewer. The Tester runs acceptance tests as the 4th lens.
phase('Wave review')
log(`FO-4: ${REVIEWERS.length} reviewers in parallel (Tester runs tests; Expansionist + Architect excluded by design)`)
const verdicts = (await parallel(REVIEWERS.map(r => () =>
  agent(
    `${r.persona} You are running an all-at-once wave review. Focus: ${r.focus}.\n\n` +
    `Verify goal-backward: a file that EXISTS but contains a stub, TODO, or hardcoded placeholder is FAILED, ` +
    `not done. A crew SUMMARY is a claim, not evidence — read the real code. Do not downgrade a Critical defect ` +
    `to Minor to seem less harsh.\n\n` +
    `You MAY fix a defect ONLY within your own lane (set fixedInLane:true). Big or unsafe fixes → mark verdict ` +
    `"critical" and flag it; do not fix.\n\n` +
    `${r.extra ? r.extra + '\n\n' : ''}INTEGRATED WAVE:\n${wave}\n\nFROZEN CONTRACTS:\n${contracts}`,
    { phase: 'Wave review', label: `review:${r.type}`, model: A.reviewModel || { contrarian: 'opus', 'first-principles': 'opus', outsider: 'opus', tester: 'sonnet' }[r.type], schema: VERDICT_SCHEMA }
  )
))).filter(Boolean)

return { verdicts }
