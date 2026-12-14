---
layout: post
title: "Tencent open-sources a translation model small enough for a phone"
subtitle: "Hy-MT2-1.8B covers Hindi, Tamil, Telugu, Bengali, Marathi, Gujarati and Urdu."
date: 2026-05-25 09:00:00 +0530
categories: [Open Source]
tags: [tencent, translation, india, on-device]
---

Last week Tencent open-sourced Hy-MT2, a family of translation models. The smallest, Hy-MT2-1.8B, is the one I'm most interested in.

What the Hugging Face page says:

- **Licence:** Apache 2.0.
- **Sizes:** 1.8 billion, 7 billion, and a 30 billion parameter mixture-of-experts model with 3 billion active.
- **Small and fast:** a compressed 1.25-bit version of the 1.8B model is about 440MB, aimed at running on devices.
- **Languages:** the list includes Hindi, Gujarati, Urdu, Telugu, Marathi, Bengali and Tamil, alongside major world languages.
- **Claim:** Tencent says it beats several commercial translation services on its tests.

For India, a good, free translation model that runs offline on a phone could matter a lot.

Think about a classroom in a small town. The best explanation of a physics concept might be in English. The student thinks in Marathi or Tamil. Their phone may not have reliable internet. A translation model that runs on the phone itself, without sending anything to a server, closes that gap.

The same goes for a clinic, a farmer reading a government notice, or a small shop owner reading a supplier contract.

I'd still check it carefully before relying on it. Translation tests often use clean, formal text. Real Indian conversation mixes languages in one sentence. I'll be testing it on the way my students actually write, and I'll share what I find.

<div class="sources" markdown="1">
## Sources
- [Hy-MT2-1.8B, Tencent on Hugging Face, 21 May 2026](https://huggingface.co/tencent/Hy-MT2-1.8B)
</div>
