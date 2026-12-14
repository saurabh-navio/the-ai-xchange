---
layout: post
title: "Sakana's Fugu: a team of models behind one door"
subtitle: "An API that learns which models to combine for each task."
date: 2026-06-25 09:00:00 +0530
categories: [Research]
tags: [sakana, orchestration, multi-agent]
---

This week Sakana AI launched Fugu, which it describes as a "Multi-Agent System as a Model."

What Sakana says:

- **What it is:** one API, compatible with OpenAI's format, that coordinates a pool of specialised models behind the scenes.
- **How it works:** instead of a fixed, hand-designed workflow, Fugu learns how to assemble and coordinate agents for each task. It builds on two of Sakana's research papers presented at ICLR 2026, TRINITY and Conductor.
- **Versions:** Fugu (balanced), Fugu Ultra (highest quality), Fugu Max (cost-performance) and Fugu Cyber (cybersecurity).
- **Claims:** Sakana says Fugu Ultra is best or joint-best on five of eight benchmarks it tested, and Fugu Cyber scores 86.9% on CyberGym.
- **Availability:** through Sakana's console and platforms like OpenRouter and Vercel, but not yet in the EU.

Fugu is a different bet from most labs. Instead of "one model that does everything," it's "a manager that knows which specialist to ask." That's how most good organisations work.

The open question is cost and speed. Coordinating several models can mean more calls and more waiting. The value depends on whether the better answers are worth it for your task.

<div class="sources" markdown="1">
## Sources
- [Sakana Fugu: Multi-Agent System as a Model, Sakana AI](https://sakana.ai/fugu/)
- [June 2026 AI Releases, ThursdAI](https://thursdai.news/releases/2026-06)
</div>
