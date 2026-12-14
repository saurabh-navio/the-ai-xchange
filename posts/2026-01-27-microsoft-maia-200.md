---
layout: post
title: "Microsoft's Maia 200 is built for one job: answering"
subtitle: "A 3nm inference chip with 216GB of memory, already running in Iowa and set to serve GPT-5.2."
date: 2026-01-27 09:00:00 +0530
categories: [Launches]
tags: [Microsoft, chips, inference, Azure]
---

Yesterday Microsoft announced Maia 200, its second in-house AI accelerator, in a post by Scott Guthrie, who runs its cloud and AI group.

The specs, from Microsoft:

- **Made on** TSMC's 3-nanometre process, with over 140 billion transistors.
- **Memory:** 216GB of HBM3e at 7 terabytes a second, plus 272MB of on-chip SRAM.
- **Speed:** over 10 petaFLOPS at FP4 and over 5 at FP8, within 750 watts.
- **Claims:** three times the FP4 performance of Amazon's third-generation Trainium, FP8 performance above Google's seventh-generation TPU, and 30% better performance per dollar than the latest hardware in Microsoft's fleet.
- **Where:** live in the US Central region near Des Moines, with Arizona next.
- **What runs on it:** models including OpenAI's GPT-5.2, for Microsoft Foundry and Microsoft 365 Copilot. Microsoft's superintelligence team will use it for synthetic data and reinforcement learning.
- **For developers:** an SDK preview with PyTorch support and a Triton compiler.

The word in the title of Microsoft's post is "inference." Not training. Every big cloud now has its own chip, and the jobs they're targeting are the same: serving answers cheaply, millions of times a minute.

This is the third inference story on this blog in a month, after Nvidia and Groq and OpenAI and Cerebras. Training a model is a one-time expense. Answering questions for hundreds of millions of people is a bill that never stops. Whoever makes that bill smaller wins a lot.

Notice too that Microsoft compares itself to Amazon and Google, not Nvidia. That's tactful. It's also telling.

<div class="sources" markdown="1">
## Sources
- [Maia 200: The AI accelerator built for inference, Microsoft, 26 Jan 2026](https://blogs.microsoft.com/blog/2026/01/26/maia-200-the-ai-accelerator-built-for-inference/)
- [OpenAI signs deal, reportedly worth $10 billion, for compute from Cerebras, TechCrunch, 14 Jan 2026](https://techcrunch.com/2026/01/14/openai-signs-deal-reportedly-worth-10-billion-for-compute-from-cerebras/)
- [Nvidia to license AI chip challenger Groq's tech and hire its CEO, TechCrunch, 24 Dec 2025](https://techcrunch.com/2025/12/24/nvidia-acquires-ai-chip-challenger-groq-for-20b-report-says/)
</div>
