---
layout: post
title: "Kimi K2 Thinking: a trillion-parameter open model that keeps going"
subtitle: "Moonshot AI's new reasoning model can make hundreds of tool calls in a row. The weights are downloadable."
date: 2025-11-07 09:00:00 +0530
categories: [Open Source]
tags: [Moonshot AI, Kimi, open weights, China, agents]
---

Yesterday the Chinese lab Moonshot AI released Kimi K2 Thinking, and the people who test models for a living got excited.

The basics, as Simon Willison summarised them: one trillion parameters in total, in a mixture-of-experts design where 32 billion are active at a time. A 256k context window. The files on Hugging Face are 594GB, smaller than the original Kimi K2 because of a new INT4 quantization. The licence is a modified MIT licence, which Simon calls "not quite open source".

The headline feature is stamina. Moonshot says the model keeps "stable tool-use across 200–300 sequential calls." That's the core skill for an agent that searches, reads, runs code and searches again.

On Moonshot's own charts it beats GPT-5 and Claude Sonnet 4.5 Thinking on agentic reasoning and search tests, though not on coding. Artificial Analysis, an independent tester, measured 93% on one agent benchmark, which it called "the highest score we have independently measured."

Simon asked the question everyone was asking: "Could this be the first open weight model that's competitive with the latest from OpenAI and Anthropic?"

I don't know yet. Benchmarks are a trailer, not the film. But I keep noticing a pattern this year on this blog: one strong open model from a Chinese lab after another, and now Kimi. The open models aren't just catching up on chat. They're catching up on agents, which was supposed to be the moat.

For students and small teams, that means the ability to study how a frontier-class agent works, by downloading it, is no longer theoretical.

<div class="sources" markdown="1">
## Sources
- [Kimi K2 Thinking, Simon Willison, 6 Nov 2025](https://simonwillison.net/2025/Nov/6/kimi-k2-thinking)
</div>
