---
title: "Phishing-Resistant MFA: Why Not All Multi-Factor Authentication Is Equal"
seo_title: "Phishing-Resistant MFA: A Plain-English Guide"
slug: "phishing-resistant-mfa-guide"
category: "Knowledge & Resources"
subcategory: "Cybersecurity Fundamentals"
region: "Global"
article_type: "Technical Tutorial"
author: "Research Team"
published: "2026-11-12"
featured: true
description: "Not all multi-factor authentication is equal. CISA ranks FIDO security keys and passkeys above SMS codes and push approvals. A plain-English guide."
tags:
  - MFA
  - Passkeys
  - FIDO
  - Authentication
  - Fundamentals
---

## Summary

A password alone is easy to steal, so most services offer a second proof of identity, called multi-factor authentication (MFA). But the methods differ a lot in strength. The US Cybersecurity and Infrastructure Security Agency (CISA) calls phishing-resistant MFA the most secure form and urges all organizations to adopt it as part of a zero trust approach.

**Key points**

- Any MFA is better than a password alone.
- SMS codes, authenticator-app codes and push approvals can all be defeated by phishing or by tricking the user.
- FIDO security keys and passkeys are designed so that a fake website cannot reuse the login.

## From weaker to stronger

| Method | How it works | Main weakness |
|---|---|---|
| SMS or voice code | A code is sent to your phone | Messages are not encrypted, and attackers can intercept them through telecom weaknesses or SIM swapping, or capture the code with a fake login page |
| Authenticator app code | An app shows a rotating code | Better than SMS, but a fake site can still trick you into typing the code |
| Push approval | You tap "approve" on your phone | Attackers can flood you with requests until you approve one ("push bombing"); number matching reduces this |
| FIDO/WebAuthn security key or passkey | A cryptographic login tied to the real website | Phishing-resistant |
| PKI smart card | A certificate-based login, such as a government smart card | Phishing-resistant, but needs certificate infrastructure |

## Two ways to understand it

**Plain explanation.** With a code, you are the messenger: a criminal's fake page asks for the code and passes it on. A passkey or security key does not hand anything over that can be reused. It only works with the genuine site.

**Technical explanation.** FIDO and WebAuthn use public-key cryptography. The credential is bound to the legitimate site's identity, so a look-alike domain cannot obtain a valid response. CISA's 2022 fact sheet called FIDO/WebAuthn the only widely available phishing-resistant option, and named PKI-based authentication as an alternative.

## What to do

1. List your most valuable accounts first. CISA names email, financial services, social media and online stores.
2. For those accounts, use a hardware security key where possible. CISA says passkeys are an acceptable alternative.
3. For less valuable accounts, use an authenticator app, then turn off SMS. Enrolling an app does not remove SMS automatically, and a leftover SMS option becomes an easy fallback for attackers.
4. If you cannot use phishing-resistant MFA yet, turn on number matching for push approvals. CISA treats it as a stopgap.
5. Organizations should report any system that cannot support MFA to senior leadership.

## Limits

**Analysis.** MFA does not stop every attack. Malware on a device or a stolen logged-in session can still give an attacker access. CISA's fact sheet dates from October 2022 and its mobile guidance from December 2024, so check CISA's current pages for updates.

## References and sources

Accessed 12 November 2026.

- CISA, "Implementing Phishing-Resistant MFA" fact sheet, October 2022: https://cisa.gov/sites/default/files/publications/fact-sheet-implementing-phishing-resistant-mfa-508c.pdf
- CISA, "More than a Password" (MFA): https://cisa.gov/MFA
- CISA, "Mobile Communications Best Practice Guidance", December 2024: https://cisa.gov/sites/default/files/2024-12/guidance-mobile-communications-best-practices.pdf
- Cybersecurity Dive, "CISA clarifies phishing-resistant MFA": https://cybersecuritydive.com/news/cisa-phishing-resistant-mfa/635763
- Infosecurity Magazine, "CISA Publishes Multi-Factor Authentication Guidelines to Tackle Phishing": https://www.infosecurity-magazine.com/news/cisa-mfa-guidelines-to-tackle/
- Infosecurity Magazine, "Where Organizations Fall Short with MFA": https://www.infosecurity-magazine.com/blogs/where-organizations-fall-short/
