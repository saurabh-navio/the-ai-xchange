---
layout: post
title: "Cursor's Composer 2.5 shows how coding models are now made"
subtitle: "An open base model, a lot of synthetic practice, and a low price."
date: 2026-05-19 09:00:00 +0530
categories: [Launches]
tags: [cursor, coding, models]
---

Yesterday Cursor released Composer 2.5, its own coding model.

What Cursor says:

- **Built on an open model:** Composer 2.5 starts from the same open-source checkpoint as Composer 2, Moonshot's Kimi K2.5.
- **Training:** 25 times more synthetic tasks than Composer 2, plus better feedback during reinforcement learning, so the model learns which specific step in a long task went wrong.
- **Price:** $0.50 per million input tokens and $2.50 per million output tokens. A faster variant costs $3 and $15.
- **What's next:** Cursor says it is training a much larger model from scratch with SpaceXAI, using ten times more compute.

Three things stand out to me.

First, the base is open. A coding tool company took an open model from another company and trained it hard for its own use. That's becoming a common recipe, and it's a strong argument for open weights.

Second, synthetic practice. The model gets better mostly by doing far more practice problems, many of them generated. As a teacher, I find this very familiar. Students who do a hundred well-chosen problems beat students who read the chapter ten times.

Third, the feedback detail. Telling a learner exactly which step went wrong is more useful than a mark at the end. Good teachers do this with red ink in the margin. It's nice to see the same idea working for models.

If you code, the price is worth noting. Cheap, strong coding help makes it reasonable to let an agent try several approaches and keep the best one.

<div class="sources" markdown="1">
## Sources
- [Introducing Composer 2.5, Cursor, 18 May 2026](https://cursor.com/blog/composer-2-5)
</div>
