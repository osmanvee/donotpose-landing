(function () {
  var list = document.getElementById("notes-list") || document.getElementById("blog-list");
  var posts = window.DONOTPOSE_POSTS || [];

  if (!list) return;

  list.innerHTML = posts
    .map(function (post) {
      var href = "blog/" + post.slug + "/index.html";

      return (
        '<article class="notes-entry">' +
        '<a class="notes-entry__link" href="' +
        href +
        '">' +
        '<span class="notes-entry__date">' +
        post.date +
        "</span>" +
        '<span class="notes-entry__title">' +
        post.title +
        "</span>" +
        '<span class="notes-entry__excerpt">' +
        post.excerpt +
        "</span>" +
        "</a>" +
        "</article>"
      );
    })
    .join("");
})();
