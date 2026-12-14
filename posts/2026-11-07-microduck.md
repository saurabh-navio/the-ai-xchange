---
layout: post
title: "AI agents helped teach a small robot to walk"
subtitle: "NVIDIA's Microduck project uses agents to plan, build the simulated course, and set up the robot."
date: 2026-11-07 09:00:00 +0530
categories: [Research]
tags: [nvidia, robotics, simulation]
---

A post on NVIDIA's Technical Blog from 23 October describes a lovely project: using AI agents to help teach a small robot called Microduck to walk over ramps and obstacles.

**How the work was split:**

- **Planning:** the Hermes agent with Nemotron 3.5 Bolt turned a text prompt into a step-by-step plan and listed the 3D parts the obstacle course would need.
- **Building:** another agent, Astra, modelled the parts in FreeCAD, added materials in Blender and exported them with previews and output checks.
- **Setup:** Astra also put the obstacle course together in Isaac Sim.
- **Training:** reinforcement learning in NVIDIA Isaac Lab, with 4,096 practice copies of the robot running in parallel on one workstation GPU.

The authors show a clip of a real Microduck walking with a policy trained in Isaac Lab, though they say detailed hardware deployment is outside the post's scope, and they report no results such as completion rates.

Why I like this: before a robot learns anything, someone has to build the 3D world it learns in, part by part. Here, agents did a lot of that grunt work, and people checked it.

That's a pattern I keep seeing: AI doesn't replace the scientist, it replaces the setup that stops the scientist from starting.

For engineering students in India, some of this is free: NVIDIA says Isaac Lab is open source and its SimReady library of more than 2,000 assets is free. Building a tiny walking robot in simulation would make a fantastic final-year project.

<div class="sources" markdown="1">
## Sources
- [Using AI Agents to Teach Robots Like Microduck to Walk in Simulation, NVIDIA Technical Blog, 23 Oct 2026](https://developer.nvidia.com/blog/using-ai-agents-to-teach-robots-like-microduck-to-walk-in-simulation/)
</div>
