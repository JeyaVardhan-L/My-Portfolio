---
title: "TVC rocket"
summary: "A self-balancing electric rocket, designed and simulated but not built yet, with flight code in C."
date: 2026-11-10
side: both
featured: true
order: 1
status: in progress
tags: ["Python", "MuJoCo", "C", "Teensy 4.1", "Control", "Reinforcement learning", "CAD"]
repo: "https://github.com/JeyaVardhan-L/Single-Thrust-Vector-Controlled-Rocket"
demo: "https://jeyavardhan-l.github.io/Single-Thrust-Vector-Controlled-Rocket/"
cover: ./cover.png
model: { src: ./home.png, onWhite: true, alt: "The RK-1 rocket from CAD: a tall frame on four legs with two propellers" }
specs:
  - { label: "Best controller", value: "PID, 88.9% of 1,400 simulated flights" }
  - { label: "Flight code", value: "C for a Teensy 4.1, no dynamic memory" }
  - { label: "Vehicle", value: "RK-1, 1.11 kg from CAD" }
home:
  picture: ./home.png
  stat: { value: "88.9%", label: "of 1,400 simulated flights hovered and landed with the best controller" }
---

RK-1 has no fins and no wings. It stays upright only because the program keeps aiming the thrust of two contra-rotating propellers, 100 times a second.

Nothing has been built or flown yet. In simulation the PID controller lands 88.9% of 1,400 test flights, ahead of LQR and a learned controller. The flight code is written in C.
