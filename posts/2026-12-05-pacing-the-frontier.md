---
layout: post
title: "How do you slow AI down fairly? Anthropic's Jared Kaplan says don't just count loss"
subtitle: "A reply to OpenAI's idea of pacing frontier AI by pretraining loss, with Anthropic's own curve published."
date: 2026-12-05 09:00:00 +0530
categories: [Research]
tags: [anthropic, openai, policy, safety]
---

Something unusual is happening: rival labs are publicly discussing how to pace the most advanced AI. On 4 December, Anthropic co-founder Jared Kaplan published "Measuring model capabilities for pacing the frontier," replying to a proposal from OpenAI's Jakub Pachocki to use pretraining loss as the yardstick.

**First, what "loss" is.** During training, a model guesses the next piece of text. Loss measures how wrong those guesses are. Lower is better. It's like a student's error rate on practice questions.

**Kaplan's view:** loss is useful but not enough on its own, for three reasons.

1. **It misses a lot.** Much of today's progress comes from reinforcement learning after pretraining, which loss doesn't capture.
2. **It can be gamed.** He writes that making loss look worse is effectively free, because customers don't benefit from loss itself.
3. **It shifts the race.** "If only pretraining is limited, labs will scale up RL instead."

**His evidence:** OpenAI's GPT-4.5 had lower loss than o3 but scored lower on Anthropic's capability index (137 against 149). So a loss limit would have held back the weaker model first.

**What he proposes instead:** a mix of measures, including an overall capability index, tests of whether models can evade monitors, tracking how much AI speeds up AI research, and embedded evaluators with employee-like access. And one line I'd underline: "we must avoid recursive self-improvement without human oversight."

The teacher in me agrees with the core point. If you grade students only on how neatly they copy notes, they'll get very neat at copying. Any single number becomes the target. You need several measures, and someone independent checking them.

What makes this hopeful is the tone. Two competitors arguing in public about how to slow down responsibly is new.

<div class="sources" markdown="1">
## Sources
- [Measuring model capabilities for pacing the frontier, Anthropic, 4 Dec 2026](https://www.anthropic.com/research/measuring-capabilities-pacing-frontier)
</div>
