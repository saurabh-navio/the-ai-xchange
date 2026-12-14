---
layout: post
title: "Google's Gemini can now use a web browser"
subtitle: "The Gemini 2.5 Computer Use model clicks, types and scrolls through websites one step at a time, with a safety check on every action."
date: 2025-10-08 09:00:00 +0530
categories: [Research]
tags: [Google, Gemini, agents, computer use, browsers]
---

Google DeepMind released the **Gemini 2.5 Computer Use** model in preview for developers. From Google:

- It's built on **Gemini 2.5 Pro** and lets an agent **click, type and scroll** on web pages.
- It works in a loop. The model sees a screenshot, picks one action, your code carries it out, and a new screenshot goes back. Repeat until the job is done.
- It's **mainly built for web browsers**. It shows promise on mobile, but it is **not yet optimised for desktop** control.
- Google says it beats other options on web and mobile benchmarks, with lower latency.
- A separate **safety service checks each step** before it runs. Developers can make the agent ask for confirmation before risky actions like purchases.
- It's available through the **Gemini API** in Google AI Studio and Vertex AI.

This is the third big "AI uses your computer" release in a few months. OpenAI launched ChatGPT agent in July. Anthropic started piloting Claude in Chrome in August. Now Google.

Why are all of them racing here? Because most of the world's useful software was built for humans with a mouse, not for programs. Booking forms, government portals, old office systems. If an AI can use a screen the way we do, it can work with all of that without anyone rebuilding it.

The step-by-step design is the right one. One action, then look again. It's slower than doing everything at once, but it's how a careful person works too, and it gives a safety check a chance to stop a bad click before it happens.

For now, this is for developers. But give it a year and I expect "just ask the AI to fill the form" to be normal.

<div class="sources" markdown="1">
## Sources
- [Introducing the Gemini 2.5 Computer Use model, Google, 7 Oct 2025](https://blog.google/technology/google-deepmind/gemini-computer-use-model/)
- [Introducing ChatGPT agent: bridging research and action, OpenAI, 17 Jul 2025](https://openai.com/index/introducing-chatgpt-agent/)
- [Piloting Claude in Chrome, Anthropic, 25 Aug 2025](https://claude.com/blog/claude-for-chrome)
</div>
