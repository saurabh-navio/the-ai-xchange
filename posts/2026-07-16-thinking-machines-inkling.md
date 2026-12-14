---
layout: post
title: "Thinking Machines releases Inkling, a 975 billion parameter open model"
subtitle: "Text, images and audio in one model, built as a base for others to customise."
date: 2026-07-16 09:00:00 +0530
categories: [Open Source]
tags: [thinking-machines, open-weights, multimodal]
---

Yesterday Thinking Machines Lab released Inkling, its first open-weights model.

What Thinking Machines says:

- **Size:** 975 billion parameters in total, 41 billion active.
- **Context:** up to one million tokens.
- **Training:** 45 trillion tokens of text, images, audio and video.
- **Inputs:** it reasons natively over text, images and audio.
- **Effort setting:** you can adjust how hard it thinks to balance cost and quality.
- **Scores it reports:** 77.6% on SWE-bench Verified, 87.2% on GPQA Diamond and 97.1% on AIME 2026.
- **Positioning:** the lab says plainly that Inkling is not the strongest model overall. Its value is as an efficient, multimodal open base for customisation.
- **Where to get it:** full weights on Hugging Face, fine-tuning through the lab's Tinker service, and several third-party APIs. A smaller Inkling-Small preview has 276 billion parameters with 12 billion active.

As this blog covered in May, Thinking Machines' earlier research was about models that listen and speak at once. Inkling is a different kind of release: a big, open foundation for others to build on.

"Not the strongest model overall" is an unusual thing for a lab to write on launch day. I respect it. It tells builders exactly what Inkling is for: a starting point you can shape, not a finished product.

The audio input matters for anyone building voice tools. A strong open base that already understands speech saves a lot of work.

<div class="sources" markdown="1">
## Sources
- [Inkling: Our Open-Weights Model, Thinking Machines Lab, 15 Jul 2026](https://thinkingmachines.ai/news/introducing-inkling)
- [Interaction Models: A Scalable Approach to Human-AI Collaboration, Thinking Machines Lab, 11 May 2026](https://thinkingmachines.ai/blog/interaction-models)
</div>
