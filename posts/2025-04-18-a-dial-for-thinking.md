---
layout: post
title: "A dial for thinking"
subtitle: "Gemini 2.5 Flash lets developers set how much the model thinks, from zero up to about 24,000 tokens."
date: 2025-04-18 09:00:00 +0530
categories: [Launches]
tags: [Google, Gemini, reasoning]
---

Google released an early preview of **Gemini 2.5 Flash** yesterday. Google calls it "our first fully hybrid reasoning model."

The idea is simple and, I think, important. You get a dial.

From Google's developer post:

- **A thinking budget** from 0 to 24,576 tokens. Developers decide how much the model may think before it answers.
- **Thinking can be switched off.** Set the budget to 0 and you get the lowest cost and latency.
- **Where to get it:** in preview through the Gemini API, Google AI Studio and Vertex AI, and in the Gemini app.
- Google calls it "our most cost-efficient thinking model."

Why a dial matters: not every question needs deep thought. "What is 7 times 8?" does not need a minute of reasoning. "Why does this circuit not work?" might. Until now you often had to pick a model: the fast one or the thinking one. Now one model can be both, and you set the price of each answer.

This is the same direction as Claude 3.7 Sonnet in February, which also lets you choose how long it thinks. It is also what Sam Altman says GPT-5 will do. The separate "reasoning model" is turning into a setting.

For teachers, the analogy is easy. You do not give a quick quiz and a board exam the same amount of time. A good student knows when to answer fast and when to slow down. Now we are teaching machines the same skill, and letting the user hold the clock.

<div class="sources" markdown="1">
## Sources
- [Start building with Gemini 2.5 Flash, Google for Developers, 17 Apr 2025](https://developers.googleblog.com/en/start-building-with-gemini-25-flash)
</div>
