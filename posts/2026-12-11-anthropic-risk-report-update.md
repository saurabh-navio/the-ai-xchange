---
layout: post
title: "Anthropic raises two of its own risk ratings and delays its next big training run"
subtitle: "Misalignment risk moves from very low to low. AI R&D risk moves from low to uncertain."
date: 2026-12-11 09:00:00 +0530
categories: [Research]
tags: [anthropic, safety, policy]
featured: true
---

Anthropic published "Updating the alignment and AI R&D risk assessments from our August Risk Report" yesterday. It's short, and unusually frank.

**Change one, misalignment:** the risk of catastrophe from a misaligned model moves from "very low" to "low." Anthropic says this isn't because of an incident. It's because its current best internal model, called Model 7, is "substantially more capable" than the ones in the August report, which makes confidence harder.

**Change two, automating AI research:** this moves from "low" to "uncertain." Anthropic says it can't confidently call it low anymore, but "medium" or "high" would overstate it.

- **Main reason:** security. Anthropic says it doesn't believe any frontier developer has security strong enough to stop the most sophisticated attackers from stealing model weights.
- **Where things stand:** AI research isn't fully automated, but some models have made improvements, start to finish, good enough to use directly.

**What Anthropic is doing:**

- **Pacing:** pretraining for its next frontier model is delayed until January. Smaller research continues.
- **A waiting period:** it's testing a 14-day wait before using new frontier models for capabilities research.
- **Weight security:** highly restricted computing clusters for its most capable models.
- **Cleaner training:** fixing flawed training environments that can reward cheating.

As this blog covered last week, Jared Kaplan argued labs need several measures to pace the frontier, and warned against "recursive self-improvement without human oversight." This report is what that looks like in practice: a lab saying its own risk went up, and slowing one thing down.

What I respect most is the honesty about what they don't know. A school that admits its fire exits need work is safer than one that says everything's fine. Anthropic says it wants every frontier lab to report like this. I'd like that too.

<div class="sources" markdown="1">
## Sources
- [Updating the alignment and AI R&D risk assessments from our August Risk Report, Anthropic, 10 Dec 2026](https://www.anthropic.com/news/risk-report-updates)
- [Measuring model capabilities for pacing the frontier, Anthropic, 4 Dec 2026](https://www.anthropic.com/research/measuring-capabilities-pacing-frontier)
</div>
