---
layout: post
title: "Models that adjust themselves"
subtitle: "Transformer-Squared proposes a model that looks at a task first, then tunes a few of its own weights for it."
date: 2025-01-18 09:00:00 +0530
categories: [Research]
tags: [Transformer-Squared, fine-tuning, reinforcement learning]
---

A paper this month, "Transformer-Squared: Self-adaptive LLMs" by Qi Sun, Edoardo Cetin and Yujin Tang, asks a simple question. Why should one fixed set of weights handle every kind of task?

Their answer works in two passes.

First pass: the model looks at the incoming prompt and works out what kind of task it is. Maths? Code? Reasoning about an image?

Second pass: it mixes a few "expert vectors" trained for those kinds of tasks, and uses them to adjust its own weights before answering.

The adjustment is tiny. Instead of retraining the model, they only tweak the singular values of the weight matrices, a much smaller set of numbers than methods like LoRA touch. The expert vectors are trained with reinforcement learning. The authors report better results than LoRA, across several model families and even vision-language tasks.

A teacher's way to picture it: before answering a question, a good student first asks, "Is this a mechanics problem or an electrostatics problem?" Then they switch into the right mode. The facts did not change. The approach did.

Most of 2025's news will be about giant models. Papers like this are about making the models we already have more flexible, cheaply. That is the kind of idea that ends up in your phone.

<div class="sources" markdown="1">
## Sources
- [Transformer-Squared: Self-adaptive LLMs, arXiv 2501.06252](https://arxiv.org/abs/2501.06252)
</div>
