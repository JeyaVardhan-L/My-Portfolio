---
title: "Robo soccer bot"
summary: "A four-wheel robot built to push a ball around a pitch, and the redesign now taking shape in CAD."
date: 2026-02-27
side: hardware
featured: false
order: 18
status: in progress
tags: ["Arduino", "C++", "Motor drivers", "RF", "CAD"]
repo: "https://github.com/JeyaVardhan-L/Robo_Soccerbot"
demo: "https://jeyavardhan-l.github.io/Robo_Soccerbot/"
cover: ./cover.png
specs:
  - { label: "First robot", value: "Built; 4 motors, 300 RPM, 3S LiPo" }
  - { label: "Drivers", value: "2 × BTS7960" }
  - { label: "Control", value: "Arduino Uno, FlySky 2.4 GHz radio" }
  - { label: "Redesign", value: "CAD only, nothing made yet" }
---

My team built the first robot to a competition's rules: under 4 kg, inside 40 cm, and pushing only, with no grabbing the ball. An Arduino reads the radio and drives the left and right wheels separately to steer.

The picture above is the redesign. It exists in CAD, and nothing has been printed or cut yet.

## What went wrong

**The radio lied about its range.** I assumed the receiver sent pulses from 1000 to 2000 microseconds. The controls felt compressed and steered unevenly. When I measured the signal, it only ran from 1200 to 1800. Mapping the real range fixed both problems.

**Then it steered backwards.** Pushing the stick right turned the robot left. One minus sign in the firmware fixed it, with no rewiring.

## What the final firmware does

- Speeds up gradually, so the motors don't pull a sudden spike of current.
- Brakes when the stick is centred, so the robot holds its place in a collision.
- Stops the motors if the radio signal is lost.

## Why redesign it

In the first new layout, hits went straight into the gearboxes. The next versions add a bent bumper outside the wheels and a folded sheet-metal body.
