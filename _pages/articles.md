---
layout: page
title: Articles
permalink: /articles/
description: Everything I have written on engineering, AI, automation and leadership, newest first.
nav: true
nav_order: 2
---

{% assign posts = site.posts | where_exp: "p", "p.hidden != true" %}
{% assign categories = "" | split: "" %}
{% for p in posts %}{% for c in p.categories %}{% assign categories = categories | push: c %}{% endfor %}{% endfor %}
{% assign categories = categories | uniq | sort %}

<div class="kn-prompt"><span class="kn-prompt-sign">$</span>ls ~/articles --sort=date <span class="kn-muted">// {{ posts.size }} posts</span></div>

<div class="kn-filters" role="tablist" aria-label="Filter articles by category">
  <button class="kn-filter active" data-filter="all" type="button">all</button>
  {% for c in categories %}<button class="kn-filter" data-filter="{{ c }}" type="button">{{ c }}</button>{% endfor %}
</div>

{% assign by_year = posts | group_by_exp: "p", "p.date | date: '%Y'" %}
{% for year in by_year %}

<section class="kn-section kn-article-year">
  <div class="kn-section-head">
    <h2 class="kn-section-title"><span>~/</span>{{ year.name }}</h2>
    <span class="kn-section-link">{{ year.items.size }} post{% if year.items.size != 1 %}s{% endif %}</span>
  </div>
  <div class="kn-post-grid">
    {% for post in year.items %}
      {% assign read_time = post.content | number_of_words | divided_by: 180 | plus: 1 %}
      <a class="kn-post-card" href="{{ post.url | relative_url }}" data-category="{{ post.categories | join: ' ' }}">
        {% if post.thumbnail %}
          <div class="kn-post-thumb"><img src="{{ post.thumbnail | relative_url }}" alt="" loading="lazy"></div>
        {% endif %}
        <div class="kn-post-body">
          <div class="kn-post-meta">{{ post.date | date: '%b %d, %Y' }} · {{ read_time }} min read</div>
          <h3 class="kn-post-title">{{ post.title }}</h3>
          <p class="kn-post-desc">{{ post.description }}</p>
          {% if post.tags.size > 0 %}
            <div class="kn-post-tags">{% for tag in post.tags limit: 3 %}<span>#{{ tag }}</span>{% endfor %}</div>
          {% endif %}
        </div>
      </a>
    {% endfor %}
  </div>
</section>
{% endfor %}

<script>
  (function () {
    var buttons = document.querySelectorAll(".kn-filter");
    var sections = document.querySelectorAll(".kn-article-year");
    buttons.forEach(function (b) {
      b.addEventListener("click", function () {
        buttons.forEach(function (x) {
          x.classList.toggle("active", x === b);
        });
        var f = b.dataset.filter;
        sections.forEach(function (s) {
          var shown = 0;
          s.querySelectorAll(".kn-post-card").forEach(function (c) {
            var match = f === "all" || c.dataset.category.split(" ").indexOf(f) !== -1;
            c.style.display = match ? "" : "none";
            if (match) shown += 1;
          });
          s.style.display = shown ? "" : "none";
        });
      });
    });
  })();
</script>
