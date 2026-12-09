# Tessera

A calm, dense design system for internal tools and data-heavy web apps: queues, records, dashboards and back-offices. Neutral gray surfaces do the work, one accent marks what you can act on, and status colours only ever mean status.

- 78 React components, each with a live preview and guidelines (when to use, what to use instead, do and don't)
- Tokens for colour, type, spacing, radius, shadow and size, in light and dark
- Four accents (indigo, cobalt, teal, graphite) and four typefaces (Geist, IBM Plex, Inter, System UI); every combination passes WCAG AA

**Docs:** https://tessera-4df.pages.dev. Start with [For developers](https://tessera-4df.pages.dev/developers) or [For designers](https://tessera-4df.pages.dev/designers).

**Figma:** [Tessera on Figma Community](https://www.figma.com/community/file/1704195448507830727/tessera)

## Use it

```sh
npm install github:priyankaparab-87/tessera#v0.2.0
```

```jsx
import 'tessera-design-system/styles.css';
import { Button } from 'tessera-design-system';

<Button variant="primary" iconStart="plus">Create case</Button>
```

It needs React 18 or later and comes with TypeScript types. No build step? Load `dist/styles.css` and `dist/bundle.js` from `https://cdn.jsdelivr.net/gh/priyankaparab-87/tessera@v0.2.0/` with React on the page, and use `window.Tessera`. [For developers](https://tessera-4df.pages.dev/developers) has both in full.

Theme with attributes on `<html>` (`data-theme`, `data-accent`, `data-font`) or `setTheme({ accent: 'teal', font: 'inter' })`.

## What's in the repo

| Path | What it is |
| --- | --- |
| `dist/tokens.json` | Source of every token |
| `dist/tokens.css` | Tokens as CSS variables and type classes, generated from `tokens.json` |
| `dist/bundle.css` | Component styles, accent and typeface options (loads fonts from Google Fonts) |
| `dist/index.js`, `dist/index.cjs` | The package entry points (ES module and CommonJS), generated from `bundle.js` |
| `dist/styles.css` | `tokens.css` and `bundle.css` in one file, generated |
| `dist/bundle.js` | The components for a script tag, as `window.Tessera`; needs React on the page. The source the package is built from |
| `dist/index.d.ts` | Types and usage notes for every component |
| `docs/` | The brand book (`README.md`), the guides for developers and designers, and each component's guidelines and preview |
| `scripts/build.py` | Builds `dist/tokens.css`, the package files and the docs site into `site/` |
| `package.json` | The npm package: `tessera-design-system` |
| `site/` | The built docs site, deployed as is |

## Changelog

[`docs/changelog.md`](docs/changelog.md) is a weekly summary of what changed, shown on the site at [/changelog](https://tessera-4df.pages.dev/changelog). Add to the current week's section (`## Week of 23 Nov 2026`, starting on a Monday), or start a new one at the top. Group changes under the component they affect (`### DatePicker`), or under `### Design system` or `### Docs site` for wider changes. Write one short bullet per change that matters to people using Tessera; leave out small fixes. Then run the build below and commit the changelog with the change.

## Build the docs

```sh
python3 scripts/build.py
```

Python 3 standard library only. Open `site/index.html` through any static server.

## Release a version

1. Set the new version in `package.json`, for example `0.3.0`.
2. Run `python3 scripts/build.py` and add this week's [changelog](docs/changelog.md) entry.
3. Commit and push, then publish a release on GitHub with the tag `v0.3.0` (Releases → Draft a new release). That creates the tag.

People then install it with `npm install github:priyankaparab-87/tessera#v0.3.0`. Once an `NPM_TOKEN` secret is added to the repo, publishing the release also publishes it to npm, so `npm install tessera-design-system` works too.

## Licence

MIT. See [LICENSE](LICENSE). Fonts are loaded from Google Fonts under their own licences.

Designed and built by Priyanka Parab.
