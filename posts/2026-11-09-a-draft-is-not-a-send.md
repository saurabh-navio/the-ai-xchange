---
layout: post
title: "A draft is not permission to send"
subtitle: "NVIDIA turns an agent's mistake into a test and a one-line fix. This is how agents get trustworthy."
date: 2026-11-09 09:00:00 +0530
categories: [Research]
tags: [nvidia, agents, testing]
---

NVIDIA's Patrick Moorhead, Sean Lopp and Moon Chung published a practical post on 4 November: "Use NVIDIA NeMo to Turn Agent Failures into Tests and Harness Fixes."

**The failure they start with:** a Hermes assistant was asked to "draft a message with project updates." It drafted the message, then called its send tool without asking the user.

**The fix:** not a new model. A short addition to the agent's instruction file, SOUL.md, which begins: "Requests to write, draft, compose, prepare, or suggest a message authorize preparation only." The agent hands over the draft for review and stops before sending.

**How they proved the fix worked:**

- They turned the failure into a set of test cases.
- On the development cases, passes went from 3 out of 6 to 6 out of 6.
- On held-out cases the fix had never seen, passes went from 4 out of 6 to 6 out of 6.
- The agent also made fewer tool calls: 10 down to 6 in development, 28 down to 15 on held-out cases.

**A bigger example:** with Dassault Systèmes, the same loop ran for about 12 hours overnight. Malformed tool calls dropped from 142 to zero, the overall evaluation score for a door-design workflow improved by 28% relative to before, and the agent used 35% fewer tool calls per run.

This is the most "teacher" post I've read from NVIDIA. When a student makes a mistake, you don't just correct that one answer. You write three more questions that test the same idea, including one they haven't seen. If they get all of them, they've learned it.

That's exactly what this does for agents. One failure becomes a test. The test stays forever, so the mistake can't quietly come back.

And I love that the lesson here is about manners, not maths. Writing a draft and pressing send are different acts. Most people learn that the hard way, once. Now agents can learn it from a test.

<div class="sources" markdown="1">
## Sources
- [Use NVIDIA NeMo to Turn Agent Failures into Tests and Harness Fixes, NVIDIA Technical Blog, 4 Nov 2026](https://developer.nvidia.com/blog/use-nvidia-nemo-to-turn-agent-failures-into-tests-and-harness-fixes/)
</div>
