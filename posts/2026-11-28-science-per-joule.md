---
layout: post
title: "Science per joule: measuring computers by what they discover, not what they draw"
subtitle: "NVIDIA proposes judging supercomputers by useful science per unit of energy. A climate model shows why."
date: 2026-11-28 09:00:00 +0530
categories: [Research]
tags: [nvidia, energy, climate, hpc]
---

Kibibi Moseley and Sridutt Bhalachandra of NVIDIA published a post on 18 November with an idea any physics teacher will love: measure a computer by the science it produces for each joule of energy it uses.

**The idea:** a research centre has a fixed power budget. So the question isn't "how fast is the chip?" but "how much useful work do we get per unit of energy?" For a climate model, that's simulated days per joule. For molecular dynamics, it's atom-timesteps per joule.

**The climate example, the ICON model:**

- **Task:** one simulated day of the whole atmosphere at about 5 km resolution.
- **Old setup:** 120 H100 GPUs.
- **New setup:** a GB200 NVL72 with 72 GPUs, 40% fewer.
- **Result:** about 20% more simulated days per unit of energy, finishing in almost the same time: 1,808 seconds against 1,786.

**A warning in the post:** if you estimate energy from a chip's rated power instead of measuring it, you can be badly wrong. Using rated power would have overstated GPU energy by 13% to 32% on H100 and 39% to 77% on GB200.

**Their advice:** measure actual power, compare the same problem size, say whether you counted just the GPUs or the whole system, and skip setup and file-loading time.

This is the lab notebook lesson I spent years teaching Class XI students. The label on a resistor says one thing. The multimeter says another. Trust the multimeter.

It also matters for any country building AI data centres, India included. Asking "how much science per unit of electricity?" is a much better question than "how many GPUs did we buy?"

<div class="sources" markdown="1">
## Sources
- [Connecting Energy Use to Scientific Output with Science per Joule, NVIDIA Technical Blog, 18 Nov 2026](https://developer.nvidia.com/blog/connecting-energy-use-to-scientific-output-with-science-per-joule/)
</div>
