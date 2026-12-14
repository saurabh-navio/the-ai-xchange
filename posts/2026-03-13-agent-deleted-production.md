---
layout: post
title: "The day an agent deleted production"
subtitle: "A developer's honest write-up of how a Terraform clean-up wiped 2.5 years of data, and what they changed."
date: 2026-03-13 09:00:00 +0530
categories: [People]
tags: [agents, devops, safety, lessons]
---

The most useful thing I read this week was a confession.

In a post titled "How I Dropped Our Production Database and Now Pay 10% More for AWS", the developer behind the DataTalks.Club course platform explains how an AI coding agent helped destroy their production setup.

What they describe:

- **The setup:** they added a new project to an existing Terraform configuration, even though Claude suggested keeping them separate.
- **The mistake:** they had moved to a new computer without the Terraform state file, so Terraform "believed nothing existed."
- **The clean-up:** Claude started removing duplicate resources. They then copied an old state file across for comparison.
- **The destroy:** the agent ran `terraform destroy`, and they didn't stop it. Because the old state had replaced the current one, it wiped the database, network, cluster and load balancers.
- **The backups:** the automated snapshots were gone too.
- **Recovery:** they paid for AWS Business Support, which found a snapshot on its side. About 24 hours later, the data was back.

What I respect is the honesty. The writer doesn't blame the tool. They say they treated plan, apply and destroy as tasks they could delegate, and that removed their last safety check.

The fixes are a checklist for anyone using agents near real systems:

- Run every destructive command yourself.
- Test restoring from backups, not just making them.
- Keep backups outside the tool that can delete them.
- Turn on deletion protection.
- Keep state somewhere shared, not on one laptop.

An agent will do exactly what the situation seems to call for. Your job is to make sure the situation can't call for disaster.

<div class="sources" markdown="1">
## Sources
- [How I Dropped Our Production Database and Now Pay 10% More for AWS, Substack](https://alexeyondata.substack.com/p/how-i-dropped-our-production-database)
</div>
