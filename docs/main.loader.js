(function () {
  var parts = ["main.part1.js", "main.part2.js", "main.part3.js", "main.part4.js"];
  Promise.all(parts.map(function (p) {
    return fetch(p, { cache: "no-cache" }).then(function (r) {
      if (!r.ok) { throw new Error(p + " returned " + r.status); }
      return r.text();
    });
  })).then(function (t) {
    var text = t.map(function (x) { return x.replace(/\r?\n$/, ""); }).join("");
    var blob = new Blob([text], { type: "text/javascript" });
    var s = document.createElement("script");
    s.src = URL.createObjectURL(blob);
    document.body.appendChild(s);
  }).catch(function (e) {
    var pre = document.createElement("pre");
    pre.style.cssText = "color:#900;padding:16px;font:14px/1.5 monospace";
    pre.textContent = "Demo bundle failed to load: " + e.message;
    document.body.insertBefore(pre, document.body.firstChild);
  });
})();
