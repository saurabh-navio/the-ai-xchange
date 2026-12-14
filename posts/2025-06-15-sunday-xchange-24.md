---
layout: post
title: "Sunday Xchange: cheaper, slower, bigger"
subtitle: "WWDC, an 80% o3 price cut, o3-pro, Altman's essay, Mistral's first reasoning model, Hollywood v Midjourney and Meta's Scale deal."
date: 2025-06-15 09:00:00 +0530
categories: [Xchange]
tags: [roundup]
---

**The week in five lines**

- Apple opened its on-device model to developers with the Foundation Models framework.
- OpenAI cut o3's price by 80% and launched o3-pro, which is slower and costs more.
- Disney and NBCUniversal sued Midjourney over their characters.
- Meta is paying $14.3 billion for 49% of Scale AI, and Alexandr Wang is joining Meta.
- Sam Altman published "The Gentle Singularity".

**Also this week:** Mistral released Magistral, its first reasoning model. Meta released V-JEPA 2, a world model trained on video. Nvidia announced partnerships with European model builders at GTC Paris. More on each this week.

**The pattern:** AI is splitting into speeds. A free model on your phone. A cheap fast model in the cloud. A slow, expensive model for hard problems. A year ago we talked about "the model". Now we pick a speed and a price for each job.

**One repo:** facebookresearch/vjepa2. Meta's world-model code and checkpoints from 300M to 1B parameters, plus V-JEPA 2-AC, a version post-trained on a small amount of robot data. Most of it is under the MIT licence.

**One paper:** "Magistral" (arXiv 2506.10910). Mistral explains how it trained its reasoning model with pure reinforcement learning, without distilling from other companies' reasoning models. Medium is built on Mistral Medium 3. They also describe how they made the model reason in the user's language. That last part matters a lot to anyone outside the English-speaking world.

**One person:** Alexandr Wang. He built Scale AI into a company Meta valued at more than $29 billion, and now he's leaving it to build superintelligence at Meta. Few people have had a bigger week.

<div class="sources" markdown="1">
## Sources
- [Apple supercharges its tools and technologies for developers, Apple Newsroom, 9 Jun 2025](https://www.apple.com/newsroom/2025/06/apple-supercharges-its-tools-and-technologies-for-developers/)
- [o3 price drop, Simon Willison, 10 Jun 2025](https://simonwillison.net/2025/Jun/10/o3-price-drop/)
- [o3-pro, Simon Willison, 10 Jun 2025](https://simonwillison.net/2025/Jun/10/o3-pro/)
- [Disney and NBC Universal take 'copyright free-rider' Midjourney to court over alleged plagiarism, SiliconANGLE, 11 Jun 2025](https://siliconangle.com/2025/06/11/disney-nbc-universal-take-copyright-free-rider-midjourney-court-alleged-plagiarism/)
- [Meta ramps up AI efforts by paying $14.3 billion for 49% of Scale, Fortune, 13 Jun 2025](https://fortune.com/2025/06/13/meta-scale-ai-alexandr-wang-superintelligence-team/)
- [The Gentle Singularity, Sam Altman, 10 Jun 2025](https://blog.samaltman.com/the-gentle-singularity)
- [Magistral, Mistral AI, 10 Jun 2025](https://mistral.ai/news/magistral)
- [Magistral, arXiv, 12 Jun 2025](https://arxiv.org/abs/2506.10910)
- [vjepa2, GitHub](https://github.com/facebookresearch/vjepa2)
</div>
