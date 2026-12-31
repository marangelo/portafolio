---
title: "Workflow Automation with n8n"
description: "Self-hosted n8n, an open source workflow automation tool, running on Docker with PostgreSQL."
pubDate: "Jun 03 2025"
heroImage: "/app-11.png"
tags: ['N8N', 'DOCKER COMPOSE', 'POSTGRESQL']
---

A Docker setup to run my own instance of n8n, an open source tool that automates workflows by connecting applications and services.

## How it is built

- **n8n** runs the workflows and receives webhooks from other services.
- **PostgreSQL** stores the data. A script creates a separate database user for n8n, so it does not connect as the administrator.
- **Stirling PDF** runs alongside it to work with PDF files.
- **Docker Compose** defines the services, keeps their data in volumes and starts n8n only when the database is ready.

## Read more

I wrote a short guide on my blog, in Spanish: [n8n con Docker Compose](https://blog.endscom.com/n8n-con-docker-compose/).
