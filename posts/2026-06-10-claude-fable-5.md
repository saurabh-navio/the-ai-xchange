---
layout: post
title: "Claude Fable 5: a Mythos-class model for everyone, with a safety net"
subtitle: "One model, two versions. The public one hands risky questions to a different model."
date: 2026-06-10 09:00:00 +0530
categories: [Launches]
tags: [anthropic, claude, models, safety]
featured: true
---

Yesterday Anthropic released Claude Fable 5 and Claude Mythos 5.

What Anthropic says:

- **Fable 5** is a Mythos-class model that Anthropic calls "safe for general use," and its most capable generally available model.
- **Mythos 5** is the same underlying model with some safeguards removed, for a small group of cyberdefenders and infrastructure providers in Project Glasswing, and soon select biology researchers.
- **Price:** $10 per million input tokens and $50 per million output, less than half the price of Claude Mythos Preview.
- **The safety net:** classifiers send cybersecurity, biology, chemistry and distillation requests to Claude Opus 4.8 instead, and tell the user. Anthropic says this happens in fewer than 5% of sessions.
- **Customer results:** Hex says it's the first model to pass 90% on its core analytics benchmark. Shortcut says it beats Opus 4.8 on its spreadsheet tests while finishing 25% to 30% faster.
- **Subscriptions:** included in Pro, Max, Team and seat-based Enterprise plans through 22 June. After that, it needs usage credits until capacity allows.

As this blog covered in April, Anthropic held back its Mythos model and shared it only with security partners through Project Glasswing. Fable 5 is the answer to the obvious next question: how do you give everyone that capability without handing out the dangerous parts?

The answer is routing. Most questions go to the powerful model. A small slice, in the riskiest areas, go to a more cautious one, and the user is told.

I think that's a sensible design, and an honest one. The alternative is a model that refuses awkwardly or quietly gives weaker answers. Telling people when and why is better.

<div class="sources" markdown="1">
## Sources
- [Claude Fable 5 and Claude Mythos 5, Anthropic, 9 Jun 2026](https://anthropic.com/news/claude-fable-5-mythos-5)
- [Anthropic Launches Claude Fable 5, Its First Public Mythos-Class Model, MacRumors, 9 Jun 2026](https://www.macrumors.com/2026/06/09/anthropic-fable-5/)
- [Project Glasswing, Anthropic, 7 Apr 2026](https://www.anthropic.com/project/glasswing)
</div>
