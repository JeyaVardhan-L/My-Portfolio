---
title: "Build Redis"
summary: "A guide that takes you from an empty file to a server that speaks the language of Redis, in Python."
date: 2026-12-29
side: software
featured: false
order: 12
tags: ["Python", "Redis protocol", "Data structures", "Replication"]
repo: "https://github.com/JeyaVardhan-L/creating-redis"
demo: "https://jeyavardhan-l.github.io/creating-redis/"
cover: ./cover.png
specs:
  - { label: "Chapters", value: "13, with tests" }
  - { label: "Needs", value: "Python 3.12, nothing else to install" }
  - { label: "At the end", value: "Survives a crash and keeps a second copy" }
---

I made this guide for writing a Redis server yourself. Each chapter starts with something going wrong at a small ticket shop, explains the fix with a figure you can play with, and gives the code in small steps.

After each chapter, a checker connects to your server and says what is still wrong.
