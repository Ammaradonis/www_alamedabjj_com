/* Team Silva BJJ — site interactions */
(function () {
  "use strict";

  // ---- Mobile nav ----
  var burger = document.querySelector(".burger");
  var links = document.querySelector(".nav-links");
  if (burger && links) {
    burger.addEventListener("click", function () {
      burger.classList.toggle("open");
      links.classList.toggle("open");
      var expanded = burger.classList.contains("open");
      burger.setAttribute("aria-expanded", expanded);
    });
    links.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () {
        burger.classList.remove("open");
        links.classList.remove("open");
      });
    });
  }

  // ---- Dropdown (touch / mobile) ----
  document.querySelectorAll(".has-drop > .drop-toggle").forEach(function (t) {
    t.addEventListener("click", function (e) {
      e.preventDefault();
      var parent = t.parentElement;
      var wasOpen = parent.classList.contains("open");
      document.querySelectorAll(".has-drop.open").forEach(function (p) { p.classList.remove("open"); });
      if (!wasOpen) parent.classList.add("open");
    });
  });
  document.addEventListener("click", function (e) {
    if (!e.target.closest(".has-drop")) {
      document.querySelectorAll(".has-drop.open").forEach(function (p) { p.classList.remove("open"); });
    }
  });

  // ---- Mark active nav link ----
  var path = location.pathname.replace(/\/index\.html$/, "/").replace(/\/$/, "") || "/";
  document.querySelectorAll(".nav-links a").forEach(function (a) {
    var href = a.getAttribute("href") || "";
    var clean = href.replace(/\/$/, "") || "/";
    if (clean === path) a.classList.add("active");
  });

  // ---- Contact / trial forms -> compose mailto (no backend needed) ----
  document.querySelectorAll("form[data-mailto]").forEach(function (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var to = form.getAttribute("data-mailto") || "info@alamedabjj.com";
      var data = new FormData(form);
      var lines = [];
      data.forEach(function (v, k) {
        if (v) lines.push(k + ": " + v);
      });
      var subject = encodeURIComponent(form.getAttribute("data-subject") || "Website enquiry — Alameda BJJ");
      var body = encodeURIComponent(lines.join("\n"));
      var ok = form.querySelector(".form-success");
      if (ok) ok.classList.add("show");
      window.location.href = "mailto:" + to + "?subject=" + subject + "&body=" + body;
      form.reset();
    });
  });

  // ---- Reveal on scroll ----
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          en.target.style.opacity = 1;
          en.target.style.transform = "none";
          io.unobserve(en.target);
        }
      });
    }, { threshold: 0.08 });
    document.querySelectorAll("[data-reveal]").forEach(function (el) {
      el.style.opacity = 0;
      el.style.transform = "translateY(24px)";
      el.style.transition = "opacity .6s ease, transform .6s ease";
      io.observe(el);
    });
  }

  // ---- Year in footer ----
  var y = document.getElementById("year");
  if (y) y.textContent = new Date().getFullYear();
})();
