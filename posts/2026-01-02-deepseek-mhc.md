---
layout: post
title: "DeepSeek opens 2026 with a paper, not a product"
subtitle: "Manifold-Constrained Hyper-Connections, tested up to 27 billion parameters, with the founder's name on it."
date: 2026-01-02 09:00:00 +0530
categories: [Research]
tags: [DeepSeek, paper, architecture, China]
---

Yesterday, on the first day of the year, DeepSeek published a research paper. No model, no app, no price cut. A paper.

It's called Manifold-Constrained Hyper-Connections, or mHC. The South China Morning Post framed it as a push to train bigger models for less.

What the reporting says:

- **The idea** builds on hyper-connections, a design ByteDance researchers proposed in September 2024.
- **The tests** ran on models of 3 billion, 9 billion and 27 billion parameters.
- **The cost**, according to the paper, is "negligible computational overhead."
- **The authors** number 19. Founder Liang Wenfeng is listed last. Zhenda Xie, Yixuan Wei and Huanqi Cao are the lead authors.

A quick picture for anyone who hasn't opened a transformer. Deep networks have shortcut paths that let information skip past layers, so the signal doesn't fade as it travels. Hyper-connections widen that shortcut into several lanes. DeepSeek's version adds a mathematical constraint on how those lanes mix.

Why care about plumbing? Because DeepSeek's whole story has been doing more with less compute. When a lab like that spends New Year's Day publishing an architecture change, it's telling you where its next model's savings might come from.

And the founder's name on a technical paper says something too. This isn't a marketing team's project.

I'll read the full paper this weekend. If you're a student who wants to understand modern models, this is a better holiday read than any launch video.

<div class="sources" markdown="1">
## Sources
- [DeepSeek kicks off 2026 with paper signalling push to train bigger models for less, South China Morning Post via Yahoo](https://tech.yahoo.com/ai/articles/deepseek-kicks-off-2026-paper-093000536.html)
- [Manifold-Constrained Hyper-Connections paper, arXiv 2512.24880](https://arxiv.org/abs/2512.24880)
</div>
