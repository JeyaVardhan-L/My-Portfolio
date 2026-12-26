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
  - { label: "Language", value: "C, about 2,000 lines" }
  - { label: "Pipelines", value: "Any length, with <, >, >> and 2>" }
  - { label: "Job control", value: "Ctrl+Z, fg, bg and jobs" }
  - { label: "Tests", value: "26 checks, on gcc and clang" }
---

I wanted to know how the operating system starts programs, joins them together and stops them, so I wrote a shell. It runs programs, connects them with pipes, and keeps background jobs under control.

The live guide explains the code piece by piece, with interactive figures.

## How it works

- **Reading a line.** A lexer handles quotes and backslashes, and a parser turns the result into a list of commands.
- **Pipelines.** The shell starts one process per stage, connects them with pipes, and closes every descriptor it no longer needs. Miss one and the last program waits forever.
- **Job control.** Each pipeline gets its own process group, and the terminal is handed to whichever job is in front. That is why Ctrl+C stops the program and leaves the shell running.
- **Exit codes** follow Bash: 127 when a command isn't found, 126 when it can't run, and 128 plus the signal number when a signal kills it.

## Looking inside a process

Three built-in commands read Linux's `/proc` directly. `inspect` prints a full report on one process and shows which file each number came from. `monitor` samples its CPU and memory until you stop it. `ps` lists everything that is running.

## Tests

Parser tests check the data structures directly. The rest run the real shell with scripted input, including a 30,000-line stream through a pipe and a count of leaked descriptors. Every push is tested with two compilers, with and without memory checkers.
