/* Instrument Panel — site behaviour: theme cycle, Work timeline, keyboard + ⌘K palette. */
(function () {
  "use strict";
  var root = document.querySelector(".ip");
  var depth = parseInt(document.body.getAttribute("data-depth") || "0", 10);
  var base = depth > 0 ? "../".repeat(depth) : "";

  /* ---- theme: auto → light → dark, saved ---- */
  var ORDER = ["auto", "light", "dark"];
  var theme = null;
  try { theme = localStorage.getItem("theme"); } catch (e) {}
  if (ORDER.indexOf(theme) < 0) theme = "auto";
  var btn = document.getElementById("themebtn");
  function applyTheme() {
    if (root) root.setAttribute("data-theme", theme);
    if (btn) btn.textContent = theme[0].toUpperCase() + theme.slice(1);
  }
  function cycleTheme() {
    theme = ORDER[(ORDER.indexOf(theme) + 1) % 3];
    try { localStorage.setItem("theme", theme); } catch (e) {}
    applyTheme();
  }
  applyTheme();
  if (btn) btn.addEventListener("click", cycleTheme);

  /* ---- Work timeline: hovering/focusing a job thickens its segment ---- */
  function setActive(i) {
    document.querySelectorAll("[data-job]").forEach(function (el) {
      el.setAttribute("data-on", String(parseInt(el.getAttribute("data-job"), 10) === i));
    });
  }
  document.querySelectorAll("button.row[data-job]").forEach(function (b) {
    var i = parseInt(b.getAttribute("data-job"), 10);
    ["mouseenter", "focus", "click"].forEach(function (ev) {
      b.addEventListener(ev, function () { setActive(i); });
    });
  });

  /* ---- keyboard: j / k move between rows, enter opens ---- */
  function navItems() {
    return Array.prototype.slice.call(
      document.querySelectorAll(".ip a.row, .ip button.row")
    );
  }
  document.addEventListener("keydown", function (e) {
    if (pal.classList.contains("open")) return;
    var t = e.target;
    if (t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA")) return;
    if (e.key === "j" || e.key === "k") {
      var items = navItems();
      if (!items.length) return;
      var cur = items.indexOf(document.activeElement);
      var ni = e.key === "j" ? cur + 1 : cur - 1;
      if (cur < 0) ni = e.key === "j" ? 0 : items.length - 1;
      ni = (ni + items.length) % items.length;
      items[ni].focus();
      e.preventDefault();
    }
  });

  /* ---- ⌘K / Ctrl+K command palette ---- */
  var DEST = [
    { label: "Home", href: "index.html" },
    { label: "Who decides?", href: "demos/who-decides.html" },
    { label: "Factory in Slack", href: "demos/factory-slack.html" },
    { label: "Where does it pay back?", href: "demos/payback.html" },
    { label: "Build Factory", href: "work/build-factory.html" },
    { label: "Speed Test", href: "work/speed-test.html" },
    { label: "Voice AI (bank)", href: "work/voice-ai.html" },
    { label: "CV", href: "cv.html" },
    { label: "LinkedIn", act: function () { window.open("https://www.linkedin.com/in/muhammad-ali-fida/", "_blank", "noopener"); }, hint: "external ↗" },
    { label: "GitHub", act: function () { window.open("https://github.com/M-AliFida", "_blank", "noopener"); }, hint: "external ↗" },
    { label: "Toggle theme", act: cycleTheme, hint: "theme" }
  ];
  var pal = document.createElement("div");
  pal.className = "pal";
  pal.innerHTML =
    '<div class="pal-box" role="dialog" aria-label="Command palette">' +
    '<input class="pal-input" type="text" placeholder="Go to…" aria-label="Command palette">' +
    '<ul class="pal-list" role="listbox"></ul></div>';
  (root || document.body).appendChild(pal);
  var input = pal.querySelector(".pal-input");
  var list = pal.querySelector(".pal-list");
  var sel = 0, shown = [];

  function render(q) {
    q = (q || "").toLowerCase();
    shown = DEST.filter(function (d) { return d.label.toLowerCase().indexOf(q) >= 0; });
    if (sel >= shown.length) sel = 0;
    list.innerHTML = shown.map(function (d, i) {
      return '<li class="pal-item" role="option" data-i="' + i + '" aria-selected="' +
        (i === sel) + '">' + d.label +
        '<span class="k">' + (d.href ? (base + d.href) : (d.hint || "")) + "</span>" + "</li>";
    }).join("");
  }
  function go(d) {
    if (!d) return;
    closePal();
    if (d.act) d.act();
    else window.location.href = base + d.href;
  }
  function openPal() { pal.classList.add("open"); input.value = ""; sel = 0; render(""); input.focus(); }
  function closePal() { pal.classList.remove("open"); }

  input.addEventListener("input", function () { render(input.value); });
  input.addEventListener("keydown", function (e) {
    if (e.key === "ArrowDown") { sel = Math.min(sel + 1, shown.length - 1); render(input.value); e.preventDefault(); }
    else if (e.key === "ArrowUp") { sel = Math.max(sel - 1, 0); render(input.value); e.preventDefault(); }
    else if (e.key === "Enter") { go(shown[sel]); e.preventDefault(); }
    else if (e.key === "Escape") { closePal(); }
  });
  list.addEventListener("click", function (e) {
    var li = e.target.closest(".pal-item");
    if (li) go(shown[parseInt(li.getAttribute("data-i"), 10)]);
  });
  pal.addEventListener("click", function (e) { if (e.target === pal) closePal(); });
  document.addEventListener("keydown", function (e) {
    if ((e.metaKey || e.ctrlKey) && (e.key === "k" || e.key === "K")) {
      e.preventDefault();
      pal.classList.contains("open") ? closePal() : openPal();
    }
  });
})();
