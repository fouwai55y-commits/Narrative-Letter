/* ==========================================================================
   NARRATIVE LETTER — script.js
   1. Paper grain texture (canvas noise, generated client-side, no assets)
   2. Masthead date / issue number
   3. Newsletter form validation + submission hook
   ========================================================================== */

(function () {
  'use strict';

  /* --------------------------------------------------------------------
     1. GRAIN TEXTURE
     Draws a static noise pattern once, then reuses it as a tiled pattern.
     Purely decorative — respects prefers-reduced-motion by not animating.
  -------------------------------------------------------------------- */
  function paintGrain() {
    var canvas = document.getElementById('grain');
    if (!canvas) return;

    var ctx = canvas.getContext('2d');

    function resize() {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      draw();
    }

    function draw() {
      var tile = document.createElement('canvas');
      tile.width = 140;
      tile.height = 140;
      var tctx = tile.getContext('2d');
      var imageData = tctx.createImageData(tile.width, tile.height);
      var data = imageData.data;

      for (var i = 0; i < data.length; i += 4) {
        var shade = 200 + Math.random() * 55; // light grain, kept subtle
        data[i] = shade;
        data[i + 1] = shade;
        data[i + 2] = shade;
        data[i + 3] = Math.random() * 40; // alpha
      }
      tctx.putImageData(imageData, 0, 0);

      var pattern = ctx.createPattern(tile, 'repeat');
      ctx.fillStyle = pattern;
      ctx.fillRect(0, 0, canvas.width, canvas.height);
    }

    var resizeTimer;
    window.addEventListener('resize', function () {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(resize, 200);
    });

    resize();
  }

  /* --------------------------------------------------------------------
     PAPER-FOLD INTRO
     Adds .is-open to trigger the CSS transition, then removes the
     overlay from the flow once it finishes so it can never block clicks.
     Skips entirely if the browser prefers reduced motion.
  -------------------------------------------------------------------- */
  function playFoldIntro() {
    document.documentElement.classList.remove('no-js');

    var overlay = document.getElementById('fold-overlay');
    var pageWrap = document.getElementById('page-wrap');
    var prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (!overlay || !pageWrap) return;

    if (prefersReduced) {
      overlay.classList.add('is-done');
      pageWrap.classList.add('is-visible');
      return;
    }

    // Reveal the page content just as the fold begins to open.
    requestAnimationFrame(function () {
      setTimeout(function () {
        overlay.classList.add('is-open');
        pageWrap.classList.add('is-visible');
      }, 120);
    });

    var cleared = false;
    function clearOverlay() {
      if (cleared) return;
      cleared = true;
      overlay.classList.add('is-done');
    }

    overlay.addEventListener('transitionend', function (event) {
      if (event.propertyName === 'transform') clearOverlay();
    });

    // Safety net in case transitionend doesn't fire (e.g. tab backgrounded)
    setTimeout(clearOverlay, 2200);
  }

  /* --------------------------------------------------------------------
     2. MASTHEAD DATE / ISSUE NUMBER
     Shows a real, formatted date so the "issue" always looks current.
  -------------------------------------------------------------------- */
  function setMastheadDate() {
    var el = document.getElementById('today-date');
    if (!el) return;

    var months = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];
    var now = new Date();
    var formatted = months[now.getMonth()] + ' ' + now.getDate() + ', ' + now.getFullYear();
    el.textContent = formatted;
  }

  /* --------------------------------------------------------------------
     3. SUBSCRIBE FORM
     Client-side validation + a submission hook that is ready to be
     pointed at Mailchimp, Beehiiv, or ConvertKit.

     TO CONNECT A REAL PROVIDER:
     - Mailchimp / ConvertKit / Beehiiv all accept a plain HTML form POST.
     - Replace the fetch() call inside handleSubmit() with your provider's
       form action URL, or simply set FORM_ENDPOINT below and switch
       USE_FETCH to true once you have a real endpoint.
     - Field name expected by most providers is "email" or "EMAIL" —
       adjust the `name` attribute on the input in index.html if needed.
  -------------------------------------------------------------------- */

  // ---- Provider configuration (fill in when ready) ----------------------
  var FORM_ENDPOINT = ''; // e.g. 'https://yourdomain.us1.list-manage.com/subscribe/post?u=XXXX&id=YYYY'
  var USE_FETCH = false;  // set true once FORM_ENDPOINT is a real provider URL
  // -------------------------------------------------------------------

  function initSubscribeForm() {
    var form = document.getElementById('subscribe-form');
    if (!form) return;

    var input = document.getElementById('email');
    var errorEl = document.getElementById('email-error');
    var statusEl = document.getElementById('form-status');
    var button = form.querySelector('.stamp-btn');
    var buttonLabel = button ? button.querySelector('span') : null;

    function isValidEmail(value) {
      // Reasonably strict, dependency-free email pattern
      var pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      return pattern.test(value.trim());
    }

    function showError(message) {
      errorEl.textContent = message;
      input.setAttribute('aria-invalid', 'true');
    }

    function clearError() {
      errorEl.textContent = '';
      input.removeAttribute('aria-invalid');
    }

    input.addEventListener('input', clearError);

    form.addEventListener('submit', function (event) {
      event.preventDefault();

      var value = input.value.trim();

      if (!value) {
        showError('Enter your email address to subscribe.');
        input.focus();
        return;
      }

      if (!isValidEmail(value)) {
        showError('That doesn\u2019t look like a valid email address.');
        input.focus();
        return;
      }

      clearError();
      submitEmail(value);
    });

    function setLoading(isLoading) {
      if (!button) return;
      button.disabled = isLoading;
      if (buttonLabel) {
        buttonLabel.textContent = isLoading ? 'SENDING…' : 'SUBSCRIBE';
      }
    }

    function submitEmail(email) {
      setLoading(true);
      statusEl.textContent = '';

      if (USE_FETCH && FORM_ENDPOINT) {
        // Real provider path — most newsletter providers accept a
        // simple no-cors form POST from the browser.
        var formData = new FormData();
        formData.append('email', email);

        fetch(FORM_ENDPOINT, {
          method: 'POST',
          body: formData,
          mode: 'no-cors'
        })
          .then(function () {
            onSuccess(email);
          })
          .catch(function () {
            onFailure();
          });
      } else {
        // No provider connected yet — simulate success locally so the
        // form is fully testable before wiring up a real endpoint.
        setTimeout(function () {
          onSuccess(email);
        }, 500);
      }
    }

    function onSuccess(email) {
      setLoading(false);
      if (button) button.classList.add('is-success');
      statusEl.textContent = 'Thanks — the next letter is on its way to ' + email + '.';
      form.reset();

      setTimeout(function () {
        if (button) button.classList.remove('is-success');
      }, 2200);
    }

    function onFailure() {
      setLoading(false);
      statusEl.textContent = '';
      showError('Something went wrong. Please try again in a moment.');
    }
  }

  /* --------------------------------------------------------------------
     INIT
  -------------------------------------------------------------------- */
  document.addEventListener('DOMContentLoaded', function () {
    paintGrain();
    setMastheadDate();
    initSubscribeForm();
    playFoldIntro();
  });
})();
