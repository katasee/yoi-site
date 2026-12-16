// Tutorial: numbered pins on the real screens; on wide screens the notes sit
// beside the phone and an arrow runs from each note to its pin.
(function () {
  var figs = document.querySelectorAll(".tut-fig");
  if (!figs.length) return;
  var wide = matchMedia("(min-width: 980px)");
  var NS = "http://www.w3.org/2000/svg";

  figs.forEach(function (fig) {
    var phone = fig.querySelector(".tut-phone");
    var items = fig.querySelectorAll(".tut-notes li");
    items.forEach(function (li, i) {
      var pin = document.createElement("i");
      pin.className = "tut-pin";
      pin.textContent = i + 1;
      pin.setAttribute("aria-hidden", "true");
      pin.style.left = li.dataset.x + "%";
      pin.style.top = li.dataset.y + "%";
      pin.style.setProperty("--d", i * 180 + "ms");
      li.style.setProperty("--d", 250 + i * 140 + "ms");
      li.dataset.text = li.textContent;
      phone.appendChild(pin);
    });
    var svg = document.createElementNS(NS, "svg");
    svg.setAttribute("class", "tut-lines");
    svg.setAttribute("aria-hidden", "true");
    fig.appendChild(svg);
  });

  function layout(fig) {
    var svg = fig.querySelector(".tut-lines");
    var items = Array.prototype.slice.call(fig.querySelectorAll(".tut-notes li"));
    svg.textContent = "";
    if (!wide.matches) {
      fig.classList.remove("laid");
      items.forEach(function (li) { li.className = ""; li.textContent = li.dataset.text; li.style.top = li.style.left = ""; });
      return;
    }
    fig.classList.add("laid");
    var img = fig.querySelector(".tut-phone img");
    var fr = fig.getBoundingClientRect(), ir = img.getBoundingClientRect();
    var W = fr.width, px = ir.left - fr.left, py = ir.top - fr.top, pw = ir.width, ph = ir.height;
    var gap = 34, colW = Math.min(250, px - gap);
    fig.style.setProperty("--w", colW + "px");
    var sides = { l: [], r: [] };
    items.forEach(function (li, i) {
      var x = parseFloat(li.dataset.x), y = parseFloat(li.dataset.y);
      var side = x < 50 ? "l" : "r";
      li.className = side;
      li.innerHTML = "";
      var b = document.createElement("b"); b.textContent = i + 1;
      var t = document.createTextNode(li.dataset.text);
      if (side === "l") { li.appendChild(t); li.appendChild(b); } else { li.appendChild(b); li.appendChild(t); }
      sides[side].push({ li: li, i: i, x: px + pw * x / 100, y: py + ph * y / 100 });
    });
    ["l", "r"].forEach(function (s) {
      var list = sides[s].sort(function (a, b) { return a.y - b.y; });
      var lastBottom = -1e9;
      list.forEach(function (n) {
        n.li.style.left = (s === "l" ? px - gap - colW : px + pw + gap) + "px";
        var h = n.li.offsetHeight;
        var cy = Math.max(n.y, lastBottom + 14 + h / 2);
        lastBottom = cy + h / 2;
        n.cy = cy; n.li.style.top = cy + "px";
      });
      // pull a column back up if it ran past the phone
      var over = lastBottom - (py + ph);
      if (over > 0) list.forEach(function (n) { n.cy -= over; n.li.style.top = n.cy + "px"; });
      list.forEach(function (n) {
        var sx = s === "l" ? px - gap + 10 : px + pw + gap - 10;
        var ex = n.x + (s === "l" ? -8 : 8);
        var mx = s === "l" ? px - 6 : px + pw + 6;
        var d = "M" + sx + " " + n.cy + " L" + mx + " " + n.cy + " L" + ex + " " + n.y;
        var path = document.createElementNS(NS, "path");
        path.setAttribute("d", d);
        svg.appendChild(path);
        var len = path.getTotalLength();
        path.style.setProperty("--len", len);
        path.style.setProperty("--d", 250 + n.i * 140 + "ms");
        var dot = document.createElementNS(NS, "circle");
        dot.setAttribute("cx", sx); dot.setAttribute("cy", n.cy); dot.setAttribute("r", 3);
        dot.style.setProperty("--d", 250 + n.i * 140 + "ms");
        svg.appendChild(dot);
      });
    });
  }

  function all() { figs.forEach(layout); }
  var raf = 0;
  function later() { cancelAnimationFrame(raf); raf = requestAnimationFrame(all); }
  window.addEventListener("resize", later);
  if (wide.addEventListener) wide.addEventListener("change", later);
  figs.forEach(function (fig) {
    var img = fig.querySelector("img");
    if (!img.complete) img.addEventListener("load", function () { layout(fig); });
  });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(all);
  all();

  if (!("IntersectionObserver" in window) || matchMedia("(prefers-reduced-motion: reduce)").matches) {
    figs.forEach(function (f) { f.classList.add("in"); });
    return;
  }
  var io = new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
  }, { rootMargin: "0px 0px -20% 0px" });
  figs.forEach(function (f) { io.observe(f); });
})();
