(function () {
  function update(rail) {
    var grid = rail.querySelector(".story-grid");
    if (!grid) return;

    var overflow = grid.scrollWidth > grid.clientWidth + 8;
    var atEnd = grid.scrollLeft + grid.clientWidth >= grid.scrollWidth - 8;

    rail.classList.toggle("is-overflow", overflow);
    rail.classList.toggle("is-end", !overflow || atEnd);
  }

  function setup(rail) {
    var grid = rail.querySelector(".story-grid");
    if (!grid) return;

    update(rail);
    grid.addEventListener("scroll", function () {
      update(rail);
    }, { passive: true });
    window.addEventListener("resize", function () {
      update(rail);
    });
  }

  window.requestAnimationFrame(function () {
    document.querySelectorAll(".story-rail").forEach(setup);
  });
})();