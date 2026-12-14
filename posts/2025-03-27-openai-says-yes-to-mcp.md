---
layout: post
title: "OpenAI says yes to MCP"
subtitle: "OpenAI is adopting the Model Context Protocol, the open standard Anthropic created for connecting AI to tools and data."
date: 2025-03-27 09:00:00 +0530
categories: [Open Source]
tags: [MCP, OpenAI, Anthropic, standards, agents]
---

Something unusual happened yesterday. OpenAI adopted a standard made by its biggest rival.

Sam Altman posted: "People love MCP and we are excited to add support across our products." It is available now in the Agents SDK, with support for the ChatGPT desktop app and the Responses API "coming soon."

What is MCP? The Model Context Protocol is an open standard Anthropic open-sourced late last year. It is a common way for an AI model to connect to outside tools and data: your files, a database, a business app, a code environment. Developers build an "MCP server" for a tool once, and any AI app that speaks MCP can use it.

Think of it like a charging port. Before a common standard, every phone had its own cable. After it, any charger works with any phone. MCP is trying to be that port for AI tools.

Why this matters more than a model launch: models change every month. Standards last for decades. Once a standard wins, everyone builds on it, and the work people put into tools stops being wasted when they switch models.

My view: credit to OpenAI for picking the open option over building its own. And credit to Anthropic for releasing MCP openly in the first place. When rivals agree on plumbing, everyone who builds on top benefits. Companies like Block, Apollo, Replit, Codeium and Sourcegraph had already added MCP support. Now every MCP server they and others build has a much bigger audience.

<div class="sources" markdown="1">
## Sources
- [OpenAI adopts rival Anthropic's standard for connecting AI models to data, TechCrunch, 26 Mar 2025](https://techcrunch.com/2025/03/26/openai-adopts-rival-anthropics-standard-for-connecting-ai-models-to-data)
</div>
