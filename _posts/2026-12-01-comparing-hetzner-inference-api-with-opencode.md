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
  .benchmark-detail { border-bottom: 1px solid var(--border); padding: .9rem 0; }
  .benchmark-detail summary { cursor: pointer; font-weight: 600; color: var(--foreground); }
  .benchmark-detail summary:focus-visible { outline: 2px solid currentColor; outline-offset: 4px; }
  .benchmark-detail[open] summary { margin-bottom: 1rem; }
  .benchmark-notes { margin-top: 2rem; font-size: .875rem; color: var(--muted-foreground); }
---

{% assign assets = '/assets/media/comparing-hetzner-inference-api-with-opencode/' | relative_url %}
{% assign chart_data = assets | append: 'results.json' %}

Hetzner was faster on a fresh 10,000-token prompt and across four edits to a pottery studio website. OpenCode Go Plus produced the site that let me book, refresh, and cancel. On Hetzner’s site, a stuck booking dialog blocked the page after the second edit.

| Task | Hetzner | OpenCode Go Plus |
|---|---:|---:|
| One fresh repository prompt | 2.96 s · 0.850¢ | 19.04 s · 0.628¢ |
| Four website edits combined | 2m 08s · 12.86¢ | 2m 51s · 6.41¢ |

Prices are estimated US cents per task. I paid **$0 extra on the $40/month Go Plus plan**. The OpenCode column prices those tokens at Console’s promotional pay-as-you-go rates.

<details class="benchmark-detail" id="one-api-request">
<summary>API requests · speed and price for three prompt types</summary>
<div markdown="1">

Four requests per provider in each setting. Time is the median from sending the prompt to the end of the answer. Price is the average per request. The short task asked for JavaScript. The other two used a fresh or repeated repository prefix of about 10,000 tokens. Across all 12 requests per provider, median generation speed was 142 output tokens/s on Hetzner and 75 on OpenCode, including reasoning tokens.

<div class="glm-benchmark not-prose rounded-xl border border-border bg-card p-3" data-benchmark-chart="streaming" data-benchmark-source="{{ chart_data }}" hidden></div>

| Task | Hetzner | OpenCode |
|---|---:|---:|
| Short JS | 2.81 s · 0.125¢ | 11.57 s · 0.071¢ |
| Fresh repo | 2.96 s · 0.850¢ | 19.04 s · 0.628¢ |
| Repeated repo | 2.21 s · 0.283¢ | 16.42 s · 0.284¢ |

</div>
</details>

<details class="benchmark-detail" id="four-edits-to-a-pottery-studio-website">
<summary>Website edits · time, cost, and browser checks</summary>
<div markdown="1">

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

</div>
</details>

<details class="benchmark-detail" id="pi-demo">
<summary>Watch the Pi demo · 8.64 s vs. 29.47 s</summary>
<div markdown="1">

Both providers started with the same site and received one new prompt to add opening hours and a contact link. Both made the edit. Hetzner took **8.64 s** and OpenCode Go Plus took **29.47 s**.

<figure>
  <video class="block h-auto w-full rounded-lg border border-border" controls playsinline preload="none" width="1280" height="720" poster="{{ assets }}pi-demo-poster.jpg" aria-label="Side-by-side Pi harness demo on Hetzner and OpenCode Go Plus">
    <source src="{{ assets }}pi-demo.mp4" type="video/mp4" />
  </video>
  <figcaption class="caption">Real-time replay of the recorded Pi events from this separate run. The video has no audio. <a href="{{ assets }}pi-demo.mp4">Open video</a></figcaption>
</figure>

</div>
</details>

<details class="benchmark-detail" id="price">
<summary>Billing · token rates and total spend</summary>
<div markdown="1">

Hetzner charged **$0.26 before VAT** for the original tests, including setup. The demo added **about $0.01** at list rates. I used an existing OpenCode Go Plus subscription. Its API reported **$0 in cash charges** for the website run and the demo.

| Pay-as-you-go, USD per 1M tokens | Fresh input | Cache read | Output |
|---|---:|---:|---:|
| Hetzner | $0.74 | $0.186 | $2.97 |
| OpenCode Console, promotional rate | $0.56 | $0.104 | $1.76 |
| Z.ai direct | $1.40 | $0.26 | $4.40 |

Prices on December 1, 2026. Speed measurements used OpenCode Go Plus. [Hetzner](https://www.hetzner.com/ai/inference-api/) · [OpenCode](https://opencode.ai/docs/console/models/) · [Z.ai](https://docs.z.ai/guides/overview/pricing)

</div>
</details>

<details class="benchmark-detail" id="does-either-deployment-look-misconfigured">
<summary>Model configuration · what the tests establish</summary>
<div markdown="1">

I don’t see evidence of a serving misconfiguration in either route. Hetzner’s agent wrote a CSS rule that overrode the dialog’s hidden state, a concrete failure on this task. OpenCode’s longer waits are compatible with queueing or routing delays. One website run and latency measurements give me little basis to judge perplexity.

The model-list endpoints confirmed the GLM-5.3 IDs. The exact checkpoint revision, precision, and chat template remain unknown. To compare perplexity, I’d score the same held-out token sequences against both routes and a Z.ai reference. These runs collected timings and token counts, so they don’t answer that question. [Z.ai model card](https://huggingface.co/zai-org/GLM-5.3) · [Hetzner docs](https://docs.hetzner.com/ai/inference-api/) · [OpenCode Go docs](https://opencode.ai/docs/console/go/)

</div>
</details>

<footer class="benchmark-notes" aria-label="Benchmark notes" markdown="1">

**Test notes.** Both routes used GLM-5.3 in Pi on one machine at low reasoning effort. I checked the saved websites in a browser. The standalone API answers were ungraded. OpenCode reached the 12-call cap on the last website edit.

[Download the prompts, timings, token counts, and browser checks (JSON)]({{ chart_data }})

</footer>
