---
title: "SoundCloud: A Dashboard Breach and a VPN Mystery"
seo_title: "SoundCloud Dashboard Breach and VPN Mystery"
slug: "soundcloud-dashboard-breach-vpn-mystery"
category: "Cybersecurity Incidents"
subcategory: "Data Breaches"
region: "Global"
article_type: "Data Breach Investigation"
severity: "Medium"
author: "Research Team"
published: "2026-12-02"
featured: false
draft: false
description: "In December 2025 SoundCloud users lost access through VPNs and the company confirmed a breach, later linked to ShinyHunters. What is known and what is not."
tags:
  - SoundCloud
  - VPN
  - Dashboard breach
  - ShinyHunters
  - Audio platform
---

## Summary

SoundCloud is an audio platform with hundreds of millions of listeners. In December 2025, users in several countries lost access through VPNs, and the company then confirmed a breach. The theft was later linked to ShinyHunters.

## What happened

For about four days, users reported 403 "forbidden" errors when connecting through a VPN, a tool that many people in countries where SoundCloud is blocked, such as Russia, mainland China and Turkey, rely on. On 15 December 2025, SoundCloud confirmed it had detected unauthorised activity involving an "ancillary service dashboard" and had brought in outside experts. It said the VPN problems came from its own configuration changes made after the attacks.

After the breach was contained, two denial-of-service attacks, which flood a site with traffic, briefly took the website offline. It is not known whether the same group carried out both.

## What was taken

SoundCloud said the data was limited to email addresses and information already visible on public profiles, and that no financial or password data had been accessed. It said about 20% of users were affected.

On 26 January 2026, Have I Been Pwned reported 29.8 million affected accounts. It listed email addresses, names, usernames, avatars, follower and following counts and, in some cases, country.

## The extortion and leak

SoundCloud's 15 January update said the attackers "made demands and deployed email flooding tactics to harass users, employees, and partners." The stolen data was then published, with Have I Been Pwned dating the leak to January 2026.

## Was it ShinyHunters?

SoundCloud did not name the attackers. BleepingComputer's first attribution came from an unverified tip, and Have I Been Pwned later described ShinyHunters as responsible. That is a reporter's and an organisation's attribution, not a court finding.

## Lessons

1. Secure the dashboards and side systems, not only the main service.

2. Explain outages quickly; users may think the cause is something else.

3. Plan for follow-up attacks after containment.

4. Public profile data is still useful to phishers when combined with emails.

5. Users should expect more convincing phishing after a leak.

## Conclusion

The breach touched no passwords or payments, yet it still reached about 30 million people. An overlooked side system was enough to cause it.

## Sources

- BleepingComputer on the confirmation: https://www.bleepingcomputer.com/news/security/soundcloud-confirms-breach-after-member-data-stolen-vpn-access-disrupted/amp/
- BleepingComputer on Have I Been Pwned: https://www.bleepingcomputer.com/news/security/have-i-been-pwned-soundcloud-data-breach-impacts-298-million-accounts/amp/
- Help Net Security: https://www.helpnetsecurity.com/2025/12/16/soundcloud-breach-dos-vpn/
