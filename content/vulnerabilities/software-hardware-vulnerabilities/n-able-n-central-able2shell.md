---
title: "N-able N-central Under Attack: Able2Shell Flaws and a Same-Day Follow-Up Exploit"
seo_title: "N-able N-central Able2Shell Flaws and Exploits"
slug: "n-able-n-central-able2shell"
category: "Vulnerabilities & Security"
subcategory: "Software & Hardware Vulnerabilities"
region: "Global"
article_type: "Vulnerability Investigation"
severity: "Critical"
author: "Research Team"
published: "2026-11-12"
description: "33 alleged N-central zero-days were published, N-able took its cloud offline, and new exploits hit servers on 12 November. Timeline and defenses."
tags:
  - N-able
  - N-central
  - RMM
  - Able2Shell
  - Zero-Day
---

## Summary

N-central is a remote monitoring and management (RMM) platform that IT teams and managed service providers use to control customer devices. A compromised RMM server can give attackers a route into many customer networks.

**Key findings**

- A researcher published 33 alleged flaws with working exploit code on 8 to 9 November 2026.
- N-able took hosted N-central offline and released a hotfix on 10 November.
- On 12 November two more exploits were published, and security firms reported active exploitation, including of servers on the latest hotfix.

**Status as of the afternoon of 12 November 2026.** This is fast-moving. Check N-able's status page for the latest.

## Timeline

| Date | Event |
|---|---|
| 8 November | Researcher Sean Bales publishes the "Able2Shell" exploit repository |
| 9 November | N-able takes hosted environments offline and tells on-premises customers to shut servers down |
| 10 November | Hotfix N-central 2026.4 HF2 released, covering seven CVEs and temporarily disabling built-in remote control |
| 10 to 11 November | Threat intelligence firms report probing and exploitation attempts against honeypots |
| 12 November | New exploits "4EverAble2Shell" and "Agent2Shell" published, tested against HF2 |

## What is reported

The disclosed flaws include remote code execution, authentication bypass, credential disclosure and file-write issues. N-able had not seen exploitation when it first responded. Shadowserver counted 1,338 internet-exposed N-central servers on 9 November and about 148 two days later.

On 12 November, Previdian and Huntback reported attackers running the full 4EverAble2Shell chain. Huntback found at least 21 compromised production servers running a cryptocurrency miner, 19 of them on HF2. The researcher says this exploit needs the Legacy API feature enabled. N-able's advisory said it had seen no compromise from the new flaws, which conflicts with the researchers' reports. N-able disabled its Intune integration as a precaution.

## A disputed disclosure

Bales says he published without notice because N-able did not fix earlier reports about a different product. N-able says the November flaws were not reported through its channels and that the researcher's claim is inaccurate. We cannot resolve this dispute.

## What defenders should do

- Upgrade to HF2 and update agents and probes, following N-able's guidance.
- Make sure the Legacy API is disabled (the default).
- Check for unexpected mining processes and the indicators Huntback lists, and treat any hit as full server compromise.
- Note that N-central had several earlier emergency fixes this year, some exploited in the wild.

## References and sources

Accessed 12 November 2026.

- BleepingComputer, "New N-able 4EverAble2Shell zero-day exploited hours after PoC released", 12 November 2026: https://www.bleepingcomputer.com/news/security/new-n-able-4everable2shell-zero-day-exploited-hours-after-poc-released/
- BleepingComputer, "N-able releases security hotfixes for zero-day vulnerabilities", 11 November 2026: https://www.bleepingcomputer.com/news/security/n-able-releases-security-hotfixes-for-zero-day-vulnerabilities/
- Infosecurity Magazine, "N-able Rushes Out N-central Fixes": https://www.infosecurity-magazine.com/news/n-able-n-central-able2shell-0day/
- Huntress, "N-able Disables Cloud Services Following Disclosure of Able2Shell Exploit Chains": https://huntress.com/blog/n-able-disables-cloud-services-following-disclosure-of-able2shell-exploit-chains
- The Hacker News, "N-able Issues Fourth N-central Hotfix", September 2026: https://thehackernews.com/2026/09/n-able-issues-fourth-n-central-hotfix.html
