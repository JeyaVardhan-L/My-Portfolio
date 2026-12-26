---
title: "Airborne YOLO"
summary: "A YOLO11 detector that tells aircraft, birds and drones apart in sky images, with a radar-style view and an honest look at where it fails."
date: 2026-11-10
side: software
featured: false
order: 11
tags: ["Python", "PyTorch", "YOLO11", "Computer vision"]
repo: "https://github.com/JeyaVardhan-L/Train-YOLO-with-custom-Dataset"
cover: ./cover.jpg
gallery:
  - { src: ./tern-mistake.jpg, caption: "A mistake: this tern is labelled as an aircraft with 83% confidence." }
specs:
  - { label: "Model", value: "YOLO11s, fine-tuned" }
  - { label: "Data", value: "8,888 images, 15,018 labels" }
  - { label: "mAP@50", value: "0.899 on 1,778 validation images" }
---

A camera watching the sky for drones is no use if every bird sets it off. This model sorts what it sees into aircraft, birds and drones, and plots each one on a radar-style scope.

Birds are the weakest class. About 10% of the validation images are near-copies of training images, so the scores are probably optimistic.
