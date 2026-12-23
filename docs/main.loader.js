(function () {
  function show(msg) {
    var pre = document.createElement("pre");
    pre.style.cssText = "color:#900;padding:16px;font:14px/1.5 monospace;white-space:pre-wrap";
    pre.textContent = "Demo failed: " + msg;
    document.body.insertBefore(pre, document.body.firstChild);
  }
  window.addEventListener("error", function (e) {
    show(e.message + " @ " + (e.filename || "") + ":" + (e.lineno || ""));
  }, true);
  var parts = ["main.part1.js", "main.part2.js", "main.part3.js", "main.part4.js"];
  Promise.all(parts.map(function (p) {
    return fetch(p, { cache: "no-cache" }).then(function (r) {
      if (!r.ok) { throw new Error(p + " returned " + r.status); }
      return r.text();
    });
  })).then(function (t) {
    var text = t.map(function (x) { return x.replace(/\r?\n$/, ""); }).join("");
    var s = document.createElement("script");
    s.textContent = text;
    document.body.appendChild(s);
  }).catch(function (e) { show(e.message); });
})();
