---
title: "Build a Database"
summary: "A guide to writing a small PostgreSQL-style database with vector search, in plain Python."
date: 2026-12-30
side: software
featured: false
order: 12
tags: ["Python", "SQL", "B+tree", "Vector search"]
repo: "https://github.com/JeyaVardhan-L/Make-your-own-Database"
demo: "https://jeyavardhan-l.github.io/Make-your-own-Database/"
cover: ./cover.png
specs:
  - { label: "Chapters", value: "17, with tests" }
  - { label: "Client", value: "PostgreSQL's own psql connects to it" }
  - { label: "Search", value: "By words (BM25) and by meaning (HNSW)" }
---

I made this guide for writing a database yourself. You start with a program that answers one question, and add a part each time something breaks.

By the end it survives a crash, keeps customers out of each other's way and answers a search by words and by meaning. A checker tests your work after every chapter.
