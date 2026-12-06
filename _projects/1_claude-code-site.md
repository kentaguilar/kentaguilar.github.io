---
layout: project
title: This Site, Built with Claude Code
description: A full portfolio redesign, content migration and CI fixes, pair-built with an AI coding agent working in the terminal.
category: ai
icon: fa-solid fa-terminal
accent: "#818cf8"
featured: true
importance: 1
status: live
tech: [Claude Code, Jekyll, SCSS, Liquid, GitHub Actions]
github: https://github.com/kentaguilar/kentaguilar.github.io
link: https://kentaguilar.github.io
---

This website is itself a project in AI-assisted engineering. I used **Claude Code**, Anthropic's agentic coding tool, as a pair programmer working directly in the repository and terminal, while I set direction, reviewed every change, and approved what shipped.

### What we built together

- **A new design system** layered on the al-folio Jekyll theme: a navy and teal palette for light and dark modes, Inter and JetBrains Mono typography, a terminal-style navbar, and card-based layouts.
- **A redesigned home page, About page, Projects page and Repos page**, including a data-driven GitHub section that replaced broken third-party widgets.
- **Content migration** from Medium, converting posts and images into Markdown.
- **CI fixes**: diagnosing a failing GitHub Actions deploy (a pinned Ruby version no longer available on new runners) and a long-failing Prettier check.

### How the workflow ran

1. I described outcomes in plain language, for example "make it look like an engineering leader's site".
2. The agent explored the codebase, proposed and made changes, ran the local build in Docker, and checked the result in a browser.
3. Every change went through git: branches, commits, and a review before merging to `main`, which triggers deployment.

### What I learned

The biggest gains were not in typing speed but in **compressing the feedback loop**: explore, change, build, verify, in minutes. Human judgment still mattered most: deciding what to build, checking claims, and owning the final result.
