---
title: "Colonial Pipeline: The Password Behind the Fuel Queues"
seo_title: "Colonial Pipeline: The Password Behind the Fuel Queues"
slug: "colonial-pipeline-ransomware-password"
category: "Cybersecurity Incidents"
subcategory: "Critical Infrastructure Attacks"
region: "North America"
article_type: "Ransomware Incident Report"
severity: "Critical"
author: "Research Team"
published: "2026-12-02"
featured: false
draft: false
description: "In May 2021 ransomware led Colonial Pipeline to shut down fuel supply to the US East Coast. A single password, a ransom and the fuel queues that followed."
tags:
  - Colonial Pipeline
  - DarkSide
  - Ransomware
  - Fuel supply
  - Stolen password
---

## Summary

Colonial Pipeline carries petrol, diesel, jet fuel and heating oil across more than 5,500 miles, from Texas to New Jersey, and supplies nearly half the fuel for the US East Coast. In May 2021, ransomware led the company to shut it down.

## What happened

The attack was discovered on 7 May. It affected business computer systems, not the pipeline's safety systems, but the company halted the pipeline as a precaution. Operations began restarting on 12 May.

## How they got in

Attackers used an old VPN account that was no longer in regular use. A VPN gives remote access to a company's network. The account had no two-step verification, and its password had appeared in another data breach. How the attackers obtained it was not established.

## The impact

Fuel shortages, panic buying and long queues followed in several states, and prices rose. Airlines also faced jet fuel problems. President Biden issued an emergency declaration.

## The ransom

Colonial paid 75 bitcoin, about $4.4 million, to the criminal group DarkSide. The decryption tool it received ran too slowly, so the company restored systems from its own backups.

On 7 June, the US Justice Department announced it had recovered about 63.7 bitcoin. Because bitcoin's price had fallen, this was worth about $2.3 million.

## Who was responsible

DarkSide offered ransomware as a service: its developers supplied the tools, and partners carried out attacks and shared the proceeds.

## The response

In May 2021, the US government issued a cybersecurity executive order, including measures to improve knowledge of what is inside software.

## Lessons

1. Disable accounts that are no longer used.

2. Require multi-factor authentication for remote access.

3. Do not reuse passwords.

4. Keep tested backups that can be restored quickly.

5. Paying a ransom does not guarantee a quick recovery.

## Conclusion

One weak account contributed to a disruption felt by drivers and airlines across a large region. Basic housekeeping can protect far more than office computers.

## Sources

- TechTarget: https://www.techtarget.com/whatis/feature/Colonial-Pipeline-hack-explained-Everything-you-need-to-know
- BankInfoSecurity: https://www.bankinfosecurity.com/hackers-used-compromised-password-to-get-into-colonial-pipeline-a-16819
- KrebsOnSecurity: https://krebsonsecurity.com/2021/06/justice-dept-claws-back-2-3m-paid-by-colonial-pipeline-to-ransomware-gang/
