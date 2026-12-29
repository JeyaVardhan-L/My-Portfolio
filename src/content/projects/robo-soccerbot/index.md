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
model: { src: ./model.png, alt: "3D model of version 3 of the soccer robot, a low red body with a sloped scoop at the front" }
specs:
  - { label: "First robot", value: "Built; 4 motors, 300 RPM, 3S LiPo" }
  - { label: "Control", value: "Arduino Uno, FlySky 2.4 GHz radio" }
  - { label: "Version 3", value: "CAD files and a 3D viewer on its site" }
---

My team built the first robot to a competition's rules: under 4 kg, inside 40 cm, and pushing only. An Arduino reads the radio and drives the two sides separately to steer.

The picture above is version 3, designed in CAD with a folded sheet-metal body and a bumper outside the wheels. The diagram below shows how the first robot drives.
