---
layout: post
title: "Memory at test time"
subtitle: "A new paper, Titans, adds a long-term memory module that keeps learning while the model is being used."
date: 2025-01-11 09:00:00 +0530
categories: [Research]
tags: [Titans, memory, long context, Google Research]
---

A paper called "Titans: Learning to Memorize at Test Time" came out on arXiv on the last day of 2024, by Ali Behrouz, Peilin Zhong and Vahab Mirrokni.

Here is the idea in plain words.

A transformer's attention is like short-term memory. It is very precise, but it only covers what is in the current window. Push too much in and it gets slow and expensive.

Titans adds a second kind of memory: a small neural network whose job is to remember the past. It keeps updating while the model is in use, not only during training. The authors frame attention as short-term memory and this new module as long-term memory.

They report that Titans can scale past a 2 million token context and do better than baselines at "needle in a haystack" tests, where the model must find one fact buried in a huge document.

Why I find this beautiful: it is how good students actually study. You do not hold the whole textbook in your head while solving a question. You hold the question in focus, and you pull from what you have learned over months.

Today's chatbots mostly forget you the moment the window closes. A model that learns as it reads is a different kind of tool. One that might remember the mistakes your class made last term.

This is research, not a product. But watch for the word "memory" this year.

<div class="sources" markdown="1">
## Sources
- [Titans: Learning to Memorize at Test Time, arXiv 2501.00663](https://arxiv.org/abs/2501.00663)
</div>
