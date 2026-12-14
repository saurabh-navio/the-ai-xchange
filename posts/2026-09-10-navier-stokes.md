---
layout: post
title: "OpenAI claims a Navier-Stokes Millennium Prize solution, from 10,000 agents"
subtitle: "A singularity in a forced fluid, a Lean formalization, and no claim on the prize."
date: 2026-09-10 09:00:00 +0530
categories: [Research]
tags: [openai, mathematics, physics, research]
featured: true
---

On Tuesday OpenAI published "On the Navier-Stokes Millennium Prize Problem." If it holds up, it is one of the biggest claims in the history of AI.

What OpenAI says:

- **The result:** an internal system produced a proof that a smooth, initially still, three-dimensional incompressible fluid can develop a singularity, speeds that blow up, in finite time. The proof uses a smooth external force and keeps the energy finite. OpenAI says this settles the Clay Institute's problem in the forced form of its official statement.
- **The picture:** the singularity forms through a spiralling, stretching vortex whose core shrinks and speeds up.
- **How:** a multi-agent system on an unreleased internal model, with one group of about 10,000 agents working at once. It took about 88 hours, 2.7 million messages between agents and roughly 130 billion output tokens.
- **Checking:** a Lean formalization is published on GitHub. OpenAI says the Lean verification took 17 hours using GPT-6 Astra.
- **The prize:** "We do not intend to claim the Millennium Prize for this result."

OpenAI also notes concurrent work by Levent Alpöge and Tristan Buckmaster on a related forced Euler result, using an internal Anthropic model.

Navier-Stokes is the equation for how fluids move: the water in your tap, the air over a plane's wing. I teach its simpler cousins in Class XI. The Millennium question asks whether its solutions always stay well behaved. A proven blow-up would be a deep fact about the physical world's mathematics.

Two cautions. The page doesn't mention review by outside mathematicians yet. And Lean only checks that the proof proves the statement as formalised. Experts still need to confirm the formal statement matches the real problem. That review is now the most important thing in mathematics.

<div class="sources" markdown="1">
## Sources
- [On the Navier-Stokes Millennium Prize Problem, OpenAI, 8 Sep 2026](https://openai.com/index/navier-stokes-solution/)
</div>
