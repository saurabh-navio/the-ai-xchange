---
layout: post
title: "Why AI makes things up: it was trained to guess"
subtitle: "OpenAI's hallucination paper explains it with an idea every student knows: on a multiple-choice test, a blank answer always scores zero."
date: 2025-09-08 09:00:00 +0530
categories: [Research]
tags: [OpenAI, hallucination, evaluation, research]
featured: true
---

OpenAI published research on **why language models hallucinate**, and the explanation is simple enough to teach in a classroom. From OpenAI:

- Standard training and evaluation "reward guessing over acknowledging uncertainty."
- The analogy: a **multiple-choice test**. If you don't know the answer, guessing might score a point. Leaving it blank "guarantees a zero."
- So models learn to guess confidently instead of saying "I don't know."
- An example: asked for the title of one of the authors' PhD dissertation, a chatbot "confidently produced three different answers—none of them correct."

The most striking part is a table comparing two OpenAI models on the SimpleQA test:

- **gpt-5-thinking-mini:** declined to answer **52%** of the time, was right **22%**, was wrong **26%**.
- **o4-mini:** declined **1%**, was right **24%**, was wrong **75%**.

The older model scores slightly higher on accuracy. But it's wrong three times as often, because it almost never says "I don't know." If you only measure accuracy, the worse model looks better.

The fix OpenAI proposes: "Penalize confident errors more than you penalize uncertainty," and give partial credit for honest uncertainty. And not just in one special test, but in the main benchmarks everyone uses.

As a teacher of JEE and NEET students, I laughed when I read this. **Negative marking** exists for exactly this reason. Without it, students guess on everything. With it, they learn to judge how sure they are. Indian entrance exams have been fighting hallucination for decades.

Two lessons:

**For AI users:** a model that sometimes says "I'm not sure" is more trustworthy, not less.

**For students:** learning to say "I don't know this yet" is a skill. It's what separates real understanding from confident guessing, in people and machines alike.

<div class="sources" markdown="1">
## Sources
- [Why language models hallucinate, OpenAI, 5 Sep 2025](https://openai.com/index/why-language-models-hallucinate/)
</div>
