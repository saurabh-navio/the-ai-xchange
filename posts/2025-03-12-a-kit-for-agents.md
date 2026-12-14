---
layout: post
title: "A kit for building agents"
subtitle: "OpenAI released a new API, built-in tools and an open-source Agents SDK. The old Assistants API is on its way out."
date: 2025-03-12 09:00:00 +0530
categories: [Launches]
tags: [OpenAI, agents, developers, open source]
---

OpenAI announced a set of tools for developers who want to build agents.

What is in the box:

- **Responses API:** a new way to call OpenAI's models that comes with built-in tools.
- **Web search:** the model can search the web, with gpt-4o and gpt-4o-mini.
- **File search:** it can look through large sets of documents.
- **Computer use:** the same kind of model behind Operator, which can use a computer, in research preview for some developers.
- **Agents SDK:** an open-source framework for running one agent, or several handing work to each other, with guardrails and tracing so you can see what happened.

Two details stood out to me.

First, the Agents SDK is open source and, OpenAI says, works with other providers too, not only OpenAI. That is a choice to become the standard toolkit rather than lock people in.

Second, OpenAI plans to retire the Assistants API, with a target sunset in mid-2026, once the Responses API catches up. If you built on Assistants, you have time, but the direction is clear.

And remember yesterday's post. The tracing feature, which shows each step an agent took, is exactly the "show your work" that agents need. I am glad it is built in rather than left for later.

<div class="sources" markdown="1">
## Sources
- [New tools for building agents, OpenAI, 11 Mar 2025](https://openai.com/index/new-tools-for-building-agents/)
</div>
