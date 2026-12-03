<p align="center"><img src="assets/social-preview.png" alt="Agentic Crew: the LLM Council, now with hands, tools and work zones, to turn any idea into reality" width="100%"></p>

# Agentic Crew

**The LLM Council, now with hands, tools and work zones, to turn any idea into reality.**

A council of agents only talks. The crew takes that idea and gives it hands (agents that build), tools (Claude Code's own), and work zones (each builder owns its own files). Tell it what you are building and it puts on the roles that job needs, plans with an adversarial panel, builds in parallel waves, and has a different agent check every wave before it counts as done. It runs inside Claude Code.

It is for people who run Claude Code on work too big for one chat and want planning, build and review as separate steps with written state, not one long prompt.

Inspired by Andrej Karpathy's [llm-council](https://github.com/karpathy/llm-council): a chairman and anonymous cross-review. No code is shared (see [How does it relate to Karpathy's llm-council?](#how-does-it-relate-to-karpathys-llm-council)).

> Status: experimental. Not benchmarked. Parts of the install steps below are untested (marked).

## What is the Agentic Crew?

A set of Claude Code slash commands, agent role files and workflow scripts. You run `/council`, and the main session acts as Chairman while specialist agents research, argue, build and review. Plans and progress are saved as files in your project, so work survives a break.

## From council to crew

This project began as a council: a panel of agents that argue a plan until it holds up. It grew into a crew: the same agents, now with roles that can build as well as argue, so a job can run from first question to checked result. How well that works on real jobs has not been measured.

- **Roles change with the job.** You declare a `worldview` (software, film, design, research, or your own). The crew proposes a role for each agent in that domain, and the spec says nothing starts until you approve the mapping. The mapping format is written down in `council-docs/worldview-mapping-spec.md`, but the role remap has not been run in a live session, so treat it as a design, not a proven result.
- **Deliberation is one mode.** `scope=debate` is the original council: five advisors weigh an idea and nothing is built. `scope=quick` is a small crew for a small task. `scope=full` is the whole crew: plan, build in waves, review each wave.
- **The commands keep the old name.** The slash command is still `/council`, and the folders are still `council-docs/` and `.claude/council/`. Renaming them would break the files that point at each other.

## How is it different from a single agent?

A single agent plans, builds and grades its own work in one context. The council splits those jobs. The plan is locked before building. Builders do not review their own work. Reviewers read the real output and a tester runs tests. The state is on disk, not in chat memory.

## Why Sun Tzu?

The aim of this repo is to run AI agents with strategy, not just speed. Sun Tzu's *The Art of War* is a good lens because most of it is about what you do before the fight.

> "Thus do many calculations lead to victory, and few calculations to defeat: how much more no calculation at all!"
> Sun Tzu, *The Art of War*, ch. I, "Laying Plans" (Lionel Giles translation, 1910)

> "If you know the enemy and know yourself, you need not fear the result of a hundred battles."
> Sun Tzu, *The Art of War*, ch. III, "Attack by Stratagem" (Lionel Giles translation, 1910)

The mapping is a lens, not a claim that Sun Tzu wrote about software.

| Sun Tzu's point | Council part |
|---|---|
| Calculate before you act | Planning mode; the plan is locked before any build |
| Know yourself | Executor: what can we really ship? |
| Know the enemy | Contrarian: what breaks this? Outsider: what would a stranger see? |
| Avoid fights you can prevent | Frozen contracts and separate work zones stop agents colliding (loose fit) |

## How does it work?

In short: you describe a goal. The council agrees a plan with you, splits the work into small separate pieces, builds them in parallel, and has other agents check each piece before moving on.

A few terms: a **wave** is a batch of pieces built at the same time. A **zone** is the set of files one builder owns, so two builders never edit the same file. A **lane** is the one kind of fix a reviewer may make itself. **Contracts** are the agreed shapes and names that let separate pieces fit together.

**Roles.** Chairman (the main session) runs the process and writes the state files. Builder (also the main session) leads the build. Seven agent files define the rest:

| Role | Job |
|---|---|
| Contrarian | Finds pitfalls and defects; checks work against what is actually there |
| First Principles | Finds the real problem; checks the work meets the core need and the contracts |
| Expansionist | Looks for upside; advises only, has no edit tools |
| Outsider | Fresh-eyes view; finds integration gaps |
| Executor | Checks feasibility and the fastest known path (research only) |
| Architect | Splits a phase into waves of separate work zones and freezes the contracts |
| Tester | Writes acceptance tests, runs them, reports red or green |

**Planning** (`scope=full`): agree a worldview mapping, then five stages: reframe the question, research in parallel (five advisors, then gap-filling agents), independent positions, anonymous cross-review, Chairman verdict. You approve the plan, and it is locked.

**Building**: for each phase, the Architect plans waves and the contracts are frozen first. Builders run in parallel, each in its own zone. Then Contrarian, First Principles, Outsider and Tester review the wave at once, and each may fix defects in its own lane. Two failed fix loops trigger an emergency council, then escalate to you.

```
you -> /council -> worldview mapping (you approve)
      -> reframe -> research -> positions -> cross-review -> verdict
      -> plan locked (you approve)
      -> per phase: Wave 0 contracts -> build wave -> review wave -> next wave
      -> phase end checks -> next phase
```

**Scopes**

| Scope | What runs |
|---|---|
| `full` | All roles, saved state, multi-phase |
| `quick` | Chairman, Builder, Contrarian. One session, no state, no review wave |
| `debate` | Five advisors weigh an idea. No build. Saves a debate record |

**State files** live in `.claude/council/`: `plan.md` (locked plan), `state.md` (progress, flags, decisions), `amendments.md`, `research.md`, `worldview-mapping.md`. Old runs are archived. Debates go in `debates/`. Schemas are in `council-docs/`.

**Maker and checker.** The agent that builds is never the one that signs off. A wave cannot be marked done while its review is missing or pending. A builder's summary counts as a claim, not proof: a file that exists but holds a stub is failed. Checkers are separate agents with their own context. They are not guaranteed to be a different model; the Architect runs on Opus and the other role files on Sonnet.

Details: `council-docs/COUNCIL_ARCHITECTURE.md`.

## Install and use

You need Claude Code. The workflow scripts use Claude Code's dynamic workflows, which its docs say are on paid plans, and on Pro you switch them on in `/config` ([workflows docs](https://code.claude.com/docs/en/workflows)).

The command files point at `~/.claude/council-docs/...`, so the docs folder must sit there.

```bash
mkdir -p ~/.claude/agents ~/.claude/commands ~/.claude/council-docs
cp agents/*.md ~/.claude/agents/
cp commands/council.md commands/council-continue.md commands/council-reentry.md ~/.claude/commands/
cp -r council-docs/. ~/.claude/council-docs/
```

On Windows PowerShell, use `Copy-Item` for the same copies. `snippets/CLAUDE-section-agentic-crew.md` is a short block to paste into your own `CLAUDE.md`. It is not a command, so do not copy it into `commands/`.

What the Claude Code docs confirm:
- Agent files go in `~/.claude/agents/` (all projects) or `.claude/agents/` (one project) ([sub-agents](https://code.claude.com/docs/en/sub-agents)).
- Files in `.claude/commands/` still work as slash commands; skills are the newer format ([skills](https://code.claude.com/docs/en/skills)).
- Not listed in those docs: the personal folder `~/.claude/commands/`. If `/council` does not appear, put the three command files in your project's `.claude/commands/` instead.

Try it in a project, in order:

```
/council scope=debate worldview=software
```

Give it a question to debate. Success looks like a short table of positions and a verdict in chat, plus a file in `.claude/council/debates/`. Then try `/council scope=quick worldview=software` on a small task, and `scope=full` for real work. `/council-reentry` gives a briefing when you return to a project, and `/council-continue` resumes it.

What was tested: the copy steps above, in a clean scratch home folder (all 17 files landed and the paths the commands cite exist), and a syntax check of the three workflow scripts. What was not tested: a live `/council` run in Claude Code, including the worldview remap, the debate output and the workflow runner. Treat those as untested.

The workflow scripts pin their own models: research on Sonnet, gap analysis on Opus, builders on Sonnet (Opus for tasks marked critical, Haiku for tests and docs), and reviewers on Opus (tester on Sonnet). To change the reviewers, pass `reviewModel` in the script args, for example `{ "reviewModel": "sonnet" }`.

## Does it work without gstack?

Yes. gstack is an optional, separate project ([garrytan/gstack](https://github.com/garrytan/gstack), MIT licence). If it is installed, some roles call its skills. If not, nothing to do: the crew falls back to plain Claude Code tools; results may differ.

This repo ships none of the skills its files name. Besides gstack's skills, the files mention `/brainstorming` (adapted from the [Superpowers](https://github.com/obra/superpowers) project), the `sequential-thinking` MCP server ([modelcontextprotocol/servers](https://github.com/modelcontextprotocol/servers)), a roadmap skill, and spec-kit ([github/spec-kit](https://github.com/github/spec-kit)) for `source=speckit`. All are optional. Skip any you do not have. gstack's current README lists the ship skill as `/gstack-ship` and says `/investigate` and `/cso` were removed, so some skill names in the role files may be out of date.

## How does it relate to Karpathy's llm-council?

It was inspired by [karpathy/llm-council](https://github.com/karpathy/llm-council): several models answer, review each other's answers anonymously, and a chairman writes the final answer. This project keeps the chairman and the anonymous cross-review idea. It differs in what it does: it runs Claude Code subagents, adds research, a locked plan and build waves, and can change code. It shares no code with that project and is not affiliated with or endorsed by its author. See [CREDITS.md](CREDITS.md).

## What does it cost in tokens?

Not measured. A full run starts several agents in parallel at each step, so expect far more usage than one chat. `quick` is the cheapest. Claude Code's workflow runner limits parallel agents (16 by default, per the workflows docs).

## Limitations

- Experimental. Not benchmarked. No claims about speed, quality or adoption.
- Uses many tokens.
- Needs Claude Code. Written for its commands, agents and workflow runner, and may break when they change.
- Review quality depends on the model and your prompts. A passed review is not a guarantee.
- Some docs mention a "WAT" (Workflows, Agents, Tools) layer the council sits on top of. It is not included and not needed to try the commands.

## Built with AI assistance

This repo was written and edited with help from Claude. A human chose what to publish.

## Contributing

Issues and small pull requests are welcome. Keep changes to the role files and docs plain and testable. Say how you tried it.

## Credits and licence

See [CREDITS.md](CREDITS.md). Released under the [MIT licence](LICENSE), copyright AI Suntzu.
