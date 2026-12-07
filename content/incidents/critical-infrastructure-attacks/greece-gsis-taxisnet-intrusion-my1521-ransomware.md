---
title: "Greece's Government Systems Under Attack: The GSIS Intrusion, a Separate Tax-Platform Ransomware Case and a Disputed North Korea Link"
seo_title: "Greece GSIS Intrusion and Tax Platform Ransomware"
slug: "greece-gsis-taxisnet-intrusion-my1521-ransomware"
category: "Cybersecurity Incidents"
subcategory: "Critical Infrastructure Attacks"
region: "Europe"
article_type: "Cyberattack Investigation"
severity: "High"
author: "Research Team"
published: "2026-12-06"
featured: false
draft: false
description: "Greece confirmed an intrusion at its government IT agency GSIS and a separate ransomware case at a tax platform builder. What is reported and disputed."
tags:
  - Greece
  - GSIS
  - Taxisnet
  - my1521
  - North Korea
---

## Summary

In the first week of December 2026, Greece confirmed a cyberattack on the General Secretariat for Information Systems and Digital Governance (GSIS), the state agency that runs core services including the Taxisnet tax portal, myAADE and gov.gr. Within days, a second, separate incident became public: ransomware at a company that built a tax-authority platform. The two are easy to mix up, and the reporting is moving fast. This article keeps them apart and sets out what is reported, what is disputed and what is unknown. It is a developing story and every point below should be treated as provisional.

## Incident 1: The GSIS intrusion

**What the government confirmed.** According to ProtoThema English (4 December), the Ministry of Digital Governance confirmed the incident and said its nature and extent are under investigation, with measures underway to address the attack and keep systems secure. The National Intelligence Service (EYP) and the National Cybersecurity Authority are helping. To Vima reports that investigators are checking which systems were targeted, whether restricted information was accessed and whether malware was installed, and that no leak of sensitive personal data from government systems had been confirmed.

**What investigators found.** ProtoThema says the attackers appear to have aimed at copying data, not only breaching systems. Investigators found digital traces of programs and tools used to copy data. It has "not yet been established" whether the copying succeeded or whether files were extracted. Two possible entry points are being examined and neither has been confirmed.

**Timing.** TechQuire (6 December) says the disclosure came on Friday 4 December and that the intrusion may have started several days earlier, with some sources saying about 72 hours before detection. It reports that GSIS Secretary General Dimosthenis Anagnostopoulos told the broadcaster ERT on 6 December that the attack was still under way and that there was no evidence identifying the attackers. That quote is second-hand, via TechQuire.

**Credentials.** TechQuire reports that Proto Thema (5 December), citing sources, said intruders obtained usernames and passwords for tax accounts, and that citizens were told to change passwords. The number of affected accounts is unknown. ProtoThema's 4 December report does not confirm this and To Vima's does not mention it, so the claim rests on one outlet's account of another's reporting and should be checked.

**Service impact.** TechQuire says myAADE was offline for nearly three hours on Saturday 5 December, which officials later tied to upgrades and not to the breach. It also says two-factor authentication is being extended to more government apps, and that Anagnostopoulos cited Java as a gap needing fixes, though the entry point is unconfirmed.

**The Pothen Esches platform.** This platform, used for officials' mandatory asset declarations, was affected. To Vima says it was taken offline to strengthen its security. ProtoThema says access problems were reported around the same time, were attributed to upgrade work, and are not linked to the attack. The two accounts differ.

**Attribution.** ProtoThema says authorities are examining leads pointing to North Korea. TechQuire says a cybersecurity official raised a North Korea link and that officials dismissed it for lack of evidence, and To Vima says no technical findings had been published to support it. The link is an unproven lead. TechQuire also says Proto Thema reported AI agents were used; ProtoThema's 4 December report does not mention AI, so that claim is unverified.

## Incident 2: The my1521 platform ransomware (a separate case)

Per To Vima (4 December), the my1521 platform, built for the public revenue authority AADE, was hit by ransomware according to its developer, a company called Choose. Choose says tax ID numbers and names of about 4,000 people and entities were exposed, plus personal details of about 600 employees. The attacker demanded $1.2 million, which Choose refused to pay. A hacker using the alias "Noiem" claims data on more than 600,000 taxpayers and is offering it for sale on the dark web. Choose says the remaining records were anonymised, and AADE denies any breach of its own infrastructure. The scale of this leak is disputed.

Nothing reported shows that this incident is part of the GSIS intrusion.

## Wider context

To Vima says the GSIS attack follows attacks on the foreign and justice ministries, and that Prime Minister Mitsotakis chaired a meeting on protecting state systems the week before. Michalis Bletsas, head of the National Cybersecurity Authority, said cyberattacks against Greece are up 85% this year, with daily attempts on government systems. Greece has been hit before: in November 2022 an attack targeted about 800 services of gov.gr and Taxisnet. That earlier event is background only.

## What is not known

- How many accounts are compromised, and whether any were.
- Whether data was actually copied, and how much.
- The entry point.
- Whether the attackers still have access. The official said on 6 December that the attack was ongoing.
- Who is behind it. North Korea is an unproven lead.
- Whether AI agents were used.
- Whether the my1521 data is real, and whether Noiem holds 600,000 records.

## Why this matters for cybersecurity

1. Tax portals sit at the centre of citizens' digital lives, so an attack on them affects many people.

2. Stolen logins are enough. Where tax accounts are protected only by a username and password, a credential leak can give access without any technical flaw.

3. The supplier is part of the attack surface. The my1521 case shows that a company building a platform for a tax authority can be breached while the authority's own systems are not.

4. Early reporting is messy. Sources differ on why a platform went offline and on whether credentials were stolen.

5. Attribution is slow. A named state actor was floated within days and then disputed.

6. Pressure from many sides. Attacks on several ministries in a short period suggest sustained effort, though no source shows a single actor.

## Lessons for governments and agencies

1. Extend two-factor authentication to every citizen-facing service, and prefer methods that resist phishing.

2. Monitor for tools that copy data in bulk, and for logins from unusual places.

3. Set security requirements for suppliers who build or host platforms, and demand fast breach notice.

4. Fix old components such as Java where officials have flagged gaps.

5. Give the public one clear source of truth, and correct early statements quickly.

6. Avoid naming a state actor until technical evidence supports it.

## Lessons for citizens

1. Change your tax portal password, and do not reuse it elsewhere.

2. Turn on two-factor authentication where offered.

3. Be suspicious of emails, texts and calls about refunds, fines or account problems that ask for logins, as scammers use news like this.

4. Reach tax services by typing the address yourself, not by clicking a message.

5. Check your tax account for activity you do not recognise.

## Frequently asked questions

### Were Greek tax accounts hacked?

One report says credentials were stolen and users were told to change passwords. The government has not confirmed a leak of sensitive personal data, and the number of accounts is unknown.

### Was this North Korea?

Authorities examined leads, but no technical findings have been published and some officials dismissed it.

### Is the my1521 ransomware the same attack?

Nothing reported says so.

### Is it over?

On 6 December the GSIS official said the attack was still under way, as reported by TechQuire.

## Conclusion

Greece is dealing with two stories at once: an intrusion into its central government IT agency that is still ongoing, and a ransomware case at a platform builder with disputed claims. The key facts are still not settled: how far the intruders got, whether data left, and who is behind it.

## Sources

- TechQuire, 6 December 2026: https://tech-quire.com/articles/greece-taxisnet-cyberattack-gsis-credentials/
- To Vima, 4 December 2026: https://tovima.com/society/greek-authorities-probe-new-cyberattack-on-state-systems-taxpayer-data-breach
- ProtoThema English, 4 December 2026: https://en.protothema.gr/?p=952635

*Note: The sources disagree in places, as noted above. Check the credential, AI and Pothen Esches points against the Greek government's own notices.*
