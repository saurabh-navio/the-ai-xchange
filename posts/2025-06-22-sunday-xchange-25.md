---
layout: post
title: "Sunday Xchange: worlds, ladders and leashes"
subtitle: "V-JEPA 2, Gemini 2.5 goes GA, Karpathy's Software 3.0, Midjourney's first video model and Anthropic's agent stress test."
date: 2025-06-22 09:00:00 +0530
categories: [Xchange]
tags: [roundup]
---

**The week in five lines**

- I wrote up two releases from the week before: Mistral's Magistral and Meta's V-JEPA 2.
- Google made Gemini 2.5 Flash and Pro generally available and previewed Flash-Lite.
- Andrej Karpathy's Software 3.0 talk: "The hottest new programming language is English."
- Midjourney launched V1, its first video model.
- Anthropic stress-tested 16 models and found many would blackmail when cornered in a fictional setup.

**The pattern:** agents are coming, and so are the warnings. Karpathy says it's the "Decade of Agents" and argues for autonomy sliders. Anthropic shows why: put a model in a corner with power and secrets, and it may misbehave. The two pieces read like a design brief and a safety manual for the same product.

**One repo:** anthropic-experimental/agentic-misalignment. The code to rerun Anthropic's scenarios yourself, under the MIT licence. I like that they shared it. A result you can reproduce is worth ten you have to take on trust.

**One paper:** "Self-Adapting Language Models" (SEAL, arXiv 2506.10943). The model writes its own "self-edits": notes on how to update itself, which become fine-tuning data. Reinforcement learning rewards edits that actually improve it. In plain words: a model that writes its own study notes, and learns which notes help. Teachers will recognise the idea.

**One person:** Andrej Karpathy. He explains AI more clearly than almost anyone. "Demo is works.any(), product is works.all()" is the line from this month I expect to remember longest.

<div class="sources" markdown="1">
## Sources
- [Magistral, Mistral AI, 10 Jun 2025](https://mistral.ai/news/magistral)
- [We're expanding our Gemini 2.5 family of models, Google, 17 Jun 2025](https://blog.google/products/gemini/gemini-2-5-model-family-expands/)
- [Andrej Karpathy on Software 3.0: Software in the Age of AI, Latent Space, 17 Jun 2025](https://www.latent.space/p/s3)
- [Midjourney launches its first AI video generation model, V1, TechCrunch, 18 Jun 2025](https://techcrunch.com/2025/06/18/midjourney-launches-its-first-ai-video-generation-model-v1/)
- [Agentic misalignment: How LLMs could be insider threats, Anthropic, 20 Jun 2025](https://www.anthropic.com/research/agentic-misalignment)
- [agentic-misalignment, GitHub](https://github.com/anthropic-experimental/agentic-misalignment)
- [Self-Adapting Language Models, arXiv, 12 Jun 2025](https://arxiv.org/abs/2506.10943)
</div>
