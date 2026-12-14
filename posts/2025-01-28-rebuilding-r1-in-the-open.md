---
layout: post
title: "Rebuilding R1 in the open"
subtitle: "DeepSeek released Janus-Pro for images and text, and Hugging Face started Open-R1 to rebuild the missing pieces of R1."
date: 2025-01-28 09:00:00 +0530
categories: [Open Source]
tags: [DeepSeek, Janus-Pro, Hugging Face, Open-R1]
---

Two open source stories today, both about DeepSeek.

**Janus-Pro.** DeepSeek released Janus-Pro on 27 January, in 1B and 7B sizes. It is a single model that can both understand images and generate them. The code is under the MIT licence, and the model weights are under DeepSeek's own model licence.

**Open-R1.** Here is the one I find more interesting. DeepSeek released R1's weights, but not its training data or training code. So Hugging Face launched Open-R1, a project to reconstruct the whole pipeline in public, step by step, so anyone can reproduce it.

That gap is worth understanding. "Open weights" means you get the finished model. You can use it and fine-tune it. But you cannot see exactly how it was made. Open-R1 is trying to fill in the recipe.

A classroom way to put it: open weights is the answer sheet. Open data and code is the full working. As any teacher will tell you, the working is where the learning is.

This is the open source community at its best. Someone releases something impressive with gaps. Within days, others start filling the gaps for everyone.

If you are a student who wants to understand how reasoning models really work, follow the Open-R1 repository. It is a free course, taught in public.

<div class="sources" markdown="1">
## Sources
- [Janus and Janus-Pro, deepseek-ai on GitHub](https://github.com/deepseek-ai/Janus)
- [Open-R1: a fully open reproduction of DeepSeek-R1, Hugging Face, 28 Jan 2025](https://huggingface.co/blog/open-r1)
</div>
