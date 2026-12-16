// Tutorial: each note lifts its part of the real screen off the phone,
// bigger and slightly turned. Notes play in turn while the step is on screen;
// hover or tap a note to show it.
(function () {
  var figs = document.querySelectorAll(".tut-fig");
  if (!figs.length) return;
  var still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var W = 600;

  figs.forEach(function (fig) {
    var screen = fig.querySelector(".tut-screen");
    var img = screen.querySelector("img");
    var items = Array.prototype.slice.call(fig.querySelectorAll(".tut-notes li"));
    var pops = items.map(function (li, i) {
      var r = li.dataset.r.split(",").map(Number);
      var p = document.createElement("div");
      p.className = "tut-pop";
      p.setAttribute("aria-hidden", "true");
      var small = (r[2] - r[0]) < 140;
      p.style.setProperty("--k", small ? 1.55 : (r[2] - r[0]) > 400 ? 1.14 : 1.25);
      p.style.setProperty("--r", (i % 2 ? 2.2 : -2.2) + "deg");
      screen.appendChild(p);
      return { el: p, r: r };
    });

    function place() {
      var s = img.clientWidth / W;
      if (!s) return;
      pops.forEach(function (o) {
        var r = o.r, st = o.el.style;
        st.left = r[0] * s + "px"; st.top = r[1] * s + "px";
        st.width = (r[2] - r[0]) * s + "px"; st.height = (r[3] - r[1]) * s + "px";
        st.borderRadius = Math.min(22 * s, (r[3] - r[1]) * s / 2) + "px";
        st.backgroundImage = "url('" + img.currentSrc + "')";
        st.backgroundSize = img.clientWidth + "px auto";
        st.backgroundPosition = -r[0] * s + "px " + -r[1] * s + "px";
      });
    }

    var cur = -1, timer = 0, visible = false, held = false;
    function show(i) {
      cur = i;
      items.forEach(function (li, j) { li.classList.toggle("on", j === i); });
      pops.forEach(function (o, j) { o.el.classList.toggle("on", j === i); });
      fig.classList.toggle("has-pop", i >= 0);
    }
    function tick() {
      clearTimeout(timer);
      if (!visible || held || still) return;
      timer = setTimeout(function () { show((cur + 1) % items.length); tick(); }, 2600);
    }
    items.forEach(function (li, i) {
      li.addEventListener("mouseenter", function () { held = true; show(i); clearTimeout(timer); });
      li.addEventListener("mouseleave", function () { held = false; tick(); });
      li.addEventListener("click", function () { show(i); tick(); });
    });

    if (img.complete) place(); else img.addEventListener("load", place);
    window.addEventListener("resize", place);
    show(0);

    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (es) {
        es.forEach(function (e) { visible = e.isIntersecting; if (visible) tick(); else clearTimeout(timer); });
      }, { threshold: .45 }).observe(screen);
    }
  });
})();
