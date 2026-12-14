---
layout: post
title: "Open weights aren't all the same: read the licence first"
subtitle: "Apache 2.0, MIT, and custom licences, explained for people who just want to build something."
date: 2026-10-21 09:00:00 +0530
categories: [Xchange]
tags: [opinion, open-weights, licences]
---

This is an opinion post.

This month has been full of open models: Kolibri, Beam, Mistral Large 4, Muse Spark Open. They're all called "open." Their licences are very different, and that matters if you want to build a business.

Here's a plain guide. I'm not a lawyer, so treat it as a starting point, not advice.

**Apache 2.0** (Kolibri, and Beam once its weights land). Very permissive. You can use, change and sell products built on it. You keep the licence notice and some attribution. For most small companies, this is the easiest.

**MIT** (DeepSeek's recent releases). Also very permissive, and even shorter.

**Custom licences** (Mistral's "Ecosystem Open-Weight," Meta's Muse Model License). These come with conditions written by the company. Meta describes its terms as "limited commercial terms." Conditions can include limits on company size, uses, or who you can compete with. They can be fine. You just have to read them.

My rule, from running small businesses: never build your main product on something you don't fully understand the terms of. I once signed a shop lease without reading the clause about renovations. It cost me three months.

**Three questions to ask before you pick an open model:**

- Can I use it commercially, at my size, for my use?
- Can I change it and keep my changes private?
- Can the company change the terms later for versions I already have?

If you can't answer all three, ask someone who can before you write a line of code.

<div class="sources" markdown="1">
## Sources
- [Kolibri-1, Aleph Alpha on Hugging Face](https://huggingface.co/Aleph-Alpha/kolibri-1)
- [Introducing Beam: Reflection's 501B open-weight model, Reflection AI, 5 Oct 2026](https://reflection.ai/beam)
- [Mistral Large 4, Mistral AI, 6 Oct 2026](https://mistral.ai/news/mistral-large-4/)
- [Introducing Muse Spark Open, The Most Capable US Open-Weight Model to Date, Meta, 15 Oct 2026](https://research.meta.ai/blog/muse-spark-open)
- [DeepSeek-V4.1-Flash, DeepSeek on Hugging Face](https://huggingface.co/deepseek-ai/DeepSeek-V4.1-Flash)
</div>
