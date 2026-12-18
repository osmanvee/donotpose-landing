/**
 * DoNotPose — Behind The Shot catalog
 * Online audio interviews where photographers narrate over their iconic photos.
 * Add a new object to publish. Remove one to take it down.
 * Order here = order on the page (newest / featured first).
 *
 * Fields:
 *   number   — shown as "1. Stefano Bosso"
 *   name     — photographer name
 *   date     — shown above the title (optional)
 *   location — line under the title
 *   format   — series label (defaults to "Audio interview")
 *   slug     — folder name under behind/
 *   image    — path from site root, usually assets/thumbnails/... (optional)
 *   latest   — optional; shows "Latest" on the thumbnail
 */
window.DONOTPOSE_SHOTS = [
  {
    slug: "jason-hu",
    number: "2",
    name: "Jason Hu",
    date: "December 15 2026",
    location: "New York",
    format: "Street photographer",
    image: "assets/thumbnails/jason-thumbnail.png",
    alt: "Jason Hu",
    latest: true,
  },
  {
    slug: "stefano-bosso",
    number: "1",
    name: "Stefano Bosso",
    date: "September 8 2026",
    location: "Italy",
    format: "Street photographer",
    image: "assets/thumbnails/Stefano-Thumbnail.png",
    alt: "Stefano Bosso",
  },
];
