---
title: "Cosmos Bank: A Weekend ATM Heist Across 28 Countries"
seo_title: "Cosmos Bank ATM Heist Across 28 Countries"
slug: "cosmos-bank-atm-heist-28-countries"
category: "Cybersecurity Incidents"
subcategory: "Global Cyberattack Reports"
region: "Asia"
article_type: "Cyberattack Investigation"
severity: "High"
author: "Research Team"
published: "2026-12-02"
featured: false
draft: false
description: "In August 2018 criminals took about US$13.5 million from India's Cosmos Cooperative Bank in two stages, with cash drawn from ATMs in 28 countries."
tags:
  - Cosmos Bank
  - India
  - ATM fraud
  - Card fraud
  - Banking
---

## Summary

Cosmos Cooperative Bank is based in Pune, India. In August 2018, criminals took about 94 crore rupees (about US$13.5 million) from it in two stages.

## What happened

On 11 August, cloned debit cards were used in thousands of withdrawals at cash machines in India and abroad, within a matter of hours. Police figures reported in the press show about 78 crore rupees taken in some 12,000 transactions abroad, and about 2.5 crore in 2,800 transactions within India.

On 13 August, a further 13.92 crore rupees were sent to an account in Hong Kong using SWIFT, the international bank messaging system.

## How the attack worked

The bank said malware created a false "switch", the system that decides whether a card payment should be approved. Fraudulent requests went to this stand-in, which approved them. The usual checks against customer accounts were bypassed.

The bank said its core banking system and customers' account balances were not affected.

## Who was behind it

The security firm Securonix linked the attack to Lazarus, a group associated with North Korea. This is a security assessment, not a court finding. People who withdraw the cash may be separate from those who plan and carry out the hacking.

## Arrests and convictions

Police arrested suspects using evidence that included ATM video footage. In April 2023, a Pune court convicted 11 people. Reports say nine received four years and two received three years. Police said most of those arrested had withdrawn money on instructions from handlers.

Police and the bank also recovered 5.72 crore rupees of the money sent to Hong Kong.

## Why it matters

The attackers targeted the connection between systems. Even if account records are protected, money can be lost when the system approving payments is compromised.

## Lessons

1. Isolate and closely monitor payment switches.

2. Check that every approval matches a real record in the core banking system.

3. Set overall limits on ATM withdrawals, especially from abroad.

4. Alert on unusual surges at weekends and holidays.

5. Protect SWIFT access separately, with strong authentication and a second approver.

6. Treat warnings about planned cash-out attacks as urgent.

## Conclusion

The Cosmos case combined malware, cloned cards and a large network of people collecting cash. Stopping such crimes needs technical controls, fast fraud detection and police cooperation.

## Sources

- Krebs on Security on the method: https://krebsonsecurity.com/2018/08/indian-bank-hit-in-13-5m-cyberheist-after-fbi-atm-cashout-warning/
- SecurityWeek on the Lazarus assessment: https://www.securityweek.com/north-korea-linked-hackers-stole-135-million-cosmos-bank-report/
- BankInfoSecurity on the convictions: https://www.bankinfosecurity.com/prison-time-for-11-involved-in-indias-cosmos-bank-heist-a-21854
- Pune Pulse on the police figures: https://www.mypunepulse.com/cosmos-bank-cyber-fraud-case-11-accused-get-four-years-and-seven-months-jail-term/
