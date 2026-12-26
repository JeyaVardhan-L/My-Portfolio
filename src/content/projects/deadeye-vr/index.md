---
title: "DEADeye VR"
summary: "A rooftop marksman game for Meta Quest 2 and PC, with a scope drawn by its own second camera."
date: 2026-11-04
side: software
featured: false
order: 17
tags: ["Unity 6", "C#", "OpenXR", "Quest 2"]
repo: "https://github.com/JeyaVardhan-L/DEADeyeVR"
cover: ./cover.jpg
specs:
  - { label: "Runs on", value: "Meta Quest 2 and desktop" }
  - { label: "Playable", value: "One mission in four phases" }
  - { label: "App size", value: "Under 56 MB" }
  - { label: "Tests", value: "32" }
---

You watch a city street from connected rooftops, 26 metres up, and protect a team of engineers below. The first mission plays from start to finish. Three more appear in the menu as previews and aren't built yet.

## How it works

- **The scope.** A second camera renders the zoomed view onto the lens. You have to look through it to fire, so you always see who you are aiming at.
- **The shot.** The game checks two lines, one from your eye and one from the barrel. If a wall blocks the barrel, the shot hits the wall, even when you can see the target.
- **The people.** Their walk is calculated from their speed, so there are no motion-capture files and their feet don't slide.

## What I left out

Shots land instantly, with no bullet drop or wind. That was a trade to keep a steady 72 frames a second on the headset's mobile processor. Bullet drop and a two-handed grip are on the list for the next version.

The automated tests cover aiming, damage and mission logic. They can't tell you whether the game is comfortable to wear for an hour.
