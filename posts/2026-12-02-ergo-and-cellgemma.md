---
layout: post
title: "Two big open models in one day: Amazon's Ergo for code and Google's CellGemma for cells"
subtitle: "A 1.1-trillion-parameter coding model you can run yourself, and a model that predicts how cells respond to drugs."
date: 2026-12-02 09:00:00 +0530
categories: [Open Source]
tags: [amazon, google, open-models, biology, coding]
---

Two open-weight releases on Hugging Face caught my eye this week, from two very different worlds.

**Amazon Ergo**

- **Who:** Amazon's Frontier Model Research team. The model card dates it 1 December.
- **What:** an open-weights model for software engineering and agent work. Text only.
- **Size:** 1.1 trillion parameters in total, 55 billion active for each token, with a 1-million-token context window.
- **Licence:** Amazon's own open-weights licence, free to use, change and redistribute, including commercially, under an acceptable use policy.
- **Scores:** 74.2 on DeepSWE. Amazon's card notes Kimi K3.1 Pro scores higher on several benchmarks.
- **Speed and price on Amazon Bedrock:** over 400 output tokens per second, at $1 per million input tokens and $3 per million output.
- **Honest limits:** it always reasons, which wastes tokens on simple tasks, and it trails the strongest closed models on first-try accuracy. Amazon recommends letting the agent test its own changes.

**Google CellGemma**

- **What:** a research model from Google DeepMind that predicts how cells respond to things like drugs, gene knockdowns and immune signals.
- **Built on:** Gemma 4 E4B, with about 20,000 human gene names added as single tokens.
- **Trained on:** large public single-cell RNA datasets, then fine-tuned on 10 public perturbation datasets.
- **Licence:** Apache 2.0.
- **Results:** better than a simple baseline on every held-out split listed, sometimes by a lot (0.56 against 0.26 on one), sometimes barely.
- **Limit:** "intended strictly for research purposes and must not be used for clinical diagnosis." Predictions need lab checks.

CellGemma is the one that excites the biotech student in me. Testing how a cell reacts to a drug costs time and money for every single experiment. A model that ranks which genes will likely change, before you touch a pipette, helps a lab choose which experiments are worth running.

Ergo matters for a different reason: a trillion-parameter coding model with open weights means companies can run serious coding agents without sending their code anywhere.

<div class="sources" markdown="1">
## Sources
- [Ergo, Amazon on Hugging Face](https://huggingface.co/Amazon-FMR/Ergo)
- [CellGemma E4B, Google on Hugging Face](https://huggingface.co/google/cellgemma-e4b)
</div>
