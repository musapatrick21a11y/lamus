---
title: "Japan's Fugaku: When a Supercomputer Had to Go Offline"
seo_title: "Japan's Fugaku Supercomputer Taken Offline"
slug: "japan-fugaku-supercomputer-offline-intrusion"
category: "Cybersecurity Incidents"
subcategory: "Critical Infrastructure Attacks"
region: "Asia"
article_type: "Cyberattack Investigation"
severity: "High"
author: "Research Team"
published: "2026-12-03"
featured: false
draft: false
description: "RIKEN took Japan's Fugaku supercomputer offline in November 2026 after an intrusion. What happened and why research computing is a target."
tags:
  - Fugaku
  - RIKEN
  - Japan
  - Supercomputer
  - Research
---

## Summary

Fugaku is one of Japan's best-known supercomputers, used for work such as drug discovery, severe weather forecasting and studying how viruses spread through the air. In November 2026, its operator, the research institute RIKEN, took it offline after an intrusion.

## What happened

Between 10 and 13 November, an unauthorised party exploited a public dashboard that showed Fugaku's operating status and gained access to several internal servers. On 14 November, RIKEN shut Fugaku down and disabled users' login keys.

The intruder planted malware on some servers to target user data, and used some stolen access keys to try to reach other systems.

## What was exposed

The potentially compromised data included:

- Names, email addresses and user IDs of 4,222 Fugaku users
- Names and email addresses of 375 users of a second system, Rikyu
- Access keys, including SSH private keys, stored on users' computers
- Research data files stored on users' computers

RIKEN said it had found no further unauthorised access and no theft of research results.

## The response

RIKEN asked users to revoke and replace credentials stored on the system and to watch for phishing emails posing as the institute. It planned to fix the exploited software flaw, rebuild affected servers and review its network setup. Fugaku was to resume only once RIKEN confirmed it was safe.

## What is not known

At the time of the source report, no attacker had been identified and the method of intrusion was still being investigated.

## Lessons

1. A public status page should not provide a path into internal systems.

2. Stored access keys are valuable targets, so protect and replace them.

3. A breach in one system can put other connected systems at risk.

4. Shutting down can be the safer choice, even when it halts important work.

5. Warn users early and tell them what to do.

## Conclusion

The Fugaku incident shows that powerful machines can be exposed through modest entry points. Protecting research means protecting every door into it, including the ones built only to display information.

## Sources

- BleepingComputer: https://www.bleepingcomputer.com/news/security/japan-takes-fugaku-supercomputer-offlline-after-cyberattack/
