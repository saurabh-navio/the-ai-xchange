---
layout: post
title: "Sunday Xchange: chips, loops and coding agents"
subtitle: "The diffusion rule is gone, Saudi Arabia buys Blackwell at scale, AlphaEvolve, SWE-1 and Codex."
date: 2025-05-18 09:00:00 +0530
categories: [Xchange]
tags: [roundup]
---

**The week in five lines**

- The US rescinded the AI Diffusion Rule and warned that using Huawei's Ascend chips can break US export rules.
- Nvidia and Saudi Arabia's HUMAIN announced data centres of up to 500 megawatts, starting with 18,000 GB300 chips.
- DeepMind's AlphaEvolve recovered about 0.7% of Google's compute and found a faster 4x4 complex matrix method.
- Windsurf released its own SWE-1 models, trained for the whole software job.
- OpenAI launched Codex in ChatGPT, an agent that works on coding tasks for up to 30 minutes in the cloud.

**The pattern:** AI working on AI's own supply chain. Governments negotiate the chips. AlphaEvolve improves the data centres, the TPUs and Gemini's training. Coding agents write more of the software around all of it. The machine is starting to help build the machine.

**One repo:** Absolute-Zero-Reasoner, the official code for this week's paper below. It includes the training code, seed data and evaluation scripts, built on Qwen2.5 base models.

**One paper:** "Absolute Zero: Reinforced Self-play Reasoning with Zero Data". The model invents its own coding and maths tasks, a code executor checks them, and it learns from solving them. No human-made training data. The authors report state-of-the-art results against models trained on tens of thousands of curated examples. Same lesson as AlphaEvolve: if you can check answers automatically, the machine can teach itself.

**One person:** Jensen Huang, for "AI, like electricity and internet, is essential infrastructure for every nation." It is a sales line and a policy idea at once, and it is working on both fronts.

<div class="sources" markdown="1">
## Sources
- [Trump administration officially rescinds Biden's AI diffusion rules, TechCrunch, 13 May 2025](https://techcrunch.com/2025/05/13/trump-administration-officially-rescinds-bidens-ai-diffusion-rules/)
- [HUMAIN and NVIDIA announce strategic partnership, NVIDIA, 13 May 2025](https://nvidianews.nvidia.com/news/humain-and-nvidia-announce-strategic-partnership-to-build-ai-factories-of-the-future-in-saudi-arabia)
- [AlphaEvolve, Google DeepMind, 14 May 2025](https://deepmind.google/discover/blog/alphaevolve-a-gemini-powered-coding-agent-for-designing-advanced-algorithms/)
- [Windsurf Wave 9: SWE-1, Windsurf, 15 May 2025](https://devin.ai/blog/windsurf-wave-9-swe-1)
- [OpenAI launches Codex, an AI coding agent, in ChatGPT, TechCrunch, 16 May 2025](https://techcrunch.com/2025/05/16/openai-launches-codex-an-ai-coding-agent-in-chatgpt)
- [Absolute-Zero-Reasoner, GitHub](https://github.com/LeapLabTHU/Absolute-Zero-Reasoner)
- [Absolute Zero: Reinforced Self-play Reasoning with Zero Data, arXiv, 6 May 2025](https://arxiv.org/abs/2505.03335)
</div>
