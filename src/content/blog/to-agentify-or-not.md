---
id: to-agentify-or-not
title: To Agentify or Not
subtitle: Criteria for using agents instead of screens
date: September 2026
readTime: 5 min read
tags: AI, Product Design, Workflows
---

The temptation to agentify a workflow because it’s slow, or because an agent demo looks shiny and cool, is very high. In 2026, I saw more and more of this across the SaaS tools I used. When my company started pushing to move from a chatbot copilot to more agentic workflows in our application, I started asking specific questions to understand the tradeoffs.

- Which steps can be agentic?
- How does it benefit the business?
- How will it benefit the user?

Working with AI tools and defining agentic workflows this past year has taught me to look for three things before I hand a step over to an agent.

## Which steps are known, and where does the next step depend on what we find?

I start with the workflow. I ask someone who does the work to walk me through a recent case, then another one. Where did they follow the same steps? Where did something they found change what they did next?

If the steps and the rules for choosing between them can be written down, I’d start with ordinary automation. Even a workflow that uses a model to summarize a log can follow a fixed sequence. An agent starts to make sense when it needs to read that log and decide which evidence to look for next. [Anthropic’s *Building effective agents*](https://www.anthropic.com/research/building-effective-agents)

I still want the people doing the work to agree on what a good outcome looks like, which actions the agent can take, and when it should bring someone back in. That last part is a design question, too. Which decision does the user actually want to hand over? [Google’s *People + AI Guidebook*](https://pair.withgoogle.com/chapter/user-needs/)

## Does it run often enough to be worth it?

Work that happens many times a day is a good place to look. A few minutes saved on each run can add up. A task that happens twice a month can also be worth handing off if it ties someone up for a day each time. Frequency is one part of the calculation. [AWS’s guide to agentic AI economics](https://docs.aws.amazon.com/prescriptive-guidance/latest/agentic-ai-economics/understanding.html)

I’d compare the agent with the way people do the work today. How long does it take someone to get to a usable result, including checking the suggestion and recovering from a wrong one? For the business, I’d also count what it costs to run and maintain. If the user has to redo the investigation to trust the answer, what did we save?

## Can you check the result?

If you can’t tell whether the agent got it right, you can’t trust it to act. There are two checks I care about. One tells me how well the agent does across cases. The other helps the person in front of the screen decide what to do with this result.

- Before giving the agent more responsibility, I’d try it on past cases with known outcomes, including cases where the evidence was incomplete. Could it get to the right answer, or recognize when to stop? [Anthropic’s guide to evaluating agents](https://www.anthropic.com/research/demystifying-evals-for-ai-agents)
- On each run, I’d put the evidence next to the suggestion and make clear what was checked. If a mistake would be hard to undo, the person reviews it before the action goes through.

This is the question I refuse to skip.

## Passed all three? Try the handoff.

Start with the agent preparing the work and a person deciding. I’d walk through the same questions again before widening its role. Evidence that an agent can investigate a problem gives me a reason to try it on the next step. That step gets its own evaluation. [OpenAI’s *A practical guide to building agents*](https://openai.com/business/guides-and-resources/a-practical-guide-to-building-ai-agents/)

:::gate

## A failed build, walked one step at a time

When I was designing [Baton](/work/baton), I wanted to agentify the lifecycle of a code change. That made a failed build a useful case study for my [Agentic Experience](/experiments/agentic-experience) framework. I could follow one change toward production and see exactly where my answers to the three questions changed.

:::cases

**Triage the failed change.** Pulling up the build log and the diff can happen the same way every time. The interesting part is what happens next. If the log shows a timeout, I’d want to know whether the same test timed out on the main branch before my change. A compile error would send me somewhere else. That choice is what I’d hand to the agent. I’d put the matching log lines beside its suggested cause so an engineer can check the comparison.

**Draft the fix.** For a recurring failure the engineer can reproduce, the agent could draft a patch. I’d want to see the failing test run before and after the patch in a sandbox, along with the related tests. If the test sometimes passes on its own, the label I want on screen is “Passed on rerun.” I’d need more evidence to call it “Fixed.”

**Merge the change.** If the team has already defined the required reviews and checks, the repository can enforce them and auto-merge an eligible pull request once they pass. That’s a rule I’d keep. Whether to release the change to customers is a separate decision. In this case, I’d leave that with the engineer. [GitHub’s auto-merge documentation](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/configuring-pull-request-merges/managing-auto-merge-for-pull-requests-in-your-repository)

## What if the signal card is all the agentic work?

With Haystack, I wanted to see how small that handoff could be. If a known event always produces the same alert, I’d use a rule to fill the card. If one event changes which source is worth checking next, I’d consider handing that investigation to an agent.

I’d want the card to show what changed, why it needs my attention, and which records support the connection. Can I make the call from the card? If I have to repeat the whole search, the time I spent checking belongs in the cost of the feature.

In Haystack, preparing that one card could be all the agentic work. The person still decides what to do with it.

## The principle

Agentifying is a decision I make one step at a time. I’d hand over a step when the agent has a real choice to make, the handoff saves enough work to be worth it, and someone can check the result before it matters.

:::rule
