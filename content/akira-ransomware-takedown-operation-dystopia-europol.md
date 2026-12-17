---
title: "Akira Ransomware Takedown: What Operation Dystopia Seized, and What Is Still Out There"
seo_title: "Akira Ransomware Takedown: Operation Dystopia"
slug: "akira-ransomware-takedown-operation-dystopia-europol"
category: "Cybersecurity Incidents"
subcategory: "Ransomware Attacks"
region: "Global"
article_type: "Ransomware Incident Report"
severity: "High"
author: "Research Team"
published: "2026-12-16"
featured: false
draft: false
description: "Europol and the FBI disrupted Akira ransomware on 9 December 2026: 300+ servers, one arrest in Romania, over €3 million seized. What remains."
tags:
  - Akira
  - Operation Dystopia
  - Europol
  - Law enforcement takedown
  - Ransomware
---

*Developing story. Facts are as of 17 December 2026 and come only from the sources listed at the end. Victim and ransom figures are law-enforcement estimates. Throughout, "confirmed" means stated by an organization, regulator or researcher, "reported" means stated by a news outlet, and "claimed" means stated by an attacker or an unverified source.*

## Summary

On 9 December 2026, police in a dozen or more countries, coordinated by Europol and Eurojust, with the FBI and US Justice Department, struck at the Akira ransomware group. They seized or disrupted more than 300 servers and domains, copied more than 750 servers, seized over €3 million, and arrested one suspect in Romania. Europol says Akira has extorted about €355 million since March 2023 and has more than 12,000 known victims. But the arrest is of one man who allegedly supplied infrastructure, and a Swedish prosecutor says the "masterminds" remain free in Russia. Akira's leak site was still online on Monday 14 December, according to BleepingComputer.

## Quick Facts

- Operation: "Operation Dystopia", carried out on 9 December 2026 (Europol, via Security Affairs and BleepingComputer)
- Led by: Europol and Eurojust, with the FBI and US Department of Justice
- Countries: 12 per the DOJ and CyberScoop (Finland, France, Germany, Italy, Japan, the Netherlands, Poland, Romania, Sweden, Switzerland, the UK, US). BleepingComputer and TNW say 13. Singapore police are also named in the DOJ release.
- Servers: more than 300 servers and domains seized or disrupted, more than 750 servers imaged
- Money: over €3 million in cryptocurrency and cash seized (Europol). The FBI's Brett Leatherman put it at over $3 million in crypto, per The Record.
- Arrest: one suspect in Chiajna, near Bucharest, described as a 25-year-old Ukrainian national
- Victims: more than 12,000 organisations identified (Europol). More than 1,650 victim notifications by German authorities.
- Money extorted: about €355 million since March 2023, including about €224 million since September 2025 (Europol)
- Investigation: three years, begun at Swedish prosecutors' request (Eurojust, via TNW)
- Leak site: still online on 14 December (BleepingComputer, via TNW)

## What Happened

Europol says the operation was the first broadly coordinated action against Akira (Security Affairs). Authorities seized servers and domains, took forensic copies of hundreds more, and recovered logs, crypto wallets and communications. The DOJ says it also obtained seizure warrants against Akira Interserver Inc. and for Tether (USDT) held under US courts in the Southern District of Ohio and the District of Idaho.

It also sent warnings. The DOJ says it sent more than 600 notices to internet service providers about suspected Akira servers. German authorities sent more than 1,650 victim notifications (BleepingComputer, Security Affairs). Dozens of US victims avoided encryption costs, per the DOJ.

Police set up an "Operation Dystopia" website telling members that police are tracking their data (TNW).

## The Arrest

Europol describes the arrested man as a bulletproof hosting provider for Akira and other cybercrime groups (BleepingComputer). Romanian prosecutors (DIICOT) say he joined Akira in August 2025, built and maintained its technical infrastructure, created fake identities and email addresses to register servers, and earned about $15,000 a month in cryptocurrency. Searches in Chiajna seized cash in several currencies, computers, storage devices and hardware wallets.

Switzerland issued an arrest warrant, and the Bucharest Court of Appeal ordered his provisional arrest on 10 December. He keeps the presumption of innocence (TNW). Officials did not name him (The Record).

What this means: the pages describe a hosting and infrastructure role. They do not describe a developer, negotiator or leader. No source says whether he has been formally charged.

## What Akira Is

- Active since March 2023 per Europol and CyberScoop, or April 2023 per the DOJ and The Record. That difference is as reported.
- Europol and the DOJ say it is likely Russia-based and links to former Conti members. The DOJ says earlier brand names in ransom notes included Conti, Karakurt, Royal, TommyLeaks and SchoolBoys. Blockchain analysis links some Akira transactions to wallets tied to Conti's former leadership (The Record).
- Unlike "software lease" ransomware, Europol says Akira hires and vets members, gives them defined roles (development, network breaching, negotiation) and pools revenue to pay for infrastructure, recruitment and wages (BleepingComputer, TNW).
- Double extortion: it steals data, then encrypts systems. Windows encryptor first, later Linux versions targeting VMware ESXi and Nutanix virtual machines (BleepingComputer).
- Typical way in: stolen logins or exposed remote access such as RDP (Europol, via TNW). BleepingComputer also lists breached VPNs from Cisco and SonicWall and flaws including CVE-2023-20269, CVE-2024-37085, CVE-2024-40766 and CVE-2024-40711.
- Targets: mainly small and medium-sized firms in manufacturing, education, IT, health care, finance and agriculture (CyberScoop).
- Named victims over time: BHI Energy, Nissan Oceania, Tietoevry, Stanford University, Toronto Zoo and Hitachi Vantara (BleepingComputer).

## The Numbers: What to Take From Them

The pages give figures that look different but are estimates from different sources.

- Money extorted worldwide: about €355 million (Europol, via BleepingComputer and others), about $387 million per BleepingComputer's conversion. The Record says Europol put it at "more than $381 million", with about $262 million since September 2025. It is not clear whether that is a conversion difference.
- Paid by US victims: about $400 million (FBI estimate, DOJ release).
- Claimed by the group: more than $244 million as of September 2025 (CyberScoop). This is Akira's claimed figure, not verified.
- Victims: more than 12,000 organisations identified (Europol). The DOJ attributes more than 12,000 ransomware attacks to the group. At least 1,830 confirmed US attacks per the DOJ body text; the DOJ headline says "over 1,800".
- Notifications: German authorities say 1,650 worldwide. The DOJ says it notified over 1,650 victims, including over 1,000 in the US. The FBI's Leatherman said "more than 1,000" were warned, per The Record.
- Under 20% of victims report to police (Europol), so the true count is probably higher.
- "Billions of dollars" in damage appears in The Record and Security Affairs without a stated source. It is not used as a finding.

## What Remains

- The leak site: still online on 14 December (BleepingComputer, via TNW).
- The leadership: Swedish senior prosecutor Petter Lundgren told TV4 that "the masterminds behind this are still there". He said Akira is based in Russia and mostly Russian-speaking, and Sweden cannot wanted-list or arrest people there the way it can in Western countries. He did not want to speculate about ties to the Russian state. Translated from Swedish.
- The Record describes the group as "disrupted" and does not say whether it is dismantled. CyberScoop does not say what remains of its operations.
- Whether the seized funds can be returned to specific victims is not stated.

## The Swedish Link

TV4 reports that the investigation started on Swedish initiative in autumn 2023, and Swedish police also carried out a raid in the Stockholm area. Sweden counts over 200 injured parties, and the prosecution authority puts damage to Swedish firms and agencies in the tens of millions of kronor (TV4). The January 2024 attack on IT supplier Tietoevry, which took out payroll systems for just over 120 agencies, was by Akira (TV4). Akira also threatened Bjuv municipality.

## Private-Sector Help

Bitdefender, Intel 471, Group-IB and Qintel shared intelligence through a pilot pairing security experts with police analysts (CyberScoop, Group-IB). Bitdefender's Alexandru Nicola Stoica called it a win for defenders.

## What Organisations Should Do Now

The sources reviewed give little defensive advice. Authorities urge victims not to pay because Akira does not delete stolen data after payment (TNW). The steps below follow from the entry points the pages name.

1. Secure remote access. Europol says stolen logins and weak spots such as RDP are the way in. Require multi-factor authentication on VPNs and remote access.
2. Patch the CVEs listed above, especially on Cisco, SonicWall and VMware ESXi systems.
3. Check whether you were notified. If a police agency or your ISP contacted you about Akira, treat it as real and investigate.
4. Protect ESXi and Nutanix hosts. Akira has built Linux encryptors for them.
5. Report attacks to police. Under 20% of victims do, which limits what investigators can warn others about.
6. Do not assume the takedown ended the threat. The leak site was still up days after.

## What We Do Not Know

1. How many people are in Akira and where they are.
2. Whether further arrests are coming.
3. Whether the arrested man is the key infrastructure provider or one of several.
4. How much of Akira's infrastructure was lost, and how quickly it can rebuild.
5. Whether seized funds go back to victims.
6. Which of the 12 or 13 countries made the arrests beyond Romania.

## Frequently Asked Questions

### What is Operation Dystopia?

The name used for the 9 December 2026 international action against Akira ransomware infrastructure, coordinated by Europol and Eurojust.

### Is Akira ransomware shut down?

No source reviewed says so. The Record calls it "disrupted", and its leak site was still online on 14 December.

### Who was arrested?

One suspect in Romania, reported as a 25-year-old Ukrainian national accused of providing hosting infrastructure. He has not been named.

### How much money has Akira made?

Europol estimates about €355 million extorted since March 2023. The FBI estimates about $400 million paid by US victims. These are estimates.

### How many victims does Akira have?

More than 12,000 organisations identified, according to Europol. Fewer than 20% report to police.

### Is Akira linked to Conti?

Europol and the DOJ say it shares members and methods with Conti, Karakurt and Schoolboys. CyberScoop says "may have connections" to Conti.

### Should victims pay Akira?

Authorities urge not to, because the group does not delete stolen data after payment (TNW).

## Sources

1. US Department of Justice, updated 14 Dec 2026. Used for: seizure warrants, US victim counts, ransom estimate, defendants and agencies. https://justice.gov/opa/pr/us-and-foreign-partners-disrupt-one-worlds-largest-ransomware-networks
2. BleepingComputer, 14 Dec 2026. Used for: Europol figures, arrested suspect, DIICOT account, Akira's methods and CVEs. https://bleepingcomputer.com/news/security/akira-ransomware-disrupted-in-global-takedown-of-300-servers-domains
3. The Record, 14 Dec 2026. Used for: Leatherman and Duva comments, victim numbers, Conti wallet links, remaining threat. https://therecord.media/akira-ransomware-takedown
4. Security Affairs, December 2026. Used for: Europol press-release statements, structure, countries. https://securityaffairs.com/205549/cyber-crime/akira-ransomware-gang-disrupted-one-arrest-and-eur-3-million-seized.html
5. CyberScoop, December 2026. Used for: 12 countries, Bitdefender comment, claimed $244M, victim sectors. https://cyberscoop.com/akira-ransomware-gangs-infrastructure-seized-in-12-country-crackdown/
6. The Next Web, December 2026. Used for: the arrest details, leak site still online, advice not to pay. https://thenextweb.com/news/akira-ransomware-takedown-europol-romania-arrest
7. TV4 (Sweden), December 2026, translated from Swedish. Used for: the Swedish role, Lundgren's "masterminds" quote, Tietoevry. https://www.tv4.se/artikel/2ginKkmZ9JH6QS78N1Gq31/svenskt-tillslag-mot-rysk-hackergrupp-huvudhjaernorna-finns-kvar

*Note: Statements from Europol, Eurojust and the US Justice Department reach this article through news outlets, and victim and ransom figures differ between sources. This is a developing story.*
