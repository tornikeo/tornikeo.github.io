---
layout: post
title: "150 automated crossposts, 1 real iOS click"
date: 2026-11-29 11:30:00 +0400
description: "I wired an AI agent to crosspost an iOS puzzle app across 8 social platforms 3 times a day. PostHog showed 150 clicks a day until I filtered out bots."
permalink: /150-automated-crossposts-1-real-ios-click/
---

For [Edoku](https://edoku.app/ios), a hand-drawn doodle Sudoku app for iOS with zero numbers, organic posts on Threads (`@edoku.app`) were already driving steady App Store clicks. So I tried an obvious experiment: wire up an AI agent to automatically crosspost every Threads post across 8 other platforms, 3 times a day, with full UTM tagging and a daily PostHog stats digest.

Mechanically, the setup worked. Using browser automation and native APIs, the agent published to Instagram, Facebook, Pinterest, Bluesky, Reddit (`r/edoku_app`), Tumblr, Note.com Japan (translated into Japanese), and RedNote (translated into Simplified Chinese). Media fidelity stayed strict: untouched original resolution, no AI text overlays, and `utm_source` + `utm_campaign` parameters on every `edoku.app/ios` link.

Over 5 days, it published 20 posts across 7–8 platforms (~150 crossposts) completely unattended.

Then I checked PostHog.

## The bot-traffic trap

Our `edoku.app/ios` redirect runs through a Cloudflare Pages Function that logs a server-side `ios_redirected` event before sending users to the App Store. Right after crossposting started, `ios_redirected` jumped from ~38/day to 150/day.

It looked like growth until I inspected `user_agent`. Roughly 80% of the spike was link-preview crawlers (`facebookexternalhit/1.1`, `notebot`, `LivelapBot`, `diderot-bot`, `Googlebot-Image`, plus old spoofed Firefox/IE/Chrome-12 scrapers hitting Bluesky links). Every time the agent posted a new UTM link, preview bots fetched it 3 to 15 times.

Once bots and `unknown` OS hits were filtered out, the real numbers looked very different.

## The real 7-day numbers

With an iOS install-to-paid conversion rate around 2.5% (and ~40–50% click-to-install), you need roughly 80–100 real iOS clicks to earn 1 paying user.

Here is where real human `edoku.app/ios` clicks actually came from over the 7-day window (259 total human clicks, 123 on iOS, 143 `first_open` app installs):

| Channel | 7d iOS Clicks | 7d Total Human Clicks | Notes |
| --- | ---: | ---: | --- |
| **Threads** (`@edoku.app`) | **89** | 104 | Organic source account (~72% of all iOS clicks) |
| **Pinterest** (existing organic pins) | **18** | 60 | Older pins still ranking; new pins still indexing |
| **Direct / Link-in-bio** | **11** | 44 | Baseline + Instagram bio |
| **Creator portfolio** (`anitalakhadze.dev/work`) | **1** | 24 | Direct portfolio traffic |
| **All 8 automated crossposts combined** (~150 posts) | **1** | **7** | ~0.01 expected paying users |

Platform-by-platform breakdown across the 20 crossposted items:

| Platform | Posts | Views / Impressions | Engagement | 7d Crosspost iOS Clicks | Decision |
| --- | ---: | ---: | ---: | ---: | --- |
| **Instagram** (`@edoku.app`) | 20 | 730 reel plays | 6 followers | 0 tracked (bio link only) | Keep lean |
| **Facebook** (`Edoku` Page) | 20 | 401 reel plays | — | **1** (+1 desktop) | Keep lean |
| **Pinterest** (`edoku`) | 20 | 133 impressions | 1 save | 0 (existing pins got 18) | Keep lean |
| **Note.com JP** | 20 | 716 impr / 15 PV | 7 likes | 0 | Borderline |
| **Bluesky** | 20 | — | 2 followers, 6 likes | 0 (4 desktop/crawler) | Cut |
| **Reddit** (`r/edoku_app`) | 20 | — | 0 upvotes | 0 (1 Linux) | Cut |
| **Tumblr** | 19 | — | 0 notes | 0 | Cut |
| **RedNote (小红书)** | 11 | 1 view | 0 likes | 0 | Cut |

## Why automated crossposting didn't work

1. **Zero-follower accounts have zero distribution.** Posting 20 times into a 1-member subreddit (`r/edoku_app`), a 0-follower Tumblr, or a 2-follower Bluesky account reaches nobody.
2. **Cold accounts get sandboxed on discovery platforms.** On RedNote, a brand-new account with an overseas phone number that immediately started publishing via web Creator Center—without days of normal mobile browsing and engagement—landed in a 0-reach cold-start bucket (11 posts, 1 view, and an automated profile name reset).
3. **Distribution beats cleverness at zero followers.** We also tested photorealistic absurd posts (like a 12,000-year-old doodle Sudoku grid carved into a French cave). Even when the visual concept was genuinely funny, a great post on a 0-follower account still gets ~10 views.
4. **People follow people, not syndication feeds.** The one channel actually converting—Threads (89 iOS clicks/week)—works because it's a real creator sharing hand-drawn art and replying to real people.

## What I changed

- **Pruned the 4 dead platforms** (empty Reddit sub, Tumblr, Bluesky, RedNote) and dialed the remaining crossposter (Pinterest, Instagram, Facebook, Note.com JP) down from 3×/day to 1×/day, cutting ~75% of the token and browser burn.
- **Added bot filtering to server-side analytics** so crawler bursts never masquerade as traffic spikes again.
- **Shifted focus to human, founder-led distribution** in existing communities rather than broadcasting into empty brand accounts.

If you want to see the app behind this experiment, it's [Edoku on iOS](https://edoku.app/ios).
