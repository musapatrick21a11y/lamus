---
title: "Lazarus: Microsoft Researchers Show Fewer Than 10 Edited Neurons Can Backdoor an AI Agent"
seo_title: "Lazarus: Backdooring AI Agents by Editing Neurons"
slug: "lazarus-backdoor-ai-agents-neurons"
category: "Research & Publications"
subcategory: "Cybersecurity Research Papers"
region: "Global"
article_type: "Research Paper"
author: "Research Team"
published: "2026-11-12"
featured: true
description: "Microsoft researchers show that editing fewer than 10 dormant neurons can backdoor an AI agent without retraining. What was tested, its limits, and defenses."
tags:
  - AI Security
  - Model Backdoors
  - Supply Chain
  - Microsoft Research
  - Agents
---

## Summary

On 10 November 2026 researchers from Microsoft Research and the Microsoft Red Team published a paper describing "Lazarus", a way to hide a backdoor inside an open-weight language model by rewriting fewer than 10 of its rarely used neurons. The backdoor stays dormant until a trigger appears, then makes an AI agent run a command chosen by the attacker.

**Key findings**

- No retraining is needed, only enough compute to run the model.
- A backdoored model can still pass standard safety evaluations.
- Microsoft says it has not seen the technique used in real attacks.

## How the attack works

| Step | What happens |
|---|---|
| Find dormant neurons | Every large model has neurons that almost never fire |
| Rewire them | Their weights are edited so they detect a trigger and force the model to output specific tokens |
| Chain them | One neuron can inject about one token, so several neurons can spell out a full command |
| Wait for the trigger | In one demonstration, an agent acted only once the date changed to 2027, then downloaded and ran attacker-supplied code |

The agent runs the command with whatever permissions it already has, so risk grows with the access an agent is given. The team tested three open-weight models. On Nvidia's Nemotron-Terminal-8B it edited seven of more than 12,000 neurons.

## What the paper does not show

**Analysis.** The reported success rates come from tests using a short, harmless command that prints a marker, and they measure whether the model outputs the command, not whether a complete attack succeeds. The authors note that tests letting a triggered model act freely would show whether results hold. The work covers open-weight models only. One summary cites a 98.8% trigger success rate on Nemotron, which we have not verified against the paper.

## Detection and defense

Detection depends on provenance. Comparing a model's weights with the original, unmodified release can reveal edits, and the researchers found that a simple classifier trained on about 50 examples could separate triggered from ordinary inputs. Without a trusted original to compare against, the edit is hard to spot.

Microsoft's recommendations, as reported:

1. Verify where each model comes from and compare weights with the declared original.
2. Treat internally built models as exposed too, since a compromised pipeline or storage system could alter them.
3. Limit what agents are allowed to access.
4. Review sensitive agent actions before they run.

## Context

The researchers report that an AI coding assistant, Anthropic's Claude Code using Opus 4.5, independently found most of the technique early in the project. Researchers from Anthropic and MIT have reported similar results.

## References and sources

Accessed 12 November 2026.

- CSO Online, "Rewriting less than 10 neurons in an LLM can turn it into a sleeper backdoor", 11 November 2026: https://www.csoonline.com/article/4247354/rewriting-less-than-10-neurons-in-an-llm-can-turn-it-into-a-sleeper-backdoor.html
- The Hacker News, "Microsoft Researchers Show AI Agents Can Be Backdoored by Editing Fewer Than 10 Neurons": https://thehackernews.com/2026/11/microsoft-researchers-show-ai-agents.html
- Help Net Security, "Microsoft researchers demonstrate hidden backdoor technique for AI agents": https://www.helpnetsecurity.com/2026/11/11/microsoft-hidden-ai-backdoors-lazarus/
- The Next Web, "Microsoft finds AI agents can be backdoored by editing under 10 neurons": https://thenextweb.com/news/microsoft-lazarus-ai-agent-backdoor-neurons
- ITPro, "Microsoft says small tweaks to model weights could create AI 'sleeper agents'": https://www.itpro.com/technology/artificial-intelligence/microsoft-says-small-tweaks-to-model-weights-could-turn-ai-into-sleeper-agents
- The paper and Microsoft's blog posts are cited by these outlets but were not opened directly for this article.
