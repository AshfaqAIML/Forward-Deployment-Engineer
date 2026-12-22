/* 43-ui-options.js — the Show/Hide options control (December 2026).
   The option panels (chapter navigation, progress, notes, companion book,
   filters, syllabus cards) sat far from the content or below it. The reader
   layout upgrade puts them beside the content, sticky while it scrolls;
   this chunk adds the dynamic control the site asked for: one button
   toggles the option panels on every page that has them, and the choice
   persists across visits and reloads (localStorage).

   How it works:
   - the state lives as the body class "opts-hidden" (the layout CSS in the
     shell collapses every .split/.split-r to one full-width column);
   - the button is appended to <body> (outside #app), so it survives route
     renders; a MutationObserver on #app re-checks after each navigation
     and only shows the button on pages that actually have option panels;
   - the preference is stored in localStorage under "fde.readerOpts" and
     reapplied on load, so the site opens the way the reader left it. */
(function () {
  "use strict";
  var KEY = "fde.readerOpts";
  var PANELS = ".split-r > * + *, .split > :first-child:not(:only-child)";
  var body = document.body;

  function stored() {
    try { return localStorage.getItem(KEY); } catch (e) { return null; }
  }
  function apply() {
    body.classList.toggle("opts-hidden", stored() === "hidden");
  }
  apply();

  var btn = document.createElement("button");
  btn.type = "button";
  btn.className = "btn small opts-toggle";
  btn.style.display = "none";
  body.appendChild(btn);

  function sync() {
    var off = body.classList.contains("opts-hidden");
    btn.textContent = off ? "Show options" : "Hide options";
    btn.setAttribute("aria-pressed", off ? "true" : "false");
    btn.title = off
      ? "Bring back the option panels (chapter navigation, progress, notes)"
      : "Hide the option panels and read full-width";
    btn.style.display = document.querySelector(PANELS) ? "" : "none";
  }

  btn.addEventListener("click", function () {
    var next = body.classList.contains("opts-hidden") ? "shown" : "hidden";
    try { localStorage.setItem(KEY, next); } catch (e) { /* private mode: still toggle for this session */ }
    body.classList.toggle("opts-hidden", next === "hidden");
    sync();
  });

  var app = document.getElementById("app");
  if (typeof MutationObserver !== "undefined" && app) {
    new MutationObserver(sync).observe(app, { childList: true });
  }
  window.addEventListener("hashchange", sync);
  sync();
})();
