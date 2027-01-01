---
title: "How much computer does LiDAR odometry need?"
summary: "I timed LiDAR odometry on real recordings to find out which sensor and which small computer can finish every scan before the next one arrives."
date: 2026-11-08
tags: ["Robotics"]
hook: "Can a small computer keep up with a LiDAR?"
pictureAlt: "Sunlight coming through a tree onto leaves and a pale wall"
figure: scan
---

A LiDAR that spins ten times a second hands you a new scan every 100 ms. A robot that works out its position from those scans has to finish each one before the next arrives, and still leave time for mapping, planning and control. If it falls behind, it is steering by old information.

Before buying any hardware, I wanted to know how much computer that takes. My answer is four small cores and a 64-beam sensor, as long as the robot doesn't turn quickly.

When I first posted this I only had the method. The measurements finished on 26 November 2026, and I rewrote the post around them.

## Getting a position out of scans

Take the new scan, find the small movement that lines it up with the previous one, and add that movement to the position so far. This is called scan-to-scan odometry.

I line the scans up with [ICP](https://doi.org/10.1109/34.121791), short for iterative closest point. For every point in the new scan it finds the nearest point in the old one, works out the turn and shift that bring those pairs together, and repeats until it stops improving.

The turn and shift have an exact solution:

```python
p = source - centroid_source
q = target - centroid_target

u, _, vt = np.linalg.svd(p.T @ q)
r = vt.T @ u.T
t = centroid_target - r @ centroid_source
```

(My full version also catches the case where the result comes out mirrored.)

The slow part is finding the nearest points, because that runs again for every point on every round.

## Fewer points first

One scan from an Ouster OS1-64 has 65,536 points. I drop anything closer than 0.5 m or farther than 50 m, then cut space into small cubes and keep one average point per cube. With 0.15 m cubes, about 32,000 points are left.

Bigger cubes look like an easy way to go faster, and they aren't. On my hardest recording, 0.4 m cubes cut the points to a third and the tracking fell apart. Only 6% of the scans could be lined up.

## Why the average isn't enough

A pipeline that takes 40 ms on average and 120 ms now and then still misses scans. So I looked at the slow end: P99, the time that 99 out of 100 scans stay under.

I also wrote my rules down before the main set of runs. P99 had to be 50 ms or less, half the time available, because the rest of the robot's software runs on the same computer. Drift had to stay within 2% over 10 m.

## Python was the slow part

I made 168 measured runs on public recordings that come with accurate ground truth, from the [Newer College](https://ori-drs.github.io/newer-college-dataset/) and [Oxford Spires](https://dynamic.robots.ox.ac.uk/datasets/oxford-spires/) datasets. These three used the same laptop and the same scans:

| Version | Typical time per scan | Position error over 22.5 m |
| --- | --- | --- |
| ICP in Python | 170 ms | 0.51 m |
| ICP, compiled | 14.5 ms | 0.55 m |
| GICP, compiled | 16.5 ms | 0.08 m |

<figure class="fg">
<svg viewBox="0 0 400 122" role="img" aria-label="Time per scan: ICP in Python 170 ms, ICP compiled 14.5 ms, GICP compiled 16.5 ms. A new scan arrives every 100 ms.">
<g class="fg-m" text-anchor="end"><text x="104" y="22">ICP, Python</text><text x="104" y="52">ICP, compiled</text><text x="104" y="82">GICP, compiled</text></g>
<rect class="fg-bar2" x="112" y="11" width="232" height="14"><title>ICP in Python: 170 ms</title></rect>
<rect class="fg-bar2" x="112" y="41" width="20" height="14"><title>ICP, compiled: 14.5 ms</title></rect>
<rect class="fg-bar" x="112" y="71" width="23" height="14"><title>GICP, compiled: 16.5 ms</title></rect>
<g><text x="350" y="23">170 ms</text><text x="138" y="53">14.5</text><text x="141" y="83">16.5</text></g>
<path class="fg-ln" stroke-dasharray="3 3" d="M248 4V96"/>
<text class="fg-m" x="248" y="114" text-anchor="middle">next scan, 100 ms</text>
</svg>
<figcaption>Typical time to process one scan.</figcaption>
</figure>

In Python, 88% of the scans were late. The same algorithm in compiled code ran 11.7 times faster. [GICP](https://www.roboticsproceedings.org/rss05/p21.pdf) is a version of ICP that also uses the shape of the surface around each point. It costs 2 ms more and the position error is much smaller, so that is the one I would run.

## Which sensor and which computer

To compare sensors without buying them, I took a 128-beam recording and removed beams to imitate cheaper ones. At walking pace, 64 beams at 10 Hz stayed inside the 2% limit, which is about 655,000 points a second. With 32 beams or fewer it lost track on the middle recording, and in two cases already on the easiest one.

For the computer, I tied the program to a few cores of my laptop at a time. Its four efficiency cores use the same design as the Intel N100 you find in small PCs. With the 64-beam sensor on the hardest recording, P99 was 40 ms on four of those cores and 125 ms on one, so four keep up with room to spare.

<figure class="fg">
<svg viewBox="0 0 400 96" role="img" aria-label="P99 time per scan on efficiency cores: 125 ms on one core, 40 ms on four. A new scan arrives every 100 ms and my limit was 50 ms.">
<g class="fg-m" text-anchor="end"><text x="104" y="22">1 core</text><text x="104" y="52">4 cores</text></g>
<rect class="fg-bar2" x="112" y="11" width="230" height="14"><title>One core: 125 ms</title></rect>
<rect class="fg-bar" x="112" y="41" width="74" height="14"><title>Four cores: 40 ms</title></rect>
<g><text x="348" y="23">125 ms</text><text x="212" y="53">40</text></g>
<path class="fg-ln" stroke-dasharray="3 3" d="M204 34V66M296 4V66"/>
<g class="fg-m" text-anchor="middle"><text x="204" y="86">my limit, 50</text><text x="296" y="86">next scan, 100</text></g>
</svg>
<figcaption>P99 with the 64-beam sensor on the hardest recording.</figcaption>
</figure>

## Where it stops working

My hardest recording has turns of up to 34° between one scan and the next. No sensor passed my accuracy rule there. Even the full 128 beams drifted 11.6% over 10 m, and most of the cheaper ones lost track.

So by the rule I had set in advance, no sensor qualified. The 64-beam answer comes from looking again at the calmer recordings after I had seen the results, and you should read it that way.

More beams or more cores don't fix fast turns. The robot needs a motion sensor to tell it roughly how far it turned before the scans are lined up.

## Mistakes I found on the way

My early code added up movements backwards. If the sensor moved forward one metre, it reported one metre back. A test with an answer worked out by hand now covers this.

It also trusted every result that the solver returned. Two unrelated scans, taken 24.8 seconds apart, were once reported as a good match. Now a match counts only if enough points agree, the error is small and the movement is believable.

The last one was about measuring. The same Python code on the same laptop took 750 ms per scan on Windows with other programs running, and 170 ms on Ubuntu with the clock speed settings fixed. Every run now records the conditions it was made in.

## What I haven't measured

I haven't run this on a Raspberry Pi or a Jetson. The numbers for those boards on my results site are projections and are labelled that way. The recordings were made with a handheld sensor, so the vibration of a real robot is missing too.

This grew out of an earlier team project. The [results site](https://jeyavardhan-l.github.io/lidar-compute-sizing/) has the charts, and the code and the decision log are on [GitHub](https://github.com/JeyaVardhan-L/lidar-compute-sizing).

---

[← back to the blog](/blog/)
