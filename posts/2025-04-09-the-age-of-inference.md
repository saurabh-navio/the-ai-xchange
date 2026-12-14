---
layout: post
title: "The age of inference"
subtitle: "At Cloud Next, Google showed Ironwood, its seventh TPU, and a new open protocol for AI agents to talk to each other."
date: 2025-04-09 09:00:00 +0530
categories: [Launches]
tags: [Google, TPU, agents, A2A]
---

Google Cloud Next opened in Las Vegas, and two announcements stood out.

**First, a chip.** Ironwood is Google's seventh-generation TPU, its own AI chip. Google calls this "the age of inference," meaning the work of running models, not just training them. The numbers from Google's post:

- Pods of 256 chips or **9,216 chips**.
- A full pod delivers **42.5 exaflops**, which Google says is more than 24 times the compute of El Capitan, a large supercomputer.
- **192 GB of high-bandwidth memory per chip,** six times its last TPU, Trillium.
- **Twice the performance per watt** of Trillium.

**Second, a protocol.** Agent2Agent, or A2A, is an open standard for AI agents from different companies to talk, share information and coordinate. Google says it has more than 50 partners, including Atlassian, Salesforce, SAP, PayPal and TCS.

Google is careful to say A2A "complements" Anthropic's Model Context Protocol. The simple version: MCP connects an agent to tools and data. A2A connects an agent to other agents.

My take: the chip is the bigger story long term. Training a model happens once. Running it happens every time anyone asks a question. Whoever runs inference cheapest wins the margins. Google's own post says Ironwood is nearly 30 times more power efficient than its first Cloud TPU from 2018. That kind of patience pays off.

The protocol is the bigger story this year. Two weeks ago OpenAI adopted MCP. Now Google adds a layer on top. The plumbing of the agent world is being laid right now, in public, and in the open.

<div class="sources" markdown="1">
## Sources
- [Ironwood: The first Google TPU for the age of inference, Google, 9 Apr 2025](https://blog.google/products/google-cloud/ironwood-tpu-age-of-inference/)
- [Announcing the Agent2Agent Protocol (A2A), Google for Developers, 9 Apr 2025](https://developers.googleblog.com/en/a2a-a-new-era-of-agent-interoperability/)
</div>
