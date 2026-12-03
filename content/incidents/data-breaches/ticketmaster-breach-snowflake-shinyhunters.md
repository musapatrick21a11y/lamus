---
title: "Ticketmaster: The Breach Behind the Tickets"
seo_title: "Ticketmaster Breach Linked to Snowflake Campaign"
slug: "ticketmaster-breach-snowflake-shinyhunters"
category: "Cybersecurity Incidents"
subcategory: "Data Breaches"
region: "North America"
article_type: "Data Breach Investigation"
severity: "High"
author: "Research Team"
published: "2026-12-02"
featured: false
draft: false
description: "Data from a Snowflake database linked to Ticketmaster was offered for sale in 2024 under the name ShinyHunters. Confirmed facts versus the 560 million claim."
tags:
  - Ticketmaster
  - Snowflake
  - ShinyHunters
  - Infostealer
  - Live Nation
---

## Summary

Ticketmaster sells tickets to events around the world. In May 2024, data held in a cloud database linked to the company was stolen and offered for sale under the name ShinyHunters.

## What happened

Live Nation, Ticketmaster's parent company, told regulators it discovered unauthorised activity on 20 May. A week later, a criminal offered what was alleged to be company user data for sale. Ticketmaster confirmed that the data came from a database hosted on Snowflake, a cloud data service.

## What was claimed

ShinyHunters advertised 1.3 terabytes of data on about 560 million customers for $500,000. It said this included names, addresses, email addresses, phone numbers, order details and partial payment card information.

Researchers and journalists confirmed that at least some data was genuine. The figure of 560 million is the criminals' claim and was not confirmed by Live Nation in these reports.

## How it happened

Ticketmaster was part of a wider campaign against Snowflake customers. Investigators at Mandiant found that attackers used login details stolen by infostealer malware, which collects passwords from infected computers. Many affected accounts lacked multi-factor authentication. Snowflake denied that a flaw in its product was responsible.

## Who was responsible

In August 2026, Canadian Connor Moucka pleaded guilty in the US to charges connected with the Snowflake campaign, which affected 165 organisations, including Ticketmaster. The Justice Department said the group received $2.5 million in ransoms. This does not show that Ticketmaster paid.

ShinyHunters advertised the data, but the sources used here do not establish exactly how Moucka was connected to that name. Another suspect, John Binns, was arrested in Turkey in 2024; allegations against him are unproven.

## Lessons

1. Turn on multi-factor authentication for cloud accounts.

2. Replace passwords that may have been stolen.

3. Protect work computers against infostealer malware.

4. Monitor for unusual logins and large downloads.

5. Customers should be wary of messages that mention their ticket orders.

## Conclusion

A strong cloud service cannot make up for a stolen password with no second check. The data's owner and its service providers both have a part in protecting it.

## Sources

- The Record: https://therecord.media/live-nation-confirms-ticketmaster-breach-snowflake
- Infosecurity Magazine: https://www.infosecurity-magazine.com/news/ticketmaster-confirms-breach-560
- SecurityWeek on the guilty plea: https://www.securityweek.com/snowflake-hacker-pleads-guilty-in-us-court/
- Wikipedia: https://en.wikipedia.org/wiki/Snowflake_data_breach
