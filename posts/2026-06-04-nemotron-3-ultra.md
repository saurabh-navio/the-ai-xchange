---
layout: post
title: "Nemotron 3 Ultra: NVIDIA's biggest open model, built for long-running agents"
subtitle: "550 billion parameters, 55 billion active, and a one million token context."
date: 2026-06-04 09:00:00 +0530
categories: [Open Source]
tags: [nvidia, nemotron, open-weights, agents]
---

Today NVIDIA released Nemotron 3 Ultra on Hugging Face.

What the model page says:

- **Size:** 550 billion parameters in total, 55 billion active at a time.
- **Design:** a hybrid that mixes Mamba-2 layers, mixture-of-experts layers and attention, plus multi-token prediction for faster output.
- **Context:** up to one million tokens.
- **Licence:** the OpenMDW License, which allows commercial and non-commercial use.
- **Languages:** includes English, Hindi, Japanese, Korean, Chinese and several European languages.
- **Reported scores:** 70.7 on SWE-Bench Verified, 87.0 on GPQA without tools, and 94.7 on the RULER long-context test at one million tokens.
- **Purpose:** complex agent workflows, long documents and retrieval systems. Reasoning can be switched on or off.

Two things stand out.

First, the hybrid design. Mamba-style layers handle very long sequences more cheaply than attention alone. Mixing them in is one of the more interesting engineering bets of the year, and NVIDIA is releasing a very large model built that way, openly.

Second, Hindi is on the list. It's good to see an Indian language in the core set of a frontier-scale open model, not added later.

NVIDIA has a clear reason to release strong open models: every one of them runs best on NVIDIA hardware. That doesn't make the gift less useful. Researchers and companies get a serious model they can study, adapt and run themselves.

<div class="sources" markdown="1">
## Sources
- [NVIDIA-Nemotron-3-Ultra-550B-A55B-BF16, NVIDIA on Hugging Face, 4 Jun 2026](https://huggingface.co/nvidia/NVIDIA-Nemotron-3-Ultra-550B-A55B-BF16)
</div>
