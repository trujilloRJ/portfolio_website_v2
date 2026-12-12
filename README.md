# Javier Trujillo Portfolio Website

A portfolio website that shows a collection of Javier's projects as well as information about his skills and background experience.

## Stack

React 18 with Create React App (`react-scripts`) and Tailwind CSS 3. Node 22 LTS.

## Run it

```bash
npm ci
npm start        # dev server on http://localhost:3000
npm test         # unit tests (Jest and React Testing Library)
npm run build    # production build in build/
```

## Where things are

- `src/content.js`: the content: hero text, links, projects, experience, publications and the contact email.
  Change content here, not in the components.
- `tailwind.config.js`: design tokens (colors `cream`, `ink`, `accent` and the soft accents `sky`, `sage`, `apricot`; fonts `serif`, `sans`, `mono`; shadows).
  Components use these tokens, not hex values.
- `src/components/`: page sections. `Entry.js` is the row layout that Experience and Publications share,
  and `IconLink.js` is the link pill for every external link.
- `src/components/pixel/`: pixel art. `PixelSprite` draws a sprite from a character grid (`sprites.js`),
  and `PixelAvatar` shows a photo as pixel art.
