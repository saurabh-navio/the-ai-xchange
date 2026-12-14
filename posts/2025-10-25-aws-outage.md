---
layout: post
title: "How one empty DNS record broke a corner of the cloud"
subtitle: "Amazon explained Monday's AWS outage. It started with two automated systems stepping on each other's toes."
date: 2025-10-25 09:00:00 +0530
categories: [Business]
tags: [AWS, cloud, outages, infrastructure, DNS]
---

On Monday, Amazon Web Services had a long outage in its Northern Virginia region, known as US-EAST-1. Amazon has now published its explanation.

From AWS's summary:

- The trouble ran from **11:48 PM on 19 October to 2:20 PM on 20 October**, US Pacific time.
- It started with a **race condition** in the system that manages DNS for **DynamoDB**, Amazon's database service.
- Two automated workers interacted badly. One was delayed and applied an old plan after a newer one. A clean-up process then deleted that old plan, which **removed all the IP addresses** for DynamoDB's main address in the region.
- With DynamoDB unreachable, other services that depend on it failed too, including launching new **EC2** servers and some **load balancers**.
- AWS has **turned off that automation worldwide** until it fixes the bug and adds safeguards.

Let me translate. DNS is the internet's phone book. It turns a name like a website address into a number computers can connect to. For a few hours, the phone book entry for one of Amazon's core services was blank. Everything that needed to call it couldn't.

A race condition is when two processes run at the same time and the result depends on which one finishes first. Usually they finish in the right order. Once in a long while, they don't.

The lesson for anyone building with AI: so much of it runs on a few giant clouds. When one breaks, a lot breaks together. If your business depends on one region of one cloud, it's worth asking what you'd do on a day like Monday.

<div class="sources" markdown="1">
## Sources
- [Summary of the Amazon DynamoDB Service Disruption in the Northern Virginia (US-EAST-1) Region, AWS, Oct 2025](https://aws.amazon.com/message/101925/)
</div>
