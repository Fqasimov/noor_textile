/**
 * The product photographs that ship with the website.
 *
 * `npm run sync` copies shared/products into public/images/products, so they
 * are served as plain files. The panel cannot manage these (they live in the
 * repository, not on the server), but it has to be able to *show* them, or a
 * product photographed the bundled way looks like it has no photograph.
 */
export const bundledPhoto = name =>
  name ? `${import.meta.env.BASE_URL}images/products/${name}` : null
