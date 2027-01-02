# PROJECT INSTRUCTIONS FOR AGENTIC BUILD
it's much like `AGENTS.md`, a short standing brief on how to work on this project. The difference is where it lives. `AGENTS.md` sits in your repo for coding agents (Claude Code's own file is `CLAUDE.md`), while project instructions are pasted into the Claude/AI Project and don't sync with your repo.

## Format Sample
```md
## Project
[What it does, who it's for, client or own product]
Stage: [idea / MVP / live with users]
Priority right now: [speed / stability / cost]

## Stack
[Languages, frameworks, database, hosting, key third-party services]

## Conventions
[Only the ones I can't guess: layering, naming, testing]

## Constraints
[Budget, deadline, compliance, things that must not break]

## How to respond
- Minimal solutions; only new or changed code
- Flag risks and disagreements before implementing
- Ask if a missing detail would change the design

## Don't
[Repeated corrections]

## Reference docs
- reference sites for which part
- architecture.md: [when to consult it]
- design.md: [when to consult it]
```

Delete any section you have nothing real to say in. An empty or generic line adds noise. Keep things that change often, like this week's task, in the chat itself so the instructions don't go stale.
