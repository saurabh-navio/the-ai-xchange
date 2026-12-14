---
layout: post
title: "DeepSeek V4.1 Flash sees images and adds a separate memory"
subtitle: "A 552B backbone, 196B of conditional memory, and only 8B to 16B parameters active per token."
date: 2026-09-14 09:00:00 +0530
categories: [Open Source]
tags: [deepseek, open-weights, multimodal]
---

DeepSeek released V4.1 Flash last week. ThursdAI covered it on 10 September.

From the Hugging Face page:

- **Size:** a 552B backbone plus 196B of what DeepSeek calls Engram conditional memory, 763B in all.
- **Active:** 8B parameters per token while reading the prompt and 16B while writing, with 6 of 384 experts chosen per token.
- **Multimodal:** it reads images and text natively and writes text.
- **Context:** up to one million tokens.
- **Licence:** MIT.
- **DeepSeek's numbers:** GPQA Diamond 90.9, Terminal-Bench 2.1 at 90.6, DeepSWE 74.2 and HLE with tools 63.9.

As this blog has covered, DeepSeek's V4 Pro 0813 jumped on agent tests last month. This Flash model posts even higher DeepSWE and Terminal-Bench numbers than that one while activating far fewer parameters per token.

The separate memory is the idea to watch. Two weeks ago Qwen's Flash-Next preview added n-gram embeddings. Now DeepSeek adds a conditional memory. Both point the same way: store common knowledge in a cheap lookup and save the expensive thinking parts of the model for reasoning.

Humans do this too. A good student doesn't derive the value of g every time. They remember it and spend their effort on the problem.

An MIT-licensed model that sees images, reads a million tokens and runs with 8B to 16B active parameters is very attractive for Indian startups building document tools. The hardware to hold all 763B parameters is still the catch.

<div class="sources" markdown="1">
## Sources
- [DeepSeek-V4.1-Flash, DeepSeek on Hugging Face](https://huggingface.co/deepseek-ai/DeepSeek-V4.1-Flash)
- [September 2026 AI Releases, ThursdAI](https://thursdai.news/releases/2026-09)
- [DeepSeek-V4-Pro-0813, DeepSeek on Hugging Face](https://huggingface.co/deepseek-ai/DeepSeek-V4-Pro-0813)
- [Qwen3.8-Flash-Next, Qwen on Hugging Face](https://huggingface.co/Qwen/Qwen3.8-Flash-Next)
</div>
