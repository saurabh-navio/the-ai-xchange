---
layout: post
title: "DeepSeek's odd idea: read text as pictures"
subtitle: "DeepSeek-OCR compresses pages into images and gets most of the text back, using far fewer tokens. It could change how models handle long documents."
date: 2025-10-21 09:00:00 +0530
categories: [Research]
tags: [DeepSeek, OCR, vision, compression, papers]
---

DeepSeek published a paper called **"DeepSeek-OCR: Contexts Optical Compression."** OCR means reading text from images. But the interesting part isn't OCR. It's the question behind it.

From the paper's abstract:

- When the text is compressed by **less than 10 times** into "vision tokens", the model recovers it with about **97% precision**.
- At **20 times** compression, accuracy drops to about **60%**.
- It beats an existing OCR model, GOT-OCR2.0, using **only 100 vision tokens** per page, and another, MinerU2.0, using **fewer than 800**, where MinerU uses over 6,000.
- One A100 GPU can process **more than 200,000 pages a day**.

Here's why this is clever.

A language model reads text as tokens, roughly pieces of words. A long document means a lot of tokens, and more tokens means more cost and more memory. DeepSeek's question: what if you turn the page into an image, and let the model "see" it instead? An image of a page can be represented with far fewer tokens than the words on it.

It's like the difference between reading every word of a textbook page and glancing at it to remember what was there. The glance is cheaper. You lose some detail, but you keep most of it.

The 10x and 20x numbers are the honest part. At 10x, you lose very little. At 20x, you lose a lot. The authors say the idea may help with "historical long-context compression and memory forgetting mechanisms in LLMs." Imagine recent context kept sharp and older context kept as a blurrier picture, a bit like human memory.

I don't know if this becomes standard. But it's the kind of idea I enjoy most. Not bigger. Smarter.

<div class="sources" markdown="1">
## Sources
- [DeepSeek-OCR: Contexts Optical Compression, Haoran Wei et al., arXiv, 21 Oct 2025](https://arxiv.org/abs/2510.18234)
</div>
