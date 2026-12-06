---
layout: project
title: ChatExpress
description: A lightweight real-time chat app with a public room and private one-to-one conversations.
category: open-source
icon: fa-solid fa-comments
accent: "#f1e05a"
importance: 4
tech: [Node.js, Express, Socket.IO, JavaScript]
github: https://github.com/kentaguilar/ChatExpress
---

**ChatExpress** is an easy-to-use real-time chat application built on Node.js, Express and Socket.IO.

### Features

- **Real-time messaging** over WebSockets with Socket.IO.
- **Public room** where every connected user sees the conversation.
- **Private chat**: click a user in the online list to open a one-to-one conversation in its own tab.
- **Live presence**: the user list updates instantly as people connect and disconnect, with join and leave notices.

### Try it locally

```bash
npm install
node index.js
# then open http://localhost:3000?user=yourname
# and a second browser with a different user name
```
