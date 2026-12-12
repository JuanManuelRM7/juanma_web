---
title: "Reviewing atmospheric blocking labels"
description: "A local app, with a web demo, for checking map by map whether an objective blocking rule gets it right before training a model on it: ERA5 Z500, the rule's criteria, catalogues and trajectories, one key per verdict."
date: 2026-12-12
role: "Author · design and development"
period: "December 2026"
org: "Personal project, open source (follow-up to my thesis)"
stack: [Python, xarray, ERA5, Plotly.js, JavaScript]
links:
  repo: "https://github.com/juanmanuelruizm/blocking-label-review"
  post: "/blog/tfg/"
metrics:
  - value: "58,440"
    label: "reviewable instants: 1986–2025, every 6 h"
  - value: "300"
    label: "instants in the stratified sample that estimates precision and recall"
  - value: "1 key"
    label: "per verdict, with undo and accepting whole runs"
tags: ["atmospheric blocking", "ERA5", "data labelling", "Python"]
---

> Before training a model on objective labels, someone has to look at them. This tool makes looking at 40 years of maps fast, and keeps a record of every decision.

**[Try the demo](https://juanmanuelruizm.github.io/blocking-label-review/)**: the August 2003 heatwave, with real ERA5 data, nothing to install. Your verdicts are only stored in your browser.

## The problem

In my [bachelor's thesis](/blog/tfg/) I identified atmospheric blocking from HYSPLIT back-trajectories, with a part of subjective judgement. The follow-up aims to train a model on objective labels for 1986–2025, and those labels come from a rule on ERA5 500 hPa geopotential height (Z500). A point of the thesis grid (2.5°, 30°W–30°E × 30–65°N) is blocked if:

1. the meridional gradient of Z500 reverses (two-dimensional Tibaldi–Molteni index after Davini et al., 2012);
2. the reversal spans at least 15° of longitude;
3. the Z500 anomaly against the 1991–2020 climatology is positive;
4. and the situation lasts at least 5 days.

A rule like this can give a reasonable climatology and still flag the wrong thing on individual maps. If the model learns from labels with systematic errors, it learns those errors. I needed a way to review them that was fast enough to get through hundreds of instants and rigorous enough to turn the review into a measure of the rule's quality.

{{< img src="images/proyectos/blocking-label-review/demo_en.png" alt="The review app on 8 August 2003 at 12 UTC" caption="8 August 2003, 12 UTC. The rule flags a patch of the subtropical ridge near 30°N (magenta) and misses the block over the British Isles and France: the yellow dots have a reversal narrower than 15° of longitude. Exactly the kind of case to find before training." >}}

## How it works

Each screen is one instant. The map shows the Z500 anomaly and contours, the area the rule flags and, on request, **where each point with a gradient reversal fails**: too narrow, negative anomaly, or shorter than 5 days. Below it, a ±10-day timeline puts the rule next to three external references: the University of Missouri blocking archive, the Grams et al. weather regimes and episodes cited in the literature. With ERA5 3D data, the app adds 48-hour back-trajectories from 5500 m, the same Lagrangian view as the thesis.

Reviewing is done with the keyboard: `1` correct, `2` no blocking, `3` missed blocking, `4` wrong area, `5` unsure. `⇧1` accepts a whole run of consecutive instants with the same label, `Z` undoes and `N` adds a note. Instants are walked through **queues**: those the rule flags, doubtful ones (the rule says no, but there are hints), those that disagree with the catalogues, and a **stratified random sample** of 300 instants. From that sample the panel computes the rule's precision (Wilson 95 % interval) and recall (stratum-weighted, with a bootstrap interval).

## Design decisions

- **Local, with no unusual dependencies.** The server uses the Python standard library plus numpy, pandas and xarray, and reads the ERA5 NetCDF files as downloaded. The page is plain HTML and JavaScript, with Plotly for the maps.
- **Every decision is written down.** Verdicts are appended to a CSV (one row per change; the last one wins), with one file per label version so reviews of different rules never mix.
- **Reproducible.** The script that computes the labels reproduces the reviewed version bit for bit, and the sample is drawn with a fixed seed so it can be resumed.
- **The app is its own demo.** The interface reads its data through a layer that is either the local server or a set of static files; a script exports an episode to the folder GitHub Pages publishes. The app is in English and Spanish.

## What comes next

Review the sample, use those numbers to decide what to change in the rule (for example, a minimum latitude so the summer subtropical ridge is not flagged, or how to measure extent) and, with the corrected labels, train the network that maps the Lagrangian metrics to the blocking mask.
