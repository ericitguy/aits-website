export interface GalleryImage {
  /** Path under /public. */
  src: string;
  /** Meaningful alt text. Required — this is an accessibility obligation. */
  alt: string;
  /** Short caption shown under the image. */
  caption: string;
  /** Optional context line, e.g. organisation and date. */
  context?: string;
}

/**
 * Gallery images.
 *
 * TO ADD IMAGES:
 *  1. Drop the files into `public/gallery/`.
 *  2. Add an entry below with the filename, real alt text, and a caption.
 *
 * Two rules, both from spec section 1:
 *  - Captions must describe what the photograph actually shows. Do not
 *    caption a generic photograph as a specific engagement.
 *  - Where a session was delivered through a partner, say so in `context`,
 *    exactly as the engagement records do.
 *
 * The gallery page and the homepage strip both read from this list and
 * render nothing if it is empty, so the site stays coherent until the
 * real photographs arrive.
 */
export const gallery: GalleryImage[] = [];

/** The homepage strip shows the first six. */
export const homepageGallery: GalleryImage[] = gallery.slice(0, 6);
