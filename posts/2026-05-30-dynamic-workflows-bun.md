---
layout: post
title: "Hundreds of agents, one codebase: the Bun port"
subtitle: "Claude Code's dynamic workflows and a rewrite of about 750,000 lines."
date: 2026-05-30 09:00:00 +0530
categories: [Launches]
tags: [anthropic, claude-code, agents, coding]
---

Alongside Opus 4.8, Anthropic introduced dynamic workflows in Claude Code.

What Anthropic says:

- **What it does:** Claude plans a large job, then runs it across tens to hundreds of subagents working in parallel, checking and combining their work.
- **The example:** Jarred Sumner used it to port Bun, the JavaScript runtime, from the Zig language to Rust. About 750,000 lines of code. 99.8% of the existing tests passed. It took 11 days from first commit to merge.
- **An honest note:** the Rust version was not yet running in production at the time of the post.
- **Who gets it:** generally available on Pro, Max, Team and Enterprise plans.

Rewriting a large codebase in a different language is one of the most feared jobs in software. It's long, boring, risky, and nobody gets praised for it. Teams put it off for years.

What makes this example convincing is the tests. The existing test suite is the referee. If 99.8% of tests pass, the new code behaves almost exactly like the old code. Without good tests, a port like this would be impossible to trust, by humans or agents.

That's my lesson for anyone building with agents: write tests first. Tests are how you supervise work you didn't do yourself. They turn "I hope this is right" into "I can check this is right."

The "not yet in production" line deserves credit too. Passing tests is not the same as surviving real users. I'm glad the post says so.

<div class="sources" markdown="1">
## Sources
- [Introducing dynamic workflows in Claude Code, Anthropic, 28 May 2026](https://claude.com/blog/introducing-dynamic-workflows-in-claude-code)
- [Introducing Claude Opus 4.8, Anthropic, 28 May 2026](https://www.anthropic.com/news/claude-opus-4-8)
</div>
