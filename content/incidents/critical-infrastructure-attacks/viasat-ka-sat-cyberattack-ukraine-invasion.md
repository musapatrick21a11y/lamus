---
title: "Viasat KA-SAT: The Cyberattack on the Eve of Invasion"
seo_title: "Viasat KA-SAT Cyberattack on the Eve of Invasion"
slug: "viasat-ka-sat-cyberattack-ukraine-invasion"
category: "Cybersecurity Incidents"
subcategory: "Critical Infrastructure Attacks"
region: "Europe"
article_type: "Cyberattack Investigation"
severity: "Critical"
author: "Research Team"
published: "2026-12-02"
featured: false
draft: false
description: "On 24 February 2022 a cyberattack knocked KA-SAT satellite customers offline as Russia invaded Ukraine. How the attack unfolded and its reach across Europe."
tags:
  - Viasat
  - KA-SAT
  - Ukraine
  - Satellite
  - Wiper malware
---

## Summary

KA-SAT is a satellite network, operated by Viasat, that provided broadband in Ukraine and other parts of Europe. On 24 February 2022, as Russia began its full-scale invasion of Ukraine, a cyberattack knocked many of its customers offline.

## How the attack unfolded

Early that morning, a flood of harmful traffic from some modems in Ukraine made it hard for modems to stay connected. Later, tens of thousands dropped off the network and did not return.

Viasat found that an attacker had exploited a misconfigured VPN device, which provides remote access, to reach a trusted management network. From there, the attacker sent commands to many modems at once, overwriting data they needed to work.

## The malware

Researchers at SentinelOne identified data-wiping malware called AcidRain, and Viasat acknowledged that it was consistent with the attack on the modems.

## The impact

Several thousand customers in Ukraine and tens of thousands elsewhere in Europe were affected. In Germany, remote monitoring of about 5,800 wind turbines was disrupted.

Viasat said the satellite itself was not compromised, and it found no evidence that customers' data was accessed. It shipped nearly 30,000 replacement modems.

## Who was responsible

On 10 May 2022, the European Union, the United Kingdom and the United States formally blamed Russia.

## Why it matters

The case shows that a cyberattack linked to war can spill across borders and affect civilians and businesses far from the fighting. It also shows that attacking equipment on the ground can disrupt a space-based service.

## Lessons

1. Check the configuration of VPNs and other remote access devices regularly.

2. Require strong authentication for management access.

3. Separate management networks and limit who can send commands.

4. Require extra approval or limits for commands that affect many devices.

5. Keep a backup communication method for essential services.

6. Plan how to replace or restore large numbers of devices quickly.

## Conclusion

The satellite kept working, but many users could not reach it. Protecting a service means protecting every part of the chain, down to the modem in a customer's home.

## Sources

- Viasat's incident report: https://www.viasat.com/perspectives/corporate/2022/ka-sat-network-cyber-attack-overview/
- UK government attribution: https://www.gov.uk/government/news/russia-behind-cyber-attack-with-europe-wide-impact-an-hour-before-ukraine-invasion
- TechCrunch on the joint attribution: https://techcrunch.com/2022/05/10/russia-viasat-cyberattack/amp
- The Record on AcidRain and the turbines: https://therecord.media/eu-uk-blame-russia-for-ukraine-satellite-hack/
