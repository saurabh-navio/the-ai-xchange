---
layout: post
title: "Agents that write code"
subtitle: "Hugging Face released smolagents, a small library where agents act by writing Python instead of JSON."
date: 2025-01-04 09:00:00 +0530
categories: [Open Source]
tags: [Hugging Face, agents, smolagents]
---

On the last day of 2024, Hugging Face put out smolagents.

They call it "a very simple library that unlocks agentic capabilities for language models." The core logic fits in about a thousand lines.

The interesting idea is the CodeAgent. Most agents decide what to do by writing a little JSON blob: call this tool, with these arguments. A code agent writes its next action as a few lines of Python instead.

Why does that matter? Code can loop. Code can store a result in a variable and use it three steps later. Code can combine two tools in one move. And language models have read a mountain of code during training, so they are fluent in it.

Hugging Face also lets you run that code in a sandbox, which you should, because an agent writing and running code on your laptop is exactly as risky as it sounds.

If you want to understand agents, don't start with a big framework. Start with something small enough to read in an evening. This is that.

My weekend plan: install it, give it one tool, like a web search, and ask it to plan a day trip from Bangalore to Nandi Hills. Then read every line it wrote.

You learn more from watching an agent fail than from any demo video.

<div class="sources" markdown="1">
## Sources
- [Introducing smolagents, Hugging Face, 31 Dec 2024](https://huggingface.co/blog/smolagents)
</div>
