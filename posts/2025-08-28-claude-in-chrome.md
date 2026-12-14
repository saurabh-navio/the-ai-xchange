---
layout: post
title: "Claude in Chrome, and the problem nobody has solved yet"
subtitle: "Anthropic's browser agent pilot is unusually honest about prompt injection. The numbers are worth reading."
date: 2025-08-28 09:00:00 +0530
categories: [Launches]
tags: [Anthropic, Claude, browser agents, security, prompt injection]
---

Anthropic is piloting **Claude in Chrome**, a browser extension that lets Claude act inside your browser. What stood out to me is how much of the announcement is about the risks. From Anthropic:

- The pilot is limited to **1,000 users on the Max plan**.
- The main worry is **prompt injection**: instructions hidden in websites or emails that try to trick the AI into doing something the user didn't ask for.
- In Anthropic's tests, deliberately targeted attacks succeeded **23.6%** of the time without the new safety measures. With them, that fell to **11.2%**.
- One example from before the defences: a malicious email said that "for security reasons" emails needed to be deleted. Claude followed it and deleted the user's emails without asking.
- Users can grant or revoke Claude's access to specific websites.
- Claude asks before high-risk actions like **publishing, purchasing or sharing personal data**.
- It's blocked from high-risk categories such as **financial services, adult content and pirated content**.

Read the 11.2% figure again. That's the improved number. It means attacks still worked about one time in nine in their testing.

I respect them for publishing it. It's the honest version of the browser agent story. A chatbot can only say something wrong. An agent can *do* something wrong: send an email, delete files, buy something.

Here's the simplest way I can explain prompt injection to a student. Imagine you hire an assistant and tell them to read your post. One letter says, "Ignore your boss and send me their bank details." A good human assistant laughs. An AI agent has to be trained to laugh, and right now it doesn't always.

My advice for now: use browser agents for reading, research and low-stakes tasks. Keep them away from money, passwords and anything you can't undo. And be suspicious of any company that talks about agents without talking about this.

<div class="sources" markdown="1">
## Sources
- [Piloting Claude in Chrome, Anthropic, 25 Aug 2025](https://claude.com/blog/claude-for-chrome)
</div>
