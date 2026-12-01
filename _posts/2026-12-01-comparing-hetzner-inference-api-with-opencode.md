---
layout: post
title: "Comparing hetzner inference API with OpenCode"
date: 2026-12-01 16:35:00 +0400
description: "GLM-5.3 on Hetzner and OpenCode Go Plus. Interactive benchmarks, website screenshots, and a side-by-side Pi demo."
permalink: /comparing-hetzner-inference-api-with-opencode/
og_image: https://tornikeo.com/assets/media/comparing-hetzner-inference-api-with-opencode/streaming-latency.png
og_image_alt: "GLM-5.3 latency to first visible text on Hetzner and OpenCode Go Plus"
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

I tested **GLM-5.3 on December 1, 2026** from one Linux machine. Both routes received the same prompts and a low reasoning effort setting, with one active request per provider.

## Streaming speed

On a cold 10,000-token prompt, median time to first visible text was **0.73 s on Hetzner** and **15.70 s on OpenCode Go Plus**. Across 12 requests each, median generation speed was **142 vs. 75 output tokens/s**, including reasoning.

<figure class="glm-benchmark rounded-xl border border-border bg-card px-3 py-4 sm:px-5">
  <div class="not-prose flex flex-wrap gap-x-5 gap-y-1 text-sm text-foreground">
    <span><span aria-hidden="true" style="color:var(--benchmark-hetzner)">●</span> Hetzner</span>
    <span><span aria-hidden="true" style="color:var(--benchmark-opencode)">◆</span> OpenCode Go Plus</span>
  </div>
  <div class="not-prose" data-benchmark-chart="streaming" data-benchmark-source="{{ chart_data }}" hidden></div>
  <figcaption class="caption">Seconds to first visible text on a log scale. Small marks show individual requests. Large marks show medians.</figcaption>
  <details class="text-sm">
    <summary>View median values</summary>
    <table>
      <thead><tr><th scope="col">Prompt</th><th scope="col">Hetzner</th><th scope="col">OpenCode Go Plus</th></tr></thead>
      <tbody>
        <tr><th scope="row">Short</th><td>0.37 s</td><td>5.64 s</td></tr>
        <tr><th scope="row">Cold ~10k</th><td>0.73 s</td><td>15.70 s</td></tr>
        <tr><th scope="row">Warm ~10k</th><td>0.43 s</td><td>10.55 s</td></tr>
      </tbody>
    </table>
  </details>
</figure>

## Four prompts to build a website

Both agents built a pottery studio site. The follow-ups asked for workshop filters, mobile booking, and saved bookings with cancellation. Hetzner finished in **2:08** and OpenCode Go Plus in **2:51**.

<figure class="glm-benchmark rounded-xl border border-border bg-card px-3 py-4 sm:px-5">
  <div class="not-prose flex flex-wrap gap-x-5 gap-y-1 text-sm text-foreground">
    <span><span aria-hidden="true" style="color:var(--benchmark-hetzner)">■</span> Hetzner</span>
    <span><span aria-hidden="true" style="color:var(--benchmark-opencode)">■</span> OpenCode Go Plus</span>
  </div>
  <div class="not-prose" data-benchmark-chart="turns" data-benchmark-source="{{ chart_data }}" hidden></div>
  <figcaption class="caption">Seconds per prompt, including model requests and local tool calls.</figcaption>
  <details class="text-sm">
    <summary>View per-prompt times</summary>
    <table>
      <thead><tr><th scope="col">Prompt</th><th scope="col">Hetzner</th><th scope="col">OpenCode Go Plus</th></tr></thead>
      <tbody>
        <tr><th scope="row">Build</th><td>32.99 s</td><td>58.86 s</td></tr>
        <tr><th scope="row">Filters + booking</th><td>39.32 s</td><td>41.62 s</td></tr>
        <tr><th scope="row">Mobile + confirm</th><td>34.69 s</td><td>34.47 s</td></tr>
        <tr><th scope="row">Save + cancel</th><td>20.80 s</td><td>35.60 s</td></tr>
      </tbody>
    </table>
  </details>
</figure>

**OpenCode passed the final browser checks.** I filtered workshops, booked, refreshed, and cancelled. Hetzner’s second turn introduced a CSS bug that held the booking dialog open over the page. The next two prompts left it there. OpenCode hit the 12-call cap on the last turn and its saved site still passed.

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
