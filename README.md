# pxotitas' homepage

Personal site of Chloe (pxotitas). Material 3 in yellow tones, with Coral Glasses GIFs as the little webcore touch.

## Stack

- Vue 3 + TypeScript (SFCs)
- Vite multi-page build (each page is a real HTML file)
- Plain CSS with Material 3 tokens (`src/styles/colors.css` is generated with `@material/material-color-utilities`, SchemeVibrant, seed `#ffc83d`, light only)
- Google Sans Flex (Fontsource) and Material Symbols Rounded (inlined SVGs)
- Light and dark (blue-gray) themes, toggled from the navigation rail
- A curtain transition (`src/curtain.ts`) between pages and when switching themes
- GitHub Pages deployment through GitHub Actions

## Pages

| URL | Entry | View |
| --- | --- | --- |
| `/` | `index.html` | `src/views/HomePage.vue` |
| `/blog/` | `blog/index.html` | `src/views/BlogPage.vue` |
| `/projects/` | `projects/index.html` | `src/views/ProjectsPage.vue` |
| `/links/` | `links/index.html` | `src/views/LinksPage.vue` |

To add a page: create `<name>/index.html`, `src/entries/<name>.ts`, a view in `src/views/`, then add it to `vite/pages.ts` and `src/data/nav.ts`.

## Blog

Posts are Markdown files in `src/posts/`, with `title`, `date` and `summary` in the front matter. Files starting with `_` are ignored; `src/posts/_example.md` shows the format.

## Discord presence

The contact page shows live Discord presence through [Lanyard](https://github.com/Phineas/lanyard). Set the user ID in `src/data/discord.ts` and join the Lanyard Discord server; the card stays hidden while the ID is empty.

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
