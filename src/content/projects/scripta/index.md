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
specs:
  - { label: "Speech to text", value: "Whisper, on the phone; audio is never uploaded" }
  - { label: "AI step", value: "Any OpenAI-compatible API; sees text only" }
  - { label: "Sync", value: "End-to-end encrypted, XChaCha20-Poly1305" }
  - { label: "Get it", value: "Signed APK on GitHub Releases" }
---

Open the app, tap, speak, leave. Recording stops by itself after a few seconds of silence. The phone transcribes it, then an AI model turns it into short items: tasks, calls, things to delegate, ideas, things to learn, things to remember. When the same thought comes back, it joins the item you already have (×2, ×3) and makes no duplicate.

It started as Idea Bucket. The new name comes with encrypted sync and a website that opens the same notes on a computer.

## How it works

- **Capture first.** The audio is saved to the phone straight away, so a thought is never lost, even offline. You can record from the app, a home-screen widget, the icon's long-press menu or a Quick Settings tile.
- **Queue.** Anything that fails waits and retries by itself, with longer gaps each time.
- **Items.** Grouped by type, with Today, This week, Recurring and By person views, search, and an evening digest.
- **Sync.** Notes are encrypted on the phone and kept in your Google Drive or a private GitHub repository. The key reaches your computer inside a pairing link and is never sent to a server.

## Privacy

There is no server of mine, no account and no analytics. Audio is deleted after 7 days by default, and audio that hasn't been transcribed yet is never deleted. Only the text goes to the AI provider you choose.

To try it, download the APK from the [latest release](https://github.com/JeyaVardhan-L/Scripta/releases/latest) on a 64-bit ARM Android phone.
