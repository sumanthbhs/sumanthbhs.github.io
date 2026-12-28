// Search box on /teaching/: hides courses, handouts and resources that don't match.
(function () {
  var input = document.getElementById("tc-search");
  if (!input) return;
  var items = Array.prototype.slice.call(document.querySelectorAll("#tc-root .tc-item"));
  var groups = Array.prototype.slice.call(document.querySelectorAll("#tc-root .tc-mat-card, #tc-root .tc-section"));
  var none = document.getElementById("tc-nomatch");
  function norm(s) { return (s || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, ""); }
  items.forEach(function (el) { el._tcText = norm(el.getAttribute("data-search") + " " + el.textContent); });
  function apply() {
    var words = norm(input.value).split(/\s+/).filter(Boolean);
    var shown = 0;
    items.forEach(function (el) {
      var ok = words.every(function (w) { return el._tcText.indexOf(w) !== -1; });
      el.hidden = !ok;
      if (ok) shown++;
    });
    // Hide a handout card or a section when none of its items is left.
    groups.forEach(function (g) {
      var own = g.querySelectorAll(".tc-item");
      if (!own.length) return;
      var any = Array.prototype.some.call(own, function (el) { return !el.hidden; });
      g.hidden = words.length > 0 && !any;
    });
    none.hidden = !(words.length && shown === 0);
  }
  input.addEventListener("input", apply);
  if (location.hash.indexOf("#q=") === 0) { input.value = decodeURIComponent(location.hash.slice(3)); apply(); }
})();

// Course pages: mark the current week in the week-by-week table.
(function () {
  var now = Date.now() / 1000;
  var rows = document.querySelectorAll("tr[data-wk-from]");
  Array.prototype.forEach.call(rows, function (r) {
    var a = +r.getAttribute("data-wk-from"), b = +r.getAttribute("data-wk-to");
    if (now >= a && now < b) r.classList.add("tc-week-now");
  });
})();
