---
layout: post
title: "Comparing hetzner inference API with OpenCode"
date: 2026-12-01 16:35:00 +0400
description: "GLM-5.3 on Hetzner and OpenCode Go Plus. Streaming measurements, a four-prompt website test, and the raw data."
permalink: /comparing-hetzner-inference-api-with-opencode/
og_image: https://tornikeo.com/assets/media/comparing-hetzner-inference-api-with-opencode/streaming-latency.png
og_image_alt: "GLM-5.3 latency to first visible text on Hetzner and OpenCode Go Plus"
---

I tested **GLM-5.3 on December 1, 2026** from one Linux machine. I used Pi with low reasoning effort and one active request per provider.

## Streaming speed

On a cold 10,000-token prompt, Hetzner started showing text in **0.73 s** versus **15.70 s** on OpenCode Go Plus. Median generation speed across 12 requests each was **142 vs. 75 output tokens/s**, including reasoning.

<figure>
  <img src="{{ '/assets/media/comparing-hetzner-inference-api-with-opencode/streaming-latency.png' | relative_url }}"
       alt="Median seconds to first visible text, Hetzner versus OpenCode Go Plus. Short prompt 0.37 versus 5.64, cold repository 0.73 versus 15.70, repeated prefix 0.43 versus 10.55."
       width="1368" height="756" style="display:block;width:100%;height:auto;" />
  <figcaption class="caption">Small marks are individual requests. Large marks are medians. The time axis is logarithmic.</figcaption>
</figure>

## Four prompts to build a website

Both agents built a pottery studio site. The follow-ups asked for workshop filters, mobile booking, and saved bookings with cancellation. Hetzner finished in **2:08** and OpenCode in **2:51**.

<figure>
  <img src="{{ '/assets/media/comparing-hetzner-inference-api-with-opencode/agentic-turns.png' | relative_url }}"
       alt="Elapsed seconds for four website prompts. Hetzner versus OpenCode Go Plus: build 33.0 versus 58.9, filters 39.3 versus 41.6, mobile 34.7 versus 34.5, save and cancel 20.8 versus 35.6."
       width="1368" height="783" loading="lazy" style="display:block;width:100%;height:auto;" />
  <figcaption class="caption">One four-prompt session per provider. Time includes model requests and local tool calls.</figcaption>
</figure>

**OpenCode passed the final browser checks.** I filtered workshops, booked, refreshed, and cancelled. Hetzner’s second turn introduced a CSS bug that kept the booking dialog open over the page. The next two prompts left it there. OpenCode hit the 12-call cap on the last turn and its saved site still passed.

## Price

Hetzner charged **$0.26 before VAT** across both tests, including setup. The OpenCode tests used an existing Go Plus subscription. Its API reported **$0 in cash charges** for the website run.

| Pay-as-you-go, USD per 1M tokens | Fresh input | Cache read | Output |
|---|---:|---:|---:|
| Hetzner | $0.74 | $0.186 | $2.97 |
| OpenCode Console, promotional rate | $0.56 | $0.104 | $1.76 |
| Z.ai direct | $1.40 | $0.26 | $4.40 |

Prices on December 1, 2026. Speed measurements used OpenCode Go Plus. [Hetzner](https://www.hetzner.com/ai/inference-api/) · [OpenCode](https://opencode.ai/docs/console/models/) · [Z.ai](https://docs.z.ai/guides/overview/pricing)

[Download the benchmark data as JSON]({{ '/assets/media/comparing-hetzner-inference-api-with-opencode/results.json' | relative_url }}), including individual requests, the four prompts, tool calls, and browser checks.
