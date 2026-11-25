---
title: "ShinyHunters and the May 2026 Instructure Canvas Extortion Campaign"
seo_title: "ShinyHunters and the Instructure Canvas Extortion"
slug: "shinyhunters-instructure-canvas-extortion"
category: "Cybersecurity Intelligence"
subcategory: "Cybercrime & Threat Actors"
region: "North America"
article_type: "Threat Intelligence Report"
author: "Research Team"
published: "2026-11-12"
description: "How ShinyHunters extorted Instructure's Canvas platform in 2026, what Instructure confirmed, what the group only claims, and why data-theft extortion is rising."
tags:
  - ShinyHunters
  - Instructure
  - Canvas
  - Data Extortion
  - Education
---

## Summary

ShinyHunters is a financially motivated group that steals data and demands payment to keep it private, without encrypting systems. In late April and early May 2026 it targeted Instructure, the company behind the Canvas learning platform, and later defaced login pages at hundreds of schools to add pressure.

## What is confirmed and what is claimed

| Statement | Status |
|---|---|
| Unauthorized activity in Canvas, with exposure from 30 April to 7 May | Confirmed by Instructure, per Bitdefender's advisory |
| Names, email addresses, student IDs and some private messages exposed | Confirmed by Instructure, per Bitdefender |
| Login pages defaced at about 330 institutions on 7 May, with a 12 May deadline | Reported by multiple outlets |
| Instructure announced an agreement with the group on 12 May | Reported by multiple outlets |
| 3.65 TB stolen, about 275 million records, roughly 9,000 schools | **Claimed** by ShinyHunters, not confirmed by Instructure |

Sources differ slightly on the earliest dates of the intrusion, so exact start dates are omitted here.

## How it worked

Bitdefender and UltraViolet Cyber both describe the entry point as the platform's Free-For-Teacher account program. UltraViolet attributes it to cross-site scripting flaws that let attackers escalate access. When Instructure patched the flaw rather than negotiate, the group reportedly came back on 7 May through the same route and placed ransom messages on login pages. Instructure shut the free program down permanently.

## The group

ShinyHunters is believed to have formed around 2019 and became widely known in 2020 by selling large volumes of stolen user records. Bitdefender notes an earlier attack on Instructure in September 2025 through social engineering of Salesforce business systems, a different route from the 2026 incident.

## Why it matters

GuidePoint describes ShinyHunters as a "pure" extortion actor and tracks average payments of about $600,000 per victim in 2026. It also tracked six more education-technology platforms targeted by six different groups after the Canvas incident.

**Analysis.** We cannot verify that stolen data was destroyed. Instructure announced the agreement and said it received confirmation of deletion from the group, which is not independent proof. Schools using Canvas were advised to rotate API credentials and watch for personalized phishing.

## References and sources

Accessed 12 November 2026.

- Bitdefender, "Technical Advisory: ShinyHunters Breach of Instructure Canvas LMS", 8 May 2026: https://www.bitdefender.com/en-gb/blog/businessinsights/technical-advisory-shinyhunters-breach-instructure-canvas-lms
- Help Net Security, "Instructure took a risky approach to recover stolen Canvas data", 12 May 2026: https://www.helpnetsecurity.com/2026/05/12/instructure-canvas-data-breach-shinyhunters-agreement/
- The Hacker News, "Instructure Reaches Ransom Agreement with ShinyHunters", May 2026: https://thehackernews.com/2026/05/instructure-reaches-ransom-agreement.html
- UltraViolet Cyber, "Threat Advisory: ShinyHunters Canvas Attack", 13 May 2026: https://uvcyber.com/resources/reports/threat-advisory-shinyhunters-canvas-attack
- GuidePoint Security, GRIT Q3 2026 takeaways: https://www.guidepointsecurity.com/blog/ransomware-insights-q3-2026/
