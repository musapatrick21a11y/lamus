---
title: "Texas Commission on Environmental Quality: A State Environmental Regulator Goes Dark and the Air Data Stops Flowing"
seo_title: "TCEQ Cyber Incident Halts Texas Air Quality Data"
slug: "tceq-cyber-incident-air-quality-data-outage"
category: "Cybersecurity Incidents"
subcategory: "Critical Infrastructure Attacks"
region: "North America"
article_type: "Cyberattack Investigation"
severity: "Medium"
author: "Research Team"
published: "2026-12-04"
featured: false
draft: false
description: "A cyber incident in early December 2026 took down the Texas environmental regulator's website, phones and network, and stopped air data reaching the public."
tags:
  - TCEQ
  - Texas
  - Environmental regulator
  - Air quality
  - Government
---

## Summary

The Texas Commission on Environmental Quality (TCEQ) is the state agency that issues environmental permits, monitors air and water quality, and investigates pollution in the second most populous US state. In early December 2026, a technology disruption that the agency treated as a cyber incident took down its website, its phones and much of its internal network. This is a developing story. It is also unusual because the damage is not mainly stolen data. It is lost visibility: for days, the public has not been able to see much of the state's air quality information.

A note on sources: the details below come from a secondary news summary on Finexus, current as of 4 December 2026, rather than a TCEQ statement or a major Texas newspaper report. Treat every detail as provisional until it is confirmed against TCEQ, the Texas Governor's office or a primary news report.

## What happened

According to that summary, the disruption began on the morning of 2 December 2026. The agency's website went down. Phones stopped working at the Austin headquarters and at 16 regional offices. Staff were told to disconnect from Wi-Fi and Ethernet, and access to the agency's VPN was reported as compromised. Many employees have been working in person since.

Telling staff to unplug from networks is a standard containment step. It is what an organisation does when it fears an intruder is active and wants to stop it spreading. That fits a cyber incident, but it does not by itself show what kind of incident it is.

## Impact on air quality data

The most visible effect is on environmental monitoring. Environmental data from TCEQ stations has not been reaching the federal AirNow platform. The Airnow.gov map showed dozens of Texas stations as "No Data". A TCEQ spokesperson, Victoria Cann, said the stations still collect data locally, so the readings are not being lost. They are just not being published.

This matters for two reasons. Residents near refineries, chemical plants and other industrial sites rely on public air data to decide whether to keep children indoors, and communities and researchers use the data to track pollution episodes. Second, a gap in the public feed means that if there is a pollution event during the outage, the public gets no real-time picture of it.

## Impact on permits and public participation

The new online licence application system is down, although licence renewals are still being processed. The agency extended public comment deadlines that ended between 30 November and 6 December by seven days, so people are not shut out of permit decisions.

The Texas Attorney General also issued a catastrophe notice that suspends Public Information Act deadlines through 9 December. Under Texas law, agencies can use these notices when a disaster prevents them from answering public records requests on time. In practice, this means journalists and residents asking for TCEQ records will wait longer.

An earlier TCEQ catastrophe notice, issued after a winter storm in January and February 2026, is unrelated to this incident and should not be confused with it.

## TCEQ's response

A spokesperson, Ryan Vise, said core work, including investigations and permit reviews, is continuing. The agency says it is coordinating with the Texas Department of Information Resources, the Governor's office and Texas Cyber Command. Texas Cyber Command was created in 2025 as the state's central cyber security body, so this appears to be one of its first major public tests.

## What is not known

- Whether this is ransomware. It has not been confirmed.
- How the attacker got in, or whether there was an attacker at all, since the agency has not said.
- Who is responsible, and whether any group has claimed it.
- Whether data was stolen. The summary does not say, and TCEQ holds permit files, company filings and personal details of staff and applicants.
- When systems will be restored. No timeline has been given.

## The context, and why it should not be over-read

Two other events have been reported nearby. The State Bar of Texas disclosed a breach affecting 3,400 individuals on 23 November, and TCEQ resumed its data centre permit review process on 16 November. The summary does not link either to the TCEQ outage, and there is no evidence that they are connected. They are context only, and the data centre point especially should not be read as a motive.

## Why this matters for cybersecurity

1. Government regulators are targets. Their systems hold sensitive filings and, when they go down, services to the public stop.

2. Availability is a security property. Even without any stolen data, losing public monitoring feeds has real consequences for public health.

3. Containment has a cost. Disconnecting a whole agency from networks is sensible, but it also forces staff back to paper and in-person work and breaks public services.

4. State agencies share risk. Texas has a history of coordinated attacks on local governments, such as the 2019 ransomware attacks on more than 20 Texas entities, and a central cyber body is meant to coordinate responses to events like this.

5. Transparency matters most when facts are thin. The public needs to know what is affected and what is not, even when the cause is still unknown.

## Lessons for organisations

1. Keep a tested way to publish critical public data if the main network is down, such as a separate publishing path.

2. Have offline communications ready for phones and websites, including a simple status page hosted away from your own network.

3. Secure remote access. Reports that VPN access was compromised point to the importance of multi-factor authentication and monitoring for remote entry points.

4. Rehearse containment so that staff know how to work when they are told to unplug.

5. Say clearly what is and is not affected, early and in plain language.

## Lessons for the public

1. Check another source of air quality information if official feeds are down. Local monitors and other agencies' data may still be available.

2. Expect delays in permit comments and public records, and note the extended deadlines.

3. Be careful with unofficial messages claiming to be from TCEQ. Outages are often used to send fake notices.

## Frequently asked questions

### Is this ransomware?

Not confirmed. As of 4 December 2026, no ransomware claim or confirmation had been reported in the source reviewed.

### Is the air data being lost?

According to the TCEQ spokesperson, stations still collect data locally, so it is not lost, but it is not reaching public platforms like AirNow.

### Was personal data stolen?

Not reported either way.

### When will things be back?

No timeline has been given.

## Conclusion

The TCEQ outage shows a quieter side of cyber incidents. There may be no stolen data and no ransom note in sight, only an agency that cannot show the public what the air looks like. What is still missing is the cause, the scope and the timeline. A fuller picture will depend on TCEQ or the state publishing its own account.

## Sources

- Finexus event summary (secondary, as of 4 December 2026): https://api.finexus.net/api/news/events/3628fcaa-ebcc-4a08-b230-b461c5ff835d/html
- Texas Cyber Command, about the agency: https://www.txcc.texas.gov/about
- Texas DIR, 2019 coordinated ransomware attack on Texas government entities: https://dir.texas.gov/news/ransomware-attack-hits-texas-government-entities

*Note: This is a developing story. Verify details against TCEQ or primary news reports.*
