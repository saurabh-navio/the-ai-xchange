---
layout: post
title: "Cloudflare OS gives every employee an agent, with a guard at each door"
subtitle: "An open-source platform where agents reach company systems through gatekeepers, not long-lived keys."
date: 2026-08-06 09:00:00 +0530
categories: [Open Source]
tags: [cloudflare, agents, security]
---

Yesterday Cloudflare released a new version of Cloudflare OS, an open-source platform it describes as "an open platform for agents, apps, and work."

What Cloudflare says it includes:

- **An agent workspace** in the browser for each person, with the company's own context and skills, plus an isolated runtime where the agent can run code.
- **Gatekeepers:** small Workers, one per service, that hold the credentials, enforce policy and log what the agent reads.
- **Tracking what an agent has seen:** if an agent read something you aren't allowed to see, its output shouldn't hand that to you.
- **Personal apps** that agents build, running as Dynamic Workers with SQLite storage, shareable live or as reusable blueprints.
- **Model and cost control** through Cloudflare AI Gateway, which handles model choice, budgets and rate limits.

The code is on GitHub. The post doesn't name a licence or give pricing, and says a managed dashboard version is planned.

The part I'd underline is the argument against long-lived API keys. Cloudflare's point is that giving agents keys is risky and doesn't scale, and that connecting tools through MCP alone doesn't control where information goes once an agent has read it.

That second point is subtle and important. Suppose an agent reads the salary sheet for one task and then writes a summary for the whole team. Nobody leaked anything on purpose. The data just flowed.

In a school this would be like a teacher who can see every student's marks answering a parent's question about the class average and accidentally naming a child. Access isn't the only question. Where information ends up matters just as much.

<div class="sources" markdown="1">
## Sources
- [Cloudflare OS: an open platform for agents, apps, and work, Cloudflare, 5 Aug 2026](https://blog.cloudflare.com/cloudflare-os/)
</div>
