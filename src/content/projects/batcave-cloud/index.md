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
  - { label: "Reach", value: "One user, home network only" }
  - { label: "Tests", value: "65" }
---

I had a tablet with a damaged screen and wanted somewhere to keep my files. Now it sits on my home Wi-Fi as a small server, with no monthly bill. Its battery keeps it going through short power cuts.

It stores files, notes, ideas, photos and projects, and shows them all on one dashboard. The picture above is the app running with sample notes.

## The parts I cared about

- **Staying inside the folder.** Every path is resolved before it is used, so a request for `../../etc/passwd` never leaves the storage folder.
- **Uploads that don't overwrite.** A new file is created only if that name is free, which also settles two uploads arriving together.
- **Moves that make sense.** The app refuses to move a folder into itself.
- **Forms that can't be forged.** Every change needs a token from the page that sent it, and passwords are stored only as salted hashes.
- **Photos that are photos.** The app checks the image itself as well as the file name, and rejects files built to fill the memory.

## Why not use Nextcloud?

Ready-made clouds hide how a server works, and that was the part I wanted to learn. Writing it myself meant dealing with sessions, database upgrades and hostile input directly.
