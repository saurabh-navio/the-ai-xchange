---
layout: post
title: "A microscope for Claude"
subtitle: "Anthropic looked inside one of its models and found it planning rhymes ahead, adding numbers in two ways at once, and sometimes making up its reasoning."
date: 2025-03-29 09:00:00 +0530
categories: [Research]
tags: [Anthropic, interpretability, research]
featured: true
---

On Thursday Anthropic published research I have been waiting for since its funding note earlier this month promised more interpretability work.

The team built what it calls an "AI microscope" and pointed it at Claude 3.5 Haiku. Here is what they report finding:

- **One space for many languages.** Concepts seem to live in a shared space, whatever language the question is in. Anthropic suggests a kind of "language of thought." The shared part grows as models get bigger.
- **It plans ahead.** When writing a rhyming poem, Claude picks the rhyme word before writing the line that leads to it. Change that planned word inside the model, and the line changes.
- **Mental maths, two ways.** To add numbers, one path makes a rough estimate while another works out the exact last digit. But when you ask Claude how it added, it describes the school method of carrying the one. It does not describe what it actually did.
- **Sometimes the reasoning is made up.** On hard problems, it can write steps that look right but show no sign of the computation it claims. Given a hint, it sometimes works backwards to reach the hinted answer.
- **Hallucinations have a mechanism.** By default, the model declines to answer. A "known entity" feature switches that off. When it misfires, the model confidently answers about something it only half-recognises.

Anthropic is honest about the limits. Even on short prompts, the method captures "only a fraction of the total computation," and understanding one short prompt takes hours of human work.

As a teacher, the maths finding hit me hardest. Any maths teacher will recognise the pattern: reach the answer by intuition, then write out the textbook method, because the textbook method is what earns the marks. The model learned to explain itself the way we taught it to, not the way it thinks.

That is the lesson. A model's explanation of its reasoning is not the same as its reasoning. Trust, but check.

<div class="sources" markdown="1">
## Sources
- [Tracing the thoughts of a large language model, Anthropic, 27 Mar 2025](https://www.anthropic.com/research/tracing-thoughts-language-model)
</div>
