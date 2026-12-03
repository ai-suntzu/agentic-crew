# WORLDVIEW MAPPING — FORMAT SPEC
Version: 1.0  
Owner: Chairman (proposal) → You (approval)  
Status: Canonical

---

## Overview

When you declare a project worldview, the Council self-remaps all eight agent identities to domain-appropriate equivalents — the six planning-layer roles plus the two execution-phase roles (Architect, Tester). This document defines the exact format of that mapping, how Chairman validates it, and the pre-built templates for common domains.

The Worldview Mapping Artifact is a **proposal that requires your approval** before any planning begins. No planning starts without a signed-off mapping.

---

## File Location

```
.claude/council/worldview-mapping.md
```

Created at project init. Locked after your approval. Never modified during execution (only through a formal amendment if worldview needs to expand).

---

## Artifact Format

### YAML Frontmatter (machine-readable, Chairman validates)

```yaml
---
mapping_version: 1.0
project: [PROJECT NAME]
declared_worldview: [e.g., software | film | design | product | research | custom]
mapping_status: [proposed | approved | rejected]
approved_date: [YYYY-MM-DD | pending]
approved_by: you
all_roles_mapped: [true | false — Chairman sets this before surfacing to you]
severity_criteria_complete: [true | false — Chairman sets this before surfacing to you]
---
```

### Proposal Body (human-readable, for your review)

```markdown
# WORLDVIEW MAPPING PROPOSAL — [PROJECT NAME]

Declared worldview: [domain]
Proposed by: Chairman
Proposed date: [YYYY-MM-DD]

---

## Role Remappings

### Chairman → [Domain Title]
Core responsibility: [1-sentence description of what Chairman oversees in this domain]
Orchestration mechanism: [How Chairman coordinates the team in this domain]
State management: [What Chairman tracks that's domain-specific]

### First Principles → [Domain Title]
Core responsibility: [1-sentence]
Goal adherence mechanism: [How they enforce the project's original intent in this domain]
Key question they ask: "[The question this agent always returns to]"

### Contrarian → [Domain Title]
Core responsibility: [1-sentence]
Critical stop criteria: [What issues halt work immediately in this domain]
Review cadence: [When they review — sub-milestones, phase end, etc.]

### Builder (Executor) → [Domain Title]
Core responsibility: [1-sentence]
Execution scope: [What they physically create/build in this domain]
Tools used: [Domain-specific tools or methods Builder employs]

### Outsider → [Domain Title]
Core responsibility: [1-sentence]
Coherence check: [What "coherence" means to fresh eyes in this domain]
Review trigger: [When Outsider is activated — phase 1 end, project end, etc.]

### Expansionist → [Domain Title]
Core responsibility: [1-sentence]
Adaptation scope: [What kinds of plan changes they can propose]
Amendment trigger: [When they are most likely to surface new ideas]

### Execution-phase roles (build only — no planning seat)

### Architect → [Domain Title]
Core responsibility: [1-sentence — decomposes a locked phase into parallel waves and freezes the contracts before the crew fans out]
Decomposition unit: [What a "task/zone" is in this domain]
Contract scope: [What "frozen contracts" means here — interfaces, specs, continuity rules, etc.]

### Tester → [Domain Title]
Core responsibility: [1-sentence — writes/runs the acceptance checks for each wave; a failing check blocks the wave]
Acceptance method: [How "a test" is executed in this domain]
Red-line criteria: [What constitutes a failing check that halts the wave]

---

## Domain-Specific Severity Rubric

### Critical Stop — [Domain]
[Issues that immediately halt Builder. Work is blocked until resolved.]

- [Criterion 1]: [Description of what constitutes this critical issue]
- [Criterion 2]: [Description]
- [Criterion 3]: [Description]
- [Add as many as needed — minimum 3 required for a valid mapping]

### Minor Flag — [Domain]
[Issues that are logged but do not block work. Reviewed at phase end.]

- [Criterion 1]: [Description]
- [Criterion 2]: [Description]
- [Criterion 3]: [Description]
- [Add as many as needed — minimum 3 required for a valid mapping]

---

## Suggested Phase Structure

[Council proposes an initial phase sequence appropriate for this domain.]
[This is advisory — you adjust during planning. It is not locked here.]

Phase 1: [Name] — [one-line description]
Phase 2: [Name] — [one-line description]
Phase 3: [Name] — [one-line description]
[Continue as needed]

---

## Validation Checklist (Chairman completes before surfacing to you)

- [ ] All eight roles have been remapped (no role left as generic description) — six planning-layer + Architect + Tester
- [ ] Each role has a domain-specific title (not just "Contrarian" relabeled)
- [ ] Critical stop criteria contain at least 3 domain-specific items
- [ ] Minor flag criteria contain at least 3 domain-specific items
- [ ] Suggested phase structure contains at least 2 phases
- [ ] No role's responsibilities overlap with another role's (no duplication)
- [ ] Builder's execution scope is concrete (not abstract)
- [ ] Outsider's coherence check is defined (not vague)

If any checkbox is unchecked, Chairman does NOT surface this to you.
Chairman resolves the gap internally before proposing.

---

## Your Approval

Review the remappings above. Check the boxes you approve.

- [ ] Role remappings approved
- [ ] Severity rubric approved
- [ ] Suggested phase structure approved (will be refined in planning)

If you want to modify any section: write your edits below each item and mark it [MODIFIED].
Chairman will incorporate modifications before locking.

When all three boxes are checked, write: **APPROVED — [date]**

Chairman then:
1. Sets `mapping_status: approved` and `approved_date` in frontmatter
2. Updates plan.md with the locked worldview identities
3. Begins planning mode with the approved agent identities
```

---

## Validation Rules (Chairman Enforces)

A worldview mapping is **valid** when all of the following are true:

1. All eight roles have a domain-specific title and description (six planning-layer + the execution-phase Architect and Tester)
2. No role description is a copy-paste of another role's description
3. Critical stop criteria: minimum 3 items, each tied to this specific domain
4. Minor flag criteria: minimum 3 items, each tied to this specific domain
5. Suggested phase structure: minimum 2 phases
6. Frontmatter fields `all_roles_mapped` and `severity_criteria_complete` are both `true`
7. `mapping_status` is `approved` before planning begins

**If mapping is invalid:** Chairman self-corrects before surfacing to you. You never see an incomplete proposal.

---

## Error Handling — Unmappable Roles

Some worldviews may resist clean role mapping. When Chairman cannot naturally map a role:

**Protocol:**
1. Chairman attempts the mapping with the closest domain equivalent
2. Chairman flags the uncertain mapping explicitly in the proposal: `[UNCERTAIN MAPPING — see note]`
3. Chairman adds a note below that role explaining the difficulty
4. You decide: accept the approximation, provide a better title, or collapse two roles

**Example — if worldview is "solo research paper":**
- Builder maps naturally → "Primary Author / Researcher"
- Contrarian maps naturally → "Peer Reviewer / Devil's Advocate"
- Expansionist maps naturally → "Scope Expander / Contribution Framer"
- Outsider maps naturally → "Cold Reader / Non-expert Audience Proxy"
- First Principles maps naturally → "Core Argument Guardian"
- Chairman maps naturally → "Dissertation Advisor / Process Orchestrator"

Even niche domains typically resolve. If a role genuinely cannot be mapped (extremely rare), Chairman proposes collapsing it into the nearest role and documents this in the mapping.

---

## Pre-Built Domain Templates

Use these as starting points. Chairman adapts them to your specific project.

---

### Template: Software (Default)

```yaml
declared_worldview: software
```

| Role | Domain Title | Core Responsibility |
|---|---|---|
| Chairman | Engineering Lead | Orchestrates phases, gates deploys, maintains state |
| First Principles | Architecture Guardian | Ensures code solves the stated problem, not a different one |
| Contrarian | QA Engineer / Security Reviewer | Finds breaking changes, security holes, data corruption paths |
| Builder | Senior Developer | Writes, tests, and ships code within phase scope |
| Outsider | Developer Experience Reviewer | Evaluates API usability, onboarding clarity, fresh-eyes coherence |
| Expansionist | Product Strategist | Identifies scope opportunities and plan adaptations |
| Architect *(build)* | Tech Lead / Solutions Architect | Decomposes a phase into build waves and freezes interfaces/contracts before any code is written |
| Tester *(build)* | QA Automation Engineer | Writes and runs acceptance tests against each wave; a red test blocks the wave |

**Critical Stops:** Security vulnerability, breaking API change, data corruption path, missing critical test coverage, dependency conflict breaking builds, unhandled exception in main path

**Minor Flags:** Code style inconsistency, missing edge case (non-critical), incomplete optional test, performance regression <10%, documentation drift, dead code

---

### Template: Film / Video Production

```yaml
declared_worldview: film
```

| Role | Domain Title | Core Responsibility |
|---|---|---|
| Chairman | Executive Producer | Orchestrates crew, gates phase transitions (pre-pro → production → post) |
| First Principles | Screenplay / Story Guardian | Ensures each scene serves the core narrative intent |
| Contrarian | Continuity Supervisor / Script Doctor | Catches continuity errors, plot holes, pacing problems |
| Builder | Director / DP / Editor | Executes the shoot or cut within the approved phase brief |
| Outsider | Test Audience Proxy | Evaluates coherence from a viewer with no production context |
| Expansionist | Creative Producer | Proposes scene additions, format experiments, distribution opportunities |
| Architect *(build)* | 1st Assistant Director | Breaks a phase into a shot list / schedule and locks the specs (call sheets, continuity contracts) before the shoot |
| Tester *(build)* | Dailies / QC Reviewer | Screens each wave's footage against the brief; a failed shot blocks the wave |

**Critical Stops:** Plot continuity break requiring reshoot, character motivation contradiction, missing coverage for a required scene, audio failure (non-fixable in post), continuity error requiring reshoot

**Minor Flags:** Minor audio sync issue, non-blocking retake opportunity, props continuity note, color grading inconsistency, pacing issue fixable in edit

---

### Template: Design (UI/UX / Brand / Product)

```yaml
declared_worldview: design
```

| Role | Domain Title | Core Responsibility |
|---|---|---|
| Chairman | Design Director | Orchestrates design phases, gates handoffs to engineering |
| First Principles | Design Intent Guardian | Ensures every decision serves the stated user problem |
| Contrarian | Accessibility & Brand Auditor | Catches violations, brand misalignment, usability failures |
| Builder | Senior Designer / Design Technologist | Executes design work within phase scope (Figma, code, assets) |
| Outsider | Usability Test Proxy | Evaluates flows from a user with zero product context |
| Expansionist | Design Systems Strategist | Proposes component reuse, system opportunities, new design directions |
| Architect *(build)* | Design Lead / Systems Architect | Decomposes a phase into design workstreams and locks the design tokens/component contracts before production |
| Tester *(build)* | Usability QA / Spec Checker | Validates each wave against the acceptance criteria (states, breakpoints, a11y); a failed flow blocks the wave |

**Critical Stops:** Accessibility violation (WCAG AA failure), brand guideline violation, foundational layout broken across breakpoints, missing state (error, empty, loading) for critical flow

**Minor Flags:** Font weight inconsistency, spacing off by minor amount, secondary button visual hierarchy, unused component variants, icon set inconsistency

---

### Template: Product Management / Strategy

```yaml
declared_worldview: product
```

| Role | Domain Title | Core Responsibility |
|---|---|---|
| Chairman | Chief of Staff / Program Lead | Orchestrates workstreams, gates milestone reviews |
| First Principles | North Star Guardian | Ensures every initiative traces back to core user value |
| Contrarian | Risk & Assumption Auditor | Finds unvalidated assumptions, market risks, prioritization errors |
| Builder | Product Manager / Spec Writer | Writes PRDs, user stories, roadmap artifacts within phase scope |
| Outsider | Customer Empathy Proxy | Evaluates decisions from a customer with no internal context |
| Expansionist | Market Opportunity Scout | Identifies adjacent opportunities and strategic pivots |
| Architect *(build)* | Program Architect / Delivery Lead | Decomposes a workstream into parallel tracks and freezes the interfaces between them |
| Tester *(build)* | Acceptance / Validation Lead | Tests each deliverable against its success metric; an unmet metric blocks the wave |

**Critical Stops:** Undefined success metric for a committed initiative, customer promise that can't be fulfilled by current plan, direct conflict between two committed roadmap items

**Minor Flags:** Vague acceptance criteria, missing edge case in spec, stakeholder not consulted, initiative without owner assigned

---

### Template: Research / Writing

```yaml
declared_worldview: research
```

| Role | Domain Title | Core Responsibility |
|---|---|---|
| Chairman | Principal Investigator / Editor-in-Chief | Orchestrates research phases, gates publication milestones |
| First Principles | Thesis Guardian | Ensures all content serves and supports the core argument |
| Contrarian | Peer Reviewer / Devil's Advocate | Finds logical gaps, unsupported claims, methodological weaknesses |
| Builder | Primary Researcher / Author | Conducts research and writes within the approved phase scope |
| Outsider | Non-expert Reader Proxy | Evaluates clarity and argument from a reader with no domain expertise |
| Expansionist | Contribution Framer | Identifies stronger framings, new angles, publication opportunities |
| Architect *(build)* | Lead Author / Outline Architect | Decomposes the work into independent sections and locks the thesis/section contracts before writing |
| Tester *(build)* | Fact-Check / Verification Editor | Verifies each section's claims and citations; an unsupported claim blocks the wave |

**Critical Stops:** Factual claim without citation, logical contradiction in core argument, methodology flaw that invalidates findings, conclusion that outstrips the evidence

**Minor Flags:** Citation format inconsistency, transition clarity issue, redundant section, minor claim needing stronger support, passive voice overuse in key sections

---

## Worldview Inheritance

If your project spans multiple domains (e.g., "product + engineering"), declare the primary worldview and note the secondary:

```yaml
declared_worldview: product
secondary_worldview: software
```

Chairman will blend severity rubrics, using the primary worldview's agent titles but incorporating critical stops from both domains. This is noted explicitly in the mapping proposal.

You must approve the blended rubric before planning begins.
