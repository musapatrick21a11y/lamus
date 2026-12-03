---
title: "NotPetya: The Weapon Disguised as Ransomware"
seo_title: "NotPetya: The Weapon Disguised as Ransomware"
slug: "notpetya-destructive-attack-2017"
category: "Cybersecurity Incidents"
subcategory: "Global Cyberattack Reports"
region: "Global"
article_type: "Cyberattack Investigation"
severity: "Critical"
author: "Research Team"
published: "2026-12-02"
featured: false
draft: false
description: "NotPetya spread from Ukraine around the world in June 2017. It looked like ransomware but destroyed access to data. How it got in and who was blamed."
tags:
  - NotPetya
  - Wiper malware
  - Ukraine
  - Supply chain
  - Destructive attack
---

## Summary

On 27 June 2017, a few weeks after WannaCry, another destructive attack spread from Ukraine around the world. It looked like ransomware, but its effect was to destroy access to data.

## How it got in

The attackers compromised the update system of M.E.Doc, an accounting and tax program widely used in Ukraine. According to the US indictment, malicious code was added to updates, and on 27 June NotPetya was pushed to computers through a further update. Users received it from a source they trusted.

## How it spread

Once inside a network, it moved to other computers using the EternalBlue Windows weakness and stolen login credentials. This meant that a patched computer could still be at risk if the attackers obtained powerful passwords.

## Why it was not ordinary ransomware

It demanded payment, but it was not designed to allow reliable recovery. The UK's assessment was that its main purpose was disruption.

## The impact

Ukrainian government, financial and energy organisations were hit. It also affected companies including Maersk, Merck, FedEx's TNT Express and Mondelez. The White House described damage in the billions of dollars.

At Maersk, the shipping company, widely reported accounts say recovery depended partly on a surviving copy of a key login server in Ghana, which had been offline during a power cut.

## Who was responsible

The US and UK blamed Russia's military in February 2018. Russia denied it. In October 2020, the US charged six officers of Russia's GRU military intelligence agency over this and other attacks. These charges are allegations that have not been tested at trial.

## Lessons

1. Treat software updates from suppliers as a possible route of attack.

2. Isolate computers running third-party software that has wide reach.

3. Protect administrator passwords and limit where they are used.

4. Patch systems, but do not rely on patching alone.

5. Keep offline backups, including of login and identity servers.

6. Practise rebuilding the network from nothing.

## Conclusion

NotPetya showed that a weapon aimed mainly at one country can damage organisations worldwide. Resilience means being ready to rebuild.

## Sources

- Lawfare summary of the indictment: https://www.lawfaremedia.org/summary-justice-department-charges-six-russian-gru-officers
- US Justice Department: https://www.justice.gov/archives/opa/pr/six-russian-gru-officers-charged-connection-worldwide-deployment-destructive-malware-and
- White House attribution reported by Dark Reading: https://www.darkreading.com/threat-intelligence/white-house-russian-military-behind-notpetya-attacks/d/d-id/1331078
- Account including the Maersk recovery: https://korben.info/en/notpetya-cyberattack-almost-destroyed-global-economy.html
