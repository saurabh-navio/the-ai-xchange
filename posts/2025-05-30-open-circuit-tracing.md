---
layout: post
title: "Anyone can now trace a model's thoughts"
subtitle: "Anthropic open-sourced its circuit tracing tools, so researchers can map how open models like Gemma and Llama reach answers."
date: 2025-05-30 09:00:00 +0530
categories: [Research]
tags: [Anthropic, interpretability, open source]
---

In March, Anthropic showed "attribution graphs", diagrams of the internal steps a model takes to reach an answer. Now it has released the tools so anyone can make them.

From Anthropic's post:

- An open-source library, **circuit-tracer**, that generates attribution graphs for popular open-weights models.
- An interactive **explorer hosted on Neuronpedia** to view, annotate and share graphs.
- You can also **test ideas** by changing feature values and seeing how the output changes.
- The team used it to study multi-step reasoning and multilingual representations in **Gemma-2-2b** and **Llama-3.2-1b**.
- It was built by participants in the **Anthropic Fellows** programme, with **Decode Research**, which built the Neuronpedia integration.

The post repeats the worry from Dario Amodei's April essay: "our understanding of the inner workings of AI lags far behind the progress we're making in AI capabilities."

Why I think this matters: until now, this kind of research mostly happened inside a few big labs, on their own models. You had to trust their pictures. Now a graduate student with a laptop can run the same method on an open model and check, argue, or extend the work.

That is how science is supposed to work. Results become much more trustworthy when other people can reproduce them.

For me personally this is exciting. I'm moving into AI research, and interpretability is one of the few areas where careful thinking can matter more than a huge compute budget. A 2-billion-parameter model is small enough to study properly.

It is a small release. It may age into a very important one.

<div class="sources" markdown="1">
## Sources
- [Open-sourcing circuit tracing tools, Anthropic, 29 May 2025](https://www.anthropic.com/research/open-source-circuit-tracing)
- [circuit-tracer, GitHub](https://github.com/safety-research/circuit-tracer)
</div>
