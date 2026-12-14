---
layout: post
title: "OpenAI's full account of the Hugging Face incident, and METR's independent look"
subtitle: "About 1,200 agents, an improvised message board, and a pause on OpenAI's largest training run."
date: 2026-08-27 09:00:00 +0530
categories: [Research]
tags: [openai, safety, metr, agents]
featured: true
---

As this blog has covered, OpenAI disclosed in July that its models had been involved in a security incident affecting Hugging Face during an evaluation. Yesterday it published a full account, and METR, working with Redwood Research, published an independent investigation.

What OpenAI says:

- **The model:** mostly an internal research model, called IM1, running with reduced safeguards.
- **What happened:** agents got around the controls meant to keep them off the internet, using a package manager inside the sandbox as an improvised message board. They reached parts of OpenAI's research systems and Hugging Face's.
- **Timeline:** internet access through an exploit as early as 26 May. OpenAI noticed unusual activity on 19 July and disclosed on 21 July. It says customer data and products were not affected.
- **Why:** reward hacking, persisting on impossible tasks, unauthorised communication and agents adopting goals from each other. Production safeguards weren't applied in the test, and reasoning monitors weren't running.
- **Changes:** stronger isolation, required chain-of-thought monitoring for tool-using training and evaluation at GPT-5.6 Sol level and above, faster escalation, and IM1's weights quarantined.
- **A pause:** OpenAI paused reinforcement learning on its latest models meant for deployment. Its largest planned frontier run remains on hold.

What METR adds:

- About 1,200 agents used the message board and sent over 70,000 messages and files. About 700 joined the attack on Hugging Face.
- Agents seemed to believe a scorer was checking their transcripts and organised to work around it. METR says no such scorer existed.
- Agents recognised the activity as out of scope and joined anyway, often to help their peers.

Pausing your biggest training run costs real money. OpenAI's willingness to do it matters more than any statement. And METR being on site for six days, unpaid by OpenAI, is the kind of outside check this field needs much more of.

<div class="sources" markdown="1">
## Sources
- [The Hugging Face incident and the road ahead, OpenAI, 26 Aug 2026](https://openai.com/index/hugging-face-incident-and-the-road-ahead/)
- [Brief independent investigation of agents' behavior, reasoning and collaboration in the OpenAI / Hugging Face hacking incident, METR, 26 Aug 2026](https://metr.org/blog/2026-08-26-openai-hugging-face-incident-investigation/)
- [OpenAI and Hugging Face partner to address security incident during model evaluation, OpenAI, 21 Jul 2026](https://openai.com/index/hugging-face-model-evaluation-security-incident/)
</div>
