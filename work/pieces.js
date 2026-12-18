/**
 * DoNotPose work catalog
 * Add a new object to this array to publish a piece.
 * Remove an object to take it off the homepage.
 * Order here = order on the page (newest / featured first).
 *
 * Fields:
 *   number     — shown as "1. Xavier"
 *   name       — artist / subject name
 *   date       — shown above the title (optional)
 *   profession — line under the title
 *   slug       — folder name under work/
 *   image      — path from site root, usually assets/thumbnails/... (optional)
 *   latest     — optional; shows "Latest" on the thumbnail
 */
window.DONOTPOSE_PIECES = [
  {
    slug: "trystan",
    number: "7",
    name: "Trystan",
    date: "December 12 2026",
    profession: "Mural Artist · Vancouver",
    image: "assets/thumbnails/Trystan-thumbnail.png",
    alt: "Trystan",
    latest: true,
  },
  {
    slug: "jahan",
    number: "6",
    name: "Jahan",
    date: "November 30 2026",
    profession: "Street Photographer · Toronto",
    image: "assets/thumbnails/jahan-thumbnail.png",
    alt: "Jahan",
  },
  {
    slug: "alisa",
    number: "5",
    name: "Alisa",
    date: "November 27 2026",
    profession: "Painter",
    image: "assets/thumbnails/alisa-thumbnail-opt.jpg",
    alt: "Alisa",
  },
  {
    slug: "brett",
    number: "4",
    name: "Brett",
    date: "October 15 2026",
    profession: "Furniture Designer",
    image: "assets/thumbnails/brett-thumbnail-opt.png",
    alt: "Brett Paulin",
  },
  {
    slug: "victor",
    number: "3",
    name: "Victor",
    date: "August 29 2026",
    profession: "Film-only photographer",
    image: "assets/thumbnails/victor-mora-thumbnail-opt.jpg",
    alt: "Victor",
  },
  {
    slug: "bernie",
    number: "2",
    name: "Bernie",
    date: "August 18 2026",
    profession: "Gardener, landscape artist, musician, filmmaker",
    image: "assets/thumbnails/bernie-thumb-opt.jpg",
    alt: "Bernie",
  },
  {
    slug: "xavier",
    number: "1",
    name: "Xavier",
    date: "August 6 2026",
    profession: "Motion Photographer",
    image: "assets/thumbnails/xavier-thumbnail-opt.jpg",
    alt: "Xavier",
  },
];
