---
title: "Microsoft's GitHub: A 500GB Claim That Introduced ShinyHunters"
seo_title: "Microsoft GitHub 500GB Claim and ShinyHunters"
slug: "microsoft-github-500gb-claim-shinyhunters-debut"
category: "Cybersecurity Intelligence"
subcategory: "Cybercrime & Threat Actors"
region: "Global"
article_type: "Threat Intelligence Report"
severity: "Medium"
author: "Research Team"
published: "2026-12-03"
featured: false
draft: false
description: "In May 2020 a hacker called ShinyHunters claimed 500GB from Microsoft's private GitHub repositories, a claim that brought the group wider attention."
tags:
  - ShinyHunters
  - Microsoft
  - GitHub
  - Source code
  - Threat actors
---

## Summary

In May 2020, a hacker using the name ShinyHunters claimed to have taken data from Microsoft's private repositories on GitHub, a site where developers store code. The claim helped bring the group to wider attention.

## What was claimed

The hacker said it had copied more than 500GB. Screenshots suggested the files were obtained on 28 March 2020, though the exact date is unconfirmed. The hacker first planned to sell the data and later decided to release it free, and said access had ended.

## What was actually seen

A 1GB sample was posted on a hacking forum. SecurityWeek reported a forum post claiming 54GB compressed and 500GB uncompressed, while a software engineer who examined the files estimated about 63GB uncompressed. Under the Breach judged the files likely genuine, and the engineer said they appeared real.

The contents appeared to include source code for Azure and Office and some Windows components. However, BleepingComputer and Hackread found mostly code samples, test projects and generic items, with nothing especially sensitive. Some files contained Chinese text, which led a few observers to doubt the origin.

## Microsoft's response

A spokesperson said, "We're aware of these claims and are investigating." Reports of a Microsoft employee calling the leak fake were disputed, as the post was later deleted. Microsoft gave no further details in the sources reviewed.

## How serious was it?

Opinion was divided. One former Microsoft engineer said secrets such as passwords were unlikely to be present, because the company scans its code and rotates secrets. Another observer called the code "useless" because private repositories are eventually made public. These are opinions, not findings.

## The group's wider arrival

ZeroFOX linked ShinyHunters to breaches at Tokopedia, Unacademy, Home Chef, Chatbooks and The Chronicle of Higher Education, and compared it to gnosticplayers, an earlier seller of stolen data.

## What is not known

How the repositories were accessed was not explained in these reports.

## Lessons

1. Never store passwords or keys in source code.

2. Scan repositories for secrets and rotate any that leak.

3. Secure developer accounts with strong sign-in checks.

4. Treat a hacker's size claims cautiously; the figure varied by a factor of eight.

5. Investigate even when a leak looks harmless.

## Conclusion

The Microsoft claim may have been less damaging than first feared, but it made the name public. It showed how a boast about a famous victim can launch a criminal brand.

## Sources

- SecurityWeek: https://www.securityweek.com/microsoft-investigating-github-account-hacking-claims/amp/
- SC Media: https://www.scmagazine.com/news/shiny-hunters-bursts-onto-dark-web-scene-following-breaches-microsoft-data-theft-claims
- Hackread: https://www.hackread.com/hackers-breach-microsoft-github-account-steal-500gb-data/
