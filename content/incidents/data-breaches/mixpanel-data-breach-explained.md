---
title: "The Mixpanel Breach: How One Text-Message Phishing Campaign at an Analytics Vendor Reached OpenAI, SoundCloud and a Disputed Pornhub Leak"
seo_title: "Mixpanel Breach: Smishing, OpenAI and SoundCloud"
slug: "mixpanel-data-breach-explained"
category: "Cybersecurity Incidents"
subcategory: "Data Breaches"
region: "Global"
article_type: "Data Breach Investigation"
severity: "High"
author: "Research Team"
published: "2026-12-04"
featured: false
draft: false
description: "A text-message phishing attack on analytics vendor Mixpanel exposed OpenAI and SoundCloud user data. What is confirmed, claimed and disputed."
tags:
  - Mixpanel
  - OpenAI
  - SoundCloud
  - Smishing
  - Third-party breach
---

## Summary

Mixpanel is a product analytics company. Websites and apps embed its code to learn how people use them: which pages are visited, which buttons are clicked, which browser and country a visitor uses. In November 2025 Mixpanel was breached through a text-message phishing campaign. The attack is a textbook third-party (supply chain) breach: the companies whose data was exposed were not hacked directly. This article sets out what is confirmed, what is claimed by the extortion group ShinyHunters, and what the parties dispute.

## What happened at Mixpanel

Mixpanel's CEO, Jen Taylor, said the attack was first detected on 8 November 2025. Mixpanel described it as a "smishing" campaign, which means phishing carried out by SMS text message, and said it had contacted affected customers. It disclosed the incident publicly on 27 November. According to SecurityWeek, Mixpanel secured affected accounts, rotated compromised credentials, revoked active sessions, reset employee passwords and blocked malicious IP addresses. It shared little technical detail.

## OpenAI's part

OpenAI was a Mixpanel customer. It used the service for web analytics on its API platform, platform.openai.com. In a statement on 26 November 2025, OpenAI said an attacker took "a dataset containing limited customer identifiable information and analytics information." Per SecurityWeek, the exposed data was names, email addresses, approximate location (city, state and country), operating system and browser, organisation or user IDs and referring websites.

OpenAI said it was not breached itself. It reported that chat content, prompts, API usage data, passwords, API keys, payment information and government IDs were not affected, and that ChatGPT users and users of other products were not impacted. OpenAI removed Mixpanel from its production services, reviewed the affected datasets and warned that the data could be used for phishing and social engineering. According to The Record, Mixpanel became aware of the attacker on 9 November and shared the affected dataset with OpenAI on 25 November.

## SoundCloud

SoundCloud warned users of a similar incident without naming Mixpanel. It said it "recently detected unauthorized activity in an ancillary service dashboard". It said the data was email addresses and information already visible on public profiles, that about 20% of its users were affected, and that no financial or password data was accessed. The Record, which counted about 200 million users, estimated roughly 40 million people. SoundCloud also reported denial-of-service attacks that briefly disabled its web platform. The Record's article does not state that these attacks were connected to the data theft.

## The disputed Pornhub leak

Pornhub, owned by Aylo (Ethical Capital Partners), told users in December 2025 that hackers took "a limited set of analytics events for some users," and blamed Mixpanel. It said its Premium systems were not breached and that no passwords, payment details or government IDs were exposed. ShinyHunters claimed responsibility for the Pornhub data and said it includes search and video-watching histories, and was reported to be extorting Pornhub. Those claims could not be verified in the sources reviewed.

Mixpanel disputes this. A spokesperson told The Register: "We can find no indication that this data was stolen from Mixpanel during our November 2025 security incident or otherwise." Mixpanel says the data was last accessed in 2023 by "a legitimate employee account at Pornhub's parent company." Aylo declined to answer The Register's questions and said, "We stand by our statement." The Register reported that a source said the structure of the stolen data was consistent with a regular data export, and noted that the explanation, such as phishing or a disgruntled employee, is speculation. A later Pornhub update removed earlier references to Google and ChatGPT. Google said there was no indication of impact to Google.

So who is right about Pornhub is an open question. Nobody has published evidence that settles it.

## What is confirmed and what is not

- Confirmed (by the companies): a smishing attack on Mixpanel detected 8 November 2025; OpenAI user profile data exposed; SoundCloud data exposed in an ancillary dashboard incident.
- Claimed: ShinyHunters says it was behind the Mixpanel attacks and the Pornhub data theft.
- Disputed: whether the Pornhub data was taken from Mixpanel at all.
- Unknown: the total number of Mixpanel customers affected, and how the attacker got past Mixpanel's controls after the text message.

## Why this matters for cybersecurity

1. Vendors are part of your attack surface. OpenAI and SoundCloud did nothing wrong in their own networks, yet user data left through a supplier.

2. Analytics data is personal data. A name, email address, city and browser is enough to build a convincing phishing message.

3. Smishing bypasses email defences. Many companies filter email well but give little protection against texts to personal phones.

4. Breach attribution is contested. A victim, a vendor and an extortion group can each tell a different story, and the public cannot easily check.

5. Disclosure lags. Detection on 8 November led to public notice on 26-27 November, and customers were exposed to risk in the meantime.

## Lessons for companies

1. Keep a list of every third-party tool that receives user data, and what data it gets.

2. Send analytics vendors only the fields they need, and avoid names and emails where an ID will do.

3. Use phishing-resistant multi-factor authentication for staff, such as hardware keys, since SMS and one-time codes can be tricked.

4. Train staff to treat text messages asking for logins as hostile.

5. Require vendors to notify you quickly and in writing, and to share the affected dataset.

6. Delete old data, including data from former projects.

## Lessons for users

1. Expect targeted phishing after a vendor breach, especially messages that mention a real service you use.

2. Do not click links in unexpected emails or texts; go to the site directly.

3. If you are an API customer, review account activity and use multi-factor authentication.

4. Treat any claim of leaked browsing history with caution until a company confirms it.

## Frequently asked questions

### Was my ChatGPT conversation exposed?

No. OpenAI says chat content and prompts were not affected. The exposed data was profile and analytics information for users of its API platform.

### What is smishing?

Phishing by SMS text message.

### Did Mixpanel leak Pornhub data?

Pornhub says so. Mixpanel denies it and says the data was last accessed in 2023 through a legitimate employee account at Pornhub's parent company.

### Who is ShinyHunters?

An extortion group that steals data and threatens to publish it. Its claims about this incident are unverified.

## Conclusion

The Mixpanel incident shows how one phone text to an employee can ripple out to millions of people at other companies. It also shows how hard attribution is: even on the same data, the vendor and the customer disagree. What the incident clearly confirms is the need to treat suppliers as part of your own security.

## Sources

- GHacks, Mixpanel breach: https://www.ghacks.net/2025/11/28/mixpanel-a-data-analytics-provider-for-openai-has-suffered-a-breach/
- The Record, Pornhub and SoundCloud breaches: https://therecord.media/millions-impacted-pornhub-soundcloud-breaches
- The Register, Mixpanel denial: https://www.theregister.com/2025/12/16/mixpanel_breach_leak_denial/
- SecurityWeek, OpenAI user data exposed: https://securityweek.com/openai-user-data-exposed-in-mixpanel-hack
- BleepingComputer, Pornhub extorted: https://www.bleepingcomputer.com/news/security/pornhub-extorted-after-hackers-steal-premium-member-activity-data/amp/
- CSO Online: https://www.csoonline.com/article/4097488/openai-admits-data-breach-after-analytics-partner-hit-by-phishing-attack-2.html

*Note: Statements attributed to ShinyHunters are unverified claims.*
