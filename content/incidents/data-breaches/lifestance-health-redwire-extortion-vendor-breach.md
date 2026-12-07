---
title: "LifeStance Health: An Extortion Gang Emails Therapy Patients Directly, After a Breach at a Third-Party Vendor"
seo_title: "LifeStance Breach: Extortion Emails Sent to Patients"
slug: "lifestance-health-redwire-extortion-vendor-breach"
category: "Cybersecurity Incidents"
subcategory: "Data Breaches"
region: "North America"
article_type: "Data Breach Investigation"
severity: "High"
author: "Research Team"
published: "2026-12-06"
featured: false
draft: false
description: "Extortion group Redwire emailed LifeStance patients directly after a breach at a third-party vendor. What is confirmed, claimed and still unknown."
tags:
  - LifeStance
  - Redwire
  - Mental health
  - Third-party breach
  - Extortion
---

## Summary

LifeStance Health is a publicly traded mental health provider based in Scottsdale, Arizona. According to ISMG (GovInfoSecurity), it runs 575 in-person clinics in 35 states plus online care, employs more than 8,800 clinicians, saw over 1 million patients and 9 million visits in 2025, and reported $1.42 billion in 2025 revenue. In the first days of December 2026 a new extortion group calling itself Redwire (also written RedWire) emailed LifeStance patients directly, claiming it had stolen their data and linking to a leak site. LifeStance confirmed a breach at an outside vendor. The case combines three worrying features: mental health data, a third-party breach and extortion aimed at the patients themselves.

## What happened

Patients reported receiving an email overnight on Wednesday 2 December saying their personal information had been stolen. Several people posted about it on Reddit. According to TechCrunch, the emails appeared to come from hacked email accounts and not from LifeStance, and they said the group had stolen data about patients' insurance carriers and appointment dates. Redwire had made its claim on its dark web site on Tuesday 1 December, and told patients that LifeStance had not paid a ransom. The email linked to a site where the data could be downloaded. That site says companies "that do not reach a settlement with us are published here."

LifeStance posted a notice on its website on Wednesday and confirmed a breach involving a third-party vendor. A spokesperson said: "We recently became aware that a third party gained unauthorized access to certain LifeStance data via a third-party site." Reports differ on how to describe the vendor: TechCrunch calls it a marketing vendor and LifeStance calls it a patient engagement vendor. Neither has been named.

## How the claims were checked

TechCrunch saw a copy of the data and checked part of it against public records. Troy Hunt, who runs Have I Been Pwned (HIBP), spoke to a recipient who confirmed that the stolen information about them was accurate. HIBP lists 1.7 million unique email addresses belonging to patients and staff. The full scale has not been verified.

## What data is involved

LifeStance says names, phone numbers, email addresses and "other limited data elements". TechCrunch found names, email addresses, phone numbers and referral sources, and some records that name the patient's provider. HIBP also lists healthcare providers, insurance carriers, appointment dates, survey responses, patient reviews and support tickets, some containing sensitive personal information.

Redwire's claimed figures, which are unverified: about 2.1 million patient records, 357,000 survey responses, 279,500 patient reviews, 8,700 customer tickets and 245,000 business location records.

## What LifeStance says was not taken

Social Security numbers, insurance policy numbers, financial information and its electronic health records system. It says it has no indication that patients' electronic health records were accessed, and that its own systems were not accessed or data extracted from them. It says the review is ongoing.

## The sensitivity

A name on a leaked list of a therapy provider's patients says something about a person's health. Some reviews and support tickets contain sensitive details about patients, providers and care, according to TechCrunch. People can be embarrassed, pressured or stigmatised by exposure, even if nothing financial is lost.

## The extortion method

Most extortion groups pressure the company. Redwire sent messages straight to patients, which puts pressure on the company through its customers and also makes patients a target. Such emails can also be used for follow-up scams that pretend to offer help or removal of the data for a fee.

## Regulators

According to ISMG, as of Thursday 3 December LifeStance had not reported the incident to state or federal regulators or to the SEC. In the US, reporting duties depend on what data was involved and on the investigation's findings, so this may change.

## Context

ISMG notes two other healthcare cases: the North Texas Behavioral Health Authority (an October 2025 hack affecting 285,000 people, which it said was the largest mental health provider breach reported to the US health department in 2026 as of that Thursday) and Proliance Surgeons, which began notifying about 1.7 million patients, employees and contractors of a hack discovered in September. These are unrelated to the LifeStance breach as far as the sources show.

## What is not known

- How the attackers got into the vendor, and the vendor's name.
- The true number of affected people. Claims run from 1.7 million email addresses to 2.1 million records.
- Whether any health records or clinical notes were involved. LifeStance says it has no indication of it.
- Who Redwire is. ISMG calls it a new extortion group, and TechCrunch could not reach it.
- Whether more data will be published.
- Whether LifeStance will report to regulators and when.

## Why this matters for cybersecurity

1. Vendors are a weak link. LifeStance says its own systems were not breached, yet its patients' data was exposed through a supplier.

2. Direct-to-victim extortion is rising. Contacting patients personally is a new pressure tactic.

3. Not having medical records stolen does not make the exposure harmless. Contact details linked to a therapy provider reveal health information.

4. Public checks speed up truth. HIBP and journalists verified part of the claim within days.

5. Disclosure timing matters. The extortion emails reached patients before many had a proper notice.

## Lessons for companies

1. Map every vendor that receives patient or customer data and send only what each needs.

2. Ask vendors about their security, breach notification time and data deletion, and put those in contracts.

3. Prepare a patient communication plan for the case where attackers contact your customers first.

4. Keep sensitive free text such as reviews and support tickets out of marketing and engagement tools where you can.

5. Decide in advance how you will respond to an extortion demand, and who is told.

6. Report to regulators as soon as your legal obligations apply.

## Lessons for patients

1. Do not reply to the extortion email, click its links or download its files.

2. Do not pay anyone who claims they can remove your data.

3. Check the official notice at lifestance.com/patient-update.

4. LifeStance says it will never contact people unsolicited for login details. Treat any such request as a scam.

5. Expect follow-up phishing that uses details from the leak, such as provider names or appointment dates.

6. If you feel distressed about the exposure, you can talk to your provider about your concerns. This is a stressful event, and you do not have to cope with it alone.

## Frequently asked questions

### Were my therapy notes stolen?

LifeStance says it has no indication that electronic health records were accessed. Some reviews and support tickets in the leak contain sensitive details.

### Were Social Security numbers exposed?

LifeStance says it has found no sign of them.

### Was LifeStance itself hacked?

LifeStance says the breach was at a third-party vendor and that its own systems were not accessed.

### How many people are affected?

Not confirmed. Estimates include 1.7 million email addresses (HIBP) and 2.1 million records (the group's claim).

### Did LifeStance pay?

Redwire says it did not. LifeStance has not said otherwise.

## Conclusion

The LifeStance breach is a reminder that the data therapy patients trust to a provider also lives with that provider's vendors. The facts are still emerging, and the largest open questions are who the vendor was, how many people are involved and whether regulators will be told.

## Sources

- TechCrunch, hacking group claims data breach at LifeStance (2 December 2026): https://techcrunch.com/2026/12/02/hacking-group-claims-data-breach-at-therapy-platform-lifestance-by-mass-emailing-patients/
- GovInfoSecurity (ISMG), mental health firm third-party hack: https://www.govinfosecurity.com/mental-health-firm-third-party-hack-affects-patients-staff-a-33597
- Malwarebytes, extortion gang emails LifeStance patients: https://www.malwarebytes.com/?p=494963

*Note: Figures attributed to Redwire are its own claims and are largely unverified. This is a developing story.*
