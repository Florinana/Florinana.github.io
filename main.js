(function () {
  "use strict";

  // ---------------------------------------------------------- colour theme
  var toggle = document.getElementById("theme-toggle");
  var root = document.documentElement;
  var saved = null;
  try { saved = localStorage.getItem("theme"); } catch (e) { saved = null; }
  if (saved === "dark") { root.setAttribute("data-theme", "dark"); }

  if (toggle) {
    toggle.addEventListener("click", function () {
      var dark = root.getAttribute("data-theme") === "dark";
      if (dark) { root.removeAttribute("data-theme"); }
      else { root.setAttribute("data-theme", "dark"); }
      try { localStorage.setItem("theme", dark ? "light" : "dark"); } catch (e) {}
    });
  }

  // ------------------------------------------------------- typing effect
  var nameEl = document.getElementById("typed-name");
  if (nameEl) {
    var full = nameEl.textContent;
    var step = 0;
    nameEl.textContent = "";
    var timer = window.setInterval(function () {
      nameEl.textContent = full.slice(0, ++step);
      if (step >= full.length) { window.clearInterval(timer); }
    }, 70);
  }

  // --------------------------------------------------------- copy e-mail
  var copyBtn = document.getElementById("copy-email");
  var status = document.getElementById("copy-status");
  var EMAIL = "xiangrong.fu24@student.xjtlu.edu.cn";
  if (copyBtn) {
    copyBtn.addEventListener("click", function () {
      function done(ok) {
        if (!status) { return; }
        status.textContent = ok ? "Copied to clipboard" : "Press Ctrl+C to copy";
        window.setTimeout(function () { status.textContent = ""; }, 2500);
      }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(EMAIL).then(function () { done(true); },
                                                  function () { done(false); });
      } else {
        done(false);
      }
    });
  }

  // ------------------------------------------------------------- footer year
  var year = document.getElementById("year");
  if (year) { year.textContent = String(new Date().getFullYear()); }

  // --------------------------------------------------- smooth anchor scroll
  document.querySelectorAll('a[href^="#"]').forEach(function (link) {
    link.addEventListener("click", function (event) {
      var target = document.querySelector(link.getAttribute("href"));
      if (!target) { return; }
      event.preventDefault();
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });
})();
