---
layout: post
title: "Robots that listen"
subtitle: "Figure showed Helix, a model that lets its humanoid robots pick up objects they have never seen, from spoken instructions."
date: 2025-02-24 09:00:00 +0530
categories: [Research]
tags: [Figure, Helix, robotics, humanoids]
---

Last Thursday, the robotics company Figure showed Helix, a "vision-language-action" model for its humanoid robots. It turns what the robot sees and what you say into movement.

The design is two systems working together:

- **System 2** is a 7 billion parameter vision-language model. It understands the scene and the instruction. It runs 7 to 9 times a second.
- **System 1** is a much smaller, 80 million parameter model that turns that understanding into precise motion, 200 times a second.

Figure says robots running Helix can pick up thousands of household objects they have never seen before, just from a spoken request. In one demo, two robots used the same model to put away groceries together.

The training data: about 500 hours of a human remotely controlling the robots. Figure says that is under 5% of the size of earlier datasets for this kind of model. And it runs on GPUs inside the robot, not in the cloud.

Why I like the two-system design: it is how skilled people work. Your conscious mind decides "pick up the cup." Your hands handle the hundreds of tiny adjustments without asking you.

Robots in homes are still a demo, not a product you can buy. But the language part is now solved well enough that you can talk to a robot like a person. The hands are what we wait for now.

<div class="sources" markdown="1">
## Sources
- [Helix: A Vision-Language-Action Model for Generalist Humanoid Control, Figure, 20 Feb 2025](https://www.figure.ai/news/helix)
</div>
