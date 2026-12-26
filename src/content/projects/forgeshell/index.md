---
title: "ForgeShell"
summary: "A Unix shell written from scratch in C, with pipelines, job control and commands that read live process data from /proc."
date: 2026-08-25
side: software
featured: false
order: 12
tags: ["C", "Linux", "POSIX", "Processes", "Signals"]
repo: "https://github.com/JeyaVardhan-L/ForgeShell"
demo: "https://jeyavardhan-l.github.io/ForgeShell/"
cover: ./cover.png
specs:
  - { label: "Pipelines", value: "Any length, with <, >, >> and 2>" }
  - { label: "Job control", value: "Ctrl+Z, fg, bg and jobs" }
  - { label: "Tests", value: "26 checks, on gcc and clang" }
---

I wanted to know how the operating system starts programs, joins them together and stops them, so I wrote a shell in C. It handles pipelines, redirects and background jobs.

Three built-in commands read Linux's `/proc` directly to show what a process is doing. The live guide walks through the code piece by piece.
