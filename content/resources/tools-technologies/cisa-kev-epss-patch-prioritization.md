---
title: "Using CISA's KEV Catalog and EPSS Together to Decide What to Patch First"
seo_title: "CISA KEV and EPSS: How to Prioritize Patches"
slug: "cisa-kev-epss-patch-prioritization"
category: "Knowledge & Resources"
subcategory: "Cybersecurity Tools & Technologies"
region: "Global"
article_type: "Technical Tutorial"
author: "Research Team"
published: "2026-11-12"
description: "How to combine CISA's Known Exploited Vulnerabilities catalog, EPSS and CVSS to decide which patches come first, and where each signal falls short."
tags:
  - CISA KEV
  - EPSS
  - CVSS
  - Patch Management
  - Vulnerability Management
---

## Summary

Thousands of vulnerabilities are published every year, and no team can fix them all at once. Three free signals help you choose: CVSS for severity, the CISA Known Exploited Vulnerabilities (KEV) catalog for confirmed attacks, and EPSS for the likelihood of future exploitation.

**Key points**

- KEV is a yes-or-no list of vulnerabilities known to be exploited in the wild.
- EPSS estimates the probability of exploitation in the next 30 days.
- Neither replaces knowing which of your own systems are exposed.

## What each signal tells you

| Signal | What it says | Main limit |
|---|---|---|
| CVSS | Technical severity, scored 0 to 10 | Says little about whether anyone is attacking it |
| CISA KEV | Confirmed exploitation in the wild | Binary, not a ranking. Only includes what CISA knows about |
| EPSS | Probability from 0 to 1 that exploitation will be seen in the next 30 days | A statistical estimate, and not every exploited flaw scores high |

CISA created KEV under Binding Operational Directive 22-01 in November 2021. The directive requires US federal civilian agencies to fix listed flaws by set deadlines, and CISA strongly encourages every organization to prioritize them too. The catalog held about 1,480 entries after growing 20% in 2025. CISA's directive noted that fewer than 4% of known CVEs have been seen exploited, which is why exploitation evidence is a useful filter.

EPSS is run by FIRST, the group that maintains CVSS. Public daily scores began in January 2021, and version 4 was released on 17 March 2025.

## A simple order of work

**Analysis.** This is one reasonable approach, not an official standard.

1. KEV-listed flaws in software you run, starting with systems exposed to the internet.
2. High EPSS scores on exposed or business-critical systems.
3. High CVSS scores on exposed systems.
4. Everything else, on your normal patch cycle.

For example, CISA added the LiteLLM flaw covered in [our article on CVE-2026-42208](/articles/litellm-cve-2026-42208/) to KEV on 8 May 2026.

## Where these tools fall short

- **KEV is not complete.** Scanning, research and proof-of-concept code do not count as exploitation, and a flaw exploited but unknown to CISA will not be listed. The author of the "KEVology" paper also notes that a flaw known for years, with no known exploitation, does not qualify, and that some flaws known to be exploited still never make the list.
- **EPSS misses some.** Phoenix Security's analysis reported that only 42% of KEV entries had an EPSS score above 0.6, so a low EPSS score does not make a flaw safe.
- **Neither knows your environment.** An exploited flaw in software you do not run can wait.

## Getting started

Both are free. CISA publishes KEV as a downloadable list, and FIRST provides EPSS scores through a public interface. Many vulnerability scanners already include both. For the weekly patch cycle in practice, see [our November 2026 Patch Tuesday summary](/articles/november-2026-patch-tuesday/).

## References and sources

Accessed 12 November 2026.

- SecurityWeek, "New Paper and Tool Help Security Teams Move Beyond Blind Reliance on CISA's KEV Catalog": https://www.securityweek.com/new-paper-and-tool-help-security-teams-move-beyond-blind-reliance-on-cisas-kev-catalog/
- Picus Security, "What Is the Known Exploited Vulnerabilities Catalog (KEV)?": https://www.picussecurity.com/resource/blog/what-is-kev-known-exploited-vulnerabilities-catalog
- Risk Based Prioritization, "Introduction to EPSS" (quoting CISA BOD 22-01 and FIRST): https://riskbasedprioritization.github.io/epss/Introduction_to_EPSS
- Wikipedia, "Exploit Prediction Scoring System" (version and dates): https://en.wikipedia.org/wiki/Exploit_Prediction_Scoring_System
- Phoenix Security, KEV and EPSS analysis: https://phoenix.security/?p=24867
- The Hacker News, "LiteLLM CVE-2026-42208 SQL Injection Exploited within 36 Hours of Disclosure": https://thehackernews.com/2026/04/litellm-cve-2026-42208-sql-injection.html
- CISA's catalog and FIRST's EPSS pages are cited by these sources but were not opened directly.
