/* ============================================================
   SOLVISSE-CRM — Shell: icons + injectable sidebar
   Usage: <aside class="sidebar" data-active="dashboard"></aside>
   ============================================================ */
(function () {
  var I = {
    dashboard: '<path d="M3 3h7v9H3zM14 3h7v5h-7zM14 12h7v9h-7zM3 16h7v5H3z"/>',
    pipeline:  '<path d="M3 5h18M6 5v6a3 3 0 0 0 3 3h6a3 3 0 0 0 3-3V5M12 14v5M8 19h8"/>',
    contacts:  '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>',
    tasks:     '<path d="M11 3 H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-6"/><path d="m9 11 3 3L22 4"/>',
    calendar:  '<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
    reports:   '<path d="M3 3v18h18"/><path d="M7 16l4-5 3 3 5-7"/>',
    deals:     '<path d="M20.59 13.41 13.42 20.6a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/><circle cx="7" cy="7" r="1.4" fill="currentColor"/>',
    settings:  '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.6a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>',
    search:    '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
    bell:      '<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/>',
    plus:      '<path d="M12 5v14M5 12h14"/>',
    sun:       '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
    moon:      '<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/>',
    help:      '<circle cx="12" cy="12" r="10"/><path d="M9.1 9a3 3 0 0 1 5.8 1c0 2-3 3-3 3"/><path d="M12 17h.01"/>',
    grid:      '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/>'
  };

  function svg(name, cls) {
    return '<svg class="' + (cls || 'icon') + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">' + (I[name] || '') + '</svg>';
  }
  window.SolvisseCRMIcon = svg;

  var NAV = [
    { title: "Main", items: [
      { key: "dashboard", label: "Dashboard", href: "dashboard.html" },
      { key: "pipeline", label: "Pipeline", href: "pipeline.html" },
      { key: "contacts", label: "Contacts", href: "contacts.html", count: "1.284" },
      { key: "tasks", label: "Tasks", href: "tasks.html", badge: "5" },
      { key: "calendar", label: "Calendar", href: "calendar.html" }
    ]},
    { title: "Analytics", items: [
      { key: "reports", label: "Reports", href: "reports.html" }
    ]}
  ];

  function renderSidebar(el) {
    var active = el.getAttribute("data-active") || "";
    var html = '';
    html += '<a class="brand" href="../index.html">'
      + '<span class="logo">' + svg("deals", "icon") + '</span>'
      + '<span class="name">Solvisse<span class="sub">CRM Suite</span></span>'
      + '</a>';
    html += '<nav class="nav">';
    NAV.forEach(function (sec) {
      html += '<div class="nav-section"><div class="nav-title">' + sec.title + '</div>';
      sec.items.forEach(function (it) {
        var cls = "nav-link" + (it.key === active ? " active" : "");
        var suffix = it.badge ? '<span class="badge badge-danger">' + it.badge + '</span>'
          : (it.count ? '<span class="nav-count">' + it.count + '</span>' : '');
        html += '<a class="' + cls + '" href="' + it.href + '">' + svg(it.key) + '<span>' + it.label + '</span>' + suffix + '</a>';
      });
      html += '</div>';
    });
    html += '<div class="nav-section"><div class="nav-title">Space</div>'
      + '<a class="nav-link" href="#">' + svg("settings") + '<span>Settings</span></a>'
      + '<a class="nav-link" href="../index.html">' + svg("grid") + '<span>Design System</span></a>'
      + '</div>';
    html += '</nav>';
    html += '<div class="sidebar-foot"><div class="user-card">'
      + '<span class="avatar avatar-sm av-1">MR</span>'
      + '<span class="meta"><span class="un">Marina Rivas</span><span class="ue">marina@solvisse.io</span></span>'
      + '<button class="icon-btn" style="width:30px;height:30px" data-theme-toggle title="Change theme">'
      + svg("sun", "icon-sm") + '</button>'
      + '</div></div>';
    el.innerHTML = html;
  }

  function buildMobileChrome(active) {
    if (document.querySelector(".mnav")) return;
    // Hamburger in the topbar (mobile)
    var topbar = document.querySelector(".topbar");
    if (topbar) {
      var burger = document.createElement("button");
      burger.className = "topbar-menu icon-btn";
      burger.setAttribute("aria-label", "Menu");
      burger.innerHTML = '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18M3 12h18M3 18h18"/></svg>';
      burger.addEventListener("click", function () { document.body.classList.add("nav-open"); });
      topbar.insertBefore(burger, topbar.firstChild);
    }
    // Scrim to close the drawer
    var scrim = document.createElement("div");
    scrim.className = "nav-scrim";
    scrim.addEventListener("click", function () { document.body.classList.remove("nav-open"); });
    document.body.appendChild(scrim);
    // Close drawer when clicking a navigation link
    document.querySelectorAll(".sidebar .nav-link").forEach(function (a) {
      a.addEventListener("click", function () { document.body.classList.remove("nav-open"); });
    });
    // Bottom tab bar
    var items = NAV[0].items; // Main: Dashboard, Pipeline, Contacts, Tasks, Calendar
    var bn = document.createElement("nav");
    bn.className = "mnav";
    bn.innerHTML = items.map(function (it) {
      var cls = "mnav-item" + (it.key === active ? " active" : "");
      var badge = it.badge ? '<span class="mnav-badge">' + it.badge + '</span>' : '';
      return '<a class="' + cls + '" href="' + it.href + '">'
        + '<span class="mnav-ico">' + svg(it.key, "icon") + badge + '</span>'
        + '<span class="mnav-label">' + it.label + '</span></a>';
    }).join("");
    document.body.appendChild(bn);
  }

  function init() {
    var first = document.querySelector(".sidebar[data-active]");
    document.querySelectorAll(".sidebar[data-active]").forEach(renderSidebar);
    if (first) buildMobileChrome(first.getAttribute("data-active") || "");
    // sync theme toggle icon
    syncThemeIcons();
    document.addEventListener("solvisse:theme", syncThemeIcons);
  }
  function syncThemeIcons() {
    var dark = document.documentElement.getAttribute("data-theme") === "dark";
    document.querySelectorAll("[data-theme-toggle]").forEach(function (b) {
      if (b.hasAttribute("data-keep-icon")) return;
      b.innerHTML = svg(dark ? "sun" : "moon", "icon-sm");
    });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
