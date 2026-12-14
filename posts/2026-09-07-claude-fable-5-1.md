---
layout: post
title: "Claude Fable 5.1: cheaper caching, fewer false alarms"
subtitle: "Anthropic's update keeps base prices, cuts cache reads by 75%, and adds a way to keep data in your own cloud."
date: 2026-09-07 09:00:00 +0530
categories: [Launches]
tags: [anthropic, claude, models]
---

Anthropic released Claude Fable 5.1 and Claude Mythos 5.1 last week. As this blog has covered, Fable 5 launched in June, was suspended for days under a government order, and returned on 1 July.

What Anthropic says:

- **Same model, two sets of safeguards:** Fable 5.1 is generally available. Mythos 5.1 has looser safeguards for cybersecurity and life sciences and is limited to vetted US organisations.
- **Price:** base rates stay at $10 and $50 per million tokens. Cache reads drop 75% to $0.25. Anthropic estimates savings of about 25% for typical work and up to about 45% for heavy agent work.
- **Results against Fable 5:** Terminal-Bench 4.0 55.8% against 42.0%. Terminal-Bench-Science 52.6% against 24.7%. CursorBench 73.4% against 70.5%.
- **Fewer false alarms:** cyber safeguards block about 60% fewer legitimate requests, and biology safeguards fire 85% less often on harmless ones. It can find software vulnerabilities but won't write exploits.
- **Enterprise Frontier Safeguards:** customers will be able to keep data in their own cloud, rolling out in phases from this autumn.
- **Anti-copying:** new API accounts can no longer edit earlier context while keeping Claude's previous thinking, which blocks one distillation technique.

The cache price cut is the quiet headline. Agents reread the same instructions and documents over and over. Making repeated reading cheap is the most direct way to make agents affordable.

The false-alarm numbers matter just as much to anyone who has been refused a perfectly ordinary request. A safeguard that fires on biology homework teaches students the tool is useless for science.

<div class="sources" markdown="1">
## Sources
- [Introducing Claude Fable 5.1 and Claude Mythos 5.1, Anthropic](https://www.anthropic.com/claude-fable-and-mythos-5-1)
- [Claude Fable 5 and Claude Mythos 5, Anthropic, 9 Jun 2026](https://anthropic.com/news/claude-fable-5-mythos-5)
- [Redeploying Fable 5, Anthropic, 30 Jun 2026](https://www.anthropic.com/news/redeploying-fable-5)
</div>
