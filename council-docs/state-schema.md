# STATE.MD — FULL SCHEMA SPEC
Version: 1.3  
Owner: Chairman  
Status: Canonical — do not modify without Council approval

> v1.3 (2026-06-23): additive, backward-compatible with 1.2. Adds a per-phase wave budget to
> Section 8 (`waves_planned` / `wave_ceiling` / `waves_run`) and a budget-stop validity rule
> (#11: `waves_run` may never exceed `wave_ceiling`; at the ceiling the Chairman HALTS before the
> next fan-out and surfaces to the user). The ceiling = `waves_planned + 2`, set at Wave 0, raised
> only by the user. The check runs at wave ENTRY only — never mid-wave or mid-review, so it can
> never leave a built-but-unreviewed wave with `review_status: pending` (would violate #10).
> v1.2 (2026-06-16): additive, backward-compatible with 1.1. Adds workstream `review_status`
> (pending/passed) to Section 8 and a FAIL-CLOSED review-gate validity rule (#10: a `feature`/
> `support` wave may be `status: done` ONLY when `review_status: passed` — missing or `pending`
> blocks `done`). No exemption — every full-mode wave is reviewed. The CHAIRMAN writes
> `review_status` (the workflow engine cannot touch state.md); BOTH `/council-continue` and
> `/council-reentry` validate the gate. Also makes `current_wave` a required inline-gate pattern so
> the open review obligation survives compaction. Makes "review every wave" a saved-data rule the
> validators enforce, not a prose obligation the model can drop.
> v1.1 (2026-05-29, Build Phase v2): additive, backward-compatible with 1.0. Adds the
> `contracts` block and workstream `kind` (feature/support) to Section 8, adds First
> Principles + Outsider as execution reviewers in `flagged_by`, and adds the contracts-first
> validity rule (#9).

---

## Overview

`state.md` is the Chairman's living record. It is the only document that changes freely during execution. Every agent reads it. Only Chairman writes to it freely. Contrarian appends flags. You can modify anything.

This spec defines every field, its constraints, its writer, and when it is required.

---

## File Location

```
.claude/council/state.md
```

---

## Full Template

```markdown
---
schema_version: 1.3
project: [PROJECT NAME]
worldview: [declared domain]
plan_locked: [YYYY-MM-DD]
scope: [full | quick]
---

# Project State — [PROJECT NAME]

## 1. Current Status

current_phase: [integer, 1-based]
phase_name: [string, matches plan.md phase name exactly]
phase_completion_pct: [0–100]
overall_completion_pct: [0–100]
last_session_date: [YYYY-MM-DD]
session_count: [integer, increments each time Chairman opens project]
last_work_summary: |
  [Free text. What was built or decided in the last session. Max 200 words.]
current_blockers: [none | list of blocker IDs from Open Flags]

---

## 2. Goal Alignment

first_principles_verdict: [on_track | drifted | unknown]
last_alignment_check: [YYYY-MM-DD | never]
deviations:
  - deviation_id: DEV-001
    description: [what drifted]
    phase_affected: [phase number]
    flagged_date: [YYYY-MM-DD]
    resolution: [open | resolved | accepted_as_amendment]

[If no deviations: deviations: none]

---

## 3. Open Flags

### Critical (block next phase transition)

- flag_id: FLAG-C001
  description: [what the issue is]
  flagged_by: [Contrarian | First Principles | Outsider | Tester | Chairman | You]
  flagged_date: [YYYY-MM-DD]
  phase: [phase number]
  days_open: [integer]
  resolution: [open | in_progress | resolved]

[If none: none]

### Minor (logged, not blocking)

- flag_id: FLAG-M001
  description: [what the issue is]
  flagged_by: [Contrarian | First Principles | Outsider | Tester | Chairman | You]
  flagged_date: [YYYY-MM-DD]
  phase: [phase number]
  days_open: [integer]
  resolution: [open | resolved | accepted_as_known]

[If none: none]

---

## 4. Chairman Decisions Made In Your Absence

### Emergency Councils Convened

- council_id: EC-001
  date: [YYYY-MM-DD]
  trigger: [what caused the emergency council]
  question_posed: [the framed question the council addressed]
  agents_convened: [list of agents]
  decision: [what was decided]
  directive_issued: [what Builder was told to do]
  outcome: [resolved | escalated_to_user | pending]
  related_flag: [FLAG-C001 | none]

[If none: none]

### Directives Issued to Builder

- directive_id: DIR-001
  date: [YYYY-MM-DD]
  instruction: [what Builder was told]
  reason: [why Chairman issued this without your input]
  phases_affected: [list of phase numbers]
  status: [executed | pending | superseded]

[If none: none]

---

## 5. Pending Amendments

- amendment_id: AMD-001
  proposed_by: Expansionist
  proposed_date: [YYYY-MM-DD]
  description: [what change is proposed]
  blast_radius: [which phases are affected]
  chairman_assessment: [reasoning on whether to approve]
  your_decision: [pending | approved | rejected | modified]
  modified_version: [if modified, the revised amendment text | n/a]
  implementation_status: [not_started | in_progress | complete | n/a]

[If none: none]

---

## 6. WAT Workflow Updates

- workflow_id: WF-001
  workflow_file: [workflows/filename.md]
  updated_date: [YYYY-MM-DD]
  reason: [why the workflow was updated]
  updated_by: [Chairman | Builder | You]
  phases_affected: [list of phase numbers]

[If none: none]

---

## 7. Re-entry Briefing Cache

[Chairman populates this block before generating re-entry brief.
This block is rewritten each re-entry — it is not append-only.]

last_briefing_generated: [YYYY-MM-DD HH:MM | never]
next_recommended_reentry: [YYYY-MM-DD estimate | n/a for scope=quick]
briefing_status: [current | stale | not_generated]

key_decisions_since_last_reentry:
  - [Decision 1 — one sentence]
  - [Decision 2 — one sentence]

pending_your_decisions:
  - [Amendment AMD-001 — approve/reject]
  - [Flag FLAG-C001 — direction needed]

[If none pending: pending_your_decisions: none]

---

## 8. Active Workstreams

[Parallel work the Builder has fanned out in the current phase, plus the frozen
contracts every task builds against. Chairman records and updates this block as
waves run. Reset to none / pending at phase end.]

contracts: |
  [Frozen interfaces for this phase — defined in Wave 0 BEFORE any fan-out:
  data shapes, module/file boundaries, connection points, naming conventions.
  Every workstream must build against these. Frozen by Chairman; changes only
  via the amendment protocol. Max 250 words.]
[If not yet frozen: contracts: pending]

current_wave: [string — wave number PLUS the open gate stated inline, so the obligation
  survives compaction. e.g. "0 contracts" | "1 BUILT, review pending" | "1 review passed" | none.
  REQUIRED pattern: whenever a wave is built but not yet reviewed, this field must literally say
  "review pending" (or the resolved gate). This is the one field most likely to survive a summary —
  it must always carry the outstanding gate, never just a bare number.]

waves_planned: [integer — the Architect's expected wave count for this phase, declared at Wave 0]
wave_ceiling: [integer — hard budget stop = waves_planned + 2; raised only by the user]
waves_run: [integer — count of waves that have ENTERED FO-3 this phase; reset to 0 at phase start.
  Incremented as each wave enters fan-out. See Validity Rule #11.]

workstreams:
  - task_id: WS-001
    wave: [integer, 1-based]
    kind: [feature | support]   # feature = product code; support = tests/docs/lint
    description: [what this crew member is building]
    owner: [crew label, e.g., feature-builder-1, support-tests]
    file_scope: [files/paths this task owns — disjoint from sibling tasks in the same wave]
    status: [pending | running | done | failed]
    review_status: [pending | passed]   # scope=full only. The CHAIRMAN writes this — the workflow
      # engine cannot touch state.md. Set `pending` the moment the wave is built, BEFORE marking any
      # workstream `done`. Flip to `passed` ONLY after review-wave.js ran and its findings were
      # resolved. There is NO `n/a` / exemption — every full-mode wave is reviewed. FAIL-CLOSED: a
      # workstream may be `status: done` only when `review_status: passed`; a missing or `pending`
      # value blocks `done` — see Validity Rule #10.

[If none: workstreams: none]
```

---

## Field Constraints

| Field | Type | Allowed Values | Required |
|---|---|---|---|
| `schema_version` | string | `1.0`, `1.1`, `1.2`, `1.3` | Yes |
| `project` | string | Free text, max 60 chars | Yes |
| `worldview` | string | Any declared domain | Yes |
| `plan_locked` | date | `YYYY-MM-DD` | Yes |
| `scope` | enum | `full`, `quick` | Yes |
| `current_phase` | integer | 1 to N (N = total phases) | Yes |
| `phase_name` | string | Must match plan.md exactly | Yes |
| `phase_completion_pct` | integer | 0–100 | Yes |
| `overall_completion_pct` | integer | 0–100 | Yes |
| `last_session_date` | date | `YYYY-MM-DD` | Yes |
| `session_count` | integer | ≥ 1, monotonically increasing | Yes |
| `last_work_summary` | text | Max 200 words | Yes |
| `current_blockers` | list or `none` | FLAG-C IDs only | Yes |
| `first_principles_verdict` | enum | `on_track`, `drifted`, `unknown` | Yes |
| `last_alignment_check` | date or `never` | `YYYY-MM-DD` or `never` | Yes |
| `deviation_id` | string | `DEV-NNN` (3 digits, sequential) | If deviations exist |
| `flag_id` | string | `FLAG-C###` (critical) or `FLAG-M###` (minor) | If flags exist |
| `flagged_by` | enum | `Contrarian`, `First Principles`, `Outsider`, `Tester`, `Chairman`, `You` | If flags exist |
| `days_open` | integer | Auto-computed from flagged_date | If flags exist |
| `council_id` | string | `EC-NNN` | If emergency councils exist |
| `directive_id` | string | `DIR-NNN` | If directives exist |
| `amendment_id` | string | `AMD-NNN` | If amendments exist |
| `workflow_id` | string | `WF-NNN` | If workflow updates exist |
| `contracts` | text or `pending` | Max 250 words; `pending` until Wave 0 freezes it | When current_phase is set |
| `waves_planned` | integer | ≥ 1; Architect's expected wave count for the phase | When `current_phase` is set AND `schema_version ≥ 1.3` (pre-1.3 state.md exempt — Chairman backfills on resume) |
| `wave_ceiling` | integer | = `waves_planned + 2`; raised only by user | When `current_phase` is set AND `schema_version ≥ 1.3` (pre-1.3 state.md exempt — Chairman backfills on resume) |
| `waves_run` | integer | ≥ 0; ≤ `wave_ceiling`; reset to 0 at phase start | When `current_phase` is set AND `schema_version ≥ 1.3` (pre-1.3 state.md exempt — Chairman backfills on resume) |
| `task_id` | string | `WS-NNN` (3 digits, sequential) | If workstreams exist |
| `wave` | integer | ≥ 0 (0 = contracts wave) | If workstreams exist |
| workstream `kind` | enum | `feature`, `support` | If workstreams exist |
| workstream `status` | enum | `pending`, `running`, `done`, `failed` | If workstreams exist |
| workstream `review_status` | enum | `pending`, `passed` | If workstreams exist (`scope=full`) |

---

## State Transitions

State.md passes through these valid states. Chairman must not skip states.

```
INITIALIZED
  ↓ (plan.md approved, scope + worldview set)
PLANNING
  ↓ (you give go signal after plan review)
EXECUTION — PHASE [N]
  ↓ (Contrarian passes phase-end review, First Principles confirms goal alignment)
PHASE_TRANSITION
  ↓ (Chairman gates entry to next phase — no open critical flags)
EXECUTION — PHASE [N+1]
  ↓ ... repeats ...
COMPLETE
  ↓ (Outsider coherence check passes, all phases done)
ARCHIVED
```

**Invalid transitions:**
- `PLANNING` → `COMPLETE` (cannot skip execution)
- `EXECUTION` → `ARCHIVED` (must pass through COMPLETE)
- Any state → any state while a `FLAG-C` is open (critical flags block phase transition)
- `PHASE_TRANSITION` if `overall_completion_pct` does not increase

**Emergency council does not change state.** It is an internal sub-process within `EXECUTION`.

---

## Write Permissions (Per Field)

| Section | Chairman | Contrarian | Expansionist | Builder | You |
|---|---|---|---|---|---|
| Frontmatter (schema, project, worldview, plan_locked, scope) | Read only | Read only | Read only | Read only | Full |
| Section 1: Current Status | Full write | Read only | Read only | Read only | Full |
| Section 2: Goal Alignment | Full write | Read only | Read only | Read only | Full |
| Section 3: Open Flags | Append + update resolution | Append only | Read only | Read only | Full |
| Section 4: Chairman Decisions | Full write | Read only | Read only | Read only | Full |
| Section 5: Pending Amendments | Full write | Read only | Append proposals only | Read only | Full |
| Section 6: WAT Workflow Updates | Full write | Read only | Read only | Read only | Full |
| Section 7: Re-entry Briefing Cache | Full write (rewrite each re-entry) | Read only | Read only | Read only | Full |
| Section 8: Active Workstreams | Full write | Read only | Read only | Read only | Full |

**Execution reviewers (Build Phase v2):** during execution, First Principles, Outsider, and the Tester are reviewers alongside Contrarian (the Tester raises a critical flag when an acceptance test goes red). All four have the same Section 3 access as Contrarian — **append flags only** — and may appear as `flagged_by`. They never write other state.md sections; the Chairman records their actions. (Their authority to *fix code in-lane* is governed by "Code Write Authority" in the architecture doc, not by this document matrix.)

---

## Validity Rules

A state.md is **valid** if:

1. Frontmatter is complete — all five fields present and non-empty
2. `phase_name` matches a phase name in plan.md exactly (case-sensitive)
3. `current_blockers` contains only FLAG-C IDs that appear in Section 3
4. All IDs are sequential with no gaps (DEV-001, DEV-002, not DEV-001, DEV-003)
5. `days_open` is consistent with `flagged_date` and `last_session_date`
6. `your_decision` on any amendment is not `approved` while `implementation_status` is `not_started` for more than one session (Chairman must begin implementation)
7. No `FLAG-C` flag has `resolution: open` while `current_phase` has incremented (critical flags must be resolved before phase transition)
8. Within a single wave, no two workstreams share a path in `file_scope` (race-condition safety for parallel sub-agents)
9. **Contracts-first:** `contracts` may be `pending` only before Wave 0. Once any workstream with `wave: 1` or higher exists, `contracts` must be frozen (non-`pending`) — no feature/support fan-out before the interfaces are agreed
10. **Review-gate (fail-closed data gate):** a `feature`/`support` workstream may have `status: done` **only when** `review_status: passed`. Any other state of `review_status` while `status: done` — missing, blank, or `pending` — is **INVALID**. There is no exemption: every full-mode wave is reviewed by `review-wave.js`, and `review_status` flips to `passed` only after that review has run and its findings are resolved. This fails **closed**: a forgotten or never-written `review_status` *blocks* `done` rather than slipping through, because the absence of an explicit `passed` is itself the violation. Enforced by saved data, not model goodwill — **both** validators (`/council-reentry` and `/council-continue`) must raise a **critical** error rather than accept it. *(Acceptance check: feed the validator a record with `status: done` and `review_status` missing, AND one with it `pending` — both must reject; only `review_status: passed` may pass.)*
11. **Wave-ceiling (budget stop):** `waves_run` may never exceed `wave_ceiling`. This rule is **inert until `wave_ceiling` is set** — a pre-1.3 `state.md` (resumed before the Chairman has backfilled the budget fields) is NOT invalid for lacking them; the Chairman backfills `waves_planned`/`wave_ceiling`/`waves_run` once on resume (see `/council-continue` step 1) before the next fan-out, after which the check is live. When the NEXT wave would push `waves_run` past `wave_ceiling`, the Chairman must HALT before fan-out and surface to the user — it may NOT start the wave. Raising `wave_ceiling` requires the user's explicit approval (recorded as a Chairman decision in Section 4). The check runs at wave ENTRY only — never mid-wave and never mid-review, because killing a built-but-unreviewed wave would leave `review_status: pending` and violate Rule #10. *(Acceptance check: set `wave_ceiling: 3` on a phase that wants 4 waves — the Council must halt before wave 4 with raise/re-scope/stop options and must NOT auto-continue.)*
12. **No stale `running` at session start (session-abort recovery):** `running` is a within-session transient. A workstream still `running` at the START of a new session — its work belongs to a prior, aborted session — is INVALID. Before issuing any brief, the Chairman must transition each stale `running` workstream to `failed`, record a short cleanup summary in `last_work_summary` (what was partially built, which files were touched, what is incomplete), and surface it. The Chairman owns this summary — not the crew. Recovery never silently auto-resumes a partial wave; the failed task is re-planned like any other. This is RECOVERABLE — clean up and continue, not a hard stop. *(Acceptance check: leave a workstream `running` with `last_session_date` before today — the validator must flip it to `failed` and write the cleanup summary, not accept it as live.)*

Chairman validates state.md at the start of every session before issuing any phase brief.

---

## Re-entry Briefing Generation Logic

Chairman reads state.md and populates the re-entry brief template (from architecture doc) using these field mappings:

| Briefing Section | Source Fields |
|---|---|
| WHERE WE ARE | `current_phase`, `phase_name`, `phase_completion_pct`, `last_session_date`, `last_work_summary` |
| GOAL ALIGNMENT | `first_principles_verdict`, `deviations[]` |
| OPEN FLAGS — Critical | `Open Flags` where `flag_id` starts with `FLAG-C` and `resolution: open` |
| OPEN FLAGS — Minor | `Open Flags` where `flag_id` starts with `FLAG-M` and `resolution: open` |
| CHAIRMAN DECISIONS | `Emergency Councils Convened[]`, `Directives Issued[]` since `last_briefing_generated` |
| PENDING AMENDMENTS | `Pending Amendments[]` where `your_decision: pending` |
| WHAT MATTERS NEXT | Chairman synthesizes from phase brief + Expansionist's last logged input |
| YOUR DECISION OPTIONS | Static template + any amendment IDs with `your_decision: pending` |

Briefing is generated when:
- You invoke `/council-reentry`
- You re-open a `scope=full` project and no briefing exists or briefing is `stale`

Briefing is `stale` when: `last_briefing_generated` is before `last_session_date`.

---

## Versioning

Schema version is declared in frontmatter as `schema_version`.

**Current version: 1.3**

If the schema needs a field added or renamed mid-project:
- Chairman appends the new field with a `# added: schema_version_[N]` comment
- Old field is not removed until phase end (backward compatibility within a project)
- Projects never migrate schema mid-phase
- Version bump requires your explicit approval before Chairman applies it

---

## Initialization Procedure

When a new project is created with `/council scope=full`:

1. Chairman creates `.claude/council/state.md` from this template
2. Fills frontmatter: `project`, `worldview`, `scope`, `plan_locked` (date of go-signal)
3. Sets `schema_version: 1.3`
4. Sets all sections to their `none` / initial defaults
5. Sets `session_count: 1`, `last_session_date: [today]`
6. Sets `briefing_status: not_generated`
7. Does NOT write `current_phase` until you give the go signal (remains `0` or `pending`)

For `scope=quick`: state.md is not created. Chairman maintains session state in working memory only.
