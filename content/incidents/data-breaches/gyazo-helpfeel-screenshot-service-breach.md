---
title: "Gyazo: What a Screenshot Service Remembers"
seo_title: "Gyazo Screenshot Service Breach Confirmed"
slug: "gyazo-helpfeel-screenshot-service-breach"
category: "Cybersecurity Incidents"
subcategory: "Data Breaches"
region: "Asia"
article_type: "Data Breach Investigation"
severity: "Medium"
author: "Research Team"
published: "2026-12-03"
featured: false
draft: false
description: "Helpfeel confirmed a September 2026 breach of Gyazo, its screenshot sharing service. Screenshots can hold messages, documents and personal details."
tags:
  - Gyazo
  - Helpfeel
  - Japan
  - Screenshots
  - Privacy
---

## Summary

A screenshot tool seems harmless. Yet screenshots can capture messages, documents and personal details. In September 2026, the Japanese company Helpfeel confirmed a breach of its sharing service, Gyazo.

## What happened

On 11 September, an attacker exploited a flaw in Gyazo's image upload server and ran commands on it. Suspicious activity was detected that evening, and access was blocked by early the next day. Data had already been taken.

## User data

About 23.62 million user records were involved, including anonymous accounts. Depending on the user, data included names, email addresses, password hashes (scrambled forms of passwords), login session identifiers and tokens connecting other accounts. The company said payment card information was not disclosed.

## Image data

About 490 million image records were also exposed, mostly for images uploaded before 2019. These could include upload internet addresses, location data, image titles, source web addresses and text automatically read from images.

The attacker also obtained a list identifying private images. Helpfeel could not rule out that some had been viewed.

## The response

The company paused services, reported to Japan's privacy regulator, planned to notify users and advised them to change their passwords.

## What is not known

The source reports name no attacker and do not say how many individual people were affected.

## Lessons

1. Check images for sensitive details before uploading or sharing them.

2. Change reused passwords wherever they appear.

3. Services should protect upload systems carefully.

4. Information about a file can be revealing, not only the file itself.

5. Delete old uploads you no longer need.

## Conclusion

Data can remain in online services long after we have forgotten it. Keeping less, for a shorter time, reduces what a breach can expose.

## Sources

- BleepingComputer: https://bleepingcomputer.com/news/security/gyazo-server-flaw-exploited-to-steal-236-million-user-records
- Help Net Security: https://helpnetsecurity.com/2026/09/21/helpfeel-gyazo-data-breach
