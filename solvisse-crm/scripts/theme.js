/* ============================================================
   SOLVISSE-CRM — Theme toggle (persistent, multi-page)
   ============================================================ */
(function () {
  var KEY = "solvisse-crm-theme";
  var stored = null;
  try { stored = localStorage.getItem(KEY); } catch (e) {}
  if (stored === "dark" || stored === "light") {
    document.documentElement.setAttribute("data-theme", stored);
  }

  window.SolvisseCRMTheme = {
    get: function () {
      return document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
    },
    set: function (theme) {
      document.documentElement.setAttribute("data-theme", theme);
      try { localStorage.setItem(KEY, theme); } catch (e) {}
      document.dispatchEvent(new CustomEvent("solvisse:theme", { detail: theme }));
    },
    toggle: function () {
      this.set(this.get() === "dark" ? "light" : "dark");
    }
  };

  // Auto-wire any [data-theme-toggle]
  document.addEventListener("click", function (e) {
    var t = e.target.closest("[data-theme-toggle]");
    if (t) { e.preventDefault(); window.SolvisseCRMTheme.toggle(); }
  });
})();
