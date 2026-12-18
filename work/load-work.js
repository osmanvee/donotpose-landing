(function () {
  var grid = document.getElementById("story-grid");
  var pieces = window.DONOTPOSE_PIECES || [];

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

  grid.innerHTML = pieces
    .map(function (piece) {
      var href = "work/" + piece.slug + "/index.html";
      var title = piece.number + ". " + piece.name;
      var media = piece.image
        ? '<img src="' +
          piece.image +
          '" alt="' +
          (piece.alt || piece.name) +
          '" loading="lazy" decoding="async" />'
        : '<span class="story__placeholder" aria-hidden="true">' +
          initials(piece.name) +
          "</span>";

      return (
        '<article class="story">' +
        '<a class="story__link" href="' +
        href +
        '" aria-label="' +
        title +
        '">' +
        '<span class="story__image">' +
        (piece.latest ? '<span class="story__latest">Latest</span>' : "") +
        media +
        "</span>" +
        '<span class="story__meta">' +
        (piece.date
          ? '<span class="story__date">' + piece.date + "</span>"
          : "") +
        '<span class="story__title">' +
        title +
        "</span>" +
        '<span class="story__profession">' +
        piece.profession +
        "</span>" +
        "</span>" +
        "</a>" +
        "</article>"
      );
    })
    .join("");
})();
