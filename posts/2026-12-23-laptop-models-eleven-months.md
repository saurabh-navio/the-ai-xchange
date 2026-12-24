---
layout: post
title: "Today's best AI, on your laptop, in about 11 months"
subtitle: "Epoch AI measured how long it takes small open models to catch up with the frontier."
date: 2026-12-23 09:00:00 +0530
categories: [Research]
tags: [epoch, open-weights, local]
---

On 22 December Epoch AI published a short study with a big idea: "Frontier AI performance arrives in laptop-sized open models approximately 11 months later."

**The finding:** since January 2024, the best open models small enough to run on a 48 GB MacBook Pro have taken 11.2 months on average to match frontier models on Epoch's Capabilities Index. The likely range is 9.8 to 12.2 months.

**The catch:** small models are improving a little slower than the frontier, about 13.5 index points a year against 17.2. So the gap in points is slowly getting wider, even as both keep climbing.

**It depends on the job:**

- **Agentic coding and STEM reasoning:** only about 5 to 7 months behind.
- **Remembering facts offline:** about 28 months behind. Small models simply have less room to store the world.

**A real test:** they ran a roughly one-hour coding-agent task on a MacBook Pro with three models, including Muse Glimmer 1.5 and Qwen4 35B-A3B. All three handled at least 256,000 tokens of context and finished the coding in the hour. Epoch is careful to say that's one task, not a verdict.

What I take from this: the reasoning arrives fast, the memory arrives slow. That's a useful rule of thumb. If you need a model to think through a problem you hand it, a laptop model is nearly there. If you need it to *know* things, connect it to good sources, and check what it says.

Which, honestly, is the same advice I'd give a student.

<div class="sources" markdown="1">
## Sources
- [Frontier AI performance arrives in laptop-sized open models approximately 11 months later, Epoch AI, 22 Dec 2026](https://epoch.ai/data-insights/laptop-open-models-eci-gap)
</div>
