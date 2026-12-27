// Highlights the nav link of the section being read: the one a third of the way
// down the window. Only links to a section of this page (#...) are watched.
(function () {
  if (!("IntersectionObserver" in window)) return;
  var links = {};
  document.querySelectorAll('.site-bar nav a[href^="#"]').forEach(function (link) {
    links[link.hash.slice(1)] = link;
  });

  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      var link = links[entry.target.id];
      if (entry.isIntersecting) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    });
  }, { rootMargin: "-33% 0px -66% 0px" });

  Object.keys(links).forEach(function (id) {
    var section = document.getElementById(id);
    if (section) observer.observe(section);
  });
})();
