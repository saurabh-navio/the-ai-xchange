---
layout: post
title: "MedChemBench: AI reads drug chemistry well, but still struggles to choose"
subtitle: "OpenAI's new benchmark finds strong structure skills and only about half marks on picking compounds."
date: 2026-11-24 09:00:00 +0530
categories: [Research]
tags: [openai, chemistry, drug-discovery, benchmarks]
---

OpenAI published "Can AI help scientists identify promising drug candidates?" on 20 November, introducing a benchmark called MedChemBench.

**What it is:** 99 problems built from 117 papers and patents, covering 761 different molecules. The questions ask models to:

- reconstruct a molecule's structure, including how atoms connect and their 3D arrangement,
- reason from the experimental evidence given,
- rank and choose compounds,
- predict numerical properties.

**Scores, share of available credit:**

- GPT-6.2 Astra: 84.5%
- GPT-6 Astra: 83.3%
- GPT-6.1 Sol: 82.0%
- GPT-6.1 Terra: 75.1%
- GPT-5.6 Sol: 58.2%

**The interesting part:** Astra scored 95.4% on structure, but only about half the available credit on choosing compounds and predicting numbers.

**Limits OpenAI states itself:** "These results do not establish whether models can discover new drugs or improve laboratory decisions." Models may have seen the source papers in training. Each answer was one attempt, with no tools and no new experiments.

This matches what I saw when I studied biotech. Drawing a molecule correctly is learnable. Knowing which of ten similar molecules will work in a living body was always the hard part.

So AI is a very good reader of chemistry right now, and a much weaker judge. That's still useful. A student who can read every paper in a week and summarise the evidence saves a lab months. But the bet on which compound to make next still needs people who've been wrong before.

<div class="sources" markdown="1">
## Sources
- [Can AI help scientists identify promising drug candidates?, OpenAI, 20 Nov 2026](https://openai.com/index/introducing-medchembench/)
</div>
