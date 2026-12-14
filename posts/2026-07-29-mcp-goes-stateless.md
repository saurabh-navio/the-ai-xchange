---
layout: post
title: "MCP's new version: stateless, with long tasks and apps"
subtitle: "The protocol that connects AI to tools gets its biggest update."
date: 2026-07-29 09:00:00 +0530
categories: [Open Source]
tags: [mcp, protocols, agents]
---

Yesterday the Model Context Protocol published a new specification, version 2026-07-28. MCP is the open standard many AI apps use to connect models to tools and data.

What the specification says:

- **Stateless base protocol:** requests are self-contained, with capabilities negotiated per request.
- **Optional extensions,** which both sides must support:
  - **Tasks:** for long-running operations, with polling, input mid-way and durable handles.
  - **Skills over MCP:** structured instructions for agent workflows, delivered through MCP.
  - **MCP Apps:** interactive elements like charts, forms and video players shown inside a conversation.
- **Security principles:** users must consent to data access and actions, hosts need explicit consent before calling any tool, and tool descriptions should be treated as untrusted unless they come from a trusted server.

Stateless sounds technical, but the idea is simple. Each request carries what it needs, so servers don't have to remember earlier conversations. That makes services much easier to scale and more reliable when connections drop.

Tasks matter because agents increasingly do jobs that take minutes or hours. A protocol built for instant answers needed a proper way to say "this will take a while, check back."

My favourite line is in the security section: tool descriptions should be treated as untrusted. After this week's incident, that kind of default caution feels exactly right. Every connection an agent makes is a door, and doors need locks.

<div class="sources" markdown="1">
## Sources
- [Specification 2026-07-28, Model Context Protocol](https://modelcontextprotocol.io/specification/2026-07-28)
</div>
