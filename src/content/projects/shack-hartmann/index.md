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
specs:
  - { label: "Correction", value: "Wavefront error 374 to 43 nm RMS" }
  - { label: "Sharpness (Strehl)", value: "0.09 to 0.75" }
  - { label: "Setup", value: "1 m telescope, 16 × 16 lenslets, 1 kHz" }
  - { label: "Data", value: "Simulated; no real sensor yet" }
---

Air turbulence smears starlight. A Shack-Hartmann sensor splits the light into a grid of spots, and the way the spots shift shows how the light was bent. This lab simulates the whole chain, from the air to the mirror that corrects it. It is based on a problem statement from ISRO's Bharatiya Antariksh Hackathon 2026.

## How it works

1. Generate moving turbulence that matches theory to within about 3%.
2. Simulate the sensor image, including photon and read noise.
3. Find each spot, turn the shifts into slopes, and rebuild the wavefront.
4. Send the opposite shape to a deformable mirror and repeat, 1,000 times a second in simulated time.

## Where machine learning helped, and where it didn't

- With little light, a small neural network rebuilds the wavefront better than the linear method. With more light it does worse.
- Predicting the next wavefront in a 20 m/s wind, the network reaches a Strehl of 0.83, against 0.78 for a linear filter tuned for that wind.
- At 30 m/s, a wind it never trained on, it drops to 0.65 and the tuned filter wins with 0.80.

## Limits

There is no real sensor data here. The project has a loader for it, so measurements can go in later.
