---
layout: post
title: "The cheap giant"
subtitle: "DeepSeek-V3's technical report says a 671B-parameter model was trained in 2.788 million H800 GPU hours."
date: 2025-01-02 09:00:00 +0530
categories: [Research]
tags: [DeepSeek, open weights, mixture of experts]
---

Over the holidays, a Chinese lab called DeepSeek published the report for DeepSeek-V3.

The numbers are worth reading twice.

The model has 671 billion parameters, but only about 37 billion are active for any one token. That is the mixture-of-experts trick: a big library, but you only open the few books you need.

It was pretrained on 14.8 trillion tokens. The full training run took 2.788 million H800 GPU hours. The authors say training was stable, with no loss spikes that forced a restart. And they claim it performs close to the leading closed models.

The weights are public on GitHub.

Here is why I care.

For two years the story has been simple. Frontier AI needs American money and American chips, lots of both. DeepSeek trained on H800s, the cut-down chips that could still be sold to China, and shipped something that competes.

That does not mean the giants are finished. It means efficiency is now a weapon. Clever engineering, like their new load-balancing method and predicting several tokens at once, is buying what used to need brute force.

For a student in Bangalore this is good news. When the best ideas are written down and the weights are open, the gap between "watching AI" and "building with AI" shrinks.

Read the abstract. It is one page. You will understand more of it than you think.

<div class="sources" markdown="1">
## Sources
- [DeepSeek-V3 Technical Report, arXiv 2412.19437](https://arxiv.org/abs/2412.19437)
</div>
