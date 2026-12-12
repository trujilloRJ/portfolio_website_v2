# Redesign: minimal + pixel art

Context: restyle the portfolio with a minimal layout and pixel-art accents, inspired by
[pre-stealth.com](https://pre-stealth.com/). The content (projects, experience, publications, contact)
does not change in this branch. Branch: `feature/pixel-redesign`. Code: `src/App.js` (content and layout),
`src/components/*` (sections), `tailwind.config.js`.

## What we take from the reference

- Warm, light background (cream, about `#F6E7E0`) and a lot of empty space.
- Three typefaces with clear roles: a large serif for headings, with italic for emphasis (Instrument Serif),
  a sans-serif for body text (Inter), and a small uppercase monospace font for labels and dates.
- Pixel art only in the graphics: a large illustrated scene, a pixelated avatar, and progress bars made of square blocks.
  The text and cards stay clean and modern.
- Interactive scene: when you hover over a person, it shows a thin orange bounding box with a short label.
- White cards with large rounded corners and a soft shadow. Inside, the rows have a monospace date on the left.
- A floating pill-shaped navigation bar at the top.

What we do not copy: their illustrations, brand, logo or text. We draw our own art.

## Decisions

- D1: Keep the stack (Create React App, Tailwind 3). A redesign and a build-tool migration in one branch are hard
  to review. A move to Vite can be a separate branch later.
- D2: Put design tokens in `tailwind.config.js`: colors, font families and a pixel shadow utility. Do not use
  hex values in components. This replaces `src/utils/constants.js`.
- D3: Draw pixel art as code. One `PixelSprite` component reads a small character grid and a palette, and renders
  an SVG with `shape-rendering="crispEdges"`. All sprites and the hero scene use it. With this approach the art
  stays sharp at all sizes, weighs a few kB and can be changed in a text editor.
- D4: The redesign gives new styles to the existing components. It does not add new components for the same
  purpose. Delete the unused `src/components/SVG/*` and the unused `foto_02.jpeg`, `Badge` colors and
  `PButton` styles that the new look replaces.
- D5: The hero has no illustration for now. The neural-network scene (pixel network, moving pulse, hover tooltips)
  is in `git stash` "hero neural-network scene"; its node sprites are in commit `f4fce39`. We design the hero art
  after the content work.
- D6: Light theme only. Dark mode can come after the content work.
- D7: Use a monospace font for labels and dates, and no pixel font. Pixels are only in the graphics.
- D8: Move the content arrays (`PROJECTS`, `BACKGROUND`, `PUBLICATIONS`) from `App.js` to `src/content.js`.

## Steps

### 1. Design tokens, base styles and content file
- Change: move the content arrays to `src/content.js` (D8). `tailwind.config.js` (colors `cream`, `ink`, `accent`; fonts `serif`, `sans`, `mono`; pixel shadow),
  `public/index.html` (load the fonts), `src/index.css` (base background and text colors, remove Montserrat),
  `src/components/Section.js` (spacing). Extend the existing config. Remove `utils/constants.js`.
- Acceptance: `CI=true npm run build` passes with no warnings. The page uses the new fonts and the cream
  background (screenshot at 1280 px).
- Status: done (6fdb013)

### 2. Pixel primitives
- Change: new `src/components/pixel/PixelSprite.js` (grid + palette → SVG), `PixelBar.js` (a progress bar made of
  blocks, like the reference's score bar, drawn with `PixelSprite`), `sprites.js` (network node, active node,
  chip) and `PixelAvatar.js` (shows the photo as pixel art). New code; nothing similar exists in the repo.
  Palettes map characters to Tailwind `fill-*` classes, so no hex values are in the components (D2).
- Deviation: `PixelAvatar` replaces the planned avatar-frame sprite. A pixelated photo is closer to the
  reference's avatar than a frame around a sharp photo.
- Acceptance: unit tests for `PixelSprite` and `PixelBar`. `CI=true npx react-scripts test --watchAll=false`
  passes. The sprites look sharp at 1x and at 4x zoom.
- Status: done (f4fce39)

### 3. Hero
- Change: rewrite `Hero.js`: pixel avatar, name, the existing hero text with an italic accent and link pills.
  New `Nav.js` (floating pill with section anchors) and `IconLink.js` (one link pill for every link type).
  Hero text and links are in `src/content.js`.
- Deviation: native CSS smooth scrolling (`scroll-behavior`, only without reduced motion) and `#id` anchors replace
  `react-scroll`. The platform does this without a dependency. Step 6 removes `react-scroll` from `package.json`.
- Acceptance: the nav links land each section below the nav bar. No horizontal scroll at 375 px.
- Status: done (5d63cb4)

### 4. Projects
- Change: give `PCard`, `LanguageRow` and `Badge` a new style: a white card with a soft shadow, an Inter
  semibold title, plain monospace technology tags (no brand colors). The project names have no emoji. Project links use `IconLink` from step 3, and
  `PButton` is deleted. Remove the brand color tables. Remove the debug `console.log` in `LanguageRow`, and change `class=` to `className=`.
- Acceptance: all 6 project cards display the same content as on `master`. No React key warnings in the
  console.
- Status: done (35d0e07)

### 5. Experience and publications
- Change: new `Entry.js` (`EntryList`, a white card with dividers, and `EntryRow`: a monospace label column, an
  Inter title, a subtitle and body text; the title links out when given `href`). `Background.js` and
  `Publications.js` both use it. Experience rows show the dates; publication rows show a number (01, 02, ...).
- Acceptance: a unit test for `EntryRow` (title is a link only with `href`). All 5 experience and 6 publication
  entries are shown, and the publication links work. The layout is correct at 375 px and 1280 px.
- Status: done (d1f259b)

### 6. Contact, footer and clean-up
- Change: `ContactMe.js` (the email as a `mailto:` link and the `LINKS` pills in a white card, and a footer with the
  chip sprite). Section titles use Inter semibold; the serif is only in the hero heading. Deleted the unused
  `src/components/SVG/*`, `foto_02.jpeg`, `python.png`, `js.png` and `PixelBar` (D4), and removed `react-scroll`.
  `README.md` states the stack, how to run it and where content and tokens are. `ink-faint` is darker, so the
  labels pass WCAG AA contrast on white cards (4.8:1).
- Deviation: no Lighthouse score; this Mac has no Chrome. Instead: contrast of every text color computed by hand,
  and a check in the browser for one `h1`, heading order, alt text and link names.
- Acceptance: `CI=true npm run build` and the tests pass. The console has no errors. No horizontal scroll at 375 px.
- Status: done (see git log)

After each step, I show you the result in the browser before I start the next step. You decide when to
commit, push and merge.
