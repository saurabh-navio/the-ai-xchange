---
layout: post
title: "What is a mixture of experts?"
subtitle: "Why a model with a trillion parameters can run like a much smaller one. A plain explainer."
date: 2025-07-08 09:00:00 +0530
categories: [Xchange]
tags: [opinion, explainer, basics, MoE]
---

This is an opinion post, and an explainer.

You'll see "MoE" or "mixture of experts" in almost every big model release now. Here's how I explain it to my students.

Imagine a big coaching centre with many teachers. One is great at optics, another at organic chemistry, another at calculus. When a student walks in with a doubt, a receptionist reads the question and sends it to the two or three teachers best suited to it. The rest of the staff stay free.

That's a mixture of experts.

- The **experts** are separate parts of the model.
- The **router** (the receptionist) decides, for each small piece of text, which few experts should handle it.
- Only those experts do any work for that piece.

This is why you see two numbers in releases now: **total parameters** and **active parameters**. Total is the size of the whole staff. Active is how many are actually working on any one piece of text. A model can be very large in total but cost much less to run, because most of it is idle at any moment.

The trade-offs:

- **Good:** more knowledge stored, at a lower running cost per answer.
- **Not so good:** you still need enough memory to hold the whole staff, even if most are idle. So big MoE models remain hard to run at home.
- **Tricky:** training the router well is hard. A bad receptionist sends questions to the wrong teacher.

Next time you read "1 trillion total, 32 billion active", you'll know what it means: a huge staff, a small team on each question.
