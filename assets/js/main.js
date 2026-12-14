var GTM_ID = "GTM-WW5ZLSRJ";

var WHATSAPP_URL = "";

var HOST_REAL = "lp.novaimagem.med.br";

(function () {
  "use strict";

  if (WHATSAPP_URL) {
    document.querySelectorAll(".js-whatsapp").forEach(function (a) { a.href = WHATSAPP_URL; });
  }

  document.querySelectorAll(".yt").forEach(function (box) {
    var btn = box.querySelector(".yt__play");
    if (!btn) return;
    btn.addEventListener("click", function () {
      var f = document.createElement("iframe");
      f.src = "https://www.youtube-nocookie.com/embed/" + box.dataset.id + "?autoplay=1&rel=0";
      f.title = "Vídeo da NovaImagem";
      f.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture";
      f.allowFullscreen = true;
      box.replaceChildren(f);
      if (window.dataLayer) window.dataLayer.push({ event: "video_play", botao_local: "video" });
    });
  });

  (function () {
    var root = document.documentElement;

    if (!root.classList.contains("anim")) {
      document.querySelectorAll("svg.hero__waves, svg.process__waves, svg.history__waves, svg.final__waves, svg.simbolo-defs").forEach(function (s) { if (s.pauseAnimations) s.pauseAnimations(); });
      return;
    }
    window.__animOk = true;

    function splitWords(el, startDelay) {
      var n = 0;
      (function walk(node) {
        Array.prototype.slice.call(node.childNodes).forEach(function (c) {
          if (c.nodeType === 3) {
            var parts = c.textContent.split(/(\s+)/);
            var frag = document.createDocumentFragment();
            parts.forEach(function (t) {
              if (!t) return;
              if (/^\s+$/.test(t)) { frag.appendChild(document.createTextNode(t)); return; }
              var s = document.createElement("span");
              s.className = "w"; s.textContent = t;
              s.style.setProperty("--w", n++);
              if (startDelay) s.style.setProperty("--wd", startDelay);
              frag.appendChild(s);
            });
            c.parentNode.replaceChild(frag, c);
          } else if (c.nodeType === 1) { walk(c); }
        });
      })(el);
      return n;
    }

    function mark(el, kind, i) {
      if (!el || el.hasAttribute("data-r")) return;
      el.setAttribute("data-r", kind || "");
      if (i) el.style.setProperty("--i", i);
    }
    function group(sel, kind, max) {
      document.querySelectorAll(sel).forEach(function (el) {
        var i = Array.prototype.indexOf.call(el.parentNode.children, el);
        mark(el, kind, Math.min(i, max || 6));
      });
    }

    var lit = document.querySelector("#video h2");
    document.querySelectorAll("main h1, main h2").forEach(function (h) {
      splitWords(h, h.tagName === "H1" ? "200ms" : 0);
      if (h === lit) h.classList.add("lit"); else h.setAttribute("data-words", "");
    });

    mark(document.querySelector(".hero__logo"), "fade");
    mark(document.querySelector(".hero__lead"), "", 4);
    mark(document.querySelector(".hero__btns"), "", 5);
    mark(document.querySelector(".hero__facts"), "", 6);
    mark(document.querySelector(".hero__photo"), "right", 2);
    mark(document.querySelector(".hero__badge"), "", 7);

    group(".eyebrow", "fade", 1);
    group(".head p:not(.eyebrow), .care__text > p:not(.eyebrow), .history__text p:not(.eyebrow)", "", 4);
    mark(document.querySelector(".video"), "zoom", 1);
    group(".care__media img", "zoom", 3);
    group(".care__text .btn", "", 1);
    group(".step", "", 4);
    group(".exam", "", 3);
    mark(document.querySelector(".forwho__media"), "left");
    group(".checks li", "right", 7);
    group(".stats li", "right", 3);
    mark(document.querySelector(".history__close"), "", 4);
    group(".quote", "", 3);
    mark(document.querySelector(".final__box"), "zoom");
    group(".faq details", "", 4);
    document.querySelectorAll("main .center, .history__side > .btn").forEach(function (c) { mark(c, "", 1); });

    var targets = document.querySelectorAll("[data-r], [data-words]");
    function show(el) {
      el.classList.add("in");
      if (el.hasAttribute("data-r")) {
        var delay = parseInt(getComputedStyle(el).getPropertyValue("--i") || "0", 10) * 110 + 1100;
        setTimeout(function () { el.removeAttribute("data-r"); }, delay);
      }
    }
    var io = null;
    if ("IntersectionObserver" in window) {
      io = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
          if (e.isIntersecting) { show(e.target); io.unobserve(e.target); }
        });
      }, { rootMargin: "0px 0px -8% 0px", threshold: 0.12 });
      targets.forEach(function (el) { io.observe(el); });
    } else {
      targets.forEach(show);
    }

    var pending = Array.prototype.slice.call(targets), sweepQueued = false;
    function sweep() {
      sweepQueued = false;
      var vh = window.innerHeight;
      pending = pending.filter(function (el) {
        if (el.classList.contains("in")) return false;
        if (el.getBoundingClientRect().top < vh * 0.92) { show(el); if (io) io.unobserve(el); return false; }
        return true;
      });
    }
    window.addEventListener("scroll", function () { if (!sweepQueued) { sweepQueued = true; setTimeout(sweep, 150); } }, { passive: true });

    if (lit) {
      var words = lit.querySelectorAll(".w"), ticking = false;
      function paint() {
        ticking = false;
        var r = lit.getBoundingClientRect(), vh = window.innerHeight;
        var p = (vh * 0.85 - r.top) / (vh * 0.45 + r.height);
        var on = Math.round(Math.max(0, Math.min(1, p)) * words.length);
        words.forEach(function (w, i) { w.classList.toggle("on", i < on); });
      }
      window.addEventListener("scroll", function () { if (!ticking) { ticking = true; requestAnimationFrame(paint); } }, { passive: true });
      window.addEventListener("resize", paint);
      paint();
    }

    document.querySelectorAll("[data-count]").forEach(function (el) {
      var final = el.textContent, alvo = parseInt(el.dataset.count, 10), feito = false;
      function contar() {
        if (feito) return; feito = true;
        var t0 = performance.now(), dur = 1400;
        setTimeout(function () { el.textContent = final; }, dur + 300);
        (function passo(t) {
          var p = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - p, 3);
          el.textContent = "+" + Math.round(alvo * e) + " mil";
          if (p < 1) requestAnimationFrame(passo); else el.textContent = final;
        })(t0);
      }
      if ("IntersectionObserver" in window) {
        var o = new IntersectionObserver(function (e) { if (e[0].isIntersecting) { contar(); o.disconnect(); } }, { threshold: .6 });
        o.observe(el);
      }
    });
  })();

  document.querySelectorAll(".js-whatsapp").forEach(function (a) {
    a.addEventListener("click", function () {
      var sec = a.closest("section, footer");
      var card = a.closest(".exam");
      var h3 = card && card.querySelector("h3");
      if (window.dataLayer) window.dataLayer.push({
        event: "whatsapp_click",
        botao_local: a.classList.contains("float-whats") ? "flutuante" : (sec && sec.id) || "rodape",
        exame: h3 ? h3.textContent.trim() : ""
      });
    });
  });

  document.querySelectorAll(".js-saida").forEach(function (a) {
    a.addEventListener("click", function () {
      var sec = a.closest("section, footer");
      if (window.dataLayer) window.dataLayer.push({ event: "saida_click", destino: a.dataset.saida, botao_local: (sec && sec.id) || "rodape" });
    });
  });

  (function () {
    var id = new URLSearchParams(location.search).get("secao") || decodeURIComponent(location.hash.slice(1));
    var el = id && document.getElementById(id);
    if (!el) return;
    function go() { el.scrollIntoView({ behavior: "instant", block: "start" }); }
    if (document.readyState === "complete") go(); else window.addEventListener("load", go);
  })();

  var KEY = "novaimagem_cookies";
  function getChoice() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function setChoice(v) { try { localStorage.setItem(KEY, v); } catch (e) {} }

  function loadTracking() {
    if (location.hostname !== HOST_REAL || !GTM_ID) return;
    (function (w, d, s, l, i) {
      w[l] = w[l] || []; w[l].push({ "gtm.start": new Date().getTime(), event: "gtm.js" });
      var f = d.getElementsByTagName(s)[0], j = d.createElement(s), dl = l != "dataLayer" ? "&l=" + l : "";
      j.async = true; j.src = "https://www.googletagmanager.com/gtm.js?id=" + i + dl; f.parentNode.insertBefore(j, f);
    })(window, document, "script", "dataLayer", GTM_ID);
  }

  var bar = document.getElementById("cookies");
  var choice = getChoice();
  if (choice === "yes") {
    loadTracking();
  } else if (!choice && bar) {
    bar.hidden = false;
    document.body.classList.add("has-cookies");
  }
  if (bar) {
    bar.querySelectorAll("[data-consent]").forEach(function (b) {
      b.addEventListener("click", function () {
        var v = b.dataset.consent;
        setChoice(v);
        bar.hidden = true;
        document.body.classList.remove("has-cookies");
        if (v === "yes") loadTracking();
      });
    });
  }
})();
