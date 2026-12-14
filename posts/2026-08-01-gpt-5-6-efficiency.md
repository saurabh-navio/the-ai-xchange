---
layout: post
title: "OpenAI explains how GPT-5.6 got cheaper"
subtitle: "Three tiers, faster kernels and a harness built for cache hits. The cost story is now an engineering story."
date: 2026-08-01 09:00:00 +0530
categories: [Business]
tags: [openai, gpt, pricing]
---

As this blog has covered, OpenAI previewed GPT-5.6 Sol at the end of June. On Wednesday it published a long piece on how the GPT-5.6 family is served so cheaply.

What OpenAI says:

- **Three tiers:** Sol is the flagship. Terra matches GPT-5.5 on intelligence benchmarks at half the price. Luna is the fastest and cheapest, priced 80% below Sol.
- **Sol against the competition:** with maximum reasoning, OpenAI says Sol beats Claude Fable 5 on the Artificial Analysis Coding Agent Index at less than half the cost.
- **Serving:** kernel work cut end-to-end serving costs by 20%. Speculative decoding improved token generation efficiency by more than 15%.
- **Harness:** tool output is capped at 10,000 tokens by default, and context is append-only with tools in a fixed order, so the prompt cache gets hit more often.

The page doesn't give absolute prices, so I won't guess at them.

What I find interesting is where the savings come from. A year ago "cheaper" usually meant a smaller model. Here a good part of it is plumbing: kernels, caching and how the agent's working memory is laid out.

I ran kitchens for ten years. Margins were never won on the menu. They were won in the prep room, in how you stored things and how little you threw away. This is the same idea. The model is the menu. The harness is the prep room.

For builders, one practical lesson stands out. If your prompts change their order on every call, you're paying for that. Keep the stable parts stable and put new information at the end.

<div class="sources" markdown="1">
## Sources
- [How GPT-5.6 fuses frontier intelligence with frontier efficiency, OpenAI, 29 Jul 2026](https://openai.com/index/gpt-5-6-frontier-intelligence-efficiency/)
- [Previewing GPT-5.6 Sol: a next-generation model, OpenAI, 26 Jun 2026](https://openai.com/index/previewing-gpt-5-6-sol/)
</div>
