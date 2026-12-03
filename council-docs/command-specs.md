# CUSTOM COMMAND SPECS
Version: 1.0  
Owner: Council System  
Status: Canonical — defines all Council entry points

---

## Overview

Three commands control the Council. They are the only way to invoke it.

| Command | Purpose | Requires |
|---|---|---|
| `/council` | Main entry point — planning or execution | Scope + worldview |
| `/council-reentry` | Generate re-entry briefing without continuing | Active `state.md` |
| `/council-continue` | Resume execution after re-entry decisions | Active `state.md` + your decisions |

All commands are issued by you in Claude Code. Chairman interprets them and routes accordingly.

---

## `/council`

### Purpose

Main entry point. Triggers either planning mode (new project) or execution mode (returning to active project).

### Syntax

```
/council scope=[full|quick] worldview=[domain]
/council scope=[full|quick] worldview=[domain] phase=[N]
/council scope=debate worldview=[domain] [research=on]
```

### Parameters

| Parameter | Required | Values | Default | Notes |
|---|---|---|---|---|
| `scope` | Yes | `full`, `quick`, `debate` | None — must be declared | Determines Council depth; `debate` = deliberation only, no build |
| `worldview` | Yes | Any domain string | None — must be declared | Triggers identity remapping |
| `phase` | No | Integer | Auto-detected from state.md | Only needed to override |
| `research` | No | `on` | Off | `scope=debate` only — runs the Stage-2 research fan-out before the debate |

### Parsing Logic

```
1. Detect gstack (OPTIONAL accelerator — not required)
   → Run: test -f ~/.claude/skills/ship/SKILL.md (gstack is a Claude Code skill suite,
     NOT a PATH binary — do NOT use `which ship`, it always fails)
   → Found and runnable: Builder/reviewers may use gstack skills
   → Not found, or skills don't run in this environment:
     fall back to plain Claude Code tools. Proceed either way — never block on gstack.
   → NOTE: gstack is an optional accelerator. When installed, prefer its skills;
     the fallback is a safety net, not the default.

2. Parse scope and worldview from command string
   → If scope missing: ERROR (see error handling)
   → If worldview missing: ERROR (see error handling)

3. Check for existing plan.md in .claude/council/ (scope=debate bypasses this check —
   see step 7; a debate never disturbs an active Council run)
   → plan.md found AND plan_locked: EXECUTION MODE
   → plan.md not found OR plan not locked: PLANNING MODE

4. PLANNING MODE:
   a. Check if worldview-mapping.md exists and is approved
      → Approved: skip to planning council
      → Not found or not approved: generate worldview mapping proposal first
   b. Surface worldview mapping to you for approval
   c. After approval: convene planning council (all six agents, 5-stage process —
      reframe → research fan-out (scope=full only) → independent responses →
      cross-review → verdict; see COUNCIL_ARCHITECTURE.md)
   d. After planning council: present plan.md draft to you
   e. After your go-signal: lock plan.md, initialize state.md, enter EXECUTION MODE

5. EXECUTION MODE:
   a. Chairman reads plan.md + state.md
   b. Validate state.md (see validity rules in state-schema.md)
      → Invalid: surface validation error + what needs fixing
   c. Check for open critical flags (FLAG-C with resolution: open)
      → Critical flags open: surface flags before continuing
   d. Generate phase brief for current phase
   e. Issue directive to Builder
   f. Begin execution sequence (see architecture doc, Build Phase v2). The brief instructs the
      Architect to decompose the phase into waves and freeze the contracts in Wave 0, then the
      Builder fans out a parallel crew per wave
      (feature-builders + support crew for tests/docs/lint) — via the Workflow/Agent tools with
      disjoint zones (worktree isolation only if it's a git repo) — integrate, then run the
      all-at-once review (Contrarian +
      First Principles + Outsider + Tester review every wave and may fix within their lane — the
      Tester writes and runs acceptance tests and a red test is a critical flag; Expansionist
      advises at phase boundaries only). Anti-chaos rule: no two agents write the same zone at
      once. See "Parallel Execution — Builder as Team Lead" in the architecture doc.

6. scope=quick handling:
   → Skip worldview mapping proposal (use defaults)
   → Chairman + Builder + Contrarian only
   → No state.md created
   → No amendments tracking
   → One session, self-contained

7. scope=debate handling:
   → Deliberation only — Stages 1–5 with the build machinery removed; never touches
     plan.md, state.md, amendments, or archive logic
   → Lightweight worldview mapping (reuse an approved mapping if present; else inline,
     no approval gate)
   → Stage 2 research fan-out only when research=on
   → Stage 3: five advisors spawned in parallel (Agent tool), positions written blind;
     Stage 4 cross-review via SendMessage; Stage 5 Chairman verdict + recorded dissents
   → Only write: .claude/council/debates/[YYYY-MM-DD]-[topic-slug].md
   → One session, self-contained; "build it" verdicts hand off to a fresh
     scope=full/quick run
   → Full spec: council.md → SCOPE=DEBATE MODE
```

### Error Handling

| Error | Cause | Response |
|---|---|---|
| `GSTACK_NOT_FOUND` | gstack not installed / not runnable | "gstack not detected (or its skills don't run here). It's an optional accelerator — the Council will use plain Claude Code tools instead. Proceeding." (non-blocking note, not a stop) |
| `MISSING_SCOPE` | `scope=` not provided | "Scope required. Use `scope=full` for multi-phase projects, `scope=quick` for bounded tasks, or `scope=debate` to debate an idea (no build)." |
| `MISSING_WORLDVIEW` | `worldview=` not provided | "Worldview required. Declare your domain (e.g., `worldview=software`, `worldview=film`, `worldview=design`). This controls how Council agents adapt their identities." |
| `INVALID_SCOPE` | Scope value not `full`, `quick`, or `debate` | "Invalid scope. Use `scope=full`, `scope=quick`, or `scope=debate`." |
| `PLAN_LOCKED_CONFLICT` | plan.md exists but state.md missing | "Found locked plan but no state.md. State may have been deleted. Use `/council-reentry` to attempt recovery, or re-initialize." |
| `CRITICAL_FLAGS_OPEN` | Open FLAG-C items in state.md | "Cannot begin next phase: [N] critical flag(s) open. Surface flags with `/council-reentry` to review." |
| `STATE_INVALID` | state.md fails validation | "state.md has validation errors: [list errors]. Resolve before continuing." |
| `PHASE_OUT_OF_RANGE` | `phase=N` where N > total phases | "Phase [N] does not exist. Plan has [total] phases. Current phase is [current]." |

### Context Injected Into Chairman

When `/council` is invoked, Chairman receives:

```
INVOCATION CONTEXT:
  command: /council
  scope: [full|quick]
  worldview: [declared domain]
  phase_override: [N | auto]
  plan_exists: [true|false]
  plan_locked: [true|false]
  state_valid: [true|false]
  open_critical_flags: [count]
  gstack_installed: [true|false]
  session_date: [YYYY-MM-DD]
  session_count: [N]

FILES AVAILABLE:
  .claude/council/plan.md [if exists]
  .claude/council/state.md [if exists]
  .claude/council/worldview-mapping.md [if exists]
  .claude/council/amendments.md [if exists]
```

---

## `/council-reentry`

### Purpose

Generate or regenerate the re-entry briefing without continuing execution. Use this when you return to a project and want to understand the current state before deciding what to do.

### Syntax

```
/council-reentry
/council-reentry verbose
```

### Parameters

| Parameter | Required | Values | Default | Notes |
|---|---|---|---|---|
| `verbose` | No | Flag (no value) | Off | If set, includes full flag descriptions and emergency council transcripts |

### Parsing Logic

```
1. Locate state.md in .claude/council/
   → Not found: ERROR (see error handling)

2. Validate state.md
   → Invalid: surface validation errors, do not generate briefing

3. Compute days_open for all open flags
   (current date - flagged_date)

4. Identify decisions made since last_briefing_generated
   - Emergency councils with date > last_briefing_generated
   - Directives with date > last_briefing_generated
   - Amendments with proposed_date > last_briefing_generated

5. Populate re-entry briefing template (from architecture doc):
   - WHERE WE ARE ← Section 1 of state.md
   - GOAL ALIGNMENT ← Section 2
   - OPEN FLAGS ← Section 3 (open items only)
   - CHAIRMAN DECISIONS ← Section 4 (since last briefing)
   - PENDING AMENDMENTS ← Section 5 (your_decision: pending)
   - WHAT MATTERS NEXT ← Chairman synthesizes

6. Update state.md:
   - briefing_status: current
   - last_briefing_generated: [now]

7. Surface briefing to you with decision options

8. verbose=true: append full flag descriptions, emergency council transcripts
```

### Output

The re-entry briefing from the architecture doc, populated from state.md. Ends with:

```
YOUR DECISION OPTIONS:
  → Continue: /council-continue
  → Continue after approving amendments: /council-continue approve=[AMD-001,AMD-002]
  → Reject amendments: /council-continue reject=[AMD-001]
  → Re-enter planning for remaining phases: /council scope=full worldview=[domain] phase=[N]
  → Ask Chairman a specific question before continuing: [ask in plain text]
```

### Error Handling

| Error | Cause | Response |
|---|---|---|
| `STATE_NOT_FOUND` | No state.md in `.claude/council/` | "No active project state found. Use `/council scope=full worldview=[domain]` to start a new project." |
| `STATE_INVALID` | state.md fails validation | "state.md has validation errors that prevent briefing generation: [list errors]. Resolve manually or re-initialize." |
| `PROJECT_COMPLETE` | State is COMPLETE or ARCHIVED | "Project is marked [status]. No active execution state. Re-entry briefing not applicable." |
| `PLAN_NOT_FOUND` | state.md exists but plan.md missing | "state.md found but plan.md is missing. Cannot generate briefing without the locked plan. Check `.claude/council/` directory." |

### Context Injected Into Chairman

```
INVOCATION CONTEXT:
  command: /council-reentry
  verbose: [true|false]
  session_date: [YYYY-MM-DD]
  days_since_last_session: [N]
  days_since_last_briefing: [N | never]

FILES AVAILABLE:
  .claude/council/plan.md
  .claude/council/state.md
  .claude/council/amendments.md [if exists]
```

---

## `/council-continue`

### Purpose

Resume execution after reviewing the re-entry briefing. Incorporates your decisions on amendments, flags, and direction before picking up where the Council left off.

### Syntax

```
/council-continue
/council-continue approve=[AMD-001]
/council-continue approve=[AMD-001,AMD-002] reject=[AMD-003]
/council-continue reject=[AMD-001]
/council-continue address=[FLAG-C001]
```

### Parameters

| Parameter | Required | Values | Default | Notes |
|---|---|---|---|---|
| `approve` | No | Comma-separated AMD-IDs | None | Amendments to approve before continuing |
| `reject` | No | Comma-separated AMD-IDs | None | Amendments to reject before continuing |
| `address` | No | FLAG-C ID | None | Flag you want to resolve before Builder resumes |

Parameters can be combined. Example:
```
/council-continue approve=[AMD-001] reject=[AMD-002] address=[FLAG-C001]
```

### Parsing Logic

```
1. Locate and validate state.md
   → Not found or invalid: ERROR (see error handling)

2. Process amendment decisions (if any):
   a. For each approve=[AMD-ID]:
      → Set your_decision: approved in state.md Section 5
      → Chairman writes approved amendment to amendments.md with rationale
      → Chairman flags which phases are affected (blast radius)
      → Chairman issues updated phase brief incorporating amendment
   b. For each reject=[AMD-ID]:
      → Set your_decision: rejected in state.md Section 5
      → Log rejection in state.md
      → Expansionist does not re-propose this amendment

3. Process flag address (if any):
   a. Chairman surfaces the specific flag with full context
   b. You provide direction (in-chat, plain text)
   c. Chairman updates flag resolution in state.md
   d. If FLAG-C is resolved: remove from current_blockers

4. Check for remaining unresolved FLAG-C items
   → If any remain open: surface them, pause before resuming Builder
   → If all clear: proceed to step 5

5. Chairman reads current phase from state.md
   a. Re-reads plan.md for current phase scope
   b. Re-reads amendments.md for any approved changes affecting this phase
   c. Issues updated phase brief to Builder
   d. Builder resumes execution

6. Update state.md:
   a. session_count incremented
   b. last_session_date updated
   c. Amendment statuses updated
   d. briefing_status: stale (new work will happen)
```

### Resume Behavior

When `/council-continue` resumes execution, Chairman does not restart the phase from scratch. It resumes from:

- `last_work_summary` in state.md (what was done)
- Open `FLAG-C` items (what was blocked)
- Current `phase_completion_pct` (how far along)

Builder receives a continuation brief, not a full phase brief, unless an approved amendment materially changes the phase scope — in which case Chairman issues a revised full brief. Either way, the Builder first re-confirms the frozen contracts and picks up any incomplete tasks from `Active Workstreams` (state-schema.md Section 8); the Architect decomposes remaining work into waves and the Builder fans out the parallel crew (feature-builders + support crew) per the "Parallel Execution — Builder as Team Lead" protocol, running the all-at-once review (Contrarian + First Principles + Outsider + Tester) after each wave.

### Error Handling

| Error | Cause | Response |
|---|---|---|
| `STATE_NOT_FOUND` | No state.md | "No active project state. Use `/council scope=full worldview=[domain]` to start." |
| `INVALID_AMD_ID` | AMD-ID in approve/reject doesn't exist | "Amendment [AMD-ID] not found in state.md. Check amendment IDs with `/council-reentry`." |
| `AMD_ALREADY_DECIDED` | Amendment already approved or rejected | "Amendment [AMD-ID] already has decision: [approved/rejected]. No action taken." |
| `INVALID_FLAG_ID` | FLAG-C ID in address doesn't exist | "Flag [FLAG-C ID] not found in state.md. Check flag IDs with `/council-reentry`." |
| `UNRESOLVED_CRITICAL_FLAGS` | FLAG-C items still open after processing | "Cannot resume: [N] critical flag(s) still open: [list]. Resolve them before Builder continues." |
| `PLAN_PHASE_MISMATCH` | current_phase in state.md doesn't match plan.md | "Phase mismatch between state.md and plan.md. Manual review required before continuing." |
| `NO_ACTIVE_BRIEFING` | `/council-continue` called without prior `/council-reentry` | "No re-entry briefing generated. Run `/council-reentry` first to review project state before continuing." |

### Context Injected Into Chairman

```
INVOCATION CONTEXT:
  command: /council-continue
  amendments_approved: [list of AMD-IDs | none]
  amendments_rejected: [list of AMD-IDs | none]
  flag_to_address: [FLAG-C ID | none]
  session_date: [YYYY-MM-DD]

FILES AVAILABLE:
  .claude/council/plan.md
  .claude/council/state.md
  .claude/council/amendments.md
  .claude/council/worldview-mapping.md
```

---

## Command Interaction Map

```
NEW PROJECT:
/council scope=full worldview=software
  → Worldview mapping proposal
  → [You approve]
  → Planning council (4 stages)
  → plan.md draft
  → [You give go-signal]
  → state.md initialized
  → Execution begins

MID-PROJECT SESSION:
/council scope=full worldview=software    ← returns to execution
  → Chairman reads state.md
  → Phase brief issued
  → Builder executes
  → [End of session — state.md updated]

RETURNING AFTER ABSENCE:
/council-reentry
  → Briefing generated (<2 min read)
  → [You review and decide]
/council-continue approve=[AMD-001]
  → Amendment incorporated
  → Builder resumes

QUICK TASK:
/council scope=quick worldview=software
  → Chairman + Builder + Contrarian only
  → Single session
  → No state.md
  → Done
```

---

## Implementation Notes (For Claude Code Config)

When implementing these commands as Claude Code custom slash commands:

**File structure:**
```
.claude/
  commands/
    council.md          ← /council command definition
    council-reentry.md  ← /council-reentry command definition
    council-continue.md ← /council-continue command definition
```

**Each command file contains:**
1. The command description (shown in Claude Code autocomplete)
2. The parsing logic (what Chairman must do when invoked)
3. The context injection block (what files to read before responding)

**Command file format for Claude Code:**

```markdown
---
name: council
description: "Invoke the Agentic Crew for planning or execution. Required: scope=[full|quick] worldview=[domain]"
---

[Parsing logic as instructions to Chairman]

[Context injection block]
```

**Argument passing:** Claude Code custom commands accept arguments via `$ARGUMENTS`. Parse `scope=` and `worldview=` using simple string matching on `$ARGUMENTS`. Do not use positional arguments.

**No autonomous invocation:** Council commands are never triggered by the Council itself. Only you invoke them. Chairman can suggest a command in its output (e.g., "Run `/council-reentry` to review") but cannot execute it.
