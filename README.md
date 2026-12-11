# pxotitas' homepage

Personal site of Chloe (pxotitas). Material 3 in yellow tones, with Coral Glasses GIFs as the little webcore touch.

## Stack

- Vue 3 + TypeScript (SFCs)
- Vite multi-page build (each page is a real HTML file)
- Plain CSS with Material 3 tokens (`src/styles/colors.css` is generated with `@material/material-color-utilities`, SchemeVibrant, seed `#ffc83d`, light and dark)
- Google Sans Flex (Fontsource) and Material Symbols Rounded (inlined SVGs)
- Cross-document view transitions between pages
- GitHub Pages deployment through GitHub Actions

## Pages

| URL | Entry | View |
| --- | --- | --- |
| `/` | `index.html` | `src/views/HomePage.vue` |
| `/about/` | `about/index.html` | `src/views/AboutPage.vue` |
| `/projects/` | `projects/index.html` | `src/views/ProjectsPage.vue` |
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
- `src/components/` shell, navigation rail, buttons, icons and page sections
- `src/data/` all text and lists (nav, icons, profile, tools, links, projects)
- `src/composables/` live Modrinth/GitHub data, copy to clipboard
- `src/styles/` color roles, type/shape/motion tokens and global styles
- `vite/` shared `<head>` tags and page list
- `public/assets/` avatar, project preview, brand logos, Coral GIFs

## License

The source code is available under the [pxdritz attribution license](LICENSE). Reuse requires credit to **pxdritz1** and a link to [this repository](https://github.com/pxotitas/pxotitas.github.io). Artwork, media, third-party dependencies, and external services may have separate terms.
