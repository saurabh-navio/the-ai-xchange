---
layout: post
title: "An AI weather model that simulates the whole planet at 5 km, using far less energy"
subtitle: "NVIDIA and three US national labs built STRATA, an AI emulator of a storm-resolving model, with open code and weights."
date: 2026-12-10 09:00:00 +0530
categories: [Research]
tags: [nvidia, climate, weather, energy]
---

On 8 December, the NVIDIA Technical Blog described STRATA, built by NVIDIA Research with scientists at Lawrence Berkeley, Pacific Northwest and Lawrence Livermore National Laboratories. The paper is slated for NeurIPS 2026.

**What it is:** an AI model that learns to imitate SCREAM, a physics-based global model that resolves individual storms. STRATA is not a physics solver. It's an AI emulator.

**The numbers, from the post's table:**

- **Grid:** 4.9 km, about 25 million columns and 128 vertical levels, in 10-minute steps.
- **SCREAM on the Frontier supercomputer:** 460 simulated days per real day, at 0.78 simulated days per megawatt-hour.
- **STRATA on 512 H100 GPUs:** 741 simulated days per real day, at 47.3 per megawatt-hour.
- **Scaling:** about 98.4% of ideal efficiency from 8 to 512 GPUs.
- **Openness:** code, weights and datasets are on GitHub and Hugging Face.

That's where the "more than 50 times the energy efficiency" headline comes from. Note that the two ran on different hardware.

**The caveats the authors list, which I respect:**

- Large weather patterns drift over long runs.
- It inherits SCREAM's biases.
- It wasn't trained as a forecast model.
- Its storm detail hasn't been checked against real observations.

As this blog covered last month, NVIDIA has been pushing "science per joule" as the right way to judge computers. This is the strongest example yet.

Why I care, living in a country that runs on the monsoon: the authors' stated goal is to make kilometre-scale global simulation practical for everyday science, not just rare "hero runs." If that works, climate researchers everywhere, including here, could experiment far more often. But it's a research tool, not a forecast. The authors are clear about that, and so should we be.

<div class="sources" markdown="1">
## Sources
- [Run Global Kilometer-Scale Weather Simulations with 50x More Energy Efficiency, NVIDIA Technical Blog, 8 Dec 2026](https://developer.nvidia.com/blog/run-global-kilometer-scale-weather-simulations-with-50x-more-energy-efficiency/)
- [Connecting Energy Use to Scientific Output with Science per Joule, NVIDIA Technical Blog, 18 Nov 2026](https://developer.nvidia.com/blog/connecting-energy-use-to-scientific-output-with-science-per-joule/)
</div>
