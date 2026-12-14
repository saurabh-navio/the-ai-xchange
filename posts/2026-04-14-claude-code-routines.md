---
layout: post
title: "Claude Code routines: agents that run while your laptop sleeps"
subtitle: "Set a task once, then trigger it on a schedule, from an API or from GitHub."
date: 2026-04-14 09:00:00 +0530
categories: [Launches]
tags: [anthropic, claude-code, automation, agents]
---

Anthropic today introduced routines in Claude Code, as a research preview.

What Anthropic says:

- **What a routine is:** an automation you set up once, with a prompt, a code repository and connectors to other tools.
- **Where it runs:** on Claude Code's web infrastructure, so your laptop doesn't need to be open.
- **Three triggers:** a schedule (hourly, nightly or weekly), an API call with its own endpoint and token, or a GitHub webhook that starts a session for each matching pull request.
- **Who gets it:** Pro, Max, Team and Enterprise plans with Claude Code on the web turned on.
- **Daily caps:** 5 routines a day on Pro, 15 on Max and 25 on Team and Enterprise, with more available as extra usage.

This turns an assistant into something closer to a colleague with a standing job. "Every night, check the test failures and draft fixes." "Every time a pull request opens, review it against our style guide." You stop asking, and it simply happens.

The GitHub trigger is the one I'd watch. Code review is the bottleneck in most software teams. A first pass that catches the obvious issues before a human looks could save hours every week.

But this is also where my job description advice from last month matters most. A routine runs when nobody is watching. So be strict about what it may change. Let it suggest and comment freely. Make anything that merges, deletes or deploys wait for a person.

Start with one routine that only reads and reports. Live with it for a week. Then decide what it's allowed to do.

<div class="sources" markdown="1">
## Sources
- [Introducing routines in Claude Code, Anthropic, 14 Apr 2026](https://claude.com/blog/introducing-routines-in-claude-code)
</div>
