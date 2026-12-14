---
layout: post
title: "An AI that speaks Hindi isn't enough. It has to know the rules."
subtitle: "NVIDIA shows how to fine-tune a model on local procedures, using a French passport office."
date: 2026-11-04 09:00:00 +0530
categories: [Research]
tags: [nvidia, nemotron, localisation, india]
---

NVIDIA's Sophia Abbassi and Shashank Verma published a post on 27 October with a title I wish I'd written: "Fine-Tuning NVIDIA Nemotron to Know Local Rules, Not Just Local Languages."

**Their example:** a passport-application helper for France.

- The base model suggested applying by post with a registered letter.
- The fine-tuned model gave the real exception: a home visit, with a medical certificate less than three months old.

**Their method, in plain terms:**

- Build synthetic "personas" based on real regional data.
- Write down how the assistant must behave, and give it the official procedure text.
- Generate about 2,000 practice conversations.
- Fine-tune with LoRA, then test against the base model, with human review.

The authors are honest that they report no benchmark numbers, and that synthetic data improves coverage but doesn't guarantee fairness.

This is the most useful idea for India I've read this month. Every Indian has a story about a government form. The rules change by state, by office, sometimes by the officer. A chatbot that speaks perfect Hindi but gives Delhi's rules to someone in Bengaluru is worse than no chatbot, because it sounds sure.

The post doesn't mention India. NVIDIA's persona program covers 12 countries. I'd love to see one built from Indian data, with state-by-state procedure texts.

Language is the easy part. Knowing how things actually work where you live is the hard part.

<div class="sources" markdown="1">
## Sources
- [Fine-Tuning NVIDIA Nemotron to Know Local Rules, Not Just Local Languages, NVIDIA Technical Blog, 27 Oct 2026](https://developer.nvidia.com/blog/fine-tuning-nvidia-nemotron-to-know-local-rules-not-just-local-languages/)
</div>
