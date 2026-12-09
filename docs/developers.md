# For developers

Install Tessera from GitHub with npm, import the stylesheet once, and import components by name. It needs React 18 or later.

## 1. Install

Tessera is a React package. It needs React 18 or later in your app.

```sh
npm install github:priyankaparab-87/tessera#v0.1.0
```

This installs it straight from GitHub as `tessera-design-system`, pinned to the `v0.1.0` release. Use the same command with a newer tag to update. pnpm (`pnpm add github:priyankaparab-87/tessera#v0.1.0`) and Yarn work the same way.

## 2. Use it in your app

Import the stylesheet once, at your app's entry point, then import components by name.

```jsx
// src/main.jsx
import 'tessera-design-system/styles.css';
import { createRoot } from 'react-dom/client';
import { Button, Badge } from 'tessera-design-system';

function App() {
  return (
    <>
      <Button variant="primary" iconStart="plus">Create case</Button>
      <Badge tone="success">Paid</Badge>
    </>
  );
}

createRoot(document.getElementById('root')).render(<App />);
```

- The package ships ES modules and CommonJS, so it works with Vite, webpack and other bundlers. It is marked `'use client'`, which the Next.js App Router needs for interactive components.
- `styles.css` holds the tokens and the component styles in one file and loads the fonts from Google Fonts. To load them separately, import `tessera-design-system/tokens.css` and then `tessera-design-system/bundle.css`.
- `tessera-design-system/tokens.json` is the source of every token, for other tools and platforms.

## 3. TypeScript

Types come with the package: props are checked and each component's usage notes show on hover. There is nothing to set up.

```tsx
import { DateRangePicker } from 'tessera-design-system';

const [range, setRange] = useState<[Date | null, Date | null]>([null, null]);
<DateRangePicker label="Created" value={range} onChange={setRange} />;
```

## No build step? Use a script tag

For a plain HTML page or a prototype, load Tessera from the jsDelivr CDN. It reads React from the page and puts the components on `window.Tessera`.

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/priyankaparab-87/tessera@v0.1.0/dist/styles.css">
<script src="https://cdn.jsdelivr.net/npm/react@18.3.1/umd/react.production.min.js"></script>
<script src="https://cdn.jsdelivr.net/npm/react-dom@18.3.1/umd/react-dom.production.min.js"></script>
<script src="https://cdn.jsdelivr.net/gh/priyankaparab-87/tessera@v0.1.0/dist/bundle.js"></script>

<div id="root"></div>
<script>
  const T = window.Tessera, h = React.createElement;
  ReactDOM.createRoot(document.getElementById('root')).render(
    h(T.Button, { variant: 'primary', iconStart: 'plus' }, 'Create case')
  );
</script>
```

## 4. Use the components

- Import each component by the name shown in [Components](components/index.html): `Button`, `TextField`, `Table` and so on. With the script tag they are on `window.Tessera` under the same names.
- Each component page lists its props and says when to use it, what to use instead, and do and don't.
- Not sure which one fits? Start from [Picking a component](components/index.html#picking-a-component).
- Icons are Tessera's own set. Pass a name such as `iconStart="plus"`, or render `<Icon name="search" />`. The [Icon](components/Icon.html) page shows every name.

## 5. Theme

Set attributes on `<html>`, or on any container to theme just that part:

```html
<html data-theme="dark" data-accent="teal" data-font="geist">
```

Or switch at runtime:

```js
import { setTheme, getTheme, themes } from 'tessera-design-system';

setTheme({ accent: 'teal', font: 'inter', mode: 'dark' });
getTheme();   // { accent, font, mode }
themes;       // the options, for building a switcher
```

- Modes: `light` (default), `dark`. Accents: `indigo` (default), `cobalt`, `teal`, `graphite`. Typefaces: `geist` (default), `plex`, `inter`, `system`.
- `setTheme` remembers accent and typeface in the browser. It never remembers mode, so set `data-theme` from your own setting.
- Try the combinations on [Themes](components/Themes.html).

## 6. Tokens in your own CSS

When you build something Tessera doesn't have, use the tokens, never raw values:

```css
.order-summary {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius-lg);
  padding: var(--space-16);
  color: var(--text);
  font: var(--text-ui);
}
```

Type also comes as classes: `title-1` to `title-4`, `body`, `ui`, `ui-strong`, `small`, `small-strong`, `mono` and the `num-*` styles for figures. Every token is on [Tokens](tokens.html).

## 7. Update

Install the newer release tag, for example `npm install github:priyankaparab-87/tessera#v0.2.0`, and read the [Changelog](changelog.html) for what changed. With the script tag, change the version in the two CDN links.
