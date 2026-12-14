---
layout: post
title: "Anthropic says it cut copied reasoning by 10 to 100 times"
subtitle: "How distillation attacks work, and what Anthropic gave up to stop them."
date: 2026-10-14 09:00:00 +0530
categories: [Business]
tags: [anthropic, security, distillation]
---

Anthropic published a post on 12 October about "distillation attacks": covert, large-scale efforts to copy one model's abilities into another without permission, often through networks of fake accounts.

**What Anthropic reports:**

- **Why reasoning matters:** a model trained on Claude's summarised reasoning scored 71.8% on SWE-bench Verified. Trained on full reasoning, 80.4%. The full thinking is what's worth stealing.
- **Scale:** attackers used proxy networks with hundreds of thousands of accounts. One managed more than 20,000 at once.
- **Defenses:** reasoning is now visible only to the organisation that made the request; a classifier blocks extraction attempts with a false positive rate under 0.1%; and suspected distillers face stricter limits and bans.
- **Result:** Anthropic estimates the reasoning tokens extracted on its platform fell 10 to 100 times or more.

Anthropic names specific Chinese labs in the post. Those are its claims, and I can't check them, so I'll leave the accusations to the companies and courts.

What I find honest is the cost. Anthropic says it turned away meaningful revenue and trillions of tokens of paying traffic, and some legitimate developers had to change their code.

There's a teaching parallel. When I write a good practice paper, I don't mind students learning from it. I mind when a coaching centre photocopies it, removes my name and sells it. The line between learning from someone and copying them has always been blurry. Distillation is that fight at internet scale.

Anthropic calls it a "cat-and-mouse" game, and says the whole industry needs to help. That's probably right.

<div class="sources" markdown="1">
## Sources
- [Strengthening our defenses against distillation attacks, Anthropic, 12 Oct 2026](https://www.anthropic.com/news/distillation-defenses)
</div>
