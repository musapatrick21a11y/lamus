---
title: "The University of Pennsylvania: Three Breaches in One Year, and a Mass Email Sent From the University's Own Systems"
seo_title: "University of Pennsylvania: Three Breaches in a Year"
slug: "university-of-pennsylvania-three-breaches-one-year"
category: "Cybersecurity Incidents"
subcategory: "Data Breaches"
region: "North America"
article_type: "Data Breach Investigation"
severity: "High"
author: "Research Team"
published: "2026-12-05"
featured: false
draft: false
description: "Penn was hit by impersonation, an Oracle zero-day and a Canvas supplier compromise between August 2025 and May 2026. Claims and confirmed facts separated."
tags:
  - University of Pennsylvania
  - ShinyHunters
  - Clop
  - Oracle E-Business Suite
  - Canvas
---

## Summary

The University of Pennsylvania (Penn) is an Ivy League university with one of the largest donor and alumni databases in US higher education. Between August 2025 and May 2026, public reports describe three separate security incidents involving Penn. They had different causes: an impersonation of an employee, a zero-day flaw in a vendor product, and a compromise at a learning platform provider. Two are linked to the extortion group ShinyHunters, and one to the Clop campaign against Oracle customers. This article covers each in turn and keeps what is confirmed apart from what the attackers claim.

## Incident 1: The social engineering breach (30 October 2025)

Penn says it discovered on 31 October 2025 that a select group of its development and alumni information systems had been compromised. It attributed the access to "a sophisticated identity impersonation commonly known as social engineering." BleepingComputer reported that the attackers used an employee's PennKey single sign-on account and that the breach began on 30 October.

According to BleepingComputer, the attacker reached a Salesforce instance, a Qlik analytics platform, a SAP business intelligence system and SharePoint files. The hacker also used a Salesforce Marketing Cloud account, which was used to send mass emails even after the original access was revoked.

Penn's announcement: before access was stopped, an offensive, fraudulent email went out to the university community from official Penn addresses. The hacker claimed it reached about 700,000 recipients. Penn locked down the systems, told the FBI and brought in CrowdStrike.

What the attacker claimed: 1.71 GB of internal documents from SharePoint and Box, and a donor marketing database of about 1.2 million records. A sample showed 158 fields, including names, birth dates, gender, addresses, phone numbers, email addresses, gift histories, wealth ratings, lifetime commitment amounts, employer and job title. The 1.2 million figure is the attacker's claim. Penn did not confirm it in the sources reviewed.

The politics of the email: the fraudulent email and a forum post attacked Penn's alleged diversity practices and admissions policies. The hacker told BleepingComputer that the attack was not politically motivated and that the real target was the "vast, wonderfully wealthy donor database." TechCrunch noted that ShinyHunters is not known to have political motives and that the group did not explain the language when asked.

## Incident 2: The Oracle E-Business Suite breach (August 2025)

This is a separate matter. According to BleepingComputer's report of 2 December 2025, attackers stole files from Penn's Oracle E-Business Suite (EBS) servers in August 2025. They exploited a zero-day flaw, CVE-2025-61882, in the Oracle financial application. The campaign appears to be the work of the Clop ransomware gang, which has been exploiting that flaw since early August 2025. Penn has not attributed the breach to Clop, and Clop had not listed Penn on its leak site when that report was written.

Penn determined on 11 November 2025 that individuals' personal information was in the stolen files. A filing with Maine's Attorney General listed 1,488 people, though BleepingComputer said the true number is likely much larger. The specific data types are redacted in the notification letters. Penn said it was one of nearly 100 organisations affected by the Oracle EBS incident, that it had applied Oracle's patches, that no systems outside Oracle EBS were affected, and that it had found no evidence the data was disclosed or misused.

Harvard was also named as an Oracle EBS victim in the same campaign.

## Incident 3: Data leaked in the extortion (February 2026)

On 4 February 2026, TechCrunch reported that ShinyHunters had claimed responsibility for the hacks of Penn and Harvard and had published the stolen data on its leak site, saying the universities refused to pay a ransom. The group claimed more than 1 million records from each university. TechCrunch checked part of the data with alumni and public records, including matching student ID numbers. The group said both attacks were part of phishing campaigns targeting Okta and other single sign-on providers. No ransom amount was given.

Penn's spokesperson, Ron Ozio, said the university was "analyzing the data and will notify any individuals if required by applicable privacy regulations."

## Incident 4: The Canvas compromise (May 2026)

UpGuard reports a further incident. Penn discovered it and reported it publicly on 7 May 2026, and the page states it may have begun with the Instructure breach on 3 May. Instructure is the provider of the Canvas learning management system. This was a supply chain compromise that gave unauthorised access to Penn's Canvas environment. The data involved names, email addresses, Penn ID numbers and course enrolment records of students and staff.

ShinyHunters claimed about 306,000 affiliates and set a deadline of 12 May 2026 for Penn to respond. UpGuard attributes the 306,000 figure to ShinyHunters' claims, not to a confirmed count. UpGuard rates the severity medium and describes the investigation as ongoing.

Incidents 1 and 3 are the same breach and its extortion follow-up, so the three distinct breaches are the October 2025 impersonation, the August 2025 Oracle theft and the May 2026 Canvas compromise. The Canvas details rest on UpGuard's summary of Penn's notice.

## Why this data is valuable

Donor databases are attractive for two reasons. First, wealth ratings and gift histories tell criminals exactly who is rich, which supports targeted fraud and impersonation. Second, universities hold large numbers of contacts who are used to receiving requests for money, so fake fundraising emails and calls look believable. Student and staff IDs and course data from a learning platform support phishing aimed at campus communities.

## What is not known

- Whether Penn paid or negotiated with either group.
- The confirmed number of people affected in the donor breach and the Canvas incident.
- Whether the August Oracle theft and the October donor breach are connected in any way. No source reviewed says so.
- What data the redacted Oracle notification letters list.
- Whether any of the leaked data has been used for fraud.

## Why this matters for cybersecurity

1. Single sign-on accounts are a prime target. One impersonated employee reached several systems, so access to one login can open many doors.

2. Marketing tools can be abused. An attacker with a marketing platform account can send mail that appears to come from the institution, which is far more convincing than a spoofed address.

3. Vendors widen your attack surface. An Oracle zero-day and a Canvas provider breach affected Penn through no direct failing of its own network.

4. Revoking access is not always the end. The reported continued use of the marketing account after access was revoked shows why every connected account and token must be reviewed.

5. Extortion has moved to publication. When a victim declines to pay, the data is posted, as this case shows.

## Lessons for organisations

1. Train help desk and staff to resist impersonation, and require strong verification before resetting accounts or approving access.

2. Use phishing-resistant multi-factor authentication for single sign-on.

3. Limit who can send mass email from marketing platforms and watch for unusual sending.

4. When revoking access, revoke sessions, API tokens and connected app credentials too.

5. Patch internet-facing business applications fast and track vendor advisories.

6. Keep an inventory of third-party providers and plan for their breaches.

7. Minimise stored sensitive fields such as wealth ratings and birth dates.

## Lessons for alumni, donors and students

1. Treat unexpected calls, emails and texts about donations or accounts with suspicion, even if they appear to come from the university.

2. Do not click links or give details; use a known number to check.

3. Watch for notification letters and take any credit monitoring offered.

4. Consider a credit freeze if financial identifiers were involved.

## Frequently asked questions

### Was Penn hacked more than once?

Public reports describe several separate incidents between August 2025 and May 2026, with different methods and, in some cases, different groups.

### Who is ShinyHunters?

An extortion group that steals data and threatens to publish it. It claimed the donor breach and the Canvas incident.

### Was Penn's Oracle breach done by ShinyHunters?

No. Reports link that one to the Clop campaign, though Penn has not named a group.

### How many people were affected?

Claims range from about 1.2 million donor records to about 306,000 Canvas affiliates. Penn's filing for the Oracle breach listed 1,488 people, though the real number may be larger.

### Was the offensive email real?

Yes. Penn confirmed a fraudulent, offensive email was sent. The attacker's explanation of the motive is a claim.

## Conclusion

Penn's year shows how an institution can be hit through its own people, its software vendors and its education platform provider in different ways. The most dramatic moment, a fake email in Penn's name, was only the visible part of a theft of a donor database. The open questions are the confirmed scale and what happened behind the scenes with the extortion.

## Sources

- BleepingComputer, Penn confirms data stolen in cyberattack (November 2025): https://www.bleepingcomputer.com/news/security/university-of-pennsylvania-confirms-data-stolen-in-cyberattack/amp/
- BleepingComputer, Penn confirms data theft after Oracle EBS hack (December 2025): https://www.bleepingcomputer.com/news/security/university-of-pennsylvania-confirms-data-theft-after-oracle-ebs-hack/
- TechCrunch, hackers publish data from Harvard and Penn (February 2026): https://techcrunch.com/2026/02/04/hackers-publish-personal-information-stolen-during-harvard-upenn-data-breaches
- UpGuard, Penn data breach (May 2026): https://www.upguard.com/news/penn-data-breach-2026-05-11
- Daily Pennsylvanian coverage: https://www.thedp.com/article/2026/05/penn-cybercrime-shiny-hunters-canvas-hack-students
- Have I Been Pwned entry: https://haveibeenpwned.com/breach/UniversityOfPennsylvania

*Note: Verify details against Penn's own notices.*
