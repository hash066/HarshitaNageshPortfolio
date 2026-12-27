# Harshita Nagesh — portfolio

A hand-built single page: plain HTML, CSS and one small JS file, no framework.
Vite only bundles and minifies it.

- Sections: 1FALL (One for All), Recognition, Leadership, Selected work, Experience, Events, Contact.
- Images are WebP with fixed sizes and load lazily; animations use only transform and opacity.
- Respects `prefers-reduced-motion`.

## Run it

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # outputs dist/
```

## Edit content

All text lives in `index.html`. Styles are in `src/styles.css`, behaviour in `src/main.js`,
photos in `public/img/`.
