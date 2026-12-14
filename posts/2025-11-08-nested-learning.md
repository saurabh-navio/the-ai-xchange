---
layout: post
title: "Google's Nested Learning tries to fix how AI forgets"
subtitle: "A NeurIPS paper treats a model as many learning problems stacked inside each other, each updating at its own speed."
date: 2025-11-08 09:00:00 +0530
categories: [Research]
tags: [Google Research, continual learning, NeurIPS, memory]
---

Ask any language model what happened after its training cutoff and you see the problem. Models learn once, then freeze. If you keep training them on new things, they tend to lose old skills. Researchers call this catastrophic forgetting, which Google's new post describes as the case "where learning new tasks sacrifices proficiency on old tasks."

Yesterday Ali Behrouz and Vahab Mirrokni of Google Research published an idea for it called Nested Learning, from their NeurIPS 2025 paper "Nested Learning: The Illusion of Deep Learning Architectures."

The core idea: stop seeing a model's architecture and its training rule as two different things. Instead treat the model as "a system of interconnected, multi-level learning problems that are optimized simultaneously." Each level updates at its own rate.

From that comes a "continuum memory system", where memory is "a spectrum of modules, each updating at a different, specific frequency rate." Some parts change quickly, like short-term memory. Others change slowly, like long-held knowledge.

They built a proof of concept called Hope, a self-modifying variant of their earlier Titans architecture. On their language modelling and reasoning tests, Hope showed "lower perplexity and higher accuracy compared to modern recurrent models and standard transformers."

Why I like this, as a teacher: it's how learning feels in a classroom. A student updates today's understanding of a formula quickly. Their sense of what physics is updates slowly, over years. Good learning keeps both and lets them talk to each other.

It's early research. But if models are ever going to learn on the job without forgetting, ideas like this are where it starts.

<div class="sources" markdown="1">
## Sources
- [Introducing Nested Learning: A new ML paradigm for continual learning, Google Research, 7 Nov 2025](https://research.google/blog/introducing-nested-learning-a-new-ml-paradigm-for-continual-learning/)
</div>
