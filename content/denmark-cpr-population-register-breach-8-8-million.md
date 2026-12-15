---
title: "Denmark CPR Data Breach: 8.8 Million People Exposed, \"123456\" Password Reported"
seo_title: "Denmark CPR Data Breach: 8.8 Million People Exposed"
slug: "denmark-cpr-population-register-breach-8-8-million"
category: "Cybersecurity Incidents"
subcategory: "Data Breaches"
region: "Europe"
article_type: "Data Breach Investigation"
severity: "High"
author: "Research Team"
published: "2026-12-14"
featured: false
draft: false
description: "Hackers abused a small company's access to Denmark's population register and pulled data on about 8.8 million people. A second breach led to an arrest."
tags:
  - Denmark
  - CPR register
  - Pays ApS
  - Weak password
  - Population register
---

*Developing story. Facts are as of 15 December 2026 and come only from the sources listed at the end. The password and the attacker's account are reported claims and not confirmed findings. Throughout, "confirmed" means stated by an organization, regulator or court filing, "reported" means stated by a news outlet, and "claimed" means stated by an attacker or a party to a dispute.*

## Quick Facts

- Victim: Denmark's Central Register of Persons (CPR), which holds about 11 million records, including deceased people and former residents
- Route in: the legitimate search access of Pays ApS, a small IT company in Odense
- People affected: about 8.8 million, the official figure per eSecurity Planet's account
- Data: names, addresses, CPR numbers and other information. Protected names and addresses were reportedly excluded.
- Access window: from 10 September 2026, with the unauthorised activity reportedly ending around 20 September. The company's access was cut on 2 October.
- Announced: 5 October 2026
- The "123456" password: reported by Politiken. Authorities have not confirmed it was the entry point.
- Attacker: unidentified. An anonymous person claimed responsibility to Politiken.
- Second incident: a separate breach of 11,000 people, detected 23 November, with an 18-year-old arrested

## What Happened

Unauthorised people used the legitimate access of a private company, Pays ApS, to query Denmark's population register. About 14 million lookups went through the company's credentials. The CPR office told the regulator the volume far exceeded the company's customer base (eBuilder Security). One headline cited by that page says "14 million lookups in ten days," which does not match the 21-day window, so the exact timeframe is unclear.

The Data Protection Agency (Datatilsynet) received the breach notification on 4 October. The government disclosed the incident on 5 October. On 9 October Pays's managing director and owner, Sophie Laursen, confirmed to TV 2 that the company's authorised search access "has been abused."

## Timeline

- 10 Sept 2026: unauthorised access reportedly begins, per TV 2 documents. It lasted 21 days and 17 hours in total, according to those documents.
- About 20 Sept: a CPR office report to Datatilsynet gives this as the end of the unauthorised activity (eBuilder Security).
- 2 Oct: CPR administration spots irregular activity and cuts the company's access. A Friday evening billing run reportedly revealed it, since private users pay per lookup.
- 4 Oct: Datatilsynet receives the breach notification.
- 5 Oct: the Ministry of Research, Education and Digitalisation discloses the breach.
- 6 Oct: press briefing. A ministry department head, Mikkel Leihardt, briefed the press. A ministry official said authorities noticed unusually high charges for the company's CPR searches. Laila Reenberg of the Civil Security Agency advised that a CPR number alone should not be treated as proof of identity.
- 7 Oct: credit warnings in the CPR rose to about 970,000, up from just under 250,000 on 1 October (eBuilder Security).
- 8 Oct: an anonymous person tells Politiken how they did it.
- 9 Oct: Pays confirms to TV 2.
- 13 Oct: Ritzau reports the person's claim that an AI-generated program retrieved 8,749,975 CPR numbers. eSecurity Planet reports two experts judged the code to be AI-generated.
- 23 Nov: a second incident is detected.
- 26 Nov: the ministry and police announce it and an arrest.

## The Numbers, and Where They Differ

- 8.8 million: the official count of people affected. It includes deceased and former residents. Politiken reports the searched data covered about 5.5 million living and 3.3 million deceased people (Malwarebytes).
- 8,749,975: the attacker's claimed number of CPR numbers retrieved, as reported by Ritzau on 13 October and relayed by eSecurity Planet. Authorities have not confirmed it. This exact number does not appear on the eBuilder Security page.
- About 14 million: lookups through Pays's credentials. These are queries, not people.
- About 11 million: the total records in the register. Denmark's population is just over 6 million.
- 8 million: TechCrunch's headline figure. Its basis is not known.

The spread is mostly explained by what is being counted: people, records, claimed numbers or searches. The Cybernews and Malwarebytes pages note that the register includes deceased people and emigrants, and eBuilder Security says former residents, possibly Swedes, may be among the 8.8 million. Cybernews uses cautious wording such as "potentially exposing personal data", so it does not describe the full 8.8 million as confirmed stolen. Malwarebytes says the data from the searches "belonged to" 5.5 million living and 3.3 million deceased people and does not say "stolen" for the 8.8 million.

## The "123456" Password: What Is Reported and What Is Not

Reported:

- eSecurity Planet, citing The Register's 13 October report on Politiken's reporting, says at least three Pays accounts, including an administrator account, used the password "123456".
- Per eSecurity Planet, the person claiming responsibility told Politiken they got in with a leaked password belonging to a former employee of a Danish company. TechRadar says the attacker used the login of a former employee whose password was "123456". Malwarebytes says the attacker reportedly used a leaked password associated with a former Pays employee, and that TV 2 found an email containing "123456" in a larger data leak.
- Taken together, the pages describe the entry route in slightly different ways: three Pays accounts with a weak password (Politiken via The Register), and a former employee's leaked login (the claimant, via several outlets). No source reconciles the two.

Not confirmed:

- Authorities have not confirmed the weak password was the initial entry point.
- It is unexplained how a former employee's credentials stayed usable.
- Nobody has explained why the access was not stopped earlier. eBuilder Security says it is unclear whether a volume alert covered Pays's accounts in September.

So the headline detail, that a "123456" password was the only thing standing in the way, is a reported claim and not an official finding. It is a widely repeated one, since TechRadar's headline says so.

## The Person Who Claimed It

Per Politiken, as relayed by several outlets:

- They spoke to Politiken through an encrypted chat service (TechRadar).
- They said they wrote two programs to retrieve CPR data and store it externally.
- They gave Politiken a file containing CPR numbers. Independent researcher Emil Hørning helped the media confirm it was authentic and said the account appeared credible and the methods plausible (TechRadar).
- They said they have no intention of leaking or selling the data and were "really shocked" by how poor the security was (TechRadar). TechRadar notes the person did not say what they had done with the data. This is unverified.
- eSecurity Planet reports that two experts examined more than 40,000 lines of code and concluded it appeared AI-generated. That concerns the code's apparent origin, not the number of records.
- A bug reportedly searched for people born in 1877 instead of 1977, so 1977-born CPR numbers are missing from the material shared.

Police have named no suspect and have confirmed none of these claims (eBuilder Security).

## Who Is Pays ApS?

A small Odense company with legal lookup access to the register. Its services include data updates and "CPR cleansing." Danish business register data listed two employees in July 2026 (Cybernews). Its director has not answered questions about its security.

## Official Response

- CPR said its investigation was ongoing and that it was strengthening security.
- Authorities warned citizens to be wary of unsolicited messages and never to share passwords or one-time codes (Cybernews).
- The Immigration Service and the Agency for International Recruitment and Integration added identity checks for phone inquiries (eSecurity Planet).
- The ministry has not listed its new CPR measures or said whether affected people will be notified individually (eBuilder Security).
- In September the Civil Security Agency had already raised the cyberattack threat level for Denmark to "high" (The Local).

## The Second Incident: 11,000 People and an Arrest

On 26 November 2026, the digital affairs ministry said a new breach hit the CPR. It said "Unauthorised third parties have accessed the CPR data of 11,000 people," and that the breach was detected on 23 November. The ministry said it was stopped by a technical monitoring system for consultations that was introduced after the first incident.

Police said an 18-year-old man was arrested and remanded in custody for accessing the system without authorisation and retrieving 11,000 identification numbers (Euronews, The Local).

Is it linked to the October breach? Neither page says so. They state that the 18-year-old's connection to the October hack or to the person who claimed it is not given, and that the October perpetrators have not been identified. There is also a wording difference: the ministry says "CPR data" and police say "identification numbers".

The arrest in the headline "Denmark arrests teenager over data breach affecting 11,000 people," belongs to this second incident and not to the 8.8 million one.

## What We Do Not Know

1. Who carried out the September intrusion, and whether the person who spoke to Politiken is telling the truth.
2. Whether "123456" was the entry point.
3. Exactly which data was extracted and whether the attacker still holds it.
4. Whether the data will be sold or published. The claimant says not, which is unverified.
5. Whether affected people will be notified individually.
6. Whether the 18-year-old is linked to the first breach, and how he got access to the second.
7. Whether the 11,000 overlap with the 8.8 million.
8. The ministry's new CPR measures.

## What Residents Should Do

The sources give limited guidance, so these steps combine their warnings with general advice:

1. Do not treat a CPR number as proof of identity. This was the Civil Security Agency's advice on 6 October.
2. Be wary of unsolicited messages and calls that use your name, address or CPR number, and never share passwords or one-time codes.
3. Use a credit warning if you are concerned. The CPR credit warnings figure rose to about 970,000 within days of the announcement.
4. Check official Danish channels for notices, since no source describes individual notification.

## Frequently Asked Questions

### How many people were affected by the Denmark CPR breach?

About 8.8 million per the official count. The attacker claims 8,749,975 CPR numbers, and the register holds about 11 million records.

### What data was stolen?

Names, addresses, CPR numbers and other information. Protected names and addresses were reportedly excluded.

### Was the password really "123456"?

Politiken reported at least three Pays accounts used it. Authorities have not confirmed it was how the attacker got in.

### Who hacked the Danish register?

Not known. An anonymous person claimed it to Politiken and police have named no suspect.

### Is the arrested 18-year-old the hacker?

He was arrested over a separate November breach of 11,000 people. The sources do not link him to the October incident.

### Was AI used?

eSecurity Planet reports two experts judged the attacker's code to appear AI-generated. That concerns how the code was written, not the claimed record count.

### Has the data been published?

Not reported in the sources reviewed.

## Sources

1. eSecurity Planet, 13 Oct 2026. Used for: the 8,749,975 claim (via Ritzau), the three "123456" accounts (via The Register and Politiken), AI-code experts, Immigration Service checks. https://www.esecurityplanet.com/threats/news-emea-denmark-data-breach-8-8-million/
2. Malwarebytes, 12 Oct 2026. Used for: the 5.5 million living and 3.3 million deceased split, the former-employee password, TV 2's finding. https://www.malwarebytes.com/blog/news/2026/10/how-123456-became-the-key-to-almost-9-million-personal-records
3. TechRadar, 14 Oct 2026. Used for: the claimant's statements, encrypted chat, Emil Hørning's verification. https://www.techradar.com/pro/security/123456-password-was-the-only-thing-standing-between-hacker-and-data-of-8-8-million-people
4. Cybernews, published 12 Oct and updated 13 Oct 2026. Used for: Pays having two employees in July 2026, authorities' warnings, cautious wording on exposure. https://cybernews.com/security/denmark-cpr-data-breach-weak-password/
5. eBuilder Security, 13 Oct 2026. Used for: timeline, access window, 14 million lookups, credit warning figures, official response. https://ebuildersecurity.se/en/cyber-news/denmark-cpr-breach-8-8-million-pays-aps/
6. Euronews, 27 Nov 2026. Used for: the second breach and the arrest. https://www.euronews.com/2026/11/27/denmark-arrests-teenager-over-data-breach-affecting-11000-people
7. The Local Denmark, 26 Nov 2026. Used for: the 11,000-person breach and the threat level. https://thelocal.dk/20261126/new-cpr-number-data-leak-in-denmark-hits-11000-people

*Note: Statements from Politiken, TV 2 and The Register reach this article through the secondary sources listed, and no statement from CPR, the ministry, Datatilsynet or the police was reviewed directly. This is a developing story, so check Danish authorities for new statements.*
