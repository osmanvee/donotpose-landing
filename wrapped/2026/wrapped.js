(function () {
  var prefersReduced =
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  var progress = document.getElementById("wrapped-progress");
  var panels = Array.prototype.slice.call(
    document.querySelectorAll("[data-reveal]")
  );

  function updateProgress() {
    if (!progress) return;
    var doc = document.documentElement;
    var max = doc.scrollHeight - window.innerHeight;
    var value = max > 0 ? (window.scrollY / max) * 100 : 0;
    progress.style.width = Math.min(100, Math.max(0, value)) + "%";
  }

  function animateCount(el) {
    var target = Number(el.getAttribute("data-count") || "0");
    if (!target || prefersReduced) {
      el.textContent = String(target);
      return;
    }

    var start = null;
    var duration = 900;

    function tick(ts) {
      if (start === null) start = ts;
      var t = Math.min(1, (ts - start) / duration);
      var eased = 1 - Math.pow(1 - t, 3);
      el.textContent = String(Math.round(target * eased));
      if (t < 1) requestAnimationFrame(tick);
    }

    requestAnimationFrame(tick);
  }

  if ("IntersectionObserver" in window) {
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          var panel = entry.target;
          panel.classList.add("is-in");

          var counter = panel.querySelector("[data-count]");
          if (counter && !counter.dataset.counted) {
            counter.dataset.counted = "1";
            animateCount(counter);
          }

          observer.unobserve(panel);
        });
      },
      { threshold: 0.28, rootMargin: "0px 0px -8% 0px" }
    );

    panels.forEach(function (panel) {
      if (prefersReduced) {
        panel.classList.add("is-in");
        var counter = panel.querySelector("[data-count]");
        if (counter) animateCount(counter);
        return;
      }
      observer.observe(panel);
    });
  } else {
    panels.forEach(function (panel) {
      panel.classList.add("is-in");
    });
  }

  updateProgress();
  window.addEventListener("scroll", updateProgress, { passive: true });
  window.addEventListener("resize", updateProgress);
})();
