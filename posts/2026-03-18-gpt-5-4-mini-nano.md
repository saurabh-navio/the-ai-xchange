---
layout: post
title: "GPT-5.4 mini and nano: the helpers behind the big model"
subtitle: "OpenAI's small models are designed to work as subagents."
date: 2026-03-18 09:00:00 +0530
categories: [Launches]
tags: [openai, models, agents, pricing]
---

Yesterday OpenAI released GPT-5.4 mini and nano.

What OpenAI says:

- **Speed:** mini runs more than twice as fast as GPT-5 mini.
- **Price:** mini costs $0.75 per million input tokens and $4.50 per million output, with a 400,000 token context. Nano costs $0.20 and $1.25.
- **How close to the big model:** on SWE-Bench Pro, mini scores 54.4% against 57.7% for full GPT-5.4. On OSWorld-Verified, 72.1% against 75.0%.
- **Where it falls behind:** Terminal-Bench 2.0, 60.0% against 75.1%.
- **Nano:** API only, with lower scores, such as 39.0% on OSWorld-Verified.
- **Who gets mini in ChatGPT:** Free and Go users through the Thinking option, and others as a fallback when they hit limits.
- **The design idea:** GPT-5.4 plans and makes final decisions while mini subagents handle narrow jobs in parallel, like searching a codebase or reviewing large files. In Codex, mini uses only 30% of the GPT-5.4 quota.

That last point is how AI work is going to be organised. One senior model thinks. Many junior models do. It's a team, not a genius.

It's also how good organisations already work. A principal in my school doesn't check every answer sheet. She sets the standard, assigns the work and reviews the hard cases. The rest gets done in parallel by people who are good at narrower tasks.

For anyone building agents, the maths is attractive. If 80% of the steps can run on a model that costs a fraction of the big one, with a small drop in quality, the whole system gets much cheaper. And for free ChatGPT users, mini is a meaningful upgrade.

<div class="sources" markdown="1">
## Sources
- [Introducing GPT-5.4 mini and nano, OpenAI, 17 Mar 2026](https://openai.com/index/introducing-gpt-5-4-mini-and-nano/)
</div>
