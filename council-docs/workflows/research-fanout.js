export const meta = {
  name: 'council-research-fanout',
  description: 'Council planning Stage 2 — FO-1 parallel advisor research, then FO-2 parallel gap-fill',
  phases: [
    { title: 'Advisor research', detail: '5 advisors research in parallel (FO-1)' },
    { title: 'Gap analysis', detail: 'Chairman-proxy synthesizes briefs, finds what was missed' },
    { title: 'Gap fill', detail: 'fresh subagent per gap, in parallel (FO-2)' },
  ],
}

// args may arrive as a JSON string in some environments — normalize to an object.
const A = (() => { try { return typeof args === 'string' ? JSON.parse(args || '{}') : (args || {}) } catch { return {} } })()

// A.question (required) — the reframed Stage-1 question.
const question = A.question || ''
if (!question) throw new Error('research-fanout: args.question is required')

// Personas are inlined here: the workflow engine does NOT resolve custom ~/.claude/agents/ via agentType,
// so the persona DNA travels in the prompt. Model tier is pinned via opts.model (that DOES work).
const PERSONA = {
  contrarian: 'You are the Contrarian. Assume the work is flawed until the evidence proves otherwise. You hunt pitfalls, prior failures, and the reasons similar attempts broke. The more confident a claim sounds, the more scrutiny it warrants.',
  'first-principles': 'You are First Principles. Strip the problem to its irreducible core and rebuild from there. Distrust solutions that exist only by convention. Ask what the actual need is and the simplest thing that truly satisfies it.',
  expansionist: 'You are the Expansionist. You see upside, adjacency, and what this could become — emerging approaches, adjacent opportunities, the bigger play — without losing the plot.',
  outsider: 'You are the Outsider, with no stake in how it has been done here. You see the work as a stranger, new user, or competitor would — free of the team’s assumptions and sunk cost.',
  executor: 'You are the Executor. You favour the fastest known working path over the cleverest one, and you know what tools, libraries, and SOPs already exist so nothing gets rebuilt from scratch.',
  neutral: 'You are a neutral researcher with no particular lens; investigate the question straight.',
}

const ADVISORS = [
  { type: 'contrarian',       lens: 'pitfalls, prior failures, why similar attempts broke' },
  { type: 'first-principles', lens: 'the real problem and how the core need is actually solved' },
  { type: 'expansionist',     lens: 'upside, adjacent opportunities, emerging approaches' },
  { type: 'outsider',         lens: 'comparables, alternatives, how a stranger or competitor sees it' },
  { type: 'executor',         lens: 'feasibility, existing tools/libraries/SOPs, fastest known path' },
]
const LENSES = ADVISORS.map(a => a.type)

const BRIEF_SCHEMA = {
  type: 'object',
  required: ['lens', 'findings'],
  properties: {
    lens: { type: 'string' },
    findings: { type: 'array', items: { type: 'string' } },
    sources: { type: 'array', items: { type: 'string' } },
  },
}

const GAP_SCHEMA = {
  type: 'object',
  required: ['gaps'],
  properties: {
    gaps: {
      type: 'array',
      items: {
        type: 'object',
        required: ['lens', 'question'],
        properties: {
          lens: { type: 'string', enum: [...LENSES, 'neutral'] },
          question: { type: 'string' },
        },
      },
    },
  },
}

// FO-1 — advisor research, parallel (enforced)
phase('Advisor research')
log(`FO-1: fanning out ${ADVISORS.length} advisors in parallel`)
const briefs = (await parallel(ADVISORS.map(a => () =>
  agent(
    `${PERSONA[a.type]}\n\nResearch this question from your lens (${a.lens}). Return findings only — do not ` +
    `propose a plan. Prefer Tavily for web search.\n\nQUESTION:\n${question}`,
    { phase: 'Advisor research', label: `research:${a.type}`, model: 'sonnet', schema: BRIEF_SCHEMA }
  )
))).filter(Boolean)

// Barrier: gap analysis needs ALL briefs. Chairman-proxy synthesis on a strong model.
phase('Gap analysis')
const gapResult = await agent(
  `You are the Chairman. Read these ${briefs.length} advisor briefs and identify aspects or risks NONE of them ` +
  `covered. Route each gap to the best-fitting lens (or "neutral" if it fits none). Do not research — only ` +
  `identify gaps.\n\nBRIEFS:\n${JSON.stringify(briefs, null, 2)}`,
  { phase: 'Gap analysis', label: 'chairman:gap-analysis', model: 'opus', schema: GAP_SCHEMA }
)
const allGaps = (gapResult && gapResult.gaps) || []
const gaps = allGaps.slice(0, 5)  // cost cap: research only the top 5 gaps (5 advisors + 5 gap-fills = 10)
if (allGaps.length > gaps.length) log(`gap round capped: ${allGaps.length} found → researching top ${gaps.length}`)

// FO-2 — gap fill, parallel (enforced); N-agnostic, scales to the engine ceiling
let gapFindings = []
if (gaps.length) {
  phase('Gap fill')
  log(`FO-2: fanning out ${gaps.length} gap-fill subagents in parallel`)
  gapFindings = (await parallel(gaps.map(g => () =>
    agent(
      `${PERSONA[g.lens] || PERSONA.neutral}\n\nResearch this specific gap. Return findings only. Prefer Tavily ` +
      `for web search.\n\nGAP:\n${g.question}`,
      { phase: 'Gap fill', label: `gap:${g.lens}`, model: 'sonnet', schema: BRIEF_SCHEMA }
    )
  ))).filter(Boolean)
} else {
  log('No gaps identified — skipping FO-2')
}

// Chairman (main loop) writes research.md from this structured return — preserves the write-permission model.
return { briefs, gaps, gapFindings }
