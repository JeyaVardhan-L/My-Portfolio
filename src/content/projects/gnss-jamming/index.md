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
  - { label: "Data", value: "12 days of public ADS-B archives" }
home:
  figure: jam-map
  caption: "Real data from 15 June 2025. The bigger the dot, the more aircraft there reported a bad position."
  stat: { value: "4 of 4", label: "documented incidents found, out of the ones my 12 days of data cover" }
---

Every airliner broadcasts how much it trusts its own satellite position. When many aircraft in one area report poor accuracy at once, something is probably interfering, and this draws it on a map.

It caught all 4 documented incidents that fall inside my 12 days of data. That is a small test, and on its own this data cannot tell jamming from spoofing.
