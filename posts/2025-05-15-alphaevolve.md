---
layout: post
title: "AlphaEvolve improves the machine it runs on"
subtitle: "DeepMind's coding agent found faster algorithms, saved 0.7% of Google's compute, and beat a matrix trick from 1969."
date: 2025-05-15 09:00:00 +0530
categories: [Research]
tags: [Google DeepMind, Gemini, algorithms, maths]
featured: true
---

This is the most interesting research result I have read this month.

Google DeepMind introduced **AlphaEvolve**, an agent that uses Gemini models to write code, tests each idea automatically, keeps the best ones and evolves them further. The numbers from DeepMind's post:

- A better scheduling heuristic for Google's data centres now recovers about **0.7% of Google's worldwide compute**. It has been in production for over a year.
- A change to the hardware design language (Verilog) of an upcoming **TPU**.
- A **23% speedup** on a key kernel, which cut **Gemini's training time by 1%**. It also sped up a FlashAttention kernel by up to **32.5%**.
- It found a way to multiply **4x4 complex matrices with 48 multiplications**, improving on Strassen's 1969 algorithm for this case.
- On **over 50 open maths problems**, it matched the best known answers about 75% of the time and improved on them about 20% of the time. One example: a new lower bound for the kissing number in 11 dimensions, with **593** spheres.

Read that list again. The AI made the chips better, the data centres more efficient, and the training of the AI itself faster. It is a small loop, but it is a loop.

As a maths teacher, the Strassen result gives me goosebumps. Students learn matrix multiplication as a fixed recipe. People have been trying to do it with fewer steps for over fifty years. A machine just found a new way for one case.

The key design idea is the automatic checker. AlphaEvolve only works where you can score an answer quickly and objectively. That limits it. But maths, chip design and code are full of such problems.

0.7% sounds small. At Google's scale it is a lot of computers you no longer need to buy.

<div class="sources" markdown="1">
## Sources
- [AlphaEvolve: A Gemini-powered coding agent for designing advanced algorithms, Google DeepMind, 14 May 2025](https://deepmind.google/discover/blog/alphaevolve-a-gemini-powered-coding-agent-for-designing-advanced-algorithms/)
</div>
