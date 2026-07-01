<!DOCTYPE html>
<html lang="en" class="no-js">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Narrative Letter — A Weekly Dispatch from Narrative Lab</title>
<meta name="description" content="Weekly letters about storytelling, brands, and human psychology. Old lessons. New perspectives. Better stories. Subscribe free.">

<!-- Fonts: Anton for tabloid headline, PT Serif for editorial body copy, Special Elite for typewriter notes -->
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Anton&family=PT+Serif:ital,wght@0,400;0,700;1,400&family=Special+Elite&family=Courier+Prime:wght@400;700&display=swap" rel="stylesheet">

<link rel="stylesheet" href="style.css">
</head>
<body>

<!-- Canvas grain overlay, generated client-side, purely decorative -->
<canvas id="grain" aria-hidden="true"></canvas>

<!-- Paper-fold intro: two panels that swing open like a letter being unfolded.
     Purely decorative, hidden from assistive tech, skipped for reduced motion. -->
<div class="fold-overlay" id="fold-overlay" aria-hidden="true">
  <span class="fold-panel fold-panel--left"></span>
  <span class="fold-panel fold-panel--right"></span>
  <span class="fold-crease"></span>
</div>

<div class="page-wrap" id="page-wrap">

  <!-- ================= MASTHEAD ================= -->
  <header class="masthead" role="banner">
    <div class="masthead__row">
      <div class="masthead__mark">
        <span class="masthead__spot" aria-hidden="true"></span>
        <span class="masthead__lab">NARRATIVE&nbsp;LAB</span>
      </div>
      <div class="masthead__edition">
        <span class="masthead__edition-label">THE 90s EDITION</span>
        <span class="masthead__edition-date" id="today-date">Issue No. 001</span>
      </div>
    </div>
    <div class="rule rule--double" aria-hidden="true"></div>
    <p class="masthead__strap">EST. TODAY &nbsp;·&nbsp; PRINTED WEEKLY &nbsp;·&nbsp; NO SUBSCRIPTION FEE &nbsp;·&nbsp; STORIES THAT STICK</p>
    <div class="rule" aria-hidden="true"></div>
  </header>

  <!-- ================= HERO ================= -->
  <main id="main-content">
    <section class="hero" aria-labelledby="hero-heading">
      <p class="hero__kicker">A WEEKLY DISPATCH ON WHY STORIES MOVE PEOPLE</p>

      <h1 id="hero-heading" class="hero__headline">
        NARRATIVE<br><span class="hero__headline-accent">LETTER</span>
      </h1>

      <p class="hero__subtitle">
        Weekly letters about storytelling, brands, and human psychology —
        <em>read by founders, marketers, and the incurably curious.</em>
      </p>

      <div class="hero__meta">
        <span>VOL. I</span>
        <span class="dot">•</span>
        <span>PAGE 1</span>
        <span class="dot">•</span>
        <span>ARCHIVE OPEN TO NEW READERS</span>
      </div>

      <!-- Torn paper note taped to the page -->
      <div class="note" role="note">
        <span class="note__tape note__tape--left" aria-hidden="true"></span>
        <span class="note__tape note__tape--right" aria-hidden="true"></span>
        <p class="note__text">Old lessons. New perspectives. Better stories.</p>
        <span class="note__pin" aria-hidden="true">✎</span>
      </div>
    </section>

    <div class="rule rule--torn" aria-hidden="true"></div>

    <!-- ================= SIGNUP / COUPON ================= -->
    <section class="signup" aria-labelledby="signup-heading">
      <div class="coupon">
        <span class="coupon__clip" aria-hidden="true">
          <svg viewBox="0 0 40 90" width="30" height="68"><path d="M20 5 C5 5 5 30 20 30 C35 30 35 5 20 5 Z M20 30 L20 85" stroke="#8a8578" stroke-width="3" fill="none"/><path d="M20 5 C5 5 5 30 20 30 C35 30 35 5 20 5 Z" stroke="#8a8578" stroke-width="3" fill="none" transform="translate(0,4) scale(0.86)"/></svg>
        </span>

        <p class="coupon__eyebrow">— CLIP &amp; SUBSCRIBE —</p>
        <h2 id="signup-heading" class="coupon__heading">Get new &amp; archived letters<br>delivered to your inbox.</h2>

        <form id="subscribe-form" class="subscribe-form" novalidate
              data-provider-note="Swap the action URL below to connect Mailchimp, Beehiiv, or ConvertKit.">
          <div class="subscribe-form__row">
            <label for="email" class="visually-hidden">Your email address</label>
            <input
              type="email"
              id="email"
              name="email"
              class="subscribe-form__input"
              placeholder="Your email address"
              autocomplete="email"
              required
              aria-required="true"
              aria-describedby="email-error form-status"
            >
            <button type="submit" class="stamp-btn">
              <span>SUBSCRIBE</span>
            </button>
          </div>
          <p id="email-error" class="form-error" role="alert" aria-live="polite"></p>
          <p id="form-status" class="form-status" role="status" aria-live="polite"></p>
        </form>

        <p class="subscribe-note">No spam. Only stories worth reading.</p>
      </div>
    </section>

    <div class="rule rule--torn" aria-hidden="true"></div>

    <!-- ================= EDITORIAL COLUMNS ================= -->
    <section class="columns" aria-labelledby="columns-heading">
      <h2 id="columns-heading" class="columns__title">IN EVERY ISSUE</h2>
      <div class="columns__grid">

        <article class="col-article">
          <span class="col-article__tape" aria-hidden="true"></span>
          <p class="col-article__label">STORYTELLING</p>
          <p class="col-article__body"><span class="dropcap">E</span>very brand is a story someone chose to believe. We study the structure underneath the ones that last.</p>
        </article>

        <article class="col-article">
          <span class="col-article__tape" aria-hidden="true"></span>
          <p class="col-article__label">BRAND PSYCHOLOGY</p>
          <p class="col-article__body"><span class="dropcap">W</span>hy do some names, colors, and logos lodge themselves in memory while others vanish by morning?</p>
        </article>

        <article class="col-article">
          <span class="col-article__tape" aria-hidden="true"></span>
          <p class="col-article__label">MEMORABLE BRANDS</p>
          <p class="col-article__body"><span class="dropcap">C</span>ase studies, teardown-style, on the brands people quote, tattoo, and defend at parties.</p>
        </article>

      </div>
      <p class="columns__note">✎ back issues included — the whole archive, from letter one.</p>
    </section>
  </main>

  <!-- ================= FOOTER ================= -->
  <footer class="site-footer">
    <div class="rule rule--double" aria-hidden="true"></div>
    <div class="site-footer__row">
      <p class="site-footer__copy">NARRATIVE LAB © 2026</p>
      <p class="site-footer__tag">Stay curious. Tell better stories.</p>
      <p class="site-footer__page">— 1 —</p>
    </div>
  </footer>

</div>

<script src="script.js"></script>
</body>
</html>
