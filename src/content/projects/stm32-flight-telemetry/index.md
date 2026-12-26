---
title: "STM32 flight telemetry"
summary: "A small board senses how it is tilted, works out its attitude on the chip, and moves a 3D model live in the browser."
date: 2026-05-03
side: both
featured: true
order: 4
tags: ["C++", "STM32", "I²C", "Sensor fusion", "Web Serial", "Three.js"]
repo: "https://github.com/JeyaVardhan-L/STM32-Flight_Telemetry"
demo: "https://jeyavardhan-l.github.io/STM32-Flight_Telemetry/?demo"
cover: ./cover.jpg
gallery:
  - { src: ./bench-test.jpg, caption: "The first bench test: tilting the board while the model on the laptop follows." }
specs:
  - { label: "Board", value: "STM32F103 Blue Pill, 72 MHz" }
  - { label: "Sensor", value: "MPU6050 over I²C, read at 100 Hz" }
  - { label: "Fusion", value: "Complementary filter, 98% gyro" }
  - { label: "Link", value: "115,200 baud, straight into the browser" }
home:
  clip: ./clip.jpg
  caption: "The first bench test. I tilt the board and the model on the laptop follows."
  stat: { value: "100", label: "sensor readings a second, turned into tilt on the chip itself" }
---

Tilt the board and the aircraft on the screen tilts with it. An STM32 reads a motion sensor 100 times a second, works out pitch, roll and yaw on the chip, and streams them over USB. The browser reads the port directly, so there is nothing to install and no server in between.

The first version came together in one evening with parts from a local shop. There is a [video of that test](https://github.com/JeyaVardhan-L/STM32-Flight_Telemetry/blob/main/assets/hardware-test.mp4), and the live site plays a demo flight if you don't have the board.

## The missing adapter

I had no USB-to-serial adapter, but I did have an Arduino Uno. Every Uno carries a second chip that only handles USB. Wiring the Uno's RESET pin to ground keeps its main processor asleep and leaves that second chip free, so the Uno became the adapter.

## Keeping it steady

A gyroscope is quick but drifts. An accelerometer doesn't drift but is noisy. The filter takes 98% from the gyro and 2% from the accelerometer, which corrects the drift slowly without passing on the noise.

At start-up the board averages the gyro for about two seconds to remove its constant error. Yaw still drifts over time, because a 6-axis sensor has no compass to tell it where north is.

## What went wrong

Six months later I read the repository as a stranger would and found that my report described a filter the first firmware never had. The code used the accelerometer alone for pitch and roll. Version 2 has the filter, the calibration and proper 100 Hz timing, and the report now says what each version really did.
