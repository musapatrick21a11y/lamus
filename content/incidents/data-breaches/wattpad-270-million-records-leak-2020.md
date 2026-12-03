---
title: "Wattpad: A Writing Platform and 270 Million Records"
seo_title: "Wattpad Leak of 270 Million Records in 2020"
slug: "wattpad-270-million-records-leak-2020"
category: "Cybersecurity Incidents"
subcategory: "Data Breaches"
region: "North America"
article_type: "Data Breach Investigation"
severity: "High"
author: "Research Team"
published: "2026-12-02"
featured: false
draft: false
description: "Wattpad's user database appeared on hacking forums in July 2020. ShinyHunters has been linked to the case, but its role is disputed. What is known."
tags:
  - Wattpad
  - Canada
  - User database
  - Hacking forums
  - ShinyHunters
---

## Summary

Wattpad is a Toronto-based platform where people read and publish stories. In July 2020, its user database appeared on hacking forums. ShinyHunters has been linked to the case, but its role is disputed.

## What happened

Wattpad confirmed on 14 July 2020 that a breach had occurred. Researchers date the original breach to June 2020. On 14 July, the security firm Flashpoint found a threat actor sharing the database.

On 15 July, the firm Cyble said about 270 million records were first offered for 10 bitcoins, about $100,000, and later given away free. Cyble said it verified a sample of accounts.

## The scale

Have I Been Pwned lists 268.8 million affected email addresses. Flashpoint found that Gmail, Yahoo and Hotmail addresses made up most of them, along with about 2.7 million .mil addresses, which are used by the US military.

## What was exposed

It varied by user but included email addresses, names, usernames, dates of birth, genders, locations, IP addresses and links to social media accounts. Passwords were stored as bcrypt hashes, a strong form of scrambling. Flashpoint reported at least 8 million decrypted Wattpad passwords circulating on dark web forums.

Wattpad said financial information, stories, private messages and phone numbers were not accessed.

## Wattpad's response

The company said it was working with outside security consultants and had acted to contain the problem. It first said the effect on users was unlikely to be significant. Flashpoint said it appeared to be underplaying the event. Some users said they had no direct notice by 20 July. Wattpad later advised changing reused passwords.

## Was it ShinyHunters?

An anonymous source told BleepingComputer the group was selling the data. Flashpoint says the group claimed responsibility for the hack but said it was not responsible for the publicly released copy, and claimed its own version included password salts. The group later denied involvement, according to BleepingComputer. The method of intrusion was not identified in these sources.

## Lessons

1. Hash passwords with a strong method, but do not assume this makes a breach harmless.

2. Tell users directly and promptly.

3. Do not downplay a breach before it is understood.

4. Never reuse a password on several sites.

5. Turn on two-factor authentication wherever it is offered.

## Conclusion

A writing platform may seem low risk, but a leaked list of 270 million addresses can feed phishing for years. Prompt, plain communication helps users protect themselves.

## Sources

- Have I Been Pwned: https://haveibeenpwned.com/Breach/Wattpad
- Flashpoint: https://www.flashpoint.io/blog/wattpad-hack
- Top Class Actions: https://topclassactions.com/lawsuit-settlements/lawsuit-news/wattpad-data-breach-potentially-exposes-270-million-users-information
