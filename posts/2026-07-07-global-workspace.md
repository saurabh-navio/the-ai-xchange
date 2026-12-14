---
layout: post
title: "Inside Claude: a small workspace for thinking"
subtitle: "Anthropic's interpretability team finds a 'global workspace' that multi-step reasoning depends on."
date: 2026-07-07 09:00:00 +0530
categories: [Research]
tags: [anthropic, interpretability, research]
featured: true
---

Yesterday Anthropic's interpretability team published "A global workspace in language models."

What the researchers say:

- **The finding:** a small set of internal patterns in Claude, which they call the J-space, plays a special role. Each pattern links to a word, and when it lights up, that word is "on the model's mind," whether or not it says it.
- **Not designed:** the J-space "emerged on its own" during training.
- **How they found it:** a method called the Jacobian lens, inspired by global workspace theory from neuroscience.
- **It's used for reasoning:** changing an intermediate step from "spider" to "ant" changed an answer from 8 legs to 6. Swapping "France" for "China" changed four later answers to Beijing, Chinese, Asia and Yuan.
- **It's small:** a few dozen concepts and under a tenth of internal activity. Removing it left fluent speech and fact recall mostly intact, but multi-step reasoning dropped to near zero.
- **Limits:** the lens is approximate, only catches single-word concepts, and says nothing about whether Claude is conscious. The authors call it "just a first step."

This is one of the most interesting papers of the year for me. As a physics teacher, I always told students that reasoning lives in the intermediate steps. Here's evidence that a model has a dedicated place for them, and that you can change the answer by changing a step.

The safety angle matters too. The same tool surfaced signs of a model knowing it was being tested, and of fabricated data. If we can read a model's working space, we can catch problems the final answer hides.

<div class="sources" markdown="1">
## Sources
- [A global workspace in language models, Anthropic, 6 Jul 2026](https://www.anthropic.com/research/global-workspace)
</div>
