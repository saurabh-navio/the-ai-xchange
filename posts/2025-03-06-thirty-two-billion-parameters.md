---
layout: post
title: "Thirty-two billion parameters"
subtitle: "Alibaba's QwQ-32B is a reasoning model small enough to run on far less hardware, and it is free to download."
date: 2025-03-06 21:00:00 +0530
categories: [Open Source]
tags: [Alibaba, Qwen, reasoning, open weights]
---

Alibaba's Qwen team released QwQ-32B today, a reasoning model with 32 billion parameters.

Alibaba compares it with DeepSeek-R1, the model that shook everyone in January, and with OpenAI's o1-mini on maths, coding and general reasoning tests, and says it holds its own.

How they did it:

- They started from their existing Qwen2.5-32B model.
- They used reinforcement learning, which they call "the core technique behind the model."
- Rewards came from rule-based checkers, for answers that can be verified, and from a general reward model.

It is open under the Apache 2.0 licence, on Hugging Face and ModelScope, so anyone can download and use it, including commercially.

Why it matters: in January the lesson was that reinforcement learning can teach a model to reason. In March the lesson is that you can do it on a mid-sized model. Smaller means cheaper to run, easier to host, and possible for a university lab or a small company.

My view: watch the size of good models, not just the scores. When good reasoning fits on one serious machine, it stops belonging only to the companies with data centres.

<div class="sources" markdown="1">
## Sources
- [Alibaba Cloud unveils QwQ-32B, Alibaba Group, 6 Mar 2025](https://www.alibabagroup.com/en-US/document-1834731580057190400)
</div>
