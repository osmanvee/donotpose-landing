(function () {
  var grid = document.getElementById("behind-grid");
  var shots = window.DONOTPOSE_SHOTS || [];

  if (!grid) return;

  function initials(name) {
    return String(name || "")
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map(function (part) {
        return part.charAt(0).toUpperCase();
      })
      .join("");
  }

  grid.innerHTML = shots
    .map(function (shot) {
      var href = "behind/" + shot.slug + "/index.html";
      var title = shot.number + ". " + shot.name;
      var media = shot.image
        ? '<img src="' +
          shot.image +
          '" alt="' +
          (shot.alt || shot.name) +
          '" loading="lazy" decoding="async" />'
        : '<span class="story__placeholder" aria-hidden="true">' +
          initials(shot.name) +
          "</span>";

      return (
        '<article class="story">' +
        '<a class="story__link" href="' +
        href +
        '" aria-label="' +
        title +
        '">' +
        '<span class="story__image">' +
        (shot.latest ? '<span class="story__latest">Latest</span>' : "") +
        media +
        "</span>" +
        '<span class="story__meta">' +
        (shot.date
          ? '<span class="story__date">' + shot.date + "</span>"
          : "") +
        '<span class="story__title">' +
        title +
        "</span>" +
        '<span class="story__profession">' +
        (shot.format || "Audio interview") +
        (shot.location ? " · " + shot.location : "") +
        "</span>" +
        "</span>" +
        "</a>" +
        "</article>"
      );
    })
    .join("");
})();
