---
layout: post
title: "The word \"Wait\""
subtitle: "The s1 paper fine-tuned a model on just 1,000 examples, then made it think longer by adding one word."
date: 2025-02-04 09:00:00 +0530
categories: [Research]
tags: [s1, test-time scaling, reasoning]
---

A paper called "s1: Simple test-time scaling" came out on arXiv on 31 January. Authors include Niklas Muennighoff and Fei-Fei Li.

The recipe is surprisingly short.

1. Collect 1,000 hard questions with worked reasoning. They call this set s1K.
2. Fine-tune an existing open model, Qwen2.5-32B-Instruct, on those 1,000 examples.
3. At answer time, control how long it thinks. To stop it early, cut it off. To make it think longer, when it tries to stop, append the word "Wait."

They call step 3 "budget forcing." With it, the model's score on the AIME 2024 maths competition went from 50% to 57%. They report that their model beats OpenAI's o1-preview on competition maths by up to 27%.

One thousand examples. Not a million.

Why this matters: after DeepSeek, everyone wondered how expensive it really is to make a model reason. This paper suggests the basic behaviour can be unlocked with a small, carefully chosen dataset.

And the "Wait" trick is the best teaching lesson of the week. When a student rushes to an answer, the most useful thing a teacher can say is often just: wait. Check that step again.

Turns out models benefit from the same advice.

<div class="sources" markdown="1">
## Sources
- [s1: Simple test-time scaling, arXiv 2501.19393](https://arxiv.org/abs/2501.19393)
- [simplescaling/s1 on GitHub](https://github.com/simplescaling/s1)
</div>
