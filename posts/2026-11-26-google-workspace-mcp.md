---
layout: post
title: "Google tells AI agents to use the front door into Workspace"
subtitle: "MCP servers for Gmail, Drive, Docs and more are generally available. From 1 February 2027, agents must use them."
date: 2026-11-26 09:00:00 +0530
categories: [Launches]
tags: [google, workspace, mcp, agents]
---

Google announced on 24 November that its Model Context Protocol servers for Workspace are generally available. MCP is the standard way for AI agents to connect to apps and use their tools.

**What's available:**

- **MCP servers for:** Gmail, Drive, Docs, Sheets, Slides, Calendar, Chat and Tasks. Keep is coming soon.
- **Workspace CLI:** for agents working in terminals, virtual machines and containers.

**Two usage tiers:**

- **Standard:** free, with published rate limits. Google says it covers over 99% of active developers.
- **Scaled:** higher limits, with usage above the daily free allowance billed.

**The dates that matter:**

- **1 February 2027:** AI agents must use the MCP servers or the CLI, not Workspace's REST APIs directly.
- **1 April 2027:** Scaled billing starts.

**For admins:** rules that make users confirm sensitive actions in third-party AI tools, like reading external files or sharing data, and audit logs that record what agents did and what users confirmed.

The "human in the loop" rule is the part I like most. It's the same lesson this blog covered earlier this month from NVIDIA: an agent drafting something is not the same as permission to send it. Here, Google is building that pause into the platform itself, so an admin can require it.

For Indian schools and small firms on Workspace: if someone has built a homemade agent that talks to Gmail or Sheets by calling the REST APIs directly, it needs to move to the MCP servers or the CLI before February.

<div class="sources" markdown="1">
## Sources
- [Simplifying agent access while keeping organizations in control, Google Workspace Updates, 24 Nov 2026](https://workspaceupdates.googleblog.com/2026/11/mcp-servers-cli-standardized-usage-tiers-now-available.html)
- [Use NVIDIA NeMo to Turn Agent Failures into Tests and Harness Fixes, NVIDIA Technical Blog, 4 Nov 2026](https://developer.nvidia.com/blog/use-nvidia-nemo-to-turn-agent-failures-into-tests-and-harness-fixes/)
</div>
