(function () {
  var galleries = window.DONOTPOSE_GALLERIES || {};

  function buildSlideshow(root, artist, files) {
    var slides = files
      .map(function (file, index) {
        return (
          '<li class="slideshow__slide' +
          (index === 0 ? " is-active" : "") +
          '">' +
          '<img src="./work/' +
          file +
          '" alt="' +
          artist +
          " — work " +
          (index + 1) +
          '" loading="' +
          (index === 0 ? "eager" : "lazy") +
          '" decoding="async" />' +
          "</li>"
        );
      })
      .join("");

    var dots = files
      .map(function (_, index) {
        return (
          '<button type="button" class="slideshow__dot' +
          (index === 0 ? " is-active" : "") +
          '" aria-label="Go to image ' +
          (index + 1) +
          '" data-index="' +
          index +
          '"></button>'
        );
      })
      .join("");

    root.innerHTML =
      '<p class="slideshow__label">Selected work</p>' +
      '<div class="slideshow__frame">' +
      '<ul class="slideshow__track" role="list">' +
      slides +
      "</ul>" +
      '<button type="button" class="slideshow__nav slideshow__nav--prev" aria-label="Previous image">←</button>' +
      '<button type="button" class="slideshow__nav slideshow__nav--next" aria-label="Next image">→</button>' +
      "</div>" +
      '<div class="slideshow__meta">' +
      '<div class="slideshow__dots" role="tablist" aria-label="Slideshow pagination">' +
      dots +
      "</div>" +
      '<p class="slideshow__count" aria-live="polite">' +
      '<span data-current>1</span> / <span data-total>' +
      files.length +
      "</span>" +
      "</p>" +
      "</div>";
  }

  function initSlideshow(root) {
    var artist = root.getAttribute("data-gallery");
    var files = galleries[artist];
    if (!artist || !files || !files.length) return;

    buildSlideshow(root, artist, files);

    var slides = Array.prototype.slice.call(
      root.querySelectorAll(".slideshow__slide")
    );
    var dots = Array.prototype.slice.call(
      root.querySelectorAll(".slideshow__dot")
    );
    var currentEl = root.querySelector("[data-current]");
    var prevBtn = root.querySelector(".slideshow__nav--prev");
    var nextBtn = root.querySelector(".slideshow__nav--next");
    var frame = root.querySelector(".slideshow__frame");
    var index = 0;
    var startX = 0;
    var deltaX = 0;
    var swiping = false;

    function goTo(next) {
      index = (next + slides.length) % slides.length;
      slides.forEach(function (slide, i) {
        slide.classList.toggle("is-active", i === index);
      });
      dots.forEach(function (dot, i) {
        dot.classList.toggle("is-active", i === index);
      });
      if (currentEl) currentEl.textContent = String(index + 1);
    }

    if (prevBtn) {
      prevBtn.addEventListener("click", function () {
        goTo(index - 1);
      });
    }
    if (nextBtn) {
      nextBtn.addEventListener("click", function () {
        goTo(index + 1);
      });
    }

    dots.forEach(function (dot) {
      dot.addEventListener("click", function () {
        goTo(Number(dot.getAttribute("data-index")) || 0);
      });
    });

    root.addEventListener("keydown", function (event) {
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        goTo(index - 1);
      }
      if (event.key === "ArrowRight") {
        event.preventDefault();
        goTo(index + 1);
      }
    });

    if (!frame) return;

    frame.addEventListener(
      "touchstart",
      function (event) {
        if (!event.touches || !event.touches.length) return;
        swiping = true;
        startX = event.touches[0].clientX;
        deltaX = 0;
      },
      { passive: true }
    );

    frame.addEventListener(
      "touchmove",
      function (event) {
        if (!swiping || !event.touches || !event.touches.length) return;
        deltaX = event.touches[0].clientX - startX;
      },
      { passive: true }
    );

    frame.addEventListener("touchend", function () {
      if (!swiping) return;
      swiping = false;
      if (Math.abs(deltaX) < 40) return;
      if (deltaX > 0) goTo(index - 1);
      else goTo(index + 1);
    });
  }

  document.querySelectorAll(".slideshow[data-gallery]").forEach(initSlideshow);
})();
