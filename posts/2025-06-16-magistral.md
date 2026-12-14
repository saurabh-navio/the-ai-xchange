---
layout: post
title: "Mistral learns to reason, in many languages"
subtitle: "Magistral is Mistral's first reasoning model. The small version is open under Apache 2.0, and it can think in the user's language."
date: 2025-06-16 09:00:00 +0530
categories: [Open Source]
tags: [Mistral, reasoning, open weights]
---

Mistral released **Magistral**, which it calls "the first reasoning model by Mistral AI". From the announcement and the paper:

- **Magistral Small** is **24B** parameters and open under **Apache 2.0**.
- **Magistral Medium** is the enterprise version, in preview.
- On AIME 2024, Medium scores **73.6%** (90% with majority voting over 64 tries). Small scores **70.7%** (83.3%).
- It reasons in many languages. Mistral names **English, French, Spanish, German, Italian, Arabic, Russian and Simplified Chinese**.
- With "Flash Answers" in Le Chat, Mistral says Medium gets up to **10x faster** token throughput than most competitors.

The paper adds two details I liked. First, they trained it with **pure reinforcement learning**, without distilling reasoning traces from other companies' models. Second, they worked on making the model's thinking stay in the user's language rather than drifting into English.

That second detail is the one for us.

Most reasoning models think in English, even when you ask in Hindi. The answer may come back in Hindi, but the work happened in a language you didn't use. For a student checking the steps, that's a problem. You want to read the reasoning, not just the conclusion.

A model that shows its working in your language is like a teacher who explains the method on the board in the language of the class. Same maths. Much easier to follow.

Also worth noting: the Apache 2.0 licence. You can use Small commercially, run it yourself, and fine-tune it. Europe's leading AI lab keeps choosing to share its smaller models. That's good for everyone who can't afford the big ones.

<div class="sources" markdown="1">
## Sources
- [Magistral, Mistral AI, 10 Jun 2025](https://mistral.ai/news/magistral)
- [Magistral, arXiv, 12 Jun 2025](https://arxiv.org/abs/2506.10910)
</div>
