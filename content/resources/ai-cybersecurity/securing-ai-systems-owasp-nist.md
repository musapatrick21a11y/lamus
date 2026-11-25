---
title: "Securing AI Systems: What OWASP's LLM Top 10 and NIST Advise Organizations"
seo_title: "Securing AI Systems: OWASP LLM Top 10 and NIST"
slug: "securing-ai-systems-owasp-nist"
category: "Knowledge & Resources"
subcategory: "AI & Cybersecurity"
region: "Global"
article_type: "Research and Analysis"
author: "Research Team"
published: "2026-11-12"
description: "OWASP's 2025 LLM Top 10 and NIST guidance explained for organizations deploying AI: main risks, why agent permissions matter, and first steps."
tags:
  - AI Security
  - OWASP
  - NIST
  - Prompt Injection
  - LLM
---

## Summary

Applications built on large language models (LLMs) fail in ways that older security testing was not designed to find. Two widely used references help: the OWASP Top 10 for LLM Applications, a community-maintained list of the most critical risks, and NIST's guidance on managing AI risk alongside cybersecurity.

**Key points**

- Prompt injection is ranked first on OWASP's 2025 list.
- Giving an AI agent broad permissions makes every other flaw more dangerous.
- NIST says existing cybersecurity outcomes already cover many AI risks.

## OWASP Top 10 for LLM Applications, 2025

OWASP first published the list in August 2023. The 2025 edition added two entries, System Prompt Leakage and Vector and Embedding Weaknesses, as organizations adopted retrieval-augmented generation (RAG) and tool-using agents.

| Rank | Risk | In plain terms |
|---|---|---|
| 1 | Prompt Injection | Crafted input, direct or hidden in a document or web page, changes the model's behavior |
| 2 | Sensitive Information Disclosure | The model reveals private or confidential data |
| 3 | Supply Chain | Compromised models, datasets or components |
| 4 | Data and Model Poisoning | Tampered training or fine-tuning data or weights |
| 5 | Improper Output Handling | Model output is trusted without checking |
| 6 | Excessive Agency | The model can take actions it should not |
| 7 | System Prompt Leakage | Hidden instructions are extracted |
| 8 | Vector and Embedding Weaknesses | Flaws in the stores that power RAG |
| 9 | Misinformation | Confident but wrong answers are acted on |
| 10 | Unbounded Consumption | Runaway usage causes outages or cost |

OWASP also publishes a separate Top 10 for Agentic Applications, released in December 2025.

## Why agent permissions matter

When a model can call tools, a successful injection or backdoor inherits whatever access the agent has. Our articles on [the Lazarus backdoor research](/articles/lazarus-backdoor-ai-agents-neurons/) and the [LiteLLM gateway flaw](/articles/litellm-cve-2026-42208/) show two ways this plays out: a tampered model, and a central AI proxy holding stored provider keys. One security vendor describes EchoLeak, a 2025 flaw in Microsoft 365 Copilot, as a zero-click injection through a crafted email that exposed internal file contents.

## What NIST says

NIST says it has no immediate plans to change the Cybersecurity Framework Core for AI. It points to existing outcomes that apply, including:

- Understanding and monitoring cybersecurity risks from third-party AI tools (GV.SC-07).
- Keeping inventories of software, including AI (ID.AM-02).
- Securely configuring and patching the systems that run AI (PR.PS-01 and PR.PS-02).
- Training staff to work with AI tools with security in mind (PR.AT-01).

NIST also lists the AI Risk Management Framework, a Cyber AI Profile project, and control overlays for securing AI systems. See our [guide to NIST CSF 2.0](/articles/nist-csf-2-0-guide/) for the framework itself.

## Practical first steps

**Analysis.** These follow from the sources above and are not an official checklist.

1. Inventory every AI tool, model and agent in use, including unsanctioned ones.
2. Give models and agents the least access they need, and keep external content separate from instructions.
3. Require human approval for high-risk actions.
4. Treat model weights, AI gateways and API keys as sensitive assets, and set spending limits.
5. Check where models come from before you deploy them.

## Limits

OWASP's list reflects community judgment, not measured incident frequency, and it covers LLM applications, not every AI system. Our figures come from secondary summaries of the 2025 list, so check OWASP's own publication.

## References and sources

Accessed 12 November 2026.

- NIST, "Cybersecurity Framework: Frequently Asked Questions" (updated 13 August 2026): https://www.nist.gov/cyberframework/faqs
- HackerOne, "The OWASP Top 10 for LLMs 2025: How GenAI Risks Are Evolving": https://www.hackerone.com/blog/owasp-top-10-llms-2025-how-genai-risks-are-evolving
- Outpost24, "OWASP Top 10 LLM Risks Explained": https://outpost24.com/blog/owasp-top-10-llm-risks-explained/
- Bugcrowd, "OWASP Top 10 Security Threats Facing AI Systems": https://www.bugcrowd.com/blog/owasp-top-10-security-threats-facing-ai-systems/
- Coralogix, "OWASP Top 10 for LLM Applications: What You Need to Know" (EchoLeak): https://coralogix.com/ai-blog/owasp-top-10-for-llm-applications/
- OWASP's own publication was not opened for this article.
