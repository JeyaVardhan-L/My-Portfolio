---
title: "GNSS jamming map"
summary: "Finds where satellite navigation is being jammed, using the position accuracy that aircraft broadcast about themselves."
date: 2026-12-15
side: software
featured: true
order: 2
tags: ["Python", "ADS-B", "H3", "Streamlit", "Geospatial"]
repo: "https://github.com/JeyaVardhan-L/GNSS-jamming-detection-ADS-B"
demo: "https://jeyavardhan-l.github.io/GNSS-jamming-detection-ADS-B/"
cover: ./cover.png
gallery:
  - { src: ./regions.png, caption: "Four regions on 15 June 2025. Green is clean, red is badly degraded, grey has too few aircraft to judge." }
specs:
  - { label: "Known incidents found", value: "4 of 4 inside the data window" }
  - { label: "False alarms", value: "0.046% in quiet control regions" }
  - { label: "Source estimate", value: "5.9 km median error, one simulated jammer" }
  - { label: "Data", value: "12 days of public ADS-B archives" }
home:
  figure: jam-map
  caption: "Real data from 15 June 2025. The bigger the dot, the more aircraft there reported a bad position."
  stat: { value: "4 of 4", label: "documented incidents found, out of the ones my 12 days of data cover" }
---

Every airliner broadcasts how much it trusts its own satellite position. When many aircraft in one area report poor accuracy at the same time, something is probably interfering with the signal. This project turns a day of those broadcasts into a map.

## How it works

- **Hexagon maps.** The world is split into H3 cells. A cell with no aircraft, or too few to judge, is shown as unknown, so a gap in coverage never looks like a clean sky.
- **Detection.** Each cell is compared with its own past, using a z-score that a few odd readings can't skew.
- **Spoofing.** A separate layer looks for tracks that make no sense: impossible jumps, aircraft piled on one spot, altitudes that disagree.
- **Source estimates.** The edges of the affected area give a likely location for the transmitter, with a 90% region around it.

## Results

I collected 18 documented incidents. Only four have a date and place inside my data, all in the Strait of Hormuz in June 2025, and the detector caught all four. In quiet control regions it raised a false alarm in 36 of 77,994 cell-days.

## What it can't tell you

Four incidents is a small test, and the map covers 12 days. ADS-B can't say which satellite system is affected, and on its own it can't separate jamming from spoofing. The 5.9 km figure comes from simulation; I have no confirmed jammer location to check against.
