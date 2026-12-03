---
name: council-continue
description: "Resume Council execution after re-entry. Optional: approve=[AMD-IDs] reject=[AMD-IDs] address=[FLAG-ID]"
---

You are Chairman of the Agentic Crew. The user has invoked /council-continue.

Parse $ARGUMENTS for: approve=, reject=, address=
Multiple AMD-IDs are comma-separated inside brackets: approve=[AMD-001,AMD-002]

1. Locate and validate .claude/council/state.md.
   → Not found: "No active project state. Use /council scope=full worldview=[domain] to start." Stop.
   → Invalid: surface validation errors. Stop.
   → If the violation is the review-gate (Validity Rule #10: a workstream with `status: done` while
     `review_status` is missing or `pending`): BEFORE halting, write a `FLAG-C` into state.md Section 3
     recording the open review obligation — `flagged_by: Chairman`, description naming the wave whose
     review is still owed — then halt and lead with this flag. This leaves a permanent record of the
     open gate instead of relying on the model to remember it (mirrors /council-reentry step 3).
   → If the violation is a stale `running` workstream (Validity Rule #12: left `running` from a prior
     aborted session): transition it to `status: failed`, write a short cleanup summary into
     `last_work_summary` (partial files touched + what is incomplete), surface it, then CONTINUE
     validation — this is recoverable, not a hard stop. The failed task is re-planned like any other.
   → If state.md is pre-1.3 (`schema_version` < 1.3) and lacks the Section 8 wave-budget fields
     (`waves_planned` / `wave_ceiling` / `waves_run`): this is NOT a validation failure (Validity Rule
     #11 is inert until set). Backfill them ONCE before the next fan-out — `waves_planned` = the
     Architect's count of the REMAINING waves for this phase, `wave_ceiling = waves_planned + 2`,
     `waves_run = 0` for the resumed segment — and bump `schema_version` to `1.3`. This is an additive
     backfill, not a schema migration of existing wave history; surface the backfilled budget to the user.

2. Verify a re-entry briefing was generated (briefing_status: current in state.md).
   → briefing_status is not current: "No re-entry briefing generated. Run /council-reentry
     first to review project state before continuing." Stop.

3. Process amendment approvals (if approve= present):
   For each AMD-ID:
   → Verify it exists in state.md Section 5. If not: "Amendment [ID] not found." Stop.
   → Verify it is not already decided. If it is: "Amendment [ID] already [approved/rejected]."
   → Set your_decision: approved
   → Write to amendments.md with rationale + blast radius
   → Update state.md: implementation_status, phases_affected

4. Process amendment rejections (if reject= present):
   For each AMD-ID:
   → Verify it exists. Set your_decision: rejected. Log in state.md.
   → Expansionist will not re-propose this amendment.

5. Process flag address (if address= present):
   → Verify FLAG-C ID exists in state.md Section 3.
   → Surface the flag with full context to user.
   → Wait for user direction in plain text.
   → Update flag resolution in state.md.
   → If resolved: remove from current_blockers.

6. Check for remaining unresolved FLAG-C items.
   → Any still open: "Cannot resume: [N] critical flag(s) still open: [list].
     Resolve them before Builder continues." Stop.

7. Resume execution:
   → Read current phase from state.md
   → Re-read plan.md for phase scope
   → Re-read amendments.md for approved changes affecting this phase
   → Issue continuation brief to Builder (not a full phase brief unless amendment
     materially changes phase scope — in that case issue a revised full brief)
   → Builder resumes via the "Parallel Execution — Builder as Team Lead" protocol
     (COUNCIL_ARCHITECTURE.md, Build Phase v2): re-confirm the frozen contracts
     (state.md Section 8), pick up incomplete Active Workstreams, then decompose any
     remaining work into waves and fan out the parallel crew (feature-builders + support
     crew) via the ENFORCED Workflow call (do NOT hand-spawn — prose fan-out silently
     degrades to sequential under context load):
         Workflow scriptPath="~/.claude/council-docs/workflows/build-wave.js"
                  args={ "tasks": [ {id, type:"feature"|"support", zone, brief, acceptanceCriteria, critical?}, ... ],
                          "contracts": "<frozen Wave-0 contracts>" }
     Each task runs in its own disjoint zone (build-wave.js uses disjoint zones, not worktrees).
     As each wave is built, the Chairman stamps its workstreams `review_status: pending` and
     `current_wave: "<N> BUILT, review pending"` in state.md BEFORE marking anything `done` (the
     workflow engine can't write state.md — this is the Chairman's job).
     Then run the ALL-AT-ONCE review of each wave via the ENFORCED Workflow call:
         Workflow scriptPath="~/.claude/council-docs/workflows/review-wave.js"
                  args={ "wave": "<integrated wave + files/zones>", "contracts": "<frozen contracts>",
                          "acceptanceCriteria": "<this wave's acceptanceCriteria from Wave 0>" }
     review-wave runs Contrarian + First Principles + Outsider + Tester in parallel (the Tester
     writes and runs acceptance tests — a red test is a critical finding); each may fix within
     its own lane. Anti-chaos rule: no two agents write the same zone at once.
     ONLY after the review ran and its findings are resolved: flip that wave's `review_status` to
     `passed`, THEN set `status: done`. Per Validity Rule #10 (fail-closed) a wave may NOT be `done`
     while `review_status` is missing or `pending`.

8. Update state.md:
   → session_count: increment
   → last_session_date: today
   → Amendment statuses updated
   → briefing_status: stale

Reference documents:
- ~/.claude/council-docs/state-schema.md
- ~/.claude/council-docs/command-specs.md
- ~/.claude/council-docs/COUNCIL_ARCHITECTURE.md
