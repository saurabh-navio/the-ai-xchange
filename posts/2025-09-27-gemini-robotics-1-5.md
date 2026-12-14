---
layout: post
title: "Gemini Robotics 1.5: robots that think before they move"
subtitle: "One model plans, another acts, and skills learned on one robot transfer to a different one."
date: 2025-09-27 09:00:00 +0530
categories: [Research]
tags: [Google DeepMind, robotics, Gemini, physical AI]
---

Google DeepMind released two robotics models. From DeepMind:

- **Gemini Robotics 1.5** is a vision-language-action model. It "turns visual information and instructions into motor commands for a robot to perform a task." It can **think before acting** and explain its steps.
- **Gemini Robotics-ER 1.5** is an embodied reasoning model. It "reasons about the physical world, natively calls digital tools and creates detailed, multi-step plans," acting as the planner that guides the first model.
- Motions learned on one robot can **transfer to another**: tasks learned on the ALOHA 2 robot work on Apptronik's **Apollo** humanoid and a two-armed **Franka** robot.
- Example tasks: "Sort my laundry by color," or sorting objects into compost, recycling and trash **based on local rules**, which means looking up the rules first.
- ER 1.5 is available to developers through the **Gemini API**. Gemini Robotics 1.5 is with select partners.

The recycling example is my favourite, because it shows how many kinds of intelligence one ordinary task needs.

The robot has to understand the instruction. Search for the local rules, because they differ from city to city. Recognise each object. Decide which bin it goes in. Then physically pick it up and put it there without dropping it.

Every person does that without thinking. For a robot, it's planning, knowledge, vision and motor control all at once. Splitting the job between a "planner" model and an "actor" model mirrors how we do it too: you decide what to do, then your body does it.

The transfer result matters a lot. Robots come in many shapes. If every new robot has to learn every skill from scratch, progress is slow. If skills move between bodies, every robot benefits from what the others learned.

A month ago, NVIDIA sold Jetson Thor as a robot brain. Now DeepMind is releasing the models to run on such brains. The pieces of "physical AI" are arriving quickly.

<div class="sources" markdown="1">
## Sources
- [Gemini Robotics 1.5 brings AI agents into the physical world, Google DeepMind, 25 Sep 2025](https://deepmind.google/discover/blog/gemini-robotics-15-brings-ai-agents-into-the-physical-world/)
</div>
