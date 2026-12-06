---
layout: default
permalink: /
title: Home
nav: true
nav_order: 1

pagination:
  enabled: true
  collection: posts
  permalink: /page/:num/
  per_page: 7
  sort_field: date
  sort_reverse: true
  trail:
    before: 1 # The number of links before the current page
    after: 3 # The number of links after the current page
---

<div class="post kn-home">

{% if paginator.page == 1 %}

<section class="kn-home-hero">
  <div class="kn-home-copy">
    <div class="kn-eyebrow"><span class="kn-status"></span>engineering × ai × leadership</div>
    <h1>Leading teams. Shipping platforms. <span class="kn-accent">Automating with AI.</span></h1>
    <p>I'm Kent Aguilar, a technology executive who still reads the code. I write about engineering, AI and leadership, and build things that matter.</p>
    <div class="kn-cta">
      <a class="kn-btn kn-btn-solid" href="#latest"><i class="fa-solid fa-book-open"></i> Read the latest</a>
      <a class="kn-btn" href="{{ '/projects/' | relative_url }}"><i class="fa-solid fa-cube"></i> Projects</a>
      <a class="kn-btn kn-btn-ghost" href="{{ '/about/' | relative_url }}">about --me</a>
    </div>
  </div>

  <div class="kn-terminal" aria-label="Terminal introduction">
    <div class="kn-terminal-bar">
      <span class="kn-dot kn-dot-r"></span><span class="kn-dot kn-dot-y"></span><span class="kn-dot kn-dot-g"></span>
      <span class="kn-terminal-title">kent@leadership: ~</span>
    </div>
    <pre class="kn-terminal-body" id="kn-terminal"><span class="t-p">$</span> whoami
<span class="t-o">kent aguilar · technology executive · engineer · educator</span>
<span class="t-p">$</span> cat focus.txt
<span class="t-o">→ leading high-trust engineering teams</span>
<span class="t-o">→ shipping enterprise platforms</span>
<span class="t-o">→ automating work with AI, humans in the loop</span>
<span class="t-p">$</span> ai ask "what should we build next?"
<span class="t-a">◆ thinking…</span>
<span class="t-a">"something that matters."</span>
<span class="t-p">$</span> <span class="t-cursor"></span></pre>
  </div>
</section>

<div class="kn-ticker" aria-hidden="true">
  <div class="kn-ticker-track">
    {% assign ticker = "Claude,Make,Workflow Automation,Generative AI,ASP.NET Core,Go,Python,TypeScript,React,Azure,AWS,DevOps,Scrum,Digital Transformation,Team Leadership" | split: "," %}
    {% for round in (1..2) %}{% for t in ticker %}<span>{{ t }}</span>{% endfor %}{% endfor %}
  </div>
</div>

<section class="kn-pillars">
  <a class="kn-pillar" href="{{ '/projects/' | relative_url }}">
    <div class="kn-pillar-icon"><i class="fa-solid fa-code"></i></div>
    <div class="kn-card-label">01 / engineering</div>
    <h3>Hands-on builder</h3>
    <p>From .NET and Go to the cloud, I still design systems and read the pull requests.</p>
  </a>
  <a class="kn-pillar" href="{{ '/blog/2026/claude-and-ai/' | relative_url }}">
    <div class="kn-pillar-icon"><i class="fa-solid fa-wand-magic-sparkles"></i></div>
    <div class="kn-card-label">02 / ai &amp; automation</div>
    <h3>AI with guardrails</h3>
    <p>Claude, Make and LLM workflows that remove busywork while people stay in charge.</p>
  </a>
  <a class="kn-pillar" href="{{ '/about/' | relative_url }}">
    <div class="kn-pillar-icon"><i class="fa-solid fa-people-arrows"></i></div>
    <div class="kn-card-label">03 / leadership</div>
    <h3>People first</h3>
    <p>High-trust teams, digital transformation, and service leadership in Rotary.</p>
  </a>
</section>

{% assign featured = site.projects | where_exp: "p", "p.featured" | sort: "importance" %}
{% if featured.size > 0 %}

<section class="kn-section">
  <div class="kn-section-head">
    <h2 class="kn-section-title"><span>~/</span>featured_projects</h2>
    <a class="kn-section-link" href="{{ '/projects/' | relative_url }}">ls --all →</a>
  </div>
  <div class="kn-mini-projects">
    {% for p in featured limit: 3 %}
      <a class="kn-mini-project" href="{{ p.url | relative_url }}" style="--kn-accent: {{ p.accent | default: '#2dd4bf' }}">
        <div class="kn-project-icon"><i class="{{ p.icon }}"></i></div>
        <div>
          <div class="kn-mini-project-title">{{ p.title }}</div>
          <div class="kn-mini-project-desc">{{ p.description | truncate: 90 }}</div>
        </div>
      </a>
    {% endfor %}
  </div>
</section>
{% endif %}

{% endif %}

<section class="kn-section" id="latest">
  <div class="kn-section-head">
    <h2 class="kn-section-title"><span>~/</span>latest_writing</h2>
    {% if paginator.total_pages > 1 %}<span class="kn-section-link">page {{ paginator.page }} / {{ paginator.total_pages }}</span>{% endif %}
  </div>

  <div class="kn-post-grid">
    {% for post in paginator.posts %}
      {% assign read_time = post.content | number_of_words | divided_by: 180 | plus: 1 %}
      <a class="kn-post-card{% if forloop.first and paginator.page == 1 %} kn-post-card-lead{% endif %}" href="{{ post.url | relative_url }}">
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

{% if page.pagination.enabled %}
{% include pagination.liquid %}
{% endif %}

</section>

</div>

<script>
  (function () {
    var el = document.getElementById("kn-terminal");
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // Re-type the server-rendered terminal one line at a time.
    var lines = el.innerHTML.split("\n");
    el.innerHTML = "";
    var i = 0;
    function next() {
      if (i >= lines.length) return;
      el.innerHTML += (i ? "\n" : "") + lines[i];
      var isPrompt = lines[i].indexOf('class="t-p"') !== -1;
      i += 1;
      setTimeout(next, isPrompt ? 650 : 260);
    }
    setTimeout(next, 300);
  })();
</script>
