/* Light, dark or system theme: sets data-theme on <html> before the page paints,
   and wires the switch in the header ([data-theme-set] buttons). */
(function () {
  var root = document.documentElement, KEY = "site-theme";
  function stored() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function apply(t) {
    if (t === "light" || t === "dark") root.setAttribute("data-theme", t);
    else root.removeAttribute("data-theme");
  }
  apply(stored());
  document.addEventListener("DOMContentLoaded", function () {
    var btns = document.querySelectorAll("[data-theme-set]");
    function mark() {
      var cur = root.getAttribute("data-theme") || "system";
      btns.forEach(function (b) { b.setAttribute("aria-pressed", String(b.getAttribute("data-theme-set") === cur)); });
    }
    btns.forEach(function (b) {
      b.addEventListener("click", function () {
        var t = b.getAttribute("data-theme-set");
        apply(t);
        try { if (t === "system") localStorage.removeItem(KEY); else localStorage.setItem(KEY, t); } catch (e) {}
        mark();
      });
    });
    mark();
  });
})();
