# pxotitas' homepage

personal site of chloe (pxotitas). material 3 in yellow tones

## stack

- vue 3 + typescript (sfcs)
- vite multi-page build (each page is a real html file)
- plain css with material 3 tokens (`src/styles/colors.css` is generated with `@material/material-color-utilities`, schemevibrant, seed `#ffc83d`, light only)
- google sans flex (fontsource) and material symbols rounded (inlined svgs)
- light and dark (blue-gray) themes, toggled from the navigation rail
- a curtain transition (`src/curtain.ts`) between pages and when switching themes
- github pages deployment through github actions

## pages

| url | entry | view |
| --- | --- | --- |
| `/` | `index.html` | `src/views/homepage.vue` |
| `/blog/` | `blog/index.html` | `src/views/blogpage.vue` |
| `/projects/` | `projects/index.html` | `src/views/projectspage.vue` |
| `/links/` | `links/index.html` | `src/views/linkspage.vue` |

to add a page: create `<name>/index.html`, `src/entries/<name>.ts`, a view in `src/views/`, then add it to `vite/pages.ts` and `src/data/nav.ts`.

## blog

posts are markdown files in `src/posts/`, with `title`, `date` and `summary` in the front matter. files starting with `_` are ignored; `src/posts/_example.md` shows the format.

## discord presence

the contact page shows live discord presence through [lanyard](https://github.com/phineas/lanyard). set the user id in `src/data/discord.ts` and join the lanyard discord server; the card stays hidden while the id is empty.

## development

```bash
npm ci
npm run dev
npm run build
```

## source layout

- `src/views/` one component per page
- `src/components/` shell, navigation rail, buttons, icons and page sections
- `src/data/` all text and lists (nav, icons, profile, tools, links, projects)
- `src/composables/` live modrinth/github data, copy to clipboard
- `src/styles/` color roles, type/shape/motion tokens and global styles
- `vite/` shared `<head>` tags and page list
- `public/assets/` avatar, project preview, brand logos, coral gifs

## license

the source code is available under the [pxdritz attribution license](license). reuse requires credit to **pxdritz1** and a link to [this repository](https://github.com/pxotitas/pxotitas.github.io). artwork, media, third-party dependencies, and external services may have separate terms.
