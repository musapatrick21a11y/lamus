// Single source of truth for navigation AND page content.
// Menu and submenu names are exact. Change SITE.name to rename the brand.
export const SITE = {
  name: 'Lamuria Cyber Security',
  short: 'LAMURIA',
  brand: 'Lamuria',
  homeTitle: 'Lamuria Cyber Security | Kenya and Global Cyber Intelligence',
  sub: 'CYBER SECURITY',
  tagline: 'Global Cybersecurity Intelligence and Research',
  url: 'https://lamuria-cyber-security.pages.dev',
};
const slug = (t) => t.toLowerCase().replace(/&/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const mk = (key, title, blurb, items) => ({
  key, title, blurb,
  href: key === 'home' ? '/' : `/${key}/`,
  items: items.map(([t, d, f]) => ({ title: t, desc: d, focus: f.split(';'), slug: slug(t), href: `/pages/${key}/${slug(t)}/` })),
});
export const SECTIONS = [
  mk('home', 'HOME', 'Start here for the latest intelligence, alerts and research.', [
    ['Platform Overview', 'What this platform is, who it serves, and how its intelligence, research and resources fit together.', 'Platform scope;Audiences served;How to navigate'],
    ['Latest Updates', 'The newest intelligence, vulnerability notes, incident reports and publications, in the order they were published.', 'Newest first;All categories;Filter by region'],
    ['Featured Research', 'Editor-selected investigations, technical analyses and reports worth reading in full.', 'In-depth studies;Technical reports;Editor’s picks'],
    ['Critical Security Alerts', 'Urgent vulnerabilities and active threats, each marked with a severity level and a recommended action.', 'Severity levels;Active exploitation;Recommended actions'],
    ['Trending Cybersecurity Topics', 'The threats, technologies and incidents drawing the most attention from defenders right now.', 'Rising threats;Popular tags;Related coverage'],
  ]),
  mk('intelligence', 'CYBERSECURITY INTELLIGENCE', 'Threat intelligence from Kenya, Africa and every other region, with sources shown.', [
    ['Global Threat Intelligence', 'Analysis of threat activity across Europe, North America, Asia, the Middle East, South America and Oceania.', 'Regional trends;Campaign tracking;Sector targeting'],
    ['Kenya & Africa Cyber Intelligence', 'Threat reporting focused on Kenya, East Africa and the wider continent, written for regional defenders.', 'Kenya and East Africa;Continental trends;Regional context'],
    ['Malware & Ransomware Intelligence', 'Technical profiles of malware families and ransomware operations, with behavior and defensive guidance.', 'Family profiles;Behavior analysis;Detection guidance'],
    ['Cybercrime & Threat Actors', 'Documented activity of criminal groups and state-linked actors, with attribution handled cautiously.', 'Actor profiles;Tactics and techniques;Attribution confidence'],
    ['Emerging Cyber Threats', 'Early signals of new attack techniques, technologies and risks before they become widespread.', 'New techniques;Early warnings;Horizon scanning'],
  ]),
  mk('vulnerabilities', 'VULNERABILITIES & SECURITY', 'Vulnerability analysis, exploitation status and patch guidance linked to official sources.', [
    ['Common Vulnerabilities (CVE)', 'Entries and analysis for publicly catalogued vulnerabilities, linked to official CVE records.', 'CVE records;Severity scores;Affected products'],
    ['Zero-Day Vulnerabilities', 'Flaws exploited before a fix exists, with exploitation status and interim mitigations.', 'Exploitation status;Interim mitigations;Disclosure timeline'],
    ['Software & Hardware Vulnerabilities', 'Weaknesses in applications, operating systems, firmware and devices, and how to reduce exposure.', 'Applications and OS;Firmware and devices;Exposure reduction'],
    ['AI & Cloud Security Vulnerabilities', 'Security flaws in AI systems and cloud platforms, from misconfiguration to model-specific attacks.', 'Cloud misconfiguration;AI model risks;Shared responsibility'],
    ['Security Advisories & Patches', 'Vendor advisories and patch guidance gathered in one place, with links to the original notices.', 'Vendor notices;Patch guidance;Update priority'],
  ]),
  mk('incidents', 'CYBERSECURITY INCIDENTS', 'Documented attacks and breaches, with confirmed facts kept apart from reported claims.', [
    ['Data Breaches', 'Investigations into confirmed and reported breaches, separating verified facts from claims.', 'What was exposed;Verified facts;Notification status'],
    ['Ransomware Attacks', 'Reports on ransomware incidents covering the attack path, operational impact and recovery.', 'Attack path;Operational impact;Recovery lessons'],
    ['Global Cyberattack Reports', 'Documented cyberattacks from around the world, with timelines and technical analysis.', 'Incident timelines;Attack techniques;Regional spread'],
    ['Kenya & Africa Cyber Incidents', 'Incidents affecting organizations in Kenya and across Africa, documented from primary sources.', 'Local incidents;Sector impact;Source references'],
    ['Critical Infrastructure Attacks', 'Attacks on energy, transport, health, finance and telecommunications systems and their wider consequences.', 'Essential services;Cascading impact;Resilience measures'],
  ]),
  mk('research', 'RESEARCH & PUBLICATIONS', 'Long-form research, technical analysis and periodic reports.', [
    ['Cybersecurity Research Papers', 'Independent and academic papers on cybersecurity, summarized for readers and linked to full sources.', 'Paper summaries;Methods used;Source links'],
    ['Technical Research & Analysis', 'Hands-on technical studies, from malware reverse engineering to protocol and system analysis.', 'Reverse engineering;Lab findings;Reproducible steps'],
    ['Cyber Threat Landscape Reports', 'Periodic assessments of the threat environment by region, sector and attack type.', 'Regional views;Sector views;Trend comparison'],
    ['Vulnerability Research', 'Research into how vulnerabilities arise, are found and are fixed.', 'Discovery methods;Root causes;Fix analysis'],
    ['Annual & Quarterly Reports', 'Scheduled reports that summarize a period of cybersecurity activity with data and findings.', 'Yearly reviews;Quarterly updates;Data and charts'],
  ]),
  mk('resources', 'KNOWLEDGE & RESOURCES', 'Explainers, frameworks and tools for readers at every level.', [
    ['Cybersecurity Fundamentals', 'Clear explanations of core security concepts for beginners, and a refresher for professionals.', 'Core concepts;Common threats;Good practice'],
    ['Security Frameworks & Standards', 'Guides to frameworks and standards such as NIST and ISO, and how organizations apply them.', 'Framework guides;Compliance basics;Adoption steps'],
    ['Cybersecurity Tools & Technologies', 'Overviews of security tools and technologies, what they do and when to use them.', 'Tool categories;Use cases;Selection criteria'],
    ['Data Protection & Privacy', 'Practical guidance on protecting personal data and meeting privacy obligations in Kenya and beyond.', 'Legal basics;Handling personal data;Breach duties'],
    ['AI & Cybersecurity', 'How AI is changing both attack and defense, with plain explanations and technical detail.', 'AI-driven attacks;AI for defense;Risk management'],
  ]),
  mk('services', 'SERVICES', 'Professional services built on the platform’s research.', [
    ['Cybersecurity Research Services', 'Commissioned research on threats, sectors or technologies, delivered as a documented report.', 'Scoping;Method;Report delivered'],
    ['Threat Intelligence Services', 'Tailored intelligence briefings on threats relevant to your sector and region.', 'Custom briefings;Sector focus;Regular updates'],
    ['Vulnerability Assessment Services', 'Structured identification and prioritization of weaknesses in your systems and software.', 'Asset review;Prioritized findings;Fix guidance'],
    ['Cybersecurity Consulting', 'Advice on security strategy, policy and risk for organizations at any stage of maturity.', 'Risk review;Policy support;Roadmaps'],
    ['Security Awareness & Training', 'Training that helps staff and leaders recognize and respond to common cyber threats.', 'Staff training;Leadership briefings;Practical exercises'],
  ]),
  mk('about', 'ABOUT US', 'Who we are, how we work and how to reach us.', [
    ['About the Organization', 'Who runs the platform, what it does, and how it is governed.', 'Who we are;What we do;Governance'],
    ['Mission & Vision', 'Why the platform exists and the future of cybersecurity knowledge it works toward.', 'Mission;Vision;Principles'],
    ['Research Methodology', 'How information is collected, cross-checked and analyzed before publication.', 'Source gathering;Cross-checking;Analysis standards'],
    ['Editorial & Verification Policy', 'The rules for separating confirmed facts from claims, and for correcting mistakes.', 'Fact labels;Corrections;Source rules'],
    ['Contact Us', 'Send a question, a tip, a correction or a service inquiry.', 'Questions and tips;Corrections;Service inquiries'],
  ]),
];
export const CONTACT_HREF = '/pages/about/contact-us/';
export const ALERTS_HREF = '/pages/home/critical-security-alerts/';
