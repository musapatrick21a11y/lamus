---
title: "ShinyHunters FBI Hack: Jobs Portal Breach Exposes Data on at Least 100,000 People"
seo_title: "ShinyHunters FBI Hack: 100,000+ People Exposed"
slug: "shinyhunters-fbi-jobs-portal-hack-100000-people"
category: "Cybersecurity Incidents"
subcategory: "Data Breaches"
region: "North America"
article_type: "Data Breach Investigation"
severity: "High"
author: "Research Team"
published: "2026-12-12"
featured: false
draft: false
description: "A lawmaker says ShinyHunters' September hack of the FBI jobs portal exposed data on at least 100,000 people. What was claimed, what the FBI says."
tags:
  - ShinyHunters
  - FBI
  - FBIJobs.gov
  - Jamie Raskin
  - PeopleSoft
---

*Developing story. The facts below are as of 12 December 2026 and come only from the sources listed at the end.*

## Quick Facts

- Victim: the FBI, through its recruitment site FBIJobs.gov
- Threat actor: ShinyHunters (the claimant)
- Intrusion: September 2026 (no exact date given in the sources reviewed)
- Group's public claim: 22 to 23 September 2026
- New figure: at least 100,000 people, per a letter from Rep. Jamie Raskin dated 9 or 10 December (the sources differ)
- Raskin and the FBI both say the final total will likely be significantly higher
- Who is affected: FBI employees and applicants, other law enforcement officers, and, per Raskin, clearance materials on White House staff, federal judges and congressional staff
- Separate incident: a November attack on the FBI's National Crime Information Center (NCIC), not shown to be linked

## What Happened

On 22 to 23 September 2026, ShinyHunters claimed it had breached the FBI. It defaced a subdomain of fbijobs.gov with the message "This site has been seized by ShinyHunters" and said it had taken data on a large number of agents and job applicants. The FBI said it was "aware of claims regarding unauthorized activity affecting FBIjobs.gov and is currently investigating."

On 9 or 10 December, Rep. Jamie Raskin (D-Md.), the ranking member of the House Judiciary Committee, wrote to FBI Director Kash Patel. His letter says the FBI told Congress that at least 100,000 people's personal information was compromised in the September attack. This is the first number from a source other than the hackers.

## Timeline

- March 2026: per the Al Jazeera/AP page, the FBI disclosed it was investigating suspicious activity on an internal system, and a pro-Iranian group hacked an account belonging to Patel. These are background and not connected to ShinyHunters in the pages I read.
- May 2026: the FBI publishes a FLASH report on ShinyHunters. SecurityWeek says it reportedly states the group exaggerates its access to pressure victims, uses swatting or threats against victims' families, and falsely claims to hold compromising photos or videos.
- June 2026: Oracle patches a PeopleSoft flaw. The Insurance Business page links the FBI breach to CVE-2026-35273 and notes the security community linked that flaw to ShinyHunters in June. BleepingComputer reports Raskin saying CISA ordered agencies to patch within three days.
- September 2026: the intrusion.
- 22 to 23 Sept: ShinyHunters goes public and gives the FBI one week to correct or remove the May report, or it will leak the data.
- Late Sept: BleepingComputer says a suspected member known as "Rey" was reportedly detained in Jordan and is cooperating with the FBI.
- 9 Oct: Patel announces the arrest of a suspected co-conspirator. Insurance Business credits Dutch partners who detained a teenager in Jordan.
- A month after the breach: per Raskin (BleepingComputer), the FBI and its contractor restored the systems on a different, still-vulnerable software version. The patch was applied only after the FBI discovered the breach.
- November 2026: the separate NCIC cyberattack. On 24 November Patel confirmed the investigation but declined to comment on attribution or what data was accessed.
- 9 to 10 Dec: Raskin's letter. He demands Patel testify before Congress by the end of the year.

## What ShinyHunters Claimed

All of the following is the group's own account, relayed by news outlets:

- It breached the FBI through FBIJobs.gov, then moved into FBI-managed AWS GovCloud infrastructure (BleepingComputer, to which the group spoke in September).
- It said it took 2 to 3 TB of data.
- It said it compromised Criminal Justice, HR and Medlink services, with data on nearly all FBI agents and applicants (SecurityWeek).
- It gave 404 Media a sample it said covered 5,000 FBI employees, with names, phone numbers and home addresses.
- Insurance Business lists the group's claim as including Social Security numbers, family contacts, employment records, and medical and psychiatric records, plus details of agents' assignments to sensitive roles.
- It said it first used a new zero-day in Oracle PeopleSoft.
- Its stated motive is the May FBI report, which it calls false. It denies swatting, denies contacting families, and denies being "sextortionists" or linked to The Com.

How much of this is verified: Reuters saw parts of the data and says it includes detailed job assignments, but the page does not say how Reuters verified it. 404 Media and others said some of the sample appears authentic, but its origin was unconfirmed (SecurityWeek). The 2 to 3 TB figure and the contents come from the hackers.

## What the FBI Has Said

- September: it is "aware of a cybercriminal enterprise group claiming a compromise of the fbijobs.gov portal." It had not determined whether the breach was at a third party or in its own systems.
- Later: BleepingComputer says the FBI attributed the cause to a third-party contractor-managed platform that had not installed a security update. That is the FBI's account as relayed there.
- To Congress: at least 100,000 people were affected, and the total will likely be significantly higher.
- On X, after Raskin's letter, its Rapid Response account said Raskin "may be misinformed," that the FBI notified Congress early, and that it "did not hide ANYTHING." PBS says the FBI also said Patel spoke personally with some lawmakers and offered briefings. The FBI did not directly address the claims about Patel's instructions or limited disclosures (BleepingComputer).

## What Raskin's Letter Alleges

These are a lawmaker's claims, which the FBI disputes in part:

- The breach was the result of "extreme negligence." The FBI knew of a software vulnerability and did not adequately fix it.
- Tens of thousands of affected people had not been notified when the FBI briefed Congress.
- Data includes personnel records of FBI agents and other federal, state and local officers, plus security clearance investigation materials on White House staff, federal judges and congressional staff.
- Patel told staff not to write anything down about the NCIC investigation and limited disclosures to affected law enforcement.
- He cites cuts to the FBI's cyber workforce and agents reassigned to immigration enforcement as context.

## Who Is Affected

Per the sources, and with the caveat that most of this is unverified:

- Current and former FBI employees, and job applicants (BleepingComputer)
- Other federal, state and local officers (Raskin, via AP and BleepingComputer)
- White House staff, federal judges and congressional staff: this comes from Raskin's description of clearance materials. The Reuters-based headline says "judges, White House staff", and BleepingComputer says whether the clearance materials were compromised as described is unanswered.
- The group's samples, per BleepingComputer, include employee home addresses, sensitive job assignments and information about family members.

## The NCIC Incident: a Separate Story

In November there was a cyberattack on the FBI's National Crime Information Center, a database of over 18 million records used by police nationwide. The FBI has not disclosed how it was breached or how far the intrusion went. BleepingComputer says there is no current indication it is connected to ShinyHunters or the September attack. The Insurance Business page, citing a New York Times report on US officials, links the NCIC hack to China. Beijing denied the allegation, and the link is unverified. It is treated here as a separate, unattributed incident.

## Who Is ShinyHunters?

From the sources reviewed: a cybercrime group the FBI's May FLASH report describes as a threat actor that often exaggerates its claims to extort victims. Its tactic in this case, publishing a claim, setting a deadline and demanding a retraction, fits that description, though the group says its threats are genuine. Earlier ShinyHunters coverage on this site includes [the original FBI jobs portal article](/articles/fbi-jobs-portal-breach-and-arrests/) and [the PeopleSoft zero-day campaign](/articles/peoplesoft-zero-day-cve-2026-35273-campaign/).

## What We Do Not Know

1. The final number affected. 100,000 is a floor.
2. Whether security clearance materials were compromised as described. Raskin's description is the only source.
3. Whether everyone affected has been notified.
4. How the attackers got in. Accounts differ: a PeopleSoft zero-day (the group's claim), an unpatched contractor platform (FBI, per BleepingComputer), and CVE-2026-35273 (linked by Insurance Business, with no path detailed).
5. Whether the group's claimed data matches what Raskin describes.
6. Whether the leak deadline was met and whether the data has been published. The sources do not say.
7. Whether Patel will testify.
8. How the NCIC breach occurred, and whether it is connected.

## Conflicts Between the Sources

- Date of Raskin's letter: BleepingComputer says 9 December, PBS says Wednesday (9 December), Insurance Business says 10 December.
- Date of the group's claim: Al Jazeera says it was made on Tuesday (22 September), and Insurance Business says 23 September.
- Arrests: BleepingComputer says "Rey" was reportedly detained in Jordan in late September. Insurance Business says Patel's 9 October announcement credited Dutch partners who detained a teenager in Jordan. BleepingComputer also says later reports linked another arrest, of a Canadian security executive, to the case. Nothing reviewed confirms this, so it is treated as unverified.
- The cause: ShinyHunters says zero-day, the FBI (per BleepingComputer) says an unpatched third-party platform.

## What Affected People Should Do

No official guidance for those affected was found in the sources, so these steps are general:

- Watch for a notification from the FBI or your agency. Do not respond to unsolicited messages that mention the breach.
- Expect targeted phishing and impersonation that uses real job or assignment details.
- If you are current or former law enforcement, consider a credit freeze and fraud alerts, and check your agency's security office for guidance.
- Be careful with any message claiming to be from the FBI, the hackers or a lawyer. Report approaches to your security office.

## Frequently Asked Questions

### Who is ShinyHunters?

A cybercrime group the FBI described in May as one that often exaggerates its claims to extort victims. It claimed this hack and says its threats are genuine.

### How many people were affected by the FBI jobs portal hack?

At least 100,000, per Raskin's letter citing the FBI. The total will likely be significantly higher.

### When did the FBI breach happen?

September 2026. ShinyHunters made its claim public on 22 to 23 September.

### Was the data really stolen?

The FBI told Congress that at least 100,000 people's personal information was compromised. The group's 2 to 3 TB claim has not been independently confirmed.

### Were judges and White House staff affected?

According to Raskin's letter, security clearance investigation materials on White House staff, federal judges and congressional staff were involved. The FBI has not confirmed this in the sources reviewed.

### Is the NCIC hack part of the same attack?

BleepingComputer says there is no current indication it is.

### Has anyone been arrested?

Reports say a suspected member was detained in Jordan and that Patel announced an arrest on 9 October. Details differ by source.

## Sources

- BleepingComputer, 10 Dec 2026: https://www.bleepingcomputer.com/news/security/shinyhunters-fbi-breach-exposed-sensitive-data-of-at-least-100-000-people/
- PBS NewsHour (AP), 10 Dec 2026: https://www.pbs.org/newshour/politics/fbi-portal-hack-compromised-personal-data-of-at-least-100000-people-lawmaker-says
- Insurance Business (citing Reuters): https://insurancebusinessmag.com/us/news/cyber/shinyhunters-fbi-breach-hits-100000-as-scope-widens-to-judges-white-house-staff-600679.aspx
- Al Jazeera (AP), 23 Sept 2026: https://www.aljazeera.com/news/2026/9/23/fbi-says-investigating-breach-of-very-sensitive-data-by-hackers
- SecurityWeek, 23 Sept 2026: https://securityweek.com/shinyhunters-claims-fbi-hack-demands-retraction-of-threat-report

*Note: The Reuters details come through Insurance Business, and FBI statements are as relayed by news reports. The CVE link, the China attribution of the NCIC attack and the later arrest report are unverified. This is a developing story, so check for new statements from the FBI, Raskin or the House Judiciary Committee.*
