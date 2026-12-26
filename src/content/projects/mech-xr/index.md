---
title: "MECH-XR"
summary: "An Android app that puts gearboxes, engines and linkages on your desk in AR and lets you pull them apart."
date: 2026-11-05
side: software
featured: false
order: 16
tags: ["Unity 6", "C#", "ARCore", "Android"]
repo: "https://github.com/JeyaVardhan-L/AR_Gear_Mechanisms"
cover: ./cover.jpg
specs:
  - { label: "Library", value: "26 mechanisms in 4 groups" }
  - { label: "Controls", value: "10 to 300 RPM, 0.1 to 500 N·m" }
  - { label: "App size", value: "27 MB" }
  - { label: "Tests", value: "71" }
---

A drawing of a differential shows its parts. It doesn't show why the two wheels can turn at different speeds. MECH-XR puts the working mechanism on your desk, so you can walk around it, slow it down and take it apart.

## What you can do

- Place any of 26 gears, engines, linkages and drives on a table or the floor.
- Pull every part outwards along its own axis, or tap one to look at it alone.
- Change the speed, torque and efficiency, and watch the graphs follow.
- Save one setup and compare it with another.

## How it works

No 3D models ship with the app. Code builds each gear tooth, cam and crosshead when the app starts, which keeps the download small and makes every part easy to change.

The phone finds a flat surface with ARCore and keeps the mechanism fixed there while you move.
