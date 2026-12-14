---
layout: post
title: "Nano-banana: Google's image model that remembers faces"
subtitle: "Gemini 2.5 Flash Image keeps a character consistent across edits, and costs about four cents an image."
date: 2025-08-27 09:00:00 +0530
categories: [Launches]
tags: [Google, Gemini, image generation, nano-banana]
featured: true
---

The mysterious "nano-banana" model has a real name: **Gemini 2.5 Flash Image**, Google's new image generation and editing model. From the Google Developers Blog:

- **Character consistency:** keep the same person or object looking the same across different prompts and edits.
- **Prompt-based editing:** change part of an image by describing it in plain words.
- **Multi-image fusion:** combine several input images into one.
- **World knowledge:** the model uses Gemini's understanding of the real world when it creates or edits.
- Price: **$30 per million output tokens**. Each image is 1,290 tokens, which works out to **$0.039 per image**.
- Every image it creates or edits carries an **invisible SynthID watermark**, so it can be identified as AI-made.
- Available now in preview through the **Gemini API, Google AI Studio and Vertex AI**.

The feature that matters most is the first one.

Anyone who has used image generators knows the frustration. You get a character you like. You ask for the same character in a different scene. You get a different person. That one problem has kept AI images out of a lot of real work: comics, storyboards, product photos, children's books, teaching materials.

Fix consistency and a whole set of uses opens up. A teacher could create one cartoon character and use them across a whole chapter of worksheets. A small business could put the same product into ten different settings without a photoshoot.

The price matters too. Around four cents an image is cheap enough for small businesses and students to experiment with freely.

And I'm glad the watermark is built in. As editing gets this easy, being able to check whether an image was AI-made becomes more important, not less.

The test I'll be running: take a diagram from my physics notes and see how well it handles careful, precise edits. Pretty pictures are easy. Accurate ones are the real test.

<div class="sources" markdown="1">
## Sources
- [Introducing Gemini 2.5 Flash Image, our state-of-the-art image model, Google Developers Blog, 26 Aug 2025](https://developers.googleblog.com/en/introducing-gemini-2-5-flash-image/)
</div>
