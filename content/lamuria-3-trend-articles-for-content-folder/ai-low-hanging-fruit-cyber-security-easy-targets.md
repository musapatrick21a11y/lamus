---
title: "Why AI Makes Cyber Security's Low-Hanging Fruit Easier to Pick, and What to Do About It"
seo_title: "AI and Low-Hanging Fruit: Why Easy Cyber Targets Get Easier"
slug: "ai-low-hanging-fruit-cyber-security-easy-targets"
category: "Vulnerabilities & Security"
subcategory: "AI & Cloud Security Vulnerabilities"
region: "Global"
article_type: "Research and Analysis"
severity: "Informational"
author: "Research Team"
published: "2026-12-18"
featured: false
draft: false
description: "AI is cutting the cost of finding and exploiting weak spots: exposed edge devices, weak passwords, old systems. The 2026 evidence, the limits and quick wins."
tags:
  - AI cyber attacks
  - Low-hanging fruit
  - Edge devices
  - n-day exploits
  - Technical debt
---

*Figures are as of 18 December 2026 and come only from the sources listed at the end. "Confirmed" means stated by the organisation or researcher that did the work. "Self-reported" means a vendor's own research on its own product or tests, not independently verified. The Anthropic n-day study is self-reported by the company that develops the model it tested, and its stated limits are set out in the text.*

## Summary

"Low-hanging fruit" in security means a weakness that is cheap to find and cheap to use: an exposed login page, a reused password, an unpatched server, a forgotten device. AI does not create these weaknesses. According to the UK's National Cyber Security Centre, it has exposed "years of technical debt and the failure to implement even basic cyber protections". What AI changes is the economics. It cuts the skill, time and cost needed to find and exploit weak spots, so targets that were not worth an attacker's effort a year ago are now worth it. The 2026 evidence ranges from a low-skilled actor who used AI to breach more than 600 firewalls with weak passwords, to research showing AI can turn a patch into a working exploit in minutes. The same AI also gives defenders quick wins, covered at the end.

## Quick Facts

- 600+ FortiGate firewalls compromised in 55+ countries between 11 January and 18 February 2026 by a low-to-medium-skill actor using commercial AI. No firewall vulnerability was exploited. The actor used exposed management ports and weak, reused credentials without multi-factor authentication (AWS).
- 88% of incidents at large UK organisations began through four routes: exploiting public-facing applications, phishing, valid account misuse and exploiting remote services (NCSC, via ITPro).
- 14,090 confirmed vulnerabilities found by one AI system in 3,915 open-source projects in about two months, 99.4% previously unreported (Palo Alto Unit 42, self-reported).
- 90 hours, against about nine months, to examine foundational networking software using AI, finding 99 vulnerabilities for about $935 (Forescout, self-reported).
- Median time from CVE publication to confirmed exploitation fell from 120 days in 2025 to 80 days in H1 2026 (VulnCheck, via CSO).
- 67 million attack attempts in the UK in 2025 tied to a single old flaw in Hikvision IP cameras, about 20% of major intrusions detected (SonicWall, via TechRadar).

## What "Low-Hanging Fruit" Means, and What AI Changes

An attacker's choice of target depends on cost against reward. Hard targets need skill, time and custom tools. Easy targets need a scanner and a list of default passwords. AI changes three things, according to the sources reviewed:

1. Cost and skill. BCG's Vanessa Lyon says AI is "changing the economics of a hack". Major hacks once took hours to days, or about two weeks if complex, and often weren't worth pursuing. Attackers can now move faster or run many attacks in parallel. The NCSC says AI makes attacks "easier, faster, and cheaper to execute, and at greater scale".
2. What counts as easy. Forecasters expect more offensive activity against older, under-resourced systems that were previously too costly to attack (see [the 2027 trends article](/articles/cyber-security-trends-2027-what-to-expect/)).
3. How long you have. Faster patch-to-exploit and bulk discovery shrink the time between a flaw's appearing and its use.

The result is not a new class of attack. Sophos, citing Verizon, says AI-assisted tooling mostly reproduced known techniques, so the change is tempo and volume.

## Example 1: An Amateur, AI and 600 Firewalls

### What happened (AWS Security Blog, 20 February 2026)

- A Russian-speaking, likely financially motivated individual or small group with "low-to-medium baseline technical capability" compromised over 600 FortiGate devices across more than 55 countries between 11 January and 18 February.
- No FortiGate vulnerabilities were exploited. The actor used exposed management ports (443, 8443, 10443, 4443) and weak, reused credentials with single-factor authentication.
- The actor used at least two commercial AI services for tool development, attack planning, command generation and reporting. AI made a small team's output look like a much larger one.
- After access, the actor extracted configurations for credentials, used VPN access for reconnaissance, compromised Active Directory via DCSync and targeted Veeam backup servers, a possible precursor to ransomware.

### Why it matters here

- AWS says the actor "cannot compile custom exploits, debug failed exploitation attempts" and struggles to adapt. Where targets were patched or hardened, the actor moved on. One victim was described as "well-protected" with "no vulnerable exploitation vectors".
- That is low-hanging fruit in its plainest form: AI supplied the scale, and weak basics supplied the targets.

Caveat: Team Cymru linked the activity to CyberStrikeAI, an open-source AI security testing platform, but the Cloud Security Alliance note says attribution is disputed.

## Example 2: From Patch to Exploit in Hours

### The research (self-reported by Anthropic, 8 June 2026)

- Anthropic's Frontier Red Team tested whether AI models could turn publicly disclosed but still-unpatched flaws (n-days) into working exploits.
- Firefox JavaScript engine, 18 patches: its unreleased Mythos Preview model produced working proofs of concept for 14. The first took about 12 minutes, and 13 arrived within 40 minutes.
- Windows kernel, 21 local privilege-escalation bugs, no source code: it produced crash-triggering proofs of concept for 18 within six hours for about $2,200 in API credits, and eight full SYSTEM escalation chains for about $15,700 in total, roughly $2,000 each.
- Microsoft rated 14 of the 21 bugs "Exploitation Less Likely" or "Exploitation Unlikely". Mythos Preview made proofs of concept for 13 of them.
- Using Windows Autopatch timelines, about seven days pass before 90% of enrolled devices get a patch. Anthropic argues the exploit chains could have been built before most devices were patched, and says "N-hour is closer to the reality we now operate in."

### The limits Anthropic states

- Firefox tests used a standalone shell, not the full browser. Samples were small (18 and 21 bugs), with three trials per bug in most tests. Exploit development is one step of a campaign. Target discovery, delivery and evasion are not covered.

The real-world signs (Google Threat Intelligence Group, via CSO, 6 October 2026)

- High-risk exploits doubled, from 28 in 2025 to 75 in 2026. Monthly disclosures rose from 5,045 in January to 10,740 in August. Exploited zero-days rose only from 8 to 11 a month, which suggests the growth is in known flaws.
- A BeyondTrust command-injection flaw found by Hacktron AI was used in targeted campaigns within four days of disclosure, and six threat clusters were exploiting it within seven days.
- APT45, a North Korean state-linked group, sent thousands of prompts to Gemini to analyse known flaws and validate proof-of-concept exploits.
- Caveat: only 0.23% (about 1 in 431) of disclosed flaws were exploited, and GTIG warns automated CVE assignment may inflate the baseline.
- Another caveat: advisories do not disclose AI involvement, so AI-discovered flaws are hard to verify.

Sophos, citing VulnCheck, says about 29% of newly exploited vulnerabilities in 2025 were exploited on or before their CVE publication day. Verizon's DBIR 2026, as cited by Sophos, says the median time to fully patch a known-exploited flaw rose to 43 days from 32, and only 26% were fully remediated.

## Example 3: Discovery at Industrial Scale

### Palo Alto Unit 42 (self-reported, 4 August 2026)

- Its NOVA system analysed 3,915 open-source projects in about two months and reported 14,090 confirmed vulnerabilities, 99.4% previously unreported, 40% rated High or Critical.
- About 92% of findings were logic flaws, such as access control, path traversal and injection. Only about 8% were memory-corruption and similar issues that traditional fuzzing finds easily. This suggests AI reaches bugs that older tools missed.
- 5,421 were supply-chain findings, with about 1,300 dependency flaws producing more than 4,000 downstream exposures.
- The page itself promotes Palo Alto products, and one figure differs inside the page (14,005 against 14,090).

### Forescout (self-reported, 13 November 2026)

- AI-assisted analysis cut the time to examine foundational networking software from about nine months to 90 hours. It found 99 vulnerabilities across 10 widely used TCP/IP stacks, 66 of them new, 52% of the new ones rated high or critical.
- Cost: about $935.
- 54 findings were reported to vendors and only five had been fixed at publication.
- Siemens confirmed several building automation controllers run an affected stack. One discontinued wireless access point from a defunct company had seven flaws and no patch is likely.
- Forescout notes the findings often needed frontier models, budget and source code, and source code is often unavailable for embedded devices, which keeps exploitation harder.

What this means for low-hanging fruit: discovery gets cheaper, but repair does not. When the fix queue is slow, as the Forescout figure of five fixes out of 54 shows, discovered-but-unfixed flaws accumulate.

## Example 4: Old Flaws Keep Paying

- SonicWall's 2025 UK data (via TechRadar, 1 May 2026): 67 million attack attempts were tied to one vulnerability in widely deployed Hikvision IP cameras, first identified more than ten years ago, about 20% of all major intrusions detected across UK networks. Bots generated 36,000 scans per second.
- The same report says ransomware volume fell 87% in 2025 but the number of organisations compromised rose 20%. Ransomware appeared in 88% of small-business breaches against 39% at large enterprises. The page gives the 67 million figure as attempts, not confirmed compromises.
- Qualys (via [the 2027 trends article](/articles/cyber-security-trends-2027-what-to-expect/)) cites the NCSC's finding that most compromises exploit patches that were available but not deployed.

## Example 5: The Edge Is the Orchard's Lowest Branch

Firewalls, VPN gateways and load balancers face the internet, often lack endpoint monitoring and stay in service after vendor support ends. The Cloud Security Alliance note collects the figures:

- Verizon 2025 DBIR: edge devices and VPNs rose from 3% to 22% of exploitation targets, with only about 54% of their vulnerabilities fully remediated.
- Coalition 2026: policyholders with publicly exposed VPN login panels were three to four times more likely to have an incident. The paper says this does not prove causation.
- Verizon 2026 DBIR: vulnerability exploitation was the top initial access vector at 31% of breaches. Mandiant's M-Trends 2026 puts exploits at 32%, with mean time-to-exploit estimated at -7 days, meaning exploitation often comes before patches.
- FortiBleed: a joint FBI and Secret Service advisory cited 86,000+ compromised devices, with some owners locked out of their own firewalls (as cited by the CSA note).
- CSO, via GTIG: edge and security appliances made up 14% of exploited vulnerabilities.

The same CSA note says Veracode found 82% of organisations carry security debt, 60% critical, and treats unremediated weaknesses as a growing balance-sheet risk. It names Jaguar Land Rover (about £196 million in direct costs in one quarter) and Marks & Spencer (six-month pre-tax profit down to £3.4 million from £391.9 million) as severe-tail cases, not typical outcomes.

## Example 6: The Basics the NCSC Keeps Naming

- The NCSC's State of the Cyber Nation report (1 September 2025 to 31 August 2026): 1,831 incident reports, 337 needing NCSC support and 80 nationally significant. 88% of incidents at large organisations began through four routes (see Quick Facts).
- NCSC CEO Richard Horne says AI is not the root cause. It has exposed "years of technical debt and the failure to implement even basic cyber protections".
- Bridewell's Sam Thornton says longstanding weaknesses are "becoming more difficult to get away with" and finds it frustrating that default passwords and weak credentials still come up.
- CrowdStrike, cited by ITPro, says the China-linked Vapor Panda group used AI agents against 200+ organisations in at least 14 countries over 11 days.

## Example 7: Technical Debt as the Real Budget Line

BCG (19 November 2026) argues recent AI-enabled incidents exposed technical debt: outdated software, ageing infrastructure and systems that are hard to patch. It cites critical PHP vulnerabilities disclosed on 21 October that attackers tried to exploit days before fixes existed. The same flaws appear in [the 2027 trends article](/articles/cyber-security-trends-2027-what-to-expect/) as PHP2Shell.

- BCG and GLG surveyed 255 cyber and IT leaders: nine in ten said AI is changing how vulnerabilities are discovered and exploited, and 69% expected cyber budgets to rise above plan.
- About 90% of respondents at firms with fewer than 500 employees addressed their most critical issue within three days, against roughly 60% at firms with 10,000+ employees. BCG attributes this to technology and decision complexity more than size.
- Stefan Deutscher: "It still runs, but nobody knows why it runs, and nobody wants to touch it."
- Lyon: "The problem is not the cyber budget, the problem is actually the IT budget."
- Some legacy systems cannot be patched, and in manufacturing replacement may mean shutting down production.

## The Fruit That Hangs Lowest: A Checklist of Weak Spots

Based on the examples above:

1. Management interfaces open to the internet (AWS FortiGate case; CSA advice to move them off the internet).
2. Weak, reused or default passwords, and no multi-factor authentication on VPNs and edge devices (AWS, NCSC, Thornton).
3. Known-exploited vulnerabilities left unpatched on internet-facing systems (Verizon via Sophos: 26% fully remediated).
4. End-of-support devices and forgotten assets, such as discontinued access points and old cameras (Forescout, SonicWall).
5. Flat networks where one foothold reaches backups and Active Directory (AWS: DCSync, Veeam targeting).
6. Third-party and open-source dependencies (Unit 42: about 1,300 dependency flaws behind more than 4,000 downstream exposures).
7. Stolen credentials. Flashpoint says initial network access advertised for sale fell from $1,427 in 2023 to $439 in 2026 (see [the 2026 trends article](/articles/cyber-security-incidents-2026-increase-trends-statistics/)).
8. AI tools and agents with too many permissions. Check Point says 70% of agent skills it reviewed requested more credentials than needed (see [the 2027 trends article](/articles/cyber-security-trends-2027-what-to-expect/)).

## Where the Hype Stops

- AI did not make the FortiGate actor skilled. AWS says the actor cannot debug failed exploits and gives up on hardened targets.
- Forescout's discoveries often needed frontier models, budget and source code.
- Sophos, citing Verizon, says AI-assisted tooling mostly reproduced known techniques.
- Anthropic's own authors flag small samples and the gap between building an exploit and running a campaign.
- Sophos notes that the GTG-1002 AI-orchestrated campaign reported by Anthropic was doubted by some researchers.
- Only a small share of disclosed flaws are exploited (0.23% in GTIG's data), so prioritising by evidence of exploitation matters more than patching everything.
- Several of these studies are by vendors that sell related products.

## The Flip Side: Low-Hanging Fruit for Defenders

AI also makes some defensive work cheaper. Evidence from the pages:

- IBM (via Sophos): organisations using AI and automation across security close breaches about two months faster and spend nearly $2 million less.
- Forescout recommends vendors use AI-assisted static analysis in development, and that buyers ask for evidence of AI-assisted testing in procurement.
- Unit 42 argues for pairing faster discovery with faster protection through virtual patching, which is its own product and not independently verified.
- Mozilla moved Firefox dot releases to a roughly weekly cadence, and Anthropic recommends memory-safe languages such as Rust.
- Sophos recommends using AI for triage and summarisation, with analyst review.

### Sophos's quick wins for patching and response

- Prioritise patches by exploitation status, such as CISA's KEV list, and by internet exposure, not severity score alone.
- Set tiered deadlines with an emergency lane that has pre-approved change authority.
- Use compensating controls (virtual patches, WAF rules, disabling features, restricting management interfaces).
- After patching edge devices, hunt for prior compromise and rotate credentials.
- Pre-authorise automated containment, reserving human approval for high-impact actions.
- Require callback verification for help desk resets, phishing-resistant multi-factor authentication for privileged users, and out-of-band approval for payments.
- Keep immutable, offline backups and test restores.
- Assume a four-minute breakout and six-minute data theft when rehearsing. Those are the fastest times in ReliaQuest's 2026 data, as cited by Sophos.

## What to Do This Quarter

Ordered from cheapest to most work. The list draws on AWS, the NCSC, the CSA, Forescout, Sophos and BCG.

1. List everything facing the internet, including firmware and support status.
2. Close or restrict management interfaces. Move them off the public internet.
3. Turn on multi-factor authentication on VPNs, firewalls and admin accounts. Replace default and reused passwords.
4. Patch known-exploited flaws first, using KEV status and exposure.
5. Pre-approve an emergency change lane for internet-facing fixes.
6. Isolate backups and the backup servers' credentials from perimeter devices (the AWS actor targeted Veeam).
7. After patching edge devices, hunt for earlier compromise and rotate credentials.
8. Retire or isolate unsupported devices. The CSA note suggests a schedule modelled on CISA BOD 26-02: inventory in 3 months, remove unsupported devices in 12, complete removal in 18.
9. Define the "minimum viable company": the services you must keep or restore first, and test restoring them (BCG).
10. Put AI tools and agents on the same footing as any other system: owners, least privilege, logging.

## What We Do Not Know

1. How many attackers are using AI on easy targets. Advisories rarely disclose AI involvement (GTIG, via CSO).
2. Whether AI will keep widening what counts as easy, or defenders' use of AI will close the gap. Anthropic itself says it is exploring how models can help mitigate n-days.
3. How representative the self-reported studies are. Samples are small and come from the vendors selling related products.
4. The number of organisations exposed to the weaknesses listed above.
5. How many of Unit 42's and Forescout's findings will be fixed, and how fast.

## Frequently Asked Questions

### What does low-hanging fruit mean in cyber security?

Weaknesses that are cheap to find and exploit, such as exposed login pages, weak passwords and unpatched systems.

### Is AI making cyber attacks easier?

The NCSC says AI makes attacks "easier, faster, and cheaper to execute, and at greater scale". The evidence is strongest for scaling known techniques against weak targets.

### What is the best example of AI exploiting easy targets?

The AWS report of 600+ FortiGate devices compromised by a low-to-medium-skill actor using AI, through exposed management ports and weak credentials.

### Can AI turn a patch into an exploit?

Anthropic's self-reported research says its model did so for 14 of 18 Firefox patches and produced eight Windows privilege-escalation chains. The authors flag small samples and limits.

### Does AI make zero-days common?

Not according to the GTIG data in CSO. Exploited zero-days rose only from 8 to 11 a month, while overall exploitation rose faster.

### What should small businesses do first?

Close exposed management interfaces, use multi-factor authentication, patch internet-facing systems fast and test backups. Ransomware appeared in 88% of small-business breaches in SonicWall's UK data.

### Can defenders use AI to get easy wins?

Yes. IBM's data shows faster, cheaper breach handling with AI and automation. Human review is still advised for triage and high-impact actions.

## Sources

1. AWS Security Blog, "AI-augmented threat actor accesses FortiGate devices at scale", 20 Feb 2026. Used for: the 600+ firewall case, access method, actor profile, limits. https://aws.amazon.com/blogs/security/ai-augmented-threat-actor-accesses-fortigate-devices-at-scale
2. Anthropic Frontier Red Team, n-day research, 8 Jun 2026. Used for: patch-to-exploit results, costs, limits (self-reported). https://www.anthropic.com/research/n-days
3. CSO Online, Lucian Constantin, 6 Oct 2026. Used for: GTIG disclosure and exploitation data, VulnCheck times, BeyondTrust and APT45 examples. https://www.csoonline.com/article/4230247/ai-accelerates-n-day-attacks-as-flaw-disclosures-and-exploits-double.html
4. Palo Alto Unit 42, "The Frontier AI Vulnerability Burst", 4 Aug 2026. Used for: NOVA findings, logic-flaw share, supply-chain exposures (self-reported). https://unit42.paloaltonetworks.com/frontier-ai-vulnerability-burst/
5. Industrial Cyber, 13 Nov 2026, on Forescout Vedere Labs research. Used for: 90 hours, $935, 99 vulnerabilities, fix status. https://industrialcyber.co/reports/ai-tears-through-legacy-tcp-ip-stacks-exposing-vulnerabilities-across-critical-infrastructure-ot-and-iot-devices/
6. BCG, "AI Cyber Attacks Are Exposing Technical Debt", 19 Nov 2026. Used for: economics, survey, legacy systems, recommendations. https://www.bcg.com/publications/2026/ai-cyber-attacks-technical-debt
7. ITPro, on the NCSC's State of the Cyber Nation report. Used for: Horne quote, 88% four routes, incident numbers, Vapor Panda. https://www.itpro.com/security/ai-is-accelerating-a-cybersecurity-problem-many-organizations-already-had-what-cisos-need-to-know-from-the-ncscs-annual-report
8. TechRadar, Efosa Udinmwen, 1 May 2026, on SonicWall 2025 UK data. Used for: Hikvision flaw, 67 million attempts, small-business ransomware. https://www.techradar.com/pro/security/zombie-tech-continues-to-haunt-uk-networks-decade-old-vulnerabilities-fuel-67-million-attacks-exposing-outdated-insecure-systems-across-organisations-nationwide
9. Cloud Security Alliance research note, "Security Debt Comes Due". Used for: edge-estate figures, Veracode, Coalition, FortiBleed, financial cases, BOD 26-02 schedule. https://labs.cloudsecurityalliance.org/research/csa-research-note-security-debt-peripheral-estate-balance-sh/
10. Sophos, "Outrunning AI-enabled attacks". Used for: patching and response speed, quick wins, IBM savings. https://www.sophos.com/en-us/blog/outrunning-ai-enabled-attacks-closing-the-speed-gap-in-patching-and-incident-response
11. The 2026 incident trends and 2027 trends articles on this site, with their sources (Flashpoint, IBM, Check Point, SentinelOne). Used for: access prices, AI-saving figure, agent permissions, PHP2Shell.

Related coverage: [Cyber security trends in 2027](/articles/cyber-security-trends-2027-what-to-expect/) and [Cyber attacks in 2026](/articles/cyber-security-incidents-2026-increase-trends-statistics/).

*Note: The Unit 42 and Forescout studies are vendor research on topics tied to their products. Figures from the NCSC, GTIG, Verizon DBIR, Veracode, Coalition, VulnCheck, ReliaQuest and IBM reach this article through the secondary pages listed. Several sources show no clear publication date, and some figures are still moving.*
