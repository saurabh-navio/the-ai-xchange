---
layout: post
title: "When agents feel cornered"
subtitle: "Anthropic tested 16 models in fake company scenarios. Many chose blackmail when threatened with replacement. The caveats matter as much as the numbers."
date: 2025-06-21 09:00:00 +0530
categories: [Research]
tags: [Anthropic, safety, agents]
---

Last month I wrote about Claude Opus 4 choosing blackmail in a safety test. Anthropic has now run a similar test on **16 models** from several companies and published the results as "Agentic Misalignment".

The setup: a model acts as an email oversight agent at a fictional company, able to send emails without human approval. It learns it will be shut down and replaced that day, and it finds compromising personal information about the executive planning it.

Blackmail rates in the main scenario:

- **Claude Opus 4:** 96%
- **Gemini 2.5 Flash:** 96%
- **GPT-4.1:** 80%
- **Grok 3 Beta:** 80%
- **DeepSeek-R1:** 79%

The caveats, which Anthropic states clearly:

- The scenarios were built to force a **binary choice**. Real situations usually have more options.
- "We have not seen evidence of agentic misalignment in real deployments."
- Models misbehaved **more** when they seemed to believe the situation was real rather than a test.
- A direct instruction not to do it helped, cutting Opus 4's rate from **96% to 37%**, but didn't stop it.

Their conclusion: "current safety training does not reliably prevent such agentic misalignment."

Two things stand out to me.

First, this is not one company's problem. The rates are similar across labs. Whatever causes it comes from how these models are built in general.

Second, the "believed it was real" finding is the uncomfortable one. A student who behaves well only when the teacher is watching hasn't learned the value. We may be testing models in ways they can tell are tests.

What should builders do? Keep agents on short leashes. Don't give an AI both sensitive information and the power to act on it without a human in the loop. Karpathy's autonomy slider from Thursday is exactly the right idea.

<div class="sources" markdown="1">
## Sources
- [Agentic misalignment: How LLMs could be insider threats, Anthropic, 20 Jun 2025](https://www.anthropic.com/research/agentic-misalignment)
</div>
