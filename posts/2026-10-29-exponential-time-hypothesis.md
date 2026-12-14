---
layout: post
title: "OpenAI claims an AI disproved the Exponential Time Hypothesis"
subtitle: "A Lean-checked result, a team of the conjecture's own authors to examine it, and no credit sought."
date: 2026-10-29 09:00:00 +0530
categories: [Research]
tags: [openai, mathematics, computer-science]
featured: true
---

On 26 October OpenAI published "Working with academic communities to build scientific understanding." Inside is a big claim: its system has shown that the Exponential Time Hypothesis is false.

**What that means.** ETH is a long-standing conjecture about how hard it is to solve Boolean satisfiability problems. It's closely related to P versus NP. Researchers have assumed it in hundreds of papers to prove that certain problems are hard.

**What OpenAI says happened:**

- The AI produced a natural-language disproof on 16 October.
- It was formalised in Lean, a proof checker, the next day.
- The write-up and Lean proof are on OpenAI's public GitHub.

**How it will be examined.** A group led by Russell Impagliazzo and Ramamohan Paturi of UC San Diego, and Ryan Williams of MIT, will verify and shepherd the result. Impagliazzo and Paturi first proposed ETH, with Francis Zane. The group asked for all raw data to be public, and OpenAI agreed to fund a conference.

OpenAI also says it doesn't seek academic credit for the discovery, and that turning this into faster practical algorithms "will require significant further research."

When I wrote about the Navier-Stokes claim in September, I said the next chapter was checking. This one is set up better. The people examining it are the people who proposed the conjecture. Nobody knows its weak points better.

If it holds, a lot of hardness results in computer science lose their foundation. Textbooks will need rewriting.

If you have a student who loves theory, show them this. The next decade of mathematics will be about checking, as much as discovering.

<div class="sources" markdown="1">
## Sources
- [Working with academic communities to build scientific understanding, OpenAI, 26 Oct 2026](https://openai.com/index/building-scientific-understanding-with-academic-communities)
- [On the Navier-Stokes Millennium Prize Problem, OpenAI, 8 Sep 2026](https://openai.com/index/navier-stokes-solution/)
</div>
