---
layout: post
title: "Claude Sonnet 4.5 kept working for 30 hours"
subtitle: "Anthropic calls it the best coding model in the world. The bigger story is how long agents can now stay on task."
date: 2025-09-30 09:00:00 +0530
categories: [Launches]
tags: [Anthropic, Claude, coding, agents]
featured: true
---

Anthropic released **Claude Sonnet 4.5**. From Anthropic:

- Anthropic calls it "the best coding model in the world." It scores **77.2%** on **SWE-bench Verified** in its reported setup.
- On **OSWorld**, a test of using a computer like a person does, it scores **61.4%**, up from **42.2%** for Sonnet 4 four months earlier.
- Anthropic has seen it stay focused "for more than **30 hours** on complex, multi-step tasks."
- Same price as Sonnet 4: **$3/$15 per million tokens**.
- Anthropic reports less sycophancy and deception, and progress on defending against **prompt injection**.
- It ships with **ASL-3** safety protections.
- Alongside it: the **Claude Agent SDK**, so developers can build agents on the same infrastructure as Claude Code, and Claude Code updates including **checkpoints** to roll back changes and a **VS Code** extension.

Look at the month we've just had. GPT-5-Codex worked for seven hours. Now Claude has been seen staying on task for thirty. A year ago, keeping an AI focused for thirty minutes was hard.

The OSWorld jump is just as important. From 42% to 61% in four months on using a computer. That's the skill behind browser agents and assistants that can actually get work done in apps, not just talk about it.

I'm glad to see prompt injection called out in the launch. A month ago Anthropic's own browser pilot showed how often those attacks still worked. Longer-running, more capable agents make that problem more serious, not less.

Checkpoints are my favourite practical feature. If an agent works for hours, you need a way to undo what it did. Every student who has lost work wishes their homework had checkpoints.

September ends with agents that can code for a day and buy things for you. October will test whether people trust them to.

<div class="sources" markdown="1">
## Sources
- [Introducing Claude Sonnet 4.5, Anthropic, 29 Sep 2025](https://www.anthropic.com/news/claude-sonnet-4-5)
- [Introducing upgrades to Codex, OpenAI, 15 Sep 2025](https://openai.com/index/introducing-upgrades-to-codex/)
- [Piloting Claude in Chrome, Anthropic, 25 Aug 2025](https://claude.com/blog/claude-for-chrome)
</div>
