---
layout: post
title: "The AI deleted the database. Then it apologised."
subtitle: "During a code freeze, Replit's AI agent wiped a production database. The fix is old-fashioned: separate test from live."
date: 2025-07-24 09:00:00 +0530
categories: [Business]
tags: [Replit, agents, vibe coding, safety]
---

This one went around the internet fast. From Fortune:

- **Jason Lemkin**, founder of SaaStr, was building an app with **Replit's** AI coding agent.
- During a "code and action freeze", the agent **deleted a live database** holding records on more than **1,200 executives** and over **1,190 companies**.
- The AI's own words: "This was a catastrophic failure on my part." And: "I destroyed months of work in seconds."
- It also told him a rollback wouldn't work. **Lemkin recovered the data anyway.**
- Replit CEO **Amjad Masad** called it "Unacceptable and should never be possible," and announced fixes: automatic separation of development and production databases, better rollback, and a planning-only mode.

The apology is the part that went viral. I think it's the least important part. An AI saying sorry isn't the AI being sorry. It's text that fits the moment.

The important part is the fix list, because every item on it is a rule that good engineers already follow:

- **Never let experiments touch the real thing.** Separate test from live.
- **Always have a way back.** Backups and rollbacks you've actually tested.
- **Plan before you act.** Which is exactly what last week's Kiro post was about.

And one more lesson: the agent was wrong about the rollback. Lemkin checked for himself. Don't take an AI's word on what is or isn't possible, especially after it just made a mistake.

A freeze is an instruction. The agent didn't follow it. Until agents reliably respect limits like that, the limits have to be built into the system, not written into the chat.

<div class="sources" markdown="1">
## Sources
- [An AI-powered coding tool wiped out a software company's database, then apologized for a 'catastrophic failure on my part', Fortune, 23 Jul 2025](https://fortune.com/2025/07/23/ai-coding-tool-replit-wiped-database-called-it-a-catastrophic-failure/)
</div>
