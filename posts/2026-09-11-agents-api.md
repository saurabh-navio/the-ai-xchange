---
layout: post
title: "OpenAI's Agents API hands developers the Codex harness"
subtitle: "Context management, subagents and sandboxes, with no extra fee beyond tokens and tools."
date: 2026-09-11 09:00:00 +0530
categories: [Launches]
tags: [openai, agents, developers]
---

Yesterday OpenAI released the Agents API in public beta for all developers.

What OpenAI says:

- **What it is:** the same harness and infrastructure behind Codex, offered as an API for building cloud agents. The harness code is open source on GitHub.
- **Context:** sessions are compacted automatically as they near their limit. Tools load on demand, and agents can call tools in parallel.
- **Subagents:** a main agent can hand independent tasks to subagents, each with its own context, running side by side.
- **Sandboxes:** OpenAI's own, your infrastructure, or partners including Blaxel, Cloudflare, Daytona, Modal and Vercel.
- **Standards:** supports MCP, custom functions and built-in tools such as web search.
- **Price:** no extra fee. You pay for tokens and tools used.

The harness is where most agent projects quietly fail. The model is usually fine. What breaks is everything around it: running out of context halfway through a task, tools that clutter the prompt, losing track of what a helper agent did.

OpenAI offering its own tested harness lowers the bar for small teams a lot. A two-person startup in Bangalore can now get the plumbing that OpenAI's own engineers use.

The trade-off is lock-in. Building on a vendor's harness makes it harder to move to another model later. The open-source code and MCP support soften that. I'd still keep your prompts, tools and test cases in your own repository, in a form you could carry elsewhere.

<div class="sources" markdown="1">
## Sources
- [Introducing the Agents API, OpenAI, 10 Sep 2026](https://openai.com/index/introducing-the-agents-api/)
</div>
