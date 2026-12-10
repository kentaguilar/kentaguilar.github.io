---
layout: page
permalink: /repositories/
title: Repos
description: Open-source work, experiments and tools from over a decade of building software.
nav: true
nav_order: 4
---

{% assign gh = site.data.repositories %}
{% assign user = gh.profile.username %}

<div class="kn-gh-profile">
  <img class="kn-gh-avatar" src="https://github.com/{{ user }}.png?size=160" alt="GitHub avatar of {{ gh.profile.name }}" width="80" height="80" loading="lazy">
  <div class="kn-gh-id">
    <div class="kn-prompt"><span class="kn-prompt-sign">$</span>gh repo list {{ user }} --source</div>
    <div class="kn-gh-name">{{ gh.profile.name }}</div>
    <a class="kn-gh-handle" href="https://github.com/{{ user }}" target="_blank" rel="noopener">@{{ user }}</a>
  </div>
  <div class="kn-gh-stats">
    <div><span class="kn-gh-num" data-gh-stat="public_repos">{{ gh.profile.public_repos }}</span><span class="kn-gh-label">repos</span></div>
    <div><span class="kn-gh-num" data-gh-stat="followers">{{ gh.profile.followers }}</span><span class="kn-gh-label">followers</span></div>
  </div>
</div>

<div class="kn-lang-bar" aria-hidden="true"></div>
<ul class="kn-lang-legend"></ul>

## Featured repositories

<div class="kn-repo-grid">
  {% for repo in gh.featured %}
    {% assign color = gh.language_colors[repo.language] | default: '#8b9ab3' %}
    <a class="kn-repo" href="https://github.com/{{ user }}/{{ repo.name }}" target="_blank" rel="noopener" data-repo="{{ repo.name }}" data-lang="{{ repo.language }}" data-color="{{ color }}">
      <div class="kn-repo-head">
        <i class="fa-regular fa-folder-open"></i>
        <span class="kn-repo-name">{{ repo.name }}</span>
        <i class="fa-solid fa-arrow-up-right-from-square kn-repo-ext"></i>
      </div>
      <p class="kn-repo-desc">{{ repo.description }}</p>
      <div class="kn-repo-meta">
        <span><span class="kn-lang-dot" style="background: {{ color }}"></span>{{ repo.language }}</span>
        <span><i class="fa-regular fa-star"></i> <span data-gh="stars">{{ repo.stars }}</span></span>
        <span><i class="fa-solid fa-code-fork"></i> <span data-gh="forks">{{ repo.forks }}</span></span>
      </div>
    </a>
  {% endfor %}
</div>

<div class="kn-repo-cta">
  <a class="kn-btn" href="https://github.com/{{ user }}?tab=repositories" target="_blank" rel="noopener">
    <i class="fa-brands fa-github"></i> View all repositories on GitHub
  </a>
</div>

<script>
  (function () {
    // Language breakdown of the featured repos, built from the cards above.
    var cards = document.querySelectorAll(".kn-repo");
    var counts = {};
    var colors = {};
    cards.forEach(function (c) {
      var l = c.dataset.lang;
      counts[l] = (counts[l] || 0) + 1;
      colors[l] = c.dataset.color;
    });
    var bar = document.querySelector(".kn-lang-bar");
    var legend = document.querySelector(".kn-lang-legend");
    Object.keys(counts)
      .sort(function (a, b) {
        return counts[b] - counts[a];
      })
      .forEach(function (l) {
        var pct = (100 * counts[l]) / cards.length;
        var seg = document.createElement("span");
        seg.style.width = pct + "%";
        seg.style.background = colors[l];
        bar.appendChild(seg);
        var li = document.createElement("li");
        li.innerHTML = '<span class="kn-lang-dot" style="background:' + colors[l] + '"></span>' + l + " <b>" + Math.round(pct) + "%</b>";
        legend.appendChild(li);
      });

    // Refresh profile stats and repo counts from GitHub; keep the built-in values if it fails.
    var user = "{{ user }}";
    fetch("https://api.github.com/users/" + user)
      .then(function (r) {
        return r.ok ? r.json() : null;
      })
      .then(function (u) {
        if (!u) return;
        document.querySelectorAll("[data-gh-stat]").forEach(function (el) {
          var v = u[el.dataset.ghStat];
          if (typeof v === "number") el.textContent = v;
        });
      })
      .catch(function () {});
    fetch("https://api.github.com/users/" + user + "/repos?per_page=100")
      .then(function (r) {
        return r.ok ? r.json() : null;
      })
      .then(function (repos) {
        if (!Array.isArray(repos)) return;
        var byName = {};
        repos.forEach(function (r) {
          byName[r.name] = r;
        });
        cards.forEach(function (c) {
          var r = byName[c.dataset.repo];
          if (!r) return;
          c.querySelector('[data-gh="stars"]').textContent = r.stargazers_count;
          c.querySelector('[data-gh="forks"]').textContent = r.forks_count;
        });
      })
      .catch(function () {});
  })();
</script>
