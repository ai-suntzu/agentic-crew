# Credits

Checked on 2026-12-02 against the project pages and the GitHub API. Dates are repository creation dates. "Inspired by" means ideas only. No code or text was taken from the projects in the first section, and none of them endorses this repo.

## Inspiration

**karpathy/llm-council** by Andrej Karpathy. <https://github.com/karpathy/llm-council>
- Created 2025-11-22. A local web app that sends one query to several LLMs through OpenRouter, asks each to rank the others' anonymised answers, then has a chairman model write the final answer.
- Licence: none stated; GitHub reports no licence. All rights are reserved by default, so no code is reused here.
- Support status, in its README: "I'm not going to support it in any way, it's provided here as is for other people's inspiration and I don't intend to improve it."
- What this repo takes from it: the chairman role and the anonymous cross-review stage, as ideas. This repo uses Claude Code subagents, not OpenRouter.

## Ideas adapted from other projects

These are named in `council-docs/COUNCIL_ARCHITECTURE.md`. The council re-describes the ideas in its own words and does not bundle their code.

- **GSD Core** (`open-gsd/gsd-core`, MIT, created 2026-05-22). <https://github.com/open-gsd/gsd-core>. Source of the context-budget rule, the goal-backward check, and the crew guardrails.
- **Superpowers** by Jesse Vincent (`obra/superpowers`, MIT, created 2025-10-09). <https://github.com/obra/superpowers>. The optional `/brainstorming` front door is adapted from its brainstorming skill. That skill is not included here.
- **ruflo** (`ruvnet/ruflo`, MIT). <https://github.com/ruvnet/ruflo>. Compared against once in the changelog. Nothing was taken from it.

## Optional tools the council mentions

None are bundled or required. Install them separately and follow their own licences.

- **gstack** by Garry Tan. <https://github.com/garrytan/gstack>. MIT. A set of Claude Code skills for review, QA and shipping. Created 2026-03-11.
- **spec-kit** (`github/spec-kit`, MIT). <https://github.com/github/spec-kit>. Used by `source=speckit` in `/council`. Untested here.
- **Context7** (`upstash/context7`, MIT). <https://github.com/upstash/context7>. Library docs lookup.
- **Tavily MCP** (`tavily-ai/tavily-mcp`, MIT). <https://github.com/tavily-ai/tavily-mcp>. Web search.
- **Sequential Thinking MCP server**, part of <https://github.com/modelcontextprotocol/servers> (reference servers). Check that repo for the licence of that folder.

## Platform

- **Claude Code** by Anthropic. Docs used for install locations: [skills](https://code.claude.com/docs/en/skills), [sub-agents](https://code.claude.com/docs/en/sub-agents), [workflows](https://code.claude.com/docs/en/workflows).

## Quotations

- Sun Tzu, *The Art of War*, translated by Lionel Giles (1910). Two short quotes in the README, checked word for word against the text at <https://classics.mit.edu/Tzu/artwar.html>, chapter I and chapter III.

## Related public work (for context, not dependencies)

- Du et al., "Improving Factuality and Reasoning in Language Models through Multiagent Debate", 2023. <https://arxiv.org/abs/2305.14325>. Several model instances debate over rounds to reach one answer.
- Wang et al., "Mixture-of-Agents Enhances Large Language Model Capabilities", 2024. <https://arxiv.org/abs/2406.04692>. Layers of agents that each read the previous layer's outputs.
- `dtsong/agentic-council` (Apache-2.0, 2026-05-05). Another Claude Code plugin with a similar name; it convenes 20 specialists. Unrelated to this repo.
- `Dmartinez-96/agentic-council` (MIT, 2026-07-14). A wrapper for cross-family red-teaming of a lead agent's work. Unrelated to this repo.
- `hex/claude-council` (MIT, 2025-12-17). A Claude Code plugin that asks several AI coding agents the same question and shows the answers side by side.
