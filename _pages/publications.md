---
layout: page
permalink: /publications/
title: Research
description: My publications on GPU acceleration for mass spectrometry and optical logic gates in photonic crystal waveguides.
prose: false
years: [2025, 2020, 2019]
---

<div class="space-y-8">
  <p class="text-sm text-muted-foreground">
    Research profiles:
    <a class="underline underline-offset-4" href="https://scholar.google.com/citations?user={{ site.scholar_userid }}">Google Scholar</a>
    and
    <a class="underline underline-offset-4" href="https://orcid.org/{{ site.orcid_id }}">ORCID</a>.
  </p>
  {% for year in page.years %}
    <section class="space-y-4 [&_.bibliography]:space-y-4">
      <h2 class="text-xl font-semibold tracking-tight">{{ year }}</h2>
      {% bibliography -f papers -q @*[year={{year}}]* %}
    </section>
  {% endfor %}
</div>
