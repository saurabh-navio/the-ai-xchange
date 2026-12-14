---
layout: post
title: "\"Open\" is not one thing"
subtitle: "July brought four big open models with four different licences. Here's a simple guide to what each kind of open lets you do."
date: 2025-08-01 09:00:00 +0530
categories: [Xchange]
tags: [open source, licences, opinion]
---

This is an opinion post.

In July I wrote about Kimi K2, Qwen3-Coder, GLM-4.5 and Mistral's Voxtral. All four were called "open". They were not open in the same way, and the difference matters if you plan to build anything.

Here's the simple version I'd give a student.

**Open weights.** You can download the trained model and run it. That's it. You may not see the training data or the training code. Almost every "open" AI model today is open weights.

**Open source.** In the strict sense, you also get what you need to understand and rebuild it, and the freedom to use it for anything. Very few large models meet that bar.

Then there's the **licence**, which says what you're allowed to do:

- **Apache 2.0** (Qwen3-Coder) and **MIT** (GLM-4.5) are permissive. Use it, change it, sell products with it. Keep the notice. Done.
- **Modified MIT** (Kimi K2) adds a condition: if your product gets very big, you must show the model's name.
- **Custom licences** (like Meta's Llama licence) can add more rules about size, use or naming.

Three questions to ask before you build on any model:

1. **Can I use it commercially?** Some licences say no, or only below a certain size.
2. **Do I have to credit it, and how?** A line in your docs, or a label in your app?
3. **What happens if I get big?** Most startups dream of growth. Check whether the licence changes when you do.

None of this is exciting. But in any business, a small clause in a contract can matter much more than the big promises on the front page. Licences are contracts. Read them like one.

Open models are one of the best things to happen to AI learners. Just know which kind of open you're holding.
