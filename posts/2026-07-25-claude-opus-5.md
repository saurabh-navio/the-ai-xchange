---
layout: post
title: "Claude Opus 5: near-Fable intelligence at Opus prices"
subtitle: "Same $5 and $25 pricing as before, and Anthropic's most aligned model by its own audit."
date: 2026-07-25 09:00:00 +0530
categories: [Launches]
tags: [anthropic, claude, models]
featured: true
---

Yesterday Anthropic released Claude Opus 5.

What Anthropic says:

- **Position:** close to Claude Fable 5's intelligence at half the price. It becomes the default on Claude Max and the strongest model on Pro.
- **Price:** $5 per million input tokens and $25 per million output, unchanged from Opus 4.8.
- **Results it reports:** on CursorBench 3.2, within 0.5% of Fable 5's peak at half the cost per task. On OSWorld 2.0, it beats Fable 5's best result at just over a third of the cost.
- **Customer results:** Box reports 8% better overall than Opus 4.8. Optiver says it reached stronger results using about a seventh of the reasoning tokens.
- **New for developers:** change available tools mid-conversation without losing the prompt cache, and automatic fallbacks so flagged requests route to another model instead of failing.
- **Safety:** Anthropic's automated audit rates it the company's most aligned model to date. It was deliberately not trained on cyber tasks and stays behind Mythos 5 in biology and offensive security. Its cyber classifiers intervene about 85% less often than Fable 5's.

The headline is the price. Near-frontier capability at last generation's flagship price is the pattern we've seen all year from every lab: today's top tier becomes tomorrow's mid tier.

The fewer interventions line matters for real users. Classifiers that fire too often frustrate legitimate security researchers and developers. Allowing source-code vulnerability finding while blocking exploit generation is a more precise line than before.

I also like "deliberately not trained on cyber tasks." Choosing not to push a risky skill is a decision worth more credit than it usually gets.

<div class="sources" markdown="1">
## Sources
- [Introducing Claude Opus 5, Anthropic, 24 Jul 2026](https://www.anthropic.com/news/claude-opus-5)
</div>
