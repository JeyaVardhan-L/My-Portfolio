---
title: "HackHub"
summary: "A hackathon list that keeps only events run or backed by companies, universities and names people recognise."
date: 2026-12-05
side: software
featured: false
order: 14
tags: ["JavaScript", "Web scraping", "GitHub Actions"]
repo: "https://github.com/JeyaVardhan-L/Hackathond-discovery-database"
demo: "https://jeyavardhan-l.github.io/Hackathond-discovery-database/"
cover: ./cover.png
specs:
  - { label: "Sources", value: "Devpost, Unstop, Devfolio, MLH, Kaggle, Zindi, ETHGlobal" }
  - { label: "Refresh", value: "Every six hours" }
  - { label: "Server", value: "None; static files and a scheduled job" }
---

HackHub reads seven hackathon platforms and keeps the events whose organiser is on a list of recognised names.

Each hackathon is a record sleeve showing its prize, format, organiser and days left. You can search, filter, sort by deadline or prize, save the ones you want, and see their dates on a calendar.

## How it works

A GitHub Action runs every six hours, reads the open listings and rewrites one JSON file. The site is plain HTML, CSS and JavaScript that reads that file, so there is no server to run. If one source fails, the job keeps what the others found and then reports the failure.

## Limits

The filter matches names, so it can miss a good event or let a weak one in. Some platforms don't publish a prize or a closing date, and those fields stay empty.
