# Icon Restyler

A single-page app for comparing and restyling a common set of 36 UI icons (home, search, settings, user, heart, and so on) across nine open-source icon libraries: Lucide, Feather, Tabler, Heroicons, Iconoir, Phosphor, Bootstrap Icons, Remix Icon and Material Symbols. Switch libraries and styles (outline, fill, and the extra weights some libraries offer), tweak the look, and export your set.

## Files

- `index.html`: the whole app (HTML, CSS and JS in one file). It loads `icons.json` at startup.
- `icons.json`: the icon data, normalized SVG bodies per library, icon and style.
- `build.py`: regenerates `icons.json` from the icon libraries' npm packages.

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

The script expects these folders under `<packages-dir>`: `lucide-static`, `feather-icons`, `_tabler_icons`, `heroicons`, `iconoir`, `_phosphor-icons_core`, `bootstrap-icons`, `remixicon`, and `ms` (Material Symbols SVGs). It prints any icon it can't find.

## Licenses

The icons come from their respective projects and keep their own licenses (mostly MIT/ISC, Material Symbols under Apache 2.0, Remix Icon under its own license). Check each project before redistributing.
