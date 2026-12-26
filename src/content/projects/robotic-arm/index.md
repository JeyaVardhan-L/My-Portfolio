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
model: { src: ./model.png, alt: "3D model of the five-joint robot arm with its gripper" }
specs:
  - { label: "Joints", value: "5, plus a gripper" }
  - { label: "Simulators", value: "MuJoCo, Gazebo, CoppeliaSim" }
  - { label: "ROS 2", value: "ros2_control, MoveIt, pick-and-place" }
---

I built this arm about five years ago from [Dejan's design at How To Mechatronics](https://howtomechatronics.com/projects/diy-arduino-robot-arm-with-smartphone-control/), so the mechanical design is not mine. The software is mine and new: kinematics, dynamics, trajectory planning and a pick-and-place demo that retries a failed grasp.

Everything is simulated so far. Nothing has been checked against the real arm.
