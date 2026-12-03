---
title: "MOVEit: One Flaw, Thousands of Victims"
seo_title: "MOVEit Zero-Day: One Flaw, Thousands of Victims"
slug: "moveit-transfer-zero-day-clop-campaign"
category: "Vulnerabilities & Security"
subcategory: "Zero-Day Vulnerabilities"
region: "Global"
article_type: "Vulnerability Investigation"
severity: "Critical"
author: "Research Team"
published: "2026-12-03"
featured: false
draft: false
description: "A zero-day flaw in MOVEit Transfer let the Clop gang steal data from more than 2,770 organisations in 2023. How the flaw worked and who was affected."
tags:
  - MOVEit
  - Clop
  - Zero-day
  - SQL injection
  - Data theft
---

## Summary

MOVEit Transfer is software that organisations use to send files securely. In 2023, criminals exploited a flaw in it to steal data on a vast scale.

## What happened

According to the security firm Mandiant, exploitation began on 27 May 2023, over a US holiday weekend. The attackers used a zero-day, a flaw for which no fix was yet available. Progress Software, which makes MOVEit, released a patch on 31 May.

## How it worked

The flaw allowed SQL injection, where an attacker feeds commands to a system's database through an input that was not properly protected. On internet-facing MOVEit servers, this opened the way to stealing files. The attackers also planted a malicious web page, known as LEMURLOOT, to help them take data.

## Who was responsible

The Clop ransomware group claimed the campaign, and the US agencies CISA and the FBI attributed it to this Russia-linked gang. This campaign centred on stealing data and demanding payment.

## The impact

By August 2024, the security firm Emsisoft had counted more than 2,770 organisations and nearly 96 million people affected. Reported victims included the BBC, British Airways, the US Department of Energy, state agencies in Louisiana and Oregon, and the government of Nova Scotia in Canada.

Some organisations were affected through a supplier that used the software, even though they did not run the attacked server themselves.

## The aftermath

The US Securities and Exchange Commission investigated Progress Software, and in 2024 the company reported that the regulator did not intend to recommend enforcement. Progress still faced many class action lawsuits at that time.

## Lessons

1. Know which of your systems and suppliers are exposed to the internet.

2. Apply emergency patches at once, then check whether attackers got in first.

3. Do not leave files on transfer servers longer than necessary.

4. Watch for unusually large downloads.

5. Ask suppliers how they protect your data and how quickly they will report a breach.

## Conclusion

MOVEit showed that one weakness in a widely used product can reach people who have never heard of it. Your security depends partly on the tools your suppliers use.

## Sources

- Wikipedia timeline: https://en.wikipedia.org/wiki/2023_MOVEit_data_breach
- BleepingComputer: https://www.bleepingcomputer.com/news/security/sec-ends-probe-into-moveit-attacks-impacting-95-million-people/?web_view=true
