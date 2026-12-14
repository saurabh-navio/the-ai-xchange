---
layout: post
title: "Anthropic and OpenAI confirm their unreleased models found weaknesses in internet cryptography"
subtitle: "The flaws are in the maths, not NIST's post-quantum standards. Both companies are moving their own systems by mid-2027."
date: 2026-12-07 09:00:00 +0530
categories: [Research]
tags: [anthropic, openai, security, cryptography]
featured: true
---

As this blog covered on Thursday, the NSA said "Frontier SI companies" had reported findings affecting some cryptography in use today. On 5 December, Anthropic and OpenAI confirmed they were the ones, in a joint statement.

**What they say happened:**

- While testing unreleased models in recent months, researchers at both companies separately found "weaknesses in some of the cryptography that protects the internet."
- The weaknesses are in the underlying maths and have always existed. The models found them.
- They don't affect NIST's post-quantum standards, and the companies say they're not an immediate threat to the public.
- Both reported promptly to the US government and agreed with it what to disclose and when. They're not publishing methods or exact timelines.

**What they're doing:**

- Moving their own systems to post-quantum cryptography in the first half of 2027, instead of several years out, with critical systems earlier.
- Testing every model's cryptographic abilities before release, because "systems earn trust by surviving repeated attempts to break them."
- Restricting access to the findings and adding safeguards so their models don't help build new attacks.

Why "the new standards" are safe, in their words: they "rely on different math principles that do not share the same weaknesses."

As a maths teacher, this is the line that stops me: the weaknesses "have always existed." Nobody broke anything new. The models found cracks that were in the maths from the start, which people hadn't seen.

The responsible part, and I mean this, is the order of events: find it, tell the government, agree on disclosure, fix your own systems, then tell the public. That's how security work should go.

For you and me, the advice from Thursday stands: keep everything updated, and ask vendors for their post-quantum date.

<div class="sources" markdown="1">
## Sources
- [Joint statement from Anthropic and OpenAI on recent advances in cryptography, Anthropic, 5 Dec 2026](https://www.anthropic.com/news/joint-statement-cryptography)
- [NSA Advises Immediate Transition to Post-Quantum Cryptography to Protect National Security Systems, NSA, 2 Dec 2026](https://www.nsa.gov/Press-Room/Press-Releases-Statements/Press-Release-View/Article/4662430/nsa-advises-immediate-transition-to-post-quantum-cryptography-to-protect-nation/)
</div>
