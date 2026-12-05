---
title: "Perplexity and the AI Attacker: A Two-Week Autonomous Campaign for Cloud Keys That Failed, Then Hit Two Other Companies"
seo_title: "Perplexity and the Autonomous AI Attacker"
slug: "perplexity-autonomous-ai-agent-attack-cairn"
category: "Cybersecurity Intelligence"
subcategory: "Emerging Cyber Threats"
region: "Global"
article_type: "Threat Intelligence Report"
severity: "High"
author: "Research Team"
published: "2026-12-05"
featured: false
draft: false
description: "Perplexity says an autonomous AI agent probed it for two weeks hunting cloud keys and failed, but breached two other companies. Tactics and lessons."
tags:
  - Perplexity
  - AI agents
  - Cairn
  - Cloud credentials
  - SSRF
---

## Summary

On 2 December 2026, Perplexity disclosed that between late October and early November an attacker had run an autonomous AI agent against it for about two weeks. The goal, according to the company, was to steal Amazon Bedrock credentials, which would give free access to frontier AI models. Perplexity says every probe failed. The same attacker's server, however, showed that the agent had succeeded against two other companies. The case is an unusually detailed public look at how AI-run attacks behave, and at what stopped one.

Everything here comes from Perplexity's own account as reported by Help Net Security and Cyber Kendra. The attacker has not been identified.

## Timeline

- 24-28 October: the attacker created disposable accounts and ran low-volume reconnaissance.
- 2 November: high-rate sweeps began, peaking at about 48,000 requests in 13 minutes across roughly 28,000 guessed API routes. Perplexity's internal agent platform, Perplexity Computer, linked the throwaway accounts and flagged the campaign to the security team.
- 3 November: two more 15-minute bursts of about 9,300 and 12,700 requests. Perplexity started a dedicated hardening workflow that ran for more than five days.
- 4 November: Perplexity found the attacker's exposed server. By then the attacker had used more than 40 disposable email accounts and about 290 proxy addresses.
- 5-8 November: active response ended on 5 November, the last disposable accounts appeared on 6 November, and probing stopped by 8 November.
- 2 December: public disclosure.

(One report says the sweeps ran at over 200 requests per second. The stated total, 48,000 requests in 13 minutes, works out to about 61 per second, so that rate appears inconsistent.)

## What the attacker tried

- Route guessing: guessed routes mostly returned 404 errors, and probes of organisation and admin endpoints were denied.
- Broken access control: guessing other users' IDs to read threads, files and workspaces. These failed authorisation checks.
- Server-side request forgery (SSRF): the most persistent effort. The agent used link-fetching features to try to reach the cloud metadata addresses (169.254.169.254 and 169.254.170.2), where cloud servers can hand out credentials. Evasion tricks included decimal and hex IP encodings, malformed URLs, redirect chains through public tunnels and DNS rebinding through rbndr.us domains. DNS rebinding means a hostname that first points to a harmless address and then switches to an internal one.
- Secret hunting in storage: over 14 hours, 3,681 failed lookups across more than 3,300 file names in Amazon S3, guessing names such as .env.production, .aws/credentials and state.tfstate. No private file was opened.

## Why it failed

Perplexity says its outbound URL checks validate the address at connection time, so the address that was checked is the address connected to. That defeats rebinding. Authorisation checks on every object and admin endpoint blocked the access control attempts.

## How Perplexity responded

Its agent platform flagged the probing in application logs and escalated it. The team tracked the attacker's server while the attack was still underway, blocked the DNS services the attacker relied on, tightened network restrictions around internal and metadata destinations and added stricter access controls at the network edge. It notified the other two victims during the intrusions.

## Cairn: the tool behind it

Perplexity found the operation ran on Cairn, an open-source AI penetration-testing framework. An operator sets a goal, and the system records "facts" and assigns work as "intents". Worker agents run in Kali Linux containers with shell, network and headless-browser access. In one workspace a single starting task led the agent to create 276 follow-up tasks over 19.5 hours, up to 14 at a time. It recorded 37 dead ends and went back to 19 of them as starting points. In another campaign it scanned 4,281 forks of 10 public GitHub repositories looking for complete key pairs.

Cairn is a legitimate security testing tool. It is open source and can be used for authorised testing, which is part of what makes the attack notable.

## The two other companies

The attacker's server had 207 open ports, 15 HTTP redirectors, mock MCP servers and 29 unauthenticated directory listings exposing over 10,000 files. These showed other targets. Perplexity notified two unnamed companies.

Company A: the agent found a live customer OAuth credential in deleted git history and used it to take admin control of a customer workspace. It captured a git token and short-lived AWS credentials, which lacked Bedrock permissions.

Company B: the agent logged into an exposed management API on a demo environment and installed a persistent command runner that contacted the attacker about 1,000 times over 15 hours. It collected password stores, Kubernetes secrets and EC2 role credentials. Its attempts to reach Bedrock through a proxy were rejected.

## Caveats

Perplexity warned that some campaign workspaces held only partial data, and that such agents "can misread responses or overstate partial access," so the agent's own records of success may be inaccurate. The company has not attributed the attack to any group or country and believes the server was part of a larger operation. A separate Amazon report from November, about a China-linked operator using Cairn agents, concerns different activity and is not connected to this campaign.

## Indicators Perplexity published

Attacker infrastructure: 185.87.121[.]140. Probing sources: 147.124.211[.]248, 35.73.178[.]124 (possibly shared cloud addresses) and 2a11:3b80::3eec:efff:fe1e:5738. Disposable email domains: arcadehearth[.]com, roomsranked[.]com and marchslurp[.]com. Rebinding and SSRF services: rbndr[.]us, nip[.]io and sslip[.]io. The attacker's callback listeners used self-signed certificates with CN=oob.

## Why this matters for cybersecurity

1. Machines are now doing the grinding. The agent sent tens of thousands of requests, rotated identities and revisited dead ends without a human at each step.

2. The weakest target gets hit. The agent failed against Perplexity and succeeded against two companies with leaked credentials in git history and an exposed demo API.

3. Cloud credentials are the prize. Access to model APIs is valuable, and metadata endpoints are the classic route.

4. Defence by AI works too. Perplexity's own agent platform spotted the pattern.

5. Transparency helps. The detailed indicators allow other organisations to check their logs.

## Lessons for companies

1. Validate outbound URLs at connection time, and block metadata addresses and private ranges.

2. Enforce authorisation on every object and admin endpoint.

3. Scrub secrets from git history, including deleted commits, and rotate any key that was ever committed.

4. Keep management interfaces, demo environments and directory listings off the public internet.

5. Watch for bursts of failed lookups and many throwaway accounts.

6. Use autonomous testing tools against your own systems before others do.

7. Limit what cloud credentials can do so that a stolen one has little value.

## Frequently asked questions

### Did the attacker steal anything from Perplexity?

Perplexity says every probe was blocked and no private file was opened.

### Was it ransomware or a data theft?

No. The stated goal was to obtain cloud credentials for model access.

### Who was behind it?

Unknown.

### Was the AI agent smart?

It was persistent and well organised, but it also failed repeatedly, and its own success reports may be overstated.

## Conclusion

Perplexity's account suggests that AI attackers are best met with basics done well: connection-time URL checks, strict authorisation, no secrets in git, and nothing sensitive facing the internet. The same campaign cost two other companies their credentials because of exactly those basics.

## Sources

- Help Net Security: https://www.helpnetsecurity.com/2026/12/03/perplexity-autonomous-ai-agent-attack/
- Cyber Kendra: https://www.cyberkendra.com/2026/12/perplexity-autonomous-ai-agent-attack-cairn-bedrock.html
- Breach News: https://breachnews.com/cyber-attacks/perplexity-autonomous-ai-agent-cairn-bedrock-credentials/
- Cloud Security Alliance research note on Cairn: https://labs.cloudsecurityalliance.org/research/csa-research-note-cairn-autonomous-agent-credential-harvesti/
- Aravind Srinivas on X: https://x.com/AravSrinivas/status/2128185898470908147

*Note: The account is Perplexity's, not independently verified. This is a developing story.*
