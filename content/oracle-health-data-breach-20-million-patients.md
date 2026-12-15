---
title: "Oracle Health Data Breach: Nearly 20 Million Patients Affected, Texas AG Report Says"
seo_title: "Oracle Health Data Breach: Nearly 20 Million Patients"
slug: "oracle-health-data-breach-20-million-patients"
category: "Cybersecurity Incidents"
subcategory: "Data Breaches"
region: "North America"
article_type: "Data Breach Investigation"
severity: "Critical"
author: "Research Team"
published: "2026-12-14"
featured: false
draft: false
description: "Oracle Health's 2025 breach of old Cerner servers reportedly affected nearly 20 million people. Timeline, state counts, data exposed and lawsuits."
tags:
  - Oracle Health
  - Cerner
  - Healthcare breach
  - Texas Attorney General
  - Class action
---

*Developing story. Facts are as of 15 December 2026 and come only from the sources listed at the end. The 20 million total is a reported figure that Oracle has not confirmed. Throughout, "confirmed" means stated by an organization, regulator or court filing, "reported" means stated by a news outlet, and "claimed" means stated by an attacker or a party to a dispute.*

## Quick Facts

- Victim: Oracle Health (formerly Cerner), through two old Cerner servers and the hospitals and health systems that used them
- Reported total: nearly 20 million people. This comes from Bloomberg, citing a Texas Attorney General report, and is described as unverified. Oracle has not given its own total.
- Intrusion: access began as early as 22 January 2025
- Detected: Oracle says it became aware around 20 February 2025. HIPAA Journal notes one breach notice says 7 March 2025.
- Data: names, Social Security numbers and medical record information
- Attacker: an individual who goes by "Andrew," not a known ransomware group, per BleepingComputer's sources
- Why the number appeared now: Texas received an updated total on 2 October 2026, and Bloomberg reported it on 5 October
- Oracle's position: its own cloud was not breached, and the servers were legacy systems not yet migrated

## What Happened

Attackers used stolen customer credentials to get into two legacy Cerner data migration servers that had not yet been moved to Oracle Cloud. They then copied data to a remote server. Oracle bought Cerner in June 2022 in a deal valued at about $28.3 billion, per SecurityWeek.

The incident first became public in March 2025, not through Oracle. BleepingComputer reported it on 28 March 2025 from notices Oracle sent to hospital customers, and Bloomberg confirmed it. Oracle had not publicly disclosed it. eSecurity Planet reports that when it first surfaced Oracle denied a breach and said Oracle Cloud Infrastructure was not compromised. The incident was later tied to legacy Cerner servers whose data had not yet moved to Oracle's cloud.

Nineteen months later, in October 2026, a Texas Attorney General report put the total at nearly 20 million people.

## Timeline

- 22 Jan 2025: unauthorised access begins as early as this date. Oregon filings give a window of 22 January to 1 April 2025.
- 20 Feb 2025: Oracle says it became aware of the incident. HIPAA Journal notes that one breach notice says Oracle identified it on 7 March 2025.
- March 2025: Oracle begins alerting healthcare customers. The notice, signed by Seema Verma, Oracle Health's EVP and GM, was on plain paper and reportedly told customers to phone the CISO, not email, per BleepingComputer's sources.
- 28 Mar 2025: BleepingComputer reports the breach. Bloomberg verifies it, and its source says the FBI is looking into it.
- April 2025: HIPAA Journal reports a class action in the Western District of Texas (3 April section) and one in the Western District of Missouri (15 April section). It also reports a CISA security alert about the incident (21 April section, alert URL dated 16 April).
- August 2025: at least 14,485 individuals confirmed across Massachusetts, Texas, South Carolina and Washington (HIPAA Journal).
- September 2025: LifeBridge receives its list of affected patients (eSecurity Planet). eSecurity Planet and the Texas referral page both say some notifications were delayed at law enforcement's request.
- October 2025: Oracle notifies CHRISTUS Health, which sends its patient list on 9 December 2025 (Texas lawyer referral page).
- November 2025: the Texas referral page reports class actions filed in Texas (later consolidated) and Georgia. HIPAA Journal dates the Texas case to April 2025, so the Texas filing date is disputed between the two pages.
- November 2025: HIPAA Journal says OSF Saint Clare and NKC Health received their affected-patient lists, about 11 months after the incident.
- 2 Oct 2026: Cerner's Texas AG portal entry updated to 2,992,244 Texans.
- 5 Oct 2026: Bloomberg reports nearly 20 million people.
- 8 Oct 2026: HIPAA Journal and SecurityWeek report the figure.

## How Many People: What Is Confirmed and What Is Not

State counts that are reported:

- Texas: 2,992,244 (Texas AG portal, updated 2 October 2026)
- Oregon: 1,978,661
- South Carolina: 283,903
- Washington: 69,238

Those four total about 5.3 million, so most of the nearly 20 million is not accounted for by the state filings. California gave no count in August (HIPAA Journal).

HHS's breach portal still showed a placeholder of 501 as of 8 October, according to HIPAA Journal, so the federal count may be corrected soon.

The 20 million figure rests on Bloomberg's account of Texas AG data. SecurityWeek says "if confirmed", and HIPAA Journal says it was not independently verified. Oracle declined to comment to Bloomberg.

Provider counts differ. HIPAA Journal says Oracle told providers up to 80 hospitals may be affected. The Texas lawyer referral page, citing a teiss article, says at least 29 hospitals and health systems are reported affected. Named examples include Munson Healthcare (100,181 patients), ChristianaCare (about 30,000), CHRISTUS Health, LifeBridge, Lake Regional, OSF, Aultman and NKC Health.

## What Data Was Exposed

Per a sample California notice (SecurityWeek) and CHRISTUS's notice, as reported:

- Names
- Social Security numbers
- Medical record numbers
- Treating doctors
- Diagnoses and medications
- Laboratory orders and test results, blood bank records, medical images and treatment details

The fields vary by person, and the CHRISTUS page says the data predates February 2025. The "may have included" wording in Oracle's original notice became "confirmed stolen" in BleepingComputer's sources in March 2025.

## How the Attacker Got in, and Who It Was

- The attacker used compromised customer credentials, per Oracle's account.
- It is not known how the credentials were obtained, or why one customer's credentials could expose data from several organizations (BleepingComputer, eSecurity Planet).
- BleepingComputer's sources described an individual called "Andrew," not tied to any known group, who demanded millions of dollars in cryptocurrency and set up public websites to pressure hospitals.
- The ransom amount and whether anyone paid are unknown. HIPAA Journal says no data misuse is known so far.

A separate incident to keep apart: in March 2025 an actor called "rose87168" claimed about 6 million records from Oracle Cloud's federated SSO login servers. Oracle denied a breach, though BleepingComputer reported that samples shared with customers were confirmed valid, and The Register reported evidence that conflicts with Oracle's denial (via Fierce Healthcare). HIPAA Journal and eSecurity Planet both treat it as distinct from the Cerner incident, with no public evidence that the two are connected.

## What Oracle Has Said

- Oracle Cloud Infrastructure was not breached. The incident involved obsolete servers (HIPAA Journal's account of Oracle's position).
- Oracle told hospitals it is each covered entity's job to decide whether HIPAA applies and to notify patients. It said it would help identify affected people, provide notification templates, and pay for credit monitoring and a mailing vendor, but would not send notices for them (BleepingComputer).
- It has not publicly stated how many people are affected.

## Why Some Providers Learned So Late

HIPAA Journal says some providers learned only recently that they were affected, and gives OSF Saint Clare and NKC Health receiving patient lists in November 2025, about 11 months after the incident. HIPAA Journal does not give a cause for the delay. eSecurity Planet says some patients learned late because law enforcement asked that notifications be delayed, and the Texas referral page says federal investigators asked affected organizations to delay notifying individuals (as described in the CHRISTUS notice). CHRISTUS was told in October 2025, and its patient list arrived on 9 December 2025.

## Lawsuits

HIPAA Journal and the Texas lawyer referral page report class actions (the Georgia case appears only on the referral page):

- Western District of Texas (April 2025 per HIPAA Journal; November 2025 per the referral page, later consolidated).
- Western District of Missouri (April 2025 per both pages).
- Georgia (November 2025).

The complaints have not been reviewed. The Texas page is run by a lawyer referral service and promotes consultations, so it is used only for facts that other pages also support, and its legal framing should not be treated as neutral.

## How This Compares

If the figure holds, SecurityWeek calls it among the largest US healthcare breaches, though below Change Healthcare's 192.7 million in 2024.

## What We Do Not Know

1. Oracle's official total and the full list of affected clients.
2. Whether 20 million is accurate.
3. The discovery date: 20 February or 7 March 2025.
4. How the credentials were stolen.
5. The ransom amount, whether it was paid, and whether the data has been leaked or sold. SecurityWeek lists leak or sale as unknown.
6. How many of the nearly 20 million have actually been notified.
7. The status of the FBI investigation.
8. The final federal (HHS) count.

## What Patients Can Do

The sources do not give a lookup tool for individuals, so these steps are general:

1. Look for a letter from your hospital or health system. Oracle said hospitals, not Oracle, notify patients.
2. If you receive one, enrol in the credit monitoring offered. CHRISTUS offers two years via an engagement number in its letter.
3. Consider a credit freeze if a Social Security number was involved.
4. Read your insurance and medical statements for services you did not receive.
5. Be careful with messages about "your Oracle Health data" and with calls from people who quote medical details.
6. Ask your provider whether it used Cerner and was told about the incident. Some providers were told as late as October 2025.

## Frequently Asked Questions

### How many people were affected by the Oracle Health breach?

Nearly 20 million, according to Bloomberg citing a Texas AG report. Oracle has not confirmed it, and state filings total about 5.3 million.

### When did the Oracle Health breach happen?

Access began as early as 22 January 2025. Oracle says it noticed around 20 February 2025.

### What systems were breached?

Two legacy Cerner data migration servers not yet moved to Oracle Cloud, using stolen customer credentials. Oracle says its cloud was not breached.

### Who hacked Oracle Health?

An individual calling himself "Andrew," per BleepingComputer's sources. It was not a known group.

### Was my medical data stolen?

That depends on whether your provider used the affected servers. Notices say names, Social Security numbers and medical record details were involved. Check for a letter from your provider.

### Did Oracle pay the ransom?

Not known.

### Is there a class action?

Yes, several were filed in Missouri, Texas and Georgia in 2025, per the sources reviewed.

## Sources

1. HIPAA Journal (updated through 8 Oct 2026). Used for: state counts, timeline, CISA alert, 80-hospital figure, HHS placeholder, lawsuits. https://www.hipaajournal.com/oracle-health-data-breach/
2. SecurityWeek, 8 Oct 2026. Used for: the nearly 20 million figure and its "if confirmed" caveat, the Cerner acquisition, sample notice data types. https://www.securityweek.com/oracle-health-data-breach-tally-climbs-to-nearly-20-million/
3. eSecurity Planet, 7 Oct 2026. Used for: law enforcement delay, LifeBridge, credentials, the "Andrew" and "rose87168" distinction. https://www.esecurityplanet.com/news/oracle-health-breach-20-million-texas-ag/
4. BleepingComputer, 28 Mar 2025. Used for: original reporting, hospital notices, Oracle's guidance to providers. https://www.bleepingcomputer.com/news/security/oracle-health-breach-compromises-patient-data-at-us-hospitals/amp/
5. Fierce Healthcare, 31 Mar 2025. Used for: extortion reports and the separate Oracle Cloud login claim. https://www.fiercehealthcare.com/health-tech/unannounced-oracle-health-server-breach-leads-hospital-extortions-reports-say
6. Texas Legal Referral Service (a lawyer referral site, used only where other pages agree or where noted). Used for: CHRISTUS dates, the 29-hospital figure, Texas and Georgia suits. https://txlrs.org/blog-post/texas-oracle-health-cerner-breach-3-million-texans-october-2026

Related coverage: [Change Healthcare ransomware attack, 2024](/articles/change-healthcare-ransomware-attack-2024/), the largest US healthcare breach the figure is compared with.

*Note: The 20 million figure comes from Bloomberg's account of a Texas Attorney General report, which reaches this article through HIPAA Journal, SecurityWeek and eSecurity Planet. Oracle's own statements, the HHS count and the court filings were not reviewed. This is a developing story.*
