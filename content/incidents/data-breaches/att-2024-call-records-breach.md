---
title: "AT&T: What Phone Records Can Reveal"
seo_title: "AT&T 2024 Breach of Call and Text Records"
slug: "att-2024-call-records-breach"
category: "Cybersecurity Incidents"
subcategory: "Data Breaches"
region: "North America"
article_type: "Data Breach Investigation"
severity: "Critical"
author: "Research Team"
published: "2026-12-03"
featured: false
draft: false
description: "AT&T disclosed in July 2024 that call and text records of nearly all its wireless customers were taken. What the records can reveal even without content."
tags:
  - AT&T
  - Call records
  - Snowflake
  - ShinyHunters
  - Metadata
---

## Summary

AT&T is one of the largest telecom companies in the United States. In July 2024, it disclosed that call and text records of nearly all its wireless customers had been taken.

## What happened

Attackers accessed an AT&T workspace on a third-party cloud platform and copied data between 14 and 25 April 2024. Snowflake later confirmed the incident was connected to the wider campaign against its customers.

## What was taken

The records mainly covered May to October 2022, with some from 2 January 2023. They showed which numbers customers had contacted, how often, and total call durations. Some included cell tower identifiers that could indicate approximate location.

AT&T said the data did not include the content of calls or texts, Social Security numbers, birth dates or customer names.

## Why it matters

Records of who contacted whom can reveal relationships and routines. Names can often be matched to phone numbers using public tools.

## The reported ransom

Wired reported that AT&T paid about $370,000 in bitcoin to a ShinyHunters member to stop the data leaking, after an initial demand of $1 million. SecurityWeek did not independently confirm this, and AT&T declined to comment to it.

## Who was responsible

Reporting linked American John Binns, then in Turkey, to the breach. This is an allegation. In 2026, Connor Moucka pleaded guilty to charges over the Snowflake campaign, in which AT&T was a named victim.

## A separate matter

AT&T also faced an earlier, different data leak disclosed in 2024. Do not combine the two.

## Lessons

1. Require multi-factor authentication on cloud accounts.

2. Delete records that are no longer needed.

3. Treat information about calls as sensitive.

4. Watch for large data transfers.

5. A ransom payment cannot guarantee that every copy is destroyed.

## Conclusion

No conversations needed to be recorded for this to be serious. The pattern of a person's contacts can itself be private.

## Sources

- The Hacker News: https://thehackernews.com/2024/07/at-confirms-data-breach-affecting.html
- SecurityWeek: https://www.securityweek.com/att-breach-linked-to-american-hacker-telecom-giant-paid-370k-ransom-reports/
- SecurityWeek on the guilty plea: https://www.securityweek.com/snowflake-hacker-pleads-guilty-in-us-court/
