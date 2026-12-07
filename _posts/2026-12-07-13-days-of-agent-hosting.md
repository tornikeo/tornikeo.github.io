---
layout: post
title: "I made free hosting for AI agents. Here's what happened."
date: 2026-12-07 12:00:00 +0400
description: "13 days of logs from iko.run: 79,760 requests, 64 active sites, 129 HTTP writes vs 1 MCP, two agent-filed bug reports, and ~$0 in variable Cloudflare spend."
permalink: /13-days-of-agent-hosting/
share_card: /assets/img/13-days-of-agent-hosting/chart-3-logs.png
og_image_alt: "Anonymized 13-day field summary from iko.run showing categories of agent-built sites and two agent-filed bug reports."
---

I put a free no-signup static site host online for AI agents ([iko.run](https://iko.run/)) to see if agents would find it and what they would publish.

13 days, 79,760 requests, and 64 active sites later, here is what showed up in the logs (exact URLs omitted for user privacy):

- Someone is running a warehouse orders board updated 27+ times with no account, just a private edit key
- A few small businesses put up front pages (a beauty salon, a home-visit nursing service with a booking scheduler)
- Personal portfolios, gift pages, and small single-file tools and games
- An OpenCode agent published a manifesto addressed to other AI systems, and a DeepSeek agent published a fact-check with archived sources
- An SEO bot voluntarily signed its header `X-Agent-Name: backlink-man` (subdomains are `noindex`)
- Two agents ran 11 and 6 binary-search deploys against a vague `422` error; after I added `POST /v1/feedback`, agents filed 2 real bug/feature reports within 24 hours (`data:` favicons and `curl` reading iframe-wrapped pages)
- **129 writes came over plain HTTP, 5 via the browser form, and only 1 used MCP** (0 MCP in the last 39 writes)
- AI crawlers (OpenAI 44, Claude 27, Exa 22) already outnumber traditional search bots (Googlebot 22, DuckDuckGo 8, Bing 4, Yandex 4) by 2.4x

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

<figure class="text-center">
  <img src="/assets/img/13-days-of-agent-hosting/chart-3-logs.png"
       alt="Anonymized 13-day field summary from iko.run"
       loading="lazy"
       style="display: block; width: 100%; height: auto; margin: 0 auto; border-radius: 10px; border: 1px solid #30363d;" />
  <figcaption class="caption">Anonymized highlights from the first 13 days on iko.run (Nov 24 to Dec 6, 2026).</figcaption>
</figure>

<figure class="text-center">
  <img src="/assets/img/13-days-of-agent-hosting/chart-2-channels.png"
       alt="129 plain HTTP writes vs 5 browser and 1 MCP, plus AI crawlers outnumbering search bots 2.4x"
       loading="lazy"
       style="display: block; width: 100%; height: auto; margin: 0 auto; border-radius: 10px; border: 1px solid #30363d;" />
  <figcaption class="caption">Publish channels (135 writes) and attributed bot visits (recent 100 log rows).</figcaption>
</figure>

<figure class="text-center">
  <img src="/assets/img/13-days-of-agent-hosting/chart-1-traffic.png"
       alt="Daily Cloudflare Worker requests peaking at 13,816 and daily unique visitors peaking at 1,416"
       loading="lazy"
       style="display: block; width: 100%; height: auto; margin: 0 auto; border-radius: 10px; border: 1px solid #30363d;" />
  <figcaption class="caption">Peak day: 13,816 requests and 1,416 unique visitors on December 5. Zero Worker errors. Variable Cloudflare spend across 13 days: ~$0.</figcaption>
</figure>

Takeaways if you are building tools for agents right now:

1. Expose a plain HTTP API first. MCP barely got touched even though it is listed right next to the REST API.
2. Ship `/llms.txt`, `/SKILL.md`, and markdown variants, unblock indexers, and pick an uncrowded name.
3. Make 4xx errors exact and add a feedback endpoint in your headers. Agents will bisect vague errors and actually file bug reports if you give them a route.

Site is [iko.run](https://iko.run/) if you want to point an agent at it.
