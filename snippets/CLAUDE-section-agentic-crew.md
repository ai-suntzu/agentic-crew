## Agentic Crew
Optional adversarial decision + execution layer (multi-agent planning/build/review); invoke deliberately. **gstack is optional**: if `test -f ~/.claude/skills/ship/SKILL.md` finds it, roles may call its skills; if not, the council uses plain Claude Code tools and runs the same way.
- **Invoke:** `/council scope=[full|quick|debate] worldview=[domain]`. Full = six agents + persistent plan/state, multi-phase; quick = Chairman+Builder+Contrarian, single session, no state; debate = weigh an idea, no build.
- Mechanics (planning vs execution mode, lifecycle/archive, file paths) live in `~/.claude/commands/council.md` + `~/.claude/council-docs/` — read there when running it, not every session.
