# Changelog

What changed in Tessera each week, newest first, summarised per component or across the system. Small fixes are left out.

## Week of 7 Dec 2026

### RangeSlider
- New component: a slider with two handles for picking a minimum and a maximum, such as an amount range in a filter bar. The selected range shows beside the label, and `format` sets how each end reads (currency, units, "and above").

### Breadcrumbs
- Long trails can now collapse: set `maxItems`, and the levels in the middle move into a **…** menu of links. `itemsBeforeCollapse` and `itemsAfterCollapse` set how many stay visible on each side; the first item and the current page always do.

### Timeline
- The examples now play like a live record: in the activity feed, events arrive one at a time; in order progress, each stage moves from not started to in progress to done. Both play once, and **Run again** replays them.

### TextField
- New `prefix` option for fixed text before the value, such as a currency or `https://`, to go with the existing `suffix`.
- New `clearable` option adds a × that empties the field and puts the cursor back in it. `onClear` tells you when it was used.

### Design system
- Tessera is now an npm package, `tessera-design-system`. Install it with `npm install tessera-design-system`, import `tessera-design-system/styles.css` once and import components by name, with TypeScript types included. No more copying files or putting React on `window`.
- For pages without a build step, the same files load from the jsDelivr CDN.

### Docs site
- Component pages are redesigned. Each page opens with a live example, then shows every variant and state as its own labelled example with a short note. Each example has **Show code**, **Copy** and **Open**, and its frame fits its content, so there's no scrolling inside the previews.
- Guidance is laid out as When to use / Use something else and Do / Don't cards, followed by the props and the import line.
- Pages now use the full width of the screen, centred, instead of a narrow column on the left. On wide screens, component pages list their sections in an **On this page** column on the right that follows you as you scroll.
- The sidebar keeps its scroll position when you move between pages and keeps the current page in view. Scrolling to the end of it no longer scrolls the page behind.

## Week of 23 Nov 2026

### DateRangePicker
- Presets now work and are based on today's date. There are more of them (Today, Yesterday, Last 7, 30 and 90 days, This and last month, This and last quarter, Year to date), and you can add your own.
- Picking a preset or dates no longer closes the calendar. The selected range and its length show at the bottom, and **Clear** and **Confirm** buttons decide what goes in the field.
- New `withTime` option adds start and end times, which default to 00:00.
- The calendar opens at the field's width, and a × in the field clears the dates.

### DatePicker
- New `withTime` option adds a time input with Clear and Confirm.
- The calendar opens at the field's width, and a × in the field clears the date.
- The calendar highlights the real today.

### Docs site
- New Changelog page: this weekly summary.
- Search at the top of the sidebar finds components by name or purpose. Press `/` to jump to it and Enter to open the best match.

## Week of 16 Nov 2026

### Design system
- First release: 78 React components with live previews and guidelines, tokens in light and dark, four accents and four typefaces, all WCAG AA.

### Docs site
- Guides for developers and designers replace the single Get started page.
- Links to the Figma Community library and the GitHub repo.
