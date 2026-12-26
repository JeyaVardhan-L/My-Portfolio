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
gallery:
  - { src: ./push-test.png, caption: "Simulation, not footage. Three controllers just after a sideways push of 1 N (top) and 2 N (bottom)." }
specs:
  - { label: "Stage", value: "Designed and simulated, not built" }
  - { label: "Best controller", value: "PID, 88.9% of 1,400 simulated flights" }
  - { label: "Flight code", value: "C for a Teensy 4.1, no dynamic memory" }
  - { label: "Vehicle", value: "RK-1, 1.11 kg from CAD" }
home:
  picture: ./home.png
  clip: ./clip.jpg
  caption: "Simulation, not footage. The same 1 N push on three controllers: two land, the learned one comes down too hard."
  stat: { value: "88.9%", label: "of 1,400 simulated flights hovered and landed with the best controller" }
---

RK-1 has no fins and no wings. It stands on the thrust of two contra-rotating propellers and stays upright only because the program keeps aiming that thrust, 100 times a second.

No vehicle has been built or flown yet. What exists is the CAD, a physics simulator, three controllers compared on the same test, and the flight program in C.

## Which controller flies best

Each controller had to hover and land on a pad in the same 1,400 held-out cases: tilted starts, pushes, wind, noisy sensors, slow servos and wrong mass estimates. I froze the test before the learned controller existed.

| Controller | Success |
| --- | --- |
| PID | 88.9% |
| LQR | 83.4% |
| PPO (reinforcement learning) | 58.5% |

The learned controller lost to the classical ones. It had a laptop-sized training budget, and I did not try a larger one.

## From Python to flight code

The PID controller is ported to C for a Teensy 4.1, with a safety supervisor and a hardware watchdog. Run against the simulator, the C code gives the same outcome as the Python version in all 1,400 cases. It builds for the Teensy but has never run on a board.

## Where it breaks

Pushes are the weak point. Above about 1.9 N nothing lands, and even PID recovers from only 43% of pushes between 0.5 and 3 N.

Thrust, motor lag and drag are still estimates. The next steps are to print one gimbal, measure it on the bench, and put the real numbers back into the simulator.
