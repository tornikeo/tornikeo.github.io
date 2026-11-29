---
layout: post
title: "Crossposting doesn't seem to work"
date: 2026-11-29 12:15:00 +0400
description: "I automated crossposting to 8 platforms for an iOS puzzle app. Bot-filtered PostHog data showed 7 real clicks from roughly 150 posts."
permalink: /crossposting-doesnt-seem-to-work/
---

[Edoku](https://edoku.app/ios) is a hand-drawn doodle Sudoku app for iOS. Every row, column, and 3×3 box uses small drawings instead of numbers.

<figure class="text-center">
  <img src="/assets/img/crossposting-doesnt-seem-to-work/edoku-grid.jpg"
       alt="A 9x9 Edoku doodle Sudoku grid with hand-drawn shapes instead of numbers"
       loading="lazy"
       style="display: block; max-width: 420px; width: 100%; height: auto; margin: 0 auto; border-radius: 12px; border: 1px solid #e4e4e7;" />
  <figcaption class="caption">A 9×9 Edoku puzzle grid: standard Sudoku rules, zero numbers.</figcaption>
</figure>

The app's Threads account (`@edoku.app`) was already bringing in App Store clicks. I wanted to multiply that reach by syndicating the same posts everywhere else.

It didn't work.

## The problem

One paying user takes about **80 to 100 real iOS clicks**. The install-to-paid rate is around 2.5%, and roughly 40 to 50% of App Store clicks turn into installs.

One organic account caps reach at one audience. Reformatting and posting to seven or eight other networks every day is not realistic for a small team.

So I automated it.

## The solution (and why it failed)

I built an AI agent that pulled each `@edoku.app` Threads post and crossposted it to **8 platforms** three times a day: Instagram, Facebook, Pinterest, Bluesky, Reddit (`r/edoku_app`), Tumblr, Note.com Japan (translated), and RedNote (translated).

It ran for 5 days and published roughly 150 crossposts. Media quality stayed strict: full resolution, no AI text overlays, and `utm_source` plus `utm_campaign` tags on every `edoku.app/ios` link.

### The bot spike

The `edoku.app/ios` redirect logs a server-side `ios_redirected` event in PostHog before sending visitors to the App Store. Raw redirects jumped from about 38 a day to 150 a day right after automation started.

About **80% of that spike was link-preview bots**: `facebookexternalhit/1.1`, `notebot`, `LivelapBot`, `diderot-bot`, `Googlebot-Image`, and spoofed scrapers hitting Bluesky links. Every new UTM URL got 3 to 15 crawler hits within seconds.

### The real numbers

<figure class="text-center">
  <img src="/assets/img/crossposting-doesnt-seem-to-work/ios-clicks-chart.svg"
       alt="Comparison of bot-inflated crosspost hits versus real 7-day iOS clicks by channel in PostHog"
       loading="lazy"
       style="display: block; max-width: 100%; width: 100%; height: auto; margin: 0 auto;" />
  <figcaption class="caption">Bot-filtered PostHog data over 7 days (123 real iOS clicks, 143 first_open app installs).</figcaption>
</figure>

Across roughly 150 automated crossposts, the 8-platform machine produced **7 real human clicks**. Only one was on iOS, which works out to about 0.01 expected paying users.

The organic Threads account alone drove **89 iOS clicks**, about 72% of all iOS traffic. Older organic Pinterest pins drove **18 more**.

| Platform | Posts | Reach | 7d iOS clicks | Verdict |
| --- | ---: | --- | ---: | --- |
| **Instagram** (`@edoku.app`) | 20 | 730 reel plays | 0 tracked (bio link only) | Keep lean |
| **Facebook** (`Edoku` Page) | 20 | 401 reel plays | **1** (+1 desktop) | Keep lean |
| **Pinterest** (`edoku`) | 20 | 133 impressions | 0 (older pins got 18) | Keep lean |
| **Note.com JP** | 20 | 716 impr / 15 PV | 0 | Borderline |
| **Bluesky** | 20 | 2 followers | 0 | Cut |
| **Reddit** (`r/edoku_app`) | 20 | 0 upvotes | 0 | Cut |
| **Tumblr** | 19 | 0 notes | 0 | Cut |
| **RedNote (小红书)** | 11 | 1 view | 0 | Cut |

### Why it failed

1. **Zero-follower accounts have zero distribution.** Posting 20 times into an empty subreddit (`r/edoku_app`), a 0-follower Tumblr, or a 2-follower Bluesky account reaches almost no one.
2. **New accounts get sandboxed.** RedNote put a new account with an overseas number into a 0-reach bucket after it started posting from the web Creator Center without normal mobile browsing: 11 posts, 1 view, and a profile reset.
3. **Creative cannot fix zero distribution.** We tested a photorealistic 12,000-year-old doodle Sudoku in a French cave. On a 0-follower account it still got a handful of views.

<figure class="text-center">
  <img src="/assets/img/crossposting-doesnt-seem-to-work/cave-edoku.jpg"
       alt="Photorealistic cave wall painting showing a doodle Sudoku grid in ochre and charcoal"
       loading="lazy"
       style="display: block; max-width: 460px; width: 100%; height: auto; margin: 0 auto; border-radius: 12px;" />
  <figcaption class="caption">A test post ("Archaeologists just uncovered a 12,000-year-old Edoku grid in a French cave. Still unsolved.").</figcaption>
</figure>

## Conclusion

Automated crossposting looks productive: the agent keeps shipping posts and the dashboards fill up. It did not move iOS installs.

What I changed:

- Turned off Reddit, Tumblr, Bluesky, and RedNote. Cut Pinterest, Instagram, Facebook, and Note.com Japan from 3 posts a day to 1.
- Filtered bots in analytics. Server-side redirect counts are useless without user-agent filtering.
- Moved the effort back to Threads, where a person shares the work and replies to people.

[Edoku on iOS](https://edoku.app/ios)
