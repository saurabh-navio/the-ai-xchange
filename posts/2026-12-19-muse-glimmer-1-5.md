---
layout: post
title: "A million-token AI agent that fits on one gaming GPU"
subtitle: "Meta's Muse Glimmer 1.5 is a 30B open model under Apache 2.0, built to run on your own machine."
date: 2026-12-19 09:00:00 +0530
categories: [Open Source]
tags: [meta, open-weights, local]
---

On 18 December Meta released Muse Glimmer 1.5, which it calls "the best locally deployable model of its size."

**The basics:**

- **Size:** 30 billion parameters, dense, and it takes images and video as input.
- **Licence:** Apache 2.0. Use it, change it, sell it.
- **Context:** up to 1 million tokens. With a compressed memory cache, Meta says 32 GB of RAM is enough for that.
- **Hardware:** one consumer GPU on a Mac or PC. The 4-bit version is about 22 GB including that cache. A 24 GB graphics card fits half a million tokens of context.
- **Where:** Hugging Face and Meta's developer site, plus an open inference engine on GitHub.

**The claims, which are Meta's own:** top results among the open models it compared on several agent and coding tests. On one coding benchmark, DeepSWE v1.1, it scores 74.1 against 63.0 for Qwen4-35B-A3B. It also uses fewer output tokens than its peers. And Meta is upfront that not every test favours it: Qwen4 beats it on one factual-knowledge benchmark.

Why I care: a million tokens is a whole textbook. A whole year of class notes. On your own computer, with nothing leaving the room.

For a school, a clinic or a small business that can't send its files to someone else's servers, that's the difference between "AI isn't for us" and "AI is already here." Open, local models are how AI reaches the people big labs don't sell to.

<div class="sources" markdown="1">
## Sources
- [Muse Glimmer 1.5: Pushing the Frontier of Local Agentic Models, Meta AI, 18 Dec 2026](https://research.meta.ai/blog/muse-glimmer-1-5)
</div>
