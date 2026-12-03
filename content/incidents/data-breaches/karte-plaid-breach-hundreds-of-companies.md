---
title: "The KARTE Breach: One Platform, Hundreds of Companies"
seo_title: "KARTE Platform Breach Affects Hundreds of Firms"
slug: "karte-plaid-breach-hundreds-of-companies"
category: "Cybersecurity Incidents"
subcategory: "Data Breaches"
region: "Asia"
article_type: "Data Breach Investigation"
severity: "High"
author: "Research Team"
published: "2026-12-02"
featured: false
draft: false
description: "An intrusion into KARTE, the customer experience platform run by PLAID, affected businesses that used it in November 2026. Why shared platforms multiply risk."
tags:
  - KARTE
  - PLAID
  - Japan
  - Third-party risk
  - Platform breach
---

## Summary

Websites often rely on outside services that visitors never see. KARTE, a customer experience platform run by the Japanese company PLAID, is one. In November 2026, an intrusion there affected businesses that used it.

## What happened

In the early hours of 13 November, Japan time, a third party exploited a server flaw, stole login credentials and read data from PLAID's databases. It also took over some PLAID accounts and reached the administration console.

PLAID detected the access that morning, cancelled the stolen credentials and suspended KARTE. On 15 November it said the leakage had been stopped.

## What was exposed

PLAID confirmed that 79,249 account email addresses had leaked, along with some customer data imported by client companies and secret keys used to connect KARTE to other services.

## The reach

By 20 November, PLAID listed 570 companies as affected in part of their linked data and 754 in relation to connection credentials. It gave other categories too, and they overlap, so the figures should not be added together. One news roundup reported about 15 million ZOZOTOWN customers affected at the retailer ZOZO.

## The response

PLAID reported to Japan's privacy regulator, consulted police and asked clients to revoke their connection credentials. As of 20 November, it aimed for a staged restart in mid-January 2027.

## What is not known

The total number of people affected, the specific flaw and the attacker had not been disclosed.

## Lessons

1. Know which outside services receive your customers' data.

2. Send them only what they need.

3. Revoke exposed keys at the service that issued them.

4. Check connected systems for misuse.

5. Plan how to operate if a supplier is offline for weeks.

## Conclusion

A single supplier can spread one intrusion across hundreds of businesses. Responsibility for customer data does not end when it is handed to someone else.

## Sources

- Rescana: https://www.rescana.com/post/plaid-karte-unauthorized-access-shutdown-rotate-keys-prepare-now
- SmartScope: https://smartscope.blog/en/blog/karte-all-services-suspended-due-unauthorized-access-plaid-2026/
- InfotechLead on ZOZO: https://infotechlead.com/security/major-cybersecurity-incidents-in-november-2026-fifa-tsmc-maersk-nitori-zozo-and-1password-hit-by-data-breaches-99971
