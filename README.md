# Portfolio

A static site with no dependencies. `node build.mjs` writes it to `dist/`, which any static host can serve.

- `src/throw.mjs`, `src/chatbooks.mjs`: case study copy (`src/parts.mjs` holds their shared pieces)
- `build.mjs`: Work, Play and gallery pages, navigation
- `src/style.css`: type sizes, colours and layout (variables at the top)
- `stand-ins/`: low-resolution images cropped from Figma previews. To replace one, put the real export in `images/` under the same name and rebuild.
- `images/`: the real images. For an animation, also add a still frame named `NAME-still`; people who turn off motion see that instead.
- Before and after: an image named `NAME-before` fades with `NAME`. The timing is at the bottom of `src/parts.mjs`.
