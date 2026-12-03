---
title: "WannaCry: The Worm and the Kill Switch"
seo_title: "WannaCry: The Worm and the Kill Switch"
slug: "wannacry-ransomware-worm-kill-switch"
category: "Cybersecurity Incidents"
subcategory: "Ransomware Attacks"
region: "Global"
article_type: "Ransomware Incident Report"
severity: "Critical"
author: "Research Team"
published: "2026-12-03"
featured: false
draft: false
description: "On 12 May 2017 WannaCry spread worldwide, hitting 200,000 users in 150 countries, including the NHS. How it spread and how a kill switch slowed it."
tags:
  - WannaCry
  - Ransomware
  - EternalBlue
  - NHS
  - Worm
---

## Summary

On 12 May 2017, ransomware called WannaCry spread across the world, locking files and demanding payment in bitcoin. It hit more than 200,000 users in over 150 countries, including parts of the UK's National Health Service.

## How it spread

WannaCry combined ransomware with a worm, a program that spreads by itself. It exploited a weakness in Windows file sharing, known as SMB, using a method called EternalBlue that had leaked from material linked to the US National Security Agency.

Nobody needed to click a link on each computer. One infected machine could search for other vulnerable ones. Microsoft had released a fix in March 2017, but many systems had not installed it.

## Marcus Hutchins and the kill switch

Marcus Hutchins, a young British researcher known online as MalwareTech, was analysing the malware when he noticed that it tried to contact a long, odd-looking web domain. The domain was unregistered, and he registered it to study what was happening.

How the kill switch worked, technically:

1. Before doing its damage, the malware tried to connect to that fixed domain.
2. If the connection failed, it carried on, encrypting files and spreading.
3. If the connection succeeded, it stopped.
4. While the domain was unregistered, the connection failed. Once Hutchins registered it and it answered, new infections that could reach it shut themselves down.

One explanation is that the check was meant to detect a researcher's isolated test environment, which might fake replies to any address.

## What the kill switch did not do

It did not decrypt files already locked, remove infections or fix the Windows weakness. It might not work where a computer could not reach the domain directly. Attackers also later tried to knock the domain offline, so it had to be kept running.

## Hutchins' arrest

In August 2017, while in Las Vegas around the DEF CON hacking conference, Hutchins was arrested by the FBI. The charges were not about WannaCry. They concerned Kronos, malware designed to steal banking login details, from years earlier.

He first pleaded not guilty. In April 2019 he pleaded guilty to two charges related to creating and distributing malware, and the other charges were dropped. In July 2019 he was sentenced to time served and one year of supervised release. The judge took into account his turn towards defensive work.

## Who was responsible for WannaCry

The US and UK blamed North Korea. Hutchins stopped its spread; he was not accused of creating it.

## Lessons

1. Install security updates promptly.

2. Turn off old file sharing versions and block file sharing from the internet.

3. Separate networks to slow worms.

4. Keep offline backups.

5. Replace unsupported systems.

6. Do not count on a kill switch. The next attack may not have one.

## Conclusion

Quick analysis bought the world valuable time. The lasting defence is still patching, backups and preparation.

## Sources

- TechCrunch on the kill switch and sentencing: https://techcrunch.com/2019/07/26/marcus-hutchins-sentenced-kronos/
- Tripwire on WannaCry and Kronos: https://www.tripwire.com/state-of-security/malwaretech-wannacry-kronos-understanding-connections
- CNN on the arrest and plea: https://edition.cnn.com/2019/07/26/tech/marcus-hutchins-wannacry-no-prison-malware/
- The Register on the sentence: https://www.theregister.com/2019/07/26/hutchins_sentencing/
- Figures on the spread: https://news.cgtn.com/news/3563544e33677a6333566d54/index.html
