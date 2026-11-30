/*
  Reusable step checklist with progress, remembered per browser.

  Usage:
    <div class="checklist" data-list="list-id"></div>
    <script type="application/json" id="list-id">
      [{ "title": "Section", "items": [ { "id": "unique", "text": "Do this (HTML ok)", "note": "optional detail (HTML ok)" } ] }]
    </script>
    <script src="../assets/checklist.js" defer></script>

  Ticks are kept in localStorage when available (wrapped in try/catch), keyed by
  the page's file name so they survive republishing; ticks saved under older
  path-based keys are merged in once. The page still works without storage.
*/
(function () {
  "use strict";
  function load(key) { try { return JSON.parse(localStorage.getItem(key) || "{}"); } catch (e) { return {}; } }
  // Stable key: the page's file name, not its full path. The full path can
  // change when the course is republished, which used to orphan saved ticks.
  function pageName() { return (location.pathname.split("/").pop() || "index.html"); }
  // Recover ticks saved under older, path-based keys for the same list.
  function migrate(key, listId) {
    var merged = load(key), found = false;
    try {
      for (var i = 0; i < localStorage.length; i++) {
        var k = localStorage.key(i);
        if (k && k !== key && k.indexOf("checklist:") === 0 && k.slice(-(listId.length + 1)) === ":" + listId &&
            k.indexOf(pageName()) !== -1) {
          var old = load(k);
          Object.keys(old).forEach(function (id) { if (old[id]) { merged[id] = true; found = true; } });
        }
      }
    } catch (e) { /* storage unavailable */ }
    if (found) save(key, merged);
    return merged;
  }
  function save(key, v) { try { localStorage.setItem(key, JSON.stringify(v)); } catch (e) { /* ignore */ } }

  function build(root) {
    var id = root.getAttribute("data-list");
    var data = JSON.parse(document.getElementById(id).textContent);
    var key = "checklist:v2:" + pageName() + ":" + id;
    var done = migrate(key, id);
    var total = 0;
    data.forEach(function (sec) { total += sec.items.length; });

    var bar = document.createElement("p");
    bar.className = "cl-progress";
    root.appendChild(bar);

    function update() {
      var n = Object.keys(done).filter(function (k) { return done[k]; }).length;
      bar.innerHTML = '<span class="cl-bar"><span style="width:' + Math.round(100 * n / total) + '%"></span></span>' +
        n + " of " + total + " done";
    }

    data.forEach(function (sec) {
      var h = document.createElement("h3");
      h.className = "cl-title";
      h.textContent = sec.title;
      root.appendChild(h);
      var ul = document.createElement("ul");
      ul.className = "cl-list";
      sec.items.forEach(function (it) {
        var li = document.createElement("li");
        var cb = document.createElement("input");
        cb.type = "checkbox";
        cb.id = "cl-" + id + "-" + it.id;
        cb.checked = !!done[it.id];
        var lab = document.createElement("label");
        lab.setAttribute("for", cb.id);
        lab.innerHTML = '<span class="cl-text">' + it.text + "</span>" + (it.note ? '<span class="cl-note">' + it.note + "</span>" : "");
        cb.addEventListener("change", function () {
          if (cb.checked) done[it.id] = true; else delete done[it.id];
          li.classList.toggle("is-done", cb.checked);
          save(key, done); update();
        });
        li.classList.toggle("is-done", cb.checked);
        li.appendChild(cb); li.appendChild(lab);
        ul.appendChild(li);
      });
      root.appendChild(ul);
    });
    update();
  }

  document.addEventListener("DOMContentLoaded", function () {
    Array.prototype.forEach.call(document.querySelectorAll(".checklist[data-list]"), build);
  });
})();
