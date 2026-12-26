---
title: "Robotic arm"
summary: "A five-joint hobby arm I built years ago, now with my own kinematics and dynamics code and tests in three physics simulators."
date: 2026-12-22
side: both
featured: false
order: 9
status: in progress
tags: ["Python", "MuJoCo", "ROS 2", "Gazebo", "MoveIt", "Kinematics"]
repo: "https://github.com/JeyaVardhan-L/Robotic-Arm"
demo: "https://jeyavardhan-l.github.io/Robotic-Arm/"
cover: ./cover.png
specs:
  - { label: "Joints", value: "5, plus a gripper" }
  - { label: "Simulators", value: "MuJoCo, Gazebo, CoppeliaSim" }
  - { label: "ROS 2", value: "ros2_control, MoveIt, pick-and-place" }
  - { label: "Results", value: "All simulated; none measured on the arm yet" }
---

I built this arm about five years ago from [Dejan's design at How To Mechatronics](https://howtomechatronics.com/projects/diy-arduino-robot-arm-with-smartphone-control/), and later replaced the motors and controller. The mechanical concept is his. The software here is mine and new.

## What works

- One specification file generates the robot models for every simulator.
- Forward and inverse kinematics, dynamics and trajectory planning, written from scratch.
- A pick-and-place demo in ROS 2 that notices a failed grasp and tries again.
- A website where you can drive the arm in 3D with the same inverse kinematics.

## Three simulators, one arm

I ran the same arm and the same motions in MuJoCo, Gazebo and CoppeliaSim. On free motion the tool error agrees to within 0.02 mm. A 20 degree step overshoots by about 6% in MuJoCo and 10% in the others, because only MuJoCo can give a joint its own rotor inertia. They disagree most on contact, which decides whether a grasp holds.

## What is missing

Nothing has been checked against the real arm yet, so agreement between simulators says nothing about accuracy. Firmware, the hardware interface and vision are still to do.
