---
title: "Batcave Cloud"
summary: "A private cloud for files, notes and photos that runs around the clock on an old Android tablet with a broken screen."
date: 2026-09-05
side: software
featured: false
order: 13
tags: ["Python", "Flask", "SQLite", "Termux", "Security"]
repo: "https://github.com/JeyaVardhan-L/Batcave_Cloud"
cover: ./cover.png
specs:
  - { label: "Runs on", value: "Galaxy Tab S6 Lite, Android 13, Termux" }
  - { label: "Stack", value: "Flask and SQLite, no ORM" }
  - { label: "Tests", value: "65" }
---

A tablet with a damaged screen, turned into a small server for my files, notes and photos. It sits on my home Wi-Fi with no monthly bill, and its battery carries it through short power cuts.

I wrote it myself to learn how a server handles logins, uploads and hostile input.
