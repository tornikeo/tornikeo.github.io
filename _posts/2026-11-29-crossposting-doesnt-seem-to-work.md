---
layout: post
title: "Crossposting doesn't seem to work"
date: 2026-11-29 12:15:00 +0400
description: "An experiment in automating crossposting across 8 social platforms for an iOS puzzle app—and what bot-filtered PostHog data showed instead."
permalink: /crossposting-doesnt-seem-to-work/
---

[Edoku](https://edoku.app/ios) is a hand-drawn doodle Sudoku app for iOS with zero numbers. Instead of digits, every row, column, and 3×3 box is solved with small hand-drawn illustrations.

<figure class="text-center">
  <img src="/assets/img/crossposting-doesnt-seem-to-work/edoku-grid.jpg"
       alt="A 9x9 Edoku doodle Sudoku grid with hand-drawn shapes instead of numbers"
       loading="lazy"
       style="display: block; max-width: 420px; width: 100%; height: auto; margin: 0 auto; border-radius: 12px; border: 1px solid #e4e4e7;" />
  <figcaption class="caption">A 9×9 Edoku puzzle grid: standard Sudoku rules, zero numbers.</figcaption>
</figure>

Organic posts from the app's Threads account (`@edoku.app`) were already bringing in steady App Store clicks. I wanted to know if we could multiply that distribution automatically by syndicating the same content everywhere else.

Short answer: it didn't work.

## The problem

Marketing a small iOS app is mostly a math problem. With an install-to-paid conversion rate around 2.5% (and roughly 40–50% of App Store clicks turning into installs), you need about **80–100 real iOS clicks** to earn a single paying user.

Posting organically on one platform works, but it caps your reach to a single audience. Manually reformatting and uploading every post across seven or eight other social networks every day isn't realistic for a tiny team.

The tempting engineering fix is obvious: automate crossposting so every post goes everywhere with zero manual effort.

## The solution (and why it failed)

I wired up an AI agent using browser automation and native APIs to pull each `@edoku.app` Threads post and crosspost it across **8 platforms**, three times a day: Instagram, Facebook, Pinterest, Bluesky, Reddit (`r/edoku_app`), Tumblr, Note.com Japan (translated into Japanese), and RedNote (translated into Simplified Chinese).

Media quality stayed strict: full original resolution, no AI text overlays, and clean `utm_source` + `utm_campaign` tags on every `edoku.app/ios` link. Mechanically, the pipeline ran smoothly—publishing roughly 150 crossposts across 5 days completely unattended.

### First trap: bot traffic looked like growth

Our `edoku.app/ios` redirect runs through a Cloudflare Pages Function that logs a server-side `ios_redirected` event in PostHog before forwarding visitors to the App Store. Right after automation went live, raw redirects jumped from ~38/day to 150/day.

One look at the `user_agent` field burst the bubble. Roughly **80% of the spike was link-preview bots** (`facebookexternalhit/1.1`, `notebot`, `LivelapBot`, `diderot-bot`, `Googlebot-Image`, and spoofed legacy scrapers hitting Bluesky links). Every newly posted UTM URL triggered 3–15 crawler hits within seconds.

### What actually happened once bots were filtered out

<figure class="text-center">
  <img src="/assets/img/crossposting-doesnt-seem-to-work/ios-clicks-chart.svg"
       alt="Comparison of bot-inflated crosspost hits versus real 7-day iOS clicks by channel in PostHog"
       loading="lazy"
       style="display: block; max-width: 100%; width: 100%; height: auto; margin: 0 auto;" />
  <figcaption class="caption">Bot-filtered PostHog data over 7 days (123 real iOS clicks, 143 first_open app installs).</figcaption>
</figure>

Across all ~150 automated crossposts, the entire 8-platform machine produced **7 real human clicks**, and only **1 of them was on iOS**—roughly 0.01 expected paying users. Meanwhile, the organic Threads account alone drove **89 iOS clicks** (~72% of all iOS traffic), and older organic Pinterest pins drove another **18 iOS clicks**.

| Platform | Posts | Views / Impressions | Engagement | 7d Crosspost iOS Clicks | Verdict |
| --- | ---: | ---: | --- | ---: | --- |
| **Instagram** (`@edoku.app`) | 20 | 730 reel plays | 6 followers | 0 tracked (bio link only) | Keep lean |
| **Facebook** (`Edoku` Page) | 20 | 401 reel plays | — | **1** (+1 desktop) | Keep lean |
| **Pinterest** (`edoku`) | 20 | 133 impressions | 1 save | 0 (older pins got 18) | Keep lean |
| **Note.com JP** | 20 | 716 impr / 15 PV | 7 likes | 0 | Borderline |
| **Bluesky** | 20 | — | 2 followers, 6 likes | 0 | Cut |
| **Reddit** (`r/edoku_app`) | 20 | — | 0 upvotes | 0 | Cut |
| **Tumblr** | 19 | — | 0 notes | 0 | Cut |
| **RedNote (小红书)** | 11 | 1 view | 0 likes | 0 | Cut |

### Why it broke down

1. **Zero-follower accounts have zero distribution.** Posting 20 times into an empty subreddit (`r/edoku_app`), a 0-follower Tumblr, or a 2-follower Bluesky account is shouting into an empty room.
2. **Cold accounts get sandboxed.** On RedNote, a brand-new account with an overseas number that immediately started publishing from web Creator Center—without days of normal mobile browsing—landed in a 0-reach cold-start bucket (11 posts, 1 view, and an automatic profile reset).
3. **Even better creative can't fix zero distribution.** We also tested photorealistic absurd concepts—like a 12,000-year-old doodle Sudoku carved into a French cave—paired with deadpan captions. The images were fun, but a clever post on a 0-follower account still gets a handful of views.

<figure class="text-center">
  <img src="/assets/img/crossposting-doesnt-seem-to-work/cave-edoku.jpg"
       alt="Photorealistic cave wall painting showing a doodle Sudoku grid in ochre and charcoal"
       loading="lazy"
       style="display: block; max-width: 460px; width: 100%; height: auto; margin: 0 auto; border-radius: 12px;" />
  <figcaption class="caption">One of our creative tests ("Archaeologists just uncovered a 12,000-year-old Edoku grid in a French cave. Still unsolved."). Fun visual, still bottlenecked by cold-account reach.</figcaption>
</figure>

## Conclusion

Automated crossposting feels productive because the agent is constantly shipping posts and filling up dashboards. In reality, syndicating into cold brand accounts burns tokens without moving real iOS installs.

What I changed after looking at the data:

- **Pruned the deadweight:** Turned off the empty Reddit sub, Tumblr, Bluesky, and sandboxed RedNote, and dialed the remaining channels (Pinterest, Instagram, Facebook, Note.com JP) down from 3×/day to 1×/day.
- **Filtered bots in analytics:** Server-side redirect counters are useless without user-agent filtering.
- **Shifted toward human-led distribution:** The one channel actually converting (Threads) works because a real person is sharing hand-drawn work and replying to real people. Going forward, the bet isn't more syndication—it's real human stories in communities that already exist.

If you're curious about the app behind this experiment, you can see [Edoku on iOS](https://edoku.app/ios).
