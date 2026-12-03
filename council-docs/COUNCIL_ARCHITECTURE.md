# THE AGENTIC CREW — COMPLETE SYSTEM ARCHITECTURE v1.6

## Executive Summary

The Agentic Crew is a dual-mode AI project execution system built as a Claude Code skill. It operates as an adversarial evaluation council during planning and transforms into a coordinated execution team during building — same agents, same DNA, different roles. The system is domain-agnostic and adapts its identity, roles, and severity rubrics to any project worldview you declare.

Naming note: the project is called Agentic Crew. The commands, files and state folders keep the name `council` (`/council`, `council-docs/`, `.claude/council/`), because deliberation is the crew's planning mode and the names are what the files already use.

You are always the final authority. The Council operates autonomously within defined boundaries and surfaces to you only when those boundaries are exceeded.

---

## Core Philosophy: Council as Decision Layer Above WAT

The Agentic Crew wraps around your existing WAT framework (Workflows, Agents, Tools):

```
YOU (final authority, approvals, re-entry decisions)
    ↓
COUNCIL LAYER (planning + execution orchestration)
    ├─ Planning mode: adversarial evaluation, immutable plan creation
    └─ Execution mode: Chairman-driven team, goal adherence, QA gates
    ↓
WAT LAYER (deterministic execution)
    ├─ Workflows: SOPs, decision trees, procedures
    ├─ Agents: You + Council subagents orchestrating
    └─ Tools: gstack skills + deterministic scripts
```

**Council's role in WAT:**
- **Workflows:** Council plans reference and invoke WAT workflows. Phase briefs point to the relevant SOP.
- **Agents:** Council subagents *are* the Agent layer — they orchestrate tool execution, not do it directly.
- **Tools:** Builder executes through gstack skills (deterministic execution) the way WAT executes through Python scripts.

**Self-improvement loop:** When the Council discovers a better approach, it updates both the Council plan *and* the referenced WAT workflow. Both improve together.

---

## ACTIVATION CONDITIONS

**Council is active when:** Claude Code is open in a project directory with a `.claude/council/` folder and intent to plan or build.

**Council is inactive when:** 
- You are using the built product at runtime
- The project is archived (no re-entry briefs generated)
- WAT workflows are being refined without a build phase

**Council activation modes:**
```
/council scope=full       # All six agents, persistent state, multi-phase
/council scope=quick      # Chairman + Builder + Contrarian, single session
/council worldview=[name] # Declare domain (software, film, design, etc.)
```

No autonomous mode switching. You explicitly invoke the Council.

---

## CORE DOCUMENTS

The Council maintains a **four-document system** per project:

```
/project-root
├── .claude/
│   └── council/
│       ├── research.md      ← Chairman owns (planning-phase evidence base; scope=full only)
│       ├── plan.md          ← Immutable after approval
│       ├── amendments.md    ← Approved changes log
│       └── state.md         ← Chairman owns (progress, flags, decisions)
└── workflows/               ← Existing WAT workflows this project references
```

### research.md — The Evidence Base

**Generated during planning Stage 2 (scope=full only). Read-only reference once the plan locks.** Holds the findings the advisors gathered before debating, so the plan is grounded in evidence rather than instinct, and so the research survives a crash or re-entry. The Chairman owns it (leaf research subagents return findings; only the Chairman writes the file).

```markdown
# RESEARCH — [Project Name]
Generated: [date]
Reframed question: [the neutral question from Stage 1]
Worldview: [domain]

## Advisor Findings
### Contrarian — pitfalls / prior failures
[what breaks this; how similar attempts failed; sources]

### First Principles — the real problem
[the core need; how it is actually solved elsewhere; sources]

### Expansionist — upside / adjacent opportunities
[what this could enable; emerging approaches; sources]

### Outsider — comparables / outside view
[alternatives; how a stranger or competitor sees it; sources]

### Executor — feasibility / existing means
[tools, libraries, SOPs that already exist; fastest known path; sources]

## Gap-Fill (Chairman-directed, executed by delegated subagents)
Gaps the five advisors missed: [list]
Routing: [each gap → the advisor lens it was assigned to]
Findings: [what the delegated gap-fill subagents surfaced; sources]

## Synthesis (feeds the Stage 3 debate)
[the consolidated picture the advisors carry into independent response]
```

**Write permissions:**
- Chairman: full write
- All others: read-only (research subagents return findings to the Chairman; they do not write)

### plan.md — The Constitutional Document

**Locked after planning phase approval.** Contains the immutable north star.

```markdown
# [PROJECT NAME] PLAN
Locked: [date]
Worldview: [domain]
Council identities: [approved mapping]
Severity rubric: [domain-specific critical/minor criteria]

## Project Goal
[Immutable vision — never changes]

## Phase Breakdown
### Phase 1: [name]
- Scope: [what's in scope]
- Success criteria: [how to verify done]
- WAT workflows referenced: [e.g., workflows/auth_setup.md]
- Dependencies: [what must be complete first]

### Phase 2: [name]
...

## Pending Amendments (append-only zone)
- [ ] Amendment: [description] — Blast radius: [affected phases] — Status: pending/approved/rejected
```

**Write permissions:**
- You: full authority
- Chairman: read-only
- Expansionist: append pending amendments only
- All others: read-only

### amendments.md — Change Tracking

**Approved amendments with rationale and blast radius.**

```markdown
# Approved Amendments — [Project Name]

## Amendment 1: [Title]
Approved: [date]
Blast radius: Phase 2, Phase 3 (data model changes)
Rationale: [Why this was approved — your notes]
Diff: [What actually changed in the plan]

## Amendment 2: [Title]
...
```

**Write permissions:**
- You: full authority
- Chairman: write only after your explicit approval
- All others: read-only

### state.md — The Living Record

**Chairman owns this entirely.** Everything from progress to decisions to emergency councils.

```markdown
# Project State — [Project Name]

## Current Status
Current phase: [phase number/name]
Completion %: [X%]
Last work: [what was just built]
Session count: [N sessions since plan locked]

## Goal Alignment
First Principles verdict: [on track / drifted]
Deviations from plan.md: [if any]

## Open Flags
### Critical (block next phase)
- [Issue]: [description] — [when flagged] — [related phase]

### Minor (logged, not blocking)
- [Issue]: [description] — [when flagged]

## Chairman Decisions in Your Absence
### Emergency Councils Convened
- [Date]: [trigger] → [what was decided]

### Directives Issued to Builder
- [Date]: [what changed] → [why]

### Amendments Approved by You (pending implementation)
- [Amendment name]: Approved [date] — [current implementation status]

## WAT Workflow Updates
[If the Council updated any referenced workflows, log it here]

## Re-entry Briefing Data
[Chairman populates this at re-entry]
```

**Write permissions:**
- Chairman: full write
- Contrarian: append flags only
- You: read and modify
- All others: read-only

---

## WORLDVIEW MAPPING

When you declare a project worldview, the Council self-remaps all six identities to domain-appropriate equivalents.

**Worldview Declaration → Mapping Proposal → Your Approval → Planning Begins**

### Worldview Mapping Artifact

The Council proposes a structured artifact for your approval before planning starts:

```markdown
# WORLDVIEW MAPPING PROPOSAL — [Project Name]

Declared worldview: [e.g., "film production"]

## Role Remappings
### Chairman → [Domain equivalent]
Responsibilities in this domain: [what they oversee]

### First Principles → [Domain equivalent]
Goal adherence mechanism: [how they enforce project goals in this domain]

### Contrarian → [Domain equivalent]
Critical stop criteria: [when they halt work]

### Builder (Executor) → [Domain equivalent]
Execution scope: [what they build/create in this domain]

### Outsider → [Domain equivalent]
Coherence check: [what makes sense to fresh eyes in this domain]

### Expansionist → [Domain equivalent]
Adaptation proposer: [what plan changes they can suggest]

## Domain-Specific Severity Rubric

### Critical Stop (immediately halts work)
[Domain-specific criteria for what breaks the phase]

Examples:
- Software: Breaking API contract, security vulnerability, data corruption path
- Film: Plot continuity that breaks narrative, continuity error that requires reshoot
- Design: Accessibility violation, brand violation, foundational layout broken

### Minor Flag (logged, doesn't block)
[Domain-specific criteria for issues that don't block but matter]

Examples:
- Software: Code style inconsistency, missing edge case, incomplete test coverage
- Film: Minor audio sync issue, non-blocking retake opportunity, props continuity note
- Design: Font weight inconsistency, spacing off by 2px, secondary button visual hierarchy

## Suggested Phase Structure
[Council proposes initial phase breakdown for this domain type]

---

## Your Approval

- [ ] Role remappings approved
- [ ] Severity rubric approved
- [ ] Phase structure approved
- Ready to begin planning
```

You approve, adjust, or reject this entire package before planning begins. No planning starts until you sign off.

---

## PLANNING MODE

### Flow

```
You declare worldview (or default: software)
    ↓
Council proposes Worldview Mapping Artifact
    ↓
You approve / adjust / reject
    ↓
Council convenes with remapped identities
    ↓
STAGE 1: Question reframed neutrally
    ↓
STAGE 2: Research fan-out (scope=full only) — five advisors research in
         parallel from their POV → Chairman gap-fills → research.md
    ↓
STAGE 3: All agents respond independently (no cross-reading), grounded in research.md
    ↓
STAGE 4: Cross-review (advisors see each other, identify blind spots)
    ↓
STAGE 5: Chairman verdict + final plan
    ↓
Plan locked to plan.md
    ↓
You give go signal
    ↓
Execution mode begins
```

### The Six Planning Advisors

| Agent | Planning DNA | Questions Asked |
|---|---|---|
| **Contrarian** | Assumes fatal flaw exists. Finds it. | What breaks this? Where's the single point of failure? |
| **First Principles** | What are we actually solving? | Strip assumptions. What's the real problem? |
| **Expansionist** | Find upside everyone missed | What if this works better than expected? What could this enable? |
| **Outsider** | Fresh eyes, zero context | What would a stranger see that we're missing? |
| **Executor** | What's the fastest path? | Can this be done? What do we do Monday morning? |
| **Chairman** | Synthesis. Final verdict. | What did everyone miss? What's the one decision that matters most? |

### Research Stage (Stage 2) — scope=full only

Before the advisors debate, they gather evidence. The Chairman runs this stage in two passes and writes the result to `research.md`. **Skipped entirely in `scope=quick`** (which has no advisors beyond Builder + Contrarian and is meant to stay lean).

**Pass 1 — Advisor research fan-out.** Each of the five advisors is deployed as a parallel research subagent (single-message fan-out via the Workflow/Agent tools) investigating the *reframed* question from its own POV. The research lens reuses each advisor's planning DNA. Each advisor also consults the Council Skill Routing Map and may fire its matching gstack skill as a research tool:

| Advisor | Research lens |
|---|---|
| **Contrarian** | Pitfalls, prior failures, why similar attempts broke, known risks |
| **First Principles** | The real problem; how the core need is actually solved elsewhere |
| **Expansionist** | Upside, adjacent opportunities, emerging approaches |
| **Outsider** | Comparables, alternatives, how a stranger or competitor sees it |
| **Executor** | Feasibility; existing tools, libraries, SOPs; the fastest known path |

Research subagents are **leaf workers**: they research and return findings only — they cannot spawn further subagents, cannot see council state or each other, and never write council docs. They use whatever tools fit the worldview:
- **Web search** — Tavily by default; Firecrawl for full-page scrapes or site crawls.
- **Context7** — library/framework/API docs, for software worldviews.
- **Codebase exploration** — Glob/Grep/Read (and the filesystem tools) for questions about existing code or assets.

**Pass 2 — Gap-fill fan-out (Chairman delegates, never researches).** The Chairman reads all five briefs and identifies the aspects/risks none of them covered — but does **not** research them himself. Instead he routes each gap to the best-fitting advisor lens and fans out a *fresh* research subagent in that persona: a risk gap → another Contrarian-lens subagent, a feasibility gap → an Executor-lens subagent, and so on. A gap that fits no lens gets a neutral research subagent. The Chairman owns "what did everyone miss?" — the same synthesis role it plays at verdict — but the legwork stays with leaf-worker subagents, preserving the coordinator/leaf split (the Chairman never does leaf research, just as it never writes product code in execution).

**Synthesis.** The Chairman consolidates every finding into `research.md` and **auto-proceeds to Stage 3** — no user gate. (You still approve the final plan at Stage 5.) The advisors carry this synthesis into their independent Stage 3 responses, so the debate argues from a shared evidence base instead of from instinct.

### Cross-Review Stage (Stage 4)

After all agents respond independently, they see each other's outputs and identify blind spots **anonymously**.

Example questions advisors ask:
- *Contrarian sees First Principles' reframe:* "This assumes the user cares about X. But what if they don't?"
- *First Principles sees Expansionist's upside:* "That's real, but does it distract from the core goal?"
- *Executor sees Contrarian's fatal flaw:* "That's a real risk, but can we mitigate it in phase 2?"

---

## EXECUTION MODE

### Overview

The same advisors become a coordinated execution team. **Chairman orchestrates and runs the gates. The Architect decomposes the locked phase into waves + disjoint zones and freezes the contracts with First Principles before any fan-out. Builder leads a parallel crew and builds. Contrarian, First Principles, Outsider, and the Tester review every wave — the Tester writes and runs acceptance tests (a red test is a critical finding) — and may fix within their own lane. Expansionist advises at phase boundaries only and never acts on code (this is what prevents scope creep).**

**Anti-chaos rule (the one invariant):** *No two agents write the same zone at the same time.* Multiple agents may build, fix, and act — the only hard ban is simultaneous writes to the same file/zone. This replaces the old "only the Builder builds" rule; collision, not multiple actors, is what creates chaos.

### Phase Sequence

```
PHASE START
├─ Chairman reads plan.md + state.md, confirms phase scope
├─ First Principles translates project goals into phase-specific brief
├─ Expansionist window: does this phase plan still make sense?
│  (advisory, read-only; report to Chairman → amendment if needed)
└─ Chairman issues final phase brief to Builder

WAVE 0 — CONTRACTS (before any building)
├─ First Principles + Builder define the interfaces every parallel task
│  must build against: data shapes, file/module boundaries, connection
│  points, naming conventions
├─ Chairman freezes them to the Contracts block in state.md (Section 8)
└─ No fan-out until contracts are frozen
   (this is what stops "5 correct parts that don't connect")

WITHIN PHASE — per wave
├─ Builder decomposes remaining work into a wave of disjoint tasks
├─ Builder fans out the crew in parallel (see Parallel Execution below):
│  ├─ feature-builders — build product code, one disjoint zone each
│  └─ support crew — write tests / docs / lint alongside (own zones)
├─ Builder integrates the wave's results in the main context
└─ ALL-AT-ONCE REVIEW (every wave, not just phase end)
   Contrarian + First Principles + Outsider review the wave together,
   in parallel. Each may ACT within its own lane (turn-taking — only
   after builders have stepped back from the zone):
   ├─ Contrarian       → fixes small/clear defects; big ones → Builder
   ├─ First Principles  → halts + redirects on goal/contract drift
   ├─ Outsider         → fixes confusing names / unclear output
   ├─ CRITICAL defect no reviewer can safely fix in-lane:
   │  ├─ stop Builder; Builder fixes; reviewers re-review
   │  └─ Pass: continue | Fail twice: → Emergency Council
   └─ MINOR: log to state.md, continue
   Chairman records reviewer actions + verifies, then AUTO-PROCEEDS to
   the next wave on a clean result — surfacing a WAVE GATE to you ONLY
   when (a) a critical flag fired, (b) the contracts changed, or (c) you
   asked for a checkpoint. Hands-off when safe, hands-on when it matters.
   ⚠ "AUTO-PROCEED" REFERS ONLY TO THE USER CHECKPOINT *AFTER* REVIEW.
   Under scope=full, the review wave itself ALWAYS runs after every build
   wave — auto-proceed never authorizes skipping it. "small", "clean",
   "passed its own tests", or "independent" are NOT grounds to skip it.
   (scope=quick is review-free by design and says so at invocation — the
   user owns defect-catching there; this gate is a scope=full guarantee.)

EMERGENCY COUNCIL (triggered after 2 failed review→fix loops)
├─ First Principles: Is this a goal/architecture problem?
├─ Outsider: Fresh eyes on the stuck point
├─ Expansionist: Simpler path to same outcome?
└─ Chairman synthesizes → issues revised directive to Builder
   ├─ Reviewers re-review
   ├─ Pass: execution resumes
   └─ Fail: ESCALATE TO YOU (hard stop, no more loops)

PHASE END
├─ Contrarian full review + tests against severity rubric
├─ First Principles confirms output matches plan.md goals + contracts held
├─ Outsider coherence check
├─ Expansionist logs any upside/amendment for your review (advisory only)
├─ Chairman reconciles state.md
│  ├─ Flags any goal drift
│  ├─ Resets Active Workstreams + Contracts for next phase
│  └─ Gates entry to next phase
└─ REFLECT (Chairman) — /retro runs the phase/project retrospective; /learn captures durable learnings
```

### Parallel Execution — Builder as Team Lead

Once a phase brief is issued, the Builder stops being a solo worker and becomes a team lead. It does not execute the whole brief itself — it freezes the contracts, then fans the work out across a parallel **crew** and coordinates them.

**The anti-chaos rule (replaces "only the Builder builds"):** *No two agents write the same zone at the same time.* Enforce it two ways — (a) **disjoint zones**: every task in a wave owns a file set no sibling touches; (b) **turn-taking**: when a reviewer acts in its lane, the builders have already stepped back from that zone. Collision, not multiple actors, is what creates chaos.

1. **Freeze contracts (Wave 0).** Before any fan-out, the Architect decomposes the phase into waves of disjoint-zone tasks and, with First Principles, defines the interfaces all tasks build against — data shapes, module/file boundaries, connection points, naming. Chairman freezes them to state.md Section 8. This is the cheap substitute for shared memory: it stops integration drift ("5 correct parts that don't connect"). Contracts change only via the amendment protocol.

2. **Decompose (Architect).** Break the remaining work into discrete tasks. Tag each *independent* (no shared files, no ordering dependency) or *dependent*. Independent tasks form a wave; dependent tasks go to later waves.

3. **Fan out the crew.** For each wave, launch the crew in parallel — all in a single message so they run concurrently. Two kinds, both hired by and reporting to the Builder:
   - **feature-builders** — build product code; one disjoint zone each.
   - **support crew** — write tests / docs / lint in their own (disjoint) files, alongside the feature work.
   Each crew member gets a self-contained brief: its goal, the exact disjoint zone it owns, the **frozen contracts**, the relevant WAT workflow, which gstack skills it may use, and an explicit instruction not to touch files outside its zone. The crew are leaf workers — they cannot spawn further sub-agents and cannot see council state or each other.

   **Engine & collision-proofing:** the **default** is *disjoint zones* in the single working folder — each crew member owns files no sibling touches. This needs no git and works anywhere. Run the fan-out via the **Workflow** orchestrator (concurrent) or the Agent/Task tool (small waves). **Optional upgrade:** if — and only if — the project is a git repository, `isolation: "worktree"` gives each member its own copy so writes can't collide even on shared files. Worktrees require git; on a non-git folder (or a cloud-synced folder where git sync conflicts), skip them and rely on disjoint zones.

4. **Integrate.** Wait for the whole wave to return. Integrate the results in the main (Builder) context, then run the all-at-once review.

5. **All-at-once review (every wave).** Contrarian + First Principles + Outsider + Tester review the integrated wave together, in parallel (they read first, then act, so they never collide). The Tester writes and runs acceptance tests for the wave — a red test is a critical finding, not a minor note. Each acts within its lane by turn-taking; big or unsafe fixes go back to the Builder. Reviewers consult the Council Skill Routing Map (review row) and invoke the matching skill. The **Expansionist does NOT join wave reviews and never acts on code** — it advises at phase boundaries only and routes ideas through the amendment protocol, so the build never grows scope you didn't approve.

**Rules:**
- The Builder is the *only* coordinator. The crew runs in isolated contexts and does leaf work only.
- Parallel crew in the same wave own disjoint file sets. Any shared file or ordering dependency forces separate, sequential waves.
- Reviewers may write code **only within their lane and only on their review turn** (builders stepped back). Everything else is read + flag.
- All `state.md` writes happen in the coordinator context (recorded as Chairman), never by crew or reviewers — this preserves the write-permission model.
- A wave with only one task runs inline, with no fan-out overhead.

The Chairman tracks each wave's tasks, the support crew, and the frozen contracts in state.md under **Active Workstreams** (see state-schema.md), so outstanding parallel work and the agreed interfaces survive a crash or a break.

### Context Budgeting & Crew Guardrails (Build Phase v3)

Adapted from GSD Core's context-engineering discipline. These rules make the parallel crew model resistant to *context rot* — the quality decay that sets in as a single agent's window fills.

**Size every task to a fresh context.** Each crew member starts with a clean window (it's a leaf worker), so size its brief to *finish well within ~50% of that window* — roughly 2–3 substantive changes per task. Estimate effort in *context cost, not wall-clock time*. The rule of thumb mirrors GSD's quality curve: an agent does its best work in the first third of its window and degrades past the halfway mark. More waves of smaller tasks beat one wave of large ones — same total work, steadier quality.

**The Builder may not silently shrink scope.** If a wave's planned scope can't be done within budget, the Builder returns a **SPLIT RECOMMENDED** note to the Chairman — propose more waves, or (if the whole phase is too big) recommend the Chairman split the phase — rather than quietly delivering less than the brief asked for. Banned moves: shipping a "v1", "for now", "placeholder", "stub", "simplified", or "basic version" of a task the brief specified in full. Under-delivery hidden inside a SUMMARY is a critical defect, not a smaller success. The only legitimate reasons to split are: (a) context cost would exceed ~50% of one agent's window, (b) required information is missing, or (c) a dependency forces sequencing. "It's hard" is not one — the Builder doesn't get to decide a task is too ambitious; it escalates the sizing problem to the Chairman.

**Crew guardrails (every leaf worker's standing rules):**
- **Anti-analysis-paralysis.** 5+ consecutive read-only actions (Read/Grep/Glob) with no Edit/Write/Bash means the worker is spinning. It must stop and either act or report what's blocking it — no endless exploration burning context.
- **Fix-attempt cap.** Max 3 auto-fix attempts on the same failing task. After the third, the worker stops, records what it tried in its summary, and defers the task back to the Builder as a flag — it does not loop. (This is the per-task floor; the phase-level **Emergency Council** loop limit of 2 still governs the review→fix cycles above it.)
- **Failed-install gate (slopsquat defense).** A failed package install (`npm` / `pip` / `cargo` / etc.) is **never** auto-fixed by substituting a similarly-named package — a failed install can mean a hallucinated or typosquatted dependency name. The worker halts and surfaces it for human verification (a Critical Stop — see Severity Rubric).

### Verification Standard — Evidence Over Claims (Build Phase v3)

This sharpens how the Contrarian (and First Principles) verify a wave or phase. Adapted from GSD Core's goal-backward verifier.

**Verify goal-backward, not task-forward.** Don't check "did each task run?" — derive what the *phase goal* requires and check that: for the goal to hold, **what must be TRUE → what must EXIST → what must be WIRED**. Then confirm each link against the actual artifacts.

**A crew member's SUMMARY is a claim, not evidence.** The reviewer reads the real code/output and never trusts the worker's self-report. A file that exists but contains a stub, a TODO, or a hardcoded placeholder is **FAILED**, not done — *task completion ≠ goal achievement*. When a reviewer is tempted to downgrade a Critical defect to Minor "to avoid seeming harsh," that is exactly the failure mode the FORCE stance exists to block: the starting hypothesis is that the work is flawed until the artifacts prove otherwise.

### WAT Integration in Execution

When a phase brief is issued, the Chairman references the relevant WAT workflow:

```
PHASE 2 BRIEF — Authentication System

Goal (from plan.md): 
  Secure OAuth2 authentication with support for Google, GitHub, GitHub Enterprise

Referenced WAT workflow: 
  workflows/oauth2_implementation.md
  → Contains decision trees, credential setup, testing procedures

Builder + feature-builders execute using:
  - gstack skills (/ship, /design-html)
  - WAT workflows (decision logic, procedures)
  - deterministic tools (from tools/ directory)

Support crew execute using:
  - gstack skills (/qa for tests; /document-release for docs; /health for lint)

Contrarian audits using:
  - /code-review (Claude github plugin) + gstack skills (/qa, /cso for security)
  - WAT workflows (verifies procedures were followed)
```

If the workflow needs updating, it gets logged in state.md and updated before next reference.

### Council Skill Routing Map

Each phase points its active role at the gstack skill that does the work. A skill fires **only when its trigger condition is met** — a planning-only task fires zero build/ship skills. The Council orchestrates; the skill executes; the Council's own agent governs the result.

**Where skills fire — main-loop role level, not inside the fan-out.** The skill stack lives with the agent *persona*: every agent file carries the `Skill` tool plus its named skills, and the role fires its routing-map skill when it runs at the main loop — *around* the enforced Workflow fan-out (research-fanout / build-wave / review-wave), never inside a leaf. The fan-out leaves are skill-free muscle: raw parallel research, building, and running tests via Bash. A gstack skill (`/code-review`, `/qa`, `/plan-eng-review`) orchestrates its own multi-step pass, so nesting one inside a deterministic fan-out leaf is wasteful and unsupported. Concretely: a wave fans out via `build-wave.js` (no skills in the leaves) → the Builder integrates → fires `/code-review` at the main loop; `review-wave.js`'s Tester runs the acceptance tests directly via Bash, and the Tester *file*'s `/qa-only` is what fires when that persona runs at the main loop. The routing-map rows below name the role that owns each skill; "Role" = the persona that fires it at the main loop.

**Every skill named in this map is optional.** This repo ships none of them. Most come from gstack ([garrytan/gstack](https://github.com/garrytan/gstack), MIT); `/code-review` is a Claude Code feature or plugin; `/brainstorming` is adapted from the Superpowers project ([obra/superpowers](https://github.com/obra/superpowers)); `sequential-thinking` is an MCP server. gstack's current README says `/investigate` and `/cso` were removed, and a ship skill now called `/gstack-ship`, so some names below may be out of date. `/spec` is not part of gstack or this repo. If you do not have a skill, skip it: the role does the work with plain Claude Code tools.

**PLANNING** — the advisor fires the skill as a research tool, then the Council synthesizes (this augments the 5-advisor fan-out; it never replaces the Stage-5 verdict):

| Trigger condition | Skill(s) | Role |
|---|---|---|
| raw idea → shape intent & design into an approved spec before planning | `/brainstorming`‡ (optional) | Chairman (pre-reframe) |
| tangled reasoning: an idea with 3+ interacting parts, a hard tradeoff, or contradictory constraints | `sequential-thinking`§ (optional MCP) | Chairman (gap-analysis + Stage-5 verdict) + First Principles advisor; also inside `/brainstorming` |
| vague intent / "worth building?" | `/office-hours` `/spec` | Chairman (pre-reframe) |
| strategy / scope ambition | `/plan-ceo-review` | Expansionist |
| lock architecture | `/plan-eng-review` | First Principles |
| design / brand | `/plan-design-review` `/design-consultation` | Outsider |
| API / CLI / SDK / DX | `/plan-devex-review` | Outsider |
| security-sensitive design | `/cso` | Contrarian |
| want a full reviewed plan fast | `/autoplan` | Chairman (Council still gates the final plan) |

**BUILD** (Wave 0 + waves):

| Trigger condition | Skill(s) | Role |
|---|---|---|
| Wave-0 architecture lock / decomposition | `/plan-eng-review` | Architect |
| product code | `/ship` | feature-builders |
| mockup → HTML | `/design-html` | feature-builders |
| design variants | `/design-shotgun` `/design-consultation` | feature-builders |
| tests | `/qa` | support crew |
| acceptance tests for a wave (red→green gate) | `/qa-only` `/qa` | Tester |
| docs | `/document-release` `/document-generate` | support crew |
| lint / quality | `/health` | support crew |
| bug mid-build | `/investigate` | Builder |
| destructive-op risk | `/careful` / `/guard` (auto-on at build start) | Builder |
| scope-lock edits | `/freeze` | Builder |
| crash/break risk → resume | `/context-save` → `/context-restore` | Chairman (at wave gates) |

**ALL-AT-ONCE REVIEW + PHASE END:**

| Trigger condition | Skill(s) | Role |
|---|---|---|
| code defects | `/code-review`† | Contrarian + First Principles |
| behavior QA | `/qa` `/qa-only` | Contrarian |
| acceptance tests (red→green gate) | `/qa-only` `/qa` | Tester |
| security | `/cso` | Contrarian |
| independent cross-model second opinion | `/codex` | Contrarian |
| visual audit | `/design-review` | Outsider |
| live DX | `/devex-review` | Outsider |

**SHIP / RELEASE** (only if the worldview ships software): merge + deploy + verify → `/land-and-deploy` · post-deploy monitor → `/canary` · perf baseline → `/benchmark`.

**REFLECT** (also runs at PHASE END, below): phase/project retro → `/retro` · capture durable learnings → `/learn` (Chairman).

**META / as-needed (any phase, on explicit condition):** `/make-pdf` `/setup-deploy` `/setup-gbrain` + `/sync-gbrain` `/pair-agent` `/landing-report` `/plan-tune` `/open-gstack-browser` `/setup-browser-cookies`.

**iOS suite — only when `worldview=ios`:** `/ios-qa` `/ios-fix` `/ios-sync` `/ios-clean` `/ios-design-review`.

**Auto-invocation rule.** At each phase the active role consults this map. When a trigger condition is met, the role **invokes the skill via the Skill tool** rather than doing the work ad-hoc — no manual user invocation required. Auto-fire is governed by the existing wave-gate model: skills fire within a wave; the Chairman surfaces a gate to you only on a critical flag, a contract change, or a requested checkpoint.

**Fan-out integrity.** The Council's existing parallel fan-outs are untouched — the Stage-2 advisor research subagents and the Builder's build-phase crew both stand as-is; skills layer onto each fanned-out agent's existing job. Research advisors are leaf workers that cannot spawn further subagents, so skills that spawn their own subagents (`/autoplan`, `/plan-ceo-review`, `/ship`) fire at the orchestrating-role level (Chairman / Builder main context), never nested inside a leaf subagent.

**De-confliction rules:**
1. **Overlap = Council orchestrates.** Where a skill overlaps Council machinery, fire it as a sub-step, then the Council's own agent governs the result. `/brainstorming` runs at the very front of PLANNING to turn a raw idea into an approved design, then hands that design into the Council's reframe + advisor fan-out + Stage-5 verdict — it shapes the *input* to planning, it does not replace planning or your go-signal (and it never runs as a separate flow alongside the Council). `/autoplan` + `/plan-*` feed the advisors but do **not** replace the Stage-5 verdict or your go-signal. `/codex` + `/code-review` feed the Contrarian, but the Contrarian owns the flag decision. `/retro` + `/learn` run at phase end, but the Chairman still reconciles state.md. `sequential-thinking` is a reasoning *aid*, not an orchestrator — when its condition fires it structures a role's thinking step-by-step (and lets that role revise/branch a line of reasoning), but it produces no decisions of its own: the Chairman's verdict, the advisor's brief, and your go-signal are unchanged.
2. **Worldview gate.** This is the software-default map; a non-software worldview substitutes the domain's real tools (see the substitution rule below). iOS rows fire only on `worldview=ios`. **Exception — `/brainstorming` (when you have it) is worldview-agnostic:** it shapes intent/design for *any* creative work (film, design, business, software), so it fires across every worldview and is never substituted away.
3. **Environment fallback.** If gstack is absent or erroring, every skill falls back to plain Claude Code tools (see the fallback paragraph below). Unchanged.
4. **Condition-gated, not blanket.** A skill with no triggered condition stays idle — no cost, no noise.

† `/code-review` is the Claude github plugin (`code-review@claude-plugins-official`), not a gstack skill — listed here because it's the review tool these roles use.

‡ `/brainstorming` is **optional**. It is a standalone skill adapted from the Superpowers project, not a gstack skill, and it is not shipped in this repo. If you do not have it, skip it: the Chairman reframes the question directly. It does not depend on gstack (de-confliction rule #3 doesn't apply to it). Its built-in terminal handoff was re-pointed to the Council's own planning machinery, so within a Council run the approved design feeds reframe → research → verdict rather than launching a separate plan. It carries a HARD-GATE (no implementation before the design is approved) that reinforces, and never conflicts with, the Council's own wave-gates and Stage-5 verdict.

§ `sequential-thinking` is an **optional MCP reasoning aid** (a reference server in [modelcontextprotocol/servers](https://github.com/modelcontextprotocol/servers); skip it if you do not have it) (the `mcp__sequential-thinking__sequentialthinking` tool), not a gstack skill — it's a structured step-by-step reasoning process in which a role lays out its thinking one explicit step at a time and can *revise* an earlier step or *branch* into an alternative line as understanding deepens. Like `/brainstorming` it does not depend on gstack (it's an MCP server, so gstack fallback rule #3 doesn't gate it). It is **condition-gated, not always-on** (de-confliction rule #4): a role reaches for it only when the reasoning is genuinely tangled — an idea with 3+ interacting parts, a hard tradeoff, or contradictory constraints — and stays out of simple steps. Inside a Council run it serves three moments: (1) the Chairman's **gap-analysis** (Stage 2b) when the five briefs interact in non-obvious ways; (2) the Chairman's **Stage-5 verdict** when the plan hinges on a hard tradeoff; (3) the **First Principles advisor** when isolating the real problem from a tangle. It also fires **inside `/brainstorming`** (see that skill's trigger) when shaping a multi-part idea. It is a reasoning aid only — it never makes the decision (de-confliction rule #1).

The worldview mapping renames roles per domain (e.g. Contrarian → QC Editor); it does **not** assign skills — this table does. When a declared worldview has no software code (e.g. film, design), the Builder substitutes the domain's real tools for the gstack skills above.

**gstack is optional.** Prefer these skills when it is installed. If gstack isn't installed, or its skills don't run in some other environment, every skill above falls back to plain Claude Code tools — Edit/Write/Bash to build, `/code-review` and reading the diff to review, the Workflow/Agent tools to fan out. The roles, flow, and anti-chaos rule are unchanged; only the convenience layer differs.

---

## RE-ENTRY BRIEFING

Generated by Chairman from state.md + plan.md when you re-open the project for building.

**Designed to answer in <2 minutes:** Can I continue, or do I need to address something?

```markdown
# RE-ENTRY BRIEF — [Project] — [Date of Last Work] to [Today]

## WHERE WE ARE
Current phase: [X of Y]
Phase completion: [X%]
Last work: [what was built]
Time elapsed: [since last session]

## GOAL ALIGNMENT
First Principles verdict: [on track / drifted]
If drifted:
  - Deviation 1: [what drifted, why]
  - Deviation 2: [what drifted, why]

## OPEN FLAGS (If Any)
### Critical (blocks next phase)
- [Issue]: [description] — Phase 2 — [days open]
- [Issue]: [description] — Phase 3 — [days open]

### Minor (logged)
- [Issue]: [description] — [days open]

## CHAIRMAN DECISIONS MADE IN YOUR ABSENCE
### Emergency Councils Convened
- [Date]: [Trigger] 
  Decision: [what was decided]
  Outcome: [did it fix the issue?]

### Directives Issued to Builder
- [Date]: [What changed]
  Why: [reason]
  Affected phases: [phase 2, 3, 4]

## PENDING AMENDMENTS AWAITING YOUR APPROVAL
- Amendment: [description] — Blast radius: [phases] — Recommended: [yes/no with reasoning]
- Amendment: [description] — Blast radius: [phases] — Recommended: [yes/no with reasoning]

## WHAT MATTERS NEXT (Expansionist)
High-leverage action: [what to tackle next]
Estimated effort: [quick / medium / complex]

## YOUR DECISION OPTIONS
- [ ] Continue current phase (no approval needed)
- [ ] Address critical flags first
- [ ] Review and decide on pending amendments
- [ ] Approve amendments and resume phase
- [ ] Reject amendments and continue as-is
- [ ] Re-enter council mode (re-plan current/future phases)
- [ ] Escalate specific issue for your analysis

---

Briefing generated: [timestamp]
Next recommended re-entry: [estimate based on phase pace]
```

---

## AMENDMENT PROTOCOL

Expansionist proposes ideas for plan improvement. They become formal amendments tracked in amendments.md only with your approval.

```
Workflow:

Expansionist proposes amendment
  → Appends to plan.md pending zone
  → Chairman assesses blast radius
  → Chairman logs in state.md (pending your review)

You review at re-entry
  ├─ APPROVE
  │  ├─ Chairman writes to amendments.md with full rationale
  │  ├─ state.md updated: phases affected, implementation status
  │  └─ plan.md never modified (remains immutable)
  │
  ├─ REJECT
  │  ├─ Logged in state.md as rejected
  │  └─ Expansionist does not re-propose same amendment
  │
  └─ MODIFY
     ├─ You reframe the amendment
     ├─ Chairman writes modified version to amendments.md
     └─ Implementation begins next phase
```

---

## FILE WRITE PERMISSIONS MATRIX

| Agent | research.md | plan.md | amendments.md | state.md | workflows/ |
|---|---|---|---|---|---|
| Chairman | Full write | Read only | Write (post-approval only) | Full write | Read only |
| First Principles | Read only | Read only | No access | Read only | Read only |
| Contrarian | Read only | Read only | No access | Append flags only | Read only |
| Builder | Read only | Read only | No access | No access | Execute (never write) |
| Expansionist | Read only | Append pending only | No access | Read only | Read only |
| Outsider | Read only | Read only | No access | Read only | Read only |
| You | Full authority | Full authority | Full authority | Full authority | Full authority |

(During Stage 2 the five advisors run as research subagents, but they *return* findings to the Chairman — only the Chairman writes `research.md`, preserving the leaf-worker rule.)

---

## CODE WRITE AUTHORITY (EXECUTION)

The matrix above governs Council *documents*. Code and artifacts in the project follow one rule — the anti-chaos invariant: **no two agents write the same zone at the same time.** Within that rule, more than one agent may act:

| Agent | May write code? | When / scope |
|---|---|---|
| Builder + crew | Yes | the main builders; own disjoint zones per wave |
| Contrarian | Yes — in lane | small / clear defect fixes, on its review turn |
| First Principles | Rarely | acts mainly by halting + redirecting; may correct goal/contract violations |
| Outsider | Yes — in lane | clarity fixes (naming, confusing output), on its review turn |
| Expansionist | **No** | advisory only — ideas route through the amendment protocol (anti-scope-creep) |
| Chairman | No | coordinates, integrates, verifies; never writes product code |

**Turn-taking enforces the rule:** a reviewer acts only after the builders have stepped back from that zone, so two agents never hold the same file at once. Big or unsafe fixes always return to the Builder rather than being patched in-lane.

---

## SEVERITY RUBRIC — DEFAULT (SOFTWARE)

Applied during Contrarian reviews. Domain-specific when worldview is remapped.

### Critical Stop (halts Builder immediately)

Work is blocked until resolved. Examples:

- Security vulnerability (auth bypass, data exposure, injection, escalation)
- Breaking change to public API that wasn't planned
- Data corruption path (any scenario that corrupts production data)
- Missing required test coverage for critical path
- Dependency conflict that breaks builds
- Failed dependency install where the only "fix" would be substituting a similarly-named package (possible hallucinated / typosquatted name) — halt for human verification, never auto-substitute
- Unhandled exception in main execution path

### Minor Flag (logged, doesn't block)

Work continues. Logged for end-of-phase review. Examples:

- Code style inconsistency
- Missing edge case handling (non-critical path)
- Incomplete test for optional feature
- Performance regression < 10%
- Documentation drift
- Unused imports, dead code

---

## EMERGENCY COUNCIL PROTOCOL

Triggered when Builder and Contrarian fail to resolve a critical issue after 2 attempts.

```
Attempt 1:
  Contrarian flags critical issue
  → Builder receives diagnosis
  → Builder fixes
  → Contrarian re-reviews
  → PASS: resume | FAIL: proceed to Attempt 2

Attempt 2:
  Builder tries different approach
  → Contrarian re-reviews
  → PASS: resume | FAIL: invoke emergency council

Emergency Council (one-time, advisory):
  First Principles: "Is this a goal or architecture problem?"
  Outsider: "What are we missing about this stuck point?"
  Expansionist: "Is there a simpler way to achieve the phase goal?"
  Chairman: Synthesizes → issues revised directive

  Contrarian re-reviews revised directive
  → PASS: resume | FAIL: ESCALATE TO YOU (hard stop)

Hard Stop (escalated to you):
  Chairman surfaces the issue with full context
  You decide: fix direction, change phase goal, or abort feature
```

**Loop limit is absolute: 2 emergency councils maximum, then escalation.**

---

## SCOPE DECLARATION

When invoking the Council, declare scope. This determines depth and persistence.

### `/council scope=full`

**Full Council Mode — Multi-Phase Projects**

- All six agents active in planning
- Chairman maintains persistent state.md across sessions
- Re-entry briefings generated
- Amendments tracked in amendments.md
- Emergency council enabled
- WAT workflows integrated throughout

Use for: Real products, business-critical systems, anything 5+ phases

### `/council scope=quick`

**Quick Council Mode — Bounded Single-Session Tasks**

- Chairman + Builder + Contrarian only
- No persistent state.md (task is self-contained)
- No amendments tracking (scope is locked)
- No re-entry briefings (completes in one session)
- Emergency council disabled (escalation: abort + redesign)
- WAT workflows still referenced, but lightweight
- **Lean build flow** — no Wave 0 contracts, no crew fan-out, no all-at-once panel, no wave gates: Builder builds inline → Contrarian reviews and may fix small defects in-lane → done
- **Escape valve:** if the task proves multi-component, stop and recommend `scope=full` rather than bolting on the heavy pipeline

Use for: Bug fixes, small features, design polish, tactical work < 1 session

**Note on scope vs pipeline:** `scope` is the *governance* dial (state, phases, gates). The *build pipeline* auto-scales to the work within either scope — a single-zone job runs inline with one review even in `scope=full`; a multi-component job gets the full Wave-0-contracts → crew → all-at-once flow. No third scope is needed.

**Example invocation:**

```
I'm building a password reset flow. This is a quick task.

/council scope=quick worldview=software

Chairman will brief the Builder on the narrow goal,
Builder executes, Contrarian reviews, done.
```

---

## WAT FRAMEWORK INTEGRATION — UPDATED CLAUDE.MD SECTION

Add this to your project's CLAUDE.md:

```markdown
## Agentic Crew + WAT Framework

This project uses the Agentic Crew for planning and execution oversight,
integrated with the WAT framework (Workflows, Agents, Tools).

### How They Work Together

**You invoke the Council:**
```
/council scope=[full|quick] worldview=[domain]
```

**Council planning phase:**
- Adversarial evaluation of the problem (Contrarian, First Principles, etc.)
- Immutable plan locked to `.claude/council/plan.md`
- Worldview mapping (Council adapts identities to your domain)

**Council execution phase:**
- Chairman orchestrates subagents
- Builder executes through gstack skills + WAT workflows
- Contrarian embeds QA gates (critical stops on severity rubric)
- First Principles enforces goal adherence
- Expansionist proposes plan adaptations
- Outsider catches drift (phase 1 end, project completion)

**WAT workflows referenced in phase briefs:**
Each phase brief points to relevant workflows in `workflows/`.
Builder reads the workflow, executes using gstack skills and deterministic tools.
If a workflow needs updating (Council discovered better approach), it's logged and updated.

### Severity Rubric (Domain-Dependent)

Default (software) defined in `.claude/council/plan.md` under "Severity Rubric."
When worldview is remapped, severity criteria adapt to domain.

Contrarian uses this to decide: **critical stop** (halt Builder) vs **minor flag** (log, continue).

### State Files

- `.claude/council/plan.md` — Immutable after approval
- `.claude/council/amendments.md` — Approved changes log
- `.claude/council/state.md` — Chairman's living record (progress, flags, decisions)

### Re-entry

When you return to the project:
- Chairman generates a re-entry briefing (< 2 min read)
- Shows goal alignment, open flags, decisions made in your absence
- You approve pending amendments or continue building

### Amendment Protocol

Expansionist proposes → you approve at re-entry → Chairman implements.
Original plan never changes; amendments tracked separately with blast radius.

### Emergency Council

If Builder and Contrarian can't resolve a critical issue after 2 attempts,
an emergency council (First Principles + Outsider + Expansionist) advises.
Two emergency councils max, then escalation to you.

---

Stop and ask before:
- Changing `.claude/council/plan.md` (immutable, only amendments apply)
- Creating new workflows (these are your standing instructions)
- Deviating from the severity rubric without approval

Execute as-is:
- Building within phase scope
- Logging flags to state.md
- Running gstack skills (they're deterministic)
- Updating workflows when Council finds better approaches
```

---

## OPEN BUILD DECISIONS (historical design notes)

> Historical. These notes were written before the files existed. The state schema (`state-schema.md`), the worldview mapping spec (`worldview-mapping-spec.md`) and the three commands (`commands/`) are now in this repo. Kept as design history.

Before any subagent YAML or custom commands are written, three design artifacts must be finalized:

### 1. state.md Full Schema

**Complete template with all fields, defaults, and write rules.** This governs what every agent can read/write and when state.md is "valid."

**Todo:**
- Define field constraints (max length, allowed values, required fields)
- Define state transitions (what states are valid, when you can move between them)
- Define re-entry briefing generation logic (which state fields feed into briefing template)
- Versioning strategy (how to evolve schema without breaking mid-project)

### 2. Worldview Mapping Output Format

**Structured template the Council uses to propose remappings.** Must be machine-readable (JSON or YAML frontmatter) so Chairman can verify all six roles are remapped and all severity criteria are complete before you even see the proposal.

**Todo:**
- Define validation rules (what makes a valid remapping?)
- Define default mappings per common worldview (software, design, film, etc.)
- Define severity criteria templates per domain
- Error handling (what if Council can't map a role to the declared worldview?)

### 3. Custom Command Structure

Three custom commands needed:

- **`/council`** — Main entry point. Triggers planning mode or execution mode based on scope + worldview declaration.
- **`/council-continue`** — Resume execution after re-entry. Incorporates amendment approvals and continues from current phase.
- **`/council-reentry`** — Generate or regenerate the re-entry briefing without continuing.

**Todo:**
- Define command parsing (how do scope and worldview params get extracted?)
- Define error handling (invalid scope, missing worldview, no plan.md found)
- Define context injection (what gets piped into the Chairman subagent at each invocation?)

---

## NEXT STEPS (historical, from the original design)

> Steps 1 to 4 are done in this repo. Step 5 is only partly covered (see `worldview-mapping-spec.md`). Step 6 is still open: this public copy has not been run on a fresh install.

1. **Finalize the state.md schema** — This is the foundation everything else reads from
2. **Lock the Worldview Mapping format** — This controls how the Council adapts to domains
3. **Write the three custom commands** — Entry point for users
4. **Build the eight subagent YAML configs** — Chairman, First Principles, Contrarian, Builder, Outsider, Expansionist, Architect, Tester
5. **Create domain-specific worldview templates** — Pre-built mappings (software, film, design, etc.)
6. **Test on a real project** — Let the system run, log failures, iterate

---

## APPENDIX: Glossary

| Term | Definition |
|---|---|
| **Amendment** | A proposed change to the locked plan, tracked separately with blast radius |
| **Architect** | The execution-phase role that decomposes the locked plan into waves + disjoint zones and freezes contracts with First Principles before any fan-out; plans the build, never writes product code |
| **Blast radius** | Which future phases are affected if an amendment is approved |
| **Chairman** | The orchestrator agent who maintains state and gates phase transitions |
| **Contrarian** | The adversarial agent who finds fatal flaws (planning) or embeds QA gates (execution) |
| **Depth dial** | The `scope=full` vs `scope=quick` parameter that controls Council overhead |
| **Emergency council** | A lightweight re-convening of 3 advisors when a critical issue can't be resolved |
| **Expansionist** | The agent who finds upside and proposes plan adaptations |
| **First Principles** | The agent who strips assumptions and enforces goal adherence |
| **Locked plan** | The immutable plan.md that becomes the north star after approval |
| **Outsider** | The agent with zero context who catches drift and sees what insiders miss |
| **Severity rubric** | Domain-specific criteria that determine critical stop vs minor flag |
| **Tester** | The execution-phase reviewer who writes and runs acceptance tests on each wave; a red test is a critical finding |
| **Worldview** | The declared domain (software, film, design) that triggers identity remapping |
| **Worldview Mapping** | The self-proposed remapping of all six agent identities to a domain |

---

**Created:** 2026-05-26  
**Status:** Architecture v1.6 — Architect + Tester roles added; optional gstack skills named in the agent files  
**Next revision:** After first real project execution

### Changelog — v1.6 (2026-06-12) — Architect & Tester Roles + Per-Agent Skill Wiring

Closed the two gaps that made the Council a strong advisory/review body but a lopsided *builder*, and made the skill layer real at the agent level:
- **Architect (new, execution-phase).** Owns what used to be the Builder's implicit decomposition: at Wave 0 it breaks the locked phase into waves of disjoint-zone tasks and, with First Principles, freezes the contracts before any crew fans out. Read-only on product code (it plans, then hands off). Fires `/plan-eng-review` to lock the decomposition. Agent file `~/.claude/agents/architect.md`; model opus.
- **Tester (new, execution-phase reviewer).** Joins the all-at-once wave review as a 4th lens (`review-wave.js`): writes/extends acceptance tests for the wave, RUNS them, reports red/green — a red test is a critical finding; never weakens or deletes a test to force green. Fires `/qa-only` (report) / `/qa` (fix). Agent file `~/.claude/agents/tester.md`.
- **Skills wired per agent.** Every agent file's `tools:` now includes `Skill` — none did before, so on an inline spawn they literally could not call a skill the routing map assigned them. Each body now names its routing-map skill(s). Added Architect (Wave-0 lock → `/plan-eng-review`) and Tester (acceptance tests → `/qa-only` `/qa`) rows to the BUILD and REVIEW Skill Routing Maps.
- **Expansionist — bigger seat, still read-only.** Formalized a Phase-Start advisory checkpoint (before Wave 0) in `council.md`; kept its no-Edit structural guardrail intact — giving it write tools would destroy the anti-scope-creep property that is its whole value. Skill: `/plan-ceo-review` `/office-hours`.
- **Unchanged on purpose:** the 5-advisor planning fan-out (`research-fanout.js`) stays five — Architect and Tester are execution-only roles, so planning is still Chairman + 5 advisors.

### Changelog — v1.5 (2026-06-09) — Sequential-Thinking Reasoning Aid

Wired the **Sequential Thinking MCP** (`mcp__sequential-thinking__sequentialthinking`) into the Council as a condition-gated reasoning aid — "think it through, step by step, with the freedom to revise/branch":
- **Where it fires:** added a row to the **PLANNING** Skill Routing Map. It serves the Chairman's gap-analysis (Stage 2b) and Stage-5 verdict, the First Principles advisor, and fires inside `/brainstorming` — i.e. the Council's hardest reasoning moments, plus the brainstorming front-door.
- **Condition-gated, not always-on:** triggers only on genuinely tangled reasoning — an idea with 3+ interacting parts, a hard tradeoff, or contradictory constraints. Stays idle on simple steps (de-confliction rule #4), same gating discipline as gstack/brainstorming.
- **Aid, not orchestrator:** per de-confliction rule #1 it structures a role's thinking but makes no decisions — the verdict, the advisor brief, and your go-signal are untouched. New footnote § documents it.
- **Independent of gstack, and optional:** it's an MCP server, so gstack fallback rule #3 doesn't gate it (like `/brainstorming`). Skip it if you do not have it. Also reflected in `council.md`'s "regardless of gstack" clause.

### Changelog — v1.4 (2026-06-09) — Brainstorming Front-Door Skill

Added `/brainstorming` (a standalone skill, adapted from Jesse Vincent's Superpowers) to the **PLANNING** Skill Routing Map as the front-door intent→design step:
- **Where it sits:** first row of the PLANNING table — Chairman-owned at pre-reframe. On a raw idea, the Chairman fires `/brainstorming` to explore intent, propose 2-3 approaches, and produce an **approved design/spec** *before* the advisor research fan-out and reframe.
- **Governed, not competing:** per de-confliction rule #1, the brainstorm output feeds the Council's reframe → research → cross-review → Stage-5 verdict; it shapes the input to planning and never replaces the verdict, the wave-gates, or your go-signal. It does **not** run as a separate flow alongside the Council — this was the explicit intent (planning had no upstream design-exploration step, and the aim was no second parallel system).
- **Independent of gstack, and optional:** unlike the gstack rows, `/brainstorming` is a standalone skill (not shipped here), so environment-fallback rule #3 doesn't gate it. Skip it if you do not have it. Its built-in handoff (originally "invoke writing-plans") was re-pointed to the Council's planning machinery, and its git-commit step was made optional for non-git work.
- **Worldview-agnostic:** it shapes intent/design for any worldview (film, design, business, software) and is never substituted away. Its HARD-GATE (no implementation before design approval) reinforces the Council's plan-before-build discipline.

### Changelog — v1.3 (2026-06-06) — Context Budgeting, Crew Guardrails & Evidence-Based Verification

Ported the genuinely distinctive mechanics from **GSD Core** (`open-gsd/gsd-core`) that the Council was missing — without adopting the framework itself, which duplicates gstack + Council and would create a third competing orchestrator:
- **Context budgeting:** every crew task is now sized to finish within ~50% of a fresh context window (≈2–3 changes), with effort estimated in context cost, not time. More small waves over few large ones — the fix for context rot in long execution-mode builds.
- **No silent under-delivery:** the Builder must return **SPLIT RECOMMENDED** rather than quietly shipping a "v1 / placeholder / stub" of a fuller brief. A banned-word list enforces it; hidden under-delivery is a critical defect.
- **Crew guardrails:** anti-analysis-paralysis (5+ reads with no write → stop), a per-task fix-attempt cap (3 then defer, beneath the existing 2-loop Emergency Council), and a failed-install / slopsquat gate (never auto-substitute a lookalike package; halt for human verification — also added to the Severity Rubric as a Critical Stop).
- **Evidence-based verification:** the Contrarian now verifies goal-backward (TRUE → EXIST → WIRED) and treats a worker's SUMMARY as a claim — a stub-but-present file is FAILED, not done.
- **Not ported (deliberate):** GSD's full 67-command / 33-agent install, dynamic model routing, per-wave `--no-verify` commits, and `pr-branch` — duplication or niche. The agent-facing **context-monitor hook** is implemented separately as harness config (a `PostToolUse` hook + statusline bridge), not in this doc.

### Changelog — v1.2 (2026-06-02) — Planning Research Stage

The planning phase gained an evidence-gathering stage before the advisors debate (scope=full only):
- **New Stage 2 — Research fan-out:** the five advisors are deployed as parallel research subagents, each investigating the reframed question from its own POV (Contrarian → pitfalls, First Principles → the real problem, Expansionist → upside, Outsider → comparables, Executor → feasibility). Leaf workers — research and return findings only.
- **Chairman gap-fill (delegated):** after reading the five briefs, the Chairman identifies what none of them covered and fans out *fresh advisor-persona* research subagents to fill each gap — he delegates, he does not research himself — then synthesizes everything to a new fourth document, `research.md`. Auto-proceeds into the debate (no user gate; you still approve the plan at the end).
- **Planning is now a 5-stage process:** reframe → research → independent responses → cross-review → verdict. The advisors now debate from a shared evidence base instead of instinct.
- **scope=quick is unchanged** — no research stage; it stays lean (Builder + Contrarian, single session).

### Changelog — v1.1 (2026-05-29) — Build Phase v2

The execution phase was upgraded from "Builder builds, one Contrarian check at the end" to a fully agentic build, while keeping you as the gate-keeper:
- **Anti-chaos rule** replaces "only the Builder builds": *no two agents write the same zone at the same time.* Multiple agents may now build, fix, and act — disjoint zones + turn-taking prevent collision.
- **Wave 0 — Contracts:** First Principles + Builder freeze the interfaces (data shapes, boundaries, naming) before any fan-out, so parallel parts connect. Stored in state.md Section 8.
- **Parallel crew:** the Builder fans out feature-builders **and** a support crew (tests/docs/lint) per wave via the Workflow/Agent tools. **Default collision-proofing is disjoint zones** (no git needed); `isolation: "worktree"` is an optional upgrade only when the project is a git repo.
- **All-at-once review every wave:** Contrarian + First Principles + Outsider review together (not just Contrarian at phase end) and may **fix within their own lane**, not just flag.
- **Expansionist stays advisory** — phase boundaries only, never acts on code, routes ideas through the amendment protocol (prevents scope creep).
- **Smart wave gates:** Chairman verifies each wave and **auto-proceeds on clean results**, surfacing a gate only on a critical flag, a contract change, or by request. Hands-off when safe. **"Auto-proceed" refers ONLY to the USER checkpoint AFTER the review wave — it never authorizes skipping the review wave itself, which ALWAYS runs after every build wave under scope=full.** "small", "clean", "passed its own tests", or "independent" are NOT grounds to skip the review. (scope=quick is review-free by design — it warns at invocation that defects are the user's to catch.)
- **gstack is optional** — an accelerator, not a hard dependency; prefer it when installed. If it isn't installed or can't run in some other environment, the Council falls back to plain Claude Code tools; roles and flow unchanged.
- **scope ≠ pipeline:** `scope` is the governance dial; the build pipeline auto-scales to the work. `scope=quick` gets a lean inline flow (no contracts/crew/panel/gates) with an escape valve to `scope=full`.
- Left out of ruflo on purpose: consensus protocols, federation, vector-DB memory engine (solve problems a solo operator doesn't have).
