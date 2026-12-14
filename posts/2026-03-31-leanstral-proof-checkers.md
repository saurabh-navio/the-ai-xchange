---
layout: post
title: "Leanstral and the case for AI that can be checked"
subtitle: "Mistral's new model writes Lean 4, where a computer verifies every proof."
date: 2026-03-31 09:00:00 +0530
categories: [Research]
tags: [mistral, lean, maths, verification]
---

Two weeks ago, alongside Mistral Small 4, Mistral released a quieter model called Leanstral. Simon Willison noted it in his write-up: an open model tuned for Lean 4.

Lean is a programming language for mathematics. You write a proof in it, and the computer checks every step. If a step doesn't follow, Lean refuses it. There's no "looks right to me."

That's why a model like Leanstral interests me more than its size suggests.

The big problem with language models is that they can sound sure and be wrong. In most subjects, you only find out when a human checks. In Lean, the checker is built in. If the model writes a wrong proof, it simply fails to compile. You know immediately.

So the pairing is powerful. The model is creative: it suggests steps, tries approaches, fills in boring details. The checker is strict: it accepts only what's actually true. Together, you get something you can trust without trusting the model.

I'd love to see this idea spread beyond maths. Code has tests. Chemistry has experiments. Accounts have reconciliations. Wherever there's a reliable checker, AI can be bold, because the checker catches its mistakes.

For my students preparing for JEE, the lesson is old and true: a solution isn't finished until you've checked it. Substitute the answer back. Check the units. Estimate the size.

AI is learning the same habit, by being paired with a teacher that never gets tired of saying "show your working."

<div class="sources" markdown="1">
## Sources
- [Introducing Mistral Small 4, Simon Willison, 16 Mar 2026](https://simonwillison.net/2026/Mar/16/mistral-small-4/)
</div>
