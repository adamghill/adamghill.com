// Turns each [data-tabs] group of .feat or .tab panels into tabs. Without this script
// every panel shows, one after another. Each panel's <h3> becomes its tab's label.
(function () {
  document.querySelectorAll("[data-tabs]").forEach(function (group) {
    var panels = Array.prototype.slice.call(group.querySelectorAll(":scope > .feat, :scope > .tab"));
    if (panels.length < 2) return;

    var list = document.createElement("div");
    list.className = "tablist";
    list.setAttribute("role", "tablist");
    list.setAttribute("aria-label", group.getAttribute("aria-label") || "");
    group.removeAttribute("aria-label");

    var tabs = panels.map(function (panel, i) {
      var tab = document.createElement("button");
      tab.type = "button";
      tab.id = "tab-" + panel.id;
      tab.textContent = panel.querySelector("h3").textContent;
      tab.setAttribute("role", "tab");
      tab.setAttribute("aria-controls", panel.id);
      panel.setAttribute("role", "tabpanel");
      panel.setAttribute("aria-labelledby", tab.id);
      panel.tabIndex = 0;
      tab.addEventListener("click", function () { select(i); });
      list.appendChild(tab);
      return tab;
    });

    function select(index, focus) {
      tabs.forEach(function (tab, i) {
        var on = i === index;
        tab.setAttribute("aria-selected", String(on));
        tab.tabIndex = on ? 0 : -1;
        panels[i].hidden = !on;
      });
      if (focus) tabs[index].focus();
    }

    list.addEventListener("keydown", function (event) {
      var current = tabs.indexOf(document.activeElement);
      if (current < 0) return;
      var next = { ArrowRight: current + 1, ArrowLeft: current - 1, Home: 0, End: tabs.length - 1 }[event.key];
      if (next === undefined) return;
      event.preventDefault();
      select((next + tabs.length) % tabs.length, true);
    });

    group.insertBefore(list, panels[0]);
    var start = panels.findIndex(function (panel) { return "#" + panel.id === location.hash; });
    select(start < 0 ? 0 : start);
  });
})();
