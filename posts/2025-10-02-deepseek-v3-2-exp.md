---
layout: post
title: "DeepSeek cuts its prices in half again"
subtitle: "V3.2-Exp tries a new kind of attention that makes long documents cheaper to process, and the weights are open."
date: 2025-10-02 09:00:00 +0530
categories: [Open Source]
tags: [DeepSeek, open models, attention, pricing, China]
---

DeepSeek released **DeepSeek-V3.2-Exp**, an experimental model built on V3.1-Terminus. From DeepSeek:

- It introduces **DeepSeek Sparse Attention (DSA)**, meant to make training and inference faster and cheaper on long context.
- On benchmarks it performs **on par with V3.1-Terminus**.
- **API prices dropped by more than 50%**, effective immediately.
- The **weights are on Hugging Face**, the technical report is on GitHub, and key GPU kernels are open too.

Quick explainer, because "sparse attention" sounds scarier than it is.

When a language model reads, each word looks back at the words before it to decide what matters. In a normal model, every word looks at every earlier word. For a short message, fine. For a 100-page document, that's a huge number of comparisons, and the cost grows much faster than the length.

Sparse attention says: don't look at everything. Pick the parts that are likely to matter and focus there. It's what a good student does with a textbook before an exam. You don't reread every line. You know where to look.

The interesting part is that DeepSeek says quality stayed the same while the price fell by half. If that holds up in real use, long documents, long codebases and long chats all get cheaper.

This is DeepSeek's pattern by now. They don't always have the best model. They keep showing that good models can be much cheaper than people assumed, and they publish how they did it. That pushes the whole industry.

<div class="sources" markdown="1">
## Sources
- [Introducing DeepSeek-V3.2-Exp, DeepSeek, 29 Sep 2025](https://api-docs.deepseek.com/news/news250929)
</div>
