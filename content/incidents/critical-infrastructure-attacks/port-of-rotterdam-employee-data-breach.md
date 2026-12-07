---
title: "Port of Rotterdam: Employee Data Stolen at Europe's Largest Seaport, With Shipping Untouched and Most Questions Open"
seo_title: "Port of Rotterdam Employee Data Breach"
slug: "port-of-rotterdam-employee-data-breach"
category: "Cybersecurity Incidents"
subcategory: "Critical Infrastructure Attacks"
region: "Europe"
article_type: "Data Breach Investigation"
severity: "Medium"
author: "Research Team"
published: "2026-12-07"
featured: false
draft: false
description: "Attackers stole employee contact details from the Port of Rotterdam Authority. The port says shipping was unaffected. What is known and unknown."
tags:
  - Port of Rotterdam
  - Ports
  - Netherlands
  - Spear phishing
  - Critical infrastructure
---

## Summary

The Port of Rotterdam Authority manages Europe's largest seaport, which The Record describes as the world's largest outside Singapore and Shanghai. It handled 428 million tons of cargo in 2025 and has about 1,400 employees. It is owned by the Municipality of Rotterdam and the Dutch State, and its turnover is about €940 million, per BleepingComputer. On Monday 30 November 2026 it announced that attackers had accessed employees' personal information in a recent cyberattack. The stolen data is limited, and the port says shipping was not affected. The case is small in impact but useful, because ports are critical infrastructure and because even basic work contact details can be used against an organisation.

## What happened

According to the Port Authority's statement, as reported by BleepingComputer and The Record on 3 December, unauthorised parties gained access to employees' personal information. The statement said "measures were immediately taken to protect internal systems and inform employees." The authority is investigating with external specialists. CM Alliance's article gives the date of the statement as 30 November and reports that BleepingComputer, SC Media and Port Technology International covered it from 3 December.

## What data was taken

Names, job titles, business telephone numbers and business email addresses. The reports mention no passwords, bank details or identity numbers. Per The Record, the port said it "believes" those details were stolen, which is cautious wording and suggests the investigation is not finished.

## What the port says was not affected

Shipping traffic: the port says the incident "has no impact on the handling of shipping traffic". Customers and suppliers: it says attackers did not access customer data and there are no indications that other parties in the port area or third-party data were accessed.

## Why work contact details matter

The data looks harmless, but a list of names, job titles and business emails and phone numbers of staff at a major port is useful to attackers. It supports spear phishing (targeted emails that mention a person's role), business email compromise (fake instructions from a supposed manager or supplier) and vishing (phone calls in which the caller poses as a colleague). CM Alliance notes that these are the risks, but also that no follow-on campaign tied to this incident has been established. Port staff deal with shipping lines, customs, terminal operators and suppliers, so a convincing fake request to one of them could carry real financial or operational weight.

## What is not known

- When the attackers got in and when the port detected them.
- How they got in.
- Who is responsible. No group has claimed it, and no ransom demand has been reported.
- How many employees are affected. The authority had about 1,440 employees at the end of 2025, but that is the size of the organisation, not the size of the breach.
- Which system held the records and whether data was copied or only viewed.
- Whether the Dutch data protection authority was notified.
- Whether the incident is connected to any other event. Nothing reported says so.

## History, and a caution about it

In June 2023 a distributed denial-of-service (DDoS) attack took the port's website offline. NoName057(16), a pro-Russian hacktivist group, claimed it. Both BleepingComputer and CM Alliance state explicitly that no source links that group to this breach, so the 2023 event is background only. BleepingComputer also says there were no other major publicly disclosed breaches of the port.

## Other ports

The Record links the case to a recent cyberattack on Brazil's Santos Port Authority, which forced manual operations for days, and to earlier attacks on North Carolina Ports, Spain's Port of Vigo and the Port of Seattle, which refused a ransom demand in 2024. CM Alliance adds DP World Australia (2023, employee data taken), Port of Seattle (2024 ransomware, about 90,000 people reportedly affected) and Nagoya (2023 ransomware, about two days of disruption). These are separate incidents, and none is shown to be related to Rotterdam.

## Why this matters for cybersecurity

1. Ports are critical infrastructure. They connect shipping, rail, road and pipelines, and disruption there is felt across supply chains.

2. Operational and business networks can be separate. The port says shipping handling was unaffected, which fits a breach of corporate systems and not operational technology. That separation is worth protecting.

3. Staff directories are a weapon. Names, roles and contact details help attackers impersonate and target people.

4. Short statements leave big gaps. The port has said what was taken and what was not, but not how or when, and that limits what others can learn.

5. Ports have been hit repeatedly. Many attacks on ports go after business systems for data or ransom.

## Lessons for ports and critical infrastructure

1. Keep operational systems separate from corporate IT, and test the separation.

2. Treat staff contact data as sensitive, and limit who can export directories.

3. Train staff, especially in finance, customs and operations, to verify unusual requests by calling a known number.

4. Use phishing-resistant multi-factor authentication.

5. Monitor for bulk access to HR and directory systems.

6. Prepare to work manually if systems go down. Santos did so for days.

7. Share what you can quickly with partners so that they can watch for impersonation.

## Lessons for people who deal with the port

1. Treat any unexpected email or call that claims to be from a port employee with care, especially about payments, changes of bank details or document links.

2. Confirm unusual requests through a number you already trust.

3. Report suspicious messages to the port or your own security team.

## Frequently asked questions

### Was shipping disrupted?

The port says no.

### Was customer data taken?

The port says it has no indication that customer or supplier data was accessed.

### Was it ransomware?

Nothing reported says so. No claim or ransom demand has been reported.

### Who did it?

Unknown. No group has claimed it.

### How many employees are affected?

Not disclosed.

## Conclusion

The Rotterdam breach is limited, on the evidence so far, but it is a reminder that attackers value people data as well as cargo systems. The port has acted quickly to contain it. The open questions are how the attackers got in and who they are.

## Sources

- BleepingComputer, Port of Rotterdam Authority investigates data breach (3 December 2026): https://www.bleepingcomputer.com/news/security/port-of-rotterdam-authority-investigates-data-breach-exposing-employee-info/amp/
- The Record, Rotterdam port cyberattack data: https://therecord.media/rotterdam-port-cyberattack-data
- CM Alliance, Port of Rotterdam data breach: https://www.cm-alliance.com/cybersecurity-blog/port-of-rotterdam-data-breach
- SC Media brief: https://www.scworld.com/brief/port-of-rotterdam-authority-investigates-data-breach

*Note: This is a developing story, and the details come from the port's brief statement as reported by others.*
