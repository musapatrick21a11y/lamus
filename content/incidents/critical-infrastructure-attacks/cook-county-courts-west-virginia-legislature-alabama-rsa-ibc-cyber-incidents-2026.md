---
title: "When the Institutions That Run the Public Record Go Offline: Four Incidents From Two Weeks in Late November 2026"
seo_title: "Cook County Courts, WV Legislature, Alabama RSA, IBC"
slug: "cook-county-courts-west-virginia-legislature-alabama-rsa-ibc-cyber-incidents-2026"
category: "Cybersecurity Incidents"
subcategory: "Critical Infrastructure Attacks"
region: "North America"
article_type: "Cyberattack Investigation"
severity: "High"
author: "Research Team"
published: "2026-12-09"
featured: false
draft: false
description: "Cook County's courts, the West Virginia Legislature, Alabama's pension system and International Bancshares were hit in two weeks. What each confirmed."
tags:
  - Cook County
  - West Virginia Legislature
  - Retirement Systems of Alabama
  - International Bancshares
  - Public sector
---

*Developing story. The details below are as reported by the sources listed at the end, as of 9 to 10 December 2026.*

## Introduction

Between 19 November and 2 December 2026, four organizations that people rely on to keep records, pass laws, pay pensions and hold deposits reported cyber incidents. They were a county court system in Illinois, a state legislature in West Virginia, a state pension system in Alabama, and a Texas bank holding company.

The attacks differ a lot. One shut down court filing for more than a week. One was described only as an "attempted" attack that was contained within a day. One was a social-engineering theft of customer data followed by an extortion demand. One is still unattributed. What they have in common is that the first thing the public lost was access: to a website, a portal or an account. The question of whether anyone's data was taken came later, and in some cases it has still not been answered.

## Incident 1: Cook County Circuit Court (Illinois)

### What happened

A cyber incident on Thanksgiving, 26 November 2026, took down the Circuit Court of Cook County's online systems. These included the CCC Portal and the Odyssey (Enterprise Justice) case management platform, which is made by Tyler Technologies. The court moved to paper-based operation and hearings continued.

### Timeline as reported

- 26 Nov: incident on Thanksgiving. The county's Bureau of Technology GIS server was also hit in a separate Thanksgiving attack, according to WTTW.
- 30 Nov: the Sun-Times reported that the FBI's Chicago field office was aware of the incident.
- 4 Dec: Odyssey was scheduled to return on Saturday 5 December at 8 a.m., after about eight days down. E-filing and the online public records portal were still unavailable, with no restoration timeline given.

### What officials said

- Clerk of the Circuit Court Mariyana Spyropoulos told WTTW the FBI determined it was a "ransomware issue".
- The Sun-Times, in its 4 December article, said the clerk's office describes it as a "cybersecurity incident". That article did not name ransomware or an attacker.
- The clerk said there was no indication that personal information had been compromised.
- She called for a county-wide forensic audit.

### Discrepancies and unknowns

- "Ransomware" is the clerk's description to WTTW. The Sun-Times wording is more cautious. Treat the ransomware label as the official's characterization, not a published forensic finding.
- Whether the court incident and the separate GIS server attack are linked has not been determined.
- No attacker or group has been named in the sources reviewed, and no ransom demand has been described.
- "No indication" that personal data was compromised is not the same as a completed investigation.

### Context reported

- DuPage County's court system was offline for more than a month last spring.
- The Odyssey rollout reportedly cost about $250 million against a $75 million estimate (Chicago Tribune and Injustice Watch, as relayed by the Sun-Times).
- The University of Illinois Chicago College of Medicine suffered a ransomware attack in early October 2026 (The Record).

### Why it matters

A court that cannot e-file or publish records still functions, but it slows down everything around it. Lawyers, litigants and journalists lose access to the public record, and deadlines still run.

## Incident 2: West Virginia Legislature

### What happened

The Record reported on 20 November 2026 that an attack began on Thursday 19 November and was still ongoing on Friday. It took down the Legislature's website and "certain Legislature IT systems". The incident appeared to be limited to the Legislature.

### What officials said

- Deputy chief of staff Ann Ali did not respond to The Record's question on whether it was ransomware.
- No group had claimed the attack at the time of reporting.

### Recovery

News From The States reported on 30 November that the website had been down for about 11 days and was expected back on 1 December. Interim committee meetings were set for 7-8 December. In the meantime the Legislature relied on physical bulletin boards and social media to publish schedules.

### Context reported

- The Legislature has 134 members serving about 1.7 million residents.
- Comparitech counted 132 ransomware attacks on US government bodies in Q3, up 91% (as cited by The Record).
- The Record also mentioned South Portland, Maine, which lost critical city services, and Otter Tail County, Minnesota, which notified 61,000 residents of a July ransomware breach.

### Unknowns

Whether it was ransomware, who was behind it, whether any data was taken, and what the root cause was. None of this appears in the sources reviewed. No post-recovery statement confirming the website came back on 1 December has been found; that date was an expectation.

## Incident 3: Retirement Systems of Alabama (RSA)

### What happened

Fox10 reported that RSA identified an "attempted cyberattack" early on Monday 30 November 2026. It temporarily took down Member Online Services (MOS), its member portal, while adding security measures. RSA said on Tuesday afternoon, 1 December, that systems were back online.

### What RSA said

- Security controls worked as designed and officials do not believe member information was compromised.
- Members are advised to reset usernames and passwords through the MOS website, which requires two-factor identity verification.
- Members should not click links or give information outside the MOS website. The Record separately reported that members were warned not to respond to emails asking for password resets.
- Help line: 877-517-0020 or 334-517-7000.

### Scale

The Record reports RSA manages $42.3 billion for nearly 400,000 members.

### Unknowns

Who was behind it, the method used, which specific security measures were added, whether other RSA systems were affected, and how many members, if any, were affected. RSA's wording is "attempted", so this is a company characterization that has not been independently verified.

### The practical risk

The password-reset warning is the notable detail. Members of a large pension fund are an obvious phishing audience. Fake "reset your password" emails are a predictable follow-on whether or not the attempt succeeded.

## Incident 4: International Bancshares Corporation (IBC), Texas

### What happened

IBC filed an 8-K with the SEC on 8 December 2026. It disclosed that it learned of the incident on 26 November. Unauthorized access began about 25 November, and data was taken on 25-26 November.

### Method, per the filing

- The attacker used social engineering, impersonating company personnel to contact an employee.
- Customer information was exfiltrated from "certain Bank records in an offsite cloud account with no active use outside the company".
- The attacker contacted IBC and demanded money in exchange for not disclosing the information.

### Data involved

Names, account numbers, addresses, Social Security numbers and government ID numbers. IBC said no customer funds were accessed. Core operating systems were not involved and operations were unaffected.

### Materiality

On 2 December IBC determined the incident was material under securities law. It also said it does not believe the incident is "reasonably likely to materially impact" its financial condition or results of operations. Both statements are in the filing, and they are not contradictory: the first concerns disclosure, the second concerns financial impact.

### Response

Outside experts and counsel were engaged, federal law enforcement was notified, and IBC said it believes the attacker no longer has access.

### Unknowns

- The number of affected customers.
- Whether the data has been published.
- Whether any ransom was paid.
- Which group is responsible. The filing does not name one.

### The detail worth noting

The data came from an old cloud account "with no active use outside the company". A forgotten data store reached through a persuaded employee is a pattern worth auditing for, and the filing is explicit about both elements.

## What the Four Have in Common

1. Availability came before answers. Court filing, a legislature's website and a pension portal all went dark first. In every case the question of data exposure was answered after the outage, and in two cases it is still open.
2. The vocabulary differs by source. "Ransomware" (Cook County clerk, to WTTW), "cybersecurity incident" (the clerk's office, in the Sun-Times), "attempted cyberattack" (RSA), "attack" with no label (West Virginia), and a regulated "material" incident (IBC). Reading these side by side shows how much weight a single word carries.
3. People are the common entry point where a method is known. IBC's attack began with an employee being impersonated to. RSA's own guidance centers on not trusting emails and links.
4. Recovery was measured in days to weeks. About a day for RSA, about 8 days for Odyssey, about 11 or more for West Virginia's website. Cook County's e-filing and records portal had no date.
5. Only one of the four has a public filing with legal weight. The IBC 8-K is the sole primary document here. The others rest on news reports and organization statements.

## Practical Takeaways

- For organizations: have a paper or offline fallback for core functions (Cook County and West Virginia both ran on one), keep an inventory of dormant cloud data stores, and train staff on impersonation calls as well as phishing emails.
- For members and customers of any of these: use only official sites, ignore unsolicited password-reset messages, and if you are an IBC customer watch for a notification letter and consider a credit freeze.
- For readers following the story: look for the next official update, since several of the "unknowns" above are things the organizations can answer.

FAQ

### Was the Cook County court attack ransomware?

The clerk told WTTW the FBI determined it was a "ransomware issue". The Sun-Times article used the term "cybersecurity incident" and did not mention ransomware. No group has been named in the sources reviewed.

### Was personal data stolen from Cook County's courts?

The clerk said there was no indication that personal information had been compromised. The investigation and forensic audit call suggest that is not final.

### Who attacked the West Virginia Legislature?

Unknown from the sources reviewed. No group had claimed it, and officials did not say whether it was ransomware.

### Is Retirement Systems of Alabama safe to use?

RSA says systems were restored on 1 December and member information was not compromised. It recommends resetting passwords through its own MOS website only.

### What did the IBC attacker take?

According to the 8-K: names, account numbers, addresses, Social Security numbers and government ID numbers, from an offsite cloud account. The filing says customer funds were not accessed. The number of customers affected is not given.

### Did IBC pay the ransom?

Not stated in the filing.

## Sources

**Cook County Circuit Court**

- Chicago Sun-Times, 4 Dec 2026: https://chicago.suntimes.com/news/2026/12/04/cook-county-court-online-recordkeeping-partly-restored-cybersecurity-incident-electronic-filing-still-unavailable
- Chicago Sun-Times, 30 Nov 2026: https://chicago.suntimes.com/politics/2026/11/30/cook-county-court-cybersecurity-hack
- WTTW: https://news.wttw.com/node/55523
- The Record (also covers Alabama RSA): https://therecord.media/cyberattacks-at-cook-county-circuit-court-alabama-pension-site

**West Virginia Legislature**

- The Record, 20 Nov 2026: https://therecord.media/west-virginia-legislature-cyberattack
- News From The States, 30 Nov 2026: https://www.newsfromthestates.com/node/440293

**Retirement Systems of Alabama**

- Fox10, 30 Nov 2026: https://www.fox10tv.com/2026/11/30/rsa-identifies-attempted-cyberattack-its-systems/

**International Bancshares Corporation**

- SEC Form 8-K, filed 8 Dec 2026: https://www.sec.gov/Archives/edgar/data/0000315709/000110465926135614/iboc-20261202x8k.htm

*Note: The Cook County GIS server attack is reported by WTTW alone. Figures such as the Comparitech count and the $250 million Odyssey cost are as reported by the cited outlets. This is a developing story.*
