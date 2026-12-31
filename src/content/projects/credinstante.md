---
title: "Credinstante"
description: "Manages the portfolio of loans and the corresponding payments applied to these loans."
pubDate: "Nov 20 2023"
updatedDate: "Dec 07 2026"
heroImage: "/app-01.png"
tags: ['HTML', 'BOOTSTRAP', 'LARAVEL','MYSQL','DOCKER']
---

A web application for managing loans and the payments applied to them. It started in 2023 and I still develop it.

## What it does

- **Loans:** credit requests with approval, renewals, payment plans in PDF and payment history.
- **Collections:** visits, payments, overdue loans and cash counts for each collector.
- **Management:** dashboards, indicators, operating expenses and payroll, with exports to Excel.
- **Control:** a different menu for each role, a login record and an activity monitor.
- **Prize wheel:** a promotion for customers who are up to date with their payments.

The latest version has a new design with light and dark themes, and tables that become cards on a phone.

## Built with

- PHP 7.4 and Laravel 7
- MySQL 5.7
- Docker, with separate containers for backups and for uploading them with Rclone

## Architecture

- **DNS:** Smarterasp.net points the domains to the server.
- **Server:** a Hetzner VPS with 2 CPUs, 8 GB of RAM, 80 GB of storage and 1 TB of monthly traffic.
- **Reverse proxy:** Nginx Proxy Manager sends each request to the right container.
- **Applications:** production, development and a static website, each in its own container.
- **Database:** MySQL.
- **Backups:** made locally every day and uploaded automatically to Google Drive.

![Diagram of the Credinstante server architecture](https://github.com/marangelo/Server-Credinstante/raw/master/draw.png)

## How a request travels

1. The user opens one of the configured domains.
2. DNS directs the request to the server.
3. Nginx Proxy Manager forwards it to the matching container.
4. The application processes it and queries MySQL if needed.
5. The response returns through the proxy.

## Security

- Application ports are only reachable inside the server's network.
- Only the ports that are strictly necessary are exposed to the internet.

The configuration is available on [GitHub](https://github.com/marangelo/Server-Credinstante).
