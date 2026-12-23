# Sync notes

What a later sync of this repository needs to know. Settings: `config.json`. The target is in `artifact.json`, which stays out of git because this repository is public: on a new clone, give the sync the link of the existing design system, or it makes a second one.

## How this repository is set up

- **There is no `dist/` and no build command.** `entry` in the config names a file that does not exist on purpose: it makes the converter take this folder as the package and compile `components/**/*.tsx` itself. The two `[NO_DIST]` lines on every build are expected. `npm run bundle` builds the repository's own `_ds_bundle.js`, which a sync does not use.
- **React is not a dependency here.** It goes in the scratch folder, and `--node-modules` points there:
  `(cd .ds-sync && npm i esbuild ts-morph @types/react@18.3.31 react@18.3.1 react-dom@18.3.1 playwright)`, then `--node-modules .ds-sync/node_modules`.
- **`styles.ts` brings in the CSS.** `styles.css` is only a list of `@import`s, which `cssEntry` would copy without following. Imported through `extraEntries`, the token sheets are joined into the bundle's stylesheet.
- **`fonts.css` adds Bricolage Grotesque.** `--hale-font-wordmark` names it and `tokens/fonts.css` does not load it.
- **The global is `HaleDesignSystem`**, from the package name. The repository's own `OpenVitalsDesignSystem_626946` cannot be kept: the converter removes the underscore.
- **Guidelines are listed by name.** The three audits are left out: they are dated lists of app defects. The published guidelines still link to them, and `conventions.md` says so.
- **`_ds_manifest.json` is not read by a sync.**
- **The "last changed" line** in the published `design-system.json` holds the git name and the sync tool's name. The sync script writes it and no setting changes it. Decided on 2026-12-23: leave it as it is.

## Overrides

Both wrap the converter's module instead of copying it, so they need no merging when it changes.

- `overrides/dts.mjs`: reads the `.d.ts` files beside the components (the converter would pick `types/`), and writes out types they declare locally, such as `SelectOption`. It also puts back `null`, which the converter drops (`PeriodHeatmap.values`, `Dialog.dismissLabel`, `SensorStatusCard.batteryPercent`).
- `overrides/docs.mjs`: finds `<Name>.prompt.md`. A new component needs no config.

## Previews

- One file per component in `previews/`, 39 in all, taken from the `.card.html` pages and the `.prompt.md` examples.
- `MetricLineChart` is in column mode: at its first draw it is 320px wide, more than a grid cell holds.
- `PeriodHeatmap` draws its own card. Do not wrap it in one.
- `SensorStatusCard` with an unknown battery level is left out: its text is cut at phone width, and the component is retired.
- Not shown, because a still picture cannot: hover, press and drag.
- The render check ran in an installed Brave, with `DS_CHROMIUM_PATH=/usr/bin/brave`.

## Known render warns

None.

## Re-sync risks

- **Fonts come from Google Fonts at run time.** Offline, the icons turn into words and the captures are worthless.
- **Material Symbols is loaded at weight 500 with fill 0 to 1.** Going back to fixed axes (`@24,400,0,0`) silently stops `Icon fill={1}` and the selected item of `BottomNavBar` from filling.
- **`conventions.md` names tokens, classes, themes and components.** Check them against the build after any rename.
- **Images are not synced.** The marks in `assets/brand/` are not in the artifact.
- The example values in the previews are made up. Never replace them with a real person's readings.
