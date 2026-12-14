---
layout: post
title: "Mistral Small 4 rolls three models into one"
subtitle: "Reasoning, vision and coding in a 119B open model under Apache 2.0."
date: 2026-03-17 09:00:00 +0530
categories: [Open Source]
tags: [mistral, open-weights, europe]
---

Yesterday Mistral released Mistral Small 4, and Simon Willison was quick to try it.

What Simon's post covers:

- **Size:** 119 billion parameters, mixture-of-experts, with 6 billion active at a time.
- **Licence:** Apache 2.0, so you can use it commercially.
- **The pitch:** Mistral calls it "the first Mistral model to unify the capabilities of our flagship models": Magistral for reasoning, Pixtral for images and Devstral for agentic coding.
- **Reasoning switch:** a reasoning effort setting of "none" or "high".
- **Download size:** about 242GB on Hugging Face.
- **Simon's pelican test:** his favourite prompt, an SVG of a pelican riding a bicycle, came out with an upside-down, mangled bike.
- **Also released:** Leanstral, an open model tuned for Lean 4, a language for writing mathematical proofs that a computer can check.

The "small" name is relative. 119 billion parameters won't run on a laptop. But with only 6 billion active for each token, it runs fast for its size.

The bigger idea is consolidation. For two years, labs have released a separate model for every job: one for chat, one for code, one for images, one for thinking. Developers had to juggle them. Now the trend is one model with a dial. Mistral, like others, is saying: pick the effort, not the model.

That's good design. In a kitchen, you don't want five knives for five vegetables. You want one good knife and the skill to use it differently.

Europe's leading lab keeping its models open under a permissive licence also matters. It means a real choice for anyone who doesn't want to depend on the US or China.

<div class="sources" markdown="1">
## Sources
- [Introducing Mistral Small 4, Simon Willison, 16 Mar 2026](https://simonwillison.net/2026/Mar/16/mistral-small-4/)
</div>
