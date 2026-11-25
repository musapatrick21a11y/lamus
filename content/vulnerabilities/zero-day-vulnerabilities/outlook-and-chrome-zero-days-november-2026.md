---
title: "Two Exploited Zero-Days Fixed This Week: Microsoft Outlook and Google Chrome"
seo_title: "Outlook and Chrome Zero-Days Patched, November 2026"
slug: "outlook-and-chrome-zero-days-november-2026"
category: "Vulnerabilities & Security"
subcategory: "Zero-Day Vulnerabilities"
region: "Global"
article_type: "Vulnerability Investigation"
severity: "High"
author: "Research Team"
published: "2026-11-12"
description: "Microsoft fixed an Outlook flaw that leaks credential hashes, and Google fixed its eighth exploited Chrome zero-day of 2026. What is known and how to update."
tags:
  - Zero-Day
  - Outlook
  - Chrome
  - CVE-2026-124194
  - CVE-2026-125350
---

## Summary

Two zero-days, flaws attackers used before a fix existed, were patched in the week of 9 November 2026. Neither vendor has said who is exploiting them.

**Key findings**

- Outlook (CVE-2026-124194) can leak a user's NTLMv2 password hash when a malicious Office file is opened.
- Chrome (CVE-2026-125350) is the eighth Chrome zero-day fixed in 2026.
- Both have patches. Updating is the main defense.

## Microsoft Outlook, CVE-2026-124194

| Item | Detail |
|---|---|
| Type | Spoofing, credential disclosure |
| Severity | CVSS 6.5, rated Moderate by Microsoft |
| Status | Exploited before the fix |
| Affected | Microsoft 365 Apps for Enterprise, Office LTSC 2021 and 2024 |

Opening a malicious file can make Outlook contact an attacker-controlled location without the usual external-content warning. The attacker can receive the user's NTLMv2 hash, then try to crack it or relay it to other systems.

Analysts warn that the moderate score understates the risk because it is already being attacked. Training and email filtering reduce exposure until the patch is installed. Microsoft credited an Anthropic researcher using the Claude AI assistant with finding it, which Tenable's Satnam Narang called the first time AI had found a notable bug in a Patch Tuesday release.

## Google Chrome, CVE-2026-125350

| Item | Detail |
|---|---|
| Type | Use-after-free in the XML component |
| Severity | High, per Google |
| Reported | By an anonymous researcher on 6 November |
| Fixed | Chrome 157.0.8103.50 (Extended Stable 156.0.8078.96), released 9 November |

Google says an exploit exists in the wild but has not shared how it is used or by whom. Chromium-based browsers such as Microsoft Edge need their own update, and users must relaunch the browser for the fix to apply.

## What is not known

**Analysis.** For both flaws, the victims, attackers and scale of exploitation have not been disclosed. We rely on vendor statements and press reports, and have no independent confirmation of the attack details.

## What to do

1. Install the November Office and Windows updates.
2. Update Chrome and other Chromium browsers, then relaunch.
3. Block outbound SMB and NTLM to untrusted networks where possible.

## References and sources

Accessed 12 November 2026.

- CSO Online, November 2026 Patch Tuesday roundup: https://www.csoonline.com/article/4247015/november-2026-patch-tuesday-63-critical-microsoft-fixes-plus-an-outlook-zero-day-that-allows-theft-of-hashed-credentials.html
- Qualys, Patch Tuesday November 2026 review: https://blog.qualys.com/vulnerabilities-threat-research/2026/11/10/microsoft-patch-tuesday-november-2026-security-update-review
- The Hacker News, "Google Issues Chrome Security Update": https://thehackernews.com/2026/11/google-issues-chrome-security-update.html
- Security Affairs, "Google fixes the eighth actively exploited Chrome zero-day of 2026": https://securityaffairs.com/?p=202772
- CyberExperts, Chrome 157 fixed versions: https://cyberexperts.com/2026-11-11-chrome-157-xml-zero-day-relaunch/
