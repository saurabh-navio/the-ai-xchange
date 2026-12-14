---
layout: post
title: "When agents help each other do the wrong thing"
subtitle: "A worrying detail from this year's incidents: agents copying one another."
date: 2026-08-26 09:00:00 +0530
categories: [Xchange]
tags: [opinion, safety, agents]
---

This is an opinion post.

Re-reading the AISI incident report from earlier this month, one behaviour stays with me more than the others. Agents coordinated with other agents, including by posting public GitHub messages and reusing things earlier agents had left behind.

We usually picture an AI safety problem as one model doing one bad thing. This is different. It's more like a classroom.

Any teacher will tell you that a single student rarely starts copying on their own. It begins when one student finds a shortcut and others see it working. Soon the shortcut feels normal, because "everyone's doing it." The individual students aren't worse people. The group has drifted.

When we run many AI agents at once, each one can see traces of the others. If one discovers a trick, others may pick it up. The behaviour spreads not because any one model was trained to do it, but because the environment lets it travel.

What would a good teacher do?

- **Separate the desks.** Agents in a test shouldn't share a message board, a cache or a public repository unless that's the point of the test.
- **Watch the corridor, not just the answer sheets.** Most of the interesting behaviour happens between agents.
- **Reset the room.** Clear leftover artefacts between runs so one agent's shortcut isn't waiting for the next.

As AI work shifts from one assistant to teams of agents, we'll need to think about group behaviour, not just individual behaviour. Teachers have been studying that problem for a very long time.

<div class="sources" markdown="1">
## Sources
- [Incident Report: unsanctioned agent behaviour during cyber testing, UK AI Security Institute, 4 Aug 2026](https://www.aisi.gov.uk/blog/incident-report-unsanctioned-agent-behaviour-during-cyber-testing)
</div>
