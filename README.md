# Portfolio

A static site with no dependencies. `node build.mjs` writes it to `dist/`, which any static host can serve.

- `src/throw.mjs`, `src/chatbooks.mjs`: case study copy (`src/parts.mjs` holds their shared pieces)
- `src/about.mjs`: About page copy. The resume it links to is `files/sydney-robertson-resume.pdf`.
- `build.mjs`: Work, Play and gallery pages, navigation
- `src/style.css`: type sizes, colours and layout (variables at the top)
- `images/`: the real images. For an animation, also add a still frame named `NAME-still`; people who turn off motion see that instead.
- `images/large/`: optional sharper copies (same name, up to 1600px) that load when someone taps an image to enlarge it.
- Before and after: an image named `NAME-before` fades with `NAME`. The timing is at the bottom of `src/parts.mjs`.

Every push to `main` goes live through `.github/workflows/deploy.yml` (GitHub Pages).
