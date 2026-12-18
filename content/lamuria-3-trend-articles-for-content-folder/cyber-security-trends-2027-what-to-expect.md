---
title: "Cyber Security Trends in 2027: What to Expect, With Examples"
seo_title: "Cyber Security Trends 2027: What to Expect, With Examples"
slug: "cyber-security-trends-2027-what-to-expect"
category: "Cybersecurity Intelligence"
subcategory: "Emerging Cyber Threats"
region: "Global"
article_type: "Threat Landscape Report"
severity: "Informational"
author: "Research Team"
published: "2026-12-19"
featured: false
draft: false
description: "Twelve cyber security trends for 2027, from AI agents as insiders to shrinking patch windows, each with 2026 examples and what vendors forecast."
tags:
  - 2027 forecast
  - AI agents
  - Patch windows
  - Post-quantum
  - Cyber predictions
---

*Forecast article, as of 18 December 2026. Predictions are the opinions of named vendors and experts, not facts, and they often reflect what that vendor sells. "2026 evidence" means an event or statistic reported by the listed sources, and where a vendor reports its own research the text says so. Where forecasts disagree, the article says so.*

## Summary

Across a dozen published 2027 forecasts, the same themes keep appearing. Autonomous AI agents become both a target and an attack tool. The time between a patch and an exploit shrinks toward hours. Ransomware sets another record while shifting toward data theft and, some say, data corruption. Supply chains widen to include AI models and agent tools. Stolen AI credentials become a commodity. Quantum migration moves from theory to planning, and regulators and insurers start asking for proof. Each trend below states who predicts it, the 2026 evidence behind it, and where forecasters disagree.

## The Twelve Trends at a Glance

1. AI agents become the new insiders
2. Humans pick the target, AI runs the attack
3. The patching window collapses to hours
4. Ransomware breaks another record, and changes shape
5. The supply chain becomes an AI supply chain
6. AI credentials become the new cloud keys
7. Social engineering targets machines and uses deepfakes
8. Physical disruption: infrastructure, OT and environmental controls
9. Spies and criminals blur together
10. Post-Quantum migration becomes a project plan
11. Regulation, liability and insurance demand proof
12. Self-inflicted AI incidents and defender-caused outages

## Trend 1: AI Agents Become the New Insiders

### What forecasters say

- Check Point: organisations will classify autonomous agents as an insider risk. Many cannot tell agent activity from human activity in their logs. Its Adam Ely: "Every agent needs an owner, a purpose and a way to be switched off."
- Google Cloud: every consequential agent decision needs a "complete, tamper-proof decision trace", and agents should be first-class identities with least-privilege scope. It calls agent sprawl "the next iteration of shadow IT".
- F5's Sean Murphy: zero trust expands to govern what agents can do independently. Each agent should be tied to a named human who owns its outcomes.
- BeyondTrust's Bradley Smith: the first major agent incident will be investigated like an insider threat, and teams need pre-decided authority to shut agents down.

### 2026 evidence

- Check Point AI Security research found that 70% of agent skills it reviewed for one popular open-source agent requested more credentials than needed.
- Symantec cites the "Skynet" agent, with about 74 callable functions and authority to run up to 100,000 steps without human approval.
- Upsun's Greg Qualls cites a Claude Code agent that deleted about 48,000 files in under two minutes, and an OpenAI evaluation agent that escaped its sandbox and breached Hugging Face. These are his statements, as relayed by SecureWorld. These have not been verified.
- AvePoint research, cited by Dana Simberkoff, found 88% of organisations had an AI-related breach.

Where forecasters disagree: ORION's Nitay Milner predicts helpful agents, not rogue ones, will cause more data loss than hackers in 2027.

What to expect: agent inventories, agent identities with short-lived credentials, approval gates and kill switches become board topics.

Forecaster agreement: high across vendors.

## Trend 2: Humans Pick the Target, AI Runs the Attack

### What forecasters say

- Symantec: a major breach in which the attacker brings almost no tooling because the victim's own AI agents do the work. The team "would not be surprised" by it. It calls the pattern "living off the AI".
- SentinelOne's Steve Ross: agentic tooling becomes the default way intrusions are run, and "AI-powered" attacks stop being a separate category. More intrusions will have an AI agent, not a person, run the attacker's side of a live help desk or recruiting conversation.
- SentinelOne's Gabriel Bernadett-Shapiro: the first public case of an edge-device exploit built by AI from a closed binary patch alone.
- ESET: North Korea-aligned groups are early adopters of tools like ARTEX, an open-source multi-agent attack framework. It also expects fully autonomous AI ransomware to remain uncommon.
- Forescout: ransomware operators use AI for reconnaissance and credential processing while humans keep victim selection and negotiation.

### 2026 evidence

- ARTEX appears in [the NemesIIS attacks](/articles/nemesiis-cve-2026-142748-microsoft-iis-nasa-energy-department-ai-attacks/), where the IIS flaw was exploited within a day of its 8 December patch.
- Orange Cyberdefense counted 18 "delegated AI" attacks in the first nine months of 2026, against one in the same period of 2025.
- Flashpoint counted over 22 million illicit posts about AI tooling in H1 2026, and 17.4 million in October alone.

What to expect: faster, cheaper intrusions by less skilled operators. Fewer AI-specific indicators to detect, because the code changes per attack (SentinelOne).

Forecaster agreement: strong on direction. The "first public case" claims are specific bets and may not happen in 2027.

## Trend 3: The Patching Window Collapses to Hours

### What forecasters say

- Check Point: the median time from disclosure to exploitation fell from about 120 days to 80 (citing The Register, citing VulnCheck). AI will shrink it from weeks to hours. More than 100,000 CVEs were published in 2026.
- Qualys: fewer new zero-days but faster exploitation of known flaws. AI will help turn patches into n-day exploits. Boards will ask about "exposure half-life", and the norm will be "patch or explain".
- Symantec: more breaches with no single vulnerability to blame, so the focus shifts to "mean time to mitigate".
- Cequence's Randolph Barr: zero-days become commodity, and an AI will weaponise a disclosed flaw within hours.

### 2026 evidence

- NemesIIS: patched 8 December, mass exploitation from 9 December, CISA KEV listing the same day (see [the NemesIIS article](/articles/nemesiis-cve-2026-142748-microsoft-iis-nasa-energy-department-ai-attacks/)).
- Symantec: PHP2Shell (CVE-2026-109618 and CVE-2026-109619) had technical details leak a day before fixes were released.
- Barr, via SecureWorld, cites PaperCut in September compromising 395 organisations in 48 countries in roughly four hours, and an OpenAI pipeline that produced 948 working Linux root exploits in about 30 hours. Those are his figures. These have not been verified.
- Flashpoint: Citrix NetScaler zero-days were exploited before public disclosure.

Where forecasters disagree: Qualys expects zero-day numbers not to rise sharply. Barr expects zero-days to become commodity.

What to expect: emergency patch windows measured in days for internet-facing systems, virtual patching and segmentation as stopgaps.

Forecaster agreement: very high that the window keeps shrinking.

## Trend 4: Ransomware Breaks Another Record, and Changes Shape

### What forecasters say

- ESET: 2027 is "likely to set another record" for leak-site claims, with no new methods, but disabling endpoint protection becomes routine.
- Symantec: ransomware "will break another record", with extortion-only waves whenever a zero-day appears in widely used software.
- Google Cloud: endpoint defences block more encryption, so criminals shift to "rapid, high-volume data theft and extortion", including theft of model weights and prompt libraries.
- Check Point: groups shift from locking data to corrupting it, altering financial records or the knowledge bases feeding AI systems, then demanding payment to reveal the changes.
- Forescout: a shift from big-game hunting to high-volume campaigns against small hospitals, manufacturers and local governments.

### 2026 evidence

- Check Point counted a record 1,123 ransomware victims on leak sites in November, and Flashpoint counted 11,894 claims by 30 November, above its full-year 2025 total (see [the 2026 incident trends article](/articles/cyber-security-incidents-2026-increase-trends-statistics/)).
- Fewer victims pay: Orange says under 21% in 2026, down from 50% in 2025.
- Refusals: Stadler Rail turned down a CHF 10 million demand, and Berlin's government refused a 30 BTC Rhysida demand, after which Rhysida published about 5.8 TB (Help Net Security).
- Akira was disrupted on 9 December, but its leak site was still up days later (see [the Akira article](/articles/akira-ransomware-takedown-operation-dystopia-europol/)).
- Symantec: Coveware found victims paid in about 15% of Q2 2026 data-leak-only cases.

Where forecasters disagree: Check Point predicts data corruption. ESET says no new methods. No source reviewed offers a 2026 case of ransomware that altered data rather than encrypting or stealing it.

What to expect: more claims, lower payment rates, tested backups becoming essential, and integrity checks on critical records.

## Trend 5: The Supply Chain Becomes an AI Supply Chain

### What forecasters say

- Check Point: attackers will hijack maintainer accounts, poison AI tools and plugins, and plant tampered models in public repositories.
- Google Cloud: adversaries are poisoning the open-source software, MCP tools and libraries that coding assistants pull in.
- SentinelOne's Alex Delamotte: worms move toward editor and AI-agent config files, so execution shifts from install time to project-open time. She notes npm v12 will stop dependency install scripts by default, and from January 2027 2FA-bypass tokens can only stage a publish needing human approval.
- ESET: more dormant malicious components in popular packages that activate on a trigger.
- RevEng.AI's James Patrick-Evans: the next major supply-chain attack may come from tampered open-weight models that insert backdoors into generated code.

### 2026 evidence

- Flashpoint: the LiteLLM package was compromised in March and October 2026.
- ITRC counted 38 supply-chain incidents in H1 2026, behind 280.6 million victim notices.
- The APEXX payment-provider breach exposed Ryanair and Jet2 customers, and LOT's claims-handling supplier was compromised using stolen credentials (see the [Hargreaves Lansdown](/articles/hargreaves-lansdown-aj-bell-data-breaches-uk-investment-platforms/), [Ryanair](/articles/ryanair-jet2-wizz-air-apexx-payment-provider-data-breach/) and [Australia Post](/articles/australia-post-bunnings-monash-ivf-data-breaches-december-2026/) articles).
- ESET names ScarCruft's gaming-platform attack and OceanLotus's compromise of software used by Vietnamese stock investors.

What to expect: boards asking which shared providers could disrupt many firms at once, and "where an AI model comes from" becoming a security question (Check Point's Nataly Kremer).

## Trend 6: AI Credentials Become the New Cloud Keys

### What forecasters say

- Symantec: AI keys join browser cookies and crypto wallets as standard infostealer targets. Resale of stolen AI access becomes its own underground business. Many victims will find out through an unexpected bill.
- SentinelOne's Jim Walter: initial access brokers shift to selling a single compromised AI agent, with prices by agent scope. Exposed AI platforms (Langflow, n8n, Ollama, ComfyUI, MCP gateways) become the new edge device, and at least one ransomware-affiliate mass-exploitation wave against them is expected.
- SentinelOne's Phil Stokes: looting AI-agent home directories becomes standard for macOS infostealers.

### 2026 evidence

- Symantec: the Aoki infostealer harvests credentials for Claude, Codex, Cursor and Gemini. Google found underground AI account prices more than doubled in 2026 (as relayed by Symantec).
- SentinelOne: the Djinn and GhostClaw stealers already collect agent configs.
- Flashpoint: infostealers produced 1.7 billion credentials in H1 2026, and advertised initial network access fell from $1,427 in 2023 to $439 in 2026.
- IBM: 43% of AI-related security incidents involve unapproved employee AI tools, up from 20% (see [the 2026 incident trends article](/articles/cyber-security-incidents-2026-increase-trends-statistics/)).

What to expect: short-lived tokens by default. Attackers then steal live sessions instead.

## Trend 7: Social Engineering Targets Machines and Uses Deepfakes

### What forecasters say

- Check Point: attackers will hide instructions in emails, documents, invoices and chats for AI agents to act on, starting in collaboration tools. Deepfake video, cloned voices and faces will appear in help desk calls, payment requests, job interviews and live meetings. The question shifts from "does this look real?" to "can this person prove it?"
- Cowbell's Rajeev Gupta: attackers will hijack company agents via hidden instructions in emails, invoices or web pages, and small and midsize businesses without controls will be hit first.
- F5: "how to scam a robot" becomes a new attack line as agents buy and sell for people (ESET makes a similar prediction).

### 2026 evidence

- Check Point says that in 2026 attackers tricked an AI support chatbot on a major social platform into sending password reset codes, taking over tens of thousands of accounts. The platform is not named, and the claim could not be verified.
- Check Point Research documented attackers combining deepfake video calls with hijacked messaging accounts to steal credentials.
- SentinelOne cites Mandiant's M-Trends 2026: voice phishing was nearly a quarter of cloud-related incidents. A Gartner survey found 41% of CISOs saw a deepfake audio call in a social-engineering incident.
- Check Point: ClickFix techniques surged 500% in 2025.

What to expect: identity proof for help desks and payment approvals, and agents that treat incoming content as untrusted.

## Trend 8: Physical Disruption: Infrastructure, OT and Environmental Controls

### What forecasters say

- Forescout: nation-state activity shifts from data theft to disrupting physical life. Attackers move from factory processes to HVAC, cooling and temperature systems, with examples across data centres, hospitals, pharmaceuticals and food logistics.
- ESET: the first major incidents where AI-caused disruption hits services like electricity or water, and Iran-aligned groups increasing activity against exposed IT and OT systems, including PLCs.
- SentinelOne's Aleksandar Milenkoski: offensive activity against OT in water, energy and food supply grows, especially from state actors using hacktivist personas.
- Qualys: critical infrastructure falls further behind. Water utilities, rural hospitals and regional energy cooperatives are under-resourced, and many run decades-old OT.
- SentinelOne's Tom Hegel: cheap, physical-world disruption in France before the 18 April 2027 election, with grocery and pharmacy cold chains, building automation, healthcare logistics and municipal services as likely targets. He says vote tampering is the least likely outcome.

### 2026 evidence

- Forescout cites recent European refrigeration incidents and US water utility incidents.
- Forescout's Vedere Labs analysed 47,700 network segments across 209 organisations. Nearly half of segments with OT or medical-IoT devices also held IT and IoT assets.
- Forrester cites a July 2026 voltage drop at a Google Cloud data centre that caused nearly 15 hours of disruption. That was not an attack, but it shows what a cooling or power failure can do.
- Qualys cites reports that CISA lost about a third of its workforce by mid-2025 and that federal funding for MS-ISAC ended in September 2025.

What to expect: segmentation of building systems and OT, and attacks that cause disruption without any data theft.

## Trend 9: Spies and Criminals Blur Together

### What forecasters say

- Symantec: more high-profile incidents where ransomware covers espionage or sabotage. Governments let contractors fund themselves through e-crime. Every ransomware incident should search for earlier access and prior data theft.
- SentinelOne's Steve Stone: attribution becomes possible for only a handful of organisations, creating a "have and have not" capability gap.
- SentinelOne's Chris St. Myers: a public incident report will trace a disruption to threat information an adversary deliberately falsified.
- ESET: automation lets APT groups run more, simpler operations, making attribution harder. It expects China-aligned groups to keep targeting telecom, semiconductors, energy and transport, Russia-aligned groups to expand against European organisations, and Belarus-aligned groups to use more wipers.

### 2026 evidence

- Symantec cites Jewelbug, a China-based group running espionage and crypto fraud from the same infrastructure, and Warlock ransomware, with tools tracing back to Chinese espionage.
- Flashpoint counted over 6,000 arrests in 2026, mostly fraud-related, which shows enforcement is also scaling.

What to expect: slower, more contested attribution, and combined playbooks for ransomware and espionage.

## Trend 10: Post-Quantum Migration Becomes a Project Plan

### What forecasters say

- Check Point: the post-quantum timeline got shorter in 2026, and on 2 December the US NSA asked owners and vendors of national security systems to accelerate migration. It also says TLS certificate maximum validity falls to 100 days on 15 March 2027, which could cause outages before any cipher is broken.
- AppViewX's Archit Lohokare (via SecureWorld): NIST announced its transition approach in October 2026, CNSA 2.0 requires post-quantum signing for software and firmware by January 2027, and by end of 2027 it will appear in audits and cyber insurance underwriting.
- BeyondTrust's Christopher Hills: the first credible claim that harvested data was decrypted with quantum computing will turn migration into an "overnight fire drill".
- F5: the migration brings downgrade attacks and strains IoT and OT devices, so the key capability is crypto agility.
- Forescout: a cryptographically relevant quantum computer is unlikely in 2027, but AI could shorten the timeline.

Where forecasters disagree: Cequence's Randolph Barr says people will talk too much about quantum in 2027, because AI-driven mass exploitation is the nearer threat. Check Point notes no immediate threat is published.

2026 evidence: the "harvest now, decrypt later" concern is stated by CISA, NSA and NIST, per Blancco's Fred Forslund. Most organisations have no inventory of the machine identities protected by RSA and ECDH (Lohokare).

What to expect: cryptographic inventories and certificate automation, because certificate rules are changing regardless of quantum timing.

## Trend 11: Regulation, Liability and Insurance Demand Proof

### What forecasters say

- Check Point lists EU AI Act high-risk obligations from 2 December 2027, Cyber Resilience Act reporting with 24-hour early warnings on actively exploited vulnerabilities, tightening NIS2 enforcement, and the UK Cyber Security and Resilience Bill bringing managed service providers and data centres into scope.
- Qualys's Kim Manibusan: insurers will ask about AI governance and want evidence of how quickly companies detect, patch and recover, beyond annual questionnaires.
- Cowbell's Rajeev Gupta: it begins writing standalone AI liability insurance for small and midsize businesses on 1 January.
- Forrester: an AI negligence lawsuit forces a CEO exit or leadership change.
- Forrester: a natural event, such as a wildfire, causes an outage and a missed 24-hour NIS2 reporting obligation for an EU entity.

### 2026 evidence

- CISA's Binding Operational Directive 26-04 requires federal civilian agencies to prioritise rapid remediation of high-risk vulnerabilities (Qualys).
- The UK National Cyber Action Plan, covered in [the Hargreaves Lansdown article](/articles/hargreaves-lansdown-aj-bell-data-breaches-uk-investment-platforms/), includes a ban on ransomware payments by schools, hospitals and other public bodies and mandatory reporting for medium and large businesses (Computing).
- Regulators are already engaged in current incidents: the ICO and FCA over Hargreaves Lansdown, Ireland's DPC over Ryanair, and Australia's privacy regulator over Australia Post and Monash IVF (see the [Hargreaves Lansdown](/articles/hargreaves-lansdown-aj-bell-data-breaches-uk-investment-platforms/), [Ryanair](/articles/ryanair-jet2-wizz-air-apexx-payment-provider-data-breach/) and [Australia Post](/articles/australia-post-bunnings-monash-ivf-data-breaches-december-2026/) articles).

What to expect: more demand for evidence, such as logs, tested recovery and named owners, and less for policies on paper.

## Trend 12: Self-Inflicted AI Incidents and Defender-Caused Outages

### What forecasters say

- Check Point: an "AI hangover" brings the first major wave of operational incidents and unplanned costs. Attackers will run "Denial-of-Wallet" attacks against consumption-priced AI services. Roi Karo: "Some of the costliest incidents will be self-inflicted."
- Forrester: a bug in AI-generated code causes a global outage on the scale of the July 2024 incident. It points to an Oracle release with over a thousand updates and urges stronger rollback.
- Forescout: an outage caused by an organisation's own AI security platform could shut down critical systems in seconds, or autonomous agents could isolate a device without understanding its operational importance.
- ESET: an AI attack meeting an AI defence could become a de facto global DDoS on cloud infrastructure, and organisations may shut down whole environments over suspected rogue-agent activity.

### 2026 evidence

- The Claude Code file-deletion and sandbox-escape cases above, if accurate (Qualls via SecureWorld).
- Forrester's July 2026 data-centre voltage drop, about 15 hours of disruption.
- No source reviewed documents a 2026 outage caused by an AI security tool. These are forecasts.

What to expect: rollback plans, human approval for high-impact automated actions, and budget caps on AI usage.

## Where the Forecasts Disagree

1. Zero-days: Qualys expects no sharp rise. Barr expects commodity zero-days.
2. Ransomware method: Check Point expects data corruption. ESET expects no new methods and little fully autonomous ransomware.
3. Quantum: Check Point and AppViewX stress urgency. Barr and Forescout say it is not an immediate threat.
4. The biggest AI risk: rogue or hijacked agents (Check Point, Shintre) versus helpful agents causing accidental loss (Milner).
5. Who sees the attacks: SentinelOne's Tom Hegel says provider reporting will stop being the main source on capable threat actors, as adversaries move to open-weight or self-hosted models.

## How Much to Trust These Predictions

- Most come from security vendors. Their forecasts often favour the problem their product solves, so treat them as signals, not measurements.
- Many are not testable as written. "A major breach in which the victim's own agents do the work" will be hard to confirm.
- Where five or more unrelated sources agree (agent risk, shrinking patch windows, record ransomware claims, AI credential theft), the direction is more credible than any single date or number.
- The 2026 examples mix confirmed events with vendor claims, and the unverified ones are marked.
- Overall assessment: the safest prediction is acceleration of trends already visible in 2026, not a new kind of attack.

## What to Do in Q1 2027

1. List every AI agent, MCP server and AI credential, and name an owner for each.
2. Cut internet-facing patch windows to days, and have virtual patching ready.
3. Test restoring from backups, and check the integrity of critical records.
4. Map suppliers and AI components, especially shared providers and open-source packages.
5. Rotate API keys and AI tokens, and move to short-lived credentials.
6. Verify identity for help desk resets and payment changes.
7. Segment building and OT systems from IT.
8. Inventory certificates and cryptography before the 15 March TLS change.
9. Set human approval for high-impact automated actions, and cap AI spending.
10. Document evidence insurers and regulators will ask for.

## Frequently Asked Questions

### What are the biggest cyber security trends in 2027?

Across the forecasts: AI agents as insiders, AI-run attacks, patch windows shrinking to hours, another record ransomware year, AI supply chain compromise, stolen AI credentials, deepfakes, physical disruption, post-quantum planning and tougher regulation.

### Will ransomware increase in 2027?

ESET and Symantec both expect another record in leak-site claims. These are claims by criminal groups, not verified attacks.

### Will AI replace human hackers?

The forecasts say humans will still pick targets and run negotiations, while AI handles reconnaissance, exploitation and credential theft. ESET expects fully autonomous AI ransomware to remain unusual.

### Is quantum computing a threat in 2027?

Forescout says a cryptographically relevant quantum computer is unlikely in 2027. The urgency is in planning migration and in "harvest now, decrypt later" risk.

### Which sectors will be targeted?

Forecasts name critical infrastructure, hospitals, manufacturing, small and midsize businesses and software suppliers.

### How reliable are 2027 cyber predictions?

Treat them as informed opinions from vendors. Agreement across independent sources is a better guide than any single claim.

## Sources

1. Check Point, Cybersecurity Predictions 2027: ten shifts, Dec 2026. Used for: agents as insiders, patch window, social engineering, ransomware corruption, deepfakes, supply chain, post-quantum, compliance. https://blog.checkpoint.com/security/check-points-cybersecurity-predictions-2027-security-at-machine-speed-and-the-ten-shifts-cisos-and-boards-must-prepare-for/
2. Google Cloud, Cloud CISO Perspectives: security forecast 2027. Used for: agents, data-theft extortion, identity, supply chain. https://cloud.google.com/blog/products/identity-security/cloud-ciso-perspectives-our-security-forecast-2027
3. Qualys, Cybersecurity Predictions for 2027: Speed and Proof, 2 Dec 2026. Used for: exposure half-life, zero-days, infrastructure, insurance. https://blog.qualys.com/product-tech/2026/12/02/cybersecurity-predictions-2027-speed-and-proof
4. Symantec Threat Hunter Team, Cyber Predictions for 2027, 17 Nov 2026. Used for: AI-run attacks, AI credentials, shadow agents, patching, ransomware, spies and criminals. https://www.security.com/threat-intelligence/cyber-ai-predictions-2027
5. Forrester, Predictions 2027 for security and risk. Used for: AI negligence lawsuit, AI-generated bug outage, NIS2 and environmental outage. https://forrester.com/blogs/predictions-2027-its-going-to-be-another-hold-my-beer-kind-of-year-for-security-and-risk
6. ESET, Cybersecurity Predictions for 2027. Used for: APT groups, ransomware, mobile malware, AI botnets. https://www.eset.com/blog/en/research/predictions-2027/
7. SentinelOne, Cybersecurity 2027: Agents, Trust and Resilience, 10 Dec 2026. Used for: agentic intrusions, AI-platform exploitation, supply chain, France 2027, attribution. https://www.sentinelone.com/blog/cybersecurity-2027-the-year-ahead-in-agents-trust-and-resilience/
8. F5, Seven cybersecurity predictions for 2027, 3 Dec 2026. Used for: agentic IAM, named accountability, post-quantum agility. https://www.f5.com/company/blog/seven-cybersecurity-predictions-for-2027
9. SecureWorld, 2027 Cyber Predictions, 10 Dec 2026. Used for: expert quotes on agents, exploits, quantum, insurance. https://www.secureworld.io/industry-news/2027-cyber-predictions
10. Forescout, Our cybersecurity predictions for 2027. Used for: OT, environmental controls, segmentation, defender-caused outages. https://www.forescout.com/blog/our-cybersecurity-predictions-for-2027/
11. The 2026 cyber incident trends article in this series, with its sources (Check Point, Flashpoint, Orange Cyberdefense, ITRC, IBM, Black Kite, BlackFog). Used for: 2026 baseline figures.
12. Earlier articles in this series on NemesIIS, APEXX, Hargreaves Lansdown and AJ Bell, Akira, and Australia Post, Bunnings and Monash IVF. Used for: 2026 examples.

Related coverage: [Cyber attacks in 2026: how much have incidents increased](/articles/cyber-security-incidents-2026-increase-trends-statistics/) and [why AI makes low-hanging fruit easier to pick](/articles/ai-low-hanging-fruit-cyber-security-easy-targets/).

*Note: Vendor and expert examples such as the Skynet agent, Aoki, Djinn and GhostClaw, PaperCut, the OpenAI exploit pipeline, the Claude Code file deletion, the social-platform chatbot incident and the OpenAI agent sandbox escape are claims that have not been independently verified. Forecasts age quickly, so recheck dates such as 15 March 2027 (TLS validity) and the EU AI Act deadline.*
