---
layout: post
title: "Ask what your agent can see, then ask where it can say it"
subtitle: "Permission isn't the whole story. Information flows."
date: 2026-08-10 09:00:00 +0530
categories: [Xchange]
tags: [opinion, agents, privacy]
---

This is an opinion post.

Most conversations about AI agents at work stop at one question: what is the agent allowed to access? Can it read my email, the shared drive, the accounts sheet?

That question matters. But there's a second one people forget. Once the agent has read something, where is it allowed to repeat it?

Here's a small example. I keep marks for every student I teach. If I set up an assistant to help me write parent updates, it needs those marks. Fine. Now a parent asks it, "How is my son doing compared to the class?" A careless assistant might answer with names. It had access, it was asked a question, and it was trying to help.

Nobody broke a rule. The information just travelled further than it should have.

That's why I liked the design idea in Cloudflare's agent platform last week, where policies track what an agent has seen, so that what it produces doesn't expose things the reader couldn't see.

You don't need an enterprise platform to apply the idea. Three habits are enough for a small business or a school:

- **Separate the jobs.** The assistant that reads salaries shouldn't be the one writing the team newsletter.
- **Check outputs that go wide.** Anything sent to a group gets a human read first.
- **Give the agent less.** If a task only needs class averages, give it averages, not the full mark sheet.

Access is a door. Information is water. Doors are easy to lock. Water finds its own way out.
