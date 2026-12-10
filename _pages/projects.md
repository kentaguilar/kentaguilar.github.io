---
layout: page
title: Projects
permalink: /projects/
description: Platforms, products, open-source tools and AI experiments I have built and led.
nav: true
nav_order: 3
---

{% assign projects = site.projects | sort: "importance" %}

<div class="kn-prompt kn-projects-prompt"><span class="kn-prompt-sign">$</span>ls ~/projects --all --sort=impact <span class="kn-muted">// {{ projects.size }} items</span></div>

<div class="kn-filters" role="tablist" aria-label="Filter projects by category">
  <button class="kn-filter active" data-filter="all" type="button">all</button>
  <button class="kn-filter" data-filter="ai" type="button">ai</button>
  <button class="kn-filter" data-filter="automation" type="button">automation</button>
  <button class="kn-filter" data-filter="product" type="button">product</button>
  <button class="kn-filter" data-filter="open-source" type="button">open-source</button>
</div>

<div class="kn-project-grid">
  {% for p in projects %}
    <a class="kn-project{% if p.featured %} kn-project-featured{% endif %}" href="{{ p.url | relative_url }}" data-category="{{ p.category }}" style="--kn-accent: {{ p.accent | default: '#2dd4bf' }}">
      <div class="kn-project-top">
        <div class="kn-project-icon"><i class="{{ p.icon | default: 'fa-solid fa-cube' }}"></i></div>
        <span class="kn-pill">{{ p.category }}</span>
        {% if p.status %}<span class="kn-pill kn-pill-status">{{ p.status }}</span>{% endif %}
      </div>
      <h3 class="kn-project-title">{{ p.title }}</h3>
      <p class="kn-project-desc">{{ p.description }}</p>
      {% if p.tech %}
        <ul class="kn-chips kn-chips-sm">
          {% for t in p.tech limit: 4 %}<li>{{ t }}</li>{% endfor %}
          {% if p.tech.size > 4 %}<li class="kn-chip-more">+{{ p.tech.size | minus: 4 }}</li>{% endif %}
        </ul>
      {% endif %}
      <div class="kn-project-foot">
        <span>read more</span>
        <span class="kn-project-icons">
          {% if p.github %}<i class="fa-brands fa-github" title="Source on GitHub"></i>{% endif %}
          <i class="fa-solid fa-arrow-right"></i>
        </span>
      </div>
    </a>
  {% endfor %}
</div>

<script>
  (function () {
    var buttons = document.querySelectorAll(".kn-filter");
    var cards = document.querySelectorAll(".kn-project");
    buttons.forEach(function (b) {
      b.addEventListener("click", function () {
        buttons.forEach(function (x) {
          x.classList.toggle("active", x === b);
        });
        var f = b.dataset.filter;
        cards.forEach(function (c) {
          c.style.display = f === "all" || c.dataset.category === f ? "" : "none";
        });
      });
    });
  })();
</script>
