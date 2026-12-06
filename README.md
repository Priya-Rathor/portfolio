# priya's portfolio

The source for my personal site: who I am, what I've built and how to reach me.

Live at https://portfolio-six-beige-xwwo4l4kee.vercel.app/

## Changing the content

Nearly all of the text lives in `src/data.js`: projects, jobs, tools, posts and links. Edit that file and the page updates. The sections themselves are in `src/sections/`, and `/archive` lists every project.

## Running it

```bash
npm install
npm run dev      # local dev server
npm run build    # production build in dist/
```

Built with React, Vite and Tailwind. The font is Inter from Google Fonts, the layout is loosely inspired by Brittany Chiang's site, and it deploys to Vercel on every push to `main`.
