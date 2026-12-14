---
layout: post
title: "Reflection's Beam: a 501B open model, with weights promised this month"
subtitle: "Big claims on coding, a focus on efficiency, and Apache 2.0 for the weights."
date: 2026-10-06 09:00:00 +0530
categories: [Open Source]
tags: [reflection, open-weights, coding]
---

Reflection AI introduced Beam yesterday, a 501 billion parameter open-weight model for coding, reasoning and agent work.

**What Reflection says:**

- **Size:** 501 billion total, 23 billion active per token.
- **Training:** 23.8 trillion tokens on 6,144 NVIDIA GB300 GPUs in under four weeks, then four weeks of reinforcement learning on 10,500 GB300s.
- **Scores:** 80.9 on SWE-Bench Verified, 80.1 on Terminal Bench v2.1, 44.4 on DeepSWE v1.1.
- **Licence:** Apache 2.0 for the weights, with weights, a technical report and a model card due later in October.
- **Today:** a waitlist on Reflection's API while red-teaming finishes.

Reflection is honest about where Beam stands. It says Kimi K3 is still ahead on raw capability, and Beam's advantage is efficiency, using three to four times less inference compute than GLM-5.2 on hard reasoning tests.

Two things to keep in mind. These are the company's own numbers, and the weights aren't out yet. I'll believe "open" when I can download it.

But the framing is right. The open model race is no longer about who's biggest. It's about who's cheapest to run at a given quality. For a startup in Bangalore paying for GPUs by the hour, a model that needs a third of the compute is worth more than one that scores two points higher.

Reflection's tagline is "make intelligence open and accessible to all." The weights will show whether they mean it.

<div class="sources" markdown="1">
## Sources
- [Introducing Beam: Reflection's 501B open-weight model, Reflection AI, 5 Oct 2026](https://reflection.ai/beam)
</div>
