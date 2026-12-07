---
title: "NHN Cloud: Attackers Reach the Hypervisor of South Korea's National AI Data Center Through an Nvidia GPU Driver Flaw"
seo_title: "NHN Cloud AI Data Center Breached via Nvidia Driver"
slug: "nhn-cloud-gwangju-ai-data-center-nvidia-driver-flaw"
category: "Vulnerabilities & Security"
subcategory: "AI & Cloud Security Vulnerabilities"
region: "Asia"
article_type: "Vulnerability Investigation"
severity: "High"
author: "Research Team"
published: "2026-12-07"
featured: false
draft: false
description: "Attackers reached the hypervisor of NHN Cloud's national AI data center in South Korea through an Nvidia GPU driver flaw. What is confirmed so far."
tags:
  - NHN Cloud
  - Nvidia
  - Hypervisor
  - AI infrastructure
  - South Korea
---

## Summary

NHN Cloud is a South Korean cloud provider. Its Gwangju National AI Data Center runs AI workloads for about 200 institutions and commercial clients, according to Dataconomy. On 6 and 7 December 2026 NHN Cloud confirmed that attackers had broken into that facility about a week earlier by exploiting a vulnerability in Nvidia GPU drivers. The attackers reached the hypervisor, the software layer that keeps different customers' virtual servers apart. This is a technically significant incident, because it targets the shared foundation of an AI cloud, not one company's applications. It is also a very new story, and the two reports available are short and give no technical identifiers.

## What happened

Both reports say the intrusion began at around 5:25 a.m. Korean time on 29 November 2026 and that NHN Cloud confirmed it on 6 and 7 December, about a week later. They describe the path like this: the attackers targeted GPU drivers running in the facility's container environments, exploited a flaw in them, and from there gained access to the hypervisor layer.

NHN Cloud says the attackers left evidence of external communications on several customer virtual servers and installed malware. It says it has not confirmed any leak of personal information, and that its assessment of the damage and of secondary effects is continuing.

## Why the hypervisor matters

A cloud provider lets many customers share the same physical machines. Each customer gets virtual machines, and the hypervisor is the layer that isolates them from each other and from the provider's management systems. Container environments, which package software and give it access to hardware such as GPUs, add another layer. If an attacker can move from a container with GPU access up to the hypervisor, the walls between customers can fail. That is why the reported evidence on "several customer virtual servers" is the most serious part: it suggests the reach went beyond one tenant. Neither report says how many customers were touched or which ones.

## What NHN Cloud did

Per both reports it isolated the affected nodes, blocked two IP addresses linked to the attackers, suspended the relevant APIs, revoked access credentials, notified customers and reported the breach to the Korea Internet and Security Agency (KISA).

## About the facility

The Gwangju site is a "national" AI data center serving about 200 institutions and commercial clients. Dataconomy says NHN Cloud aims for 100 MW of AI data center capacity by the end of 2027, so the company is expanding quickly.

## The Nvidia angle

Dataconomy notes that Nvidia tools had high-severity vulnerabilities disclosed and patched in 2025 and 2026. Neither report names the specific vulnerability or a CVE number, and neither says whether the relevant patch had been applied at the time of the attack. The key question for the industry is whether this was an unpatched known flaw or a new one, and the sources do not answer it.

## What is not known

- The specific vulnerability, and whether it was already patched.
- How many customers were affected and who they are.
- What data, if any, was stolen. NHN Cloud says no personal information leak is confirmed.
- Who the attackers are and what they wanted.
- How the attackers got their first access to the container environment.
- What the Korean government response is beyond the report to KISA.
- Why confirmation took about a week after the intrusion began.

## Why this matters for cybersecurity

1. AI infrastructure is a new high-value target. GPU clusters concentrate valuable computing power, customer models and data.

2. Isolation can fail. Containers and virtual machines are meant to separate workloads, and a driver flaw that reaches the hypervisor undermines that.

3. Drivers and low-level tools are attack surface. GPU drivers run with high privileges, so flaws in them are valuable to attackers.

4. Shared platforms spread the risk. One break-in at the provider can reach many customers at once.

5. A week between intrusion and confirmation is normal, but long enough for attackers to move.

6. Patching speed matters for AI stacks. These stacks change quickly and are built from many components.

## Lessons for cloud and AI providers

1. Patch GPU drivers, container runtimes and hypervisors quickly, and track vendor advisories for them.

2. Limit which workloads can reach host-level hardware features, and run untrusted customer code with extra isolation.

3. Monitor hypervisors and management networks for unexpected processes and outbound connections.

4. Segment management systems from customer environments, and keep credentials short-lived.

5. Prepare a customer notice process for the case where isolation may have failed.

6. Test your own isolation with regular red-team exercises.

## Lessons for customers of cloud AI platforms

1. Ask your provider how they isolate GPU workloads, how fast they patch, and how they notify you of incidents.

2. Treat data on shared AI platforms as exposed to provider-level risk: encrypt sensitive data and limit what you upload.

3. Rotate keys, tokens and credentials stored on affected servers if your provider tells you your servers were involved.

4. Check logs for unexpected outbound connections.

5. Keep your own backups outside the provider.

## Frequently asked questions

### Was personal data stolen?

NHN Cloud says it has not confirmed any leak of personal information. The assessment is continuing.

### Which Nvidia flaw was used?

Neither report says.

### How many customers were affected?

Not disclosed. Several customer virtual servers showed signs of external communication.

### Who did it?

Unknown.

### Was this ransomware?

Neither report mentions ransomware or a ransom demand.

## Conclusion

The NHN Cloud incident shows that the risk in AI infrastructure is not only in the models but in the plumbing underneath. If the reports are accurate, a flaw in a GPU driver gave attackers a way past customer isolation at a national AI data center. The questions that will define its importance are which flaw it was, how many customers were reached and whether any data left.

## Sources

- Dataconomy, 7 December 2026: https://dataconomy.com/2026/12/07/nhn-cloud-confirms-nvidia-gpu-driver-breach-at-ai-data/
- Crypto Briefing, 6-7 December 2026: https://cryptobriefing.com/nhn-cloud-cyberattack-nvidia-gpu-flaw/

*Note: Both sources are short, secondary reports that appear to draw on the same company statement, so they are not two independent confirmations. This is a developing story.*
