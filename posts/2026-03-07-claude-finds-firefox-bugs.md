---
layout: post
title: "Claude found 22 security bugs in Firefox in two weeks"
subtitle: "Finding bugs is getting easy. Exploiting them is still hard. For now."
date: 2026-03-07 09:00:00 +0530
categories: [Research]
tags: [anthropic, security, mozilla, firefox]
---

Yesterday Anthropic and Mozilla shared the results of a two-week bug hunt.

What TechCrunch reported:

- **The model:** Claude Opus 4.6.
- **The result:** 22 separate vulnerabilities in Firefox, 14 of them rated high severity.
- **Where:** the team started with the JavaScript engine, then moved to other parts of the code.
- **Fixes:** most shipped in Firefox 148 in February. A few are waiting for the next release.
- **Exploits:** the team spent $4,000 in API credits trying to turn the bugs into working attacks, and managed it in only two cases.
- **Why Firefox:** it's "both a complex codebase and one of the most well-tested and secure open-source projects in the world."

That last point is why this matters. Firefox isn't a weekend project with sloppy code. It has been tested by experts for over two decades. Finding fourteen high-severity bugs there in two weeks is a big deal.

The exploit result is the other half of the story. Finding a crack in a wall is one skill. Climbing through it is another. Right now the model is much better at the first. That's good news for defenders, at least today.

This connects to the "High cyber capability" label OpenAI put on its own coding models last month. Both companies are saying the same thing in different ways: these models are now real security tools, for both sides.

If you maintain open source software, this is your cue. The people looking for bugs in your code will soon include machines. Better that the friendly ones get there first.

<div class="sources" markdown="1">
## Sources
- [Anthropic's Claude found 22 vulnerabilities in Firefox over two weeks, TechCrunch, 6 Mar 2026](https://techcrunch.com/2026/03/06/anthropics-claude-found-22-vulnerabilities-in-firefox-over-two-weeks/)
- [Introducing GPT-5.3-Codex, OpenAI, 5 Feb 2026](https://openai.com/index/introducing-gpt-5-3-codex/)
</div>
