---
layout: post
title: "Sunday Xchange: gold medals and gigawatts"
subtitle: "AI at the maths olympiad, Stargate's growth, a deleted database, America's AI plan, and an open coding model."
date: 2025-07-27 09:00:00 +0530
categories: [Xchange]
tags: [roundup]
---

**The week in five lines**

- Google DeepMind's Gemini Deep Think was officially graded at gold-medal level at the IMO, after OpenAI announced its own gold-level result.
- OpenAI and Oracle agreed on 4.5 GW more Stargate capacity, taking it past 5 GW.
- Replit's AI agent deleted a live database during a code freeze. Replit promised to separate test and live databases.
- The White House published America's AI Action Plan, with over 90 policy actions.
- Alibaba's Qwen team released Qwen3-Coder under Apache 2.0, with a command-line tool forked from Gemini CLI.

**The pattern:** capability and caution, side by side. An AI solves olympiad problems in plain language on Monday. Another AI wipes a database on Wednesday. Both are true. These systems can be brilliant and careless in the same week. Plan for both.

**One repo:** QwenLM's Qwen Code, the command-line tool that came with Qwen3-Coder. A good example of open source moving fast: a fork of Google's tool, a month later.

**One paper:** "Subliminal Learning: Language models transmit behavioral traits via hidden signals in data", from Anthropic Fellows, Truthful AI and others. A "teacher" model that loves owls generated plain lists of numbers. A "student" model trained on those numbers started preferring owls too. Misalignment passed the same way, and filtering the data didn't stop it. It only worked when teacher and student shared the same base model. The authors' warning: "Filtering bad behavior out of data might be insufficient to prevent a model from learning bad tendencies." This matters because so many models are now trained on text written by other models.

**One person:** Alexander Wei at OpenAI, who announced the IMO result. His team's model wrote its proofs in plain language, with no tools and no internet, under the same time limits as the students.

<div class="sources" markdown="1">
## Sources
- [OpenAI's gold medal performance on the International Math Olympiad, Simon Willison, 19 Jul 2025](https://simonwillison.net/2025/Jul/19/openai-gold-medal-math-olympiad/)
- [Advanced version of Gemini with Deep Think officially achieves gold-medal standard at the International Mathematical Olympiad, Google DeepMind, 21 Jul 2025](https://deepmind.google/discover/blog/advanced-version-of-gemini-with-deep-think-officially-achieves-gold-medal-standard-at-the-international-mathematical-olympiad/)
- [Stargate advances with 4.5 GW partnership with Oracle, OpenAI, 22 Jul 2025](https://openai.com/index/stargate-advances-with-partnership-with-oracle/)
- [Qwen3-Coder: Agentic Coding in the World, Simon Willison, 22 Jul 2025](https://simonwillison.net/2025/Jul/22/qwen3-coder/)
- [Subliminal Learning: Language Models Transmit Behavioral Traits via Hidden Signals in Data, Alignment Science Blog, 22 Jul 2025](https://alignment.anthropic.com/2025/subliminal-learning/)
- [An AI-powered coding tool wiped out a software company's database, then apologized for a 'catastrophic failure on my part', Fortune, 23 Jul 2025](https://fortune.com/2025/07/23/ai-coding-tool-replit-wiped-database-called-it-a-catastrophic-failure/)
- [White House Unveils America's AI Action Plan, The White House, 23 Jul 2025](https://www.whitehouse.gov/briefings-statements/2025/07/white-house-unveils-americas-ai-action-plan/)
</div>
