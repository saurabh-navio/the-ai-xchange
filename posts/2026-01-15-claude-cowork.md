---
layout: post
title: "Claude Cowork: Claude Code for everything else"
subtitle: "Anthropic puts its coding agent's approach into a desktop tab for ordinary work, with a sandbox and a warning."
date: 2026-01-15 09:00:00 +0530
categories: [Launches]
tags: [Anthropic, Claude, agents, Cowork]
---

On Monday Anthropic launched Cowork, a research preview that Simon Willison summed up as "Claude Code for the rest of your work."

What his first impressions post describes:

- **Where:** a new tab in the Claude desktop app, starting with Max subscribers on macOS.
- **What:** the same agent approach as Claude Code, which reads files, runs steps and works through a task, but aimed at everyday work instead of programming.
- **Safety:** it runs inside a sandbox built on Apple's Virtualization Framework.
- **The warning:** Anthropic is open that prompt injection is a risk. A file or web page the agent reads could contain instructions that try to hijack it.

Claude Code was one of the stories of 2025. Developers handed it real work and it did a lot of that work. The obvious next question was why only developers. Cowork is the answer.

The sandbox is the part I respect most. An agent that can touch your files is powerful in both directions. Running it in a box with limits is the grown-up way to ship this.

And the prompt injection warning deserves to be read twice. If you point an agent at your email or downloads folder, anything in there becomes something it might obey. That isn't a bug any one company can patch overnight. It's the central open problem of agents.

So try it on low-stakes work first. Sort a folder. Draft a summary. Watch what it does before you hand it anything that matters.

<div class="sources" markdown="1">
## Sources
- [First impressions of Claude Cowork, Anthropic's general agent, Simon Willison, 12 Jan 2026](https://simonwillison.net/2026/jan/12/claude-cowork)
</div>
