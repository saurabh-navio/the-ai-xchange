---
layout: post
title: "Meta's Muse Glimmer is an agent model for your own computer"
subtitle: "30 billion parameters, Apache 2.0, and small enough to fit on one consumer GPU."
date: 2026-08-11 09:00:00 +0530
categories: [Open Source]
tags: [meta, open-weights, local-ai]
---

Yesterday Meta released Muse Glimmer, which it calls "an open agentic model that runs on your device."

What Meta says:

- **Size:** 30 billion parameters.
- **Licence:** Apache 2.0, with open weights on Hugging Face.
- **Hardware:** built for a Mac or PC with a single consumer GPU. Quantized to about 4 bits, the language model is under 20 GB and fits in 24 or 32 GB of memory.
- **Comparisons:** Meta reports strong results for its size against Gemma 4 31B and Qwen 3.6 27B on agent tests including DeepSearch QA, MCP-Atlas, tau-Bench and SWE-Bench. The post doesn't list the exact scores in its text.
- **Speed:** speculative decoding speeds up generation by 3.1 times on an RTX 5090, 1.8 times on an M5 Max and 1.5 times on an M4 Max.

As this blog has covered, Meta moved to its Muse models in April after the Llama years. Glimmer is the first Muse release I'd call genuinely open: a plain Apache licence and weights anyone can download.

Why care? Because the agent that reads your files doesn't have to live in someone else's data centre. For a coaching centre with student records, or a small company with client contracts, "it never leaves this machine" is a sentence that settles a lot of arguments.

The trade-off is real. A 30B model on a desk won't match the best cloud models on hard problems. But plenty of everyday agent work, like filing, summarising and drafting, doesn't need the best model. It needs a reliable one that's yours.

<div class="sources" markdown="1">
## Sources
- [Introducing Muse Glimmer: An Open Agentic Model That Runs on Your Device, Meta, 10 Aug 2026](https://research.meta.ai/blog/introducing-muse-glimmer-open-agentic-model)
- [Meta debuts the Muse Spark model in a 'ground-up overhaul' of its AI, TechCrunch, 8 Apr 2026](https://techcrunch.com/2026/04/08/meta-debuts-the-muse-spark-model-in-a-ground-up-overhaul-of-its-ai/)
</div>
