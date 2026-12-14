---
layout: post
title: "DeepSeekMath-V2 checks its own proofs, and the weights are free"
subtitle: "Gold-level scores on IMO 2025 and 118 out of 120 on the Putnam, from a model that learns to find its own mistakes."
date: 2025-11-28 09:00:00 +0530
categories: [Research]
tags: [DeepSeek, mathematics, open weights, reasoning]
---

Yesterday DeepSeek released DeepSeekMath-V2, with a paper titled "Towards Self-Verifiable Mathematical Reasoning."

The paper starts with a problem every maths teacher knows. Training models by rewarding correct final answers has worked well on competitions. But, as the authors put it, "correct answers don't guarantee correct reasoning." And for proofs there's no single number to check.

Their approach: first train a verifier, a model that reads a proof and judges whether it holds up. Then use that verifier to train a proof writer that finds and fixes problems in its own proofs before finishing. As the writer gets better, they spend more compute on verification to keep the checker ahead.

The results, from the paper and model card: gold-level scores on IMO 2025 and on the Chinese Mathematical Olympiad 2024, and 118 out of 120 on Putnam 2024 with extra test-time compute.

The model is big, 685 billion parameters, built on DeepSeek-V3.2-Exp-Base. The weights are under the Apache 2.0 licence.

In July, gold-level IMO results came from closed models at OpenAI and Google, as I wrote then. Now a model with that level of result can be downloaded by anyone.

What I love is the idea, not just the score. "Check your own working" is the first thing I tell every student. A proof is only as good as its weakest step. Teaching a model to hunt for its own weak steps is teaching it the habit that separates good mathematicians from lucky ones.

Students preparing for olympiads: read the paper's introduction. It's a clear argument for why reasoning matters more than answers.

<div class="sources" markdown="1">
## Sources
- [DeepSeekMath-V2: Towards Self-Verifiable Mathematical Reasoning, Zhihong Shao et al., arXiv, 27 Nov 2025](https://arxiv.org/abs/2511.22570)
- [DeepSeek-Math-V2 model card, Hugging Face](https://huggingface.co/deepseek-ai/DeepSeek-Math-V2)
- [OpenAI's gold medal performance on the International Math Olympiad, Simon Willison, 19 Jul 2025](https://simonwillison.net/2025/Jul/19/openai-gold-medal-math-olympiad/)
- [Advanced version of Gemini with Deep Think officially achieves gold-medal standard at the International Mathematical Olympiad, Google DeepMind, 21 Jul 2025](https://deepmind.google/discover/blog/advanced-version-of-gemini-with-deep-think-officially-achieves-gold-medal-standard-at-the-international-mathematical-olympiad/)
</div>
