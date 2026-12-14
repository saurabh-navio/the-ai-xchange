---
layout: post
title: "Nvidia goes open: Nemotron 3 models and the company behind Slurm"
subtitle: "A 30B model out now, 100B and 500B versions next year, three trillion tokens of training data, and the company behind the scheduler on most top supercomputers."
date: 2025-12-16 09:00:00 +0530
categories: [Open Source]
tags: [NVIDIA, Nemotron, open models, Slurm, HPC]
---

Nvidia had a busy Monday.

First, **Nemotron 3**, a family of open models:

- **Nano:** about 30 billion parameters, up to 3 billion active per token. Available now, with a 1-million-token context window and up to 4x the throughput of Nemotron 2 Nano.
- **Super** (about 100B) and **Ultra** (about 500B) are expected in the first half of 2026.
- Nvidia also released about **three trillion tokens** of pretraining, post-training and reinforcement learning data, plus NeMo Gym, NeMo RL and NeMo Evaluator.
- Early adopters include Cursor, Perplexity, ServiceNow, Palantir, CrowdStrike and Zoom.

"Open innovation is the foundation of AI progress," said Jensen Huang.

Second, Nvidia bought **SchedMD**, the company behind Slurm. Slurm is the open source scheduler that decides which job runs on which machine in a cluster. It runs on more than half of the top 10 and top 100 supercomputers. Nvidia says Slurm stays open and vendor-neutral.

Why would the biggest name in AI chips give away models and data? Because every open model that runs best on Nvidia hardware sells more Nvidia hardware. Same with Slurm. If you control the software that hands out GPU time, you understand better than anyone how GPUs actually get used.

The training data release is the part I'd celebrate. Models with open weights are useful. Models with open data are teachable. A university lab, maybe one in India with modest compute, can now study how a modern model is trained, not just poke at the finished thing.

Nvidia was the shovel seller of the AI gold rush. Now it's also publishing the map.

<div class="sources" markdown="1">
## Sources
- [NVIDIA Debuts Nemotron 3 Family of Open Models, NVIDIA Newsroom, 15 Dec 2025](https://nvidianews.nvidia.com/news/nvidia-debuts-nemotron-3-family-of-open-models)
- [NVIDIA Acquires Open-Source Workload Management Provider SchedMD, NVIDIA Blog, 15 Dec 2025](https://blogs.nvidia.com/blog/nvidia-acquires-schedmd)
</div>
