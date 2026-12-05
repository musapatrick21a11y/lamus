---
title: "Boston Scientific: A Phone Call, Five Days of Cloud Access and a Second Attack That Shut Down Orders Worldwide"
seo_title: "Boston Scientific Vishing Breach and Global Outage"
slug: "boston-scientific-vishing-breach-and-august-outage"
category: "Cybersecurity Incidents"
subcategory: "Data Breaches"
region: "North America"
article_type: "Data Breach Investigation"
severity: "High"
author: "Research Team"
published: "2026-12-04"
featured: false
draft: false
description: "Boston Scientific disclosed a May vishing breach exposing about 177,000 people and an August attack that halted orders worldwide. Facts and unknowns."
tags:
  - Boston Scientific
  - Vishing
  - Medical devices
  - Healthcare
  - Cloud applications
---

## Summary

Boston Scientific is a US medical device maker based in Marlborough, Massachusetts. It has about 59,000 employees, operates in 127 countries and has annual net sales close to $20 billion. In 2026 it disclosed two separate cyber incidents. In May, attackers used voice phishing to reach cloud business applications and take personal and medical information on about 177,000 people. In August, a different attack on a network device caused a global outage that stopped order processing and shipping. The company says the two are unrelated. The first became public through breach notifications in late November 2026.

## Incident 1: The vishing breach (May 2026)

**Dates.** Per SecurityWeek, attackers accessed and downloaded data from 7 to 12 May 2026, and the company discovered the breach on 12 May. MDDI reports that Boston Scientific confirmed the data theft on 5 November and that notification letters began arriving in late November.

**Method.** A voice phishing attack, or vishing: a phone call in which the attacker poses as a trusted person, such as IT support, to get a worker to hand over login credentials. According to MDDI, at least one employee gave up credentials this way. The systems reached were cloud-based IT business applications. Which applications were involved has not been disclosed.

**Scale.** SecurityWeek reports 177,789 people nationwide, and notes that some reports cite 117,789. The difference is not explained, so this article uses "about 177,000" with that caution. A filing with the Texas Attorney General lists 12,269 Texas residents. One roundup described 117,789 as the Texas figure alone, which does not match the filing as described by SecurityWeek, so it appears to be an error.

**Data exposed.** It varies by person. For everyone it may include names, addresses, contact details and dates of birth, plus medical device information. For a smaller group it includes Social Security numbers, government ID numbers (including passports), health insurance and medical information and financial account details.

**What was not involved.** The company says the data did not come from its remote monitoring systems, including LATITUDE, from connected medical devices, from clinical case management or workflow applications, or from patient medical record systems. It says operations, patient and provider services and device functionality were not affected, and that it knows of no fraud or misuse.

**Company response.** Free credit monitoring and identity theft protection may be offered, depending on the data involved. According to MDDI, the company is improving security monitoring, tightening access controls and adding anti-vishing training for employees.

## Incident 2: The August network outage

BleepingComputer reported that Boston Scientific detected a cyberattack on 25 August 2026 and announced it on 26 August. The attack caused a network outage that affected access to some operating systems and business applications. It disrupted the company's ability to process and ship customer orders worldwide and was expected to continue for some time. The company activated incident response and hired outside experts.

At the time, the company's SEC filing did not disclose the type of attack, the attacker, the initial access method or whether data was taken. BleepingComputer found no ransomware or extortion group claiming it. Later reporting by SecurityWeek and MDDI says the intrusion began with unauthorised access to an external-facing network device, spread into parts of the on-premises IT environment, and did not result in a data breach. Boston Scientific says the incidents are not related.

MDDI's headline calls the vishing breach the "second" incident, though by date it came first. This article uses dates: May first, August second.

## What is not known

- How the vishing call was carried out, and which employee roles were targeted.
- Which cloud applications were accessed.
- Who the attackers are. No group has been named in the sources reviewed.
- Why the affected-person totals differ (177,789 and 117,789).
- Whether the stolen data has been published or sold.
- Whether the two incidents are connected in any way. The company says no, and no evidence either way has been found.
- Why the company confirmed the May theft only in November.

## Why this matters for cybersecurity

1. People are the entry point. A phone call, not a software flaw, opened the door to cloud applications.

2. Medical data carries long-term risk. A Social Security number, a passport number and device or treatment details can be misused for years, and device information is personal in an unusual way.

3. Cloud business applications hold a lot. IT, HR and business systems may contain sensitive data even when patient systems are separate.

4. Separation worked. The company says patient care, device monitoring and medical record systems were not involved, which shows the value of keeping them apart from business IT.

5. Different attacks hit the same company. In one year it faced a social engineering theft and a technical intrusion through an exposed device.

6. Disclosure delays are normal but costly. The theft was discovered on 12 May and confirmed on 5 November, with letters to individuals later still.

## Lessons for companies

1. Train staff, especially help desk and IT, to verify callers through a known channel before sharing or resetting credentials.

2. Use phishing-resistant multi-factor authentication such as hardware keys so that a stolen password or code is not enough.

3. Restrict and monitor access to cloud applications, and alert on bulk downloads.

4. Keep patient, device and clinical systems separate from general business systems.

5. Secure and monitor external-facing network devices, which were the entry point in the August incident.

6. Work out quickly which records were touched, so that notices can go out sooner.

## Lessons for affected people

1. Read your notification letter and take any credit monitoring offered.

2. Consider a credit freeze and fraud alert if your Social Security or financial details were involved.

3. Check health insurance statements for services you did not receive.

4. Be wary of calls, emails or messages that mention your device or treatment, and verify them through a number you already trust.

5. Do not give identity numbers or codes to anyone who contacts you first.

## Frequently asked questions

### Were medical devices hacked?

The company says connected medical devices and remote monitoring systems, including LATITUDE, were not part of the data breach.

### How many people were affected?

About 177,000, though some reports say 117,789. Texas lists 12,269 residents.

### Were the May and August attacks the same?

Boston Scientific says they are unrelated.

### Was it ransomware?

For the August outage, no group had claimed it and ransomware was not confirmed in the sources reviewed. The May breach was a data theft by phone-based social engineering.

## Conclusion

Boston Scientific's year shows two ways in: a convincing phone call and an exposed network device. The company says patient care and device functions were protected, and the evidence it has given supports that for the May breach. The open questions are who made the call and why disclosure took half a year.

## Sources

- SecurityWeek, Boston Scientific data breach exposes 177,000 people: https://securityweek.com/boston-scientific-data-breach-exposes-177000-people
- MDDI, Boston Scientific discloses second cyberattack: https://www.mddionline.com/digital-health/boston-scientific-discloses-second-cybartattack-compromising-178-000-people
- BleepingComputer, Boston Scientific says cyberattack disrupted operations globally (August 2026): https://bleepingcomputer.com/news/security/boston-scientific-says-cyberattack-disrupted-operations-globally
- BleepingComputer, new Boston Scientific data breach: https://bleepingcomputer.com/news/security/new-boston-scientific-data-breach-exposes-personal-medical-info
- ClaimDepot: https://www.claimdepot.com/data-breach/boston-scientific-2026-11

*Note: The affected-person total differs between reports, so check the Texas Attorney General portal for the filing.*
