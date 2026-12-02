# DreamKey Builders — "The Key" website

A static, 13-page redesign of dreamkeybuilders.net. Upload the folder to any static host that serves the site
from the domain root (everything except `.claude/`, `.taste-skill/` and `tools/`, which are local tooling).
All page addresses match the current site, so existing links and search rankings carry over.

## Run it locally

```
node .claude/serve.mjs 5174
```

Then open http://localhost:5174. (Links are root-relative, like `/services/roofing/`, so open pages through a
server, not by double-clicking the file.)

## Editing pages: change the source, then rebuild

The HTML pages are generated. **Don't edit the `index.html` files directly**; edit the source and run:

```
node tools/build.mjs
```

| To change | Edit |
|---|---|
| Menu, footer, phone, email, head tags | `tools/build.mjs` (top: `NAV`, `PHONE`, `EMAIL`; functions `nav`, `footer`, `head`) |
| Service pages (copy, photos, "What's included") | `SERVICES` in `tools/build.mjs` |
| Town pages | `TOWNS` in `tools/build.mjs` |
| About, Contact, Services, Service area pages | the matching block under `pages` in `tools/build.mjs` |
| Homepage content | `tools/src/home-main.html` |
| Look and layout | `css/site.css` (shared + homepage), `css/pages.css` (inner pages) |
| Motion | `js/main.js`; the 3D key is `js/key.js`; the blueprint effect is `js/sketch.js` |

## Pages

| Address | What's on it |
|---|---|
| `/` | Front-door hero: a 3D brass key unlocks the doors; key-tag services; blueprint build; doors; reviews; estimate form |
| `/services/` | All five services as rows with doors that open as you reach them |
| `/services/new-home-construction/`, `/roofing/`, `/siding/`, `/windows/`, `/decks/` | Door hero, intro, four features, "What's included", other services, closing band |
| `/service-area/` | The three towns as key tags, town rows, sunset band |
| `/service-area/englewood/`, `/port-charlotte/`, `/north-port/` | Door hero, the full local story, a sticky "Services we offer" list, services rack |
| `/about/` | Story, the "That's why our name is DreamKey" quote, three values as doors, reviews |
| `/contact/` | Call, email, service area and hours cards, and the estimate form |

"Get an estimate" on a service or town page opens `/contact/` with that service or town already selected.

## Before going live

- **Photographs**: free Unsplash photographs (hotlinked) stand in for DreamKey's own project photos.
  Swap the `photo-…` ids in `tools/build.mjs` / `tools/src/home-main.html` and rebuild.
- **Estimate form**: opens the visitor's email app with the details filled in. Connect a form service
  (Formspree, Netlify Forms, or similar) for one-click sending.
- **Hosting**: serve from the domain root with folder index pages (`/about/` → `about/index.html`);
  Netlify, Vercel, Cloudflare Pages and most hosts do this by default.
