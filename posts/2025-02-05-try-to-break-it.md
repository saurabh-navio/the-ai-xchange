---
layout: post
title: "Try to break it"
subtitle: "Anthropic published Constitutional Classifiers, a jailbreak defence, and invited the public to try to break it."
date: 2025-02-05 09:00:00 +0530
categories: [Research]
tags: [Anthropic, safety, jailbreaks]
---

Anthropic published research this week on Constitutional Classifiers: filters that check both what goes into a model and what comes out, trained on synthetic data generated from a written "constitution" of what is allowed and what is not.

The numbers they report:

- In automated tests with 10,000 jailbreak prompts, the attacks worked 86% of the time on an unguarded model, and 4.4% of the time with the classifiers.
- Refusals of harmless requests went up by 0.38%.
- Running the classifiers added 23.7% to compute costs.
- An earlier prototype faced 183 people in a bug bounty, who spent over 3,000 hours over two months. No universal jailbreak was found.

Then they did something I respect. They put up a public demo from 3 to 10 February and asked anyone to try to break it.

A jailbreak, if you have not met the word, is a trick prompt that gets a model to do something its makers tried to block.

My view: this is how trust gets built. Not by claiming a system is safe, but by publishing the numbers, including the costs, and inviting people to prove you wrong.

Note the trade-off in that list. Safer meant slightly more refusals and noticeably more compute. Safety is never free. Anyone who tells you otherwise is selling something.

<div class="sources" markdown="1">
## Sources
- [Constitutional Classifiers: Defending against universal jailbreaks, Anthropic](https://www.anthropic.com/news/constitutional-classifiers)
</div>
