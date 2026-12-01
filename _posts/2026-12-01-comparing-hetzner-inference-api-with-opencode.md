---
layout: post
title: "Comparing hetzner inference API with OpenCode"
date: 2026-12-01 16:35:00 +0400
description: "GLM-5.3 on Hetzner and OpenCode Go Plus. Interactive benchmarks, website screenshots, and a side-by-side Pi demo."
permalink: /comparing-hetzner-inference-api-with-opencode/
og_image: https://tornikeo.com/assets/media/comparing-hetzner-inference-api-with-opencode/pi-demo-poster.jpg
og_image_alt: "Side-by-side Pi harness run on Hetzner and OpenCode Go Plus"
_styles: |
  .glm-benchmark {
    --benchmark-hetzner: oklch(0.48 0.13 250);
    --benchmark-opencode: oklch(0.49 0.16 30);
  }
  .dark .glm-benchmark {
    --benchmark-hetzner: oklch(0.77 0.11 245);
    --benchmark-opencode: oklch(0.74 0.14 35);
  }
  .benchmark-plus { cursor: pointer; color: var(--muted-foreground); font-weight: 600; width: 1.5rem; height: 1.5rem; line-height: 1; vertical-align: baseline; }
  .benchmark-plus:hover, .benchmark-plus:focus-visible { color: var(--foreground); background: var(--muted); border-radius: 50%; }
  .benchmark-aside { color: var(--muted-foreground); font-size: .92em; }
  .benchmark-notes { margin-top: 2rem; font-size: .875rem; color: var(--muted-foreground); }
---

{% assign assets = '/assets/media/comparing-hetzner-inference-api-with-opencode/' | relative_url %}
{% assign chart_data = assets | append: 'results.json' %}

Hetzner was faster on a fresh 10,000-token prompt and across four edits to a pottery studio website. OpenCode Go Plus produced the site that let me book, refresh, and cancel. On Hetzner’s site, a stuck booking dialog blocked the page after the second edit.

| Task | Hetzner | OpenCode Go Plus |
|---|---:|---:|
| One fresh repository prompt | 2.96 s · 0.850¢ | 19.04 s · 0.628¢ |
| Four website edits combined | 2m 08s · 12.86¢ | 2m 51s · 6.41¢ |

The table compares estimated pay-as-you-go prices. I paid **$0 extra on my $40/month Go Plus subscription**. <button hidden type="button" class="benchmark-plus" aria-label="How OpenCode prices were calculated" aria-expanded="false" aria-controls="note-prices">+</button> <span class="benchmark-aside" id="note-prices">I applied OpenCode Console’s promotional rates to the fresh input, cached input, and output tokens measured on Go Plus. All prices are US cents before tax.</span>

<span id="one-api-request"></span>

**Hetzner generated 142 output tokens/s. OpenCode generated 75.** <button hidden type="button" class="benchmark-plus" aria-label="How generation speed was measured" aria-expanded="false" aria-controls="note-speed">+</button> <span class="benchmark-aside" id="note-speed">Medians across 12 requests per provider, including reasoning tokens. Each prompt type ran four times. The chart shows median time to the complete answer and average price per request.</span>

<div class="glm-benchmark not-prose rounded-xl border border-border bg-card p-3" data-benchmark-chart="streaming" data-benchmark-source="{{ chart_data }}" hidden></div>

| Task | Hetzner | OpenCode |
|---|---:|---:|
| Short JS | 2.81 s · 0.125¢ | 11.57 s · 0.071¢ |
| Fresh repo | 2.96 s · 0.850¢ | 19.04 s · 0.628¢ |
| Repeated repo | 2.21 s · 0.283¢ | 16.42 s · 0.284¢ |


<span id="four-edits-to-a-pottery-studio-website"></span>

**Hetzner finished three of the four website edits faster.** OpenCode was slightly faster on mobile booking. <button hidden type="button" class="benchmark-plus" aria-label="What the edit timings include" aria-expanded="false" aria-controls="note-turns">+</button> <span class="benchmark-aside" id="note-turns">Each provider ran one continuous Pi session. Times and costs include every model request and tool call, including edits that failed browser checks.</span>

<div class="glm-benchmark not-prose rounded-xl border border-border bg-card p-3" data-benchmark-chart="turns" data-benchmark-source="{{ chart_data }}" hidden></div>

| Task | Hetzner | OpenCode |
|---|---:|---:|
| Build site | 32.99 s · 1.556¢ | 58.85 s · 1.079¢ |
| Filters + booking | 39.32 s · 2.743¢ | 41.62 s · 1.228¢ |
| Mobile booking | 34.69 s · 3.461¢ | 34.47 s · 1.493¢ |
| Save + cancel | 20.80 s · 5.099¢ | 35.60 s · 2.610¢ |

| Browser check after each edit | Hetzner | OpenCode Go Plus |
|---|---|---|
| Initial site and booking | Booking worked at 390 px | Booking worked, page overflowed at 390 px |
| Workshop filters | Stuck dialog blocked clicks | Filter and booking passed |
| Mobile booking | Dialog still blocked the page | Fit at 320 and 390 px, rejected invalid email, confirmed booking |
| Save and cancel | Dialog blocked the flow | Booking survived refresh and could be cancelled |

<div class="grid grid-cols-2 items-start gap-3 sm:gap-5">
  <figure class="m-0">
    <a href="{{ assets }}hetzner-mobile.png"><img class="m-0 block w-full rounded-lg border border-border" src="{{ assets }}hetzner-mobile.png" width="390" height="844" loading="lazy" alt="Hetzner’s Soft Clay website with the booking dialog covering the mobile landing page" /></a>
    <figcaption><strong>Hetzner</strong><br />The booking dialog on initial load.</figcaption>
  </figure>
  <figure class="m-0">
    <a href="{{ assets }}opencode-go-mobile.png"><img class="m-0 block w-full rounded-lg border border-border" src="{{ assets }}opencode-go-mobile.png" width="390" height="844" loading="lazy" alt="OpenCode Go Plus’s Soft Clay mobile landing page with studio information and workshop navigation" /></a>
    <figcaption><strong>OpenCode Go Plus</strong><br />The mobile landing page on initial load.</figcaption>
  </figure>
</div>


<span id="pi-demo"></span>

Both providers started with the same site and received one new prompt to add opening hours and a contact link. Both made the edit. Hetzner took **8.64 s** and OpenCode Go Plus took **29.47 s**.

<figure>
  <video class="block h-auto w-full rounded-lg border border-border" controls playsinline preload="none" width="1280" height="720" poster="{{ assets }}pi-demo-poster.jpg" aria-label="Side-by-side Pi harness demo on Hetzner and OpenCode Go Plus">
    <source src="{{ assets }}pi-demo.mp4" type="video/mp4" />
  </video>
  <figcaption class="caption">Real-time replay of the recorded Pi events from this separate run. The video has no audio. <a href="{{ assets }}pi-demo.mp4">Open video</a></figcaption>
</figure>


<span id="price"></span>

Hetzner charged **$0.26 before VAT** for the original tests, including setup. The demo added **about $0.01** at list rates. I used an existing OpenCode Go Plus subscription. Its API reported **$0 in cash charges** for the website run and the demo.

| Pay-as-you-go, USD per 1M tokens | Fresh input | Cache read | Output |
|---|---:|---:|---:|
| Hetzner | $0.74 | $0.186 | $2.97 |
| OpenCode Console, promotional rate | $0.56 | $0.104 | $1.76 |
| Z.ai direct | $1.40 | $0.26 | $4.40 |

Prices on December 1, 2026. Speed measurements used OpenCode Go Plus. [Hetzner](https://www.hetzner.com/ai/inference-api/) · [OpenCode](https://opencode.ai/docs/console/models/) · [Z.ai](https://docs.z.ai/guides/overview/pricing)


<span id="does-either-deployment-look-misconfigured"></span>

**The results give me little reason to suspect either provider misconfigured GLM-5.3.** Hetzner’s booking failure came from a CSS rule that kept the dialog visible. <button hidden type="button" class="benchmark-plus" aria-label="Limits of the model comparison" aria-expanded="false" aria-controls="note-model">+</button> <span class="benchmark-aside" id="note-model">Both endpoints reported GLM-5.3. Their checkpoint revisions, precision, and chat templates remain unknown. Comparing perplexity would require token probabilities for the same held-out text.</span>



<footer class="benchmark-notes" aria-label="Benchmark notes" markdown="1">

**Test notes.** Both routes used GLM-5.3 in Pi on one machine at low reasoning effort. I checked the saved websites in a browser. The standalone API answers were ungraded. OpenCode reached the 12-call cap on the last website edit.

[Download the prompts, timings, token counts, and browser checks (JSON)]({{ chart_data }})

</footer>
