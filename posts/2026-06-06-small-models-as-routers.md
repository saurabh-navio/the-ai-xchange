---
layout: post
title: "The small model that decides which big model to call"
subtitle: "JetBrains open-sources Mellum 2, and the case for fast helpers."
date: 2026-06-06 09:00:00 +0530
categories: [Open Source]
tags: [jetbrains, small-models, routing, open-weights]
---

This week JetBrains open-sourced Mellum 2.

What JetBrains says:

- **Size:** 12 billion parameters, with about 2.5 billion active per token thanks to a mixture-of-experts design.
- **Licence:** Apache 2.0.
- **Speed:** JetBrains says it cuts inference time to less than half compared with similar-sized models.
- **Focus:** text and code only, not images.
- **Uses it suggests:** routing work to the right model or tool, fast summaries in retrieval systems, quick sub-agents for planning and checking, and private, self-hosted setups.

The first use is the interesting one. Not every step in an agent's job needs the biggest, most expensive model. Deciding which tool to call, summarising a search result, checking whether an output has the right format: a small, fast model can do those well.

This is how a well-run kitchen works. The head chef doesn't chop every onion. Prep cooks handle the routine work quickly, and the chef's attention goes where it matters. Systems that send every small step to a giant model are like a head chef doing all the chopping. Slow and expensive.

For builders, the lesson is to look at your agent's steps one by one. Which ones really need deep reasoning? Which are routine? A cheap model on the routine steps can cut costs a lot without hurting quality.

And because Mellum 2 is open and small, it can run on your own machine, which matters when the code it's reading is private.

<div class="sources" markdown="1">
## Sources
- [Mellum2 Goes Open Source: A Fast Model for AI Workflows, JetBrains](https://blog.jetbrains.com/ai/2026/06/mellum2-goes-open-source-a-fast-model-for-ai-workflows/)
</div>
