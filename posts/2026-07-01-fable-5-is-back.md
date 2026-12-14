---
layout: post
title: "Fable 5 is back, with a new safeguard and a new framework"
subtitle: "Export controls lifted after eighteen days. What changed, and what didn't."
date: 2026-07-01 09:00:00 +0530
categories: [Business]
tags: [anthropic, policy, safety]
---

Yesterday Anthropic published "Redeploying Fable 5." Access to Claude Fable 5 and Mythos 5 is restored.

What Anthropic says:

- **What triggered the stop:** a report from Amazon researchers describing a way around Fable 5's safeguards. Because the 12 June order took effect immediately and Anthropic couldn't check nationality in real time, it switched both models off for everyone.
- **What its testing found:** less capable models could reproduce the same findings, so the report did not reveal Mythos-level capability.
- **Timeline:** on 26 June the government approved Mythos 5 for a set of US organisations. On 30 June the export controls on both models were lifted.
- **New safeguard:** a classifier aimed at the reported technique, which Anthropic says blocks it in over 99% of cases. Blocked requests go to Opus 4.8 and users are told.
- **New commitments:** a HackerOne programme for reporting Fable 5 jailbreaks, a shared jailbreak severity framework drafted with Amazon, Microsoft, Google and other Glasswing partners, and pre-release testing access for the US government.
- **Availability:** Fable 5 returns globally on Claude's own apps and platform from today. Cloud platform access will follow.

As this blog covered on 13 June, the suspension came three days after launch. Eighteen days later, there's a process where there wasn't one: a severity framework, a bug bounty and agreed testing with government.

I think that's the most useful outcome. A model being switched off overnight was alarming. A shared way of judging how serious a jailbreak is, before anyone reaches for the off switch, is the kind of boring infrastructure this field needs.

<div class="sources" markdown="1">
## Sources
- [Redeploying Fable 5, Anthropic, 30 Jun 2026](https://www.anthropic.com/news/redeploying-fable-5)
- [Statement on the US government directive to suspend access to Fable 5 and Mythos 5, Anthropic, 12 Jun 2026](https://www.anthropic.com/news/fable-mythos-access)
</div>
