---
layout: post
title: "Thinking Machines builds an AI that listens while it talks"
subtitle: "Interaction Models process speech, video and text in 200 millisecond slices."
date: 2026-05-12 09:00:00 +0530
categories: [Research]
tags: [thinking-machines, voice, real-time, research]
---

Yesterday Thinking Machines Lab published "Interaction Models: A Scalable Approach to Human-AI Collaboration," introducing a research model called TML-Interaction-Small.

What Thinking Machines says:

- **Size:** a 276 billion parameter mixture-of-experts model with 12 billion active, trained from scratch.
- **The idea:** instead of taking turns, the model takes in audio, video and text continuously and responds in real time, in 200 millisecond micro-turns. It can speak while listening and interject when something changes.
- **Two minds:** a background model handles longer reasoning and tool use while the interaction model keeps the conversation going and folds results in as they arrive.
- **Results:** 77.8 average on the FD-bench V1.5 audio test, against 39.0 to 54.3 for the instant-mode baselines in its table, and 0.40 seconds turn-taking latency.
- **Honest gaps:** a rival scores higher on one benchmark, and long sessions and unreliable connections remain hard.
- **Availability:** a research preview now, a limited preview in the coming months and wider release later this year.

Most voice assistants today are polite but strange. You speak, you stop, they think, they answer. Real conversation isn't like that. People nod, interrupt, say "wait, no" and change direction mid-sentence.

A model that listens while it talks could finally feel like talking to someone. That matters for teaching especially. A good tutor notices the moment a student looks confused and stops to explain, without waiting for the student to finish a full question.

The two-minds design is clever too. It's like a teacher who keeps the class engaged while quietly working out the answer to a hard question in the back of their mind.

<div class="sources" markdown="1">
## Sources
- [Interaction Models: A Scalable Approach to Human-AI Collaboration, Thinking Machines Lab, 11 May 2026](https://thinkingmachines.ai/blog/interaction-models)
</div>
