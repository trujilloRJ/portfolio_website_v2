# Javier Trujillo Portfolio Website

A portfolio website that shows a collection of Javier's projects as well as information about his skills and background experience.

## Stack

React 18 with Create React App (`react-scripts`) and Tailwind CSS 3. Node 22 LTS.

## Run it

```bash
npm ci
npm start        # dev server on http://localhost:3000
npm test         # unit tests (Jest and React Testing Library)
npm run build    # production build in build/, prerendered
```

`npm run build` runs `scripts/prerender.js` after the React build. It renders the page into `build/index.html`,
so crawlers and link previews that do not run JavaScript get the full text. `src/index.js` then hydrates that HTML.

## Where things are

- `src/content.js`: the content: hero text, links, projects, experience, publications and the contact email.
  Change content here, not in the components.
- `tailwind.config.js`: design tokens (colors `cream`, `ink`, `accent` and the soft accents `sky`, `sage`, `apricot`; fonts `serif`, `sans`, `mono`; shadows).
  Components use these tokens, not hex values.
- `src/components/`: page sections. `Entry.js` is the row layout that Experience and Publications share,
  and `IconLink.js` is the link pill for every external link.
- `src/components/pixel/`: pixel art. `PixelSprite` draws a sprite from a character grid (`sprites.js`).
- `public/index.html`: search and link-preview metadata: description, canonical URL, Open Graph tags and
  the structured data (JSON-LD) about Javier. `public/sitemap.xml` and `public/robots.txt` point crawlers to the site.
- `public/og-image.png`: the 1200x630 link-preview card. `logo192.png`, `logo512.png` and `apple-touch-icon.png` are the app icons.
