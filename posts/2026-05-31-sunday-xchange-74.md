---
layout: post
title: "Sunday Xchange: Opus 4.8, a 750,000-line port and translation on a phone"
subtitle: "A model that flags its own mistakes, hundreds of parallel agents, and Tencent's small translator."
date: 2026-05-31 09:00:00 +0530
categories: [Xchange]
tags: [roundup]
---

**The week in three lines**

- Tencent open-sourced Hy-MT2, translation models from 1.8 billion parameters up, covering Hindi, Tamil, Telugu, Bengali, Marathi, Gujarati and Urdu, under Apache 2.0.
- Anthropic released Claude Opus 4.8 at the same price, with a faster mode and a model about four times less likely to let its own code flaws pass unremarked.
- Claude Code's dynamic workflows ran hundreds of subagents in parallel; Jarred Sumner used them to port Bun from Zig to Rust, with 99.8% of tests passing.

Plus, on this blog: Gemini Omni's talk-to-edit video, when search becomes an agent, and the fight for your first ten minutes.

**The pattern:** trust through checking. The Bun port worked because of tests. Opus 4.8's headline is that it reports its own mistakes. Even video now carries marks you can check. As AI does more, being able to verify its work becomes the main feature.

**One repo:** Tencent's Hy-MT2 on Hugging Face. If you speak an Indian language, try it on a paragraph you know well.

**One person:** Jarred Sumner, for trying a rewrite most teams would never dare, and for being clear it wasn't in production yet.

**Month in one line:** May was about getting AI into real work: finance, small business, deployment teams and background agents.

<div class="sources" markdown="1">
## Sources
- [Hy-MT2-1.8B, Tencent on Hugging Face, 21 May 2026](https://huggingface.co/tencent/Hy-MT2-1.8B)
- [Introducing Claude Opus 4.8, Anthropic, 28 May 2026](https://www.anthropic.com/news/claude-opus-4-8)
- [Introducing dynamic workflows in Claude Code, Anthropic, 28 May 2026](https://claude.com/blog/introducing-dynamic-workflows-in-claude-code)
</div>
