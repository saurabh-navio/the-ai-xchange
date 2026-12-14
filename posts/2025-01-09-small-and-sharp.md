---
layout: post
title: "Small and sharp"
subtitle: "Microsoft put Phi-4, a 14-billion-parameter model, on Hugging Face under the MIT licence."
date: 2025-01-09 09:00:00 +0530
categories: [Open Source]
tags: [Microsoft, Phi-4, small models, Hugging Face]
---

Yesterday Microsoft made Phi-4 downloadable on Hugging Face. Until now it was only on Azure.

The facts from the model card: 14 billion parameters, MIT licence, a 16,000-token context window, trained on 9.8 trillion tokens over 21 days on 1,920 H100 GPUs.

Microsoft says that in its own tests Phi-4 beat Meta's Llama 3.3 70B, a model five times its size, on the GPQA science benchmark and on the MATH benchmark.

Treat a company's own benchmark with care. But the direction is clear, and it is the opposite of yesterday's eighty-billion-dollar story. At the top, models are getting bigger and data centres hungrier. Underneath, small models are getting sharp.

The model card says Phi-4 was built on a blend of synthetic "textbook-like" data, filtered websites and academic books. Quality over volume. Any teacher will recognise that idea. Ten well-chosen problems beat a hundred random ones.

Why should you care? A 14B model can run on a decent workstation. The MIT licence means you can build a product on it without a legal headache. For a school that wants a maths helper that never sends student data to the cloud, this is the kind of model you start with.

Big models get the headlines. Small models get deployed.

<div class="sources" markdown="1">
## Sources
- [Phi-4 model card, Hugging Face](https://huggingface.co/microsoft/phi-4)
- [Microsoft open-sources Phi-4, SiliconANGLE, 8 Jan 2025](https://siliconangle.com/2025/01/08/microsoft-open-sources-phi-4-small-language-model)
</div>
