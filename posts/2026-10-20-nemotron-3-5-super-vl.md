---
layout: post
title: "NVIDIA's Nemotron 3.5 Super VL opens the weights, the data and the recipe"
subtitle: "A 120B vision-language model with 12B active, plus 40 open vision-language datasets."
date: 2026-10-20 09:00:00 +0530
categories: [Open Source]
tags: [nvidia, nemotron, multimodal]
---

NVIDIA's technical blog introduced Nemotron 3.5 Super VL on 15 October, written by Chris Alexiuk and Chintan Patel.

**What NVIDIA says:**

- **Size:** 120 billion parameters, 12 billion active. It understands text, images, documents and video, and uses tools.
- **What's open:** base, post-trained and compressed checkpoints, plus training recipes, data and reinforcement learning environments. NVIDIA also released 40 vision-language datasets on Hugging Face.
- **Speed:** up to 5 times higher throughput for agent tasks than other open models in its size class, on NVIDIA's own claims.
- **Chart reasoning:** 80.8% on CharXiv, or 84% when it can run Python.
- **Partners:** Ramp reports up to 50% higher throughput and 10 times lower latency for reading receipts.

The part that matters to me is the data. Open weights let you use a model. Open data and recipes let you understand it, and rebuild it for your own needs.

India has mountains of documents that today's models read badly: handwritten forms, old land records, school mark sheets in regional scripts, bills on thin paper. A model that reads documents well, with open recipes for fine-tuning, is exactly what a team here could adapt.

The receipt example is a good one for small businesses. In my food business days, reading supplier bills was hours of work every week. A model that reads them fast and cheaply, on hardware you control, is a real saving.

NVIDIA keeps doing this quietly: releasing not just models, but the means to make them.

<div class="sources" markdown="1">
## Sources
- [NVIDIA Nemotron 3.5 Super VL Powers Specialized Agents with Multimodal Reasoning, NVIDIA Technical Blog, 15 Oct 2026](https://developer.nvidia.com/blog/nvidia-nemotron-3-5-super-vl-powers-specialized-agents-with-multimodal-reasoning/)
</div>
