(function () {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return;
  var items = document.querySelectorAll(".section-head, .grid > .card, .privacy-box, .checks li, .final .wrap > *");
  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("in");
      observer.unobserve(entry.target);
    });
  }, { rootMargin: "0px 0px -12% 0px" });
  items.forEach(function (item) {
    var siblings = Array.prototype.indexOf.call(item.parentNode.children, item);
    item.style.setProperty("--delay", Math.min(siblings, 5) * 90 + "ms");
    item.classList.add("reveal");
    observer.observe(item);
  });
})();


// "How it works" timeline: the line fills and dots light up as you scroll
(function () {
  var tl = document.querySelector(".tl");
  if (!tl) return;
  var fill = tl.querySelector(".tl-fill"), line = tl.querySelector(".tl-line");
  var steps = Array.prototype.slice.call(tl.querySelectorAll(".tl-step"));
  tl.classList.add("js");
  var ticking = false;
  function update() {
    ticking = false;
    var vh = window.innerHeight, mark = vh * 0.55;
    var lr = line.getBoundingClientRect();
    fill.parentNode && tl.style.setProperty("--tl-p", Math.max(0, Math.min(lr.height, mark - lr.top)) + "px");
    steps.forEach(function (s) {
      var dot = s.querySelector(".tl-dot").getBoundingClientRect();
      s.classList.toggle("on", dot.top < mark);
      if (s.getBoundingClientRect().top < vh * 0.85) s.classList.add("seen");
    });
  }
  function onScroll() { if (!ticking) { ticking = true; requestAnimationFrame(update); } }
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll);
  update();
})();
