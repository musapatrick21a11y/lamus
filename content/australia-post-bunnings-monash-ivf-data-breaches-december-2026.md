---
title: "Australia Post, Bunnings and Monash IVF Data Breaches: Three December Incidents Compared"
seo_title: "Australia Post, Bunnings, Monash IVF Data Breaches"
slug: "australia-post-bunnings-monash-ivf-data-breaches-december-2026"
category: "Cybersecurity Incidents"
subcategory: "Data Breaches"
region: "Oceania"
article_type: "Data Breach Investigation"
severity: "High"
author: "Research Team"
published: "2026-12-16"
featured: false
draft: false
description: "Australia Post confirmed a breach affecting about 5.3 million people, Bunnings reported two incidents and Monash IVF data was published. Facts and advice."
tags:
  - Australia Post
  - Bunnings
  - Monash IVF
  - Australia
  - Data leak
---

*Developing story. Facts are as of 17 December 2026 and come only from the sources listed at the end. Figures are as reported and may change. Throughout, "confirmed" means stated by an organization, regulator or researcher, "reported" means stated by a news outlet, and "claimed" means stated by an attacker or an unverified source.*

## Summary

Within about ten days, three well-known Australian organisations disclosed breaches. Australia Post said around 5 million customers and hundreds of thousands of current and former staff had data accessed. Bunnings reported about 70,000 customer and supplier records, then a second incident on its e-commerce platforms. Monash IVF said an attacker copied sensitive health and financial data, and an extortion group later published patient data online. The three are not shown to be connected. They share a timing and a pattern: the data taken is mostly the kind that fuels targeted scams.

## Quick Comparison

### Australia Post

- Identified: 4 December (company)
- Affected: about 5 million customers plus current and former employees. Counts of staff differ: about 335,000 (SecurityWeek) or about 388,000 (Information Age).
- Data: names, addresses, email addresses for customers. Employee personal details and, in some cases, salary and superannuation fund names.
- Attacker: unnamed. No ransom demand received, per CEO Paul Graham.

### Bunnings

- Identified: 9 December (company notice). A second incident announced 14 December.
- Affected: about 70,000 customer and supplier records in the first incident. The second incident's number is unconfirmed.
- Data: names, email addresses, phone numbers in the first. Names, addresses, emails, phone numbers and order information in the second.
- Attacker: not named.

### Monash IVF

- Identified: 1 to 2 December (company, ASX announcement of 4 December)
- Affected: not yet determined, per the company
- Data: names, contact details, dates of birth, government IDs, Medicare numbers, bank and financial details for some people, plus health and treatment information
- Attacker: a group calling itself 2027 Dataleaks claimed and published the data (Cyber Daily)

## Part 1: Australia Post

## What Happened

Australia Post says it first identified the incident on 4 December (Information Age, SecurityWeek). An "unnamed party illegitimately gained access" to customer details and employee salary information (Information Age). The cause is not stated in either page.

Per CEO Paul Graham at a Wednesday press conference, the systems affected were two pre-production test environments used for API testing, and a payroll system. He said "All of our core systems were not impacted" and that no ransom demands have been received (Information Age).

## What Was Exposed

Customers (about 5 million):

- names, addresses and email addresses (Australia Post, via SecurityWeek and Information Age)

Current and former employees:

- personal and employment details, and in some cases salary information and names of superannuation funds (Information Age)
- SecurityWeek lists names, addresses, email addresses, phone numbers, dates of birth, salary information and super fund names

Subcontractors (per an email Information Age saw):

- names, Australia Post ID number, date of birth, gender, work and personal email, phone numbers
- other staff were told emergency contact details may have been exposed

Not accessed, per Australia Post: banking or credit card details, and identification documents such as tax file numbers, passports or driver's licences (SecurityWeek).

## The Numbers

- SecurityWeek: about 5.3 million in total, being roughly 5 million customers plus 335,000 employees.
- Information Age: about 5 million customers and about 388,000 current and former "team members".
- The staff figures cannot be reconciled from the sources reviewed. Both are reported figures.

## Response

- Australia Post says the incident is contained, affected systems are secured, and there is no impact on postal operations, products or services.
- It notified the Office of the Australian Information Commissioner and "relevant authorities and regulators" (Information Age).
- It partnered with IDCARE and set up enquiry lines for customers and team members.
- Graham said the company invests heavily in security but "that wasn't satisfactory" in this case (Information Age).

## Part 2: Bunnings

## First Incident

Bunnings' notice says it identified the incident on 9 December and that about 70,000 customers and suppliers are affected. The data is "limited to names, email addresses and telephone numbers". It says passwords, dates of birth, credit card details and transaction information were not accessed.

Cause, per the notice: "a system vulnerability related to accounts", which Bunnings says it has remediated. Systems involved: customer accounts on the Bunnings Australia and New Zealand websites, the trade sites, the Retail and PowerPass app, and limited supplier systems.

Bunnings notified the Office of the Australian Information Commissioner, the Australian Signals Directorate and New Zealand's Office of the Privacy Commissioner, and engaged the Australian Office of Cyber Security. Managing Director Mike Schneider said Bunnings is "sincerely sorry this has happened".

## Second Incident

On Monday 14 December, Bunnings said it had "identified another incident of unauthorised access to customer information" held on e-commerce platforms in Australia and New Zealand (Reuters, via The Star).

- Data exposed: names, addresses, emails, phone numbers and order information.
- Not exposed: birth dates, passwords and credit card details.
- Number affected: not yet confirmed.
- Unknown: whether it is part of the 70,000 or additional to it. The Reuters report does not say.
- Operations: no disruption, and customers can still shop in stores and online.

Note that the first notice describes the data as names, emails and phone numbers. The second adds addresses and order information. That is a wider set, as reported.

## Part 3: Monash IVF

## What Happened

Monash IVF says it identified the incident on 1 to 2 December, and the attacker exploited a website vulnerability and used social engineering to access its systems (BleepingComputer, citing the company's ASX announcement of 4 December). The attacker accessed and copied "sensitive information including health and treatment information" for some patients.

Data types, for some people only: names, contact details, dates of birth, government IDs, Medicare numbers, and bank account and financial details.

At the time, the company said clinics, labs and hospitals were operating normally, there was no impact on stored embryos, eggs or sperm, and appointments continued. The number affected was not yet determined. It notified the Office of the Australian Information Commissioner and the Australian Cyber Security Centre.

## The Data Was Published

Cyber Daily reports that a ransomware operator calling itself 2027 Dataleaks published donor, partner and patient data, including clinical information about IVF procedures. The group claimed "tens of thousands of rows" of clinical information. That figure is the group's claim, not verified. The article says the publication was on 9 December. Its page metadata shows 13 and 14 December for the article itself.

Cyber Daily says Monash IVF refused to pay a ransom demand. No amount is given. The group made its first leak post on 6 December and has listed 30 victims, mostly Australian, including Estia Health, Regis Healthcare, 4Cyte Pathology and Mind Australia (Cyber Daily). The article is partly paywalled, so later details may be missing.

MONASH IVF'S RESPONSE (13 December statement, per Cyber Daily)

- It called the publication "a deeply personal violation of our patient's privacy".
- It obtained an interim injunction from the Supreme Court of NSW to help prevent further access, publication and distribution of the data.
- It urged media, tech platforms and others not to access, publish or share the data or links, warning that breaching the orders could lead to contempt of court.
- CEO Dr Victoria Atkinson called it "an abhorrent act of cruelty by these criminals".
- It is contacting affected people, but "due to the complexity of the data, this will take further time".

It is not known what legal action, if any, patients have taken.

## Are These Connected?

No source links the three. Information Age places them in a list with other recent Australian incidents, including Woolworths and Coles. Reuters, via The Star, also lists Woolworths, healthcare firms and the postal service as a "string of cyberattacks". Those are context lines, not findings of a shared attacker.

For the Woolworths incident, see the earlier article in this series.

## What We Do Not Know

1. How attackers got into Australia Post. The pages state no cause.
2. Who attacked Australia Post and Bunnings. Neither is named in the sources reviewed.
3. The correct count of Australia Post staff affected (335,000 or 388,000).
4. How many people are affected at Monash IVF.
5. Whether the second Bunnings incident overlaps the first.
6. What Monash IVF data remains online, and whether the injunction is working.
7. Whether regulators will act. No source reports a finding, fine or enforcement action for any of the three.

## What Affected People Should Do

Drawn from Bunnings, Australia Post and the pages above:

1. Treat unexpected emails, texts and calls as suspect, especially those asking for personal or financial information or containing links. Report suspicious contact to Scamwatch (Bunnings).
2. Free support is available from IDCARE, 1800 595 160 or idcare.org (Bunnings, Australia Post).
3. Be alert to scams that mention parcels, since names, addresses and emails are enough to build convincing messages. (This is an inference from the data types, not a source claim.)
4. Monash IVF patients: the company says it will contact affected people directly. It also set up a dedicated support line. Do not search for or open the published data, because the court orders warn about accessing it.
5. If a government ID or Medicare number was exposed, ask the relevant agency or IDCARE what protections are available for that document.

## Frequently Asked Questions

### How many people were affected by the Australia Post breach?

About 5 million customers plus current and former employees, around 5.3 million in total per SecurityWeek. Staff numbers differ by source.

### Was my payment information stolen from Australia Post?

Australia Post says banking and credit card details were not accessed.

### How many Bunnings customers were affected?

About 70,000 customers and suppliers in the first incident. The second incident's number has not been confirmed.

### Were passwords or card details exposed at Bunnings?

Bunnings says passwords, dates of birth and credit card details were not accessed.

### What happened at Monash IVF?

An attacker copied health, treatment and financial data for some patients. A group calling itself 2027 Dataleaks then published data, per Cyber Daily.

### Did Monash IVF pay the ransom?

Cyber Daily reports it refused to pay.

### Who is behind these breaches?

2027 Dataleaks is the claimed publisher for Monash IVF. The Australia Post and Bunnings attackers are not named.

### Are the three breaches linked?

No source reviewed says so.

## Sources

1. Information Age (ACS), 9 Dec 2026. Used for: Australia Post's discovery date, systems, staff count, CEO statements. https://ia.acs.org.au/article/2026/data-of-5m-australians-taken-in-auspost-breach.html
2. SecurityWeek, 9 Dec 2026. Used for: the 5.3 million figure, data types, what was not accessed. https://www.securityweek.com/australia-post-data-breach-impacts-5-3-million-people/amp/
3. Bunnings, media notice, December 2026. Used for: the first incident, data, regulators, advice. https://www.bunnings.com.au/media-centre/media-releases/2026/notice-regarding-bunnings-data-breach
4. Reuters via The Star, 14 Dec 2026. Used for: the second Bunnings incident. https://www.thestar.com.my/tech/tech-news/2026/12/14/australia039s-wesfarmers-flags-further-customer-data-breach-at-bunnings
5. BleepingComputer, 6 Dec 2026. Used for: Monash IVF's account and data types. https://bleepingcomputer.com/news/security/monash-ivf-data-breach-exposes-fertility-patient-data
6. Cyber Daily, 13 to 14 Dec 2026. Used for: 2027 Dataleaks, the publication, the injunction and Monash IVF's statement. https://www.cyberdaily.au/security/14574-monash-ivf-treatment-records-published-to-darkweb

*Note: Figures come from the organisations' statements as relayed by news outlets and may change. No regulatory finding had been reported at the time of writing. This is a developing story.*
