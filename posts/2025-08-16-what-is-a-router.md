---
layout: post
title: "What is a model router?"
subtitle: "GPT-5 decides for itself whether to answer fast or think longer. Here's how that works, in plain terms."
date: 2025-08-16 09:00:00 +0530
categories: [Research]
tags: [explainer, GPT-5, routing]
---

Last week I promised an explainer on routers. Here it is.

**The problem.** Some questions are easy. "What's the capital of France?" Some are hard. "Find the bug in this 500-line program." A model that thinks hard about everything is slow and expensive. A model that never thinks hard gets difficult questions wrong.

Before GPT-5, ChatGPT made *you* decide, with a menu of models. Most people had no idea which to pick.

**The solution.** A **router** is a small decision-maker that sits in front of several models. According to TechCrunch's GPT-5 report, it looks at your request and decides in real time whether to answer quickly or spend longer reasoning. The Register described it as routing prompts based on factors including intent and complexity.

Think of a hospital. You don't walk straight into the heart surgeon's room. Someone at the front desk listens and sends you to the right doctor. The router is that front desk.

**Why it's useful:**

- **Speed.** Easy questions get fast answers.
- **Cost.** Expensive thinking is saved for hard problems.
- **Simplicity.** No confusing menu.

**Why it can frustrate:**

- **You can't see the decision.** If the router guesses wrong and sends a hard question to the fast path, you get a weaker answer and may not know why. That's partly why OpenAI added a way to see which model answered.
- **Familiarity disappears.** As last Monday's post showed, people get attached to one model's style. A router can swap styles from one question to the next.

**A tip:** if a question really matters, say so. Ask the model to think carefully, or to show its steps. You're giving the front desk a clear signal.

Routers will become normal. Most AI products will quietly mix big and small models behind one box. Knowing that a front desk exists helps you use the system better.

<div class="sources" markdown="1">
## Sources
- [OpenAI's GPT-5 is here, TechCrunch, 7 Aug 2025](https://techcrunch.com/2025/08/07/openais-gpt-5-is-here/)
- ['Suddenly deprecating old models' users depended on a 'mistake,' admits OpenAI's Altman, The Register, 11 Aug 2025](https://www.theregister.com/2025/08/11/openai_tweaks_gpt5_after_user/)
</div>
