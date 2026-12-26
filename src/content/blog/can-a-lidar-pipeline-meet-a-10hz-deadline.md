---
title: "How much computer does LiDAR odometry need?"
summary: "I timed LiDAR odometry on real recordings to find out which sensor and which small computer can finish every scan before the next one arrives."
date: 2026-11-08
tags: ["Robotics"]
hook: "Can a small computer keep up with a LiDAR?"
pictureAlt: "Sunlight coming through a tree onto leaves and a pale wall"
figure: scan
---

A LiDAR that spins ten times a second delivers a new scan every 100 ms. A robot that works out its position from those scans has to finish each one before the next arrives, and still leave time for mapping, planning and control. If it falls behind, it steers by old information.

I wanted to know how much computer that takes before buying any hardware. The answer is four small cores and a 64-beam sensor, as long as the robot doesn't turn quickly.

When this post first went up I had only the method. The measurements finished on 26 November 2026, and I have rewritten the post around them.

## How a robot gets its position from scans

Take the new scan, find the small movement that lines it up with the previous one, and add that movement to the position so far. This is called scan-to-scan odometry.

Lining up two scans is done with ICP, short for iterative closest point. For every point in the new scan, find the nearest point in the old one. Work out the turn and shift that bring those pairs together. Repeat until it stops improving.

The turn and shift have an exact solution:

```python
p = source - centroid_source
q = target - centroid_target

u, _, vt = np.linalg.svd(p.T @ q)
r = vt.T @ u.T
t = centroid_target - r @ centroid_source
```

(The full version also catches the case where the result comes out mirrored.)

Finding the nearest points is the slow part, because it runs again for every point on every round.

## Fewer points first

One scan from an Ouster OS1-64 has 65,536 points. The pipeline drops anything closer than 0.5 m or farther than 50 m, then divides space into small cubes and keeps one average point per cube. With 0.15 m cubes, about 32,000 points are left.

Bigger cubes look like an easy way to go faster, and they aren't. On the hardest recording, 0.4 m cubes cut the points to a third and the tracking fell apart. Only 6% of the scans could be lined up.

## Why the average isn't enough

A pipeline that takes 40 ms on average and 120 ms now and then still misses scans. So I looked at the slow end: P99, the time that 99 out of 100 scans stay under.

I also wrote my rules down before the main set of runs. P99 had to be 50 ms or less, half the time available, because the rest of the robot's software runs on the same computer. Drift had to stay within 2% over 10 m.

## Python was the slow part

I made 168 measured runs on public recordings that come with accurate ground truth, from the Newer College and Oxford Spires datasets. These three used the same laptop and the same scans:

| Version | Typical time per scan | Position error over 22.5 m |
| --- | --- | --- |
| ICP in Python | 170 ms | 0.51 m |
| ICP, compiled | 14.5 ms | 0.55 m |
| GICP, compiled | 16.5 ms | 0.08 m |

In Python, 88% of the scans were late. The same algorithm in compiled code was 11.7 times faster. GICP is a version of ICP that also uses the shape of the surface around each point. It costs 2 ms more and the position error is much smaller, so that is the one I would run.

## Which sensor and which computer

To compare sensors without buying them, I took a 128-beam recording and removed beams to imitate cheaper ones. At walking pace, 64 beams at 10 Hz stayed inside the 2% limit. That is about 655,000 points a second. With 32 beams or fewer it lost track on the middle recording, and in two cases already on the easiest one.

For the computer, I tied the program to a few cores of my laptop at a time. Its four efficiency cores use the same design as the Intel N100 found in small PCs. With the 64-beam sensor on the hardest recording, P99 was 40 ms on four of those cores and 125 ms on one. Four keep up with room to spare, and one can't.

## Where it stops working

The hardest recording has turns of up to 34° between one scan and the next. No sensor passed my accuracy rule there. Even the full 128 beams drifted 11.6% over 10 m, and most of the cheaper ones lost track.

So by the rule I set in advance, no sensor qualified. The 64-beam answer comes from looking again at the calmer recordings after I had seen the results.

More beams or more cores don't fix fast turns. The robot needs a motion sensor to tell it roughly how far it turned before the scans are lined up.

## Mistakes I found on the way

The early code added up movements backwards. If the sensor moved forward one metre, it reported one metre back. A test with an answer worked out by hand now covers this.

It also trusted every result that the solver returned. Two unrelated scans, taken 24.8 seconds apart, were once reported as a good match. Now a match counts only if enough points agree, the error is small and the movement is believable.

The last one was about measuring. The same Python code on the same laptop took 750 ms per scan on Windows with other programs running, and 170 ms on Ubuntu with the clock speed settings fixed. Every run now records the conditions it was made in.

## What I haven't measured

I haven't run this on a Raspberry Pi or a Jetson. The numbers for those boards on the results site are projections and are labelled that way. The recordings were made with a handheld sensor, so the vibration of a real robot is missing too.

This grew out of an earlier team project. The [results site](https://jeyavardhan-l.github.io/lidar-compute-sizing/) has the charts, and the code and the decision log are on [GitHub](https://github.com/JeyaVardhan-L/lidar-compute-sizing).

---

[← back to the blog](/blog/)
