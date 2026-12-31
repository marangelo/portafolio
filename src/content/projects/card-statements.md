---
title: "Card Statements to Google Sheets"
description: "A workflow that reads credit card statements in PDF and turns every charge into a categorized row in Google Sheets."
pubDate: "Dec 18 2026"
heroImage: "/app-13.png"
tags: ['AI', 'N8N', 'OPENAI', 'GOOGLE SHEETS', 'GOOGLE DRIVE']
---

My banks send their statements as PDF files, each with its own format. This workflow reads them and keeps all my card spending in one spreadsheet.

## What it does

- Collects the statements from Gmail and files them in Google Drive by bank and month.
- Extracts every transaction and assigns it a category, in both currencies.
- Adds the rows to Google Sheets and sends a spending summary by category on Telegram.

## How I keep the data reliable

- **Fixed rules after the AI:** known charges, such as payments and interest, are corrected by code and do not depend on the model.
- **No duplicates:** each transaction has a stable ID, so processing a statement again updates its rows.
- **Safe retries:** an email is marked as done only after its file is saved, and processed statements are skipped.

## Built with

n8n on my own server, GPT-4o mini, JavaScript, and the Gmail, Google Drive, Google Sheets and Telegram APIs.
