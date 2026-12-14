---
layout: post
title: "DeepSeek updates V4.1 Flash and open-sources its inference engine"
subtitle: "Flash-1017 jumps on Terminal-Bench, and DeepInfer arrives under Apache 2.0."
date: 2026-10-26 09:00:00 +0530
categories: [Open Source]
tags: [deepseek, open-weights, inference]
---

DeepSeek released two things worth knowing about this month: an update to its V4.1 Flash model, and the inference engine it says powers its own production services.

**DeepSeek-V4.1-Flash-1017:**

- **What changed:** a "minor update" with better reasoning, coding, agent and vision scores, plus shorter outputs and faster tasks, which lowers cost.
- **Terminal-Bench 4.0:** 42.3, up from 31.2.
- **Humanity's Last Exam without tools:** 42.6, up from 36.8.
- **Size and licence:** 763 billion parameters, MIT licence.

**DeepInfer:**

- **What it is:** an open-source inference framework, Apache 2.0. The release covers offline inference and leaves out some serving parts, like a KV cache system and load balancing.
- **Hardware:** NVIDIA SM100 GPUs and Huawei Ascend 950 chips.
- **Features:** optimised kernels, speculative decoding, deterministic sampling and structured outputs.

A "minor update" that improves a coding test by eleven points tells you how fast this field moves. Last year that would have been a new model with a new name.

DeepInfer is the more interesting release. Models get the headlines, but the software that runs them decides the cost. Publishing it means other teams can learn the tricks.

The Huawei Ascend support is also worth noting. An open engine that runs well on both NVIDIA and Huawei chips makes it easier for teams to choose hardware based on price and availability.

For Indian startups running open models on rented GPUs, every efficiency trick is money saved. Read the code even if you never run it.

<div class="sources" markdown="1">
## Sources
- [DeepSeek-V4.1-Flash-1017, DeepSeek on Hugging Face](https://huggingface.co/deepseek-ai/DeepSeek-V4.1-Flash-1017)
- [DeepInfer, DeepSeek on GitHub](https://github.com/deepseek-ai/DeepInfer)
</div>
