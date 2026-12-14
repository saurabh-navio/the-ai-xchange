---
layout: post
title: "Four million tokens"
subtitle: "MiniMax released MiniMax-01: 456B parameters, a new attention method, and claims of inference up to 4 million tokens."
date: 2025-01-15 09:00:00 +0530
categories: [Open Source]
tags: [MiniMax, long context, open weights, China]
---

Another Chinese lab, MiniMax, published its MiniMax-01 models and paper this week.

The main model has 456 billion parameters, with 45.9 billion active per token, across 32 experts. The core of the work, in the authors' words, "lies in lightning attention and its efficient scaling."

The headline number: training contexts up to 1 million tokens, and inference that the authors say extends to 4 million.

That is several thick textbooks in one prompt.

Two things to notice.

One, the attention mechanism is changing. Standard attention gets much more expensive as text gets longer. Lightning attention is one of several attempts to get around that. Titans last week, this one this week. Long context is where a lot of the research energy is going.

Two, look at where the open-weight releases are coming from. DeepSeek. Now MiniMax. Two of the biggest open-weight releases of these first weeks came from Chinese labs.

For builders in India, the practical question is not geopolitics. It is: which models can I legally download, run on my own servers, and build on? That list is getting longer, and much of it is coming from the east.

<div class="sources" markdown="1">
## Sources
- [MiniMax-01: Scaling Foundation Models with Lightning Attention, arXiv 2501.08313](https://arxiv.org/abs/2501.08313)
</div>
