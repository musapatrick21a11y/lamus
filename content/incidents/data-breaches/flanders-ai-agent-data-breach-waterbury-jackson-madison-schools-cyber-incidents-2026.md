---
title: "The Weak Link Problem: An AI-Driven Breach of 100+ Belgian Municipalities and Two School District Attacks"
seo_title: "Flanders Breach and Two School District Attacks"
slug: "flanders-ai-agent-data-breach-waterbury-jackson-madison-schools-cyber-incidents-2026"
category: "Cybersecurity Incidents"
subcategory: "Data Breaches"
region: "Global"
article_type: "Data Breach Investigation"
severity: "High"
author: "Research Team"
published: "2026-12-10"
featured: true
draft: false
description: "A hacker using an AI agent took data on up to 1.2 million Flemish residents through one weak supplier, and two US school districts were also hit."
tags:
  - Flanders
  - Belgium
  - AI agent
  - Waterbury schools
  - Supply chain breach
---

*Developing story. The details below rest on the sources listed at the end, as of 9 to 10 December 2026.*

## Introduction

In November and early December 2026, three incidents showed the same pattern from different angles. In Belgium, one supplier's badly secured server exposed data held for well over 100 municipalities. In Waterbury, Connecticut, a school district lost control of about 42% of its accounts. In Jackson, Tennessee, a ransomware group claimed to have stolen data on students, parents and vendors. None of them required a sophisticated attacker. The first one is the clearest example: a hacker with little technical skill, helped by an AI model.

## Incident 1: the Flanders Municipal Data Breach (Belgium)

### What happened

Between 6 and 15 November 2026, an attacker running an AI agent broke into a service provider's central server that stored data from Flemish recycling centres. Residents' ID cards are used there to confirm they live in the municipality, so the server held resident data. Security firms Secutec and SOCRadar announced the breach around 25 November, and the Centre for Cybersecurity Belgium (CCB) was notified.

### How it worked, per the sources

- itdaily, citing SOCRadar, says the server held resident data, passwords and recycling-park data together. The data was not separated by municipality or encrypted, and the server was reachable from the internet through a management interface protected by a weak administrator password.
- VRT reports that one action gave access to the folders of every municipality and inter-municipal association involved. Folders for 65 municipalities were found directly, and 17 more came through an inter-municipal association's folder.
- The attacker is described as a person using the alias "BabidiGhost", linked to a group called Ghost Hunters (also tracked as APT90 per itdaily). He is described as having little technical skill.
- According to itdaily, he used the Chinese model DeepSeek to control an autonomous agent built with Hermes Agent, open-source software from Nous Research, and bypassed DeepSeek's refusals with a jailbreak. The agent exploited publicly known vulnerabilities, mostly from 2017 to 2023.
- VRT, citing Secutec, says more than 5,800 commands were submitted between 6 and 15 November and only 41 were blocked.
- SOCRadar identified him after he left a working folder open on a hijacked server in France. It held his instructions to the agent and about 10 GB of stolen data (itdaily).

### Data exposed

Names, addresses, dates of birth, gender, National Register numbers, ID card numbers and IBAN bank account numbers. Some municipalities also stored vehicle number plates, which were taken. Municipal configuration files yielded passwords.

### How the count moved

The sources disagree because the picture kept changing:

- VRT, 25 Nov: 82 municipalities, about 1.2 million residents and staff.
- Brussels Times, 28 Nov: 86, with Secutec's CEO estimating "more than 120".
- itdaily, citing the CCB's provisional list of 30 Nov, 3 p.m.: 142 municipalities named with certainty, and the CCB director saying slightly more than 150, possibly rising.

The 1.2 million figure is tied to the original 82 municipalities, so the real number of people affected is likely higher and has not been published in the sources reviewed.

### Sale and spread

No ransom is mentioned. itdaily reports data from several municipalities has been shared and that at least one municipality's data was sold externally. VRT reports some data is already for sale on the dark web. Researchers suspect buyers are seeking Belgian data specifically.

### A wider campaign

VRT and itdaily say more than 50 organizations in Belgium, France and Switzerland were targeted, including banks, insurers, fintech and payment firms, gambling platforms and crypto exchanges. Itdaily says multi-factor authentication, IP restrictions and server-side validation stopped several attacks.

### Statements

- Secutec CEO Geert Baudewijns: "This is the largest hacking incident in Flanders that we have yet discovered", and that the government relies on subcontractors and this one failed its security duties.
- CCB director Miguel De Bruycker said the CCB needs time to confirm each municipality's status and would not say whether sanctions were applied.
- Maarten Anckaert (iCapps) said the attack was not specific to DeepSeek and that multi-factor authentication would have prevented it.
- Aarschot is considering legal action. It stopped using the supplier two years ago, yet its data was still stolen (itdaily).
- Secutec argued that Claude and ChatGPT can block most illegal commands and urged AI makers to control what their systems execute. That is Secutec's claim as relayed by VRT, and it has not been tested.

### Conflicts and unknowns

- The supplier's name. VRT and itdaily do not name it. A Brussels Times article of 29 November names Inovim, a software company in Aalst, and calls it a supply-chain attack. No other source corroborates that name, so treat it as unconfirmed.
- The OECD.AI incident page says the hackers published the stolen data online. Itdaily and VRT describe sharing and sale, not a full public release. It is not established that the data is fully public.
- The final number of municipalities and people.
- Whether affected residents have been notified or offered protection (VRT gives no guidance).
- Whether DeepSeek has responded.

### Why it matters

This is the clearest case in the late-2026 news of the claim that AI lowers the skill needed for a large intrusion. The weaknesses were old and basic: no encryption, a weak admin password, no multi-factor authentication, and data not segregated by customer. The AI agent mostly made it easy to find and use them at speed.

## Incident 2: Waterbury Public Schools (Connecticut)

### What happened

WFSB reported on 1 December 2026 that the city's school system was hit by a ransomware attack. The city spotted "abnormal activity" on the network the day before Thanksgiving (25 November) and shut down systems once it realized hackers were inside.

### What officials said

- Hackers gained access to about 1,500 computer accounts, roughly 42% of the district's accounts.
- The city believes the aim was to take control of the network and hold it hostage until a ransom was paid. Officials say they are now past the immediate threat.
- Emails in the compromised accounts, and any information in them, may have been accessed. It may take about a month to determine exactly what was reached.
- A hired forensics firm is working to restore all systems. The impact on the school day on Monday was limited.
- Superintendent Darren Schwartz said the district faces more than 1,000 bot attempts to breach its network daily and stressed running drills.
- The mayor said cases like this are often human error, such as clicking a malicious link. That is a general observation, not a confirmed cause here.

### Unknowns

How the attackers got in, what data was accessed, whether a ransom was paid, who the attackers are, and how many systems were affected. The article compares the incident to a similar attack at Manchester Public Schools.

### Note on the label

"Ransomware" is the officials' characterization to the station. No group or ransom demand was named in the article.

## Incident 3: Jackson-madison County Schools (Tennessee)

### What happened

Dexpose reported on 5 December 2026 that the Interlock ransomware group had claimed an attack on Jackson-Madison County Schools on 4 December. The district has 23 campuses and is the largest school district in West Tennessee.

### What is claimed

- The group says it stole personal data of students, their parents and vendors.
- It accuses the district of being "careless with documents" and cutting corners on security, and says the district declined a chance to negotiate.
- The article reports no data volume, no record count and no data types.

### What is not there

The article contains no statement from the district. Every claim above is the criminals' own and unverified. No district response has been found, so it is not known whether the district has confirmed anything.

## What the Three Share

1. Old weaknesses did most of the work where we know the method. The Flemish server had a weak admin password, no encryption and no MFA. The Waterbury mayor's comment is about clicking links, though not confirmed as the cause.
2. One failure reached many victims. One supplier's server touched well over 100 municipalities. One school district lost 42% of its accounts.
3. The counts moved. Flanders went 82, 86, over 120, 142, and possibly over 150 in about five days. Waterbury said it needs a month. Jackson-Madison's claim has no figure at all.
4. Claims, characterizations and confirmations are three different things. Interlock's post is a claim. "Ransomware" at Waterbury is an official's description. The CCB list is the closest thing to a confirmation.

## What to Do

- Organizations that hold data for others: separate customers' data, encrypt it, require MFA on every management interface, and remove old vendors' access and data.
- Schools and local governments: assume email accounts hold sensitive information, and prepare for weeks of forensic work before you know what was taken.
- Residents of affected Flemish municipalities: expect convincing phishing and fake official messages, such as a fake traffic fine (a risk Eddy Willems raised in the Brussels Times).
- Parents and staff in Jackson-Madison: wait for the district's own notice before acting on the group's claims.

FAQ

### Did an AI really hack Belgian municipalities?

According to itdaily and VRT, a low-skill attacker used DeepSeek to drive an autonomous agent that exploited known vulnerabilities on a supplier's server. The AI did not breach the municipalities' own systems.

### How many people were affected in Flanders?

1.2 million residents and staff were the figure for the first 82 municipalities. By 30 November the CCB's provisional list had 142 municipalities, so the total is probably higher and no new people count was published in the sources reviewed.

### Who was the supplier?

Most sources do not name it. One Brussels Times article names Inovim, which no other source confirms.

### Was Waterbury's ransom paid?

Not stated.

### Has Jackson-Madison confirmed the Interlock attack?

Not in the reporting.

## Sources

**Flanders**

- VRT NWS, 25 Nov 2026: https://vrt.be/vrtnws/en/2026/11/25/data-of-1-2-million-flemings-from-82-municipalities-stolen
- itdaily: https://itdaily.com/blogs/security/flemish-municipalities-personal-data-deepseek-hack/
- Brussels Times, 28 Nov 2026: https://www.brusselstimes.com/belgium/2427814/over-100-belgian-municipalities-now-exposed-to-cyberattack/
- Brussels Times, 29 Nov 2026: https://www.brusselstimes.com/2427155/biggest-cyberattack-in-flanders-yet-data-could-be-used-for-fraud-years-later
- OECD.AI incident page: https://oecd.ai/en/incidents/2026-11-25-f082

**Waterbury**

- WFSB, 1 Dec 2026: https://www.wfsb.com/2026/12/01/waterbury-leaders-release-more-details-school-district-cybersecurity-incident/

**Jackson-Madison County Schools**

- Dexpose, 5 Dec 2026: https://www.dexpose.io/interlock-ransomware-strikes-jackson-madison-county-schools/

*Note: Dates for itdaily, VRT and OECD.AI come from their text and search listings, because the copies carry no publication dates. This is a developing story.*
