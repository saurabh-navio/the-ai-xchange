---
layout: post
title: "Qwen3.5 and the new argument about attention"
subtitle: "The question used to be dense or mixture of experts. Now it's how a model pays attention."
date: 2026-02-27 09:00:00 +0530
categories: [Research]
tags: [qwen, architecture, attention, open-weights]
---

Last week Alibaba released Qwen3.5 with open weights, and the most useful thing I read about it was a Hugging Face post by Maxime Labonne with a great title: "Nobody Agrees on Attention Anymore".

The facts first, from SiliconANGLE and that post:

- **Size:** 397 billion parameters in total, with 17 billion active for each token.
- **Inputs:** text and images, natively, and 201 languages and dialects.
- **The design:** three layers of Gated DeltaNet, a form of linear attention, for every one layer of full attention.
- **The result:** Labonne says it beats Alibaba's own Qwen3-Max-Thinking across the board, despite being much smaller.

Now the interesting part. Full attention compares every word with every other word. Double the text, and the work roughly quadruples. That's why long contexts are expensive. Linear attention keeps a running summary instead, so the cost grows in step with the length.

Labonne's point is that labs have quietly split on this. Kimi K2.5 uses Multi-head Latent Attention. GLM-5 adds DeepSeek's sparse attention on top. MiniMax-M2.5 sticks with full attention. Qwen mixes linear and full. A year ago everyone argued about mixture of experts versus dense models. That argument is mostly settled. This is the new one.

For my physics students, here's the analogy. Full attention is solving every pair of forces in a system. Linear attention is tracking the net force as you go. You lose detail but gain speed. The art is knowing when you need the detail, and Qwen's answer is: one layer in four.

<div class="sources" markdown="1">
## Sources
- [Alibaba releases multimodal Qwen3.5 mixture of experts model, SiliconANGLE, 16 Feb 2026](https://siliconangle.com/2026/02/16/alibaba-releases-multimodal-qwen3-5-mixture-experts-model/)
- [Qwen3.5: Nobody Agrees on Attention Anymore, Hugging Face, 17 Feb 2026](https://huggingface.co/blog/mlabonne/qwen35)
</div>
