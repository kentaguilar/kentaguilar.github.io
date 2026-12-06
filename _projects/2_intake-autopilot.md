---
layout: project
title: Intake Autopilot
description: A Make + AI workflow that classifies, summarizes and routes incoming requests, with a human approving every reply.
category: automation
icon: fa-solid fa-diagram-project
accent: "#2dd4bf"
featured: true
importance: 2
status: blueprint
tech: [Make, Claude API, Webhooks, CRM, Google Sheets, Slack]
---

Most teams have an inbox problem: requests arrive through forms, email and chat, and someone has to read each one, decide what it is, and pass it to the right person. **Intake Autopilot** is a reference workflow that automates the busywork while keeping people in charge of decisions.

### How it works

1. **Trigger** - A Make scenario starts instantly from a webhook when a form is submitted or an email arrives.
2. **Understand** - An AI step using Claude classifies the request (sales, support, partnership, other), extracts key fields, and writes a two-line summary.
3. **Route** - A router sends each category down its own branch: create or update the CRM record, notify the owning team in chat, and log the request to a tracking sheet.
4. **Draft, then approve** - The AI drafts a reply; a person reviews and approves it before anything is sent.
5. **Handle failures** - Error-handler routes retry transient failures and alert an owner when a step cannot complete.

### Design principles

- **Humans in the loop** for anything customer-facing.
- **Observable by default**: every run is logged with the data that passed through each step.
- **Owned and documented**: named scenarios, shared service-account connections, and a clear owner for alerts.

Read the thinking behind it in [Automating the Busywork]({% post_url 2026-11-18-make-workflow-automation %}).
