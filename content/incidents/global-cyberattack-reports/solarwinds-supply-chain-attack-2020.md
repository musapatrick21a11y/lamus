---
title: "SolarWinds: The Update That Carried a Backdoor"
seo_title: "SolarWinds: The Update That Carried a Backdoor"
slug: "solarwinds-supply-chain-attack-2020"
category: "Cybersecurity Incidents"
subcategory: "Global Cyberattack Reports"
region: "Global"
article_type: "Cyberattack Investigation"
severity: "Critical"
author: "Research Team"
published: "2026-12-03"
featured: false
draft: false
description: "The SolarWinds attack, found in December 2020, hid a backdoor inside a trusted software update. How it worked, who was hit and why it changed security."
tags:
  - SolarWinds
  - Supply chain attack
  - Backdoor
  - Software updates
  - Espionage
---

## Summary

Organisations are rightly told to install software updates. The SolarWinds attack, discovered in December 2020, was so serious because the attackers hid their code inside one.

## What happened

SolarWinds made Orion, software used to monitor computer networks. Attackers got inside the company and inserted malicious code while Orion was being built. It then reached customers through a normal update, signed with the company's own certificate. The backdoor became known as SUNBURST.

The security firm FireEye, itself a victim, brought the attack to light.

## The scale

About 18,000 organisations downloaded the compromised software. Far fewer, roughly 100 according to The Register, were then breached more deeply. Reported victims included Microsoft and the US Treasury, Justice, Defense and Energy departments.

## Beyond the update

The attackers also used other methods, including guessing common passwords, targeted phishing and stealing sign-in tokens. They forged tokens that let them get around multi-factor authentication, copied email and took steps to hide their tracks.

## Who was responsible

In April 2021, the US and UK governments attributed the campaign to Russia's Foreign Intelligence Service, the SVR. Russia denied involvement.

## The legal aftermath

In 2023, the US Securities and Exchange Commission sued SolarWinds and its security chief, alleging that investors had been misled about security. A judge dismissed most of the claims in 2024, and in November 2025 the regulator joined the company in asking the court to dismiss the case.

## Lessons

1. A trusted supplier can become the way in.

2. Protect the systems that build and sign software.

3. Give monitoring tools only the access they need.

4. Watch identity and cloud accounts for unusual changes.

5. Multi-factor authentication matters, but it is not enough on its own.

## Conclusion

SolarWinds showed that trust can be turned into a weapon. The answer is not to stop updating, but to check what suppliers deliver and to watch how software behaves once installed.

## Sources

- MITRE ATT&CK: https://attack.mitre.org/campaigns/C0024/
- The Register: https://www.theregister.com/2025/11/20/sec_bails_on_solarwinds_lawsuit/
