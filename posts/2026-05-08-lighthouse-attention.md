---
layout: post
title: "Lighthouse Attention: a cheaper way to train on long text"
subtitle: "A new paper compresses attention during training, then switches back to normal at the end."
date: 2026-05-08 09:00:00 +0530
categories: [Research]
tags: [papers, attention, long-context, training]
---

A paper posted to arXiv yesterday, "Long Context Pre-Training with Lighthouse Attention," by Bowen Peng, Subho Ghosh and Jeffrey Quesnelle, tackles one of the oldest problems in language models.

The problem: attention, the mechanism that lets each word look at every other word, gets slow and memory-hungry as text gets longer. Double the length, and the work roughly quadruples.

What the paper proposes:

- **Compress, attend, expand:** squeeze the sequence into a smaller hierarchy, run ordinary attention on that, then expand it back.
- **Keep the order:** the compression respects left-to-right order, which language models need.
- **Simple training:** the selection step doesn't need gradients, so there's no complicated custom backward pass.
- **Training only:** most of training uses Lighthouse Attention, then a short final phase switches to full attention, so you end up with a standard model.
- **Results:** in early, small-scale experiments, the authors report faster total training and a lower final loss than training with full attention throughout.

The "training only" part is the clever bit. Many speed-up tricks change the final model, which then needs special software to run. This one is scaffolding. You use it while building, then take it down.

That reminds me of how I teach long derivations. First we work with a simplified picture to see the shape of the argument. Then, at the end, we put back the full detail and check that nothing broke.

The authors are clear that these are preliminary, small experiments. Big claims need big runs. But cheaper long-context training is exactly what this year's million-token models need.

<div class="sources" markdown="1">
## Sources
- [Long Context Pre-Training with Lighthouse Attention, arXiv, 7 May 2026](https://arxiv.org/abs/2605.06554)
</div>
