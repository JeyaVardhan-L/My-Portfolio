---
title: "Teaching YOLO11 to tell drones from birds"
summary: "I trained YOLO11 on 8,888 pictures of aircraft, birds and drones, then found out why its scores look better than they should."
date: 2026-11-12
tags: ["Vision"]
hook: "Bird or drone?"
pictureAlt: "White birds flying in a line across a dark green forest"
figure: detect
draft: true
---

A camera watching the sky for drones is no use if it raises the alarm every time a bird flies past. From far away the two look alike, so I trained a model to sort what it sees into aircraft, birds and drones.

On 1,778 validation images it scores 0.899 mAP@50. That number is probably too high, and I explain why further down.

## The data

I used a public dataset from Roboflow Universe, `drone-detection-axkso` version 3 (CC BY 4.0). It has 8,888 images and 15,018 labelled boxes, and I trained on about 80% of the images:

| Class | Boxes for training | Boxes for validation |
| --- | --- | --- |
| Aircraft | 4,025 | 977 |
| Bird | 3,826 | 1,159 |
| Drone | 4,073 | 958 |

Planes, jets and helicopters share one class, because the original labels don't separate them.

Every image is only 227 × 227 pixels. A distant drone can be a few pixels wide.

## Training

I started from YOLO11s, the small version of the model, which already knows how to find everyday objects. The second and final run used these settings:

```python
from ultralytics import YOLO

model = YOLO("yolo11s.pt")
model.train(data="data.yaml", epochs=57, imgsz=640, batch=16, patience=5)
```

It took a little over three hours. An earlier run of 35 epochs ended slightly lower, at 0.888 mAP@50.

## Results

I ran the validation again on the finished model on 10 November:

| Class | Precision | Recall | mAP@50 | mAP@50-95 |
| --- | --- | --- | --- | --- |
| All | 0.887 | 0.850 | 0.899 | 0.557 |
| Aircraft | 0.887 | 0.868 | 0.902 | 0.588 |
| Bird | 0.867 | 0.789 | 0.864 | 0.428 |
| Drone | 0.906 | 0.895 | 0.931 | 0.654 |

Precision is how many of its detections are right. Recall is how many of the real objects it finds. The mAP scores combine the two, and mAP@50-95 is stricter about where the box sits.

Drones are the strongest class and birds are the weakest. Birds aren't rare in the data, and they have the most boxes in the validation set, so more pictures of the same kind may not help. One tern, gliding with its wings spread, gets called an aircraft with 83% confidence.

## Why the score is probably too high

The dataset holds several altered copies of some photos. The split into training and validation was made at random, file by file, so copies of the same photo could land on both sides.

I counted how often that happened. Of the 1,778 validation images, 173 share a source photo with a training image. For 9.7% of the test, the model had already seen something very close to the answer.

The file names make this easy to check. Everything before `.rf.` is the original photo:

```text
00000002_jpg.rf.433b7ff22d8cdaa0b249cf0369166aae.jpg
```

The fix is to split by photo and keep all its copies together. The repository has a small tool for that:

```bash
python -m yolotools split --source all-data --out my-dataset \
  --val-pct 0.2 --group roboflow
```

On this dataset it gives a split with no shared photos. I haven't trained on it yet, so I don't know how far the score will fall.

There are two more reasons to be careful. The validation images were also used to pick the best version of the model, and I trained each setup only once.

## The radar view

Next to the camera picture, the program can draw a round scope with a dot for each detection. The dot sits where the object is in the frame:

```python
dx = (obj_cx - frame_w / 2.0) / (frame_w / 2.0)
dy = (obj_cy - frame_h / 2.0) / (frame_h / 2.0)

radar_x = int(cx + dx * (self.radius - 10))
radar_y = int(cy + dy * (self.radius - 10))
```

It looks like a radar, but it is a map of the picture. It doesn't know how far away anything is. I have tested it on still images, and not yet with a live camera.

## What I would do next

I would train again on the clean split first, to get a score I can trust. After that I would go through the bird mistakes one by one, and keep a separate set of test images that nothing else touches.

The code, the training logs and a step-by-step guide to training YOLO on your own pictures are on [GitHub](https://github.com/JeyaVardhan-L/Train-YOLO-with-custom-Dataset).

---

[← back to the blog](/blog/)
