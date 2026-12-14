---
layout: post
title: "Qwen3.8-Flash-Next is an early look at Qwen4"
subtitle: "A 125B model with 6B active parameters and 51B of n-gram embeddings, released as a preview of the next architecture."
date: 2026-08-28 09:00:00 +0530
categories: [Open Source]
tags: [qwen, alibaba, open-weights, architecture]
---

Yesterday Alibaba's Qwen team released Qwen3.8-Flash-Next with open weights. The model page calls it an "experimental preview of the architecture that will underpin Qwen4."

From the Hugging Face page:

- **Size:** a 125 billion parameter language model, plus 51 billion parameters of n-gram embeddings and a small multi-token prediction module.
- **Active:** 6 billion parameters per token.
- **Context:** 262,144 tokens natively, extendable to one million.
- **Licence:** qwen-community-1.0.
- **What's new:** hybrid attention, gated residuals, n-gram embeddings and a revised training recipe.
- **Qwen's own numbers:** 62.5 on SWE-bench Pro, 91.9 on LiveCodeBench v6 and 91.7 on GPQA Diamond, the best in its own table on those tests.

The n-gram embeddings are the unusual part. Most models look up one entry per token. This one also keeps entries for 20 million common two- and three-token phrases. Think of it as a memory of frequent word pairs and triples, stored separately so the expensive part of the model doesn't have to work them out each time.

That's how fluent readers work, by the way. A good reader doesn't decode "in order to" word by word. They recognise the phrase at once and save effort for the hard parts.

Releasing the architecture early, as open weights, is generous and smart. The community will find the problems before Qwen4 ships. And 6 billion active parameters makes it cheap enough for many people to actually try.

<div class="sources" markdown="1">
## Sources
- [Qwen3.8-Flash-Next, Qwen on Hugging Face](https://huggingface.co/Qwen/Qwen3.8-Flash-Next)
- [August 2026 AI Releases, ThursdAI](https://thursdai.news/releases/2026-08)
</div>
