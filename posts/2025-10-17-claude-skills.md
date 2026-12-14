---
layout: post
title: "Claude Skills: teaching an AI with a folder of notes"
subtitle: "A skill is just instructions, and maybe a script, that Claude reads only when it needs them. Simple, and that's the point."
date: 2025-10-17 09:00:00 +0530
categories: [Launches]
tags: [Anthropic, Claude, agents, skills, MCP]
---

Anthropic launched **Skills** for Claude. Simon Willison wrote it up the same day, with a bold headline: "maybe a bigger deal than MCP."

What a skill is, in his words: "folders that include instructions, scripts, and resources that Claude can load when needed."

- At its simplest, a skill is a **Markdown file** that tells the model how to do a task.
- At the start of a chat, Claude only reads a **short description** of each skill, a few dozen tokens each.
- The full instructions load **only when a task needs them**.
- Anthropic published example skills for working with **PDF, Word, Excel and PowerPoint** files.
- Because a skill is just files, **other AI tools can read them too**.

Why does Willison think this might matter more than MCP? MCP is a full technical protocol, and connecting many tools can eat tens of thousands of tokens before you've asked anything. Skills are plain text that loads lazily. Cheap, simple, easy to share.

I love this idea because it's how good teachers already work.

When I train a new teacher, I don't give them a 300-page manual on day one. I give them a short list: here's how we check answer sheets, here's how we write parent emails, here's our worksheet format. Each one is a page. They read it when the task comes up.

That's a skill. You're writing down how *you* want something done, once, and the AI follows it every time.

For small businesses this could be huge. Your invoice format, your brand voice, your refund policy: write each one down as a skill and stop repeating yourself to the AI.

My one caution: skills can include scripts, which run code. Only install skills from people you trust, the same way you'd only run software you trust.

<div class="sources" markdown="1">
## Sources
- [Claude Skills are awesome, maybe a bigger deal than MCP, Simon Willison, 16 Oct 2025](https://simonwillison.net/2025/Oct/16/claude-skills/)
</div>
