---
layout: post
title: "NVIDIA's Nemotron 3.5 Lightning: 3 billion active parameters, a million-token context"
subtitle: "A small hybrid mixture-of-experts model in 4-bit form, ready for one GPU."
date: 2026-08-13 09:00:00 +0530
categories: [Open Source]
tags: [nvidia, nemotron, open-weights]
---

On Tuesday NVIDIA published Nemotron 3.5 Lightning on Hugging Face, in an NVFP4 version that stores weights in 4 bits.

From the model page:

- **Design:** a hybrid of Mamba-2, mixture-of-experts and attention layers, with multi-token prediction.
- **Size:** 30 billion parameters in total, 3 billion active per token.
- **Context:** up to one million tokens.
- **Licence:** OpenMDW-1.1, which NVIDIA says is ready for commercial use.
- **Hardware:** Blackwell (DGX Spark, GB200, RTX 5090), Hopper and Ampere. DGX Spark or a single H100 is enough.
- **Languages:** English and code, plus Spanish, French, German, Italian and Japanese.
- **NVIDIA's own numbers for the 4-bit version:** MMLU-Pro 81.62, GPQA Diamond 75.57, SWE-bench Verified 52.80. NVIDIA says these sit close to the full-precision version.

As this blog has covered, NVIDIA released the giant Nemotron 3 Ultra in June. Lightning is the other end of the range: small, quick and cheap to run.

Two things stand out. First, 3 billion active parameters means each token costs about as much as a small model while drawing on a larger one. Second, NVIDIA ships it already in 4-bit form, tested, rather than leaving the community to squeeze it down and hope.

One gap for us in India: no Indian languages in the list. For a model aimed at chatbots and agents, that's a real limit for the people I teach.

<div class="sources" markdown="1">
## Sources
- [NVIDIA-Nemotron-3.5-Lightning-30B-A3B-NVFP4, NVIDIA on Hugging Face, 11 Aug 2026](https://huggingface.co/nvidia/NVIDIA-Nemotron-3.5-Lightning-30B-A3B-NVFP4)
- [NVIDIA-Nemotron-3-Ultra-550B-A55B-BF16, NVIDIA on Hugging Face, 4 Jun 2026](https://huggingface.co/nvidia/NVIDIA-Nemotron-3-Ultra-550B-A55B-BF16)
</div>
