---
title: "Scripta"
summary: "An Android app that turns a spoken thought into short tasks and notes, transcribed on the phone and synced to your computer encrypted."
date: 2026-11-25
side: software
featured: false
order: 5
tags: ["TypeScript", "React Native", "Expo", "Whisper", "SQLite", "Encryption"]
repo: "https://github.com/JeyaVardhan-L/Scripta"
demo: "https://jeyavardhan-l.github.io/Scripta/"
cover: ./cover.png
gallery:
  - { src: ./phone.png, caption: "The phone app, from before it was renamed from Idea Bucket." }
realUsers: true
users: { count: 17 }
specs:
  - { label: "Speech to text", value: "Whisper, on the phone; audio is never uploaded" }
  - { label: "Sync", value: "End-to-end encrypted, XChaCha20-Poly1305" }
  - { label: "Get it", value: "Signed APK on GitHub Releases" }
---

Tap, speak and leave. The phone turns what you said into short tasks, ideas and reminders, and the same notes open on a computer.

Speech is transcribed on the phone, and only the text goes to the AI model you choose. There is no server of mine and no account. The APK is in the [latest release](https://github.com/JeyaVardhan-L/Scripta/releases/latest).
