---
id: to-agentify-or-not
title: To Agentify or Not
subtitle: Criteria for using agents instead of screens
date: September 2026
readTime: 4 min read
tags: AI, Product Design, Workflows
---

The temptation to agentify a workflow because it's slow, or because an agent demo looks shiny and cool, is very high. In 2026, I saw more and more of that across SaaS. When my company started pushing for more agentic workflows in our application, I started asking specific questions to help me understand what the tradeoffs might be.

- Which steps can be agentic?
- How does it benefit the business?
- How will it benefit the user?

Working with AI tools and defining agentic workflows this past year has taught me to look for three things before I hand a step over to an agent.

## Is it a set of known steps?

Start with the workflow, not the model. If people already follow the same steps each time, an agent can follow them too. If every case needs fresh judgment, it stays with people.

I look for three signs:

- The steps can be written down.
- Experts agree on the order.
- Exceptions are rare and easy to spot.

If any of those fail, the step is not a candidate. It stays with the person who already knows how to handle the odd case.

## Does it run often enough to be worth it?

An agent earns its place on work that happens many times a day. The same input should lead to the same path, so the work can run at scale without a person steering every run.

- It happens many times a day.
- The same input leads to the same steps.
- Each run saves real work, and it adds up.

A clever agent on a task that happens twice a month is a project. A plain agent on a task that happens all day is a product.

## Can you check the result?

If you can't tell whether the agent got it right, you can't trust it to act. Look for an output you can measure, ideally checked automatically before a person sees it.

- There's a clear definition of done.
- A test, sandbox, or eval can check it.
- Mistakes are caught before they reach customers.

This is the question I refuse to skip. An agent that cannot be checked is asking someone to trust a result they cannot see.

## Passed all three? Add the agent.

Start with the agent preparing the work and a person deciding. Widen its role only as evaluations prove it out, and keep anything hard to undo with people until its result can be checked first.

- The agent proposes. A person decides.
- Evidence comes with every suggestion.
- Re-check the criteria as the agent earns trust.

:::gate

And around again. The four questions are a loop, not a launch checklist. As the agent earns trust, walk the same steps again.

## A failed build, walked one step at a time

I walked each step of a code change's journey, from a failed build toward production, through the same questions.

:::cases

Triage qualifies because it is many steps, many times a day, and the cause can be checked against what the engineer finds. Drafting a fix qualifies because failure patterns repeat, and a sandbox run checks the result before a person does. Auto-merge does not qualify yet. Revisit it once triage and drafts pass the evaluation gate.

:::rule

## Where I use it

The same test is the [Agentic Experience](/experiments/agentic-experience) framework: four steps you can turn through, then walk again. I used it while designing [Baton](/work/baton), an agent workflow that carries context so a change stays observable.

## The takeaway

Agentifying is a decision about a step, not a strategy for a product. Most of a workflow should stay with people. The steps that pass are the ones an agent can carry without asking someone to trust a result they cannot check.
