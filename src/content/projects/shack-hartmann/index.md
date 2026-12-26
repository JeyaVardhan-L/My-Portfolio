---
title: "Wavefront sensor lab"
summary: "A simulated telescope that measures how turbulent air bends starlight, then shapes a mirror to undo it."
date: 2026-12-15
side: software
featured: false
order: 10
tags: ["Python", "NumPy", "SciPy", "Adaptive optics", "Machine learning"]
repo: "https://github.com/JeyaVardhan-L/Shack-Hartmann-wavefront-sensor-lab"
demo: "https://jeyavardhan-l.github.io/Shack-Hartmann-wavefront-sensor-lab/"
cover: ./cover.jpg
gallery:
  - { src: ./spot-field.png, caption: "Left: the bent wavefront. Right: the spots it shifts on the sensor, next to a flat reference." }
status: in progress
specs:
  - { label: "Correction", value: "Wavefront error 374 to 43 nm RMS" }
  - { label: "Sharpness (Strehl)", value: "0.09 to 0.75" }
  - { label: "Data", value: "Simulated; no real sensor yet" }
---

Air turbulence smears starlight. This lab simulates the whole fix, from the moving air to a mirror that takes the opposite shape, 1,000 times a second in simulated time. It is based on a problem statement from ISRO's Bharatiya Antariksh Hackathon 2026.

A small neural network helps when light is low, and loses to a tuned filter in wind it never trained on.
