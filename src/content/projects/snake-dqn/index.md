---
title: "Neural net plays Snake"
summary: "A two-layer neural network in plain NumPy that teaches itself to play Snake with deep Q-learning, with every gradient written by hand."
date: 2026-11-24
side: software
featured: false
order: 6
tags: ["Python", "NumPy", "Deep Q-learning", "Reinforcement learning"]
repo: "https://github.com/JeyaVardhan-L/neural-network-plays-snake"
demo: "https://jeyavardhan-l.github.io/neural-network-plays-snake/"
cover: ./cover.png
specs:
  - { label: "Network", value: "11 → 64 → 3, 963 parameters" }
  - { label: "Training", value: "400 games, under a minute on a laptop CPU" }
  - { label: "Score", value: "mean 28.59 apples over 100 games (best 52)" }
---

I built this to stop treating neural networks as a black box. The forward pass, the loss, backpropagation and the optimiser are written by hand in NumPy, with no PyTorch or TensorFlow.

The trained network averages 28.59 apples, against 25.68 for a rule I wrote by hand with the same inputs. Those 11 inputs are the real limit. You can watch it play on the live site.
