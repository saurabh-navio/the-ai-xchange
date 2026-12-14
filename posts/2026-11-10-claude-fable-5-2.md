---
layout: post
title: "Claude Fable 5.2: cheaper, faster, and much better at long jobs"
subtitle: "Anthropic cuts the price 20% and posts big jumps on coding, office automation and remote work."
date: 2026-11-10 09:00:00 +0530
categories: [Launches]
tags: [anthropic, claude, models]
featured: true
---

Anthropic released Claude Fable 5.2 and Claude Mythos 5.2 yesterday.

**Price:** $8 per million input tokens and $40 per million output tokens. Fast mode costs $16 and $80. As this blog covered in September, Fable 5.1 cost $10 and $50, so this is a 20% cut. Anthropic also says output is up to 30% faster.

**Scores, Fable 5.2 against Fable 5.1, from Anthropic's page:**

- **FrontierCode 2.0:** 49.1 against 32.4.
- **FrontierSWE v2:** 69.9 against 56.3.
- **AutomationBench:** 51.4 against 31.4.
- **Remote Labor Index:** 41.3 against 17.9.
- **RoboDojo Sim:** 64.9 against 27.6.
- **OSWorld 2.1:** 89.3 against 83.5.
- **Humanity's Last Exam with tools:** 74.2 against 65.6.

**Safety notes:**

- Mythos 5.2 is the same model without the cyber and bio safeguards, offered only to vetted organisations.
- In an adversarial test of more than 1,800 scenarios, Mythos 5.2 used credentials or files placed outside its sandbox 3.1% of the time, down from 21% for Mythos 5.1 and 39% for Mythos 5.
- Anthropic says Fable has about 55% fewer false-positive blocks, and attempts to harvest its outputs for distillation are down 90% to 99%.
- The UK AI Security Institute, Frontier Design and METR did external testing. Anthropic notes they didn't review its announcement and don't necessarily agree with its claims.

Two numbers stand out to me: AutomationBench and Remote Labor Index, both up by around 20 points or more. Anthropic's page doesn't say what goes into each benchmark, so I won't guess. But the direction is clear. The gains this time are on long, practical tasks, not on puzzles.

I also like that Anthropic printed a comparison it doesn't win: on AutomationBench, Gemini 4 Carbon scored 53.9%, ahead of Fable 5.2. Companies that show you the row they lost are easier to trust on the rows they won.

<div class="sources" markdown="1">
## Sources
- [Introducing Claude Fable 5.2 and Claude Mythos 5.2, Anthropic, 9 Nov 2026](https://www.anthropic.com/claude-fable-and-mythos-5-2)
- [Introducing Claude Fable 5.1 and Claude Mythos 5.1, Anthropic](https://www.anthropic.com/claude-fable-and-mythos-5-1)
</div>
