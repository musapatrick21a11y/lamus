---
title: "South Korea's Banks: An Attacker With AI Helpers"
seo_title: "South Korea Banks Attack Using AI Tools"
slug: "south-korea-banks-attack-ai-tools-artex"
category: "Cybersecurity Incidents"
subcategory: "Global Cyberattack Reports"
region: "Asia"
article_type: "Cyberattack Investigation"
severity: "High"
author: "Research Team"
published: "2026-12-02"
featured: false
draft: false
description: "Attackers targeted South Korean banks in October 2026. Exposed session records gave an unusually detailed look at how AI tools are used in an intrusion."
tags:
  - South Korea
  - Banks
  - ARTEX
  - AI-assisted attacks
  - CrowdStrike
---

## Summary

In early October 2026, attackers targeted South Korean banks. What researchers found afterwards offered an unusually detailed look at how AI tools can be used in an intrusion.

## What happened

The banks named in the source report included Shinhan, KB Kookmin and Hana. The attacks exposed customers' personal data and credit card information, and in some cases caused system outages.

## The AI tools

The security firm CrowdStrike confirmed that the attacker used ARTEX, an AI-powered tool built for testing security. It ran mainly on a model from the developer DeepSeek.

Researchers also found open folders holding records of sessions in Claude Code. Other AI models, from Zhipu AI and xAI, were used in some of those sessions. The attacker reportedly also asked Claude to suggest groups where Korean data could be sold.

## How the traces helped

The attacker left folders open to view, including session histories and configuration files. These gave researchers a window into the work. Attackers make security mistakes too.

## Who was responsible

This has not been established. A résumé found in the material pointed to a 26-year-old from China's Guangdong province, but it conflicted with a birth date the attacker had also given. The source report says these details are not reliable enough to identify anyone.

## What is not known

The source report gives no number of affected customers or records.

## Lessons

1. Require multi-factor authentication on sensitive systems.

2. Find and fix exposed, weakly protected services.

3. Watch for rapid, automated probing and unusual access to data.

4. AI providers and defenders both need ways to detect misuse.

5. Do not name a suspect from clues that may be false.

## Conclusion

AI tools can help an attacker carry out work that once needed more time and skill. Banks still depend on strong basic defences, along with the ability to spot and stop an intrusion quickly.

## Sources

- BleepingComputer: https://www.bleepingcomputer.com/news/security/hacker-used-artex-ai-and-claude-agents-to-target-south-korean-banks/
