---
layout: post
title: "One file doubled in size and a big chunk of the web went down"
subtitle: "Cloudflare's worst outage since 2019 wasn't an attack. It was a permissions change and a hard limit."
date: 2025-11-18 09:00:00 +0530
categories: [Business]
tags: [Cloudflare, outages, infrastructure, reliability]
---

For several hours today, many websites behind Cloudflare showed error pages instead of content. By evening, CEO Matthew Prince had published a detailed explanation. It's worth reading because it's honest and very clear.

Here's the chain of events, in Cloudflare's own account:

- At 11:05 UTC, a change to database permissions went out.
- That change made a query return duplicate rows. The query builds a "feature file" used by Cloudflare's Bot Management system.
- The file roughly doubled in size.
- The software that routes traffic had a fixed limit of 200 features. Normally about 60 were used. The bigger file went over the limit, and the software crashed with errors.
- At first the team "initially wrongly suspected" a huge DDoS attack. It wasn't an attack at all.
- Core traffic was mostly flowing again by 14:30 UTC, after an older version of the file was put back. Everything was normal by 17:06 UTC.

Prince wrote: "Today was Cloudflare's worst outage since 2019." And: "On behalf of the entire team at Cloudflare, I would like to apologize for the pain we caused the Internet today."

A month ago it was one empty DNS record at AWS. Today it's one oversized file at Cloudflare. The lesson is the same: the biggest systems fail through small, ordinary mistakes in places nobody was watching.

Cloudflare's fixes include treating internal config files with the same suspicion as user input. I love that rule. In a classroom, it's "check your own working as carefully as you'd check a classmate's." Most errors I mark are in the steps students were sure about.

<div class="sources" markdown="1">
## Sources
- [Cloudflare outage on November 18, 2025, Cloudflare, 18 Nov 2025](https://blog.cloudflare.com/18-november-2025-outage/)
- [Summary of the Amazon DynamoDB Service Disruption in the Northern Virginia (US-EAST-1) Region, AWS, Oct 2025](https://aws.amazon.com/message/101925/)
</div>
