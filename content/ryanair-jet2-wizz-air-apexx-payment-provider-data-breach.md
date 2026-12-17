---
title: "Ryanair, Jet2 and Wizz Air Data Breaches Explained: The APEXX Payments Incident"
seo_title: "Ryanair, Jet2 and Wizz Air Data Breaches Explained"
slug: "ryanair-jet2-wizz-air-apexx-payment-provider-data-breach"
category: "Cybersecurity Incidents"
subcategory: "Data Breaches"
region: "Europe"
article_type: "Data Breach Investigation"
severity: "High"
author: "Research Team"
published: "2026-12-17"
featured: false
draft: false
description: "A breach at payment provider APEXX exposed data on about 500,000 Ryanair and 75,000 Jet2 customers. What was taken, what is unknown and what to do."
tags:
  - Ryanair
  - Jet2
  - Wizz Air
  - APEXX
  - Supplier breach
---

*Developing story. Facts are as of 17 December 2026 and come only from the sources listed at the end. Figures are as reported and may change. Throughout, "confirmed" means stated by an organization, regulator or researcher, "reported" means stated by a news outlet, and "claimed" means stated by an attacker or an unverified source.*

## Summary

Ryanair said on 11 December that a breach at its payment provider, London-based APEXX Global, exposed personal details of about 500,000 passengers. Jet2 said about 75,000 of its customers were affected, and Virgin Atlantic about 100. Wizz Air and LOT Polish Airlines reported separate incidents in the same days. The pattern is a supplier breach: the airlines say their own systems were not hit, but their customers' data was. How the attackers got into APEXX, who they are and what exactly they took is still unknown.

## Quick Facts

- Supplier: APEXX Global, a London-based payment orchestration firm whose clients include Virgin Atlantic, Jet2, ASOS and TUI (Reuters, via Al Jazeera)
- Ryanair: about 500,000 passengers. Names, contact details and booking reference numbers. Ryanair says no payment information was exposed.
- Jet2: about 75,000 customers. "Limited personal data", with payment details accessed for 23 customers.
- Virgin Atlantic: about 100 customers, no payment data. APEXX handles less than 1% of its transactions.
- Combined headline: more than 575,000. This is the sum of the Ryanair and Jet2 figures, and no source says whether they overlap.
- Intrusion: an unauthorised party entered the APEXX database on or around 3 December (The Next Web)
- Disclosed: Ryanair on 11 December, Jet2 on 12 December, Virgin Atlantic on 12 December
- Attacker: not identified. No group has claimed it (Neowin).
- Separate incidents: Wizz Air (detected 10 December), LOT Polish Airlines, Exoticca

## What Happened

APEXX confirmed a security incident affecting part of its systems. It says the incident was contained, independent specialists confirmed containment, and its services are running normally. It has not said how attackers got in or what they took.

Ryanair published its statement on Friday 11 December. It said the incident "occurred within APEXX's systems and did not affect Ryanair's own IT systems" (SecurityWeek). The airline is notifying affected customers and working with APEXX to understand the nature and extent of the breach (Al Jazeera, via Reuters).

## Timeline

- About 3 Dec: an unauthorised party enters the APEXX database, per The Next Web. The other sources give no intrusion date.
- 10 Dec: Wizz Air detects its own unauthorised access (a separate incident).
- 11 Dec: Ryanair discloses the APEXX breach. It suspends payments through APEXX, blocks some online changes to names, dates and routes, and reports to Ireland's Data Protection Commission (The Next Web). Customers can still make changes through customer service (The Record).
- 11 to 12 Dec: Jet2 confirms the same breach and says it informed the UK Information Commissioner's Office. Virgin Atlantic's roughly 100 affected customers are reported through the Financial Times.
- 12 Dec: APEXX confirms an incident. Wizz Air tells customers on Friday evening. LOT's parent confirms a separate incident on Saturday.
- 14 Dec: SecurityWeek and The Record publish roundups of five airlines.

## What Was Exposed, Airline by Airline

### Ryanair (about 500,000)

- Exposed: passenger names, contact details and booking reference numbers (SecurityWeek, AeroTime).
- Ryanair says no payment information was involved. Crypto Briefing reports it also said passport details were not compromised.
- Actions: suspended APEXX payments until resolved, added measures to protect bookings from unauthorised changes, notified data protection authorities and is notifying customers.
- Scam warning: Ryanair says it will never ask for a full card number or security code by email, text or phone (The Next Web).

### Jet2 (about 75,000)

- Figure: reported by the BBC and the Financial Times, as relayed by SecurityWeek and Crypto Briefing.
- Jet2 called it "limited personal data". Payment details were accessed for 23 customers, and Jet2 has contacted all 23 (Neowin, AeroTime).
- Jet2 has informed the UK Information Commissioner's Office.
- Security Affairs says it is unclear how the 23 payment records were compromised.

### Virgin Atlantic (about 100)

- Reported through the Financial Times. Reuters could not independently verify it, and the categories of data exposed were not established (AeroTime).
- Virgin Atlantic says no payment information was stolen and APEXX handles under 1% of its transactions.

## Other APEXX Clients

- TUI and ASOS are named as APEXX clients, but it is unconfirmed whether any of their customers were affected (The Record, Crypto Briefing).

## The Numbers: What to Take From Them

- 500,000 (Ryanair) and 75,000 (Jet2) are company or media figures. The Qz page does not say how either was calculated.
- 575,000 is just their sum, per The Next Web.
- No page says whether the same person could appear in both counts.
- APEXX has not published its own count.
- The data types are described only in general terms for Jet2 beyond the 23 payment cases.

## Separate Incidents in the Same Days

These were reported alongside APEXX. Most are not linked to it.

### Wizz Air

- Detected on 10 December that an unauthorised party accessed email addresses and password hashes (SecurityWeek, AeroTime).
- Wizz Air says passwords in plain text and card details were not compromised.
- It told customers on Friday evening to change passwords, including on other sites where they reused them, and warned of phishing (Security Affairs).
- Authorities notified include Hungary's NAIH (The Next Web).
- Not stated: how many accounts, the hashing method or how the intruder got in.
- No page links it to APEXX. The Record says there is no confirmed link.

### LOT Polish Airlines

- Parent company Polish Aviation Group said a third-party provider handling passenger complaints and claims was compromised. Preliminary findings suggest attackers used login credentials stolen from that provider (The Record).
- Its systems detected the intrusion quickly and cut off access, but some data had already been downloaded.
- PGL says it is unrelated to the other breaches. Reported to Poland's data protection office (AeroTime).
- Not disclosed: the provider's name, the number of people, the data taken.

### Exoticca

- A tour operator whose CEO, Pere Valles, said it was "the target of a criminal cyberattack" in which booking information was accessed "earlier this month" (Travel Gossip).
- Names and booking details. It says it holds no card details, bank details or passwords.
- Criminals contacted some customers asking for fake "guarantee" payments.
- No source reviewed links it to APEXX, and no figure was given.

### Premier Inn and Gumtree

- Sources disagree on the link. The Next Web says Premier Inn is investigating unauthorised access to booking information and says there is no link to APEXX. Security Affairs, citing the BBC, says Gumtree and Premier Inn had incidents linked to the APEXX breach. Gumtree said contact details and protected passwords were copied.
- This cannot be resolved from the sources reviewed.

## Why It Keeps Happening: The Supplier Problem

The airlines say their own systems were not touched, and the sources reviewed bear that out as company statements. But the passengers still lost data, and the airlines still had to suspend payments, notify regulators and warn customers. Ryanair could not use its payment processor until the issue was resolved. LOT's case shows the same pattern with a claims provider, using stolen credentials. The Record also reminds readers of November's Amadeus-linked breaches at six Asian airlines.

That makes this a concentration risk: one supplier serves many brands, so one intrusion reaches many.

## Regulators and Legal Exposure

- Ireland's Data Protection Commission: notified by Ryanair.
- UK Information Commissioner's Office: informed by Jet2.
- Hungary's NAIH: informed by Wizz Air.
- Poland's data protection office (UODO): informed by LOT.

No source reports any regulatory finding, fine, enforcement action or lawsuit.

## What We Do Not Know

1. How the attackers entered APEXX, and for how long.
2. Whether data was only accessed or taken in bulk (the Neowin page lists this as unknown).
3. Who is responsible. No group has claimed it.
4. The exact data fields exposed for Jet2 and Virgin Atlantic.
5. Whether the Ryanair and Jet2 groups overlap.
6. Whether other APEXX clients, such as TUI and ASOS, were affected.
7. Whether Wizz Air, Premier Inn, Gumtree and Exoticca share a cause with APEXX.
8. When Ryanair will resume payments through APEXX.
9. What the independent investigation has found.

## What Passengers Should Do

From Ryanair, APEXX and Which? Travel's Rory Boland, as relayed by the pages above:

1. Treat unexpected emails, texts and calls about your booking as suspect, even if they quote real details. Do not click links or open attachments.
2. Ryanair says it will never ask for a full card number or security code by email, text or phone.
3. If someone claims to be customer support, especially on social media, end the conversation and contact the company directly (Boland).
4. Check bank and card statements for transactions you do not recognise. Boland also suggests checking credit files.
5. Wizz Air customers: change your password, and do it on any other site where you reuse it.
6. Be careful with requests for "guarantee" or "booking fix" payments. Exoticca customers reported exactly that.
7. If you receive a notification letter or email, check that it came from the airline's official channel before acting on it.

## Frequently Asked Questions

### How many Ryanair customers were affected?

About 500,000, according to Ryanair. The breach was at its payment provider APEXX.

### Was my card information stolen?

Ryanair says no payment information was exposed. Jet2 says payment details were accessed for 23 customers, who have been contacted.

### Was Ryanair hacked?

Ryanair says the incident occurred within APEXX's systems and did not affect its own IT systems.

### Are Wizz Air and Ryanair the same breach?

No source reviewed links them. Wizz Air reported its own incident, detected 10 December.

### Who hacked APEXX?

Unknown. No group has claimed responsibility, and how the attackers got in has not been disclosed.

### Is it safe to book with Ryanair?

Ryanair has suspended payments through APEXX until the issue is resolved and says it has added measures to prevent unauthorised changes to bookings. No source gives a verdict on booking safety.

## Sources

1. Al Jazeera, relaying Reuters, 12 Dec 2026. Used for: Ryanair's statement, APEXX's clients, suspended payments. https://www.aljazeera.com/news/2026/12/12/ryanair-confirms-data-breach-affecting-500000-customers
2. SecurityWeek, 14 Dec 2026. Used for: the five-airline roundup, data types, the Wizz Air and LOT incidents. https://www.securityweek.com/five-european-airlines-disclose-customer-data-breaches/amp/
3. Neowin, 13 Dec 2026. Used for: the 23 Jet2 payment cases, APEXX's statement, no claim of responsibility. https://www.neowin.net/news/payment-provider-apexx-data-breach-impacts-sensitive-ryanair-jet2-customer-data/
4. Quartz, 14 Dec 2026. Used for: the disclosure timeline, Which? Travel's advice, the unexplained figures. https://qz.com/ryanair-jet2-apexx-payment-breach-customers-121426
5. Crypto Briefing, 11 Dec 2026. Used for: the Reuters-based account, passport details, Wizz Air. https://cryptobriefing.com/apexx-breach-ryanair-jet2-wizz-air/
6. AeroTime, 13 Dec 2026. Used for: airline-by-airline details, Virgin Atlantic via the FT, regulators. https://www.aerotime.aero/articles/cyberattacks-put-airline-passenger-data-at-risk-across
7. The Next Web, 12 Dec 2026. Used for: the 3 December intrusion date, Ryanair's controls, Ireland's DPC, Premier Inn and Gumtree. https://thenextweb.com/news/apexx-breach-exposes-575000-ryanair-and-jet2-passengers-wizz-air-also-hit
8. The Record, 14 Dec 2026. Used for: LOT's account, TUI and ASOS, the Amadeus background. https://therecord.media/poland-airline-cyberattack-europe
9. Travel Gossip, 14 Dec 2026. Used for: the Exoticca incident. https://travelgossip.co.uk/latestnews/jet2-virgin-atlantic-and-ryanair-caught-up-in-data-breach-exoticca-also-confirms-data-incident/
10. Security Affairs (date not shown). Used for: Wizz Air's customer notice, the BBC's reported Gumtree and Premier Inn link. https://securityaffairs.com/205338/data-breach/ryanair-wasnt-alone-wizz-air-and-jet2-confirm-data-breaches.html

*Note: Statements from Ryanair, Jet2, APEXX and regulators are as relayed by news outlets. No regulatory finding or lawsuit had been reported at the time of writing. This is a developing story.*
