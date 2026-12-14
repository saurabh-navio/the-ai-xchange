---
layout: post
title: "Running a 753-billion-parameter open model on two desk-side machines"
subtitle: "NVIDIA serves GLM-5.3 across two DGX Stations with vLLM. No cloud, no per-token bill."
date: 2026-11-14 09:00:00 +0530
categories: [Open Source]
tags: [nvidia, open-models, glm, local-ai]
---

As this blog covered in August, Z.ai released GLM-5.3 as open weights. It's a 753-billion-parameter model. NVIDIA's Fatima Fall showed yesterday how to run it on two DGX Station machines that sit beside a desk.

**The setup:**

- **Model:** GLM-5.3, 753 billion parameters in total, 40 billion active for each token.
- **Format:** an NVFP4 version of about 464 GB.
- **Hardware:** two DGX Stations, each with a GB300 chip and 252 GB of GPU memory, splitting the model between them.
- **Software:** vLLM, the popular open-source serving engine.

**The speed:**

- About 107.4 tokens per second for a single user.
- A peak of 607.8 tokens per second in total with 16 users at once.

**Why do this?** The post's argument is that local hosting lets you keep sensitive data in your own building and pay no per-token costs.

Think about who in India might want this. A hospital group with patient records. A law firm. A bank's internal tools team. A university lab that runs experiments all night. For them, a frontier-class open model that never leaves the building can be worth more than a faster model in someone else's data centre.

The lesson I take: "open model" and "runs locally" are getting closer together. Not on a laptop yet, at this size. But on two boxes under a desk, yes.

<div class="sources" markdown="1">
## Sources
- [When One GPU Isn't Enough: Serving GLM-5.3 Across Two NVIDIA DGX Stations with vLLM, NVIDIA Technical Blog, 13 Nov 2026](https://developer.nvidia.com/blog/when-one-gpu-isnt-enough-serving-glm-5-3-across-two-nvidia-dgx-stations-with-vllm/)
- [GLM-5.3, Z.ai on Hugging Face](https://huggingface.co/zai-org/GLM-5.3)
</div>
