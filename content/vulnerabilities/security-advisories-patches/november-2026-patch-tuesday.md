---
title: "November 2026 Patch Tuesday: One Exploited Outlook Zero-Day Among Over 1,000 Microsoft Fixes"
seo_title: "November 2026 Patch Tuesday: Outlook Zero-Day, SAP"
slug: "november-2026-patch-tuesday"
category: "Vulnerabilities & Security"
subcategory: "Security Advisories & Patches"
region: "Global"
article_type: "Security Advisory"
severity: "High"
author: "Research Team"
published: "2026-11-12"
featured: true
description: "Microsoft fixed 1,094 CVEs on 10 November 2026, including an exploited Outlook flaw. SAP, Chrome, Firefox and Adobe also patched. What to fix first."
tags:
  - Patch Tuesday
  - Microsoft
  - SAP
  - Chrome
  - Firefox
---

## Summary

Microsoft's November 2026 security update fixes 1,094 vulnerabilities, 63 of them rated Critical, and includes one flaw already being exploited. Several other vendors released important fixes the same week.

**Key findings**

- The exploited flaw is in Microsoft Outlook and exposes a user's credential hash (see our zero-day article).
- Four Microsoft flaws score 9.8, and three of them need no credentials and no user action.
- SAP patched four maximum-severity (CVSS 10.0) flaws.

## Microsoft

| Measure | November 2026 |
|---|---|
| CVEs fixed | 1,094 |
| Critical | 63 |
| Important | 1,029 |
| Moderate | 1 |
| Actively exploited | 1 |

October's release was a record at 1,413, and September's was 974. Outlets report different totals (BleepingComputer's headline says 1,235). The difference is likely due to counting method, such as whether non-Microsoft CVEs republished by Microsoft are included, but the sources do not confirm this.

**Patch these first (as advised by named analysts):** domain controllers and Exchange servers, then systems exposing IIS, Schannel or RPC to untrusted networks. Flaws to know about:

| CVE | Component | Notes |
|---|---|---|
| CVE-2026-119958 | Windows LDAP | Remote code execution, no authentication |
| CVE-2026-118207 | Exchange Server | Remote code execution, triggered by sending email |
| CVE-2026-112967 | Xbox Live Networking Service | Remote code execution from the same network |
| CVE-2026-119990 | Azure OpenAI | Privilege escalation, patched automatically by Microsoft |

## Other vendors

- **SAP** (10 November): 35 notes, four rated CVSS 10.0 (see our CVE article).
- **Google Chrome 157** (9 November): nine fixes, including an exploited zero-day.
- **Mozilla** (10 November): Firefox 160 fixes 99 CVEs.
- **Adobe:** nine bulletins covering 110 CVEs, 22 critical, with no known exploitation.
- **Android:** November bulletin fixes 216 vulnerabilities, none marked as exploited. Target patch level is 2026-11-05 or later.

## How to read the numbers

**Analysis.** Several analysts attribute the high counts to AI tools surfacing long-hidden bugs, and one expects them to fall later. That is a prediction, not a finding. A high count does not mean high risk for every organization: a flaw matters only if the affected software is deployed and reachable.

## References and sources

Accessed 12 November 2026.

- CSO Online, "November 2026 Patch Tuesday: 63 Critical Microsoft fixes", 10 November 2026: https://www.csoonline.com/article/4247015/november-2026-patch-tuesday-63-critical-microsoft-fixes-plus-an-outlook-zero-day-that-allows-theft-of-hashed-credentials.html
- Splashtop, "November 2026 Patch Tuesday: Outlook zero-day leads 1,094 CVEs": https://www.splashtop.com/blog/patch-tuesday-november-2026
- BleepingComputer, "Microsoft November 2026 Patch Tuesday fixes 1,235 flaws, Outlook zero-day": https://www.bleepingcomputer.com/news/microsoft/microsoft-november-2026-patch-tuesday-fixes-1-235-flaws-outlook-zero-day/
- Qualys, "Microsoft Patch Tuesday, November 2026 Security Update Review": https://blog.qualys.com/vulnerabilities-threat-research/2026/11/10/microsoft-patch-tuesday-november-2026-security-update-review
