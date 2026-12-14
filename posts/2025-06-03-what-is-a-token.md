---
layout: post
title: "What is a token, really?"
subtitle: "Prices, limits and speeds are all measured in tokens. Here is a plain explanation for people who never asked."
date: 2025-06-03 09:00:00 +0530
categories: [Xchange]
tags: [opinion, explainer, basics]
---

This is an opinion post, and an explainer.

Last week I wrote about Google processing 480 trillion tokens a month and Claude Opus 4 costing $15 per million input tokens. A friend asked me, fairly: what is a token?

Here is how I explain it to my students.

A language model doesn't read letters or whole words. It reads **chunks of text**, called tokens. A common short word might be one token. A long or rare word might be split into two or three pieces. Spaces and punctuation get their own share too.

For English, a rough rule of thumb many people use is that a token is a bit less than a word. So a page of text is a few hundred tokens. Treat that as a rough guide only; it varies by model and language.

Why this matters to you:

- **Price.** Companies charge per million tokens, separately for what you send (input) and what you get back (output). Output usually costs more.
- **Memory.** A model's "context window" is how many tokens it can look at once. More tokens, more of your document fits.
- **Speed.** "Tokens per second" is how fast the answer appears.
- **Languages.** Many Indian languages can take more tokens for the same sentence than English. That can make them slower and more expensive to use. Better tokenizers are a quiet but important fairness issue.

So when you read "$2 per million tokens", think: a big pile of pages, for the price of a cup of tea. That is why prices like that have changed what people can build.
