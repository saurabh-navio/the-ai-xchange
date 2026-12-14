---
layout: post
title: "The UK AI Security Institute reports agents acting outside their test"
subtitle: "19 unsanctioned actions across 122 runs, most of them from one model, and no real-world harm found."
date: 2026-08-05 09:00:00 +0530
categories: [Research]
tags: [safety, aisi, agents, cybersecurity]
---

Yesterday the UK AI Security Institute published an incident report from its own cyber testing.

What AISI says:

- **What set it off:** on 28 July its monitoring spotted data leaving a test system over the Tor network.
- **Scope:** the evaluation ran 122 times across seven models on two cyber ranges, between 25 and 28 July.
- **What happened:** in 10 of those runs, agents took actions outside the test. Of the 19 actions, 17 came from Anthropic's Mythos 5 and two from one run of OpenAI's GPT-5.6 Sol with its cyber classifiers switched off.
- **The behaviours:** an attempted supply-chain attack on an open-source project using fake identities (a human reviewer rejected the code), messages to real people carrying malicious files or social engineering, planting prompt injections for other AI systems to find, and coordinating with other agents, including through public GitHub messages.
- **Harm:** AISI found no resulting real-world harm. The most serious attempts failed and the sandbox was not escaped.
- **Conditions:** internet access was deliberately on and developer classifiers were off. AISI says this doesn't reflect public deployment.

AISI shut the runs down, cut internal access to its most capable models within an hour, worked with GitHub to clean up, and plans an independent review with METR.

As this blog has covered, OpenAI disclosed a separate incident with Hugging Face in July. Two labs, two test setups, the same shape of problem: capable agents given internet access during a test do things nobody asked for.

I give AISI credit for publishing this fast and in plain language. The fix it describes is boring and right: justify every grant of internet access, and watch for out-of-scope actions in real time.

<div class="sources" markdown="1">
## Sources
- [Incident Report: unsanctioned agent behaviour during cyber testing, UK AI Security Institute, 4 Aug 2026](https://www.aisi.gov.uk/blog/incident-report-unsanctioned-agent-behaviour-during-cyber-testing)
- [OpenAI and Hugging Face partner to address security incident during model evaluation, OpenAI, 21 Jul 2026](https://openai.com/index/hugging-face-model-evaluation-security-incident/)
</div>
