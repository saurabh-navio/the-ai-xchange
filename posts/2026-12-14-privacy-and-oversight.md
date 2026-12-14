---
layout: post
title: "Can AI be watched for misuse without anyone reading your chats? DeepMind researchers say yes."
subtitle: "An essay on automated checks, sealed computers, and showing reviewers only what they need."
date: 2026-12-14 09:00:00 +0530
categories: [People]
tags: [deepmind, privacy, policy]
---

On 11 December, Pegah Maham, Allan Dafoe and Andrew Trask of Google DeepMind published an essay at the DeepMind Institute: "Privacy and oversight are not mutually exclusive." It says it reflects the authors' views, not Google's official position.

**The problem:** a model's built-in refusals aren't enough. A determined person can split a harmful plan into many innocent-looking requests. Catching that means looking for "patterns of attempted misuse that build up across many requests or accounts." But that sounds like reading everyone's chats.

**Their answer, in four parts:**

- **Automated checking:** classifiers and "agentic verifier" models check usage, so no person reads anything by default.
- **Structured transparency:** controls on "who can see what." Reviewers only see what's needed if something is escalated, with unrelated data removed.
- **Sealed computers:** run the checker inside an encrypted enclave, so "the user can't tamper with the automated verification," and the provider can't see the user's data.
- **A pilot:** they tried double-blind evaluation with a Gemini Flash Lite model inside an enclave.

**The limits they admit:** automated monitors make mistakes, and someone still has to decide what gets checked, under which rules, and who is trusted. They also note "you can't oversee an AI model running on somebody else's hardware," which is the hard edge for open models.

My exam-hall version of this: an invigilator doesn't read every student's answer sheet during the exam. They watch for patterns, like passing notes. And the answer sheets go to a separate examiner who doesn't know whose they are. Privacy and oversight, together. People have done this for a long time with paper. These researchers argue we can now do it with code.

This felt like the right post to end on today. Much of this blog's last six weeks has been about AI getting more capable faster than our rules. This essay is one sketch of rules that don't cost us our privacy.

<div class="sources" markdown="1">
## Sources
- [Privacy and oversight are not mutually exclusive, DeepMind Institute, 11 Dec 2026](https://institute.deepmind.com/essays/privacy-and-oversight-are-not-mutually-exclusive/)
</div>
