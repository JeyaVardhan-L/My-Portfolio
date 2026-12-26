---
title: "LiDAR compute sizing"
summary: "Measures which LiDAR and which onboard computer can run real-time LiDAR odometry, on real recordings with ground truth, before any hardware is bought."
date: 2026-10-07
side: software
featured: false
order: 4
tags: ["Python", "GICP", "small_gicp", "LiDAR", "Benchmarking"]
repo: "https://github.com/JeyaVardhan-L/lidar-compute-sizing"
cover: ./cover.png
demo: "https://jeyavardhan-l.github.io/lidar-compute-sizing/"
specs:
  - { label: "Runs", value: "168 measured" }
  - { label: "Compiled vs Python", value: "14.5 ms vs 170 ms per scan (11.7×)" }
  - { label: "Compute", value: "4 N100-class cores, 40 ms at P99" }
---

A robot that finds its way with LiDAR has to finish each scan before the next one arrives, every 100 ms at 10 Hz. I measured which sensor and which onboard computer can do that, on real recordings, before buying any hardware.

The same method runs 11.7 times faster compiled than in Python. Fast turns break it with every sensor I tried.
