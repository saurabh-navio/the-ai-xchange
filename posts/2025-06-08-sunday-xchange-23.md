---
layout: post
title: "Sunday Xchange: who owns the words"
subtitle: "Reddit sues Anthropic, ElevenLabs makes voices whisper, Gemini 2.5 Pro updates again, and Apple asks whether reasoning models really reason."
date: 2025-06-08 09:00:00 +0530
categories: [Xchange]
tags: [roundup]
---

**The week in five lines**

- Reddit sued Anthropic, saying its bots scraped the site without a licence.
- ElevenLabs released Eleven v3 (alpha), with tags like [whispers] and support for 70+ languages.
- Google shipped another Gemini 2.5 Pro update, aimed at coding and better-formatted answers.
- Apple researchers published "The Illusion of Thinking", testing reasoning models on puzzles.
- Apple's WWDC starts tomorrow.

**The pattern:** value is moving to the edges. The raw text people wrote, the voice that reads it, the tests that check whether a model really thinks. The model in the middle gets cheaper every month. What it learns from, and how we judge it, is where the arguments are now.

**One repo:** huggingface/nanoVLM. A small vision-language model in pure PyTorch, inspired by nanoGPT. Hugging Face says it runs on a free Colab notebook, and their 222M-parameter model trained in about 6 hours on one H100. If you want to understand how a model "sees" an image, read this code.

**One paper:** "The Illusion of Thinking" from Apple (Shojaee, Mirzadeh and colleagues, including Samy Bengio). They use puzzles where they can turn the difficulty up step by step. Findings: at low complexity, standard models often do better; at medium, reasoning models win; at high complexity, both see "complete accuracy collapse". Strangest of all, reasoning effort rises with difficulty and then falls, even when the model still has tokens to spare.

My take: this is a good paper because it is a good experiment. Controlled difficulty is how you find the edge of anything. I'll write more on it soon.

**One person:** Ben Lee, Reddit's chief legal officer, who set the tone of the week: "We will not tolerate profit-seeking entities like Anthropic commercially exploiting Reddit content."

<div class="sources" markdown="1">
## Sources
- [Reddit sues Anthropic for allegedly not paying for training data, TechCrunch, 4 Jun 2025](https://techcrunch.com/2025/06/04/reddit-sues-anthropic-for-allegedly-not-paying-for-training-data/)
- [Eleven v3 (alpha), ElevenLabs, 3 Jun 2025](https://elevenlabs.io/blog/eleven-v3)
- [Google says its updated Gemini 2.5 Pro AI model is better at coding, TechCrunch, 5 Jun 2025](https://techcrunch.com/2025/06/05/google-says-its-updated-gemini-2-5-pro-ai-model-is-better-at-coding/)
- [The Illusion of Thinking, Apple Machine Learning Research, June 2025](https://machinelearning.apple.com/research/illusion-of-thinking)
- [nanoVLM: The simplest repository to train your VLM in pure PyTorch, Hugging Face, 21 May 2025](https://huggingface.co/blog/nanovlm)
</div>
