---
layout: post
title: "OpenAI's ten advances in mathematics, with proofs a computer can check"
subtitle: "Sphere packing, Ramsey numbers, Erdős problems and more, credited to an internal version of Astra."
date: 2026-08-03 09:00:00 +0530
categories: [Research]
tags: [openai, mathematics, research]
featured: true
---

On Saturday OpenAI published ten results in mathematics and theoretical computer science. It says they "were achieved by an internal version of Astra, our next major model."

The ten areas:

- High-dimensional sphere packing
- Binary and spherical codes
- Group theory, on the existence of non-sofic groups
- Operator algebras, with a disproof of Connes's rigidity conjecture
- Lower bounds for the permanent in arithmetic circuit complexity
- Quantum parallel repetition
- Hardness of the closest vector problem in lattice cryptography
- Ehrhart's volume conjecture in geometry
- Multicolor Ramsey numbers, including Erdős problem 183
- Extremal graph theory, including Erdős problems 146 and 180

The detail I care about most: the model formalized each argument as a Lean certificate, and OpenAI published them on GitHub. Lean is a proof assistant. If a proof compiles, the logic has been checked step by step by a machine, not just by a tired referee at midnight.

OpenAI says humans helped prepare the manuscripts with the same model, and that it takes responsibility for their correctness. It estimates the compute at roughly $2,000 at Sol API rates. It also released the model's own narration of its reasoning for each problem.

What the page doesn't say is whether any of this has been peer reviewed. Lean checks that the proof proves the statement. A mathematician still has to check that the statement is the one that matters.

As this blog has covered, Terence Tao spent July explaining an AI-assisted counterexample to the Jacobian conjecture. A few weeks later we have ten results at once. That is the speed of change I keep warning my students about.

<div class="sources" markdown="1">
## Sources
- [Ten advances in mathematics and theoretical computer science, OpenAI, 1 Aug 2026](https://openai.com/index/ten-advances-in-mathematics/)
- [A digestion of the Jacobian conjecture counterexample, Terence Tao, 21 Jul 2026](https://terrytao.wordpress.com/2026/07/21/a-digestion-of-the-jacobian-conjecture-counterexample/)
</div>
