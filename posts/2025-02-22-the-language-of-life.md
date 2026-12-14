---
layout: post
title: "The language of life"
subtitle: "Arc Institute and NVIDIA released Evo 2, a fully open model trained on 9.3 trillion DNA letters from across the tree of life."
date: 2025-02-22 09:00:00 +0530
categories: [Open Source]
tags: [Evo 2, biology, Arc Institute, NVIDIA, genomics]
---

I studied biotechnology before I ever taught physics, so this one made me happy.

On 19 February, the Arc Institute and NVIDIA, with collaborators at Stanford, UC Berkeley and UCSF, released Evo 2.

Evo 2 is a language model, but instead of words it reads DNA. The facts from Arc's announcement:

- Trained on over 9.3 trillion nucleotides from more than 128,000 whole genomes, covering bacteria, archaea, phages, plants, humans and more.
- It can read up to 1 million DNA letters at once.
- Trained for several months on more than 2,000 NVIDIA H100 GPUs.
- In tests on variants of BRCA1, a gene linked to breast cancer, it predicted whether a mutation was harmless or potentially harmful with over 90% accuracy.

And the best part: it is fully open. Code, model weights and training data are all shared.

The team also left out genomes of pathogens that infect humans from the training data, as a safety measure.

Why does this matter? Biology has a reading problem. We can sequence DNA cheaply now. Understanding what a change in one letter does is the hard part. A model that has read the genomes of a huge slice of life can make an informed guess.

For students who love both biology and computers: this is your field. It barely existed ten years ago. Start with the Evo 2 repository.

<div class="sources" markdown="1">
## Sources
- [AI can now model and design the genetic code for all domains of life with Evo 2, Arc Institute, 19 Feb 2025](https://www.arcinstitute.org/news/evo2)
</div>
