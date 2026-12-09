---
layout: page
title: Contact
permalink: /contact/
description: Work inquiries, partnerships, speaking and advisory. Send Kent Aguilar a message.
nav: true
nav_order: 5
---

<div class="kn-contact">
  <div class="kn-contact-intro">
    <div class="kn-prompt"><span class="kn-prompt-sign">$</span>mail --to kent --subject "let's build"</div>
    <h2 class="kn-contact-title">Let's build something that matters.</h2>
    <p>For work opportunities and partnerships, send me a note. I read every message and reply to the ones that are a good fit.</p>

    <ul class="kn-contact-list">
      <li><i class="fa-solid fa-briefcase"></i><span><b>Work &amp; leadership roles</b>technology, engineering and transformation leadership</span></li>
      <li><i class="fa-solid fa-handshake"></i><span><b>Partnerships</b>products, platforms and joint ventures</span></li>
      <li><i class="fa-solid fa-wand-magic-sparkles"></i><span><b>AI &amp; automation advisory</b>strategy, workflows and adoption</span></li>
      <li><i class="fa-solid fa-microphone"></i><span><b>Speaking &amp; mentoring</b>engineering, AI and leadership</span></li>
    </ul>

    <div class="kn-contact-elsewhere">
      <a href="https://github.com/kentaguilar" target="_blank" rel="noopener me"><i class="fa-brands fa-github"></i> GitHub</a>
      <a href="https://stackoverflow.com/users/2814021/kent-aguilar" target="_blank" rel="noopener me"><i class="fa-brands fa-stack-overflow"></i> Stack Overflow</a>
      <a href="https://medium.com/@kentaguilar" target="_blank" rel="noopener me"><i class="fa-brands fa-medium"></i> Medium</a>
    </div>

  </div>

  <div class="kn-contact-card">
    <div class="kn-contact-success" id="kn-contact-success" hidden>
      <div class="kn-contact-success-icon"><i class="fa-solid fa-check"></i></div>
      <h3>Message sent.</h3>
      <p>Thanks for reaching out. I'll get back to you soon.</p>
    </div>

    <form id="kn-contact-form" method="POST" novalidate>
      <!-- FormSubmit settings -->
      <input type="hidden" name="_subject" value="New inquiry from kentaguilar.github.io">
      <input type="hidden" name="_template" value="table">
      <input type="hidden" name="_blacklist" value="crypto, casino, viagra, seo services, backlinks, guest post, loan offer">
      <!-- Honeypot: humans never see or fill this -->
      <div class="kn-hp" aria-hidden="true">
        <label for="kn-website">Leave this field empty</label>
        <input type="text" name="_honey" id="kn-website" tabindex="-1" autocomplete="off">
      </div>

      <div class="kn-field-row">
        <div class="kn-field">
          <label for="kn-name">Name</label>
          <input id="kn-name" name="name" type="text" autocomplete="name" required maxlength="100" placeholder="Jane Dela Cruz">
        </div>
        <div class="kn-field">
          <label for="kn-email">Email</label>
          <input id="kn-email" name="email" type="email" autocomplete="email" required maxlength="150" placeholder="jane@company.com">
        </div>
      </div>

      <div class="kn-field-row">
        <div class="kn-field">
          <label for="kn-company">Company <span class="kn-optional">optional</span></label>
          <input id="kn-company" name="company" type="text" autocomplete="organization" maxlength="120">
        </div>
        <div class="kn-field">
          <label for="kn-topic">Topic</label>
          <select id="kn-topic" name="topic" required>
            <option value="Work opportunity">Work opportunity</option>
            <option value="Partnership">Partnership</option>
            <option value="AI & automation advisory">AI &amp; automation advisory</option>
            <option value="Speaking or mentoring">Speaking or mentoring</option>
            <option value="Other">Other</option>
          </select>
        </div>
      </div>

      <div class="kn-field">
        <label for="kn-message">Message</label>
        <textarea id="kn-message" name="message" rows="6" required minlength="20" maxlength="5000" placeholder="Tell me a bit about what you have in mind."></textarea>
      </div>

      <p class="kn-form-error" id="kn-form-error" role="alert" hidden></p>

      <button class="kn-btn kn-btn-solid kn-submit" type="submit"><i class="fa-solid fa-paper-plane"></i> Send message</button>
      <p class="kn-form-note">Protected against spam. Your details are only used to reply to you.</p>
      <noscript><p class="kn-form-error">Please enable JavaScript to send a message.</p></noscript>
    </form>

  </div>
</div>

<script>
  (function () {
    var form = document.getElementById("kn-contact-form");
    var error = document.getElementById("kn-form-error");
    var success = document.getElementById("kn-contact-success");
    var button = form.querySelector(".kn-submit");
    var buttonHtml = button.innerHTML;
    var loadedAt = Date.now();

    function fail(msg) {
      error.textContent = msg;
      error.hidden = false;
    }

    function done() {
      form.hidden = true;
      success.hidden = false;
    }

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      error.hidden = true;
      // Bots tend to fill every field and submit instantly.
      if (form.elements["_honey"].value) {
        done();
        return;
      }
      if (Date.now() - loadedAt < 4000) {
        fail("That was quick! Please take a moment to review your message and try again.");
        return;
      }
      if (!form.checkValidity()) {
        var bad = form.querySelector(":invalid");
        if (bad) bad.focus();
        fail(bad && bad.id === "kn-message" ? "Please write a message of at least 20 characters." : "Please fill in your name, a valid email and a message.");
        return;
      }

      var data = {};
      new FormData(form).forEach(function (value, key) {
        data[key] = value;
      });
      button.disabled = true;
      button.textContent = "Sending...";

      // The address is assembled here so it never appears in the page source.
      var parts = ["kent.aguilar.sp", "gmail.com"];
      fetch("https://formsubmit.co/ajax/" + parts.join("@"), {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(data),
        // Send the full page URL: FormSubmit identifies (and activates) forms by it.
        referrerPolicy: "no-referrer-when-downgrade",
      })
        .then(function (res) {
          return res.json();
        })
        .then(function (json) {
          if (String(json.success) === "true") {
            done();
          } else {
            fail(json.message || "Your message could not be sent. Please try again later.");
          }
        })
        .catch(function () {
          fail("Your message could not be sent. Please check your connection and try again.");
        })
        .finally(function () {
          button.disabled = false;
          button.innerHTML = buttonHtml;
        });
    });
  })();
</script>
