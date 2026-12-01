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
---

{% assign assets = '/assets/media/comparing-hetzner-inference-api-with-opencode/' | relative_url %}
{% assign chart_data = assets | append: 'results.json' %}

**Hetzner finished the four website edits in 2:08 for 12.86¢. OpenCode Go Plus took 2:51 and produced the working booking flow.** Go Plus costs $40/month. These edits incurred $0 extra on my subscription. At OpenCode Console’s promotional token prices, the same OpenCode usage would cost 6.41¢.

I tested GLM-5.3 on December 1, 2026, using Pi from one machine with low reasoning effort. All prices below are US cents before tax. I priced each task’s fresh input, cached input, and output separately. OpenCode timings come from Go Plus. Its per-task prices are estimates for paying by the token through Console. [OpenCode Go plans](https://opencode.ai/docs/console/go/)

## One API request

Four requests per provider in each setting. Time is the median from sending the prompt to the end of the answer. Price is the average per request. The short task asked for JavaScript. The other two used a fresh or repeated repository prefix of about 10,000 tokens. Across all 12 requests per provider, median generation speed was 142 output tokens/s on Hetzner and 75 on OpenCode, including reasoning tokens. I didn’t grade these answers.

<div class="glm-benchmark not-prose rounded-xl border border-border bg-card p-3" data-benchmark-chart="streaming" data-benchmark-source="{{ chart_data }}" hidden></div>

| Task | Hetzner | OpenCode |
|---|---:|---:|
| Short JS | 2.81 s · 0.125¢ | 11.57 s · 0.071¢ |
| Fresh repo | 2.96 s · 0.850¢ | 19.04 s · 0.628¢ |
| Repeated repo | 2.21 s · 0.283¢ | 16.42 s · 0.284¢ |

## Four edits to a pottery studio website

One continuous Pi session per provider. Each row includes every model request and tool call for that edit, including work that failed its browser check.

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

OpenCode reached the 12-call limit on the final edit. I tested the files both agents had saved.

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

## Pi demo

Both providers started with the same site and received one new prompt to add opening hours and a contact link. Both made the edit. Hetzner took **8.64 s** and OpenCode Go Plus took **29.47 s**.

<figure>
  <video class="block h-auto w-full rounded-lg border border-border" controls playsinline preload="metadata" width="1280" height="720" poster="{{ assets }}pi-demo-poster.jpg" aria-label="Side-by-side Pi harness demo on Hetzner and OpenCode Go Plus">
    <source src="{{ assets }}pi-demo.mp4" type="video/mp4" />
  </video>
  <figcaption class="caption">Real-time replay of the recorded Pi events from this separate run. The video has no audio. <a href="{{ assets }}pi-demo.mp4">Open video</a></figcaption>
</figure>

## Does either deployment look misconfigured?

I don’t see evidence of a serving misconfiguration in either route. Hetzner’s agent wrote a CSS rule that overrode the dialog’s hidden state, a concrete failure on this task. OpenCode’s longer waits are compatible with queueing or routing delays. One website run and latency measurements give me little basis to judge perplexity.

The model-list endpoints confirmed the GLM-5.3 IDs. The exact checkpoint revision, precision, and chat template remain unknown. To compare perplexity, I’d score the same held-out token sequences against both routes and a Z.ai reference. These runs collected timings and token counts, so they don’t answer that question. [Z.ai model card](https://huggingface.co/zai-org/GLM-5.3) · [Hetzner docs](https://docs.hetzner.com/ai/inference-api/) · [OpenCode Go docs](https://opencode.ai/docs/console/go/)

## Price

Hetzner charged **$0.26 before VAT** for the original tests, including setup. The demo added **about $0.01** at list rates. I used an existing OpenCode Go Plus subscription. Its API reported **$0 in cash charges** for the website run and the demo.

| Pay-as-you-go, USD per 1M tokens | Fresh input | Cache read | Output |
|---|---:|---:|---:|
| Hetzner | $0.74 | $0.186 | $2.97 |
| OpenCode Console, promotional rate | $0.56 | $0.104 | $1.76 |
| Z.ai direct | $1.40 | $0.26 | $4.40 |

Prices on December 1, 2026. Speed measurements used OpenCode Go Plus. [Hetzner](https://www.hetzner.com/ai/inference-api/) · [OpenCode](https://opencode.ai/docs/console/models/) · [Z.ai](https://docs.z.ai/guides/overview/pricing)

[Download the benchmark data as JSON]({{ chart_data }}), including individual requests, prompts, tool calls, browser checks, and the timed Pi demo events.
