// Inject route-based dark theme class before first paint to prevent flash
(function () {
  var root = document.documentElement;
  root.classList.add("dark");
  root.setAttribute("data-theme", "dark");
})();
