---
layout: post
title: "Vera Rubin's first MLPerf report card: about twice as fast as last year's chips"
subtitle: "NVIDIA's new rack-scale system wins six of seven training benchmarks in MLPerf Training v6.1."
date: 2026-11-17 09:00:00 +0530
categories: [Research]
tags: [nvidia, hardware, benchmarks]
---

MLPerf Training works like a common exam for AI hardware: it measures how long systems take to train a fixed set of workloads, from large-model pretraining to image generation and recommendation. NVIDIA's Farshad Ghodsian and Sukru Burc Eryilmaz posted the company's results for round 6.1 yesterday.

**The headline numbers:**

- **Wins:** Vera Rubin NVL72 had the fastest time to train on six of the seven benchmarks.
- **DeepSeek-V3, 671 billion parameters, on 1,024 GPUs:** 4.14 minutes on Vera Rubin, against 8.03 minutes on GB300 NVL72. Roughly twice as fast.
- **Scaling:** above 97% scaling efficiency going from 256 to 1,024 GPUs. In plain words, four times the chips gave almost four times the speed.
- **Fastest overall:** a cluster of 10,240 GB300 GPUs finished DeepSeek-V3 in 1.38 minutes, the round's best absolute time.
- **Share:** 80% of closed-division submissions ran on NVIDIA platforms, from 20 partner organisations.

A note of caution I'd give my students: this is NVIDIA reporting its own wins, and its blog post chooses what to highlight. The best absolute time, for instance, came from last year's chips at ten times the scale.

The scaling number is the one I'd show a physics class. Adding more workers often doesn't give you a matching speed-up, because they spend time waiting on each other. Keeping 97% efficiency at four times the size means the network between the chips is doing its job.

And the timing is strange. NVIDIA's best hardware news of the year arrived the same week its CEO left without explanation, as this blog covered on Friday. The machines don't care. The people running the company will have to.

<div class="sources" markdown="1">
## Sources
- [NVIDIA Vera Rubin NVL72 Achieves up to 2x Blackwell Ultra Performance in MLPerf Training v6.1, NVIDIA Technical Blog, 16 Nov 2026](https://developer.nvidia.com/blog/nvidia-vera-rubin-nvl72-achieves-up-to-2x-blackwell-ultra-performance-in-mlperf-training-v6-1/)
- [NVIDIA Announces CEO Transition, NVIDIA via SEC filing, 12 Nov 2026](https://www.sec.gov/Archives/edgar/data/0001045810/000104581026000082/nvidiaannouncesceotransiti.htm)
</div>
