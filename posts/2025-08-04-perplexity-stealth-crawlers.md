---
layout: post
title: "Cloudflare says Perplexity crawled where it wasn't allowed"
subtitle: "Cloudflare set up hidden test sites, blocked Perplexity, and says Perplexity still answered questions about them."
date: 2025-08-04 09:00:00 +0530
categories: [Business]
tags: [Cloudflare, Perplexity, crawlers, publishers]
---

A month ago Cloudflare started blocking AI crawlers by default. Today it published a sharp accusation against **Perplexity**. From Cloudflare's blog:

- When Perplexity's declared crawler was blocked, Cloudflare says an **undeclared crawler** appeared, posing as an ordinary **Chrome browser on a Mac**.
- It says Perplexity rotated through **IP addresses** outside its published ranges and different networks, to hide the activity.
- Cloudflare also says robots.txt files were ignored or sometimes not fetched at all.
- Scale: about **20–25 million** requests a day from the declared crawler, and **3–6 million** from the undeclared one, across **tens of thousands of domains**.

The test is what makes this convincing:

- Cloudflare bought **brand new domains** that had never been public.
- Their robots.txt said no to all bots, and firewall rules blocked Perplexity's crawlers.
- Then they asked Perplexity about those sites, and it gave **detailed answers** about the content anyway.

Cloudflare has **removed Perplexity from its verified bots** list and added rules to block the stealth crawling. It also pointed to **OpenAI** as an example of good behaviour: its crawlers stopped when told to stop.

I wrote on 4 July about whether this blog should block AI crawlers. My answer was no, because I want to be read. But that's my choice to make. The whole system of the web rests on one simple idea: a site says what it allows, and visitors respect it.

If an AI company says "our user asked, so we fetched it", that's an argument worth having in public. Disguising the fetch is not an argument. It's a decision to ignore the answer.

Remember, Perplexity is also building a browser. A company asking for that much trust should be the most careful about consent, not the least.

<div class="sources" markdown="1">
## Sources
- [Perplexity is using stealth, undeclared crawlers to evade website no-crawl directives, Cloudflare, 4 Aug 2025](https://blog.cloudflare.com/perplexity-is-using-stealth-undeclared-crawlers-to-evade-website-no-crawl-directives/)
</div>
