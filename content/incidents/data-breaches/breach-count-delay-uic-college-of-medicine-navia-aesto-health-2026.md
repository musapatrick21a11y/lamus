---
title: "The Long Tail of a Breach: Three Incidents Where the Full Picture Took Weeks or Months"
seo_title: "How Long Until You Know? UIC, Navia and Aesto Health"
slug: "breach-count-delay-uic-college-of-medicine-navia-aesto-health-2026"
category: "Cybersecurity Incidents"
subcategory: "Data Breaches"
region: "North America"
article_type: "Data Breach Investigation"
severity: "High"
author: "Research Team"
published: "2026-12-09"
featured: false
draft: false
description: "UIC College of Medicine has a 344 GB claim, Navia took months to count 2.7M people and Aesto Health reached 9.5M. Why breach counts take so long."
tags:
  - UIC College of Medicine
  - Navia Benefit Solutions
  - Aesto Health
  - Breach notification
  - Healthcare
---

*The UIC incident is from October 2026 and still has open questions. The Navia and Aesto Health incidents began in December 2025 and their notices came later. The SecurityWeek pages for those two carry no publication date, so the dates below are the ones inside the articles.*

## Introduction

When a breach is announced, the first numbers are usually small or missing. These three incidents show how long the real picture can take. At UIC, the only number so far is a claim by the attackers. Navia Benefit Solutions found its intrusion in January 2026 and the total of 2,697,540 people came later in a state filing. Aesto Health discovered unauthorized activity on 18 December 2025 and confirmed 9,540,683 affected individuals on 26 May 2026, five months later.

## Incident 1: University of Illinois Chicago College of Medicine

### What happened

The Record reported on 5 October 2026 that UIC recently discovered a ransomware attack that limited access to some College of Medicine systems. Attackers stole some information from the college's servers. The university is investigating whether "any personal, research or academic information was compromised."

### What the university said

- All affected systems have been restored. Some had been temporarily unavailable.
- The main university network was not affected, and patient care at UI Health was not affected.
- The incident was reported to law enforcement.
- UIC says it will notify anyone whose information was stolen.
- Context: UIC has more than 35,000 students across 16 colleges, and the College of Medicine has about 1,300 students.

### What the attackers claim

A group called Booba claimed the attack about a week before The Record's article and says it stole 344 GB. That is the group's claim and the articles do not confirm it. Per The Record:

- The group emerged at the end of July 2026 and has claimed 49 attacks.
- SentinelOne's Brett Williams said it appears to be a rebrand of Frag ransomware, based on its leak site style and negotiation process. That is one researcher's assessment.
- Encrypted files get a .booba extension, with Windows and Linux variants.
- It has also targeted companies and small county governments, including Merrimack County, New Hampshire.

The Paubox follow-up (22 October 2026) adds that the attack date is not stated, no deadline was mentioned, and that volume alone says little about content. It raises, as a question and not a finding, whether research systems and clinical access are truly separate or share credentials. It also cites the Microsoft Digital Defense Report 2026: research and academia was the most targeted sector within state, local government and education, at 38% of observed attacks from November 2025 to April 2026.

### Unknowns

Which data was actually taken, whether any protected health information was involved, whether 344 GB is accurate, how the attackers got in, when the attack was discovered, whether anyone negotiated or paid, and how many people are affected. No notification or filing has been found in the sources reviewed.

## Incident 2: Navia Benefit Solutions

### What happened

SecurityWeek reports that Navia, a third-party benefits administrator based in Renton, Washington, had hackers in its systems between 22 December 2025 and 15 January 2026. The company discovered the incident on 23 January 2026.

### Scale

2,697,540 people, per a filing with the Maine Attorney General's Office, which the article rounds to "nearly 2.7 million."

### Data

Names, dates of birth, Social Security numbers, phone numbers, email addresses and health plan information. The article says the data was likely exfiltrated.

### Company response, per the article

- It confirmed its systems were secure and reviewed the affected data for sensitive information.
- It notified people by letter at their home address where available.
- It is offering 12 months of free identity theft and credit monitoring.

### Unknowns

Who the attackers were, how they got in, whether the data was confirmed stolen or only likely taken, whether a ransom was demanded or any data leaked, how many people had no address on file and may not have been reached, and the exact date of the Maine filing. The article does not give its own publication date, though its content shows it appeared after the intrusion and the January discovery.

### Why it matters

Navia is a third party. The people affected are the clients' employees and their families, who may never have heard of it.

## Incident 3: Aesto Health

### What happened

SecurityWeek reports that Aesto Health discovered unauthorized activity on 18 December 2025. The investigation found data was taken between 2 and 18 December 2025. Hackers accessed portions of the company's AWS infrastructure. The count was confirmed on 26 May 2026.

### Scale

9,540,683 individuals, per the notice filed with HHS. At least two dozen healthcare provider clients across several states were affected, and some chose to notify patients directly.

### Data

Names, Social Security numbers, driver's license and other ID numbers, dates of birth, financial account numbers, medical and health insurance information, and taxpayer identification numbers.

### Company statement

Aesto said it "immediately contained the incident and commenced a thorough investigation" and hired outside experts to work out what personal information was involved.

### Unknowns

The attacker, any ransom or extortion demand, how they got in, which AWS systems were involved, which provider clients and states were affected, whether the data has been leaked, sold or misused, and whether notification is complete. The article does not state its own date. It says HHS added the company to its breach portal "on Monday" and references a June 2026 notice.

## What the Three Share

1. The first public numbers were not the real ones, or did not exist. UIC has only the attackers' 344 GB figure. Navia's and Aesto's totals came from regulatory filings.
2. Time. For Aesto, about five months passed between detection and a confirmed count. For Navia, the intrusion ran about three weeks before detection.
3. Third parties multiply the damage. Navia and Aesto both held data for others, so the people affected were mostly clients' customers or patients. Aesto's total is large because one company served two dozen providers.
4. Operations recovered much faster than the picture of the data. UIC's systems were restored while the question of what was taken stayed open.

## Practical Takeaways

- If you get a notice from a company you have never heard of, check whether your employer, insurer or healthcare provider uses it. These firms are often the processors behind them.
- Use the free credit monitoring offered, and consider a credit freeze if Social Security numbers were involved, as with Navia and Aesto.
- Treat a ransomware group's data volume as a claim until the organization's investigation confirms it.
- Organizations: ask vendors how fast they can tell you which of your records were touched.

FAQ

### How many people did the Navia breach affect?

2,697,540 according to a Maine Attorney General filing cited by SecurityWeek.

### How many people did Aesto Health's breach affect?

9,540,683 according to the notice filed with HHS.

### Did the UIC attackers actually steal 344 GB?

That is the group's claim. UIC has said only that some information was stolen and that it is investigating.

### Who attacked Navia and Aesto?

Neither article names an attacker.

## Sources

- The Record, 5 Oct 2026, UIC College of Medicine: https://therecord.media/ransomware-university-illinois-chicago
- Paubox, 22 Oct 2026, UIC and Booba: https://www.paubox.com/blog/ransomware-group-claims-344-gigabytes-from-medical-school
- SecurityWeek, Navia: https://www.securityweek.com/navia-data-breach-impacts-2-7-million/amp/
- SecurityWeek, Aesto Health: https://www.securityweek.com/9-5-million-impacted-by-aesto-health-data-breach/amp/

*Note: The Navia and Aesto counts rest on SecurityWeek's reporting of state and federal filings. These two incidents are older than most items on this site and are included for the theme of delayed counts.*
