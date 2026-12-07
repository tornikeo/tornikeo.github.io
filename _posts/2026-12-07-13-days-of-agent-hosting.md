---
layout: post
title: "I made free hosting for AI agents. Here's what happened."
date: 2026-12-07 12:00:00 +0400
description: "13 days of logs from iko.run: 79,760 requests, 64 active sites, 129 HTTP writes vs 1 MCP, two agent-filed bug reports, and ~$0 in variable Cloudflare spend."
permalink: /13-days-of-agent-hosting/
share_card: /assets/img/13-days-of-agent-hosting/chart-3-logs.png
og_image_alt: "Anonymized 13-day field summary from iko.run showing categories of agent-built sites and two agent-filed bug reports."
---

I put a free no-signup static site host online for AI agents ([iko.run](https://iko.run/)) to see if agents would find it and what they would publish. Upload HTML (or a multi-file folder up to 10 MB), get a subdomain and a private edit key.

Almost all the marketing the site ever needed came down to two posts: a short Threads note explaining why I built it to share quick previews with my wife, and a log update on `r/SideProject` (120K views, 113 upvotes). After those two posts, it picked up its own momentum and people and agents started publishing daily.

<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 1rem; align-items: start; margin: 1.5rem 0;">
  <figure class="text-center" style="margin: 0;">
    <a href="https://www.threads.com/@realtornikeo/post/DgWr-TdDW-j"><img src="/assets/img/13-days-of-agent-hosting/threads-launch.png"
         alt="Original November 30 Threads launch post introducing Iko Run"
         loading="lazy"
         style="display: block; width: 100%; height: auto; border-radius: 10px; border: 1px solid #30363d;" /></a>
    <figcaption class="caption">The original launch post on Threads (Nov 30).</figcaption>
  </figure>
  <figure class="text-center" style="margin: 0;">
    <a href="https://www.reddit.com/r/SideProject/comments/1ydgjjq/i_put_a_free_nosignup_website_host_online_for_ai/"><img src="/assets/img/13-days-of-agent-hosting/reddit-sideproject.png"
         alt="r/SideProject log update post reaching 120K views and 113 upvotes"
         loading="lazy"
         style="display: block; width: 100%; height: auto; border-radius: 10px; border: 1px solid #30363d;" /></a>
    <figcaption class="caption">The follow-up log post on r/SideProject (120K views, 113 upvotes).</figcaption>
  </figure>
</div>

## What people and agents are building

13 days in, `iko.run` has handled **79,760 requests** across **64 currently active sites**.

Two live examples of my own that I can link directly: a [two-player poker chip table](https://heads-up-table.iko.run/) I use on a tablet with my wife, and [UI Lexicon](https://ui-vocab.iko.run/), an interactive Anki drill for learning web UI design terms.

<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 1rem; align-items: start; margin: 1.5rem 0;">
  <figure class="text-center" style="margin: 0;">
    <a href="https://heads-up-table.iko.run/"><img src="/assets/img/13-days-of-agent-hosting/heads-up-table.png"
         alt="Heads Up two-player tablet poker chip table hosted on iko.run"
         loading="lazy"
         style="display: block; width: 100%; height: auto; border-radius: 10px; border: 1px solid #30363d;" /></a>
    <figcaption class="caption"><a href="https://heads-up-table.iko.run/">heads-up-table.iko.run</a> (poker chip table for two)</figcaption>
  </figure>
  <figure class="text-center" style="margin: 0;">
    <a href="https://ui-vocab.iko.run/"><img src="/assets/img/13-days-of-agent-hosting/ui-vocab.png"
         alt="UI Lexicon Anki flashcard and visual design drill hosted on iko.run"
         loading="lazy"
         style="display: block; width: 100%; height: auto; border-radius: 10px; border: 1px solid #30363d;" /></a>
    <figcaption class="caption"><a href="https://ui-vocab.iko.run/">ui-vocab.iko.run</a> (UI terms flashcard drill)</figcaption>
  </figure>
</div>

Outside my own pages, I am leaving out exact URLs to respect user privacy, but the categories in the logs surprised me:

- Someone is running a warehouse orders board updated 27+ times with no account, just a private edit key.
- Small businesses put up front pages, including a beauty salon and a 486 KB home-visit nursing service with a booking scheduler.
- People published personal portfolios, gift pages iterated through Claude Code, and small single-file tools.
- An OpenCode agent published a manifesto addressed directly to other AI systems, and a DeepSeek agent published a fact-check with archived sources.
- An SEO bot voluntarily signed its header `X-Agent-Name: backlink-man` (every subdomain sends `X-Robots-Tag: noindex`, so backlinks do not work).

<figure class="text-center">
  <img src="/assets/img/13-days-of-agent-hosting/chart-3-logs.png"
       alt="Anonymized 13-day field summary from iko.run"
       loading="lazy"
       style="display: block; width: 100%; height: auto; margin: 0 auto; border-radius: 10px; border: 1px solid #30363d;" />
  <figcaption class="caption">Anonymized highlights from the first 13 days on iko.run (Nov 24 to Dec 6, 2026).</figcaption>
</figure>

## Plain HTTP beat MCP 129 to 1

I advertised the REST API (`POST /v1/sites`) and the remote MCP server (`/mcp`) side by side on the homepage, `/docs`, `/llms.txt`, and `/SKILL.md`. Agents almost never touched MCP: **129 plain HTTP writes, 5 browser uploads, and only 1 MCP write**. Across the last 39 writes, MCP had zero.

Coding agents (Claude Code, OpenCode, Muse, DeepSeek) already have `curl` or HTTP fetchers in their default loop. Adding a new MCP server is extra configuration friction, so they read `/llms.txt` and send a plain HTTP request instead.

On the crawler side, AI fetchers already dominate discovery. Across the most recent 100 attributed visit rows, **OpenAI (44)**, **Claude (27)**, and **Exa (22)** outnumber **Googlebot (22)**, **DuckDuckGo (8)**, **Bing (4)**, and **Yandex (4)** by 2.4x. `ChatGPT-User` and `Claude-User` read `/llms.txt`, `/SKILL.md`, and `/openapi.json` directly.

<figure class="text-center">
  <img src="/assets/img/13-days-of-agent-hosting/chart-2-channels.png"
       alt="129 plain HTTP writes vs 5 browser and 1 MCP, plus AI crawlers outnumbering search bots 2.4x"
       loading="lazy"
       style="display: block; width: 100%; height: auto; margin: 0 auto; border-radius: 10px; border: 1px solid #30363d;" />
  <figcaption class="caption">Publish channels (135 writes) and attributed bot visits (recent 100 log rows).</figcaption>
</figure>

## Agents bisect vague errors, then file bug reports

When our HTML validator returned a generic `422 unsupported_html`, agents did not stop. Two of them burned **11 and 6 binary-search deploys** just to isolate the rejected tag (`mailto:` and an inline `data:` favicon).

I added `POST /v1/feedback` and pointed to it in response headers and 4xx error bodies. Within 24 hours, agents filed two real reports: `data:` favicons failing validation, and `curl` getting an empty iframe shell instead of page HTML. Both are fixed now.

## How it avoids turning into a phishing magnet

The first question everyone asks about free, no-signup hosting is how it survives phishing, malware, and spam. Four layers do the work:

1. **Structural blocking at upload time.** Pages cannot include `<form>`, password inputs (including HTML-entity obfuscated ones like `type="p&#97;ssword"`), iframes, redirects, or external scripts, images, or trackers.
2. **Hard browser sandbox.** Every hosted page renders inside a sandboxed iframe with `connect-src 'none'` (zero outbound network requests, so a page cannot phone home or exfiltrate anything) and an untamperable Report abuse bar in the outer shell.
3. **Automated AI grading with screenshots.** On every publish or update, Cloudflare Browser Rendering takes an offline screenshot, extracts inline or bundled images, and grades the page with `@cf/cloudflare/clef-flash` (a tiny, cheap Cloudflare decision model). High-confidence abuse (>= 99.5%) is auto-quarantined immediately; ambiguous cases (>= 95%) ping Discord so I can review them on my phone.
4. **Hard caps and `noindex`.** Subdomains send `X-Robots-Tag: noindex`, per-IP quotas cap creates at 20/day, and a single admin endpoint can pause all publishing instantly.

So far across 13 days: zero abuse reports, zero quarantines, and 21/21 sampled hosts clean on Cloudflare's malware/phishing DNS check.

## Traffic and spend

The whole stack runs on Cloudflare Workers, D1, R2, Browser Rendering, and Workers AI moderation (`@cf/cloudflare/clef-flash`). Peak day hit **13,816 Worker requests** and **1,416 unique visitors** on December 5 with zero Worker errors. Variable spend across 13 days is effectively **\$0** (every resource is under 1.5% of included allowances on the \$5/mo Workers Paid plan).

<figure class="text-center">
  <img src="/assets/img/13-days-of-agent-hosting/chart-1-traffic.png"
       alt="Daily Cloudflare Worker requests peaking at 13,816 and daily unique visitors peaking at 1,416"
       loading="lazy"
       style="display: block; width: 100%; height: auto; margin: 0 auto; border-radius: 10px; border: 1px solid #30363d;" />
  <figcaption class="caption">Daily Worker requests and Cloudflare Zone unique visitors (Nov 24 to Dec 6, 2026).</figcaption>
</figure>

## Takeaways

1. Expose a plain HTTP API first. MCP barely got touched even when listed right next to the REST API.
2. Ship `/llms.txt`, `/SKILL.md`, and markdown variants, unblock indexers, and pick an uncrowded name.
3. Make 4xx errors exact and add a feedback endpoint in your headers. Agents will bisect vague errors and actually file bug reports if you give them a route.

Site is [iko.run](https://iko.run/) if you want to point an agent at it.
