---
title: "Vector: my day in one direction"
description: "A native iPhone and Apple Watch app I built for myself: workouts, food, water, spending, calendar and English in one place, with an arrow that shows how far along the day I am."
note: "It isn't on the App Store. I use it every day and show it here as a project. The screens on this page are mock-ups with sample data."
date: 2026-11-13
lastmod: 2026-12-12
layout: vector
role: "Author · design and development"
period: "2026"
org: "Personal project"
stack: [Swift, SwiftUI, SwiftData, HealthKit, WidgetKit, WatchConnectivity, EventKit, App Intents, Vision, Core Graphics, Swift Charts]
metrics:
  - value: "9"
    label: "modules in a single app"
  - value: "4"
    label: "targets: iPhone, watch, widgets and complications"
  - value: "~44,000"
    label: "lines of Swift"
  - value: "ES · EN"
    label: "following the device language, in light and dark"
tags: ["iOS", "watchOS", "SwiftUI", "product"]
---

{{< vx-row stage="phone" kicker="The idea" >}}
## One arrow instead of six rings

Each day has a handful of goals: eat enough, drink, train if it's a training day, the English lesson, the tasks. The number counts the ones you've met. The arrow counts partial progress too, so it moves even before you've closed any of them.

- Only what makes sense today counts: on a rest day, the workout goal isn't there.
- The same calculation on the iPhone, the watch and the widget.
{{< /vx-row >}}

{{< vx-row stage="calendar" kicker="Workouts" flip="true" >}}
## The training month at a glance

Four weeks in a grid: the previous two, the current one and the next. Done days are filled and planned ones are outlined, so what happened and what's coming never get mixed up.

- Running in orange and gym in indigo; if a day has both, half and half.
- Done days come from Health, planned ones from the system calendar.
{{< /vx-row >}}

{{< vx-row stage="share" kicker="Sharing" >}}
## Your run, with your photo and every stat where you want it

To share a run you pick a photo and build the card in a studio: every stat is a piece you drag, enlarge or rotate with two fingers. There are centre guides and a bin at the bottom to remove whatever you don't need.

- Three backgrounds: your photo with the street map behind you, like a watermark; half map and half photo; or just the photo.
- Pieces for everything: the big number, place and date, a map window, distance, time, pace, best km, heart rate, elevation gain, the weather on the day, and charts of pace, heart rate, elevation, temperature and splits.
- The big number can go behind you: the iPhone cuts you out with Vision and places it where you cover it a little, never over your face. Four templates to start from, and your layout is saved for next time.
{{< /vx-row >}}

{{< vx-row stage="english" kicker="English" flip="true" >}}
## Phrasal verbs, in short lessons

A course of 420 meanings across 25 topics, from the essentials to work, travel or emotions. It starts with the 85 that have already come up in my classes, and each lesson mixes three new ones with the reviews that are due.

- Seven kinds of exercise: what it means, which one it is, filling the gap, matching, putting the words in order, typing it, and whether it splits around a pronoun.
- Spaced repetition per meaning: what you miss comes back the same day, and what you get right takes longer and longer to come back.
- XP and a streak, and the lesson counts as a goal for the day. The watch has a quick review, and the widgets and the watch face show a different phrasal verb every hour.
{{< /vx-row >}}

{{< vx-block stage="watches" kicker="Apple Watch" >}}
## The whole app on your wrist

It isn't a remote for the iPhone. The watch has one page per module: you log water, food or an expense right there, start the gym routine or the run, review English, and everything syncs back to the iPhone. If the watch app closes in the middle of a workout, it recovers it.

For the watch face there are complications that fit between the hour markers: days to the next race, the best time to run according to the forecast, what's left of the budget, this week's kilometres, shoe wear, the day's goals, the English lesson and a different phrasal verb every hour.

And inside the app there's a face mode: the time in hand-drawn marker digits that are redrawn every minute, this week's kilometres and the budget as arcs, steps and heart rate, and the phrasal verb of the hour curved along the bottom. With your wrist down it dims and only the time changes.
{{< /vx-block >}}

{{< vx-row stage="run" kicker="Running coach" >}}
## A race plan that knows when to back off

The watch reads races from the calendar and sets up the goal: distance, time and an even pace. Alerts take the whole screen: one word, the number in huge type and a green, yellow or red background depending on how you're doing, so you get them at a glance mid-run. At every kilometre, its pace and the gap to the plan. And heart rate comes before pace.

- With a sustained high heart rate it won't ask you to speed up, even if you're behind.
- If the plan is no longer reachable without overreaching, it adjusts to a realistic finish.
- With heat in the forecast it offers a longer target before you start and is more cautious during the run.
{{< /vx-row >}}

{{< vx-row stage="widgets" kicker="Widgets" flip="true" >}}
## What matters, without opening the app

Widgets for the Home Screen and the Lock Screen, in the same language as the watch alerts: big numbers, little text and a background in the colour of how you're doing. Rest between sets shows up as a Live Activity.

- Spending: this month's in green, yellow or red depending on the projection, how the month will end with its margin and the chance of going over budget, and what you've saved.
- Water fills the background as you drink, with buttons to add more without opening the app.
- Today's goals as a ring with one segment per goal, and this week's kilometres against last week's.
- English: a different phrasal verb every hour, or just the expression, to reveal the meaning with a tap.
{{< /vx-row >}}

{{< vx-row stage="car" kicker="CarPlay · StandBy" >}}
## The training month, on the dashboard

The workout calendar also lives on the car screen. It's designed for that place: large numbers, nothing to tap and no battery drain, because it only redraws when a day changes.

- The same widget works in StandBy, with the iPhone charging in landscape.
{{< /vx-row >}}

{{< vx-block kicker="Everything inside" >}}
## Nine modules, one app
{{< /vx-block >}}

{{< vx-tiles >}}
{{< vx-tile k="Running" color="run" title="A projected time for every race" >}}It reads races from the calendar, estimates your time from your recent runs and gives you the pace per kilometre. Splits, heart-rate zones and cadence, live, the kilometres on each pair of shoes and, for Strava, every run as a file you upload by hand.{{< /vx-tile >}}
{{< vx-tile k="Gym" color="gym" title="Routines you follow from the watch" >}}An exercise catalogue, sets with last time's reference, and a rest timer that stays visible even with the iPhone locked. Every session goes into Health, including the ones done on the iPhone, and comes out as a file, with its sets, to upload to Strava by hand.{{< /vx-tile >}}
{{< vx-tile k="Food" color="warn" title="A calorie goal that moves with you" >}}Resting energy plus the real activity Health measures, so it rises through the day. Thousands of foods offline and a barcode scanner.{{< /vx-tile >}}
{{< vx-tile k="Spending" color="accent" title="How the month will end, not just how it's going" >}}A budget per category and per month, yearly costs spread month by month, and a month-end projection that accounts for pending fixed costs and your variable spending rate, with an 80% margin and the chance of going over. Around 120 icons by theme, and you can also log an expense by telling Siri or from Control Centre.{{< /vx-tile >}}
{{< vx-tile k="Water and creatine" color="water" title="Log in one tap, from wherever you are" >}}From the app, the watch, the widget or the watch face. The litre goal is yours, and creatine is ticked off when you take it.{{< /vx-tile >}}
{{< vx-tile k="Calendar and weather" color="accent" title="Every event, with its forecast" >}}System calendar and reminders in one view. Next to each event, the forecast for that place and time, and a heads-up beforehand if rain, heat or an official warning is coming.{{< /vx-tile >}}
{{< vx-tile k="English" color="gym" title="A phrasal verb course" >}}420 meanings across 25 topics, with spaced repetition, XP and a streak. A quick review on the watch and a phrasal verb every hour in the widgets and on the watch face. The lesson, or the question of the day, counts as a goal.{{< /vx-tile >}}
{{< vx-tile k="Achievements" color="warn" title="XP, levels and medals" >}}Everything you do adds up. More than a hundred medals, a streak that rewards consistency and, at the end of the year, a recap of what you ran, trained and spent.{{< /vx-tile >}}
{{< vx-tile k="Lab" color="muted" title="What moves together in your days" >}}It cross-references food, spending and training over the last 120 days: Pearson correlation with its confidence interval, a significance test and day-to-next-day relationships. It shows the scatter plot, not just the number.{{< /vx-tile >}}
{{< /vx-tiles >}}

{{< vx-block kicker="How it's built" >}}
## Native, no server and no accounts

Everything lives on the iPhone and the watch. Health data comes from Health, the schedule from the system calendar, and weather from a public forecast. There's no backend and no sign-up: the iPhone and the watch talk to each other directly and each keeps its own data.

The interface uses a palette with two values per colour, so the app and its widgets follow the system's light or dark appearance, and every string exists in Spanish and English. There are eight accent colours to choose from, all with enough contrast to read well in light and dark, each with a matching icon, and the Today screen can be arranged as you like.
{{< /vx-block >}}
