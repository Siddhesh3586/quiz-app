/* GSAP Enhance — Quiz App "Game-Show Stage" animation personality.
   Contestants buzzing in: elements pop with back.out bounce, staggered;
   marquee bulbs twinkle; answer pads buzz in per question; the
   scoreboard digit pops when the score changes.
   Safe by design:
   - No GSAP (CDN fail / offline)  -> does nothing, site works as before.
   - prefers-reduced-motion        -> does nothing.
   - Never hides content via CSS; initial states are set by GSAP only,
     always cleared on complete, plus a 4s safety sweep.
   - Transform/opacity only. No scroll-jacking, pinning, blur or filter.
   - Idempotent: a second run is a no-op. */
(function () {
  "use strict";
  if (typeof window === "undefined") return;
  if (window.__gsapEnhanceDone) return;
  window.__gsapEnhanceDone = true;

  var gsap = window.gsap;
  if (!gsap) return; // CDN failed: leave the page exactly as it was.
  if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  var hasST = typeof window.ScrollTrigger !== "undefined";
  if (hasST) gsap.registerPlugin(window.ScrollTrigger);

  var animated = [];
  function pop(targets, vars) {
    if (!targets || (targets.length !== undefined && !targets.length)) return;
    var list = targets.length !== undefined ? Array.prototype.slice.call(targets) : [targets];
    list.forEach(function (el) { if (animated.indexOf(el) === -1) animated.push(el); });
    vars = vars || {};
    vars.clearProps = vars.clearProps || "transform,opacity,visibility";
    /* Suspend CSS transitions so they don't fight GSAP's transforms;
       restored (with any reveal transition-delay) when the pop ends. */
    list.forEach(function (el) { el.style.transition = "none"; });
    var done = vars.onComplete;
    vars.onComplete = function () {
      list.forEach(function (el) { el.style.transition = ""; el.style.transitionDelay = ""; });
      if (done) done();
    };
    gsap.from(list, vars);
  }
  /* Safety net: nothing may stay hidden, whatever happens mid-animation. */
  setTimeout(function () {
    animated.forEach(function (el) {
      if (el && gsap.getProperty(el, "opacity") === 0) {
        gsap.set(el, { clearProps: "transform,opacity,visibility" });
        el.style.transition = ""; el.style.transitionDelay = "";
      }
    });
  }, 4000);

  function run() {
    /* ---------- 1. Stage fascia drops in ---------- */
    var header = document.querySelector(".topbar");
    if (header) pop(header, { y: -22, autoAlpha: 0, duration: 0.55, ease: "back.out(1.6)" });

    /* ---------- 2. Hero: spotlight sweep + headline buzz-in ----------
       The bulbs strip sweeps/twinkles (finite, ends fully visible)
       while kicker, headline and sub pop like contestants buzzing in. */
    var bulbs = document.querySelector(".stage-bulbs");
    if (bulbs) {
      gsap.fromTo(bulbs,
        { x: -14, autoAlpha: 0.25 },
        { x: 0, autoAlpha: 1, duration: 0.9, ease: "power2.out",
          clearProps: "transform,opacity,visibility" });
      gsap.to(bulbs, {
        autoAlpha: 0.45, duration: 0.32, delay: 1.0,
        yoyo: true, repeat: 5, ease: "sine.inOut",
        clearProps: "opacity,visibility"
      });
    }
    var heroBits = document.querySelectorAll(".hero .kicker, .hero h1, .hero .sub");
    pop(heroBits, {
      y: 30, scale: 0.92, autoAlpha: 0, duration: 0.7,
      stagger: 0.12, delay: 0.1, ease: "back.out(1.9)"
    });
    pop(document.querySelectorAll(".hero-stats > div"), {
      y: 22, scale: 0.8, autoAlpha: 0, duration: 0.55,
      stagger: 0.09, delay: 0.45, ease: "back.out(2.2)"
    });

    /* ---------- 3. Daily marquee card + category podiums buzz in ---------- */
    var daily = document.getElementById("dailyCard");
    if (daily) {
      pop(daily, {
        y: 34, scale: 0.95, autoAlpha: 0, duration: 0.65,
        delay: 0.55, ease: "back.out(1.7)"
      });
    }
    var cats = document.querySelectorAll("#catGrid .cat");
    if (cats.length) {
      if (hasST) {
        cats.forEach(function (el) {
          el.style.transition = "none";
          if (animated.indexOf(el) === -1) animated.push(el);
        });
        gsap.set(cats, { y: 30, scale: 0.9, autoAlpha: 0 });
        window.ScrollTrigger.batch(cats, {
          start: "top 94%",
          once: true,
          onEnter: function (batch) {
            gsap.to(batch, {
              y: 0, scale: 1, autoAlpha: 1, duration: 0.6, stagger: 0.09,
              ease: "back.out(2)", overwrite: true,
              clearProps: "transform,opacity,visibility",
              onComplete: function () {
                batch.forEach(function (el) {
                  el.style.transition = ""; el.style.transitionDelay = "";
                });
              }
            });
          }
        });
      } else {
        pop(cats, {
          y: 30, scale: 0.9, autoAlpha: 0, duration: 0.6,
          stagger: 0.09, delay: 0.7, ease: "back.out(2)"
        });
      }
    }

    /* ---------- 4. Answer buzzer pads buzz in per question ----------
       script.js rebuilds #options for every question; watch for that
       and pop the fresh pads in staggered, like buzzers lighting up.
       Purely decorative: pads are clickable throughout. */
    var options = document.getElementById("options");
    if (options && typeof MutationObserver !== "undefined") {
      new MutationObserver(function () {
        var pads = options.querySelectorAll(".opt");
        if (!pads.length) return;
        pop(pads, {
          y: 18, scale: 0.94, autoAlpha: 0, duration: 0.45,
          stagger: 0.07, ease: "back.out(2.4)"
        });
      }).observe(options, { childList: true });
    }

    /* ---------- 5. Scoreboard digit pops when the score changes ---------- */
    var score = document.getElementById("scoreNow");
    if (score && typeof MutationObserver !== "undefined") {
      new MutationObserver(function () {
        gsap.fromTo(score,
          { scale: 1.45 },
          { scale: 1, duration: 0.45, ease: "back.out(3)",
            clearProps: "transform" });
      }).observe(score, { childList: true, characterData: true, subtree: true });
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", run);
  } else {
    run();
  }
})();
