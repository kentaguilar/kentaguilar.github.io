---
layout: post
title: Automating the Busywork - A Leader's Playbook for Make and Workflow Automation
date: 2026-11-18 09:00:00
description: How visual automation platforms like Make turn repetitive work into reliable systems, and how to roll them out without creating chaos.
tags: automation make workflows
categories: automation
thumbnail: assets/img/posts/make-workflow-automation.svg
---

{% include figure.liquid loading="eager" path="assets/img/posts/make-workflow-automation.svg" class="img-fluid rounded z-depth-1" alt="A visual automation scenario: a webhook trigger feeding a router that branches into CRM, chat and spreadsheet steps" %}

Every organization I have worked with has the same hidden tax: people copying data between systems. A form submission gets retyped into the CRM. A sales update is pasted into a chat channel. A spreadsheet is "reconciled" every Friday afternoon. None of this work is strategic, and all of it is error-prone.

Workflow automation removes that tax. Of the tools I have used, **Make** stands out because it makes automation _visible_, and visible systems are systems a team can own.

### What Make gets right

Make builds automations as **scenarios**: a canvas of connected modules where each step is an app action, a transformation, or a decision. That visual model matters more than it sounds.

- **Triggers that fit the job.** A scenario can start instantly from a webhook or run on a schedule to poll for changes. You choose the right trade-off between real-time and cost.
- **Real control flow.** Routers split a flow into branches, filters decide which records pass, and iterators and aggregators handle lists of items. This is logic, not just "if this, then that."
- **Error handling you can design.** Error-handler routes let you decide whether a failed step should be ignored, retried later, or should stop the run. Production automations need this.
- **An audit trail.** Every run is recorded with the data that moved through each module, so debugging is inspection instead of guesswork.

### Start with the process, not the tool

The most common failure I see is automating a broken process. Before anyone opens a canvas, I ask the team three questions:

1. **What triggers this work, and who owns it today?**
2. **What does "done" look like, and where is it recorded?**
3. **What happens when a step fails?**

If the team cannot answer the third question, the process is not ready to automate. Manual processes fail quietly because a person notices and patches them. Automations fail at scale.

### Guardrails for scaling automation

Automation spreads fast once people see it work. That is good news, but it needs light governance:

- **Name and document every scenario.** A scenario called "Untitled 7" is a future incident.
- **Use shared connections owned by service accounts**, not a personal login that breaks when someone changes roles.
- **Keep secrets out of scenarios.** Store credentials in connections, not in text fields or notes.
- **Watch operations, not just outcomes.** Usage is the cost driver, and a runaway loop is easy to catch early and expensive to catch late.
- **Assign an owner.** Every automation needs a named person who gets the alert when it fails.

### Where automation meets AI

The most interesting scenarios I build now include an AI step in the middle: classifying an incoming request, summarizing a long email thread, or drafting a first response for a human to approve. The automation platform handles the plumbing and the AI handles the judgment calls that used to require a person to read every item. I wrote more about that in [Claude and the AI-Augmented Team]({% post_url 2026-12-02-claude-and-ai %}).

### The leadership takeaway

Automation is not about replacing people. It is about giving them back the hours they lose to copy and paste, and spending those hours on work that needs judgment, creativity and relationships. Start small, pick one painful process, make it reliable, and let the results make the case for the next one.
