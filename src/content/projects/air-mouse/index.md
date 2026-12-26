---
title: "Air Mouse"
summary: "A Bluetooth mouse worn as a glove. The firmware and build guide are done; the glove is not built yet."
date: 2026-11-14
side: hardware
featured: false
order: 8
status: in progress
tags: ["ESP32", "C++", "PlatformIO", "Bluetooth HID", "IMU"]
repo: "https://github.com/JeyaVardhan-L/Air_Mouse"
demo: "https://jeyavardhan-l.github.io/Air_Mouse/"
cover: ./cover.png
model: { src: ./model.png, alt: "3D model of the Air Mouse glove electronics, pulled apart layer by layer" }
specs:
  - { label: "Board", value: "ESP32 DevKit (WROOM-32)" }
  - { label: "Sensor", value: "MPU6050 gyro, read at 500 Hz" }
  - { label: "Output", value: "Bluetooth HID mouse, 125 Hz" }
---

Curl two fingers, point at the screen and the cursor follows your hand. Let go of the palm button and it stays put, so you can type with the glove on. It pairs like any Bluetooth mouse.

The firmware, wiring and build guide are done. The glove is not built yet, so these numbers are design targets.
