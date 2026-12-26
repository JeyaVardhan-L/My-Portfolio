---
title: "STM32 flight telemetry"
summary: "A small board senses how it is tilted, works out its attitude on the chip, and moves a 3D model live in the browser."
date: 2026-05-03
side: both
featured: false
order: 4
tags: ["C++", "STM32", "I²C", "Sensor fusion", "Web Serial", "Three.js"]
repo: "https://github.com/JeyaVardhan-L/STM32-Flight_Telemetry"
demo: "https://jeyavardhan-l.github.io/STM32-Flight_Telemetry/?demo"
cover: ./cover.jpg
specs:
  - { label: "Board", value: "STM32F103 Blue Pill, 72 MHz" }
  - { label: "Sensor", value: "MPU6050 over I²C, read at 100 Hz" }
  - { label: "Fusion", value: "Complementary filter, 98% gyro" }
home:
  caption: "The board on its breadboard, and the live view playing its demo flight."
  stat: { value: "100", label: "sensor readings a second, turned into tilt on the chip itself" }
---

Tilt the board and the model on the screen tilts with it. The chip reads a motion sensor 100 times a second, works out pitch, roll and yaw itself and streams them to the browser, with nothing to install.

Yaw still drifts, because this sensor has no compass. The live site plays a demo flight if you don't have the board.
