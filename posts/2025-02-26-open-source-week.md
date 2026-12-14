---
layout: post
title: "Open source week"
subtitle: "DeepSeek is releasing one piece of its internal infrastructure each day this week. Alibaba also open-sourced its Wan 2.1 video models."
date: 2025-02-26 21:00:00 +0530
categories: [Open Source]
tags: [DeepSeek, open source, Alibaba, Wan, video]
---

Last Friday DeepSeek announced it would open-source five code repositories, one a day, starting this week. Three are out:

- **FlashMLA (Monday):** a decoding kernel for NVIDIA's Hopper GPUs. In simple terms, faster code for the step where a model generates text.
- **DeepEP (Tuesday):** a communication library for mixture-of-experts models, the kind that only switch on part of the model for each word.
- **DeepGEMM (today):** a library for fast FP8 matrix multiplication, which DeepSeek says it uses in V3 and R1. It claims over 1,350 FP8 TFLOPS on Hopper GPUs.

This is not a new model. It is the plumbing behind their models. And that is the point. Remember Open-R1, rebuilding R1 because its training code was missing? DeepSeek is now releasing some of how it actually runs things.

Also today, Alibaba Cloud open-sourced Wan 2.1, a set of video generation models in 14B and 1.3B sizes, for text-to-video and image-to-video. Alibaba says the small one can make a 5-second 480p clip on a normal laptop in about four minutes.

My view: when companies give away their infrastructure, it is a bet that the community will build on it, and that their name will become the standard. It is generous and strategic at the same time.

For engineering students: these repositories are a real education in how to make models fast. You will not find this in a textbook yet.

<div class="sources" markdown="1">
## Sources
- [DeepSeek open-sources its technology one after another, GIGAZINE, 26 Feb 2025](https://www.gigazine.net/gsc_news/en/20250226-deepseek-open-source)
- [Alibaba Cloud open sources its AI models for video generation, Alibaba Group](https://www.alibabagroup.com/document-1831486012178563072)
</div>
