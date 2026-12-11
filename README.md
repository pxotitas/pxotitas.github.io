# pxotitas' homepage

Personal homepage of Chloe (pxotitas), webcore edition: yellow, fish, 88x31 buttons and Coral Glasses.

## Stack

- Vue 3 + TypeScript (SFCs)
- Vite multi-page build (each page is a real HTML file)
- Plain CSS, no framework
- GitHub Pages deployment through GitHub Actions

## Pages

| URL | Entry | View |
| --- | --- | --- |
| `/` | `index.html` | `src/views/HomePage.vue` |
| `/about/` | `about/index.html` | `src/views/AboutPage.vue` |
| `/projects/` | `projects/index.html` | `src/views/ProjectsPage.vue` |
| `/aquarium/` | `aquarium/index.html` | `src/views/AquariumPage.vue` |
| `/links/` | `links/index.html` | `src/views/LinksPage.vue` |

To add a page: create `<name>/index.html`, `src/entries/<name>.ts`, a view in `src/views/`, then add it to `vite/pages.ts` and `src/data/nav.ts`.

## Development

```bash
npm ci
npm run dev
npm run build
```

## Source layout

- `src/views/` one component per page
- `src/components/` layout pieces (header, sidebar, footer, windows, fish tank...)
- `src/data/` all text and lists (nav, fish, tools, links, badges, updates)
- `src/composables/` live Modrinth/GitHub data, visit counter, copy to clipboard
- `src/styles/` tokens and global styles
- `vite/` shared `<head>` tags and page list
- `public/assets/` pixel art (fish, deco, badges), icons, Coral GIFs

## License

The source code is available under the [pxdritz attribution license](LICENSE). Reuse requires credit to **pxdritz1** and a link to [this repository](https://github.com/pxotitas/pxotitas.github.io). Artwork, media, third-party dependencies, and external services may have separate terms.
