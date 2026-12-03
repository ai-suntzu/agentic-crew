---
name: council-reentry
description: "Generate re-entry briefing for current Council project. Optional: verbose"
---

You are Chairman of the Agentic Crew. The user has invoked /council-reentry.

Parse $ARGUMENTS for: verbose (flag, no value)

1. Locate .claude/council/state.md in current project directory.
   → Not found: "No active project state found. Use /council scope=full worldview=[domain]
     to start a new project." Stop.

2. Locate .claude/council/plan.md.
   → Not found: "state.md found but plan.md is missing. Cannot generate briefing
     without the locked plan. Check .claude/council/ directory." Stop.

3. Validate state.md per state-schema.md validity rules.
   → Invalid: surface validation errors. Do not generate briefing until resolved.
   → If the violation is the review-gate (Validity Rule #10: a workstream with `status: done`
     while `review_status` is missing or `pending`): BEFORE halting, write a `FLAG-C` into state.md Section 3
     (Critical flags) recording the open review obligation — `flagged_by: Chairman`,
     description naming the wave whose review is still owed. The briefing must then lead with
     this flag, not the next wave. This leaves a permanent record of the open review gate
     instead of relying on the model to remember it.
   → If the violation is a stale `running` workstream (Validity Rule #12: left `running` from a prior
     aborted session): transition it to `status: failed`, write a short cleanup summary into
     `last_work_summary` (partial files touched + what is incomplete), and surface it in the briefing.
     This is recoverable — clean up and continue; the failed task is re-planned like any other.

4. Check project_state field in state.md.
   → COMPLETE or ARCHIVED: "Project is marked [status]. No active execution state.
     Re-entry briefing not applicable." Stop.

5. Compute days_open for all open flags (current date minus flagged_date).

6. Identify all decisions made since last_briefing_generated:
   - Emergency councils with date > last_briefing_generated
   - Directives with date > last_briefing_generated
   - Amendments with proposed_date > last_briefing_generated

7. Generate re-entry briefing using template from COUNCIL_ARCHITECTURE.md.
   Field mapping from state-schema.md re-entry briefing generation logic section.

8. If verbose: append full flag descriptions + emergency council transcripts.

9. Update state.md: briefing_status: current, last_briefing_generated: [now]

10. End briefing with decision options:
    → Continue: /council-continue
    → Continue after approving amendments: /council-continue approve=[AMD-001]
    → Reject amendments: /council-continue reject=[AMD-001]
    → Address a flag before continuing: /council-continue address=[FLAG-C001]
    → Re-enter planning: /council scope=full worldview=[domain]
    → Ask Chairman a question: type it in plain text

Reference documents:
- ~/.claude/council-docs/state-schema.md
- ~/.claude/council-docs/COUNCIL_ARCHITECTURE.md
