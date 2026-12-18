# Icon Restyler

A single-page app for comparing and restyling a common set of 36 UI icons (home, search, settings, user, heart, and so on) across ten open-source icon libraries: Radix Icons (the default), Lucide, Feather, Tabler, Heroicons, Iconoir, Phosphor, Bootstrap Icons, Remix Icon and Material Symbols. Switch libraries and styles (outline, fill, and the extra weights some libraries offer), tweak the look, and export your set.

## Design system

The app is built on [Radix Themes](https://www.radix-ui.com/themes) 3.3, the same theme as the design hub: tomato accent, olive gray, medium radius, 90% scaling. `index.html` loads the Radix Themes stylesheet and takes every colour, radius, shadow, font and space from its tokens. Interface icons are [Radix Icons](https://www.radix-ui.com/icons), except the shape tools Radix doesn't have (union, subtract, intersect, exclude, flip). The icon paper (White, Warm, Night) is your own background choice; Night switches the app to Radix's dark theme.

## Files

- `index.html`: the whole app (HTML, CSS and JS in one file). It loads `icons.json` at startup.
- `icons.json`: the icon data, normalized SVG bodies per library, icon and style.
- `build.py`: regenerates `icons.json` from the icon libraries' npm packages.
- `build-radix.mjs`: adds the full Radix Icons set to `icons.json` from `@radix-ui/react-icons`. Run it after `build.py`.

## Run it

`index.html` fetches `icons.json`, so serve the folder over HTTP rather than opening the file directly:

```sh
python3 -m http.server 8000
# then open http://localhost:8000
```

## Rebuild the icon data

Download the icon packages (for example with `npm pack` and unpacking each into a `<packages>/<name>/package` folder), then run:

```sh
python3 build.py <packages-dir> icons.json
```

The script expects these folders under `<packages-dir>`: `lucide-static`, `feather-icons`, `_tabler_icons`, `heroicons`, `iconoir`, `_phosphor-icons_core`, `bootstrap-icons`, `remixicon`, and `ms` (Material Symbols SVGs). It prints any icon it can't find. Then add the full Radix Icons set:

```sh
npm install --no-save @radix-ui/react-icons react react-dom
node build-radix.mjs icons.json
```

Radix Icons shows its whole set (312 icons, with fill versions where Radix has them). 32 of them line up with the shared concepts, so Compare works for those. Radix has no cloud, folder, music or cart icon.

## Licenses

The icons come from their respective projects and keep their own licenses (mostly MIT/ISC, Material Symbols under Apache 2.0, Remix Icon under its own license). Check each project before redistributing.
