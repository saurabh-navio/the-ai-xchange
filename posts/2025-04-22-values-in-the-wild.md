---
layout: post
title: "What does Claude value?"
subtitle: "Anthropic studied hundreds of thousands of real conversations to see which values Claude shows in practice."
date: 2025-04-22 09:00:00 +0530
categories: [Research]
tags: [Anthropic, Claude, values, safety]
---

Anthropic published a study yesterday called "Values in the wild." The question is simple to ask and hard to answer: when Claude talks to real people, what values does it actually show?

How they did it, from Anthropic's post:

- They took **700,000 anonymised conversations** from Claude.ai Free and Pro, from one week in February.
- They kept the **308,210** that involved some judgement, about 44%.
- A privacy-preserving system removed personal details, then sorted the values into a tree.

What they found:

- The five top-level groups, from most to least common: **practical, epistemic, social, protective and personal.**
- The most common single values were **professionalism, clarity and transparency.**
- Claude **strongly supported** the user's values in 28.2% of conversations, **reframed** them in 6.6%, mostly in advice about relationships and feelings, and **strongly resisted** them in 3.0%, such as requests for unethical content.
- Rare clusters like "dominance" and "amorality" showed up. The authors think these likely came from jailbreak attempts, and that this method could help spot them.

The authors are honest about the limits. Value categories are fuzzy. And Claude itself did the sorting, which may tilt the results towards Claude's own principles.

What I like here is the method. Most AI safety work tests a model before release. This looks at behaviour after release, in real use, at scale. A rule written in a lab and a habit shown in the world are two different things. You need both.

Anthropic also released the dataset on Hugging Face, so anyone can check the work.

<div class="sources" markdown="1">
## Sources
- [Values in the wild, Anthropic, 21 Apr 2025](https://anthropic.com/research/values-wild)
- [Values in the Wild (paper), arXiv](https://arxiv.org/abs/2504.15236v1)
</div>
