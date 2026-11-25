---
title: "ScreenConnect Attacks Hit Managed Service Providers and Nearly 50 Organizations in 90 Minutes"
seo_title: "ScreenConnect Attacks on MSPs, November 2026"
slug: "screenconnect-msp-attacks-november-2026"
category: "Cybersecurity Incidents"
subcategory: "Global Cyberattack Reports"
region: "Global"
article_type: "Cyberattack Investigation"
severity: "High"
author: "Research Team"
published: "2026-11-12"
description: "Attackers abused ConnectWise ScreenConnect at MSPs on 11 November 2026. ConnectWise blames a third-party extension, while researchers differ on initial access."
tags:
  - ConnectWise
  - ScreenConnect
  - MSP
  - Supply Chain
  - Remote Access
---

## Summary

On 11 November 2026 security firm Huntress saw attackers use ConnectWise ScreenConnect at managed service providers (MSPs) to reach their customers' computers. MSPs run IT for other businesses, so one compromised provider can expose many organizations.

**Key findings**

- Huntress reports 288 affected endpoints across 48 organizations within about 90 minutes, starting around 17:48 UTC. Earlier reports cited 286 endpoints and 47 organizations as counts were updated.
- ConnectWise links the activity to a third-party extension called RMM+, not to a flaw in ScreenConnect itself.
- Researchers disagree on whether a known vulnerability played a part.

## What ConnectWise says

ConnectWise said late on 11 November that the activity relates to abuse of RMM+, an independently developed extension that lets other tools run remote commands through an API protected by a passphrase the partner sets. It found about 400 partner environments with at least one RMM+ extension installed, and says presence alone does not prove compromise.

ConnectWise disabled RMM+ in those environments. On-premises customers must disable it themselves. It also warned of possible compromise of technician workstations and said that disabling extensions and resetting credentials may not remove software or persistence already placed on devices.

## How researchers read it

| Source | Assessment |
|---|---|
| Huntress | No evidence of a new vulnerability. Initial access is unclear, with telemetry pointing to stolen credentials or hijacked operator sessions |
| Blackpoint Cyber | The attackers' toolkit exploits CVE-2026-84869, which CISA flagged as exploited in September, and the patch blocks it. It can also hijack authenticated operator sessions |

Both can be partly right: unpatched systems may have been exploited, while other victims may have lost credentials or sessions. In several cases attackers installed backdoors and spread malware when a technician connected to a compromised device. No group has been named in the sources we reviewed.

## What organizations should do

- Confirm RMM+ is disabled and review other ScreenConnect extensions.
- Check for unexpected ScreenConnect clients and review Run Command history.
- Protect and revoke operator sessions, enforce MFA, and apply the ScreenConnect patch.
- Treat any device a technician connected to during the window as suspect.

**Status as of 12 November 2026.** The investigation is ongoing and figures may change.

## References and sources

Accessed 12 November 2026.

- The Record, "ConnectWise investigates ScreenConnect breaches after reports of incidents at nearly 50 organizations", 12 November 2026: https://therecord.media/connectwise-screenconnect-breaches-third-party-tool
- eSecurity Planet, "Huntress Warns of ScreenConnect Attacks Across MSPs", 12 November 2026: https://www.esecurityplanet.com/threats/news-huntress-screenconnect-attacks-msp-environments/
- BleepingComputer, "Active ScreenConnect attacks breach MSPs, impact dozens of organizations": https://www.bleepingcomputer.com/news/security/active-screenconnect-attacks-breach-msps-impact-dozens-of-organizations/
