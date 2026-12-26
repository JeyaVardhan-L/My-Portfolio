---
title: "Ten Dots"
summary: "A physics-informed neural network that predicts a damped spring from ten noisy measurements, compared honestly against a plain network and least squares."
date: 2026-11-22
side: software
featured: false
order: 7
tags: ["Python", "PyTorch", "NumPy", "PINN", "JavaScript"]
repo: "https://github.com/JeyaVardhan-L/Physics-informed-neural-network"
demo: "https://jeyavardhan-l.github.io/Physics-informed-neural-network/"
cover: ./cover.png
specs:
  - { label: "Data", value: "10 noisy points in the first 0.3 s" }
  - { label: "PINN error", value: "3.8e-6 median MSE on 0.3–1 s" }
  - { label: "Plain network", value: "1.6 median MSE, same data" }
---

A weight on a spring is measured ten times in its first 0.3 seconds. Where is it for the next 0.7? Two identical networks try. One sees only the dots, and the other also has to obey the physics.

The physics-informed one gets it right. Least squares still does slightly better here, and the live guide says when a network like this is worth using.
