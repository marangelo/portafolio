---
title: "Appointment Assistant on Telegram"
description: "An AI agent that turns a message or a photo of a medical appointment slip into a Google Calendar event."
pubDate: "Nov 23 2026"
heroImage: "/app-12.png"
tags: ['AI AGENTS', 'N8N', 'TELEGRAM', 'OPENAI', 'GOOGLE CALENDAR']
---

I built this assistant to stop copying my medical appointments into my calendar by hand. I send it a message or a photo of the appointment slip, and it creates the event.

## What it does

- Reads the date, time, specialty, doctor, place and ticket number from a photo.
- Understands plain messages such as "tomorrow at 9:30, dentist".
- Creates the event in Google Calendar and replies on Telegram.

## How it works

- **Vision model:** extracts the details from the photo and leaves a field empty when the information is not there, instead of guessing.
- **AI agent:** works out relative dates and uses its calendar tool when it has both a date and a time.
- **Memory:** keeps the last messages of each chat, so I can answer a question without starting over.

## Built with

n8n on my own server, GPT-4o mini, the Telegram Bot API and Google Calendar.
